// Flatten each raw page's rendered HTML into a linear outline (h/p/li/img/a/iframe).
import fs from 'node:fs/promises';
import path from 'node:path';
const RAW = path.resolve(import.meta.dirname, '..', 'content', 'raw');
const OUT = path.resolve(import.meta.dirname, '..', 'content', 'outline');
await fs.mkdir(OUT, { recursive: true });
const clean = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, "'").replace(/&#8211;|&ndash;/g, '–').replace(/&#8212;/g, '—').replace(/&#8220;|&#8221;/g, '"').replace(/&#038;/g,'&').replace(/\s+/g, ' ').trim();
for (const f of (await fs.readdir(RAW)).filter(f => f.endsWith('.json') && !f.startsWith('_'))) {
  const j = JSON.parse(await fs.readFile(path.join(RAW, f), 'utf8'));
  let h = j.content.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  const lines = [`# ${j.title}`, `SEO: ${j.seo.title} | ${j.seo.description}`];
  const re = /<(h[1-6])[^>]*>([\s\S]*?)<\/\1>|<p[^>]*>([\s\S]*?)<\/p>|<li[^>]*>([\s\S]*?)<\/li>|<img[^>]*?(?:data-orig-src|src)="([^"]+)"[^>]*>|<iframe[^>]*src="([^"]+)"|<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>|style="[^"]*background-image:\s*url\(&#039;([^&]+)&#039;|data-bg(?:-url)?="([^"]+)"/g;
  let m; let last = '';
  while ((m = re.exec(h))) {
    let line;
    if (m[1]) line = `${m[1].toUpperCase()}: ${clean(m[2])}`;
    else if (m[3] !== undefined) line = `P: ${clean(m[3])}`;
    else if (m[4] !== undefined) line = `LI: ${clean(m[4])}`;
    else if (m[5]) line = m[5].startsWith('data:') ? null : `IMG: ${m[5].split('/uploads/')[1] || m[5]}`;
    else if (m[6]) line = `IFRAME: ${m[6]}`;
    else if (m[7]) line = `A: [${clean(m[8])}] ${m[7]}`;
    else line = `BG: ${(m[9] || m[10]).split('/uploads/')[1] || m[9] || m[10]}`;
    if (line && line !== last && !/^(P|LI|H\d): $/.test(line)) lines.push(line), last = line;
  }
  await fs.writeFile(path.join(OUT, f.replace('.json', '.txt')), lines.join('\n'));
}
