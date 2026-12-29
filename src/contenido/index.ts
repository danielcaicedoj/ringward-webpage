// Las páginas de cada sección, en el orden en que se leen, y sus apartados.
import type { Seccion } from '../textos';
import type { Articulo, Txt } from './tipos';
import { DICCIONARIO, LENGUAS } from './lenguas';
import { GUIA } from './guia';
import { CIVILIZACIONES, PUEBLOS } from './mundo';

export interface Grupo {
  titulo?: Txt;
  articulos: Articulo[];
}

export { DICCIONARIO };

export const ARTICULOS: Partial<Record<Seccion, Grupo[]>> = {
  mundo: [
    { titulo: ['Civilizaciones', 'Civilizations'], articulos: CIVILIZACIONES },
    { titulo: ['Los demás', 'Everyone else'], articulos: PUEBLOS },
  ],
  guia: GUIA,
  lenguas: [{ articulos: LENGUAS }, { titulo: ['Todas las palabras', 'Every word'], articulos: [DICCIONARIO] }],
};
