import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { NOVEDADES } from '../../novedades';
import { IDIOMAS, TEXTOS, absoluta, enlacePagina, type Idioma } from '../../textos';

export const getStaticPaths = () => IDIOMAS.map((idioma) => ({ params: { idioma } }));

export function GET({ params }: APIContext) {
  const idioma = params.idioma as Idioma;
  const t = TEXTOS[idioma];
  const pagina = absoluta(enlacePagina(idioma, 'novedades'));
  return rss({
    title: t.rssTitulo,
    description: t.seccion.novedades.resumen,
    site: pagina,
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
