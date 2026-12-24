import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { NOVEDADES } from '../../novedades';
import { IDIOMAS, TEXTOS, enlacePagina, type Idioma } from '../../textos';

export const getStaticPaths = () => IDIOMAS.map((idioma) => ({ params: { idioma } }));

export function GET({ params, site }: APIContext) {
  const idioma = params.idioma as Idioma;
  const t = TEXTOS[idioma];
  const pagina = enlacePagina(idioma, 'novedades');
  return rss({
    title: t.rssTitulo,
    description: t.seccion.novedades.resumen,
    site: new URL(pagina, site),
    items: NOVEDADES.map((n) => ({
      title: n.titulo[idioma],
      description: n.resumen[idioma],
      pubDate: new Date(n.fecha),
      link: `${pagina}#${n.id}`,
    })),
    trailingSlash: false, // si no, añade una barra detrás del ancla y el enlace no llega a la entrada
    customData: `<language>${idioma}</language>`,
  });
}
