// Writes a complete HTML file for every page (/, /about/, /programs/ ...) so search engines
// and AI crawlers that don't run JavaScript see each page's real words, title and description.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const ssr = fs.readdirSync(path.join(root, 'dist-ssr')).find((f) => /^entry-server\.(m?js)$/.test(f));
const { render, PAGE_META, ROUTES, pathOf, SITE_URL } = await import(pathToFileURL(path.join(root, 'dist-ssr', ssr)).href);
const template = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const page of ROUTES) {
  const { title, description } = PAGE_META[page];
  const url = SITE_URL + pathOf(page);
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace('<div id="root"></div>', `<div id="root">${render(page)}</div>`);
  if (page === 'thank-you') html = html.replace('<meta name="robots" content="index, follow', '<meta name="robots" content="noindex, follow');
  const out = page === 'home' ? path.join(root, 'dist', 'index.html') : path.join(root, 'dist', page, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log('prerendered', pathOf(page));
}
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
