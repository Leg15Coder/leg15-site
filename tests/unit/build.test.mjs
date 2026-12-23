import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(dirname(__dirname));
const DIST = join(ROOT, 'dist');

test('build outputs required static files and assets', () => {
  const required = [
    'index.html',
    join('en', 'index.html'),
    join('notes', 'index.html'),
    join('en', 'notes', 'index.html'),
    '404.html',
    'robots.txt',
    'sitemap.xml',
    'cv.pdf',
    'favicon.svg',
    'og-ru.png',
    'og-en.png',
    join('assets', 'styles.css'),
    join('assets', 'main.js'),
    join('assets', 'channel-avatar.jpg')
  ];

  for (const rel of required) {
    assert.equal(existsSync(join(DIST, rel)), true, `Missing dist/${rel}`);
  }
});

test('landing pages stay clean without notes grid and link to dedicated notes tab', async () => {
  const ruHtml = await readFile(join(DIST, 'index.html'), 'utf8');
  const enHtml = await readFile(join(DIST, 'en', 'index.html'), 'utf8');

  for (const [label, html, lang, notesHref] of [
    ['RU', ruHtml, 'ru', '/notes/'],
    ['EN', enHtml, 'en', '/en/notes/']
  ]) {
    assert.ok(html.includes(`<html lang="${lang}"`), `${label}: missing lang`);
    assert.ok(!html.includes('cdn.tailwindcss.com'), `${label}: must not include Tailwind CDN`);
    assert.ok(html.includes('href="/assets/styles.css"'), `${label}: missing compiled CSS`);
    assert.ok(html.includes('name="description"'), `${label}: missing meta description`);
    assert.ok(html.includes('property="og:image"'), `${label}: missing og:image`);
    assert.ok(html.includes('hreflang="ru"'), `${label}: missing hreflang ru`);
    assert.ok(html.includes('hreflang="en"'), `${label}: missing hreflang en`);
    assert.ok(html.includes('/cv.pdf'), `${label}: missing CV link`);
    assert.ok(!html.includes('download="Dmitry_Ryazhskikh_CV.pdf"'), `${label}: must not include download PDF button`);
    assert.ok(!html.includes('id="notes-grid"'), `${label}: landing must not embed full notes grid`);
    assert.ok(html.includes(`href="${notesHref}"`), `${label}: landing must link to ${notesHref}`);
  }

  assert.ok(!ruHtml.includes('От недавней стажировки в Сбере'), 'RU: must not include old roadmap subtitle');
  assert.ok(!ruHtml.includes('вынесены на отдельную вкладку'), 'RU: must not mention separate tab phrasing');
  assert.ok(!enHtml.includes('From my recent Sber internship'), 'EN: must not include old roadmap subtitle');
  assert.ok(!enHtml.includes('live in a dedicated tab'), 'EN: must not mention separate tab phrasing');
});

test('dedicated notes pages include full notes grid, PDF links, hreflang, and compiled CSS', async () => {
  const ruNotes = await readFile(join(DIST, 'notes', 'index.html'), 'utf8');
  const enNotes = await readFile(join(DIST, 'en', 'notes', 'index.html'), 'utf8');

  for (const [label, html, lang] of [
    ['RU notes', ruNotes, 'ru'],
    ['EN notes', enNotes, 'en']
  ]) {
    assert.ok(html.includes(`<html lang="${lang}"`), `${label}: missing lang`);
    assert.ok(!html.includes('cdn.tailwindcss.com'), `${label}: must not include Tailwind CDN`);
    assert.ok(html.includes('href="/assets/styles.css"'), `${label}: missing compiled CSS`);
    assert.ok(html.includes('id="notes-grid"'), `${label}: missing notes grid`);
    assert.ok(html.includes('id="notes-search"'), `${label}: missing search input`);
    assert.ok(html.includes('/notes/intro-to-ml.pdf?v='), `${label}: missing versioned notes PDF link`);
    assert.ok(html.includes('hreflang="ru"'), `${label}: missing hreflang ru`);
    assert.ok(html.includes('hreflang="en"'), `${label}: missing hreflang en`);
  }
});

test('timeline is in reverse chronological order starting with Sber', async () => {
  const ruHtml = await readFile(join(DIST, 'index.html'), 'utf8');
  const sberIdx = ruHtml.indexOf('node-m-2026-sber');
  const miptIdx = ruHtml.indexOf('node-m-2024-mipt');
  const birthIdx = ruHtml.indexOf('node-m-2006');

  assert.ok(sberIdx > 0 && miptIdx > sberIdx && birthIdx > miptIdx, 'Timeline order must be newest-first');
});

test('notes catalog has unique PDF entries across Math, ML, and CS', async () => {
  const notes = JSON.parse(await readFile(join(ROOT, 'src', 'data', 'notes.json'), 'utf8'));
  assert.ok(notes.length >= 13);
  const slugs = new Set(notes.map((n) => n.slug));
  assert.equal(slugs.size, notes.length);
  const categories = new Set(notes.map((n) => n.category));
  assert.deepEqual([...categories].sort(), ['cs', 'math', 'ml']);
  const formalLang = notes.find((n) => n.slug === 'formal-languages');
  assert.equal(formalLang?.category, 'math', 'formal-languages must be categorized as math');
});

test('robots.txt and sitemap.xml have expected URLs', async () => {
  const robots = await readFile(join(DIST, 'robots.txt'), 'utf8');
  const sitemap = await readFile(join(DIST, 'sitemap.xml'), 'utf8');

  assert.ok(robots.includes('Sitemap: https://www.leg15.com/sitemap.xml'));
  assert.ok(sitemap.includes('<loc>https://www.leg15.com/</loc>'));
  assert.ok(sitemap.includes('<loc>https://www.leg15.com/en/</loc>'));
  assert.ok(sitemap.includes('<loc>https://www.leg15.com/notes/</loc>'));
  assert.ok(sitemap.includes('<loc>https://www.leg15.com/en/notes/</loc>'));
});
