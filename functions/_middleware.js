// Función de Cloudflare Pages: lleva www.ringward.org a ringward.org, con la misma ruta y los mismos parámetros.
// Las demás direcciones (ringward.org y *.pages.dev) siguen sin cambios. public/_routes.json deja fuera los archivos.

const CON_WWW = 'www.ringward.org';
const SIN_WWW = 'ringward.org';

export function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname !== CON_WWW) return next();
  url.protocol = 'https:';
  url.hostname = SIN_WWW;
  url.port = '';
  return Response.redirect(url.href, 301);
}
