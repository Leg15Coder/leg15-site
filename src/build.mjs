import { execFileSync } from 'node:child_process';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, contentByLang } from './data/content.mjs';
import { render404Page, renderNotesPage, renderPage } from './templates/page.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(__dirname);
const DIST = join(ROOT, 'dist');
const PUBLIC = join(ROOT, 'public');

async function build() {
  const notes = JSON.parse(await readFile(join(ROOT, 'src', 'data', 'notes.json'), 'utf8'));

  await rm(DIST, { recursive: true, force: true });
  await mkdir(join(DIST, 'notes'), { recursive: true });
  await mkdir(join(DIST, 'en', 'notes'), { recursive: true });
  await mkdir(join(DIST, 'assets'), { recursive: true });

  // 1. Copy static public assets
  if (existsSync(PUBLIC)) {
    await cp(PUBLIC, DIST, { recursive: true });
  }

  // 2. Copy client JS
  await cp(join(ROOT, 'src', 'client', 'main.js'), join(DIST, 'assets', 'main.js'));

  // 3. Render static HTML pages (RU, EN, Notes RU/EN, 404)
  await writeFile(join(DIST, 'index.html'), renderPage(contentByLang.ru, notes), 'utf8');
  await writeFile(join(DIST, 'en', 'index.html'), renderPage(contentByLang.en, notes), 'utf8');
  await writeFile(join(DIST, 'notes', 'index.html'), renderNotesPage(contentByLang.ru, notes), 'utf8');
  await writeFile(join(DIST, 'en', 'notes', 'index.html'), renderNotesPage(contentByLang.en, notes), 'utf8');
  await writeFile(join(DIST, '404.html'), render404Page(), 'utf8');

  // 4. Generate robots.txt & sitemap.xml
  const today = new Date().toISOString().slice(0, 10);
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  await writeFile(join(DIST, 'robots.txt'), robotsTxt, 'utf8');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="ru" href="${SITE_URL}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en/" />
  </url>
  <url>
    <loc>${SITE_URL}/en/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
    <xhtml:link rel="alternate" hreflang="ru" href="${SITE_URL}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en/" />
  </url>
  <url>
    <loc>${SITE_URL}/notes/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ru" href="${SITE_URL}/notes/" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en/notes/" />
  </url>
  <url>
    <loc>${SITE_URL}/en/notes/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
    <xhtml:link rel="alternate" hreflang="ru" href="${SITE_URL}/notes/" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en/notes/" />
  </url>
</urlset>
`;
  await writeFile(join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

  // 5. Compile Tailwind CSS
  const tailwindCli = join(ROOT, 'node_modules', 'tailwindcss', 'lib', 'cli.js');
  execFileSync(
    process.execPath,
    [
      tailwindCli,
      '-i',
      join(ROOT, 'src', 'styles', 'input.css'),
      '-o',
      join(DIST, 'assets', 'styles.css'),
      '--minify'
    ],
    { cwd: ROOT, stdio: 'inherit' }
  );

  console.log('Build complete: dist/');
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
