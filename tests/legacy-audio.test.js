import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { getAudioPath, getStoryAudioPath } from '../speech.js';
import { MATILDA_ASSETS } from '../matilda-assets.js?v=27';
import { VOICE_ASSETS } from '../voice-assets.js?v=26';
import { WORDS } from '../words.js';
import { STORIES } from '../story.js';

const root = new URL('../', import.meta.url);

test('ElevenLabs 女聲保留每一段 Matilda，且其他選項可手動獨立切換', () => {
  for (const file of MATILDA_ASSETS) {
    const storyId = file.match(/^stories\/(\d+)\.mp3$/)?.[1];
    const route = storyId
      ? voice => getStoryAudioPath(storyId, voice)
      : voice => {
        const [, id, kind] = file.match(/^(\d+)-(word|example-[12])\.mp3$/);
        return getAudioPath(id, kind, voice);
      };
    assert.equal(route('female'), `./audio/matilda/${file}`);
    assert.ok(existsSync(new URL(route('female'), root)), file);
    assert.equal(route('male'), `./audio/edge-andrew/${file}`);
    assert.equal(route('slow'), `./audio/edge-aria/${file}`);
    assert.equal(route('chatterbox'), `./audio/edge-ava/${file}`);
    assert.equal(route('kokoro'), `./audio/kokoro-heart/${file}`);
  }
});

test('ElevenLabs 缺檔時無播放路徑，Edge 與 Kokoro 四組聲線完整覆蓋所有單字與故事', () => {
  const profiles = {
    male: 'edge-andrew',
    slow: 'edge-aria',
    chatterbox: 'edge-ava',
    kokoro: 'kokoro-heart'
  };
  const routes = [
    ...WORDS.flatMap(({ audioId }) => ['word', 'example-1', 'example-2'].map(kind => ({
      file: `${audioId}-${kind}.mp3`, route: voice => getAudioPath(audioId, kind, voice)
    }))),
    ...STORIES.map(({ id }) => ({ file: `stories/${id}.mp3`, route: voice => getStoryAudioPath(id, voice) }))
  ];
  for (const { file, route } of routes) {
    assert.equal(route('female'), MATILDA_ASSETS.has(file) ? `./audio/matilda/${file}` : null, file);
    for (const [voice, folder] of Object.entries(profiles)) {
      assert.ok(VOICE_ASSETS[folder].has(file), `${folder} missing ${file} in voice-assets.js`);
      assert.equal(route(voice), `./audio/${folder}/${file}`);
      assert.ok(existsSync(new URL(route(voice), root)), `${voice} ${file}`);
    }
  }
});
