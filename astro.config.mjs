import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Con un dominio propio: cambiar `site` y dejar `base` en '/'.
export default defineConfig({
  site: 'https://danielcaicedoj.github.io',
  base: '/ringward-web',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/404') })],
});
