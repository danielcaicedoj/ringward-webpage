// Las páginas de cada sección, en el orden en que se leen, y sus apartados.
import type { Seccion } from '../textos';
import type { Articulo, Txt } from './tipos';
import { CIVILIZACIONES, PUEBLOS } from './mundo';

export interface Grupo {
  titulo?: Txt;
  articulos: Articulo[];
}

export const DICCIONARIO: Articulo | null = null;

export const ARTICULOS: Partial<Record<Seccion, Grupo[]>> = {
  mundo: [
    { titulo: ['Civilizaciones', 'Civilizations'], articulos: CIVILIZACIONES },
    { titulo: ['Los demás', 'Everyone else'], articulos: PUEBLOS },
  ],
};
