// Entradas del diario de desarrollo, la más reciente primero. El RSS y la página de Novedades leen de aquí.
import type { ImageMetadata } from 'astro';
import conversacion from './imagenes/conversacion.png';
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
    id: 'vecinos-vivos',
    fecha: '2026-12-24',
    titulo: { es: 'Vecinos con memoria y jugadores simulados', en: 'Townsfolk who remember, and simulated players' },
    resumen: {
      es: 'La gente del mundo tiene ahora carácter, recuerdos y una vida propia, y por los caminos te cruzas con aventureros que juegan su propia partida.',
      en: 'The people of the world now have a personality, memories and a life of their own, and on the road you meet adventurers playing their own game.',
    },
    puntos: {
      es: [
        'Cada vecino tiene su forma de ser, su ánimo y sus rutinas. Recuerda lo que haces por él, y su Amistad cambia cómo te trata y qué precio te pone.',
        'Conversaciones nuevas: pregúntales por su vida, pide noticias, regatea o hazles un regalo que les guste.',
        'Cada partida tiene de 8 a 12 jugadores simulados: suben de nivel, comercian, exploran criptas y escriben en el chat. Pueden ser tus amigos o retarte a un duelo.',
        'Familias, amistades y enemistades entre vecinos: lo que haces por uno les llega a los suyos.',
        'Cortejo, citas y boda, con un rito distinto según la religión. Dos jugadores también pueden unirse.',
      ],
      en: [
        'Everyone has their own personality, mood and daily routine. They remember what you do for them, and their Friendship changes how they treat you and the prices they ask.',
        'New conversations: ask about their life, hear the news, haggle, or give them a present they will like.',
        'Between 8 and 12 simulated players in each game: they level up, trade, explore crypts and write in the chat. They can become your friends or challenge you to a duel.',
        'Families, friendships and feuds between neighbours: what you do for one person reaches those close to them.',
        'Courting, dates and weddings, with a different rite for each religion. Two players can be joined too.',
      ],
    },
    imagen: {
      archivo: conversacion,
      alt: {
        es: 'Conversación con Iker, un comerciante enfadado: su ficha, su Amistad y las opciones para comerciar, preguntarle por su vida, pedir novedades o regalarle algo.',
        en: 'A conversation, in Spanish, with Iker, an angry merchant: his profile, his Friendship, and options to trade, ask about his life, hear the news or give him a present.',
      },
    },
  },
  {
    id: 'companeros',
    fecha: '2026-12-24',
    titulo: { es: 'Compañeros de aventura y bastón de curación', en: 'Adventuring companions and the healing staff' },
    resumen: {
      es: 'Ya no hace falta ir solo: contrata compañeros, dales órdenes y cuida de ellos. Y hay un arma nueva para quien prefiera curar.',
      en: 'You no longer have to travel alone: hire companions, give them orders and look after them. And there is a new weapon for those who would rather heal.',
    },
    puntos: {
      es: [
        'Grupos de hasta cuatro, entre jugadores y compañeros. Los encuentras en el Gremio y en las tabernas.',
        'Seis formas de pelear, del guardián al sanador. Pactas con ellos una parte de la recompensa o un sueldo.',
        'Llevas a todos desde la ventana de tu grupo, y la tecla V cambia la postura de todos: agresivos, defensivos, pasivos o esperando.',
        'Si un compañero cae, puedes levantarlo. Si lo rematan, queda el Rito del Regreso, caro y difícil, para traerlo de vuelta.',
        'Bastón de curación: una clase de arma nueva, con sus cuatro habilidades, que cura a los tuyos y daña más a los no muertos.',
      ],
      en: [
        'Parties of up to four, players and companions together. You will find companions at the Guild and in taverns.',
        'Six ways to fight, from guardian to healer. You agree on a share of the reward or a wage.',
        'You manage everyone from the party window, and V changes everyone\'s stance: aggressive, defensive, passive or waiting.',
        'If a companion falls, you can help them up. If they are finished off, there is the costly and difficult Rite of Return to bring them back.',
        'Healing staff: a new weapon class with four abilities of its own, which heals your side and deals more damage to the undead.',
      ],
    },
  },
  {
    id: 'pueblos-y-reinos',
    fecha: '2026-12-24',
    titulo: { es: 'Pueblos y reinos que reaccionan', en: 'Towns and kingdoms that react' },
    resumen: {
      es: 'Enemigos que vuelven a por ti, testigos que hablan, reyes con ambiciones y mercados que notan lo que vendes.',
      en: 'Enemies who come back for you, witnesses who talk, kings with ambitions, and markets that notice what you sell.',
    },
    puntos: {
      es: [
        'Algunos enemigos que te vencen o se te escapan ganan un nombre, recuerdan la pelea y vuelven más fuertes.',
        'Las misiones de los pueblos salen de lo que les pasa: falta un material, hay un nido cerca o una caravana no ha llegado.',
        'Un delito cuenta cuando alguien lo ve y lo cuenta. Puedes pagar la multa o convencer al testigo.',
        'Los reyes declaran guerras y firman alianzas por sus propios motivos. En tus bases, los soldados tienen moral y lealtad.',
        'Los precios suben y bajan según lo que sobra y lo que falta, y cada ruta de caravanas tiene su caravanero, que recuerda si lo ayudaste.',
        'Los templos celebran fiestas, y tus mascotas y monturas tienen su propio carácter.',
      ],
      en: [
        'Some enemies who beat you or get away earn a name, remember the fight and come back stronger.',
        'Town quests come from what is really going on: a material is running out, there is a nest nearby, or a caravan never arrived.',
        'A crime counts once someone sees it and tells. You can pay the fine or win the witness over.',
        'Kings declare wars and sign alliances for reasons of their own. At your bases, soldiers have morale and loyalty.',
        'Prices rise and fall with what is plentiful and what is scarce, and each caravan route has its own caravaneer, who remembers whether you helped.',
        'Temples hold festivals, and your pets and mounts have a character of their own.',
      ],
    },
  },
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
