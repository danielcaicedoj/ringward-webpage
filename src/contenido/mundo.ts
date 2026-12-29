// El mundo: civilizaciones, los pueblos de los reinos y lo que se perdió. Solo lore público o que ya se ve en el juego.
import velmora from '../imagenes/velmora-plaza.jpg';
import manbar from '../imagenes/manbar-plaza.jpg';
import lunmian from '../imagenes/lunmian-plaza.jpg';
import gromgatt from '../imagenes/gromgatt-gran-salon.png';
import claustro from '../imagenes/conclave-claustro.jpg';
import lumbral from '../imagenes/lumbral-biblioteca.png';
import velas from '../imagenes/barco-velas-negras.png';
import ruhai from '../imagenes/campamento-ruhai.png';
import escudoHorda from '../imagenes/escudo-horda.png';
import escudoConclave from '../imagenes/escudo-conclave.png';
import escudoMarea from '../imagenes/escudo-marea.png';
import { cita, h, p, type Articulo, type Txt } from './tipos';

const GOBIERNA: Txt = ['Quién gobierna', 'Who rules'];
const DONDE: Txt = ['Dónde vive', 'Where they live'];
const GENTE: Txt = ['Su gente', 'Their people'];
const FE: Txt = ['En qué cree', 'What they believe'];
const COSTUMBRE: Txt = ['Su costumbre', 'Their way'];

export const CIVILIZACIONES: Articulo[] = [
  {
    ruta: ['imperio-de-velmora', 'empire-of-velmora'],
    titulo: ['Imperio de Velmora', 'Empire of Velmora'],
    resumen: ['Calles rectas, sellos de lacre y una flota que no deja de llegar a costas nuevas.', 'Straight streets, wax seals and a fleet that keeps reaching new shores.'],
    color: '#7a2f8f',
    bloques: [
      { t: 'img', src: velmora, alt: ['Plaza empedrada de una ciudad de Velmora, con una fragua de tejado rojo, puestos de mercado, farolas y vecinos.', 'Cobbled square in a Velmoran city, with a red-roofed forge, market stalls, lamp posts and townsfolk.'] },
      { t: 'ficha', x: [
        [GOBIERNA, ['El emperador Orvan III, llamado el Paciente', 'Emperor Orvan III, known as the Patient']],
        [DONDE, ['Anillos 2 y 3, y colonias al otro lado del mar', 'Rings 2 and 3, and colonies across the sea']],
        [GENTE, ['Sobre todo humanos; también enanos y elfos', 'Mostly humans, with some dwarves and elves']],
        [FE, ['La Iglesia de la Voz', 'The Church of the Voice']],
      ] },
      h('Su historia', 'Their story'),
      p('Velmora empezó siendo una isla de tribus que se peleaban por los mismos campos. Ardan Velm las juntó bajo una sola bandera, y sus herederos han seguido juntando tierras desde entonces: primero las vecinas, luego las que quedaban a un día de barco y ahora las que ni siquiera salían en los mapas.', 'Velmora began as an island of tribes fighting over the same fields. Ardan Velm brought them under one banner, and his heirs have been gathering land ever since: first next door, then a day away by ship, and now places that were not even on the maps.'),
      p('Hoy el trono es de Orvan III. Tiene fama de no dar un paso sin haberlo pensado diez veces. Su hija, la princesa Liria, mira los mismos mapas que él y ve mucha más prisa. Entre los dos están Sera Vant, la Primera Espada, y la almirante Iseya Marr, que tiene cuarenta barcos y dice que le sobra mar.', 'Today the throne belongs to Orvan III, a man said never to take a step without thinking it over ten times. His daughter, Princess Liria, looks at the same maps and sees far less time. Between them stand Sera Vant, the First Sword, and Admiral Iseya Marr, who has forty ships and says there is still too much sea.'),
      p('El Imperio no se sostiene solo con soldados. Lo sostienen los escribas: el Colegio de Lumbral guarda los libros, enseña a trazar los caracteres y decide quién tiene licencia para usar la magia. Con los enanos de Grômgatt los une un tratado antiguo, el Pacto de Velmora.', 'Soldiers alone do not hold the Empire up. Scribes do: the College of Lumbral keeps the books, teaches how to draw the characters and decides who is licensed to use magic. An old treaty, the Pact of Velmora, ties the Empire to the dwarves of Grômgatt.'),
      { t: 'img', src: lumbral, alt: ['La biblioteca de Lumbral, redonda y llena de estanterías de colores, con estudiantes leyendo en sus atriles.', 'The library of Lumbral, round and lined with colourful bookshelves, with students reading at their lecterns.'] },
      h('Cómo es su gente', 'What they are like'),
      p('Un velmorano madruga, paga sus impuestos y se queja de ambas cosas. Le gustan el pan caliente, los papeles en regla y los caminos sin curvas. Su iglesia enseña que una sola Palabra bastó para hacer el mundo, así que hablar de más está mal visto en el templo y se perdona en la taberna.', 'A Velmoran gets up early, pays taxes and complains about both. They like warm bread, papers in order and roads without bends. Their church teaches that a single Word was enough to make the world, so talking too much is frowned upon in the temple and forgiven in the tavern.'),
      cita('Me llaman el Paciente. La paciencia no es esperar: es saber cuándo.', 'They call me the Patient. Patience is not waiting: it is knowing when.', ['Emperador Orvan III', 'Emperor Orvan III']),
    ],
  },
  {
    ruta: ['manbar', 'manbar'],
    titulo: ['Manbar', 'Manbar'],
    resumen: ['El reino de los elfos, donde un árbol joven tiene trescientos años y nada se olvida.', 'The realm of the elves, where a young tree is three hundred years old and nothing is forgotten.'],
    color: '#3f8f5a',
    bloques: [
      { t: 'img', src: manbar, alt: ['Plaza de una ciudad de Manbar rodeada de nieve, con una fragua de tejado blanco y puestos de colores.', 'Square of a city of Manbar ringed by snow, with a white-roofed forge and colourful stalls.'] },
      { t: 'ficha', x: [
        [GOBIERNA, ['La Dalāma Shilāva, quinta de su nombre', 'Dalāma Shilāva, the fifth to hold the title']],
        [DONDE, ['Anillos 3 a 5: robledales antiguos y bosques blancos', 'Rings 3 to 5: ancient oak woods and white forests']],
        [GENTE, ['Elfos', 'Elves']],
        [FE, ['Los Espíritus del Bosque', 'The Spirits of the Forest']],
        [['Su lengua', 'Their language'], 'Aureth'],
      ] },
      h('Su historia', 'Their story'),
      p('En Manbar gobierna la Dalāma, y desde que existe el reino solo ha habido cinco. No es que manden poco: es que viven mucho. Shilāva, la quinta, reconoce que ni sumando cinco vidas élficas han llegado a saberlo todo.', 'Manbar is ruled by the Dalāma, and there have only been five since the realm began. It is not that they rule briefly: they simply live long. Shilāva, the fifth, admits that even five elven lifetimes added together have not been enough to learn everything.'),
      p('Los elfos recuerdan la Brecha, la guerra contra el Vacío, mejor que nadie, porque algunos de sus abuelos estaban allí. Por eso guardan un archivo enorme al cuidado de Lamāra, y por eso la comandante Savāra no deja de vigilar los caminos que vienen de fuera. Uno de los que vuelven por ellos es Darāva, el caminante, y nunca trae noticias tranquilas.', 'The elves remember the Breach, the war against the Void, better than anyone, because some of their grandparents were there. That is why they keep a vast archive in the care of Lamāra, and why Commander Savāra never stops watching the roads from the outer rings. One of those who come back along them is Darāva, the Wanderer, and his news is never restful.'),
      p('En sus registros falta algo. Tenían una ciudad hermana, Majlar, y un día dejó de contestar.', 'Something is missing from their records. They had a sister city, Majlar, and one day it stopped answering.'),
      h('Cómo es su gente', 'What they are like'),
      p('Un elfo de Manbar no tala: espera a que el árbol caiga. Toma lo que necesita y ni una hoja más, y te mirará mal si llenas el zurrón. Son buenos arqueros, buenos carpinteros y malísimos para las prisas. Si uno te dice «enseguida», trae algo para leer.', 'An elf of Manbar does not fell trees: they wait for the tree to fall. They take what they need and not a leaf more, and will give you a look if you overfill your bag. They are fine archers, fine carpenters and terrible at hurrying. If one tells you "right away", bring something to read.'),
      cita('Quien olvida la Brecha la vuelve a abrir. Aquí no olvidamos.', 'Those who forget the Breach open it again. Here we do not forget.', ['Dalāma Shilāva', 'Dalāma Shilāva']),
    ],
  },
  {
    ruta: ['gromgatt', 'gromgatt'],
    titulo: ['Grômgatt', 'Grômgatt'],
    resumen: ['Una ciudad enana entera debajo de una montaña, con siete clanes y un solo muro.', 'A whole dwarven city under a mountain, with seven clans and a single wall.'],
    color: '#c07a2c',
    bloques: [
      { t: 'img', src: gromgatt, alt: ['El gran salón de Grômgatt: canales de lava, alfombras rojas y varios enanos alrededor de una mesa con los emblemas de los clanes.', 'The great hall of Grômgatt: channels of lava, red carpets and several dwarves around a table bearing the clan emblems.'] },
      { t: 'ficha', x: [
        [GOBIERNA, ['El rey Grômbrân Skârdûn', 'King Grômbrân Skârdûn']],
        [DONDE, ['Anillos 4 a 6, bajo las montañas', 'Rings 4 to 6, under the mountains']],
        [GENTE, ['Enanos, repartidos en siete clanes', 'Dwarves, in seven clans']],
        [FE, ['La Fe de la Piedra y la Forja', 'The Faith of Stone and Forge']],
        [['Su lengua', 'Their language'], 'Grômthûn'],
      ] },
      h('Su historia', 'Their story'),
      p('Desde fuera, Grômgatt es una puerta en la roca. Hay que cruzarla para entender que la montaña está hueca y que dentro cabe una ciudad de cinco niveles, con su mercado, sus granjas, sus talleres y un salón donde los siete clanes discuten desde que hay memoria.', 'From outside, Grômgatt is a door in the rock. You have to walk through it to see that the mountain is hollow, and that it holds a city of five levels, with its market, its farms, its workshops and a hall where the seven clans have been arguing for as long as anyone remembers.'),
      p('El rey Grômbrân se encarga de que discutan sin llegar a los martillos. A su lado, Dûrnak, el Maestro del Muro, enseña el arte de defenderse sin ceder un paso, y Hagga Ulmvask cuida la fragua y habla del metal como quien habla de un pariente.', 'King Grômbrân makes sure the arguing stops short of hammers. Beside him, Dûrnak, the Master of the Wall, teaches the art of defending without giving a step, while Hagga Ulmvask tends the forge and speaks of metal the way others speak of family.'),
      p('Los enanos firmaron con el Imperio el Pacto de Velmora: grano que baja, acero que sube y ayuda si hace falta. En los últimos tiempos el rey ha mandado cerrar las minas más hondas. Si preguntas por qué, cambia de tema.', 'The dwarves signed the Pact of Velmora with the Empire: grain goes down, steel comes up, and help comes when it is needed. Lately the king has ordered the deepest mines closed. Ask him why and he changes the subject.'),
      h('Cómo es su gente', 'What they are like'),
      p('Un enano te juzgará por tus botas, por tu martillo y por cómo terminas lo que empiezas, en ese orden. Honran a Kōwūn, la Tierra Antigua, y dan las gracias a la piedra antes de abrirla. La palabra dada pesa más que un papel firmado, aunque también piden el papel.', 'A dwarf will judge you by your boots, your hammer and how you finish what you start, in that order. They honour Kōwūn, the Ancient Earth, and thank the stone before they open it. A promise weighs more than a signed paper, though they will ask for the paper too.'),
      cita('Un muro no se levanta contra nadie. Se levanta para alguien.', 'A wall is not raised against anyone. It is raised for someone.', ['Dûrnak, Maestro del Muro', 'Dûrnak, Master of the Wall']),
    ],
  },
  {
    ruta: ['lunmian', 'lunmian'],
    titulo: ['Lūnmián', 'Lūnmián'],
    resumen: ['Seda, caldo claro y monjes que barren: la tierra donde nació la magia escrita.', 'Silk, clear broth and monks with brooms: the land where written magic was born.'],
    color: '#d98aa8',
    bloques: [
      { t: 'img', src: lunmian, alt: ['Plaza de una ciudad de Lūnmián entre flores rosadas, con una fragua de tejado rojo y puestos de mercado.', 'Square of a city of Lūnmián among pink blossom, with a red-roofed forge and market stalls.'] },
      { t: 'ficha', x: [
        [GOBIERNA, ['El Lūnpō Sōnglò', 'Lūnpō Sōnglò']],
        [DONDE, ['Anillo 7, muy lejos de donde empieza tu viaje', 'Ring 7, very far from where your journey begins']],
        [GENTE, ['Humanos, y espíritus que viven entre ellos', 'Humans, and spirits who live among them']],
        [FE, ['La Senda de Yūn y Xāng', 'The Path of Yūn and Xāng']],
        [['Su lengua', 'Their language'], 'Xinthara'],
      ] },
      h('Su historia', 'Their story'),
      p('Hace mucho, una mujer llamada Fēyù descubrió que ciertos trazos, bien hechos, no solo dicen las cosas: las hacen. De aquel hallazgo salió toda la magia escrita que hoy se estudia en el mundo, y Lūnmián sigue guardando los primeros rollos. Wūnyìng, que cuida de ellos, enseña unos con gusto y de los otros prefiere no hablar.', 'Long ago, a woman named Fēyù discovered that certain strokes, drawn well, do not just say things: they do them. All the written magic studied in the world today came from that find, and Lūnmián still keeps the first scrolls. Wūnyìng, who looks after them, is glad to show some of them and would rather not discuss the others.'),
      p('El reino nunca quiso ser un imperio. Creció alrededor de sus patios, sus moreras y sus cocinas. El maestro Tīlò dejó dicho que todo lo que se mueve busca su equilibrio, y casi todo aquí se organiza alrededor de esa idea: las comidas, los jardines y hasta los combates. Los monjes de Liúkhuò entrenan el cuerpo barriendo cada mañana el mismo patio.', 'The realm never wanted to be an empire. It grew around its courtyards, its mulberry trees and its kitchens. Master Tīlò taught that everything that moves is looking for its balance, and nearly everything here is built on that idea: meals, gardens, even fights. The monks of Liúkhuò train their bodies by sweeping the same courtyard every morning.'),
      p('También es tierra de espíritus. Zorros de varias colas, tejones bromistas y seres de río aparecen en los cuentos y, con algo de mala suerte, en el camino de vuelta a casa.', 'It is also a land of spirits. Foxes with several tails, prankster raccoon dogs and river folk turn up in stories and, with a little bad luck, on the road home.'),
      h('Cómo es su gente', 'What they are like'),
      p('Hablan despacio, comen despacio y se ríen de quien no sabe hacerlo. Un vecino de Lūnmián te servirá caldo antes de preguntarte el nombre, y te corregirá la letra aunque no se lo pidas.', 'They speak slowly, eat slowly and laugh at anyone who cannot. A neighbour in Lūnmián will pour you broth before asking your name, and will correct your handwriting whether you asked or not.'),
      cita('Siéntate. La prisa también es una forma de ruido.', 'Sit down. Haste is also a kind of noise.', ['Lūnpō Sōnglò', 'Lūnpō Sōnglò']),
    ],
  },
  {
    ruta: ['horda-verde', 'green-horde'],
    titulo: ['Horda Verde', 'Green Horde'],
    resumen: ['Clanes de orcos y goblins sin tierra propia, y con buena memoria para las puertas cerradas.', 'Orc and goblin clans with no land of their own, and a long memory for closed doors.'],
    color: '#6b8f2e',
    escudo: { src: escudoHorda, alt: ['Escudo de la Horda Verde: un hacha sobre fondo verde.', 'Arms of the Green Horde: an axe on a green field.'] },
    bloques: [
      { t: 'ficha', x: [
        [GOBIERNA, ['Murga Rompeescudos, al frente de los clanes', 'Murga Shieldbreaker, warlord of the clans']],
        [DONDE, ['Campamentos por los caminos; su gran fortaleza está en el anillo 5', 'Camps along the roads; their great stronghold stands in ring 5']],
        [GENTE, ['Orcos y goblins', 'Orcs and goblins']],
        [COSTUMBRE, ['Manda quien se lo gana delante de todos', 'Whoever earns it in front of everyone leads']],
      ] },
      h('Su historia', 'Their story'),
      p('Antes de la Brecha, los clanes tenían praderas, rebaños y sitios a los que volver. La guerra contra el Vacío se lo llevó todo. Los que quedaron caminaron hasta las murallas de los reinos y pidieron pasar. Las puertas no se abrieron.', 'Before the Breach, the clans had grasslands, herds and places to go back to. The war against the Void took all of it. Those who were left walked to the walls of the kingdoms and asked to be let in. The gates stayed shut.'),
      p('De aquel invierno nació la Horda. Murga Rompeescudos dirige hoy a los clanes que decidieron no volver a pedir nada: lo que necesitan lo toman de los caminos, de las caravanas y de las aldeas mal guardadas. No todos los suyos piensan igual. Gorrah quiere más saqueos y menos discursos, Pizk el chamán prefiere escuchar a los antepasados y Skeek solo es feliz encima de un huargo.', 'The Horde was born of that winter. Murga Shieldbreaker now leads the clans that chose never to ask for anything again: what they need, they take from the roads, the caravans and any village with a weak guard. Not all of them agree. Gorrah wants more raids and fewer speeches, Pizk the shaman would rather listen to the ancestors, and Skeek is only happy on the back of a warg.'),
      p('Conviene no confundir a la Horda con todo su pueblo. Muchos orcos y goblins dejaron la guerra hace generaciones y hoy crían ovejas, atienden tiendas o viajan contigo.', 'Do not mistake the Horde for its whole people. Many orcs and goblins left the war behind generations ago, and today they raise sheep, keep shops or travel at your side.'),
      h('Cómo es su gente', 'What they are like'),
      p('Ruidosos, directos y generosos con quien se sienta a su fuego. Pelean de frente y desprecian al que se esconde. Un campamento de la Horda se oye antes de verse: tambores, perros, risas y alguien afilando algo.', 'Loud, blunt and generous with anyone who sits at their fire. They fight face to face and despise those who hide. You hear a Horde camp before you see it: drums, dogs, laughter and somebody sharpening something.'),
    ],
  },
  {
    ruta: ['conclave-de-los-sellos', 'conclave-of-the-seals'],
    titulo: ['Cónclave de los Sellos', 'Conclave of the Seals'],
    resumen: ['Guardaban las criptas para que nadie saliera. Un día empezaron a hacer preguntas.', 'They guarded the crypts so that nothing would get out. One day they began to ask questions.'],
    color: '#4b3f63',
    escudo: { src: escudoConclave, alt: ['Escudo del Cónclave de los Sellos: una calavera sobre fondo morado oscuro.', 'Arms of the Conclave of the Seals: a skull on a dark purple field.'] },
    bloques: [
      { t: 'ficha', x: [
        [GOBIERNA, ['La Archicustodia Neveth', 'Archcustodian Neveth']],
        [DONDE, ['El Claustro de los Sellos, en un páramo del anillo 5, y las criptas que han abierto', 'The Cloister of the Seals, on a moor in ring 5, and the crypts they have opened']],
        [GENTE, ['Estudiosos, custodios y muertos que vuelven a andar', 'Scholars, custodians and dead who walk again']],
        [COSTUMBRE, ['Escribirlo todo, también lo que no debería hacerse', 'Write everything down, even what should not be done']],
      ] },
      { t: 'img', src: claustro, alt: ['Sala oscura de una torre del Cónclave: bancos de piedra a los lados de una alfombra morada, un atril, jaulas, emblemas de hueso y esqueletos que rodean a un personaje.', 'A dark hall in a Conclave tower: stone pews on either side of a purple carpet, a lectern, cages, bone emblems and skeletons surrounding a character.'] },
      h('Su historia', 'Their story'),
      p('Cuando terminó la guerra contra el Vacío quedaron demasiados muertos, y algunos no se estaban quietos. Los reinos cavaron criptas para encerrarlos y nombraron custodios que cuidaran los sellos. Era un trabajo triste, honrado y muy solitario.', 'When the war against the Void ended there were too many dead, and some of them would not lie still. The kingdoms dug crypts to hold them and named custodians to look after the seals. It was sad, honest and very lonely work.'),
      p('Pasaron las generaciones. Los custodios tenían tiempo, silencio y todas las muertes del mundo delante, y empezaron a tomar notas. Luego hicieron pruebas. De aquellos cuadernos salió la necromancia, y de los custodios que no quisieron parar salió el Cónclave.', 'Generations went by. The custodians had time, silence and every death in the world in front of them, and they began to take notes. Then they ran tests. Necromancy came out of those notebooks, and the Conclave came out of the custodians who would not stop.'),
      p('La Archicustodia Neveth no se tiene por malvada. Dice que cuida de quienes los demás olvidaron, y lo dice con cariño. No todos bajo su techo están tan seguros: el hermano Calla ha contado cuántos de esos muertos querían volver, y la cuenta no le sale.', 'Archcustodian Neveth does not think of herself as wicked. She says she cares for those whom everyone else forgot, and she says it fondly. Not everyone under her roof is so sure: Brother Calla has counted how many of those dead wanted to come back, and the numbers trouble him.'),
      h('Cómo es su gente', 'What they are like'),
      p('Educados, pálidos y de voz baja. Un miembro del Cónclave te pedirá disculpas antes de levantar a tu abuelo. Sus salas están ordenadas, sus libros bien cosidos y sus esqueletos, etiquetados.', 'Polite, pale and soft-spoken. A member of the Conclave will apologise before raising your grandfather. Their halls are tidy, their books well bound and their skeletons labelled.'),
    ],
  },
  {
    ruta: ['hermandad-de-la-marea', 'brotherhood-of-the-tide'],
    titulo: ['Hermandad de la Marea', 'Brotherhood of the Tide'],
    resumen: ['Marinos de todas partes que no pagan a ningún rey y lo votan todo.', 'Sailors from everywhere who pay no king and vote on everything.'],
    color: '#1f3f5a',
    escudo: { src: escudoMarea, alt: ['Escudo de la Hermandad de la Marea: una ola sobre fondo azul oscuro.', 'Arms of the Brotherhood of the Tide: a wave on a dark blue field.'] },
    bloques: [
      { t: 'img', src: velas, alt: ['Un barco de madera con velas negras y rojas navega con su tripulación en cubierta.', 'A wooden ship with black and red sails under way, its crew on deck.'] },
      { t: 'ficha', x: [
        [GOBIERNA, ['Tessa Ventura, Capitana de capitanes', 'Tessa Ventura, Captain of captains']],
        [DONDE, ['Un islote del anillo 3 y calas escondidas en muchas costas', 'An islet in ring 3 and hidden coves on many shores']],
        [GENTE, ['Marinos de todos los pueblos', 'Sailors of every people']],
        [COSTUMBRE, ['Un código, un barco, un voto por cabeza', 'One code, one ship, one vote each']],
      ] },
      h('Su historia', 'Their story'),
      p('Un marinero puede pasarse la vida en el mar y ver cómo todo lo que gana se queda en la aduana. Hace tiempo, unos cuantos decidieron que ya estaba bien. Dejaron de pagar al rey de cada puerto, pintaron las velas de oscuro y se pusieron unas normas propias. La primera: nadie es más que nadie en cubierta.', 'A sailor can spend a lifetime at sea and watch everything they earn stay behind at the customs house. Some time ago, a few of them decided enough was enough. They stopped paying the king of every port, painted their sails dark and wrote rules of their own. The first one: on deck, nobody is above anybody.'),
      p('Desde entonces la Hermandad reparte el botín a partes iguales, cuida de sus heridos y elige a sus capitanes a mano alzada. Tessa Ventura, al mando de La Garza Negra, lleva la voz de todos hasta que alguien pida otra votación, que suele ser pronto. Odda la Sorda, su contramaestre, finge no haber oído la propuesta.', 'Since then the Brotherhood has split its loot evenly, looked after its wounded and chosen its captains by a show of hands. Tessa Ventura, of The Black Heron, speaks for everyone until somebody calls another vote, which is usually soon. Deaf Odda, her boatswain, pretends not to have heard the motion.'),
      p('Para los mercaderes son ladrones. Para más de un pueblo de pescadores son quienes traen sal, telas y noticias cuando nadie más viene. Las dos cosas son verdad, a veces en el mismo día.', 'To merchants they are thieves. To more than one fishing village they are the ones who bring salt, cloth and news when nobody else comes. Both are true, sometimes on the same day.'),
      h('Cómo es su gente', 'What they are like'),
      p('Humanos, enanos, lagartos, orcos: en el muelle de la Hermandad nadie pregunta de dónde vienes, solo qué sabes hacer. Manejan el sable y el arpón, cantan mal y muy alto, y cumplen los tratos. Los suyos, al menos.', 'Humans, dwarves, lizardfolk, orcs: on the Brotherhood\'s dock nobody asks where you come from, only what you can do. They handle sabre and harpoon, sing badly and very loudly, and keep their deals. Their own deals, at least.'),
    ],
  },
];

const pueblo = (es: string, en: string, texto: [string, string], frase: [string, string]) => [h(es, en), p(...texto), cita(...frase, [es, en])];

export const PUEBLOS: Articulo[] = [
  {
    ruta: ['los-pueblos-de-los-reinos', 'peoples-of-the-realms'],
    titulo: ['Los pueblos de los reinos', 'The peoples of the realms'],
    resumen: ['No todo son grandes capitales. Estos son los vecinos que te encontrarás en aldeas, puertos y caminos.', 'It is not all great capitals. These are the neighbours you will meet in villages, harbours and roads.'],
    bloques: [
      p('Cada mundo reparte sus reinos a su manera, así que el nombre de la aldea cambiará, pero su gente la reconocerás enseguida.', 'Every world lays out its realms in its own way, so the name of the village will change, but you will know its people at once.'),
      ...pueblo('Las Marcas', 'The Marches', ['Humanos de campo y muralla. Sus marqueses juraron lealtad al Imperio, pero el trigo lo siegan ellos. Son buenos vecinos y buenos cocineros, y saben coger la lanza cuando suena la campana.', 'Humans of field and wall. Their marquises are sworn to the Empire, but the wheat they reap themselves. They make good neighbours and good cooks, and they know how to pick up a spear when the bell rings.'], ['Aquí se madruga, se paga lo justo y la muralla la mantenemos entre todos.', 'We rise early, we pay what\'s fair and we all keep the wall standing.']),
      ...pueblo('Los Puertos Libres', 'The Free Ports', ['Humanos, enanos y lagartos que viven de lo que entra y sale por el muelle. No tienen rey: decide un concejo de gremios, y decide deprisa, porque la marea no espera. Si buscas algo raro, empieza por aquí.', 'Humans, dwarves and lizardfolk who live off whatever comes and goes at the dock. They have no king: a council of guilds decides, and decides fast, because the tide does not wait. If you are after something unusual, start here.'], ['Si flota, se carga. Si no flota, se vende. Y si no se vende, se bebe.', 'If it floats, load it. If it doesn\'t, sell it. And if it won\'t sell, drink it.']),
      ...pueblo('Las Colonias de Velmora', 'The Colonies of Velmora', ['Colonos que cruzaron el mar con un permiso, una azada y muchas ganas. Los manda un gobernador imperial, y se nota: la oficina de sellos se construyó antes que el pozo. Debajo del papeleo hay gente valiente que empezó de cero.', 'Settlers who crossed the sea with a permit, a hoe and plenty of nerve. An imperial governor is in charge, and it shows: the seal office went up before the well did. Under the paperwork are brave people who started from nothing.'], ['El Imperio desde el primer día: calles rectas, sellos y pan caliente.', 'The Empire from day one: straight streets, seals and warm bread.']),
      ...pueblo('Los Clanes de la Paz', 'The Clans of Peace', ['Humanos, goblins y orcos que comparten pastos y consejo de jefes. Descienden de guerreros que se cansaron de la guerra, y mantienen la paz con la Horda a base de paciencia y queso. Sus fiestas duran más que su invierno.', 'Humans, goblins and orcs who share pastures and a council of chiefs. They descend from warriors who grew tired of war, and they keep the peace with the Horde through patience and cheese. Their feasts outlast their winters.'], ['Nuestros abuelos dejaron la guerra. Nosotros criamos ovejas. Grandes, eso sí.', 'Our grandparents left the war behind. We raise sheep. Big ones, mind you.']),
      ...pueblo('Los Señoríos del Hayedo', 'The Beechwood Holdings', ['Humanos, y algún elfo, que viven de la caza a la sombra de las hayas. Las señoras del bosque se reúnen en consejo y saben qué árbol se puede tocar y cuál no. Hazles caso: el bosque también opina.', 'Humans, and the odd elf, who live by hunting in the shade of the beeches. The ladies of the wood meet in council and know which tree may be touched and which may not. Listen to them: the forest has opinions too.'], ['Pide permiso al árbol y luego a nosotras. En ese orden.', 'Ask the tree for permission, then ask us. In that order.']),
      ...pueblo('Los Juncales', 'The Reedlands', ['Tribus de lagartos entre cañas y agua lenta. Un guardián del sol cuenta los días y reparte las tareas; los demás pescan, cocinan con mucho picante y duermen a mediodía. No es pereza, es sabiduría.', 'Lizardfolk tribes among reeds and slow water. A sun keeper counts the days and hands out the chores; everyone else fishes, cooks with plenty of spice and sleeps at noon. It is not laziness, it is wisdom.'], ['El sol sale para todos. La sombra hay que ganársela.', 'The sun rises for everyone. Shade has to be earned.']),
      ...pueblo('Los Clanes de la Cresta', 'The Clans of the Crest', ['Enanos de montaña que juraron fidelidad a Grômgatt sin mudarse bajo tierra. Pican, funden y regatean con el mismo entusiasmo. Si te ofrecen una piedra «casi perfecta», mira bien el «casi».', 'Mountain dwarves who swore loyalty to Grômgatt without moving underground. They dig, smelt and haggle with equal enthusiasm. If they offer you a stone that is "almost perfect", look closely at the "almost".'], ['La piedra no miente. Los que la venden, a veces.', 'Stone doesn\'t lie. Those who sell it sometimes do.']),
      ...pueblo('Los Reinos de la Senda', 'The Realms of the Path', ['Humanos que siguen las enseñanzas de Lūnmián y eligen a su maestro en lugar de heredarlo. Cultivan, meditan y resuelven las disputas con una taza de té por medio. Es difícil enfadarse con ellos, aunque se puede.', 'Humans who follow the teachings of Lūnmián and choose their master instead of inheriting one. They farm, meditate and settle disputes over a cup of tea. It is hard to stay angry with them, though it can be done.'], ['Quien corre llega antes. Quien camina llega entero.', 'Those who run arrive sooner. Those who walk arrive whole.']),
      h('Los Rúhai', 'The Rúhai'),
      p('El pueblo bestia no se organiza en reinos, sino en clanes con campamento propio. Los Gádai tienen rasgos felinos; los Núsai, de lobo o de oso. Leen y escriben con huellas, rastrean mejor que nadie y puedes elegirlos como raza al crear tu personaje.', 'The beast people do not live in kingdoms but in clans, each with its own camp. The Gádai have feline features; the Núsai, those of wolves or bears. They read and write in tracks, follow a trail better than anyone, and you can choose them as your people when you create your character.'),
      { t: 'img', src: ruhai, alt: ['El gran campamento Rúhai: tiendas de pieles alrededor de una hoguera, con un arco de madera a la entrada y árboles altos detrás.', 'The Great Rúhai Camp: hide tents around a bonfire, with a wooden arch at the entrance and tall trees behind.'] },
    ],
  },
  {
    ruta: ['lo-que-se-perdio', 'what-was-lost'],
    titulo: ['Lo que se perdió', 'What was lost'],
    resumen: ['Tres nombres que siguen en los mapas viejos y a los que ya no lleva ningún camino.', 'Three names that are still on the old maps, with no road left to reach them.'],
    bloques: [
      h('Ozmar', 'Ozmar'),
      p('Los lagartos tuvieron un imperio. Levantó templos al sol en mitad del desierto, donde hoy solo hay arena y viento. Las escaleras siguen ahí y suben hacia nada. En los Juncales, los viejos aún saben hacia dónde quedaba, y si preguntas señalan todos en la misma dirección.', 'The lizardfolk once had an empire. It raised temples to the sun in the middle of the desert, where there is now only sand and wind. The stairs are still there, climbing towards nothing. In the Reedlands the elders still know which way it lay, and if you ask, they all point in the same direction.'),
      h('Majlar', 'Majlar'),
      p('Una ciudad de elfos que desapareció en una noche. El archivo de Manbar guarda sus registros hasta aquel día. Son registros corrientes, y se cortan a mitad de línea.', 'An elven city that vanished in a single night. The archive of Manbar keeps its records up to that day. They are ordinary records, and they stop halfway through a line.'),
      h('Ostrevar', 'Ostrevar'),
      p('Un reino humano, lejos, en los anillos de fuera. Cayó durante la Brecha. Ninguno de los suyos volvió para contar cómo, y quien dice haber visto sus torres nunca se pone de acuerdo sobre cuántas quedan en pie.', 'A human kingdom, far off in the outer rings. It fell during the Breach. None of its people came back to say how, and those who claim to have seen its towers never agree on how many are still standing.'),
    ],
  },
];
