import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(__dirname);
const NOTES_JSON = join(ROOT, 'src', 'data', 'notes.json');
const TARGET_DIR = process.argv[2] ? join(ROOT, process.argv[2]) : join(ROOT, 'dist', 'notes');

const RAW_BASE =
  'https://raw.githubusercontent.com/Leg15Coder/Digital-garden/master/' +
  encodeURIComponent('Полные конспекты курсов');

async function main() {
  const notes = JSON.parse(await readFile(NOTES_JSON, 'utf8'));
  await mkdir(TARGET_DIR, { recursive: true });

  for (const note of notes) {
    const outPath = join(TARGET_DIR, `${note.slug}.pdf`);
    if (existsSync(outPath) && !process.argv.includes('--force')) {
      console.log(`skip (exists): ${note.slug}.pdf`);
      continue;
    }
    const url = `${RAW_BASE}/${encodeURIComponent(note.filename)}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch ${note.filename}: ${res.status} ${res.statusText}`);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(outPath, buf);
    console.log(`downloaded: ${note.slug}.pdf (${buf.length} bytes)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
