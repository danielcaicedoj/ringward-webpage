// Revisa lo construido en dist/: enlaces, imágenes y anclas internas que no existen, páginas sin título, sin
// descripción o sin su versión en el otro idioma, imágenes sin texto alternativo ni medidas, y la portada < 1 MB.
// También que canónicas, og:url, hreflang, RSS, sitemap y robots apunten a ringward.org sin la carpeta base, que estén la
// página 404 y las legales, que no haya más correo que el de contacto y que originales/ no salga ni en dist/ ni en git.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { BASE as CARPETA, SITIO } from '../sitio.mjs';

const DIST = 'dist';
const LOCAL = 'http://web.local';
const BASE = `${CARPETA}/`;
const CORREO = 'contacto@ringward.org';
const errores = [];
const todos = readdirSync(DIST, { recursive: true }).map((f) => join(DIST, f)).filter((f) => statSync(f).isFile());
const paginas = todos.filter((f) => f.endsWith('.html'));
let enlaces = 0;

/** Archivo de dist/ al que lleva una dirección interna, o null si es de fuera. Las de ringward.org van sin la base. */
function destino(url, desde) {
  const u = new URL(url, LOCAL + BASE + relative(DIST, desde).replaceAll('\\', '/'));
  const base = u.origin === SITIO ? '/' : BASE;
  if (u.origin !== SITIO && u.origin !== LOCAL) return null;
  if (!u.pathname.startsWith(base)) return { archivo: '(fuera de la base)', ancla: '' };
  const ruta = join(DIST, decodeURIComponent(u.pathname.slice(base.length)));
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

/** Una dirección que tiene que ser la definitiva: en ringward.org y a una página que existe. */
function definitiva(url, desde) {
  if (!url?.startsWith(`${SITIO}/`)) errores.push(`${desde}: no apunta a ${SITIO}: ${url ?? '(falta)'}`);
  else comprobar(url, desde);
}

for (const f of paginas) {
  const h = readFileSync(f, 'utf8');
  if (f !== join(DIST, '404.html')) {
    const propia = `${SITIO}/${relative(DIST, f).replaceAll('\\', '/').replace(/index\.html$/, '')}`;
    const canonica = h.match(/rel="canonical" href="([^"]*)"/)?.[1];
    if (canonica !== propia) errores.push(`${f}: la canónica es ${canonica} y tendría que ser ${propia}`);
    if (h.match(/property="og:url" content="([^"]*)"/)?.[1] !== propia) errores.push(`${f}: og:url no es ${propia}`);
    for (const i of ['es', 'en', 'x-default']) definitiva(h.match(new RegExp(`rel="alternate" hreflang="${i}" href="([^"]*)"`))?.[1], f);
  }
  definitiva(h.match(/property="og:image" content="([^"]*)"/)?.[1], f);
  definitiva(h.match(/name="twitter:image" content="([^"]*)"/)?.[1], f);
  if (!h.includes(`href="mailto:${CORREO}"`)) errores.push(`${f}: falta el contacto en el pie`);
  for (const l of ['eula', 'privacidad', 'borrar-datos']) if (!h.includes(`legal/${l}/"`)) errores.push(`${f}: falta el enlace a legal/${l}`);
  for (const [, u] of h.matchAll(/\s(?:href|src)="([^"]*)"/g)) comprobar(u, f);
  for (const [, s] of h.matchAll(/\ssrcset="([^"]*)"/g)) for (const p of s.split(',')) comprobar(p.trim().split(' ')[0], f);
  if (!/<title>[^<]+<\/title>/.test(h)) errores.push(`${f}: sin título`);
  if (!/name="description" content="[^"]+"/.test(h)) errores.push(`${f}: sin descripción`);
  if ((h.match(/<h1[\s>]/g) ?? []).length !== 1) errores.push(`${f}: tiene que haber un solo h1`);
  // El buscador del diccionario es lo único que usa JavaScript; sin él, la tabla se ve entera.
  if (/<script/.test(h) && !/[\\/](?:diccionario|dictionary)[\\/]index\.html$/.test(f)) errores.push(`${f}: lleva JavaScript`);
  for (const [img] of h.matchAll(/<img[^>]*>/g)) if (!/\salt[=\s>]/.test(img) || !/\swidth=/.test(img) || !/\sheight=/.test(img)) errores.push(`${f}: imagen sin alt o sin medidas`);
  if (/[\\/](es|en)[\\/]/.test(f) && (h.match(/hreflang="(es|en)" href="https/g) ?? []).length !== 2) errores.push(`${f}: falta su versión en el otro idioma`);
}
for (const f of todos.filter((x) => x.endsWith('.css'))) for (const [, u] of readFileSync(f, 'utf8').matchAll(/url\(["']?([^"')]+)/g)) comprobar(u, f);
for (const f of todos.filter((x) => /sitemap.*\.xml$/.test(x))) for (const [, u] of readFileSync(f, 'utf8').matchAll(/<loc>([^<]+)/g)) definitiva(u, f);
for (const f of todos.filter((x) => x.endsWith('rss.xml'))) for (const [, u] of readFileSync(f, 'utf8').matchAll(/<link>([^<]+)/g)) definitiva(u.includes('#') ? u : u.replace(/\/?$/, '/'), f); // la del canal sale sin barra: el alojamiento la añade
definitiva(readFileSync(join(DIST, 'robots.txt'), 'utf8').match(/^Sitemap: (.+)$/m)?.[1], 'robots.txt');

const mapa = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
for (const i of ['', 'en/']) for (const l of ['eula', 'privacidad', 'borrar-datos']) if (!mapa.includes(`<loc>${SITIO}/${i}legal/${l}/</loc>`)) errores.push(`sitemap: falta ${i}legal/${l}/`);
for (const f of ['404.html', '_redirects', '_routes.json']) if (!existsSync(join(DIST, f))) errores.push(`falta ${f}`);
for (const f of todos.filter((x) => /\.(html|xml|txt|css|json)$/.test(x) && !x.includes('licencias')))
  for (const [c] of readFileSync(f, 'utf8').matchAll(/[\w.+-]+@[\w-]+\.[\w.-]*\w/g)) if (c !== CORREO) errores.push(`${f}: hay otro correo`);

// Las imágenes originales no se publican.
if (todos.some((f) => f.includes('originales'))) errores.push('originales/ está en dist/');
if (execFileSync('git', ['ls-files', '--', 'originales'], { encoding: 'utf8' }).trim()) errores.push('originales/ está en git');
if (!/^originales\/$/m.test(readFileSync('.gitignore', 'utf8'))) errores.push('originales/ no está en .gitignore');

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
