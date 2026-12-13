/**
 * Copy Vite dist/ to the repo root so GitHub Pages (branch → / root) serves
 * the production SPA instead of unbuilt source (src/main.tsx).
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

if (!existsSync(dist)) {
  console.error('Missing dist/. Run GITHUB_PAGES=true npm run build first.');
  process.exit(1);
}

const distIndex = join(dist, 'index.html');
const html = readFileSync(distIndex, 'utf8');
if (html.includes('src/main.tsx') || html.includes('%BASE_URL%')) {
  console.error(
    'dist/index.html still looks like a Vite source file. Aborting publish.',
  );
  process.exit(1);
}

const assetsDir = join(root, 'assets');
if (existsSync(assetsDir)) {
  rmSync(assetsDir, { recursive: true, force: true });
}
mkdirSync(assetsDir, { recursive: true });
cpSync(join(dist, 'assets'), assetsDir, { recursive: true });

for (const name of readdirSync(dist)) {
  if (name === 'assets') continue;
  const from = join(dist, name);
  const to = join(root, name);
  if (statSync(from).isDirectory()) {
    cpSync(from, to, { recursive: true });
  } else {
    cpSync(from, to);
  }
}

writeFileSync(join(root, '.nojekyll'), '');
console.log('Published dist/ → repo root for GitHub Pages (/ root).');
