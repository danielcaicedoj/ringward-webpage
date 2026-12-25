// Entradas del diario de desarrollo, la más reciente primero. El RSS y la página de Novedades leen de aquí.
import type { ImageMetadata } from 'astro';
import conversacion from './imagenes/conversacion.png';
import plantas from './imagenes/plantas-medicinales.png';
import campamentoRuhai from './imagenes/campamento-ruhai.png';
import gromgatt from './imagenes/gromgatt-gran-salon.png';
import lumbral from './imagenes/lumbral-biblioteca.png';
import gremio from './imagenes/gremio-curtidores.png';
import lonja from './imagenes/lonja-mayor.png';
import escritura from './imagenes/escritura.png';
import tumba from './imagenes/mazmorra-tumba.png';
import pesca from './imagenes/pesca.png';
import armaduras from './imagenes/armaduras-por-piezas.png';
import armas from './imagenes/armas-por-piezas.png';
import carta from './imagenes/mision-carta.png';
import faro from './imagenes/isla-del-faro.png';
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
    id: 'pesca',
    fecha: '2026-12-25',
    titulo: { es: 'Ya se puede pescar', en: 'You can now go fishing' },
    resumen: {
      es: 'Un oficio nuevo: 48 peces y 9 legendarios repartidos por mares, ríos, lagos, estanques y charcas.',
      en: 'A new trade: 48 fish and 9 legendary ones, spread across seas, rivers, lakes, ponds and marsh pools.',
    },
    puntos: {
      es: [
        'Lanza el corcho, responde cuando pique y gana el tira y afloja: tienes que mantener al pez dentro de la red.',
        'Lo que pica depende del agua, del lugar y de la hora. Hay nueve cañas, y cada una sirve para aguas más lejanas que la anterior.',
        'Busca los bancos de peces: ahí pican antes. En los dorados, con la caña, el cebo y la hora adecuados, puede picar un legendario.',
        'El pescado se cocina, se vende y sirve para domar algunas mascotas y monturas. También puedes sacar un cofrecito, un mensaje en una botella o una bota vieja.',
        'En algunos pueblos cerca del agua vive un pescador, que paga mejor los peces y tiene encargos.',
        'El Bestiario tiene una pestaña para los peces, y el primer legendario de cada clase te da un trofeo para la pared.',
        'En compañía, cada uno pesca lo suyo y ve pescar a los demás.',
      ],
      en: [
        'Cast your float, react when something bites and win the tug of war: you have to keep the fish inside the net.',
        'What bites depends on the water, the place and the time of day. There are nine rods, each one fit for more distant waters than the last.',
        'Look for schools of fish: they bite sooner there. In the golden ones, with the right rod, bait and hour, a legendary fish may bite.',
        'Fish can be cooked, sold and used to tame some pets and mounts. You may also pull up a small chest, a message in a bottle or an old boot.',
        'Some towns near the water have a fisher, who pays more for your catch and has tasks for you.',
        'The Bestiary has a tab for fish, and the first legendary fish of each kind earns you a trophy for your wall.',
        'When you play with others, everyone lands their own fish and can watch the rest at it.',
      ],
    },
    imagen: {
      archivo: pesca,
      alt: {
        es: 'Un personaje pesca desde la orilla: el sedal llega hasta un corcho rojo y, encima de él, una barra muestra al pez dentro de la red.',
        en: 'A character fishing from the shore: the line runs out to a red float and, above the character, a bar shows the fish inside the net.',
      },
    },
  },
  {
    id: 'personajes-viajeros',
    fecha: '2026-12-25',
    titulo: { es: 'Tu personaje viaja contigo', en: 'Your character travels with you' },
    resumen: {
      es: 'El personaje y el mundo se guardan por separado: con el mismo personaje puedes entrar en cualquiera de tus mundos o en el de un amigo.',
      en: 'Characters and worlds are now saved separately: the same character can enter any of your worlds, or a friend\'s.',
    },
    puntos: {
      es: [
        'Viajan contigo el nivel, el equipo, el dinero, los oficios, los logros y el Bestiario, además de la mascota y la montura que lleves.',
        'Cada mundo guarda lo que hiciste en él: tus casas, tu reputación, tus misiones y el mapa que has explorado.',
        'Para jugar, eliges personaje y luego mundo, y puedes abrir ese mundo a tus amigos.',
        'En un mundo con trucos se pierden los logros. El juego te avisa antes de entrar, y en compañía cada jugador decide si sigue.',
        'Cada personaje tiene copias de seguridad, y las partidas de antes se convierten solas.',
      ],
      en: [
        'Your level, gear, money, trades, achievements and Bestiary come with you, along with the pet and the mount you have with you.',
        'Each world keeps what you did there: your houses, your reputation, your quests and the map you have explored.',
        'To play, you pick a character and then a world, and you can open that world to your friends.',
        'Worlds with cheats cost you your achievements. The game warns you before you enter, and when you play with others, each player decides whether to stay.',
        'Every character has backup copies, and older saves are converted automatically.',
      ],
    },
  },
  {
    id: 'armaduras-por-piezas',
    fecha: '2026-12-25',
    titulo: { es: 'Armaduras a tu medida', en: 'Armour made to measure' },
    resumen: {
      es: 'Metal, cuero o tela: ahora eliges cómo está hecha cada pieza de tu armadura y qué lleva por dentro.',
      en: 'Metal, leather or cloth: you now choose how each piece of your armour is made and what goes inside it.',
    },
    puntos: {
      es: [
        'En el metal y el cuero eliges hechura y forro: placas, malla, escamas, cuero cocido, piel de abrigo, seda...',
        'La armadura de tela es nueva y está pensada para magos y curanderos. Eliges tejido y bordado, y hay nueve telas.',
        'Resistencias al sangrado, al aturdimiento, a los empujones, a la perforación y a los ataques a distancia. Ninguna hechura es la mejor en todo.',
        'Algunas criaturas ahora te hacen sangrar, y otras atraviesan parte de tu defensa.',
        'Los cascos se adaptan a las ocho razas, con sitio para orejas, colmillos, hocicos y crestas.',
      ],
      en: [
        'For metal and leather you choose the build and the lining: plates, mail, scales, boiled leather, warm fur, silk...',
        'Cloth armour is new and made with mages and healers in mind. You choose the weave and the embroidery, and there are nine cloths.',
        'Resistance to bleeding, stuns, knockback, piercing and ranged attacks. No single build is best at everything.',
        'Some creatures can now make you bleed, and others pierce part of your defence.',
        'Helmets fit all eight races, with room for ears, tusks, snouts and crests.',
      ],
    },
    imagen: {
      archivo: armaduras,
      alt: {
        es: 'Seis armaduras de metal, cuero y tela, una por fila, puestas en personajes de las ocho razas.',
        en: 'Six suits of metal, leather and cloth armour, one per row, worn by characters of all eight races.',
      },
    },
  },
  {
    id: 'armas-por-piezas',
    fecha: '2026-12-25',
    titulo: { es: 'Fabrica tus armas pieza a pieza', en: 'Build your weapons piece by piece' },
    resumen: {
      es: 'Al fabricar un arma eliges sus dos piezas, y con ellas cambian su aspecto y su forma de pegar.',
      en: 'When you craft a weapon you choose its two parts, and they change how it looks and how it hits.',
    },
    puntos: {
      es: [
        'Cabezal y mango en las armas de cerca, palas y cuerda en los arcos, arco y mecanismo en las ballestas, forma y refuerzo en los escudos.',
        'Cada pieza da algo y quita algo: más daño y menos velocidad, más alcance, golpes que hacen sangrar o que atraviesan la defensa.',
        'Ves el arma en 3D y lo que cambia antes de gastar los materiales.',
        'En los bastones eliges el remate, que solo cambia el aspecto.',
        'Las piezas mejores se abren al subir de rango en el oficio. También puedes despiezar un arma para aprender de ella.',
        'La katana ya se puede forjar, en los nueve metales.',
      ],
      en: [
        'Head and grip for melee weapons, limbs and string for bows, prod and mechanism for crossbows, shape and reinforcement for shields.',
        'Every part gives something and takes something away: more damage but less speed, longer reach, blows that cause bleeding or pierce defence.',
        'You see the weapon in 3D, and what changes, before using up any materials.',
        'For staffs you choose the headpiece, which only changes how they look.',
        'Better parts unlock as you rise through the ranks of the trade. You can also take a weapon apart to learn from it.',
        'Katanas can now be forged, in all nine metals.',
      ],
    },
    imagen: {
      archivo: armas,
      alt: {
        es: 'La ventana del yunque con un estoque de hierro: el arma en 3D, las listas para elegir cabezal y mango, y lo que cambia con ellos.',
        en: 'The anvil window, in Spanish, with an iron estoc: the weapon in 3D, the lists to choose its head and grip, and what they change.',
      },
    },
  },
  {
    id: 'misiones-por-pasos',
    fecha: '2026-12-25',
    titulo: { es: 'Misiones con decisiones', en: 'Quests with choices' },
    resumen: {
      es: 'Catorce historias de varios pasos que nacen de lo que le pasa a la gente de los pueblos, y que acaban según lo que decidas.',
      en: 'Fourteen stories in several steps that grow out of what happens to the people in the towns, and that end according to what you decide.',
    },
    puntos: {
      es: [
        'Un ladrón en el pueblo, una fiebre, dos vecinos enfrentados, una boda sin anillo, una carta que nadie debe verte llevar...',
        'Pregunta a los vecinos si tienen trabajo, o mira el cartel especial del Gremio.',
        'Sigue huellas, busca pistas, convence, pon paz, acusa o perdona. Puedes vencer a alguien sin matarlo.',
        'Lo que decides se nota después: en los precios, en tu reputación y en lo que la gente recuerda de ti.',
        'Si fallas, no muere nadie por ello, pero alguien puede volver herido.',
        'Un diario nuevo, en la tecla J, guarda tus misiones y tus pistas.',
      ],
      en: [
        'A thief in town, a fever, two feuding neighbours, a wedding without a ring, a letter no one must see you carry...',
        'Ask the townsfolk if they have any work, or look at the special notice at the Guild.',
        'Follow tracks, look for clues, persuade, make peace, accuse or forgive. You can defeat someone without killing them.',
        'What you decide shows later: in the prices, in your reputation and in what people remember about you.',
        'If you fail, no one dies because of it, but someone may come back hurt.',
        'A new journal, on the J key, keeps your quests and your clues.',
      ],
    },
    imagen: {
      archivo: carta,
      alt: {
        es: 'Dalia, una vecina, te pide que lleves una carta en secreto a otro pueblo, con los botones para aceptar o volver.',
        en: 'A conversation, in Spanish, in which Dalia, a townswoman, asks you to carry a letter to another town in secret, with buttons to accept or go back.',
      },
    },
  },
  {
    id: 'isla-del-faro',
    fecha: '2026-12-25',
    titulo: { es: 'La Isla del Faro, tu primer destino', en: 'Lighthouse Isle, your first destination' },
    resumen: {
      es: 'Los personajes nuevos empiezan en una isla tranquila donde se aprende a jugar jugando, en unos 25 minutos.',
      en: 'New characters start on a quiet island where you learn to play by playing, in about 25 minutes.',
    },
    puntos: {
      es: [
        'Nueve paradas: el muelle, el bosque y la cantera, el taller, la armería, los prados, una gruta, la aldea, el establo y el faro.',
        'En la armería pruebas doce armas con todas sus habilidades antes de quedarte con una.',
        'Aquí morir no cuesta nada, y los golpes duelen la mitad.',
        'Al encender el faro llega el barco. Eliges en qué ciudad de la costa empezar y te vas con equipo, provisiones y un caballo.',
        'Se puede hacer en compañía. Cuando la hayas terminado una vez, tus siguientes personajes podrán saltársela.',
      ],
      en: [
        'Nine stops: the dock, the woods and quarry, the workshop, the armoury, the meadows, a grotto, the village, the stable and the lighthouse.',
        'At the armoury you try out twelve weapons with all their abilities before keeping one.',
        'Dying costs nothing here, and blows hurt half as much.',
        'Light the lighthouse and the ship arrives. You choose which coastal city to start in, and leave with gear, provisions and a horse.',
        'You can play it with others. Once you have finished it, your next characters can skip it.',
      ],
    },
    imagen: {
      archivo: faro,
      alt: {
        es: 'El faro de la isla visto de frente y desde arriba: una torre de franjas rojas y blancas, con un personaje junto a la puerta.',
        en: 'The island\'s lighthouse seen from the front and from above: a tower with red and white stripes, with a character by the door.',
      },
    },
  },
  {
    id: 'civilizaciones',
    fecha: '2026-12-25',
    titulo: { es: 'Cinco civilizaciones con nombre propio', en: 'Five civilizations with a name of their own' },
    resumen: {
      es: 'Velmora, Manbar, Grômgatt, Lūnmián y los Rúhai ya tienen su sitio en el mapa, el mismo en todas las partidas.',
      en: 'Velmora, Manbar, Grômgatt, Lūnmián and the Rúhai now have their place on the map, the same in every game.',
    },
    puntos: {
      es: [
        'Velmora: el imperio de los humanos, con su emperador, su corte y una colonia en otra isla.',
        'Manbar: el reino de los elfos, entre bosques antiguos. Recuerdan mucho y se fían poco de Velmora.',
        'Grômgatt: el reino de los enanos. Lo que se ve desde fuera es solo la puerta.',
        'Lūnmián: un reino tranquilo de maestros y monjes que no hace guerras.',
        'Los Rúhai, el pueblo bestia: su gran campamento, en plena selva, reúne a sus dos linajes, Gádai y Núsai.',
        'Cada una tiene su gente, sus creencias y sus alianzas, y personajes con nombre con los que puedes hablar.',
      ],
      en: [
        'Velmora: the empire of humans, with its emperor, its court and a colony on another island.',
        'Manbar: the kingdom of the elves, among ancient woods. They remember a great deal and trust Velmora very little.',
        'Grômgatt: the kingdom of the dwarves. What you see from outside is only the gate.',
        'Lūnmián: a peaceful kingdom of masters and monks that wages no wars.',
        'The Rúhai, the beast people: their great camp, deep in the jungle, brings together their two lineages, Gádai and Núsai.',
        'Each has its own people, beliefs and alliances, and named characters you can talk to.',
      ],
    },
    imagen: {
      archivo: campamentoRuhai,
      alt: {
        es: 'El gran campamento Rúhai: tiendas de pieles alrededor de una hoguera, con un arco de madera a la entrada y árboles altos detrás.',
        en: 'The Great Rúhai Camp: hide tents around a bonfire, with a wooden arch at the entrance and tall trees behind.',
      },
    },
  },
  {
    id: 'ciudades-enanas',
    fecha: '2026-12-25',
    titulo: { es: 'Ciudades enanas bajo la montaña', en: 'Dwarven cities under the mountain' },
    resumen: {
      es: 'Detrás de un portón en la ladera hay ciudades enteras, con su gente, sus tiendas y sus oficios.',
      en: 'Behind a gate in the mountainside lie whole cities, with their people, shops and trades.',
    },
    puntos: {
      es: [
        'Grômgatt, la mayor, tiene cinco niveles: gran salón, mercado, templo, barrios de los clanes, viviendas y granjas.',
        'Tres fortalezas de clan más pequeñas: la Veta Roja, el Martillo Hondo y la Gema Fría.',
        'Se baja por las escaleras o en montacargas.',
        'Sus personajes tienen encargos para ti, y cumplirlos te da reputación con los enanos.',
      ],
      en: [
        'Grômgatt, the largest, has five levels: a great hall, a market, a temple, clan districts, homes and farms.',
        'Three smaller clan fortresses: the Red Vein, the Deep Hammer and the Cold Gem.',
        'You go down by the stairs or on a freight lift.',
        'Their characters have tasks for you, and completing them earns you reputation with the dwarves.',
      ],
    },
    imagen: {
      archivo: gromgatt,
      alt: {
        es: 'El gran salón de Grômgatt: canales de lava, alfombras rojas y varios enanos alrededor de una mesa con los emblemas de los clanes.',
        en: 'The great hall of Grômgatt: channels of lava, red carpets and several dwarves around a table bearing the clan emblems.',
      },
    },
  },
  {
    id: 'lumbral',
    fecha: '2026-12-25',
    titulo: { es: 'El Colegio de Lumbral', en: 'The College of Lumbral' },
    resumen: {
      es: 'Cerca de Velmora hay un colegio de magia, alquimia y escritura en el que puedes matricularte.',
      en: 'Near Velmora stands a college of magic, alchemy and writing, and you can enrol.',
    },
    puntos: {
      es: [
        'Tres grados: Estudiante, Licenciado y Maestro. Cada uno tiene su cuota, y para subir hace falta reputación en el Colegio.',
        'Lecciones diarias con sus maestros: mejoran tu manejo del bastón, tu alquimia o tu escritura.',
        'Biblioteca, observatorio, jardín de plantas, laboratorios y tiendas que venden más cosas según tu grado.',
        'Duelos en un círculo en el que nadie puede morir, también entre jugadores, y un torneo cada siete días.',
      ],
      en: [
        'Three degrees: Student, Graduate and Master. Each has its fee, and moving up takes reputation at the College.',
        'Daily lessons with its masters: they improve your skill with the staff, your alchemy or your writing.',
        'A library, an observatory, a plant garden, laboratories, and shops that sell more as your degree rises.',
        'Duels in a circle where no one can die, between players too, and a tournament every seven days.',
      ],
    },
    imagen: {
      archivo: lumbral,
      alt: {
        es: 'La biblioteca de Lumbral, redonda y llena de estanterías de colores, con estudiantes leyendo en sus atriles.',
        en: 'The library of Lumbral, round and lined with colourful bookshelves, with students reading at their lecterns.',
      },
    },
  },
  {
    id: 'gremios-de-oficio',
    fecha: '2026-12-25',
    titulo: { es: 'Un gremio para cada oficio', en: 'A guild for every trade' },
    resumen: {
      es: 'Los doce oficios tienen ahora su casa, repartida entre las cinco civilizaciones, y un gran maestro al que convencer.',
      en: 'All twelve trades now have a home, spread across the five civilizations, and a grandmaster to win over.',
    },
    puntos: {
      es: [
        'Herreros, joyeros y canteros en Grômgatt; fundidores, albañiles, alquimistas y escribas en Velmora y Lumbral; arqueros y carpinteros en Manbar; tejedores y cocineros en Lūnmián; curtidores con los Rúhai.',
        'Para llegar a los rangos más altos hay que superar una prueba de maestría: entregar piezas hechas por ti.',
        'Muchos gremios exponen en sus pedestales las obras que entregas.',
        'Tiendas que venden más cosas según tu nivel, y encargos de los maestros y sus aprendices.',
      ],
      en: [
        'Smiths, jewellers and stonecutters in Grômgatt; smelters, masons, alchemists and scribes in Velmora and Lumbral; bowyers and carpenters in Manbar; weavers and cooks in Lūnmián; tanners with the Rúhai.',
        'To reach the highest ranks you must pass a mastery trial: handing in pieces you made yourself.',
        'Many guilds display the work you hand in on their pedestals.',
        'Shops that sell more as your level rises, and tasks from the masters and their apprentices.',
      ],
    },
    imagen: {
      archivo: gremio,
      alt: {
        es: 'El patio del gremio de curtidores: pilas de tinte rojas, amarillas y marrones, pieles tensadas y varios Rúhai trabajando.',
        en: 'The yard of the tanners\' guild: red, yellow and brown dye vats, stretched hides and several Rúhai at work.',
      },
    },
  },
  {
    id: 'liga-de-la-balanza',
    fecha: '2026-12-25',
    titulo: { es: 'La Liga de la Balanza', en: 'The League of the Scale' },
    resumen: {
      es: 'Las caravanas que ves por los caminos son de la Liga, un gremio de comerciantes que no toma partido por nadie. Ahora puedes trabajar con ella.',
      en: 'The caravans you see on the roads belong to the League, a merchants\' guild that takes no sides. Now you can work with it.',
    },
    puntos: {
      es: [
        'La Lonja Mayor, junto a Velmora, una Casa en las ciudades y un Puesto en las aldeas amigas.',
        'Compra y venta al por mayor, con un tablón de precios.',
        'Contratos para llevar cargas o escoltar una caravana hasta su destino.',
        'Envíos entre las casas que ya has visitado, por caravana o en barco. Pueden perderse, y por eso hay seguro.',
        'Con buena reputación tienes mejores precios y más contratos. Robar una caravana la hunde.',
      ],
      en: [
        'The Great Exchange, next to Velmora, a House in the cities and a Post in friendly villages.',
        'Wholesale buying and selling, with a price board.',
        'Contracts to deliver cargo or escort a caravan to its destination.',
        'Shipments between houses you have already visited, by caravan or by ship. They can be lost, which is why there is insurance.',
        'A good reputation brings better prices and more contracts. Robbing a caravan ruins it.',
      ],
    },
    imagen: {
      archivo: lonja,
      alt: {
        es: 'La Lonja Mayor: un gran edificio de piedra clara con tejado azul y una torre, delante de un patio empedrado.',
        en: 'The Great Exchange: a large pale stone building with a blue roof and a tower, in front of a paved yard.',
      },
    },
  },
  {
    id: 'escritura',
    fecha: '2026-12-25',
    titulo: { es: 'Escritura: el oficio del escriba', en: 'Writing: the scribe\'s trade' },
    resumen: {
      es: 'Un oficio nuevo: preparar tintas, copiar libros y escribir encantamientos en tus armas y armaduras.',
      en: 'A new trade: prepare inks, copy books and write enchantments on your weapons and armour.',
    },
    puntos: {
      es: [
        'La licencia de escriba y tu primer atril llegan al matricularte en Lumbral.',
        'Tintas cargadas con la esencia de los materiales que elijas.',
        'Copias de los libros de recetas que conoces y pergaminos de retorno a los pueblos que has visitado.',
        'Trece encantamientos, uno por pieza: mejoran sus estadísticas o le dan un efecto al golpear o al parar.',
        'Si no quieres escribir tú, los escribas de Lumbral lo hacen por dinero. Los materiales los pones tú.',
      ],
      en: [
        'Your scribe\'s license and first lectern come with enrolment at Lumbral.',
        'Inks charged with the essence of the materials you choose.',
        'Copies of the recipe books you know, and return scrolls to towns you have visited.',
        'Thirteen enchantments, one per piece: they improve its stats or add an effect when you strike or block.',
        'If you would rather not write, the scribes of Lumbral will do it for a price. You bring the materials.',
      ],
    },
    imagen: {
      archivo: escritura,
      alt: {
        es: 'El minijuego de escritura, en español: una pluma traza caracteres sobre el atril y una barra marca el momento de cada golpe.',
        en: 'The writing minigame, in Spanish: a quill traces characters on the lectern while a bar marks the timing of each stroke.',
      },
    },
  },
  {
    id: 'mazmorras-nuevas',
    fecha: '2026-12-25',
    titulo: { es: 'Cinco clases de mazmorras nuevas', en: 'Five new kinds of dungeon' },
    resumen: {
      es: 'Cada una tiene sus salas, sus peligros y su jefe, y su recorrido cambia de una a otra.',
      en: 'Each has its own rooms, dangers and boss, and no two are laid out the same.',
    },
    puntos: {
      es: [
        'Tumbas hundidas en el desierto, con sellos que encontrar, trampas de arena y ofrendas que quizá sea mejor no tocar.',
        'Torres de nigromantes, que se suben piso a piso.',
        'Las minas perdidas de Grômgatt, con vagonetas, montacargas y un gas que arde con cualquier llama.',
        'Campamentos de guerra al aire libre, con empalizadas y prisioneros a los que puedes liberar para que peleen contigo.',
        'Colmenas de arañas en los bosques oscuros, donde las telas más gruesas solo ceden con fuego.',
        'En muchas hay atajos, salas secretas y encuentros inesperados. Una semana después de vencer al jefe, la mazmorra vuelve a llenarse.',
      ],
      en: [
        'Sunken tombs in the desert, with seals to find, sand traps and offerings that may be best left alone.',
        'Necromancers\' towers, climbed floor by floor.',
        'The lost mines of Grômgatt, with minecarts, freight lifts and a gas that any flame will ignite.',
        'Open-air war camps, with palisades and prisoners you can free to fight at your side.',
        'Spider hives in the dark forests, where the thickest webs give way only to fire.',
        'Many of them hold shortcuts, secret rooms and unexpected encounters. A week after the boss falls, the dungeon fills up again.',
      ],
    },
    imagen: {
      archivo: tumba,
      alt: {
        es: 'Una sala de una tumba, con el suelo azul, columnas de piedra y braseros encendidos.',
        en: 'A chamber in a tomb, with a blue floor, stone columns and lit braziers.',
      },
    },
  },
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
