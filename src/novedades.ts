// Entradas del diario de desarrollo. Vacío hasta la primera entrada; el RSS y la página de Novedades leen de aquí.
import type { Idioma } from './textos';

export interface Novedad {
  id: string;
  fecha: string;
  titulo: Record<Idioma, string>;
  resumen: Record<Idioma, string>;
}

export const NOVEDADES: Novedad[] = [];
