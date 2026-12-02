import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const template = await readFile(new URL('../src/template.html', import.meta.url), 'utf8');
const scenes = [...template.matchAll(/<svg class="scene[^"]*"([^>]*)>/g)].map((m) => m[1]);
const indices = (attr) => [...template.matchAll(new RegExp(`${attr}="(\\d+)"`, 'g'))].map((m) => Number(m[1]));
const zeroTo = (n) => [...Array(n).keys()];

test('interest cards follow the order of the scenes', () => {
  // Given the scenes and the interest cards in the template
  // When reading the cards' scene numbers in page order
  // Then there is one card per scene, numbered in the same order
  assert.deepEqual(indices('data-scene'), zeroTo(scenes.length));
});

test('the avatar has a room and a prop for every scene', () => {
  // Given the avatar's rooms and props
  const rooms = [...template.matchAll(/class="room" data-me="(\d+)"/g)].map((m) => Number(m[1])).sort();
  const props = [...template.matchAll(/class="prop" data-me="(\d+)"/g)].map((m) => Number(m[1])).sort();
  // Then each scene has exactly one of both
  assert.deepEqual(rooms, zeroTo(scenes.length));
  assert.deepEqual(props, zeroTo(scenes.length));
});

test('every scene has a title and a role for the sticky bar', () => {
  // Given the scenes
  // Then each one names its interest and the role shown in the bar
  for (const attrs of scenes) {
    assert.match(attrs, /data-title="[^"]+"/);
    assert.match(attrs, /data-role="[^"]+"/);
  }
});
