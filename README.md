# Web de Ringward: First Ring

Web estática hecha con [Astro](https://astro.build), en español (`/es/`) y en inglés (`/en/`). Dirección: https://ringward.org

```
npm ci
npm run dev      # verla mientras se cambia: http://localhost:4321/
npm run build    # construirla en dist/
npm run revisar  # enlaces, direcciones, idiomas, textos alternativos, correos y peso de la portada
npm run probar   # la redirección de www
npm run preview  # ver lo construido
```

- `src/textos.ts`: todos los textos, en los dos idiomas.
- `src/novedades.ts`: las entradas del diario de desarrollo (salen también en el RSS).
- `src/legal/`: el acuerdo de licencia y la política de privacidad. Se copian del original; no se editan aquí.
- `src/tema/`: colores, marcos y letra del juego. Se genera; no se edita aquí.
- `originales/`: imágenes de partida. No se suben ni se publican.

## Dirección

`sitio.mjs` guarda la dirección definitiva, https://ringward.org. La usan las canónicas, `og:url`, las etiquetas de idioma, el RSS y el
sitemap, se publique donde se publique. `public/robots.txt` y `functions/_middleware.js` la llevan escrita.

La carpeta en la que se publica sale de la variable `BASE_WEB`. Sin ella es `/`, que es lo que necesita Cloudflare. El flujo de GitHub Pages
la pone a `/ringward-webpage`. Para construir igual en Git Bash, escríbela sin la primera barra: `BASE_WEB=ringward-webpage npm run build`.

## Páginas legales

| Página | Español (original) | Inglés |
| --- | --- | --- |
| Acuerdo de licencia | `/legal/eula/` | `/en/legal/eula/` |
| Política de privacidad | `/legal/privacidad/` | `/en/legal/privacidad/` |
| Borrar los datos | `/legal/borrar-datos/` | `/en/legal/borrar-datos/` |

Sus direcciones no se cambian: hay enlaces a ellas desde el juego. En Cloudflare, `/es/legal/…` lleva a la española (`public/_redirects`).

## Publicar en Cloudflare Pages

| Ajuste | Valor |
| --- | --- |
| Framework preset | Astro (o None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | vacío (la raíz del repositorio) |
| Versión de Node | 24.21.0, que Cloudflare lee de `.node-version` |
| Variables | ninguna; no pongas `BASE_WEB` |

Pasos en el panel:

1. **El dominio.** Añade `ringward.org` a la cuenta de Cloudflare y pon en Porkbun los dos servidores de nombres que te dé. Espera a que el
   dominio salga como activo.
2. **El proyecto.** Workers & Pages → Create → Pages → conectar con Git → repositorio `ringward-webpage`, rama de producción `main`, con los
   ajustes de la tabla. Tiene que ser un proyecto de **Pages**, no un Worker.
3. **Los dominios.** En el proyecto, Custom domains: añade `ringward.org` y después `www.ringward.org`. Cloudflare crea los dos registros
   CNAME (con el proxy activado) hacia `<proyecto>.pages.dev`. Si había registros antiguos de `@` o `www`, bórralos antes.
4. **HTTPS.** En SSL/TLS → Edge Certificates, activa «Always Use HTTPS».
5. **El correo a la vista.** En Scrape Shield, desactiva «Email Address Obfuscation»: si no, cambia el correo de contacto por un aviso que
   necesita JavaScript.

### www.ringward.org

`functions/_middleware.js` responde con un 301 de `www.ringward.org` a `ringward.org`, con la misma ruta y los mismos parámetros.
`public/_routes.json` deja fuera los archivos (`/_astro/`, iconos y licencias), que se sirven sin gastar llamadas. `/es/legal/*` también
queda fuera, porque Cloudflare no aplica `_redirects` a lo que pasa por una función. `_redirects` no sirve para cambiar de dominio.

Cada página vista cuenta como una llamada del cupo diario gratuito de las funciones.

**Sin código.** En el panel del dominio, Rules → Redirect Rules, crea una regla:

- Si: Hostname es igual a `www.ringward.org`.
- Entonces: redirección dinámica a `concat("https://ringward.org", http.request.uri.path)`, código 301, con «Preserve query string».
- `www` necesita un registro de DNS con el proxy activado: vale el CNAME del paso 3, o un registro A a `192.0.2.1` si `www` no se añade al
  proyecto.

Con esa regla ya se pueden borrar `functions/` y `public/_routes.json`, y ninguna página gasta llamadas.

## GitHub Pages

Cada cambio en `main` se publica también en https://danielcaicedoj.github.io/ringward-webpage/ (`.github/workflows/publicar.yml`). Allí no
funcionan `_redirects` ni la función.

La letra es Jersey, de The Soft Type Project, con licencia SIL OFL 1.1 (`public/licencias/jersey-ofl.txt`).
El nombre, el logo y las imágenes del juego no se pueden reutilizar sin permiso.
