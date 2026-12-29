// Textos de la web en los dos idiomas. La clave de cada sección es la misma; la dirección cambia con el idioma.

export const IDIOMAS = ['es', 'en'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const SECCIONES = ['juego', 'novedades', 'mundo', 'lenguas', 'libro', 'guia', 'acerca'] as const;
export type Seccion = (typeof SECCIONES)[number];

// Páginas legales. Su dirección es la misma en los dos idiomas: el juego enlaza a ella.
export const LEGALES = ['eula', 'privacidad', 'borrar-datos'] as const;
export type Legal = (typeof LEGALES)[number];
export type Pagina = 'inicio' | Seccion | Legal;

export const CORREO = 'contacto@ringward.org';

interface TextosSeccion {
  ruta: string;
  menu: string;
  titulo: string;
  resumen: string;
  descripcion: string;
}

interface Textos {
  idioma: string;
  saltar: string;
  menu: string;
  menuPrincipal: string;
  otroIdioma: string;
  inicio: { menu: string; titulo: string; descripcion: string; frase: string; estado: string; estadoTexto: string; recorre: string };
  preparacion: string;
  preparacionTexto: string;
  volver: string;
  anterior: string;
  siguiente: string;
  todas: string;
  rssTexto: string;
  rssTitulo: string;
  altTaberna: string;
  licenciaFuente: string;
  noEncontrada: { titulo: string; texto: string; boton: string };
  contacto: string;
  legal: Record<Legal, { menu: string; titulo: string; descripcion: string }>;
  borrar: {
    presentacion: string;
    dentro: string;
    pasos: string[];
    efecto: string;
    fuera: string;
    escribe: string;
    con: string;
    datos: string[];
    plazo: string;
    plazoTexto: string;
    partidas: string;
    partidasTexto: string;
  };
  seccion: Record<Seccion, TextosSeccion>;
}

export const TEXTOS: Record<Idioma, Textos> = {
  es: {
    idioma: 'Español',
    saltar: 'Saltar al contenido',
    menu: 'Menú',
    menuPrincipal: 'Menú principal',
    otroIdioma: 'English',
    inicio: {
      menu: 'Inicio',
      titulo: 'Ringward: First Ring',
      descripcion: 'Ringward: First Ring, un juego de rol de mundo abierto hecho de bloques. En desarrollo.',
      frase: 'Un juego de rol de mundo abierto hecho de bloques, en un mundo de anillos.',
      estado: 'En desarrollo',
      estadoTexto: 'El juego todavía no se puede descargar.',
      recorre: 'Qué habrá en esta web',
    },
    preparacion: 'En preparación',
    preparacionTexto: 'Esta sección todavía está vacía.',
    volver: 'Volver al inicio',
    anterior: 'Anterior',
    siguiente: 'Siguiente',
    todas: 'Ver toda la sección',
    rssTexto: 'Seguir las novedades por RSS',
    rssTitulo: 'Novedades de Ringward',
    altTaberna: 'Cuatro aventureros hechos de bloques brindan con jarras en una taberna, junto a la chimenea: una figura rubia de orejas puntiagudas, un caballero con armadura, un orco y un goblin.',
    licenciaFuente: 'Licencia de la letra Jersey (SIL OFL 1.1)',
    noEncontrada: { titulo: 'Esta página no existe', texto: 'Puede que la dirección esté mal escrita o que la página haya cambiado de sitio.', boton: 'Ir al inicio' },
    contacto: 'Contacto',
    legal: {
      eula: { menu: 'Acuerdo de licencia', titulo: 'Acuerdo de licencia (EULA)', descripcion: 'Acuerdo de licencia de usuario final (EULA) de Ringward.' },
      privacidad: { menu: 'Privacidad', titulo: 'Política de privacidad', descripcion: 'Política de privacidad de Ringward: qué datos se usan al jugar, para qué y cómo borrarlos.' },
      'borrar-datos': { menu: 'Borrar mis datos', titulo: 'Borrar tus datos en línea', descripcion: 'Cómo borrar los datos que Ringward usa para jugar en línea, con el juego instalado o sin él.' },
    },
    borrar: {
      presentacion: 'Aquí se explica cómo borrar los datos que Ringward usa para jugar en línea. Es el punto 7 de la',
      dentro: 'Dentro del juego',
      pasos: [
        'Abre Opciones.',
        'Elige «Borrar mis datos en línea».',
        'Al terminar, el juego te ofrece un correo ya escrito. Envíalo para pedirnos que borremos lo que quede en el servicio en línea.',
      ],
      efecto: 'Esto borra el identificador anónimo de tu dispositivo, así que nadie puede volver a entrar como ese jugador.',
      fuera: 'Sin el juego instalado',
      escribe: 'Escribe a',
      con: 'con estos datos:',
      datos: ['Tu código de jugador, que se ve en Opciones, dentro del juego.', 'Tu nombre en el juego.'],
      plazo: 'Cuánto tardamos',
      plazoTexto: 'Contestamos en un plazo de 15 días hábiles.',
      partidas: 'Tus partidas',
      partidasTexto: 'Las partidas se guardan solo en tu dispositivo. Se borran desinstalando el juego o desde el menú de partidas.',
    },
    seccion: {
      juego: { ruta: 'juego', menu: 'El juego', titulo: 'El juego', resumen: 'Qué es Ringward, cómo se juega y capturas.', descripcion: 'Qué es Ringward: First Ring y cómo se juega. Sección en preparación.' },
      novedades: { ruta: 'novedades', menu: 'Novedades', titulo: 'Novedades', resumen: 'El diario de desarrollo, versión a versión.', descripcion: 'El diario de desarrollo de Ringward: First Ring, versión a versión.' },
      mundo: { ruta: 'mundo', menu: 'El mundo', titulo: 'El mundo', resumen: 'Un mundo de anillos, unos dentro de otros. Aquí tienes quién vive en ellos, quién manda y con quién conviene llevarse bien.', descripcion: 'El mundo de Ringward: sus civilizaciones, los pueblos de los reinos y las ciudades perdidas.' },
      lenguas: { ruta: 'lenguas', menu: 'Lenguas', titulo: 'Lenguas', resumen: 'Seis lenguas inventadas para el juego: quién las habla, cómo suenan y cómo se forma un nombre.', descripcion: 'Las lenguas del mundo de Ringward: pronunciación, reglas básicas, frases útiles y un diccionario con buscador.' },
      libro: { ruta: 'libro', menu: 'El libro', titulo: 'El libro', resumen: 'Entre cicatrices y promesas, por capítulos.', descripcion: 'Entre cicatrices y promesas, el libro del mundo de Ringward. Sección en preparación.' },
      guia: { ruta: 'guia', menu: 'Guía', titulo: 'Guía', resumen: 'Cómo se juega, paso a paso, en los dos primeros anillos.', descripcion: 'La guía de Ringward: First Ring: controles, combate, oficios, tu isla, pesca, comercio y más.' },
      acerca: { ruta: 'acerca-de', menu: 'Acerca de', titulo: 'Acerca de', resumen: 'Sobre el juego.', descripcion: 'Acerca de Ringward: First Ring.' },
    },
  },
  en: {
    idioma: 'English',
    saltar: 'Skip to content',
    menu: 'Menu',
    menuPrincipal: 'Main menu',
    otroIdioma: 'Español',
    inicio: {
      menu: 'Home',
      titulo: 'Ringward: First Ring',
      descripcion: 'Ringward: First Ring, an open-world role-playing game made of blocks. In development.',
      frase: 'An open-world role-playing game made of blocks, set in a world of rings.',
      estado: 'In development',
      estadoTexto: 'The game is not available to download yet.',
      recorre: 'What this site will have',
    },
    preparacion: 'In preparation',
    preparacionTexto: 'This section is still empty.',
    volver: 'Back to home',
    anterior: 'Previous',
    siguiente: 'Next',
    todas: 'See the whole section',
    rssTexto: 'Follow the news by RSS',
    rssTitulo: 'Ringward news',
    altTaberna: 'Four adventurers made of blocks raise their mugs in a tavern, by the fireplace: a blond figure with pointed ears, a knight in armour, an orc and a goblin.',
    licenciaFuente: 'Jersey font licence (SIL OFL 1.1)',
    noEncontrada: { titulo: 'This page does not exist', texto: 'The address may be misspelled, or the page may have moved.', boton: 'Go to home' },
    contacto: 'Contact',
    legal: {
      eula: { menu: 'License agreement', titulo: 'License agreement (EULA)', descripcion: 'Ringward End User License Agreement (EULA).' },
      privacidad: { menu: 'Privacy', titulo: 'Privacy policy', descripcion: 'Ringward privacy policy: what data is used when you play, what for, and how to delete it.' },
      'borrar-datos': { menu: 'Delete my data', titulo: 'Deleting your online data', descripcion: 'How to delete the data Ringward uses for online play, with or without the game installed.' },
    },
    borrar: {
      presentacion: 'This page explains how to delete the data Ringward uses for online play. It is point 7 of the',
      dentro: 'Inside the game',
      pasos: [
        'Open Options.',
        'Choose "Delete my online data".',
        'When it finishes, the game offers you an email, already written. Send it to ask us to delete whatever is left in the online service.',
      ],
      efecto: 'This deletes the anonymous identifier of your device, so nobody can sign in as that player again.',
      fuera: 'Without the game installed',
      escribe: 'Write to',
      con: 'with these details:',
      datos: ['Your player code, which you can see in Options, inside the game.', 'Your name in the game.'],
      plazo: 'How long we take',
      plazoTexto: 'We answer within 15 business days.',
      partidas: 'Your saves',
      partidasTexto: 'Saves are stored only on your device. They are deleted by uninstalling the game or from the saves menu.',
    },
    seccion: {
      juego: { ruta: 'game', menu: 'The game', titulo: 'The game', resumen: 'What Ringward is, how it plays, and screenshots.', descripcion: 'What Ringward: First Ring is and how it plays. Section in preparation.' },
      novedades: { ruta: 'news', menu: 'News', titulo: 'News', resumen: 'The development diary, version by version.', descripcion: 'The development diary of Ringward: First Ring, version by version.' },
      mundo: { ruta: 'world', menu: 'The world', titulo: 'The world', resumen: 'A world of rings, one inside another. Here is who lives in them, who rules, and who is worth keeping on your good side.', descripcion: 'The world of Ringward: its civilizations, the peoples of the realms and the lost cities.' },
      lenguas: { ruta: 'languages', menu: 'Languages', titulo: 'Languages', resumen: 'Six languages invented for the game: who speaks them, how they sound and how a name is made.', descripcion: 'The languages of the world of Ringward: pronunciation, basic rules, useful phrases and a searchable dictionary.' },
      libro: { ruta: 'book', menu: 'The book', titulo: 'The book', resumen: 'Entre cicatrices y promesas, chapter by chapter.', descripcion: 'Entre cicatrices y promesas, the book set in the world of Ringward. Section in preparation.' },
      guia: { ruta: 'guide', menu: 'Guide', titulo: 'Guide', resumen: 'How to play, step by step, in the first two rings.', descripcion: 'The Ringward: First Ring guide: controls, combat, trades, your island, fishing, trading and more.' },
      acerca: { ruta: 'about', menu: 'About', titulo: 'About', resumen: 'About the game.', descripcion: 'About Ringward: First Ring.' },
    },
  },
};

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Dirección de un archivo o página de la web, con la carpeta base delante. */
export const enlace = (ruta: string) => `${BASE}/${ruta}`;

export const esLegal = (pagina: Pagina): pagina is Legal => (LEGALES as readonly string[]).includes(pagina);

/** Dirección de una página en un idioma. Las legales en español, que son las originales, van sin idioma. */
export const enlacePagina = (idioma: Idioma, pagina: Pagina) => {
  if (pagina === 'inicio') return enlace(`${idioma}/`);
  if (esLegal(pagina)) return enlace(`${idioma === 'es' ? '' : `${idioma}/`}legal/${pagina}/`);
  return enlace(`${idioma}/${TEXTOS[idioma].seccion[pagina].ruta}/`);
};

/** Dirección completa y definitiva, en ringward.org y sin la carpeta base: canónicas, og:url, hreflang y RSS. */
export const absoluta = (ruta: string) => new URL(ruta.slice(BASE.length), import.meta.env.SITE).href;

export const otroIdioma = (idioma: Idioma): Idioma => (idioma === 'es' ? 'en' : 'es');
