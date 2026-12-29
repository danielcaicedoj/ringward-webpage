// La dirección de la web. La usan astro.config.mjs y herramientas/revisar-enlaces.mjs.

/** Dirección definitiva: la de las canónicas, og:url, hreflang, el RSS, el sitemap y robots.txt, se publique donde se publique. */
export const SITIO = 'https://ringward.org';

/** Carpeta en la que se publica, sin barra al final ('' en Cloudflare). Solo la cambia el flujo de GitHub Pages, con BASE_WEB. */
export const BASE = (process.env.BASE_WEB ?? '').replace(/^\/*|\/*$/g, '').replace(/^(?=.)/, '/');
