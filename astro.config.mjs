import { readdir, readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { BASE, SITIO } from './sitio.mjs';

/** El sitemap da siempre las direcciones de ringward.org, también cuando se publica dentro de una carpeta. */
const sitemapSinBase = {
  name: 'sitemap-sin-base',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!BASE) return;
      for (const f of (await readdir(dir)).filter((x) => /^sitemap.*\.xml$/.test(x))) {
        const archivo = new URL(f, dir);
        await writeFile(archivo, (await readFile(archivo, 'utf8')).replaceAll(`${SITIO}${BASE}/`, `${SITIO}/`));
      }
    },
  },
};

export default defineConfig({
  site: SITIO,
  base: BASE || '/',
  trailingSlash: 'always',
  // Los textos legales salen tal cual: sin cambiar comillas ni guiones.
  markdown: { smartypants: false },
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/404') }), sitemapSinBase],
});
