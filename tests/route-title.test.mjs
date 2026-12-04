import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { routeTitle } from '../src/lib/route-title.ts';
import { projects } from '../src/data/projects.ts';

const sources = { projects, sections: [{ id: 'qualifications', label: 'Courses & credentials' }] };
const title = (path, search = '') => routeTitle(path, search, sources);

test('each hash route names its page in the browser tab', () => {
  assert.equal(title('/'), 'Sam Green | Work & side projects');
  assert.equal(title('/projects'), 'Projects | Sam Green');
  assert.equal(title('/projects/kapture'), 'kapture | Sam Green');
  assert.equal(title('/projects/highlighter'), 'highlighter | Sam Green');
  assert.equal(title('/projects/missing'), 'Project not found | Sam Green');
  assert.equal(title('/experience'), 'Experience | Sam Green');
  assert.equal(title('/cv'), 'CV | Sam Green');
  assert.equal(title('/cv', '?section=qualifications'), 'Courses & credentials (CV) | Sam Green');
  assert.equal(title('/history/'), 'Site history | Sam Green');
  assert.equal(title('/nope'), 'Page not found | Sam Green');
});

test('shared links carry a preview image and description', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<meta property="og:image" content="https:\/\/samjgreen\.com\/images\/[^"]+"/);
  assert.match(html, /<meta property="og:description" content="[^"]+"/);
});
