import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const destination = path.resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function deliverFolder(name: string) {
  const source = path.join(root, name);
  if (!fs.statSync(source).isDirectory()) throw new Error(`Required directory missing: ${name}`);
  fs.cpSync(source, path.join(destination, name), { recursive: true });
}

// Reject output paths that could overwrite source or recursively copy the site.
for (const protectedPath of [root, path.join(root, 'app'), path.join(root, 'screenshots'), path.join(root, 'vendor')]) {
  if (destination === protectedPath.replace(/\/$/, '') || (protectedPath !== root && destination.startsWith(protectedPath + path.sep))) {
    throw new Error('Output must be separate from source directories.');
  }
}
const images = fs.readdirSync(path.join(root, 'screenshots')).filter(name => /\.(jpg|jpeg|png)$/i.test(name));
if (images.length < 3 || images.length > 4) throw new Error('Supply three or four real browser screenshots.');
for (const image of images) {
  if (fs.statSync(path.join(root, 'screenshots', image)).size > limits.screenshots.max_bytes) throw new Error(`Screenshot too large: ${image}`);
}
fs.mkdirSync(destination, { recursive: true });
deliverFolder('app');
deliverFolder('screenshots');
const dossier = buildDossier(destination, limits);
fs.writeFileSync(path.join(destination, 'dossier.json'), dossier);
console.log(`Delivered goodfind to ${destination}`);
