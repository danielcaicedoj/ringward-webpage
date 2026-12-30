// La dirección de la web. La usan astro.config.mjs y herramientas/revisar-enlaces.mjs.

/** Dirección definitiva: la de las canónicas, og:url, hreflang, el RSS, el sitemap y robots.txt, se publique donde se publique. */
export const SITIO = 'https://ringward.org';

/** Carpeta en la que se publica, sin barra al final ('' = la raíz, que es lo que usa Cloudflare). Solo la cambia la variable BASE_WEB. */
export const BASE = (process.env.BASE_WEB ?? '').replace(/^\/*|\/*$/g, '').replace(/^(?=.)/, '/');
