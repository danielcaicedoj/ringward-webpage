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
import fiesta from './imagenes/fiesta-larga-noche.png';
import comercio from './imagenes/comercio-ofertas.png';
import nido from './imagenes/nido-de-dragon.png';
import velas from './imagenes/barco-velas-negras.png';
import campamento from './imagenes/campamento-sin-tierra.png';
import contornos from './imagenes/contornos-rareza.png';
import menas from './imagenes/menas-nuevas.png';
import gemas from './imagenes/gemas-talladas.png';
import cuba from './imagenes/cuba-de-vino.png';
import vasijas from './imagenes/vasijas-rompibles.png';
import tresMisiones from './imagenes/diario-tres-misiones.png';
import piedras from './imagenes/piedras-escritas.png';
import equipoCriatura from './imagenes/armaduras-de-criatura.png';
import crias from './imagenes/crias-de-dragon.png';
import ninos from './imagenes/ninos-de-los-pueblos.png';
import lava from './imagenes/rio-de-lava.png';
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
    id: 'mejor-carne-y-arreglos',
    fecha: '2027-01-01',
    titulo: { es: 'Mejor carne y varios arreglos', en: 'Better meat and a round of fixes' },
    resumen: {
      es: 'Las presas de más nivel dan ahora mejor carne, repartir tus puntos es más rápido y hemos corregido varias cosas que molestaban al jugar.',
      en: 'Higher-level prey now give better meat, spending your points is quicker, and we have fixed several things that got in the way.',
    },
    puntos: {
      es: [
        'Dos carnes nuevas además de la de siempre: selecta, en presas de nivel 21 a 40, y suprema, desde el 41. Las dos se pueden asar.',
        'Una ventana para repartir varios puntos a la vez.',
        'Los enemigos que te persiguen ya suben las escaleras a su paso, sin quedarse casi parados.',
        'Jugando con amigos, los invitados también pueden poner un huevo de dragón. Cada cual abre el suyo.',
        'Menos parones pequeños al usar habilidades y al terminar una pelea contra un jefe.',
      ],
      en: [
        'Two new meats on top of the usual one: choice, from prey of level 21 to 40, and supreme, from level 41. Both can be roasted.',
        'A window to spend several points at once.',
        'Enemies chasing you now climb stairs at their normal pace instead of slowing to a crawl.',
        'When playing with friends, guests can now place a dragon egg too. Each player hatches their own.',
        'Fewer small stutters when using abilities and when a boss fight ends.',
      ],
    },
  },
  {
    id: 'equipo-de-criatura',
    fecha: '2026-12-31',
    titulo: { es: 'Equipo hecho con lo que cazas', en: 'Gear made from what you hunt' },
    resumen: {
      es: 'Las criaturas más duras sueltan ahora materiales propios, y con ellos se fabrican armas, escudos, armaduras y pociones nuevas.',
      en: 'The toughest creatures now drop materials of their own, used to craft new weapons, shields, armour and potions.',
    },
    puntos: {
      es: [
        'Escamas, garras, plumas y colmillos: cada material tiene su uso y quien lo compre.',
        'Conjuntos de armadura de siete piezas. El de hidra te cura poco a poco cuando no peleas, el de leviatán te deja nadar sin que te frene y los de dragón protegen del elemento de su dragón.',
        'No hace falta llevarlo completo: cada pieza aporta su parte del efecto.',
        'Armas con carácter: el mandoble de brasa quema, la lanza de kraken tira del enemigo hacia ti y la de tormenta salta a otros cercanos.',
        'Pociones nuevas, entre ellas las de sigilo, piel de piedra, planeo y resistencia al frío.',
      ],
      en: [
        'Scales, claws, feathers and fangs: every material has a use, and someone willing to buy it.',
        'Armour sets of seven pieces. Hydra slowly heals you out of combat, leviathan lets you swim without slowing you down, and each dragon set protects you from its dragon’s element.',
        'You do not need the full set: each piece adds its share of the effect.',
        'Weapons with character: the ember greatsword burns, the kraken spear pulls enemies towards you, and the storm spear jumps to others nearby.',
        'New potions, including stealth, stone skin, gliding and protection from the cold.',
      ],
    },
    imagen: {
      archivo: equipoCriatura,
      alt: {
        es: 'Cinco personajes con armaduras de criatura: una verde azulada de hidra, una azul claro de dragón de escarcha, una roja de dragón carmesí, una dorada y una azul oscuro de leviatán.',
        en: 'Five characters in creature armour: teal hydra, pale blue frost dragon, red crimson dragon, golden dragon and dark blue leviathan.',
      },
    },
  },
  {
    id: 'crias-de-dragon',
    fecha: '2026-12-31',
    titulo: { es: 'Ocho crías de dragón', en: 'Eight dragon hatchlings' },
    resumen: {
      es: 'De los huevos que te llevas de un nido de dragón puede salir ahora una de ocho crías distintas, si les das calor.',
      en: 'The eggs you take from a dragon nest can now hatch into one of eight different hatchlings, if you keep them warm.',
    },
    puntos: {
      es: [
        'Coloca el huevo en tu casa o en tu isla, junto a un brasero o una fogata encendidos.',
        'A los tres días de juego, el cascarón se mueve y puedes ayudar a salir a la cría.',
        'Si el fuego se apaga, el huevo no se estropea: espera a que vuelvas a encenderlo.',
        'El brasero se fabrica en el yunque, arde cuatro días y se vuelve a encender con carbón.',
        'La cría te sigue como mascota. ¿De qué color será? Hay que esperar para saberlo.',
      ],
      en: [
        'Place the egg in your house or on your island, next to a lit brazier or campfire.',
        'After three in-game days the shell starts to move, and you can help the hatchling out.',
        'If the fire goes out the egg does not spoil: it waits until you light it again.',
        'The brazier is made at the anvil, burns for four days and is relit with coal.',
        'The hatchling follows you as a pet. What colour will it be? You will have to wait and see.',
      ],
    },
    imagen: {
      archivo: crias,
      alt: {
        es: 'Las ocho crías de dragón de perfil: roja, violeta, verde, azul hielo, azul oscuro con un rayo amarillo, dorada, de bronce y blanca con manchas de colores.',
        en: 'The eight dragon hatchlings in profile: red, violet, green, ice blue, dark blue with a yellow bolt, golden, bronze, and white with coloured patches.',
      },
    },
  },
  {
    id: 'ninos-en-los-pueblos',
    fecha: '2026-12-31',
    titulo: { es: 'Niños en los pueblos y dos historias que continúan', en: 'Children in the towns, and two stories that go on' },
    resumen: {
      es: 'Las plazas tienen más vida, y en la capital de Velmora hay quien recuerda lo que hiciste.',
      en: 'Town squares are livelier, and in the capital of Velmora someone remembers what you did.',
    },
    puntos: {
      es: [
        'Los niños juegan en la plaza, se persiguen y se acercan a mirar a los aventureros. Al anochecer vuelven a casa.',
        'Los hijos de los vecinos crecen: a los pocos días los verás correr con los demás.',
        'Nadie puede hacerles daño.',
        'Dos misiones secundarias nuevas continúan encargos anteriores, y lo que decidiste entonces cuenta.',
      ],
      en: [
        'Children play in the square, chase each other and come over to look at adventurers. At nightfall they go home.',
        'Your neighbours’ babies grow up: within a few days you will see them running around with the rest.',
        'No one can hurt them.',
        'Two new side quests pick up where earlier jobs left off, and what you decided back then matters.',
      ],
    },
    imagen: {
      archivo: ninos,
      alt: {
        es: 'Ocho niños de distintos pueblos: humanos, una elfa, un enano, un niño lagarto, una niña gato, un niño zorro y un orco, con ropa de colores.',
        en: 'Eight children of different peoples: humans, an elf, a dwarf, a lizard boy, a cat girl, a fox boy and an orc, in colourful clothes.',
      },
    },
  },
  {
    id: 'santuarios-lava-y-pergaminos',
    fecha: '2026-12-31',
    titulo: { es: 'Santuarios con sorpresas, ríos de lava y viajes con precio', en: 'Shrines with surprises, rivers of lava and travel at a price' },
    resumen: {
      es: 'Explorar trae más imprevistos, y volver al pueblo con la mochila llena ya no sale gratis.',
      en: 'Exploring holds more surprises, and heading back to town with a full bag is no longer free.',
    },
    puntos: {
      es: [
        'En un santuario puedes encontrarte con un peregrino perdido, un reto más largo con mejor premio o un saqueador que va a por la gema del altar.',
        'En las tierras calcinadas, los ríos son ahora de lava. Los caminos los cruzan por puentes de tablas.',
        'El pergamino de retorno cobra según lo que lleves y lo lejos que vayas. La materia prima es lo más caro; lo que llevas puesto no paga.',
        'Tarda cinco segundos: si te mueves o te golpean, el viaje se corta.',
        'No sirve en plena pelea ni dentro de una mazmorra, y tampoco deja llevar objetos robados, crías, huevos de dragón ni paquetes de un encargo.',
      ],
      en: [
        'In a shrine you may meet a lost pilgrim, face a longer trial with a better reward, or find a looter going for the gem on the altar.',
        'In the scorched lands, the rivers now run with lava. Roads cross them on plank bridges.',
        'The return scroll now charges for what you carry and how far you go. Raw materials cost the most; what you are wearing is free.',
        'It takes five seconds: if you move or get hit, the trip is cut short.',
        'It does not work in the middle of a fight or inside a dungeon, and it will not carry stolen goods, baby animals, dragon eggs or parcels from a job.',
      ],
    },
    imagen: {
      archivo: lava,
      alt: {
        es: 'Un personaje junto a un ancho río de lava que baja en escalones entre rocas negras.',
        en: 'A character beside a wide river of lava flowing down in steps between black rocks.',
      },
    },
  },
  {
    id: 'mazmorras-y-objetos',
    fecha: '2026-12-31',
    titulo: { es: 'Mazmorras que no se quedan vacías', en: 'Dungeons that do not stay empty' },
    resumen: {
      es: 'Si dejas una mazmorra a medias, sus enemigos acabarán volviendo. Lo que sueltes por el suelo, en cambio, te espera.',
      en: 'Leave a dungeon half done and its enemies will come back in time. What you drop on the ground, though, will wait for you.',
    },
    puntos: {
      es: [
        'Mientras el jefe siga en pie, los enemigos corrientes regresan a los dos días de juego de haberte ido. Los cofres que abriste siguen vacíos y las puertas, como las dejaste.',
        'Con el jefe vencido, todo queda en calma hasta que la mazmorra se renueva, una semana después.',
        'Lo que tiras y el botín que no recoges se guardan con la partida. Al aire libre aguantan un día de juego.',
        'Dentro de una mazmorra o una cripta duran hasta que se renueva. Si vas a perder algo, el juego te avisa de los días que quedan.',
        'Si caes dentro, vuelves a la entrada con tu equipo y tu mochila. Ante un jefe, a la puerta de su sala.',
      ],
      en: [
        'As long as the boss is standing, ordinary enemies return two in-game days after you leave. Chests you opened stay empty, and doors stay as you left them.',
        'Once the boss is beaten, all is quiet until the dungeon renews itself a week later.',
        'Items you drop and loot you leave behind are now saved with your game. Out in the open they last one in-game day.',
        'Inside a dungeon or a crypt they last until it renews itself. If you are about to lose something, the game tells you how many days are left.',
        'If you fall inside, you return to the entrance with your gear and your bag. If it was a boss, to the door of its room.',
      ],
    },
  },
  {
    id: 'escrituras-del-mundo',
    fecha: '2026-12-31',
    titulo: { es: 'Las lenguas del mundo ya se leen', en: 'The languages of the world, in writing' },
    resumen: {
      es: 'Los pueblos de Ringward escriben con sus propios signos, y ahora los encuentras en el mapa y tallados en piedra.',
      en: 'The peoples of Ringward write with signs of their own, and you can now find them on the map and carved in stone.',
    },
    puntos: {
      es: [
        'Muchos lugares con nombre propio lo enseñan también en la escritura de su lengua: al llegar y en el mapa.',
        'A la entrada de pueblos, fuertes, templos, ruinas y mazmorras puedes encontrar una piedra con el nombre tallado. De cerca, lo lees también en letras corrientes.',
        'Cada lengua escribe a su manera: los enanos, con trazos rectos; en Manbar, de derecha a izquierda y con las letras unidas; en Lūnmián, con un carácter por sílaba.',
        'El pueblo bestia no talla la piedra: pinta sus huellas en una piel tensada.',
      ],
      en: [
        'Many places with a name of their own now show it in the script of their language too, both when you arrive and on the map.',
        'At the entrance to towns, forts, temples, ruins and dungeons you may find a stone with the name carved on it. Up close, you can read it in ordinary letters as well.',
        'Every language is written in its own way: dwarves use straight strokes; in Manbar, letters join up and run from right to left; in Lūnmián, each syllable is one character.',
        'The beast people do not carve stone: they paint their tracks on a stretched hide.',
      ],
    },
    imagen: {
      archivo: piedras,
      alt: {
        es: 'Tres piedras con nombres tallados: una oscura con forma de yunque y trazos rectos, una clara con letras unidas y una estela roja y negra con tres caracteres en columna.',
        en: 'Three stones with carved names: a dark one shaped like an anvil with straight strokes, a pale one with joined letters, and a red and black pillar with three characters in a column.',
      },
    },
  },
  {
    id: 'lugares-con-nombre',
    fecha: '2026-12-31',
    titulo: { es: 'Lugares con nombre y misiones con pistas', en: 'Named places and quests with clues' },
    resumen: {
      es: 'Ahora las zonas tienen nombre, y las misiones te dicen por dónde buscar en vez de llevarte al punto exacto.',
      en: 'The lands now have names, and quests tell you where to look instead of leading you to the exact spot.',
    },
    puntos: {
      es: [
        'Al entrar en una zona, su nombre aparece en pantalla. En el mapa también lo tienen los ríos, los lagos y los montes más grandes.',
        'Cuando hay que buscar a alguien, la misión da una pista con el lugar y un círculo en el mapa. Al llegar, el círculo se encoge; el último tramo lo buscas tú.',
        'Puedes seguir hasta tres misiones a la vez, cada una de un color: el mismo en el mapa, el minimapa y la flecha.',
        'En el Diario, «Ver en el mapa» te enseña adónde ir, aunque no estés siguiendo esa misión.',
        'El Bestiario recuerda en qué zonas has visto a cada criatura. Toca una y el mapa te la señala.',
      ],
      en: [
        'When you enter an area, its name appears on screen. On the map, the largest rivers, lakes and mountains have names too.',
        'When there is someone to track down, the quest gives you a clue about the place and a circle on the map. Once you get there the circle shrinks, and the last stretch is up to you.',
        'You can follow up to three quests at once, each in its own colour: the same one on the map, the minimap and the arrow.',
        'In the Journal, "Show on map" points out where to go, even for a quest you are not following.',
        'The Bestiary remembers the areas where you have seen each creature. Pick one and the map will point it out.',
      ],
    },
    imagen: {
      archivo: tresMisiones,
      alt: {
        es: 'El Diario con tres encargos de caza, cada uno con el título de un color: naranja, morado y azul. Debajo de cada uno, la pista del lugar y el botón «Ver en el mapa».',
        en: 'The Journal, in Spanish, with three hunting jobs, each with its title in a different colour: orange, purple and blue. Below each one, a clue about the place and a button to show it on the map.',
      },
    },
  },
  {
    id: 'contornos-y-nombres',
    fecha: '2026-12-27',
    titulo: { es: 'Encuentra las cosas de un vistazo', en: 'Find things at a glance' },
    resumen: {
      es: 'Lo útil salta a la vista, y con Alt aparece el nombre de todo lo que tienes cerca.',
      en: 'Anything you can pick up or use now stands out, and holding Alt shows the name of everything nearby.',
    },
    puntos: {
      es: [
        'Cada objeto caído se rodea de una línea fina, con el color que marca su rareza.',
        'Los cofres brillan un poco, y el color te dice cómo de buenos son.',
        'Al apuntar a algo que puedes usar, se marca con un contorno claro.',
        'Mantén Alt para ver los nombres de objetos, cofres, menas, plantas, estaciones y vecinos, estos con su oficio. Los letreros no se tapan entre sí.',
        'La tecla se cambia en Opciones.',
      ],
      en: [
        'Items on the ground have an outline in the colour of their rarity.',
        'Chests glow slightly, and the colour tells you how good they are.',
        'Point at something you can use and it gets a light outline.',
        'Hold Alt to see the names of items, chests, ore, plants, stations and townsfolk, along with their trade. The labels never cover each other.',
        'You can change the key in Options.',
      ],
    },
    imagen: {
      archivo: contornos,
      alt: {
        es: 'Cuatro cofres con contornos beige, azul, morado y dorado, y debajo seis objetos, cada uno con el contorno de su rareza.',
        en: 'Four chests outlined in beige, blue, purple and gold, and below them six items, each outlined in the colour of its rarity.',
      },
    },
  },
  {
    id: 'menas-nuevas',
    fecha: '2026-12-27',
    titulo: { es: 'Cada mineral, con su propia forma', en: 'Every ore has its own shape' },
    resumen: {
      es: 'Las menas son nuevas: ahora reconoces el mineral por la forma de la roca, no solo por el color.',
      en: 'Ore deposits have been redone: you can now tell the ore by the shape of the rock, not just by its colour.',
    },
    puntos: {
      es: [
        'El carbón sale en capas negras, el cobre en bultos verdes, el hierro en bloques que chorrean óxido y el oro en una banda blanca con pepitas.',
        'La roca toma el color de la piedra de cada bioma, y en las zonas verdes le crece musgo.',
        'Hay tres variantes de cada mena.',
        'Ya no hay vetas de gemas. Los cristales para tallarlas se consiguen, sobre todo, venciendo monstruos.',
      ],
      en: [
        'Coal comes in black layers, copper in green lumps, iron in blocks streaked with rust, and gold in a white band studded with nuggets.',
        'The rock takes on the colour of the stone in each biome, and moss grows on it in green areas.',
        'Each ore comes in three variants.',
        'Gem veins are gone. The crystals you need for cutting gems come mostly from defeating monsters.',
      ],
    },
    imagen: {
      archivo: menas,
      alt: {
        es: 'Nueve clases de roca, tres de cada una: con musgo, con capas negras, con bultos verdes, con vetas blancas, con óxido, con hilos plateados, con pepitas de oro, con granos pálidos y con columnas azules.',
        en: 'Nine kinds of rock, three of each: mossy, with black layers, green lumps, white veins, rust, silver threads, gold nuggets, pale grains and blue columns.',
      },
    },
  },
  {
    id: 'gemas-talladas',
    fecha: '2026-12-27',
    titulo: { es: 'Gemas talladas de verdad', en: 'Gems with a proper cut' },
    resumen: {
      es: 'Cada tipo de gema tiene su propia talla, y la ves igual en el suelo, en el inventario y en la mesa del joyero.',
      en: 'Each type of gem has its own cut, and it looks the same on the ground, in your inventory and on the jeweller\'s table.',
    },
    puntos: {
      es: [
        'Una llama para el fuego, una gota para el agua, una hoja para la naturaleza... Se reconocen sin leer el nombre.',
        'Cuanto mayor es la gema, más grande se ve en el suelo.',
        'La calidad también se nota: las impuras son turbias y las perfectas dejan pasar la luz.',
        'En la mesa de tallado, la gema gira mientras la preparas y destella al terminar.',
      ],
      en: [
        'The fire gem is a flame, the water gem a drop, the nature gem a leaf... You can tell them apart without reading the name.',
        'The bigger the gem, the larger it looks on the ground.',
        'Quality shows too: impure gems are cloudy, and perfect ones let the light through.',
        'At the cutting table, the gem turns as you prepare it and sparkles when it is done.',
      ],
    },
    imagen: {
      archivo: gemas,
      alt: {
        es: 'Doce gemas de formas y colores distintos: una gota azul, una llama roja, una hoja verde, una estrella dorada y otras.',
        en: 'Twelve gems of different shapes and colours: a blue drop, a red flame, a green leaf, a golden star and others.',
      },
    },
  },
  {
    id: 'bebidas',
    fecha: '2026-12-27',
    titulo: { es: 'Haz tu propio vino, y espera a que mejore', en: 'Make your own wine, and let it age' },
    resumen: {
      es: 'Fermenta, destila y envejece bebidas en tu casa o en tu isla. Con paciencia, valen mucho más.',
      en: 'Ferment, distil and age drinks at home or on your island. With patience, they are worth far more.',
    },
    puntos: {
      es: [
        'Ocho bebidas que fermentan, como el vino, la cerveza, la sidra o el hidromiel, y un destilado de cada una.',
        'Tanto en la cuba como en el alambique hay que tener buena mano: de tu minijuego depende lo buena que salga la bebida.',
        'La fermentación tarda tres días de juego.',
        'En el barril, la bebida pasa de joven a reposada, añeja y gran reserva. Las más ligeras no llegan tan lejos, y algunas maderas envejecen más deprisa.',
        'Cinco formas de botella que valen para cualquier bebida.',
        'Dos cultivos nuevos: la uva, que da varias cosechas, y la cebada.',
      ],
      en: [
        'Eight fermented drinks, such as wine, beer, cider and mead, and a spirit distilled from each.',
        'The vat and the alembic each have their own minigame, which decides the quality.',
        'Fermenting takes three in-game days.',
        'In the barrel, a drink goes from young to rested, aged and grand reserve. Lighter ones do not go that far, and some woods age faster.',
        'Five bottle shapes, each of which can hold any drink.',
        'Two new crops: grapes, which give several harvests, and barley.',
      ],
    },
    imagen: {
      archivo: cuba,
      alt: {
        es: 'El minijuego de la cuba, en español: un barril de vino sobre el fuego y, al lado, una barra de temperatura con la zona verde que hay que mantener.',
        en: 'The vat minigame, shown in Spanish: a barrel of wine over a fire and, next to it, a temperature bar with the green zone you have to stay in.',
      },
    },
  },
  {
    id: 'rompibles',
    fecha: '2026-12-27',
    titulo: { es: 'Rompe, pica y mira detrás', en: 'Smash it, dig it, look behind it' },
    resumen: {
      es: 'Las mazmorras están más llenas: hay vasijas que romper, rocas que picar y puertas distintas según quién las construyó.',
      en: 'Dungeons are fuller now: there are pots to smash, rocks to dig through and doors that differ depending on who built them.',
    },
    puntos: {
      es: [
        'Vasijas, urnas, cajas y barriles se rompen con uno o dos golpes. A veces sueltan monedas, comida, una poción o, con mucha suerte, un cristal.',
        'Cuidado: en alguna urna vive algo.',
        'Los derrumbes y los muros agrietados se abren con un pico, y pueden esconder un paso.',
        'Cada cultura tiene sus puertas y sus adornos, y algunas inscripciones se pueden leer.',
        'En compañía, todos ven la misma vasija hecha pedazos.',
      ],
      en: [
        'Pots, urns, crates and barrels break in one or two hits. Sometimes they drop coins, food, a potion or, if you are very lucky, a crystal.',
        'Careful: something lives in a few of those urns.',
        'Cave-ins and cracked walls can be opened with a pickaxe, and may hide a passage.',
        'Each culture has its own doors and decorations, and some inscriptions can be read.',
        'When you play with friends, what one of you breaks is broken for everyone.',
      ],
    },
    imagen: {
      archivo: vasijas,
      alt: {
        es: 'Doce recipientes que se rompen: vasijas de barro y de piedra, jarrones blancos y azules, dos barriles y dos cajas.',
        en: 'Twelve breakable containers: clay and stone pots, blue and white vases, two barrels and two crates.',
      },
    },
  },
  {
    id: 'acto-3',
    fecha: '2026-12-27',
    titulo: { es: 'Acto 3: El reino sin tierra', en: 'Act 3: The Landless Kingdom' },
    resumen: {
      es: 'La campaña continúa en el Imperio de Velmora y en el anillo 3, con 16 misiones por partida y dos caminos entre los que elegir.',
      en: 'The campaign continues in the Empire of Velmora and in ring 3, with 16 quests per playthrough and two paths to choose between.',
    },
    puntos: {
      es: [
        'El pan está cada vez más caro, hay motines en la capital y los caminos se llenan de gente sin tierra.',
        'En un bosque del Imperio crece un campamento. Lo dirige Edda Ostre, la Reina de los Sin Tierra, y en la corte ya se habla de ella.',
        'Separa un motín sin matar a nadie: aquí la gente se rinde antes de caer.',
        'Aguanta un minuto en pie frente a la Primera Espada, la campeona del Imperio.',
        'Cierra una grieta antes de que lo que sale de ella llegue a las tiendas.',
        'Lo que decides por el camino se recuerda. Al final eliges uno de dos caminos, cada uno con sus propias misiones y su propio final.',
      ],
      en: [
        'Bread keeps getting dearer, there are riots in the capital and the roads are filling with people who have no land.',
        'In a forest of the Empire, a camp is growing. It is led by Edda Ostre, the Queen of the Landless, and the court is already talking about her.',
        'Break up a riot without killing anyone: here, people surrender before they fall.',
        'Stay on your feet for one minute against the First Sword, champion of the Empire.',
        'Close a rift before what comes out of it reaches the tents.',
        'What you decide along the way is remembered. In the end you choose one of two paths, each with its own quests and its own ending.',
      ],
    },
    imagen: {
      archivo: campamento,
      alt: {
        es: 'Un personaje llega a un campamento de gente sin tierra: una tienda verde, una hoguera y varios vecinos alrededor.',
        en: 'A character arrives at a camp of landless people: a green tent, a campfire and several folk around it.',
      },
    },
  },
  {
    id: 'espadas-dobles',
    fecha: '2026-12-27',
    titulo: { es: 'Una espada en cada mano', en: 'A sword in each hand' },
    resumen: {
      es: 'Ponte dos espadas y pelearás de otra manera: más rápido, sin escudo y con habilidades propias.',
      en: 'Equip two swords and you will fight in a different way: faster, with no shield and with abilities of your own.',
    },
    puntos: {
      es: [
        'Vale cualquier pareja de espadas, aunque sean de metales distintos: cada golpe usa la suya.',
        'Las dos manos se turnan: un golpe con la derecha y otro con la izquierda.',
        'Sin escudo también te defiendes: cruza las dos hojas para parar los golpes.',
        'Tienen habilidades propias, como el Corte en X o el Vendaval de acero.',
        'También tienen su propia experticia, que mejora cuanto más las usas.',
        'Al guardarlas, van cruzadas a la espalda. A caballo se pelea solo con la derecha.',
      ],
      en: [
        'Any pair of swords will do, even of different metals: each blow uses its own blade.',
        'Your hands take turns: one blow with the right, one with the left.',
        'You can defend yourself without a shield: cross both blades to parry.',
        'They have abilities of their own, such as X Slash and Steel Gale.',
        'They also have their own expertise, which improves the more you use them.',
        'When sheathed, they sit crossed on your back. On horseback you fight with the right one only.',
      ],
    },
  },
  {
    id: 'tamano-del-texto',
    fecha: '2026-12-27',
    titulo: { es: 'Elige el tamaño del texto', en: 'Choose your text size' },
    resumen: {
      es: 'Si te costaba leer los mensajes, ahora puedes agrandar las letras sin cambiar el resto de la pantalla.',
      en: 'If the messages were hard to read, you can now make the text larger without changing the rest of the screen.',
    },
    puntos: {
      es: [
        'Cuatro tamaños, en Opciones > Interfaz: 80, 100, 125 y 150 %.',
        'Cambia los mensajes, el chat, los diálogos, los nombres y la misión que sigues. Dentro de las ventanas crece algo menos, para que todo quepa.',
        'Los nombres, los niveles y la misión ya se ven más grandes desde el principio.',
      ],
      en: [
        'Four sizes, under Options > Interface: 80, 100, 125 and 150%.',
        'It changes messages, chat, dialogue, names and the quest you are following. Inside windows it grows a little less, so that everything fits.',
        'Names, levels and the quest are already larger by default.',
      ],
    },
  },
  {
    id: 'facciones-malvadas',
    fecha: '2026-12-25',
    titulo: { es: 'La vida al otro lado de la ley', en: 'Life on the wrong side of the law' },
    resumen: {
      es: 'Cuatro facciones de forajidos te abren la puerta, cada una con su prueba, sus rangos y su propia historia.',
      en: 'Four outlaw factions open their doors to you, each with its own trial, ranks and story.',
    },
    puntos: {
      es: [
        'La Horda Verde, una hermandad de piratas, una orden de nigromantes y las bandas de los caminos.',
        'Cada una te pide algo distinto para entrar: ganar un duelo, llevar una carga sin que la vea un guardia...',
        'Al subir de rango ganas ventajas: un huargo de montura, una escolta, ballesteros en tu barco o velas negras.',
        'Trabajos nuevos, como el contrabando, los abordajes o los asaltos a caravanas.',
        'Entre ellas hay treguas y enemistades, y romper la paz se paga. Los reinos enemigos de tu facción te perseguirán.',
        'Cada facción tiene su sede y una historia en la que eliges bando, y lo que decidas deja huella en el mundo. Uno de los finales sigue en desarrollo.',
        'Si te arrepientes a tiempo, hay formas de volver al buen camino.',
      ],
      en: [
        'The Green Horde, a brotherhood of pirates, an order of necromancers and the gangs of the roads.',
        'Each asks something different before letting you in: winning a duel, carrying a cargo past the guards unseen...',
        'Rising through the ranks brings perks: a warg to ride, an escort, crossbowmen aboard your ship or black sails.',
        'New jobs, such as smuggling, boarding ships or raiding caravans.',
        'There are truces and feuds among them, and breaking the peace has a price. Kingdoms hostile to your faction will hunt you.',
        'Each faction has its headquarters and a story where you pick a side, and your choice leaves its mark on the world. One of the endings is still in development.',
        'If you repent in time, there are ways back to the right path.',
      ],
    },
    imagen: {
      archivo: velas,
      alt: {
        es: 'Un barco de madera con velas negras y rojas navega con su tripulación en cubierta.',
        en: 'A wooden ship with black and red sails under way, its crew on deck.',
      },
    },
  },
  {
    id: 'comercio-por-ofertas',
    fecha: '2026-12-25',
    titulo: { es: 'Vende a quien mejor te pague', en: 'Sell to whoever pays best' },
    resumen: {
      es: 'La ventana de comercio es nueva: pones lo que quieres vender en una bandeja y ves la oferta antes de aceptar.',
      en: 'The trading window is new: place what you want to sell on a tray and see the offer before you accept.',
    },
    puntos: {
      es: [
        'Los comerciantes compran casi cualquier cosa, pero cada oficio paga según lo que le interesa: el herrero, más por el mineral; el posadero, más por la comida.',
        'Un punto de color en cada objeto te dice si le interesa mucho, poco o nada.',
        'La ficha de cada objeto dice quién lo paga bien.',
        'Si vendes mucho de lo mismo a la misma persona, ese día te pagará cada vez menos.',
        'En los tratos grandes puedes regatear. La paciencia se acaba, pero nunca saldrás peor que con la primera oferta.',
      ],
      en: [
        'Traders buy almost anything, but each trade pays according to what interests it: the blacksmith pays more for ore, the innkeeper more for food.',
        'A coloured dot on each item tells you whether they want it a lot, a little or not at all.',
        'Each item\'s description says who pays well for it.',
        'Sell a lot of the same thing to the same person and they will pay less and less for it that day.',
        'You can haggle over big deals. Patience runs out, but you will never end up worse off than with the first offer.',
      ],
    },
    imagen: {
      archivo: comercio,
      alt: {
        es: 'La ventana de comercio de un herrero: arriba, lo que vende; abajo, la bandeja con cuatro objetos marcados con puntos de color y lo que ofrece por ellos.',
        en: 'A blacksmith\'s trading window: his wares at the top and, below, the tray with four items marked with coloured dots and his offer for them.',
      },
    },
  },
  {
    id: 'lugares-nuevos',
    fecha: '2026-12-25',
    titulo: { es: 'Siete lugares nuevos que explorar', en: 'Seven new places to explore' },
    resumen: {
      es: 'De una madriguera de goblins a un nido de dragón: siete tipos de lugares repartidos por los seis primeros anillos.',
      en: 'From a goblin burrow to a dragon nest: seven kinds of places spread across the first six rings.',
    },
    puntos: {
      es: [
        'Madriguera goblin: túneles llenos de trampas que puedes desarmar o volver contra sus dueños, y prisioneros que liberar.',
        'Santuarios de los elementos: hay nueve distintos, son cortos y te ponen a prueba con hielo que resbala, viento, braseros o rayos.',
        'Gruta de contrabandistas: la marea sube y baja, y con ella se abren y se cierran los caminos.',
        'Arboleda de los espíritus: un claro enfermo en el que a los animales se los cura, no se los mata.',
        'Biblioteca sellada de Lūnmián: sus puertas se abren trazando el carácter correcto.',
        'Grieta del Abismo: una bajada de calor asfixiante, con ríos de magma.',
        'Nido de dragón: muy raro, en lo alto de las montañas. Cuidado con el viento.',
      ],
      en: [
        'Goblin burrow: tunnels full of traps you can disarm or turn against their owners, and prisoners to free.',
        'Shrines of the elements: nine different ones, all short, that test you with slippery ice, wind, braziers or lightning.',
        'Smugglers\' grotto: the tide rises and falls, opening and closing the paths as it goes.',
        'Grove of the spirits: a sick clearing where animals are healed, not killed.',
        'Sealed library of Lūnmián: its doors open when you trace the right character.',
        'Rift of the Abyss: a descent through stifling heat, with rivers of magma.',
        'Dragon nest: very rare, high in the mountains. Mind the wind.',
      ],
    },
    imagen: {
      archivo: nido,
      alt: {
        es: 'Un personaje frente a un gran nido de ramas y huesos con tres huevos rojos, rodeado de columnas de roca.',
        en: 'A character in front of a large nest of branches and bones with three red eggs, surrounded by pillars of rock.',
      },
    },
  },
  {
    id: 'fiestas-y-aspectos',
    fecha: '2026-12-25',
    titulo: { es: 'Fiestas de temporada y aspectos nuevos', en: 'Seasonal festivals and new looks' },
    resumen: {
      es: 'Cuatro fiestas al año, según la fecha real, y una colección de aspectos que comparten todos tus personajes.',
      en: 'Four festivals a year, following the real calendar, and a collection of looks shared by all your characters.',
    },
    puntos: {
      es: [
        'Fiesta de la Larga Noche, del 15 de diciembre al 6 de enero: una gran hoguera entre todos y regalos bajo el abeto.',
        'Festival de la Siembra, en primavera: nidos de colores escondidos y flores para la plaza.',
        'Feria del Sol, en verano: peces de feria y regatas en los puertos.',
        'Noche de los Faroles, en otoño: calabazas talladas, caminos por encender y lucecitas perdidas.',
        'Las fichas que ganas no caducan y los premios vuelven cada año, así que no hay prisa.',
        'En la ventana Apariencia eliges cómo se ven tu armadura, tus armas, tus herramientas y lo que llevas a la espalda. Solo cambia el aspecto.',
        'Ocho gestos para hacer en compañía o a solas, como bailar, aplaudir, sentarte o tocar la flauta.',
        'Por ahora los aspectos se ganan sobre todo en las fiestas. Cómo conseguir los demás está en desarrollo.',
      ],
      en: [
        'Long Night Feast, from 15 December to 6 January: a great bonfire everyone helps to build, and presents under the fir tree.',
        'Sowing Festival, in spring: hidden colourful nests and flowers for the square.',
        'Sun Fair, in summer: fair fish and regattas in the harbours.',
        'Night of Lanterns, in autumn: carved pumpkins, paths to light and little lost lights.',
        'The tokens you earn never expire and the rewards return every year, so there is no rush.',
        'In the Appearance window you choose how your armour, weapons, tools and back item look. Only the look changes.',
        'Eight gestures for company or solitude, such as dancing, clapping, sitting down or playing the flute.',
        'For now, looks are mostly earned at the festivals. Ways to get the rest are in development.',
      ],
    },
    imagen: {
      archivo: fiesta,
      alt: {
        es: 'De noche, un personaje junto a la gran hoguera encendida en la plaza de un pueblo, con bancos y un farol.',
        en: 'At night, a character by the great bonfire burning in a village square, with benches and a lamp post.',
      },
    },
  },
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
        'Bastón de curación: una clase de arma nueva, con habilidades propias, que cura a los tuyos y daña más a los no muertos.',
      ],
      en: [
        'Parties of up to four, players and companions together. You will find companions at the Guild and in taverns.',
        'Six ways to fight, from guardian to healer. You agree on a share of the reward or a wage.',
        'You manage everyone from the party window, and V changes everyone\'s stance: aggressive, defensive, passive or waiting.',
        'If a companion falls, you can help them up. If they are finished off, there is the costly and difficult Rite of Return to bring them back.',
        'Healing staff: a new weapon class with abilities of its own, which heals your side and deals more damage to the undead.',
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
