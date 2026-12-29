// Prueba la redirección de www (functions/_middleware.js) con peticiones simuladas, y qué rutas llegan a ella (_routes.json).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { onRequest } from '../functions/_middleware.js';

const PASA = new Response('la web');
const pedir = (url, opciones) => onRequest({ request: new Request(url, opciones), next: () => PASA });

for (const [desde, hasta] of [
  ['https://www.ringward.org/', 'https://ringward.org/'],
  ['https://www.ringward.org/es/novedades/?a=1&b=dos%20tres', 'https://ringward.org/es/novedades/?a=1&b=dos%20tres'],
  ['http://www.ringward.org/legal/eula', 'https://ringward.org/legal/eula'],
  ['https://WWW.ringward.org/en/?x=https://www.ringward.org/', 'https://ringward.org/en/?x=https://www.ringward.org/'],
  ['https://www.ringward.org//otra.example/x', 'https://ringward.org//otra.example/x'],
]) {
  const r = pedir(desde);
  assert.equal(r.status, 301, desde);
  assert.equal(r.headers.get('location'), hasta);
}
assert.equal(pedir('https://www.ringward.org/es/', { method: 'HEAD' }).status, 301);
for (const u of ['https://ringward.org/es/?a=1', 'https://ringward-webpage.pages.dev/es/', 'https://abc123.ringward-webpage.pages.dev/', 'https://www.ringward.org.example/'])
  assert.equal(pedir(u), PASA, u);

const rutas = JSON.parse(readFileSync(new URL('../public/_routes.json', import.meta.url), 'utf8'));
const casa = (regla, ruta) => (regla.endsWith('*') ? ruta.startsWith(regla.slice(0, -1)) : ruta === regla);
const llega = (ruta) => rutas.include.some((r) => casa(r, ruta)) && !rutas.exclude.some((r) => casa(r, ruta));
assert.equal(rutas.version, 1);
assert.ok(rutas.include.length + rutas.exclude.length <= 100);
for (const r of ['/', '/es/', '/en/news/', '/legal/eula', '/en/legal/eula/', '/no-existe']) assert.ok(llega(r), r);
// Si /es/legal/ llegara a la función, Cloudflare no aplicaría _redirects.
for (const r of ['/_astro/x.css', '/_astro/x.webp', '/_astro/x.woff2', '/icono.png', '/es/legal/eula']) assert.ok(!llega(r), r);

console.log('Bien: www redirige con ruta y parámetros, lo demás pasa, y los archivos no gastan llamadas.');
