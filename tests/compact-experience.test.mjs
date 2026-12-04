import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

function render(route, mode) {
  const result = spawnSync(process.execPath, ['tests/render-site.mjs', route, ...(mode ? [mode] : [])], { encoding: 'utf8', env: { ...process.env, NODE_ENV: 'development' } });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

const roles = [
  ['servicenow-uae', 'I work with enterprise customers in aviation, AI and security'],
  ['servicenow-ireland', 'I designed and delivered ServiceNow solutions for enterprise customers across healthcare, retail and education in Ireland.'],
  ['servicenow-itom', 'I was the first EMEA Digital Specialist Solution Consultant'],
  ['salesforce', 'I worked as a Solution Engineer in Salesforce’s UK'],
  ['salesforce-success-graduate', 'I joined Salesforce’s Success Graduate Programme straight out of university'],
];
const serviceNow = roles.slice(0, 3);
const salesforce = roles.slice(3);
const highlights = [
  ['enterprise-front-door', 'servicenow-uae', 'I proposed and delivered one place for people in five separate business units to access services.'],
  ['aviation', 'servicenow-uae', 'I’m working with one of the world’s largest airports and one of the world’s most awarded airlines'],
  ['executive-briefings', 'servicenow-uae', 'I run multi-day Executive Briefing Centre sessions with customers'],
  ['quip', 'salesforce', 'I took part in the Quip Black Belt programme and built a platform'],
];

function assertRoleIndex(html, company) {
  for (const [id] of roles) assert.ok(html.includes(`href="/experience?entry=${id}"`), `Keep ${id} reachable`);
  assert.ok(new RegExp(`<a(?=[^>]*class="experience-company")(?=[^>]*aria-current="page")[^>]*>${company}</a>`).test(html), `Mark ${company} as the selected company`);
}

test('Experience keeps the home portrait at the start of the site header', () => {
  const html = render('/experience');
  assert.match(html, /<header class="site-header"><a[^>]*aria-label="Sam Green home"[^>]*><img[^>]*src="\/images\/sam-green-portrait-200\.jpg"[^>]*\/><\/a><nav[^>]*aria-label="Main navigation"/);
});

test('Experience groups roles under their company with indented role links', () => {
  const html = render('/experience');
  assert.match(html, /class="experience-company"[^>]*>ServiceNow<\/a><ul class="experience-roles">/);
  assert.match(html, /class="experience-company"[^>]*>Salesforce<\/a><ul class="experience-roles">/);
  assert.match(html, /Senior Solution Consultant, UAE<\/span><span[^>]*>March 2025 to present/);
});

test('Experience defaults to ServiceNow with all three roles in one scrolling region', () => {
  const html = render('/experience');
  assert.match(html, /<div[^>]*class="experience-scroll"[^>]*role="region"[^>]*tabindex="0"/);
  assert.equal((html.match(/<article\b/g) ?? []).length, 3);
  for (const [id, sentence] of serviceNow) {
    assert.ok(html.includes(`<article id="${id}"`), id);
    assert.ok(html.includes(sentence), sentence);
  }
  for (const [, sentence] of salesforce) assert.ok(!html.includes(sentence), 'Salesforce stays behind its link');
  assertRoleIndex(html, 'ServiceNow');
  assert.ok(new RegExp('<a(?=[^>]*href="/experience\\?entry=servicenow-uae")(?=[^>]*aria-current="true")[^>]*>').test(html), 'The first role starts highlighted');
  for (const [id, parent, sentence] of highlights) assert.equal(html.includes(`id="${id}"`) && html.includes(sentence), parent === 'servicenow-uae', id);
  assert.match(html, /href="\/cv\/Sam-Green-Solution-Architecture-CV\.pdf"[^>]*download/);
  assert.match(html, /href="\/cv\?section=qualifications"/);
  assert.match(html, /href="\/cv"/);
  assert.doesNotMatch(html, /href="\/search(?:[?\/"])/);
});

for (const id of ['servicenow-ireland', 'servicenow-itom']) {
  test(`the ${id} URL shows the whole ServiceNow block with that role highlighted`, () => {
    const html = render(`/experience?entry=${id}`);
    assert.equal((html.match(/<article\b/g) ?? []).length, 3);
    assertRoleIndex(html, 'ServiceNow');
    assert.ok(new RegExp(`<a(?=[^>]*href="/experience\\?entry=${id}")(?=[^>]*aria-current="true")[^>]*>`).test(html));
  });
}

test('the Salesforce URL shows both Salesforce roles, certifications included, and no ServiceNow content', () => {
  const html = render('/experience?entry=salesforce');
  assert.equal((html.match(/<article\b/g) ?? []).length, 2);
  for (const [id, sentence] of salesforce) {
    assert.ok(html.includes(`<article id="${id}"`), id);
    assert.ok(html.includes(sentence), sentence);
  }
  assert.match(html, /class="experience-company"[^>]*aria-current="page"[^>]*>Salesforce<\/a>/);
  for (const [, sentence] of serviceNow) assert.ok(!html.includes(sentence));
  assert.ok(html.includes(highlights[3][2]));
  assert.match(html, /<ul class="experience-bullets">(?:<li>[^<]+<\/li>){6}<\/ul>/);
  assert.ok(html.indexOf('experience-bullets') > html.indexOf('<article id="salesforce"') && html.indexOf('experience-bullets') < html.indexOf('<article id="salesforce-success-graduate"'), 'Certifications close the Solution Engineer role');
});

test('a career highlight URL selects its company and parent role', () => {
  const html = render('/experience?entry=aviation');
  assert.ok(html.includes('<section id="aviation"'));
  assert.match(html, /AI and automation in aviation/);
  assertRoleIndex(html, 'ServiceNow');
  assert.ok(new RegExp('<a(?=[^>]*href="/experience\\?entry=servicenow-uae")(?=[^>]*aria-current="true")[^>]*>').test(html));
});

test('an unknown Experience entry falls back to ServiceNow', () => {
  const html = render('/experience?entry=missing-entry');
  assert.ok(html.includes('<article id="servicenow-uae"'));
  assertRoleIndex(html, 'ServiceNow');
});

test('on mobile, Experience lists every role as a disclosure with only the linked role open', () => {
  const html = render('/experience?entry=servicenow-itom', 'mobile');
  assert.doesNotMatch(html, /class="experience-scroll"|class="collection-index[ "]/, 'The two-pane layout is desktop only');
  assert.match(html, /<h2 id="company-servicenow">ServiceNow<\/h2>[\s\S]*<h2 id="company-salesforce">Salesforce<\/h2>/);
  const disclosures = [...html.matchAll(/<details\b([^>]*)>/g)].map(([, attributes]) => [attributes.match(/id="([^"]+)"/)[1], /\bopen=""/.test(attributes)]);
  assert.deepEqual(disclosures, roles.map(([id]) => [id, id === 'servicenow-itom']));
  for (const [, sentence] of roles) assert.ok(html.includes(sentence), 'Every role stays in the document for find-in-page');
  assert.match(html, /href="\/cv\/Sam-Green-Solution-Architecture-CV\.pdf"[^>]*download/);
});

test('on mobile, a highlight link opens its parent role', () => {
  const html = render('/experience?entry=quip', 'mobile');
  assert.match(html, /<details\b(?=[^>]*id="salesforce")(?=[^>]*open="")[^>]*>[\s\S]*<section id="quip"/);
  assert.doesNotMatch(html, /<details\b(?=[^>]*id="servicenow-uae")(?=[^>]*open="")/);
});
