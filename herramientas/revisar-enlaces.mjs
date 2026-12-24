// Revisa lo construido en dist/: enlaces, imágenes y anclas internas que no existen, páginas sin título, sin
// descripción o sin su versión en el otro idioma, imágenes sin texto alternativo ni medidas, y la portada < 1 MB.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITIO = 'https://danielcaicedoj.github.io';
const BASE = '/ringward-webpage/';
const errores = [];
const todos = readdirSync(DIST, { recursive: true }).map((f) => join(DIST, f)).filter((f) => statSync(f).isFile());
const paginas = todos.filter((f) => f.endsWith('.html'));
let enlaces = 0;

/** Archivo de dist/ al que lleva una dirección interna, o null si es de fuera. */
function destino(url, desde) {
  const u = new URL(url, SITIO + BASE + relative(DIST, desde).replaceAll('\\', '/'));
  if (u.origin !== SITIO) return null;
  if (!u.pathname.startsWith(BASE)) return { archivo: '(fuera de la base)', ancla: '' };
  const ruta = join(DIST, decodeURIComponent(u.pathname.slice(BASE.length)));
  return { archivo: u.pathname.endsWith('/') ? join(ruta, 'index.html') : ruta, ancla: u.hash.slice(1) };
}

function comprobar(url, desde) {
  if (/^(data|mailto):/.test(url)) return;
  enlaces++;
  const d = destino(url, desde);
  if (!d) return errores.push(`${desde}: enlace externo ${url}`);
  if (!existsSync(d.archivo) || !statSync(d.archivo).isFile()) return errores.push(`${desde}: no existe ${url}`);
  if (d.ancla && !readFileSync(d.archivo, 'utf8').includes(`id="${d.ancla}"`)) errores.push(`${desde}: no existe el ancla ${url}`);
}

for (const f of paginas) {
  const h = readFileSync(f, 'utf8');
  for (const [, u] of h.matchAll(/\s(?:href|src)="([^"]*)"/g)) comprobar(u, f);
  for (const [, s] of h.matchAll(/\ssrcset="([^"]*)"/g)) for (const p of s.split(',')) comprobar(p.trim().split(' ')[0], f);
  for (const [, u] of h.matchAll(/property="og:image" content="([^"]*)"/g)) comprobar(u, f);
  if (!/<title>[^<]+<\/title>/.test(h)) errores.push(`${f}: sin título`);
  if (!/name="description" content="[^"]+"/.test(h)) errores.push(`${f}: sin descripción`);
  if ((h.match(/<h1[\s>]/g) ?? []).length !== 1) errores.push(`${f}: tiene que haber un solo h1`);
  if (/<script/.test(h)) errores.push(`${f}: lleva JavaScript`);
  for (const [img] of h.matchAll(/<img[^>]*>/g)) if (!/\salt[=\s>]/.test(img) || !/\swidth=/.test(img) || !/\sheight=/.test(img)) errores.push(`${f}: imagen sin alt o sin medidas`);
  if (/[\\/](es|en)[\\/]/.test(f) && (h.match(/hreflang="(es|en)" href="https/g) ?? []).length !== 2) errores.push(`${f}: falta su versión en el otro idioma`);
}
for (const f of todos.filter((x) => x.endsWith('.css'))) for (const [, u] of readFileSync(f, 'utf8').matchAll(/url\(["']?([^"')]+)/g)) comprobar(u, f);
for (const f of todos.filter((x) => /sitemap.*\.xml$/.test(x))) for (const [, u] of readFileSync(f, 'utf8').matchAll(/<loc>([^<]+)/g)) comprobar(u, f);

// Peso de la portada en el peor caso: la imagen más grande del srcset, el estilo y las letras.
for (const i of ['es', 'en']) {
  const f = join(DIST, i, 'index.html');
  const h = readFileSync(f, 'utf8');
  const piezas = new Set([f, ...[...h.matchAll(/(?:src|href)="([^"]+\.(?:css|png|woff2))"/g)].map((m) => destino(m[1], f).archivo)]);
  const fotos = [...h.matchAll(/([^\s",]+\.webp)/g)].map((m) => destino(m[1], f).archivo).sort((a, b) => statSync(b).size - statSync(a).size);
  piezas.add(fotos[0]);
  todos.filter((x) => x.endsWith('.woff2')).forEach((x) => piezas.add(x));
  const kb = Math.round([...piezas].reduce((s, p) => s + statSync(p).size, 0) / 1024);
  console.log(`Portada /${i}/: ${kb} KB como mucho`);
  if (kb > 1024) errores.push(`${f}: pesa más de 1 MB`);
}

if (errores.length) {
  console.error(`${errores.length} errores:\n  ${[...new Set(errores)].join('\n  ')}`);
  process.exit(1);
}
console.log(`Bien: ${paginas.length} páginas, ${enlaces} enlaces.`);
