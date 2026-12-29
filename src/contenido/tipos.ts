// Forma de las páginas de Mundo, Lenguas y Guía. Cada texto lleva sus dos idiomas juntos: [español, inglés].
import type { ImageMetadata } from 'astro';
import { TEXTOS, enlace, type Idioma, type Seccion } from '../textos';

export type Txt = readonly [es: string, en: string];
/** Un texto igual en los dos idiomas (nombres propios, palabras de una lengua, números) puede ir suelto. */
export type Celda = Txt | string;

/** Una imagen vale para los dos idiomas, o una para cada uno; null, si en ese idioma no hay. */
export type Foto = ImageMetadata | readonly [es: ImageMetadata | null, en: ImageMetadata | null];

export type Bloque =
  | { t: 'h'; x: Txt }
  | { t: 'p'; x: Txt }
  | { t: 'lista'; x: readonly Celda[] }
  | { t: 'pasos'; x: readonly Celda[] }
  | { t: 'cita'; x: Txt; de: Celda }
  | { t: 'ficha'; x: readonly (readonly [Celda, Celda])[] }
  | { t: 'tabla'; titulo: Txt; cab: readonly Celda[]; filas: readonly (readonly Celda[])[] }
  | { t: 'diccionario'; lengua: string; x: Txt }
  | { t: 'img'; src: Foto; alt: Txt };

export interface Articulo {
  /** Dirección en cada idioma, sin la sección. */
  ruta: Txt;
  titulo: Celda;
  resumen: Txt;
  escudo?: { src: ImageMetadata; alt: Txt };
  /** Color del pueblo en el juego: pinta el filo del título. */
  color?: string;
  bloques: readonly Bloque[];
}

/** Aquí, y no en lenguas.ts, porque también enlazan a ella los bloques. */
export const RUTA_DICCIONARIO: Txt = ['diccionario', 'dictionary'];

export const h = (es: string, en: string): Bloque => ({ t: 'h', x: [es, en] });
export const p = (es: string, en: string): Bloque => ({ t: 'p', x: [es, en] });
export const cita = (es: string, en: string, de: Celda): Bloque => ({ t: 'cita', x: [es, en], de });

const N = { es: 0, en: 1 } as const;
export const en = (x: Celda, idioma: Idioma): string => (typeof x === 'string' ? x : x[N[idioma]]);

export const foto = (f: Foto, idioma: Idioma): ImageMetadata | null => ('src' in f ? f : f[N[idioma]]);

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
/** Marcas de los textos: **negrita**, {tecla} y _palabra de una lengua del juego_. */
export const marcas = (s: string): string =>
  s
    .replace(/[&<>]/g, (c) => ESC[c])
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\{([^}]+)\}/g, '<kbd>$1</kbd>')
    .replace(/(^|[\s(«"¿¡])_([^_]+)_/g, '$1<i lang="art">$2</i>');

export const enlaceArticulo = (idioma: Idioma, seccion: Seccion, a: { ruta: Txt }): string =>
  enlace(`${idioma}/${TEXTOS[idioma].seccion[seccion].ruta}/${en(a.ruta, idioma)}/`);
