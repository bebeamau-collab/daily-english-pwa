"""Generate Kokoro-82M af_heart MP3s for all words, examples, and stories using parallel CPU workers."""
import argparse
import concurrent.futures
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SHORT_ESPEAK_DIR = Path("/tmp/ed_kokoro")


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


def prepare_espeak_dir():
    import espeakng_loader
    src = Path(espeakng_loader.get_data_path())
    if not (SHORT_ESPEAK_DIR / "phontab").exists():
        if SHORT_ESPEAK_DIR.exists():
            shutil.rmtree(SHORT_ESPEAK_DIR)
        shutil.copytree(src, SHORT_ESPEAK_DIR)


_PIPELINE = None


def init_worker(threads: int):
    import torch
    import espeakng_loader
    torch.set_num_threads(threads)
    espeakng_loader.get_data_path = lambda: str(SHORT_ESPEAK_DIR)
    os.environ["PHONEMIZER_ESPEAK_LIBRARY"] = espeakng_loader.get_library_path()
    os.environ["PHONEMIZER_ESPEAK_DATA_PATH"] = str(SHORT_ESPEAK_DIR)
    os.environ["ESPEAK_DATA_PATH"] = str(SHORT_ESPEAK_DIR)
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    EspeakWrapper.set_library(espeakng_loader.get_library_path())
    EspeakWrapper.set_data_path(str(SHORT_ESPEAK_DIR))
    from kokoro import KPipeline
    global _PIPELINE
    _PIPELINE = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M", device="cpu")


def synth_one(job: dict) -> str:
    import numpy as np
    import soundfile as sf
    dest = ROOT / "audio" / "kokoro-heart" / job["file"]
    if dest.exists() and dest.stat().st_size > 500:
        return "skipped"
    dest.parent.mkdir(parents=True, exist_ok=True)
    chunks = [audio for _, _, audio in _PIPELINE(job["text"], voice="af_heart", speed=0.95)]
    audio = np.concatenate(chunks).astype(np.float32)
    peak = float(np.max(np.abs(audio))) if audio.size else 0.0
    if peak > 0:
        audio = audio * (0.89 / peak)
    tmp_mp3 = dest.with_suffix(".mp3.tmp")
    with tempfile.NamedTemporaryFile(suffix=".wav") as wav:
        sf.write(wav.name, audio, 24000)
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", wav.name, "-ar", "24000", "-ac", "1", "-b:a", "64k", "-f", "mp3", str(tmp_mp3)],
            check=True,
        )
    os.replace(tmp_mp3, dest)
    return "created"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--workers", type=int, default=4)
    parser.add_argument("--threads", type=int, default=2)
    args = parser.parse_args()

    jobs = load_jobs()
    pending = [j for j in jobs if not ((ROOT / "audio/kokoro-heart" / j["file"]).exists() and (ROOT / "audio/kokoro-heart" / j["file"]).stat().st_size > 500)]
    print(f"kokoro-heart: total {len(jobs)}, pending {len(pending)}, workers={args.workers}", flush=True)
    if not pending:
        return
    prepare_espeak_dir()
    try:
        done = 0
        with concurrent.futures.ProcessPoolExecutor(max_workers=args.workers, initializer=init_worker, initargs=(args.threads,)) as ex:
            for status in ex.map(synth_one, pending, chunksize=4):
                done += 1
                if done % 100 == 0 or done == len(pending):
                    print(f"[kokoro-heart] {done}/{len(pending)} ({status})", flush=True)
    finally:
        if SHORT_ESPEAK_DIR.exists():
            shutil.rmtree(SHORT_ESPEAK_DIR, ignore_errors=True)


if __name__ == "__main__":
    main()
