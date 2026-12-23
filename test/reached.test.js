// The play milestones the arcade counts. The story modules need the browser's import map, so the call
// sites are checked in the source: each sits right where its act is completed in play.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { reached } from '../src/game/reached.js';

const read = (f) => readFileSync(new URL(`../src/game/${f}`, import.meta.url), 'utf8');

test('each act announces its milestone once, straight after it is completed', () => {
  const story = read('story.js');
  for (const [cp, id] of [['bridge', 'reached-bridge'], ['probe-done', 'beacon-done'], ['rescue-done', 'rescue-done'], ['helm-done', 'descent-done']]) {
    assert.ok(story.includes(`g.save('${cp}');\n  reached('${id}');\n`), id);
  }
  assert.ok(story.includes("g.save('epilogue');\n  reached('survey-finished');\n"));
  assert.ok(read('act-halo.js').includes("g.flags.haloDone = true;\n  reached('photon-sphere-done');\n"));
  assert.equal((story + read('act-halo.js')).match(/\breached\('/g).length, 6);
});

test('the event fires on the page window and never throws', () => {
  assert.doesNotThrow(() => reached('reached-bridge'));
  const got = [];
  globalThis.window = new EventTarget();
  window.addEventListener('arcade:reached', (e) => got.push(e.detail));
  try { reached('reached-bridge'); } finally { delete globalThis.window; }
  assert.deepEqual(got, ['reached-bridge']);
});
