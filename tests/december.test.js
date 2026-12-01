import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { WORDS } from '../words.js';
import { STORIES, createDailyStory } from '../story.js';
import { addDays, getDailyWords } from '../core.js';

test('12月增量100詞與10篇故事完整，且不改變既有教材', () => {
  assert.equal(WORDS.length, 600);
  assert.equal(STORIES.length, 60);
  const added = WORDS.filter((word) => word.batch === '2026-12');
  assert.equal(added.length, 100);
  assert.equal(added[0].audioId, '501');
  assert.equal(added.at(-1).audioId, '600');
  assert.deepEqual(getDailyWords(WORDS, '2026-12-02').map((word) => word.audioId), getDailyWords(WORDS.slice(0,500), '2026-12-02').map((word) => word.audioId));
  const seen = new Set();
  for (let offset = 0; offset < 60; offset += 1) {
    const date = addDays('2026-12-03', offset);
    const daily = getDailyWords(WORDS, date);
    const story = createDailyStory(daily, date);
    assert.equal(daily.length, 10);
    daily.forEach((word) => assert.ok(!seen.has(word.audioId), `${date}: ${word.audioId}`));
    daily.forEach((word) => seen.add(word.audioId));
    const english = story.englishParagraphs.join(' ').toLowerCase();
    daily.forEach((word) => assert.ok(english.includes(word.word.toLowerCase()), `${story.id}: ${word.word}`));
  }
  assert.equal(seen.size, 600);
  for (const story of STORIES.filter((item) => item.batch === '2026-12')) {
    assert.equal(story.englishParagraphs.length, 3);
    assert.equal(story.chineseParagraphs.length, 3);
    const english = story.englishParagraphs.join(' ');
    const count = (english.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) ?? []).length;
    assert.ok(count >= 150 && count <= 220, `${story.id}: ${count} words`);
  }
});

test('12月產音工作只含新教材', () => {
  const jobs = JSON.parse(execFileSync(process.execPath, ['scripts/monthly-jobs.mjs', '--batch', '2026-12'], { encoding: 'utf8' }));
  assert.equal(jobs.length, 310);
  assert.equal(jobs[0].file, '501-word.mp3');
  assert.equal(jobs.at(-1).file, 'stories/60.mp3');
  assert.ok(jobs.every((job) => job.text && !/<\/?strong>/.test(job.text)));
});
