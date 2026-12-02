import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { projects } from '../src/data/projects.ts';

test('personal projects include the user-named builds and exclude employer initiatives', () => {
  assert.deepEqual(projects.map(project => project.id), ['bassh', 'ryw', 'kapture']);
  assert.ok(!projects.some(project => ['presight', 'aviation', 'executive-briefings', 'quip'].includes(project.id)));
});
test('highlighter keeps its established ID and uses its current name', () => {
  const project = projects.find(project => project.id === 'ryw');
  assert.ok(project, 'Keep the established ryw project identity');
  assert.equal(project.title, 'highlighter');
  assert.equal(project.icon, '/images/apps/icon-highlighter.png', 'Use the supplied highlighter app icon');
  assert.equal(project.screenshot, undefined, 'Do not invent a recording for the rename');
});
test('published app recordings are light MP4s with posters that reserve their actual dimensions', async () => {
  assert.equal(projects.find(project => project.id === 'ryw').screenshot, undefined, 'highlighter’s previous image is withdrawn');
  for (const project of projects.filter(project => project.id !== 'ryw')) {
    assert.ok(project.screenshot, `${project.title} needs a screenshot`);
    const { src, poster, width, height } = project.screenshot;
    assert.match(src, /^\/images\/apps\/[a-z-]+\.mp4$/);
    const video = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(video.subarray(4, 8).toString(), 'ftyp', `${project.title} recording is an MP4`);
    assert.ok(video.length < 1024 * 1024, `${project.title} recording stays under 1 MB`);
    // Dated snapshots still reference the original GIF, so it stays published at the same path.
    const gif = await readFile(new URL(`../public${src.replace(/\.mp4$/, '.gif')}`, import.meta.url));
    assert.equal(gif.readUInt16LE(6), width, `${project.title} GIF width`);
    assert.equal(gif.readUInt16LE(8), height, `${project.title} GIF height`);
    assert.match(poster, /^\/images\/apps\/[a-z-]+\.png$/);
    const png = await readFile(new URL(`../public${poster}`, import.meta.url));
    assert.equal(png.subarray(1, 4).toString(), 'PNG');
    assert.equal(png.readUInt32BE(16), width, `${project.title} width`);
    assert.equal(png.readUInt32BE(20), height, `${project.title} height`);
  }
});
test('the withdrawn RYW screenshot is no longer a public asset', async () => {
  await assert.rejects(readFile(new URL('../public/images/apps/ryw-routes.png', import.meta.url)), { code: 'ENOENT' });
});
