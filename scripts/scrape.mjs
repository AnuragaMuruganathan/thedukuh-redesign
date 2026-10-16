// One-off: pull page content + referenced images from the live WordPress site.
import fs from 'node:fs/promises';
import path from 'node:path';

const BASE = 'https://thedukuh.com';
const ROOT = path.resolve(import.meta.dirname, '..');
const RAW = path.join(ROOT, 'content', 'raw');
const IMG = path.join(ROOT, 'public', 'images');
const UA = { 'User-Agent': 'Mozilla/5.0' };

await fs.mkdir(RAW, { recursive: true });
await fs.mkdir(IMG, { recursive: true });

const pages = await (await fetch(`${BASE}/wp-json/wp/v2/pages?per_page=100`, { headers: UA })).json();
const images = new Set();

for (const p of pages) {
  const html = await (await fetch(p.link, { headers: UA })).text();
  // full-size originals only: drop -WxH suffixes
  for (const m of html.matchAll(/https?:\/\/thedukuh\.com\/wp-content\/uploads\/[^"' )\s,]+?\.(?:jpe?g|png|webp|gif|svg)/gi)) {
    images.add(m[0].replace(/-\d+x\d+(?=\.\w+$)/, ''));
  }
  await fs.writeFile(path.join(RAW, `${p.slug}.json`), JSON.stringify({
    id: p.id, slug: p.slug, link: p.link,
    title: p.title.rendered,
    seo: { title: p.yoast_head_json?.title, description: p.yoast_head_json?.description },
    content: p.content.rendered,
  }, null, 2));
  await fs.writeFile(path.join(RAW, `${p.slug}.html`), html);
  console.log('page', p.slug);
}

let n = 0;
for (const url of images) {
  const rel = url.split('/wp-content/uploads/')[1];
  const name = rel.replace(/\//g, '-');
  const out = path.join(IMG, name);
  try { await fs.access(out); continue; } catch {}
  const res = await fetch(url, { headers: UA });
  if (!res.ok) { console.warn('skip', res.status, url); continue; }
  await fs.writeFile(out, Buffer.from(await res.arrayBuffer()));
  n++;
}
await fs.writeFile(path.join(RAW, '_images.json'), JSON.stringify([...images], null, 2));
console.log(`downloaded ${n} images (${images.size} referenced)`);
