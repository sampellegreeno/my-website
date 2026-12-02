import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// The app uses hash routes, so plain paths such as /projects/kapture must be
// redirected to their /#/ equivalent instead of returning a server 404.
test('plain app paths redirect to their hash routes', async () => {
  const { redirects } = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  const page = redirects.find(route => route.source === '/:page(projects|cv|experience|updates|books|history|search)');
  assert.deepEqual(page, { source: page.source, destination: '/#/:page', permanent: false });
  assert.ok(redirects.some(route => route.source === '/projects/:projectId' && route.destination === '/#/projects/:projectId' && route.permanent === false));
  for (const source of [page.source + '/', '/projects/:projectId/']) {
    assert.ok(redirects.some(route => route.source === source), `${source} is redirected`);
  }
  // Dated snapshots and standalone app pages stay served from their own files.
  assert.ok(!redirects.some(route => /^\/(?:bassh|kapture)\b/.test(route.source) && route.destination.includes('#')));
  assert.ok(!redirects.some(route => route.source.startsWith('/history/:') && route.destination.includes('#')));
});
