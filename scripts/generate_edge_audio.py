"""Generate Edge Neural TTS MP3s for words, examples, and stories without touching Matilda."""
import argparse
import asyncio
import json
import os
import random
import shutil
import socket
import subprocess
import sys
from pathlib import Path

import edge_tts

# Force IPv4 DNS resolution to avoid intermittent IPv6 DNS hangs on macOS.
_orig_getaddrinfo = socket.getaddrinfo
socket.getaddrinfo = lambda host, port, family=0, type=0, proto=0, flags=0: _orig_getaddrinfo(
    host, port, socket.AF_INET, type, proto, flags
)

ROOT = Path(__file__).resolve().parents[1]

VOICE_MAP = {
    "edge-ava": "en-US-AvaMultilingualNeural",
    "edge-aria": "en-US-AriaNeural",
    "edge-andrew": "en-US-AndrewMultilingualNeural",
}


def find_node() -> str:
    found = shutil.which("node")
    if found:
        return found
    fallback = Path.home() / ".hermes/node/bin/node"
    if fallback.exists():
        return str(fallback)
    raise RuntimeError("node binary not found")


def load_jobs() -> list[dict]:
    script = (
        "import { WORDS } from './words.js';"
        "import { STORIES } from './story.js';"
        "const strip = s => s.replace(/<[^>]*>/g, '');"
        "const jobs = ["
        "  ...WORDS.flatMap(w => ["
        "    { file: w.audioId + '-word.mp3', text: w.word },"
        "    { file: w.audioId + '-example-1.mp3', text: strip(w.example) },"
        "    { file: w.audioId + '-example-2.mp3', text: strip(w.example2) },"
        "  ]),"
        "  ...STORIES.map(s => ({ file: 'stories/' + s.id + '.mp3', text: s.title + '. ' + s.englishParagraphs.join(' ') }))"
        "];"
        "console.log(JSON.stringify(jobs));"
    )
    output = subprocess.check_output([find_node(), "--input-type=module", "-e", script], cwd=ROOT, text=True)
    return json.loads(output)


async def synthesize_one(
    sem_short: asyncio.Semaphore,
    sem_story: asyncio.Semaphore,
    folder: str,
    voice_name: str,
    job: dict,
    rate: str,
    counters: dict,
    total: int,
):
    dest = ROOT / "audio" / folder / job["file"]
    if dest.exists() and dest.stat().st_size > 500:
        counters["done"] += 1
        return
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_suffix(".mp3.tmp")
    is_story = job["file"].startswith("stories/")
    sem = sem_story if is_story else sem_short
    req_timeout = 180 if is_story else 60
    async with sem:
        for attempt in range(6):
            try:
                comm = edge_tts.Communicate(job["text"], voice_name, rate=rate)
                await asyncio.wait_for(comm.save(str(tmp)), timeout=req_timeout)
                if tmp.exists() and tmp.stat().st_size > 500:
                    os.replace(tmp, dest)
                    counters["done"] += 1
                    counters["created"] += 1
                    if counters["done"] % 100 == 0 or counters["done"] == total:
                        print(f"[{folder}] {counters['done']}/{total} (new {counters['created']})", flush=True)
                    return
            except Exception as exc:
                if tmp.exists():
                    tmp.unlink(missing_ok=True)
                if attempt == 5:
                    raise RuntimeError(f"{folder}/{job['file']} failed after retries: {exc}") from exc
                await asyncio.sleep(min(25.0, (1.6 ** attempt) + random.uniform(0.4, 1.5)))


async def run_voice(folder: str, jobs: list[dict], concurrency: int, rate: str):
    voice_name = VOICE_MAP[folder]
    sem_short = asyncio.Semaphore(concurrency)
    sem_story = asyncio.Semaphore(min(4, concurrency))
    counters = {"done": 0, "created": 0}
    print(f"Starting {folder} ({voice_name}), total {len(jobs)} files, concurrency={concurrency}", flush=True)
    await asyncio.gather(*(synthesize_one(sem_short, sem_story, folder, voice_name, j, rate, counters, len(jobs)) for j in jobs))
    print(f"Completed {folder}: {counters['done']}/{len(jobs)} (new {counters['created']})", flush=True)


async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--voices", nargs="+", choices=list(VOICE_MAP.keys()), default=list(VOICE_MAP.keys()))
    parser.add_argument("--concurrency", type=int, default=10)
    parser.add_argument("--rate", default="+0%")
    args = parser.parse_args()
    jobs = load_jobs()
    for folder in args.voices:
        await run_voice(folder, jobs, args.concurrency, args.rate)


if __name__ == "__main__":
    asyncio.run(main())
