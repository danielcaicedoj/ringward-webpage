// Entradas del diario de desarrollo, la más reciente primero. El RSS y la página de Novedades leen de aquí.
import type { ImageMetadata } from 'astro';
import plantas from './imagenes/plantas-medicinales.png';
import type { Idioma } from './textos';

export interface Novedad {
  id: string;
  fecha: string;
  titulo: Record<Idioma, string>;
  resumen: Record<Idioma, string>;
  puntos: Record<Idioma, string[]>;
  imagen?: { archivo: ImageMetadata; alt: Record<Idioma, string> };
}

export const NOVEDADES: Novedad[] = [
  {
    id: 'plantas-medicinales',
    fecha: '2026-12-23',
    titulo: { es: 'Plantas medicinales y una alquimia nueva', en: 'Medicinal plants and a new alchemy' },
    resumen: {
      es: 'Hay 61 plantas medicinales repartidas por los biomas, y con ellas ya puedes inventar tus propias pociones.',
      en: 'There are 61 medicinal plants spread across the biomes, and you can now use them to invent your own potions.',
    },
    puntos: {
      es: [
        'Cuatro rarezas, de las comunes a las que solo crecen en las tierras oscuras. También se cultivan en tu isla.',
        'En la mesa de pociones mezclas por esencias: la que manda decide el efecto. Ves lo que va a salir antes de gastar nada.',
        'Infusiones, decocciones, tinturas y ungüentos en la mesa; jarabes en la cocina, polvos en el molino de mano y cataplasmas a mano.',
        'Cuidado con las plantas tóxicas: mal preparadas, envenenan a quien se las bebe.',
        'Cuatro aceites para untar el arma, la poción de Alivio y el Velo, un efecto con el que los enemigos tardan más en verte.',
      ],
      en: [
        'Four rarities, from common plants to ones that grow only in the dark lands. You can also farm them on your island.',
        'At the potion table you mix by essence: the strongest one decides the effect. You see the result before using anything up.',
        'Infusions, decoctions, tinctures and ointments at the table; syrups in the kitchen, powders in the hand mill, and poultices by hand.',
        'Beware of toxic plants: badly prepared, they poison whoever drinks them.',
        'Four oils to coat your weapon, the Relief potion, and Veil, an effect that makes enemies slower to notice you.',
      ],
    },
    imagen: {
      archivo: plantas,
      alt: { es: 'Los iconos en pixel art de las 61 plantas medicinales.', en: 'The pixel art icons of the 61 medicinal plants.' },
    },
  },
  {
    id: 'peleas-mas-fluidas',
    fecha: '2026-12-23',
    titulo: { es: 'Peleas con muchos enemigos, más fluidas', en: 'Smoother fights against many enemies' },
    resumen: {
      es: 'El juego aguanta mejor las peleas con muchas criaturas a la vez. Con grupos enormes todavía puede ir lento: seguimos en ello.',
      en: 'The game copes better with fights against many creatures at once. Huge groups can still slow it down: we are still working on it.',
    },
    puntos: {
      es: [
        'Las oleadas aparecen y caen con menos tirones.',
        'Menos parones la primera vez que sale una criatura o un hechizo.',
        'En multijugador, los enemigos se mueven con menos saltos.',
        'Opciones gráficas nuevas: más tipos de suavizado de bordes, oclusión ambiental en tres pasos y sombras de criaturas.',
      ],
      en: [
        'Waves of enemies appear and fall with less stutter.',
        'Fewer hitches the first time a creature or spell shows up.',
        'In multiplayer, enemies move with fewer jumps.',
        'New graphics options: more kinds of anti-aliasing, ambient occlusion in three steps, and creature shadows.',
      ],
    },
  },
];
