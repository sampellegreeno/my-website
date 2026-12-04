import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import postcss from 'postcss';

function render(route) {
  const result = spawnSync(process.execPath, ['tests/render-site.mjs', route], { encoding: 'utf8', env: { ...process.env, NODE_ENV: 'development' } });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

test('home exposes the complete app collection, contact, CV and history in a compact introduction', () => {
  const html = render('/');
  assert.match(html, /<h1 id="home-title">Solution consulting at ServiceNow\.<br\/>Developing applications in my spare time/);
  for (const slug of ['bassh', 'highlighter', 'kapture']) assert.match(html, new RegExp(`href="/projects/${slug}"`));
  assert.equal((html.match(/aria-label="Sam’s project iPhone"/g) ?? []).length, 1);
  assert.match(html, /href="mailto:sam.jgreen@icloud.com"/);
  assert.match(html, /href="\/cv\/Sam-Green-Solution-Architecture-CV.pdf"/);
  assert.match(html, /href="\/cv"/);
  assert.doesNotMatch(html, /role="search"|href="\/search(?:[?\/"])/);
  assert.match(html, /href="\/history"/);
  assert.doesNotMatch(html, /About my work/);
  assert.doesNotMatch(html, /home-history|demo-selected-description/);
});

test('home shows ServiceNow as current and Salesforce as past above the personal projects', () => {
  const html = render('/');
  assert.match(html, /<section class="home-career"[^>]*>[\s\S]*?Current<\/span><img[^>]*src="\/images\/logos\/servicenow-logo-300\.png"[\s\S]*?Past<\/span><img[^>]*src="\/images\/logos\/salesforce-logo-112\.png"/);
  assert.match(html, /aria-label="ServiceNow, current employer"/);
  assert.match(html, /aria-label="Salesforce, past employer"/);
  assert.ok(html.indexOf('home-career') < html.indexOf('home-projects'), 'Career sits above Personal projects');
});

test('only the home page opts into the one-screen layout that starts beside the portrait', () => {
  assert.match(render('/'), /class="site-frame site-frame--home"/);
  for (const route of ['/projects', '/experience', '/cv']) assert.doesNotMatch(render(route), /site-frame--home/, route);
});

test('the Career block also appears in the mobile intro, above the phone launcher', async () => {
  const html = render('/');
  assert.equal((html.match(/class="home-career home-career--mobile"/g) ?? []).length, 1);
  assert.ok(html.indexOf('home-career--mobile') < html.indexOf('class="screen-phone"'), 'Mobile Career sits above the launcher');
  const css = postcss.parse(await readFile(new URL('../src/components/single-screen.css', import.meta.url), 'utf8'));
  const hidden = css.nodes.find(node => node.selectors?.includes('.home-career--mobile'));
  assert.equal(hidden?.nodes.find(node => node.prop === 'display')?.value, 'none');
  const mobile = css.nodes.find(node => node.name === 'media' && node.params === '(max-width: 760px)');
  const shown = mobile?.nodes.find(node => node.selectors?.includes('.home-career--mobile'));
  assert.equal(shown?.nodes.find(node => node.prop === 'display')?.value, 'block');
});

test('the mobile launcher hides its status bar and the homepage hides its duplicate project list', async () => {
  const hiddenOnMobile = [
    ['iphone-showcase.css', '.device-stage:not(.app-overview) .demo-status-bar'],
    ['single-screen.css', '.home-screen .device-stage-details'],
  ];

  for (const [file, selector] of hiddenOnMobile) {
    const css = postcss.parse(await readFile(new URL(`../src/components/${file}`, import.meta.url), 'utf8'));
    const mobile = css.nodes.find(node => node.name === 'media' && node.params === '(max-width: 760px)');
    const rule = mobile?.nodes.find(node => node.selectors?.includes(selector));
    assert.equal(rule?.nodes.find(node => node.prop === 'display')?.value, 'none', selector);
  }
});

test('project collection pairs all summaries with a single launcher', () => {
  const html = render('/projects');
  assert.equal((html.match(/aria-label="Sam’s project iPhone"/g) ?? []).length, 1);
  for (const slug of ['bassh', 'highlighter', 'kapture']) assert.match(html, new RegExp(`href="/projects/${slug}"`));
  assert.match(html, /A platform for creators to market themselves and for people to find local creative talent/);
  assert.doesNotMatch(html, /It saves my connections and lets me keep a few sessions open/);
});

test('app overviews pair the description with only the selected demo', () => {
  const html = render('/projects/bassh');
  assert.match(html, /<h1[^>]*>bassh<\/h1>/);
  assert.match(html, /bassh-demo-poster.png/);
  assert.doesNotMatch(html, /kapture-journey-demo-poster|src="[^"]+\.gif/);
  assert.match(html, /href="\/bassh#setup"[^>]*>Setup guide/);
  assert.match(html, /href="\/projects"/);
});

test('the complete bassh description is visible even on old pagination links', () => {
  for (const route of ['/projects/bassh', '/projects/bassh?page=2', '/projects/bassh?page=999']) {
    const html = render(route);
    assert.match(html, /The phone connects over SSH/, route);
    assert.match(html, /It saves my connections and lets me keep a few sessions open/, route);
    assert.match(html, /check the Mac’s host fingerprint/, route);
    assert.match(html, /The Mac app needs macOS 15/, route);
    assert.doesNotMatch(html, /description pages|href="[^"]*\?page=/, route);
  }
});

test('legacy app queries open the chosen overview and unknown app IDs have a return path', () => {
  assert.match(render('/projects?entry=bassh'), /<h1[^>]*>bassh<\/h1>/);
  const html = render('/projects/not-a-project');
  assert.match(html, /Project not found/);
  assert.match(html, /href="\/projects"/);
});

test('highlighter detail shows its supplied recording at the current URL', () => {
  const html = render('/projects/highlighter');
  assert.match(html, /images\/apps\/highlighter-demo/);
  assert.match(html, /original GPS routes|recorded routes/);
  assert.doesNotMatch(html, /images\/apps\/ryw-|src="[^"]+\.gif/);
});

test('home, project index and every app use one phone with an expanded layout for selection', () => {
  for (const route of ['/', '/projects', '/projects/bassh', '/projects/bassh?page=2', '/projects/highlighter', '/projects/kapture']) {
    const html = render(route);
    assert.match(html, /<section class="device-stage(?: [^"]*)?"/, route);
    assert.equal((html.match(/<aside class="screen-phone"/g) ?? []).length, 1, route);
    assert.equal((html.match(/class="phone-showcase-device"/g) ?? []).length, 1, route);
    if (route.startsWith('/projects/')) {
      assert.match(html, /<section class="device-stage app-overview"/, route);
      assert.match(html, /class="device-stage-intro"[\s\S]*<\/h1>[\s\S]*<div class="device-stage-details"[\s\S]*<aside class="screen-phone"/, route, 'The description reads before the phone demo');
    }
  }
});

test('missing pages retain the common home mark, navigation and a recovery link', () => {
  const html = render('/404');
  assert.match(html, /class="site-frame/);
  assert.match(html, /aria-label="Sam Green home"/);
  assert.match(html, /src="\/images\/sam-green-portrait-200\.jpg"/);
  assert.match(html, /<h1[^>]*>Page not found<\/h1>/);
  assert.match(html, /href="\/projects"/);
  assert.match(html, /href="\/history"/);
  assert.match(html, /href="\/"[^>]*>[^<]*Return home/);
  assert.equal((html.match(/<main\b/g) ?? []).length, 1);
});

test('document routes retain their layout when opened with a trailing slash', () => {
  for (const route of ['/cv/', '/books/', '/updates/']) {
    assert.match(render(route), /class="site-frame[^\"]*site-frame--document/, route);
  }
});
