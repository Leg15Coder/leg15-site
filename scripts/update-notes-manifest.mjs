import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(__dirname);
const NOTES_JSON = join(ROOT, 'src', 'data', 'notes.json');

const API_URL =
  'https://api.github.com/repos/Leg15Coder/Digital-garden/contents/' +
  encodeURIComponent('Полные конспекты курсов') +
  '?ref=master';

const TRANSLIT_MAP = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh',
  з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
  п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts',
  ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya'
};

function toSlug(filename, usedSlugs) {
  const base = filename.replace(/\.pdf$/i, '').trim().toLowerCase();
  let ascii = '';
  for (const ch of base) {
    if (Object.hasOwn(TRANSLIT_MAP, ch)) {
      ascii += TRANSLIT_MAP[ch];
    } else if (/[a-z0-9]/.test(ch)) {
      ascii += ch;
    } else {
      ascii += '-';
    }
  }
  const clean = ascii.replace(/-+/g, '-').replace(/^-|-$/g, '') || 'course-note';
  let candidate = clean;
  let n = 2;
  while (usedSlugs.has(candidate)) {
    candidate = `${clean}-${n}`;
    n += 1;
  }
  return candidate;
}

function inferCategory(filename) {
  const lower = filename.toLowerCase();
  if (/(\bмо\b|машинн|нейросет|machine learning|\bml\b|\brl\b|\bllm\b|\bnlp\b|\bcv\b|глубок)/.test(lower)) {
    return 'ml';
  }
  if (/(алгоритм|структур|синхрониз|многопоточ|формальн|компилятор|сеть|сети|базы данных|операцион|архитектур|python|java|c\+\+|devops|linux)/.test(lower)) {
    return 'cs';
  }
  return 'math';
}

async function main() {
  const existingRaw = await readFile(NOTES_JSON, 'utf8');
  const existing = JSON.parse(existingRaw);
  const byFilename = new Map(existing.map((item) => [item.filename, item]));

  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'leg15-site-sync'
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(API_URL, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  const entries = await res.json();
  if (!Array.isArray(entries)) {
    throw new Error('Unexpected GitHub API response: expected array');
  }

  const pdfFiles = entries
    .filter((entry) => entry.type === 'file' && /\.pdf$/i.test(entry.name))
    .sort((a, b) => a.name.localeCompare(b.name, 'ru'));

  const usedSlugs = new Set();
  const nextList = [];

  for (const file of pdfFiles) {
    const prev = byFilename.get(file.name);
    if (prev) {
      usedSlugs.add(prev.slug);
      nextList.push({
        ...prev,
        sizeBytes: file.size,
        sha: file.sha
      });
    } else {
      const slug = toSlug(file.name, usedSlugs);
      usedSlugs.add(slug);
      const title = file.name.replace(/\.pdf$/i, '').trim();
      nextList.push({
        slug,
        category: inferCategory(file.name),
        titleRu: title,
        titleEn: title,
        descRu: `Полный конспект курса «${title}» из репозитория Digital-garden.`,
        descEn: `Complete course notes for "${title}" from the Digital-garden repository.`,
        filename: file.name,
        sizeBytes: file.size,
        sha: file.sha
      });
    }
  }

  // Сохраняем прежний порядок для известных записей, новые добавляем в конец
  const orderMap = new Map(existing.map((item, idx) => [item.filename, idx]));
  nextList.sort((a, b) => {
    const ia = orderMap.has(a.filename) ? orderMap.get(a.filename) : Number.MAX_SAFE_INTEGER;
    const ib = orderMap.has(b.filename) ? orderMap.get(b.filename) : Number.MAX_SAFE_INTEGER;
    if (ia !== ib) return ia - ib;
    return a.filename.localeCompare(b.filename, 'ru');
  });

  const nextRaw = `${JSON.stringify(nextList, null, 2)}\n`;
  const changed = nextRaw !== existingRaw;
  if (changed) {
    await writeFile(NOTES_JSON, nextRaw, 'utf8');
  }
  console.log(`CHANGED=${changed}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
