// Prüft die gebaute Seite (dist/). Aufruf: npm run build && npm run pruefen
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const dist = 'dist', fehler = [], seiten = {};
for (const f of readdirSync(dist, { recursive: true })) {
  if (!String(f).endsWith('index.html')) continue;
  const pfad = '/' + String(f).replaceAll('\\', '/').replace(/index\.html$/, '');
  seiten[pfad] = readFileSync(join(dist, String(f)), 'utf8');
}
const text = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const titel = {}, kern = Object.keys(seiten).filter((p) => /^\/(leistungen\/.+|webdesign-.+)\/$/.test(p));
for (const [p, h] of Object.entries(seiten)) {
  const t = text(h.match(/<title>(.*?)<\/title>/)?.[1] ?? ''), d = text(h.match(/name="description" content="(.*?)"/)?.[1] ?? '');
  const n = (h.match(/<h1[\s>]/g) ?? []).length, m = (h.match(/<main[\s>]/g) ?? []).length;
  if (n !== 1) fehler.push(`${p}: ${n} H1`);
  if (m !== 1) fehler.push(`${p}: ${m} <main>`);
  if (!t || t.length > 62) fehler.push(`${p}: Titel ${t.length} Zeichen`);
  if (titel[t]) fehler.push(`${p}: Titel doppelt mit ${titel[t]}`);
  titel[t] = p;
  if (!/impressum|datenschutz|danke/.test(p) && (d.length < 70 || d.length > 160)) fehler.push(`${p}: Beschreibung ${d.length} Zeichen`);
  for (const b of h.matchAll(/application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(b[1]);
  const ziele = new Set([...h.matchAll(/href="(\/[^"#]*)/g)].map((x) => x[1]));
  for (const z of ziele) if (!seiten[z] && !existsSync(join(dist, z))) fehler.push(`${p}: toter Link ${z}`);
  if (p === '/' || kern.includes(p)) for (const k of kern) if (k !== p && !ziele.has(k)) fehler.push(`${p}: Link auf ${k} fehlt`);
}
if (fehler.length) { console.error('Probleme:\n  ' + fehler.join('\n  ')); process.exit(1); }
console.log(`Alles in Ordnung: ${Object.keys(seiten).length} Seiten geprüft, ${kern.length} Leistungs- und Suchseiten gegenseitig verlinkt.`);
