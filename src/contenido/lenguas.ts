// Las lenguas del mundo: una guía por lengua y el diccionario. Las frases salen del diccionario o se arman con sus reglas.
import { RUTA_DICCIONARIO, h, p, type Articulo, type Bloque, type Celda, type Txt } from './tipos';

export const NOMBRES_LENGUAS = { aureth: 'Aureth', xinthara: 'Xinthara', gromthun: 'Grômthûn', othzhaar: 'Oth’zhaar', kotit: 'Kotit', ruhaise: 'Rúhaise' } as const;

const ficha = (quien: Txt, tipo: Txt, escritura: Txt): Bloque => ({
  t: 'ficha',
  x: [[['Quién la habla', 'Who speaks it'], quien], [['Cómo funciona', 'How it works'], tipo], [['Cómo se escribe', 'How it is written'], escritura]],
});
const lista = (...x: Celda[]): Bloque => ({ t: 'lista', x });
/** Frases: [en la lengua, español, inglés]. */
const frases = (titulo: Txt, ...x: [string, string, string][]): Bloque => ({
  t: 'tabla',
  titulo,
  cab: [['Se dice', 'You say'], ['Significa', 'It means']],
  filas: x.map(([f, es, en]) => [`_${f}_`, [es, en]]),
});
const nombres = (...x: [string, string, string][]): Bloque => ({
  t: 'tabla',
  titulo: ['Nombres del juego', 'Names from the game'],
  cab: [['Nombre', 'Name'], ['Qué hay dentro', 'What is inside it']],
  filas: x.map(([f, es, en]) => [`_${f}_`, [es, en]]),
});
const SUENA = h('Cómo se pronuncia', 'How it sounds');
const REGLAS = h('Reglas básicas', 'Basic rules');
const NOMBRES = h('Cómo se forman los nombres', 'How names are made');
const FRASES = h('Frases útiles', 'Useful phrases');
const verMas = (lengua: string, nombre: string): Bloque => ({ t: 'diccionario', lengua, x: [`Diccionario de ${nombre}`, `${nombre} dictionary`] });

export const LENGUAS: Articulo[] = [
  {
    ruta: ['aureth', 'aureth'],
    titulo: 'Aureth',
    resumen: ['La lengua de los elfos: tres consonantes, y las vocales deciden el resto.', 'The language of the elves: three consonants, and the vowels decide the rest.'],
    color: '#3f8f5a',
    bloques: [
      ficha(['Los elfos de Manbar, y los eruditos de casi todas partes', 'The elves of Manbar, and scholars almost everywhere'], ['Raíces de tres consonantes que cambian de vocales', 'Three-consonant roots that swap their vowels'], ['Cursiva, de derecha a izquierda, con pluma', 'Cursive, from right to left, with a pen']),
      p('El Aureth suena largo y tranquilo, como quien no tiene prisa por terminar la frase. Los libros serios se escriben en esta lengua, también los que firman enanos y humanos.', 'Aureth sounds long and calm, like someone in no hurry to finish the sentence. Serious books are written in it, including those signed by dwarves and humans.'),
      SUENA,
      lista(
        ['La raya alarga la vocal: _ā_ dura el doble que _a_.', 'The line makes the vowel long: _ā_ lasts twice as long as _a_.'],
        ['_th_ suena como la z de Castilla, y _sh_ como al pedir silencio.', '_th_ is the sound in "think", and _sh_ the one in "ship".'],
        ['_kh_ es la j de «jota». _j_ suena como la y de «yo».', '_kh_ is the ch in Scottish "loch". _j_ sounds like the y in "yes".'],
        ['_ḥ_ es una h que rasca la garganta; _ʿ_, un golpe todavía más hondo.', '_ḥ_ is an h that scrapes the throat; _ʿ_ is a catch even further down.'],
        ['En las palabras de dos sílabas, la fuerza va en la primera.', 'In two-syllable words, the stress falls on the first.'],
      ),
      REGLAS,
      lista(
        ['Cada idea es una raíz de tres consonantes. Con S-N-R se dice _sanar_ (ver), _sānēr_ (luz) y _sanāra_ (blanco).', 'Every idea is a root of three consonants. S-N-R gives _sanar_ (to see), _sānēr_ (light) and _sanāra_ (white).'],
        ['El verbo dice quién: _-an_ yo, _-ir_ tú, _-a_ él o ella. No hace falta el pronombre.', 'The verb says who: _-an_ I, _-ir_ you, _-a_ he or she. No pronoun needed.'],
        ['_ne_ delante lleva el verbo al pasado y _va_ al futuro. _ul_ lo niega.', '_ne_ in front takes the verb to the past and _va_ to the future. _ul_ makes it negative.'],
        ['_i_ es «el» o «la», y no se puede saltar. El adjetivo va detrás.', '_i_ is "the", and you cannot skip it. The adjective comes after the noun.'],
        ['Si doblas la consonante de en medio, haces que otro lo haga: _marash_ es saber y _marrash_, enseñar.', 'Double the middle consonant and you make somebody else do it: _marash_ is to know and _marrash_ is to teach.'],
      ),
      NOMBRES,
      p('Los lugares suelen empezar por _ma-_, que quiere decir «sitio de». Las personas llevan a menudo un adjetivo con _ā_ en medio, como si el nombre fuera una virtud que hay que merecer.', 'Places usually begin with _ma-_, which means "the place of". People often carry an adjective with an _ā_ in the middle, as if the name were a virtue still to be earned.'),
      nombres(['Manbar', 'ma- + la raíz de los árboles: el sitio de los árboles', 'ma- + the root for trees: the place of trees'], ['Darāva', 'De darav, ir: el que camina', 'From darav, to go: the one who walks'], ['Dalāma', 'Rey o señor; es el título de quien gobierna Manbar', 'King or lord; the title of whoever rules Manbar'], ['Shilāva', 'De la misma raíz que shilāv, paz', 'From the same root as shilāv, peace']),
      FRASES,
      frases(['Frases en Aureth', 'Phrases in Aureth'],
        ['Sānēr', 'Hola', 'Hello'], ['Sānēr, banāra', 'Bienvenido, amigo', 'Welcome, friend'], ['Thalar', 'Adiós', 'Goodbye'], ['Shāvēl', 'Gracias', 'Thank you'], ['Ai / Ul', 'Sí / No', 'Yes / No'],
        ['Thau elir?', '¿Quién eres?', 'Who are you?'], ['Elan banāra', 'Soy un amigo', 'I am a friend'], ['Ul marashan', 'No lo sé', 'I do not know'], ['Taʿavan i madrav', 'Busco la posada', 'I am looking for the inn'],
        ['Palakan i dānēr', 'Compro el pan', 'I will buy the bread'], ['I nālēv ela shavāla', 'El agua es buena', 'The water is good'], ['Va daravan dar i mavran', 'Iré a la montaña', 'I will go to the mountain'],
        ['Ne sanaran i vilāḥ', 'He visto al dragón', 'I saw the dragon'], ['Vāgēz!', '¡Cuidado!', 'Watch out!'], ['Ḥatar!', '¡Ayuda!', 'Help!'], ['Bel zigār!', '¡A las armas!', 'To arms!'], ['Shilāv', 'Paz', 'Peace']),
      verMas('aureth', 'Aureth'),
    ],
  },
  {
    ruta: ['xinthara', 'xinthara'],
    titulo: 'Xinthara',
    resumen: ['La lengua de Lūnmián y de toda la magia escrita: una sílaba, una idea.', 'The language of Lūnmián and of all written magic: one syllable, one idea.'],
    color: '#d98aa8',
    bloques: [
      ficha(['La gente de Lūnmián, y todos los magos al trabajar', 'The people of Lūnmián, and every mage at work'], ['Sílabas que nunca cambian y tres tonos', 'Syllables that never change, and three tones'], ['Un carácter por sílaba, a pincel', 'One character per syllable, with a brush']),
      p('Aquí el agua del té y el agua de un hechizo se llaman igual: _tī_. Los magos de todo el mundo usan estas palabras porque la escritura mágica nació en Lūnmián, y casi nadie las pronuncia bien.', 'Here the water in your tea and the water in a spell have the same name: _tī_. Mages all over the world use these words because written magic was born in Lūnmián, and hardly anyone says them right.'),
      SUENA,
      lista(
        ['El tono cambia la palabra: _ā_ alto y sostenido, _á_ sube, _à_ baja.', 'The tone changes the word: _ā_ high and steady, _á_ rising, _à_ falling.'],
        ['La h detrás de otra letra es un soplo de aire: _ph, th, kh, tsh_.', 'An h after another letter is a puff of air: _ph, th, kh, tsh_.'],
        ['_x_ suena como una sh muy fina, y _ü_ como la u francesa.', '_x_ sounds like a very thin sh, and _ü_ like the u in French "tu".'],
        ['No hay b, d ni g. Las sílabas acaban en vocal, en -n o en -ng.', 'There is no b, d or g. Syllables end in a vowel, in -n or in -ng.'],
      ),
      REGLAS,
      lista(
        ['Las palabras no cambian: ni plural, ni género, ni tiempos.', 'Words never change: no plural, no gender, no tenses.'],
        ['Primero dices de qué hablas y luego qué pasa con ello: _tī phiē_, «agua, buena».', 'First you say what you are talking about, then what about it: _tī phiē_, "water, good".'],
        ['Lo que describe va delante: _phàn_ (rojo) y _rūng_ (montaña) dan _phànrūng_, monte rojo.', 'What describes comes first: _phàn_ (red) and _rūng_ (mountain) make _phànrūng_, red mountain.'],
        ['Los materiales acaban diciendo qué son: _-sa_ mineral, _-tse_ metal trabajado, _-lu_ planta, _-mü_ criatura.', 'Materials end by saying what they are: _-sa_ mineral, _-tse_ worked metal, _-lu_ plant, _-mü_ creature.'],
        ['Repetir una sílaba la hace más fuerte: _lòlò_ es lento de verdad.', 'Repeating a syllable makes it stronger: _lòlò_ is properly slow.'],
      ),
      NOMBRES,
      p('Una persona dice primero su clan, con una sílaba, y luego su nombre, con dos: algo que se ve en la naturaleza y cómo es. Los lugares terminan siempre con el tipo de sitio: _wēn_ para una aldea, _mián_ para un santuario. Solo los magos llevan un elemento en el nombre, y como título.', 'A person says their clan first, in one syllable, and then their name, in two: something seen in nature, and what it is like. Places always end with the kind of place: _wēn_ for a village, _mián_ for a shrine. Only mages carry an element in their name, and only as a title.'),
      nombres(['Lūnmián', 'maestro + santuario', 'master + shrine'], ['Sōnglò', 'sol + luna', 'sun + moon'], ['Liúkhuò', 'rápido + guerrero', 'fast + warrior'], ['Lūnpō', 'gran maestro; es el título de quien gobierna', 'great master; the title of whoever rules'], ['Huèn Sǖlò', 'Ejemplo: Luna Blanca, del clan del Zorro', 'Example: White Moon, of the Fox clan']),
      FRASES,
      frases(['Frases en Xinthara', 'Phrases in Xinthara'],
        ['Sōnglé', 'Hola', 'Hello'], ['Sōnglé, nāngyūn', 'Bienvenido, amigo', 'Welcome, friend'], ['Lòfù', 'Adiós', 'Goodbye'], ['Fūnsǖ', 'Gracias', 'Thank you'], ['Hè / Fǘ', 'Sí / No', 'Yes / No'],
        ['Tī phiē', 'El agua es buena', 'The water is good'], ['Lèn phiē', 'La comida está buena', 'The food is good'], ['Rūng pō', 'La montaña es grande', 'The mountain is big'], ['Pàn sǖ', 'La nieve es blanca', 'The snow is white'],
        ['Ló nò', 'La noche es oscura', 'The night is dark'], ['Tshàn pō, khō phàn', 'Dragón grande, fuego rojo', 'Big dragon, red fire'], ['Nòfūn!', '¡Cuidado!', 'Watch out!'], ['Yūn!', '¡Ayuda!', 'Help!'], ['Khuò!', '¡A las armas!', 'To arms!'], ['Yūnlé', 'Paz', 'Peace']),
      verMas('xinthara', 'Xinthara'),
    ],
  },
  {
    ruta: ['gromthun', 'gromthun'],
    titulo: 'Grômthûn',
    resumen: ['La voz de piedra de los enanos: cada palabra empieza con un martillazo.', 'The dwarves\' voice of stone: every word begins with a hammer blow.'],
    color: '#c07a2c',
    bloques: [
      ficha(['Los enanos de Grômgatt y de los Clanes de la Cresta', 'The dwarves of Grômgatt and of the Clans of the Crest'], ['Una raíz dura y una cadena de finales', 'A hard root and a chain of endings'], ['Trazos rectos, tallados en piedra o metal', 'Straight strokes, carved in stone or metal']),
      p('Su nombre lo explica todo: _grôm_ es piedra y _thûn_, voz. Un libro se llama justo al revés, _Thûngrôm_, «piedra de voz», porque los primeros se escribieron en tablillas.', 'Its name says it all: _grôm_ is stone and _thûn_ is voice. A book is called the exact reverse, _Thûngrôm_, "voice stone", because the first ones were written on tablets.'),
      SUENA,
      lista(
        ['La fuerza va siempre en la primera sílaba.', 'The stress always falls on the first syllable.'],
        ['El sombrero alarga la vocal: _ô_ es una o larga.', 'The hat makes the vowel long: _ô_ is a long o.'],
        ['Las consonantes dobles se aguantan: _hagg_, _brekk_.', 'Double consonants are held: _hagg_, _brekk_.'],
        ['_th_ como la z de Castilla, _kh_ como la j, y la r, siempre vibrando.', '_th_ as in "think", _kh_ as in "loch", and the r always rolled.'],
      ),
      REGLAS,
      lista(
        ['El verbo va al final: «yo la piedra forjo».', 'The verb comes last: "I the stone forge".'],
        ['Los finales dicen el papel de cada palabra: _-as_ lo que recibe la acción, _-ta_ en, _-ri_ hacia, _-um_ de, _-kel_ con.', 'Endings give each word its job: _-as_ takes the action, _-ta_ in, _-ri_ towards, _-um_ of, _-kel_ with.'],
        ['El plural es _-ak_ y va antes que lo demás: _grômakta_, en las piedras.', 'The plural is _-ak_ and comes before the rest: _grômakta_, in the stones.'],
        ['Con _-da_ ya pasó, con _-ma_ pasará y con _-dôn_ no pasa.', 'With _-da_ it has happened, with _-ma_ it will, and with _-dôn_ it does not.'],
        ['No hay verbo «ser». Para preguntar, termina en _hû_.', 'There is no verb "to be". To ask, end with _hû_.'],
      ),
      NOMBRES,
      p('Los lugares juntan un rasgo y un tipo de sitio: _-gatt_ es un salón bajo tierra; _-hagg_, una forja; _-nurd_, una mina; _-drav_, una puerta. Las personas llevan un nombre corto y detrás su clan, que acaba en _-gund_. Así, _Vorgi Skârgund_ es Vorgi, del clan del Oro.', 'Places join a feature and a kind of site: _-gatt_ is an underground hall; _-hagg_, a forge; _-nurd_, a mine; _-drav_, a door. People have a short name followed by their clan, which ends in _-gund_. So _Vorgi Skârgund_ is Vorgi, of the Gold clan.'),
      nombres(['Grômgatt', 'piedra + salón: el salón de piedra', 'stone + hall: the hall of stone'], ['Ulmvask', 'agua + hierro', 'water + iron'], ['Khôrgrôm', 'fuego + piedra: carbón', 'fire + stone: coal']),
      FRASES,
      frases(['Frases en Grômthûn', 'Phrases in Grômthûn'],
        ['Drakka', 'Hola', 'Hello'], ['Drakka, dûrk', 'Bienvenido, amigo', 'Welcome, friend'], ['Grômri', 'Adiós', 'Goodbye'], ['Krôm', 'Gracias', 'Thank you'], ['Ukk / Dôn', 'Sí / No', 'Yes / No'],
        ['Mûk grômas hagga', 'Forjo la piedra', 'I forge the stone'], ['Mûk hakkas varna', 'Compro cerveza', 'I am buying beer'], ['Tavv vekta hû?', '¿Dónde está la posada?', 'Where is the inn?'], ['Zan vekri turrama hû?', '¿Adónde irás?', 'Where will you go?'],
        ['Vorgak Grômgattri turrada', 'Los guerreros fueron a Grômgatt', 'The warriors went to Grômgatt'], ['Vask tung', 'El hierro es duro', 'Iron is hard'], ['Grômta drak', 'Firme en la piedra', 'Firm in the stone'], ['Krakk!', '¡Cuidado!', 'Watch out!'], ['Runda!', '¡Ayuda!', 'Help!'], ['Vorga!', '¡A las armas!', 'To arms!'], ['Drakhâv', 'Paz', 'Peace']),
      verMas('gromthun', 'Grômthûn'),
    ],
  },
  {
    ruta: ['ruhaise', 'ruhaise'],
    titulo: 'Rúhaise',
    resumen: ['La lengua del pueblo bestia: no basta con decirlo, hay que decir cómo lo sabes.', 'The language of the beast people: saying it is not enough, you must say how you know.'],
    color: '#c8622e',
    bloques: [
      ficha(['Los Rúhai, tanto los Gádai como los Núsai', 'The Rúhai, both Gádai and Núsai'], ['Cada frase acaba con el sentido que te lo contó', 'Every sentence ends with the sense that told you'], ['Darú, dibujos de huellas que siguen un rastro', 'Darú, drawn tracks that follow a trail']),
      p('_Rúhai_ quiere decir «paso suave». Son cazadores, y para un cazador importa mucho si algo lo viste, lo oliste o te lo contó tu primo.', '_Rúhai_ means "soft step". They are hunters, and to a hunter it matters a great deal whether you saw it, smelled it or heard it from your cousin.'),
      SUENA,
      lista(
        ['Faltan la p y la b: prueba tú a decirlas con hocico.', 'The p and the b are missing: try saying them yourself with a muzzle.'],
        ['_rr_ es un ronroneo largo, para lo tranquilo y lo querido.', '_rr_ is a long purr, for calm things and dear ones.'],
        ['La tilde marca siempre la sílaba fuerte.', 'The accent always marks the strong syllable.'],
        ['La h se aspira, como en inglés, y la y suena como en «yo».', 'The h is breathed, as in "house", and the y sounds as in "yes".'],
      ),
      REGLAS,
      lista(
        ['Toda afirmación acaba en un sentido: _-ma_ si lo viste, _-nu_ si lo oliste, _-ri_ si lo oíste y _-we_ si te lo contaron.', 'Every statement ends in a sense: _-ma_ if you saw it, _-nu_ if you smelled it, _-ri_ if you heard it and _-we_ if you were told.'],
        ['Si no lo dices, suena a mentira o a cachorro.', 'Leave it out and you sound like a liar, or a cub.'],
        ['El verbo se traga aquello de lo que habla: _kési_ (presa) y _gáda_ (cazar) dan _kesigáda_.', 'The verb swallows what it acts on: _kési_ (prey) and _gáda_ (to hunt) make _kesigáda_.'],
        ['No hay pasado ni futuro: se entiende por lo que rodea a la frase.', 'There is no past or future: you tell from everything around the sentence.'],
        ['Se cuenta de cuatro en cuatro, con la zarpa: _tí, ká, sél, dáu_.', 'They count in fours, on the paw: _tí, ká, sél, dáu_.'],
      ),
      NOMBRES,
      p('Los nombres son cortos y describen algo que se nota con el cuerpo: un paso, un río, un sonido. Los lugares se nombran por lo que encuentras al llegar, y todo nombre lleva su tilde.', 'Names are short and describe something the body notices: a step, a river, a sound. Places are named for what you find when you arrive, and every name carries its accent.'),
      nombres(['Rúhai', 'rú (pisar) + hai (suave)', 'rú (to step) + hai (soft)'], ['Darú', 'Las marcas del paso: su escritura', 'The marks of the step: their writing'], ['Tamsá', 'Ejemplo de lugar: la orilla del río', 'Example of a place: the riverbank']),
      FRASES,
      frases(['Frases en Rúhaise', 'Phrases in Rúhaise'],
        ['Rrún', 'Estás a salvo', 'You are safe'], ['Háuna hená', 'Juramento de manada', 'The oath of the pack'], ['Hisánu', 'Hay peligro: lo huelo', 'Danger: I can smell it'], ['Hisári', 'Hay peligro: lo oigo', 'Danger: I can hear it'], ['Rálunu', 'Fuego: lo huelo', 'Fire: I can smell it'],
        ['Kesigádama', 'Cazó una presa: lo vi', 'It caught prey: I saw it'], ['Kesigádawe', 'Cazó una presa: me lo contaron', 'It caught prey: so I was told'], ['Háuna sarúma', 'El clan fue al río: lo vi', 'The clan went to the river: I saw it'], ['Tewarúma', 'Se fue a casa: lo vi', 'They went home: I saw it'],
        ['Gorrarúri', 'Va hacia la montaña: lo oigo', 'It is heading for the mountain: I can hear it'], ['Nélu hisáwe', 'La selva es peligrosa: eso cuentan', 'The jungle is dangerous: so they say'], ['Aulá. Háuna gádama', 'De día, el clan caza: lo he visto', 'By day the clan hunts: I have seen it'], ['Yíla. Háuna sarúwe', 'De noche, el clan fue al río: me lo contaron', 'By night the clan went to the river: so I was told'], ['Tí, ká, sél, dáu', 'Uno, dos, tres, cuatro', 'One, two, three, four'], ['Ká dáu', 'Ocho: dos zarpas', 'Eight: two paws']),
      verMas('ruhaise', 'Rúhaise'),
    ],
  },
  {
    ruta: ['kotit', 'kotit'],
    titulo: 'Kotit',
    resumen: ['La lengua de los Forjados: piezas que encajan, sin una sola excepción.', 'The language of the Forged: parts that fit together, without a single exception.'],
    color: '#8a6a3a',
    bloques: [
      ficha(['Los Forjados, a los que muchos llaman demonios', 'The Forged, whom many call demons'], ['Piezas fijas, y el verbo siempre delante', 'Fixed parts, with the verb always first'], ['Marcas talladas a golpe de escoplo, en columnas', 'Marks cut with a chisel, in columns']),
      p('Los Forjados son de hierro negro y ascua, y su lengua se nota hecha en un taller: cada palabra se monta como una herramienta. De ella se conocen muy pocas palabras. Quien las ha oído no solía quedarse a preguntar.', 'The Forged are made of black iron and embers, and their language feels made in a workshop: each word is assembled like a tool. Very few of its words are known. Those who heard them did not usually stay to ask.'),
      SUENA,
      lista(
        ['_p’ t’ k’_ se dicen con un golpe seco de garganta, como un martillo.', '_p’ t’ k’_ are said with a sharp catch of the throat, like a hammer.'],
        ['No hay b, d, g ni z.', 'There is no b, d, g or z.'],
        ['Cinco vocales, siempre cortas.', 'Five vowels, always short.'],
        ['El primer golpe es el que cuenta: la fuerza va en la primera sílaba.', 'The first blow is the one that counts: the stress is on the first syllable.'],
      ),
      REGLAS,
      lista(
        ['Orden fijo: verbo, quién, qué.', 'Fixed order: verb, who, what.'],
        ['El final del verbo es su temple: _-o_ en crudo (se hará), _-ek_ al rojo (se está haciendo), _-it_ templado (está hecho), _-ap_ roto (falló).', 'The end of the verb is its temper: _-o_ raw (it will be done), _-ek_ red-hot (being done), _-it_ tempered (done), _-ap_ broken (it failed).'],
        ['Para decir que no, se dice que se rompió: el mismo _-ap_.', 'To say no, you say it broke: the same _-ap_.'],
        ['Una letra delante dice qué clase de cosa es: _a-_ un ser, _i-_ un objeto, _u-_ un lugar.', 'One letter in front says what kind of thing it is: _a-_ a being, _i-_ an object, _u-_ a place.'],
        ['Se cuenta de seis en seis: _ip, ru, kat, nok, fet, lon_.', 'They count in sixes: _ip, ru, kat, nok, fet, lon_.'],
      ),
      NOMBRES,
      p('Un nombre es una raíz con su letra delante y su temple detrás: dice qué clase de cosa es y si ya está terminada. El propio nombre de la lengua viene de ahí: _kot_, forjar, más _-it_, terminado. _Kotit_ es «lo forjado».', 'A name is a root with its letter in front and its temper behind: it says what kind of thing it is and whether it is finished. The name of the language works the same way: _kot_, to forge, plus _-it_, finished. _Kotit_ is "that which is forged".'),
      FRASES,
      p('Con lo que se conoce no se puede charlar mucho, pero sí hablar de trabajo.', 'What is known is not enough for small talk, but it will do for talking about work.'),
      frases(['Frases en Kotit', 'Phrases in Kotit'],
        ['Koto', 'Lo forjará', 'It will be forged'], ['Kotek', 'Lo está forjando', 'It is being forged'], ['Kotit', 'Ya está forjado', 'It is forged'], ['Kotap', 'No se pudo forjar', 'It could not be forged'], ['Kotek t’ep', 'El fuego está forjando', 'The fire is forging'], ['Kotit t’ep isik', 'El fuego forjó el ascua', 'The fire forged the ember'], ['Kotap t’ep', 'El fuego no pudo', 'The fire could not do it'], ['Ip, ru, kat', 'Uno, dos, tres', 'One, two, three'], ['Nok, fet, lon', 'Cuatro, cinco, seis', 'Four, five, six']),
      verMas('kotit', 'Kotit'),
    ],
  },
  {
    ruta: ['othzhaar', 'othzhaar'],
    titulo: 'Oth’zhaar',
    resumen: ['Lo que se alcanza a anotar de las criaturas del vacío. Nadie la habla. Nadie la entiende del todo.', 'What little can be noted down from the creatures of the void. Nobody speaks it. Nobody fully understands it.'],
    color: '#5c5470',
    bloques: [
      ficha(['Nadie, que se sepa. Viene de las criaturas del vacío', 'Nobody, as far as anyone knows. It comes from the creatures of the void'], ['Nudos: varios significados dichos a la vez', 'Knots: several meanings said at once'], ['En círculos, desde el centro hacia fuera', 'In circles, from the centre outwards']),
      p('Esto no es una lengua que se aprenda: es la lista de lo que algunos escribas creyeron oír. No se ponen de acuerdo ni en el orden, y el mismo sonido aparece anotado de tres maneras en tres libros.', 'This is not a language to learn: it is a list of what a few scribes believed they heard. They cannot even agree on the order, and the same sound is written three ways in three books.'),
      SUENA,
      lista(
        ['La vocal doble se alarga más de lo que aguanta una garganta.', 'A double vowel goes on for longer than a throat can manage.'],
        ['El apóstrofo no es una pausa: es el punto en que se deja de oír.', 'The apostrophe is not a pause: it is the point where you stop hearing it.'],
        ['Nadie ha anotado nunca una e ni una i.', 'Nobody has ever noted down an e or an i.'],
      ),
      REGLAS,
      lista(
        ['No hay palabras sueltas, sino núcleos atados en un nudo.', 'There are no separate words, only cores tied into a knot.'],
        ['En un nudo todo se dice a la vez; el orden lo pone quien escribe.', 'In a knot everything is said at once; the order is the writer\'s doing.'],
        ['Se conocen siete núcleos. Son los de la tabla.', 'Seven cores are known. They are the ones in the table.'],
        ['Lo que rodea al centro cambia el sentido, y nadie sabe explicar cómo.', 'What surrounds the centre changes the meaning, and nobody can explain how.'],
      ),
      { t: 'tabla', titulo: ['Los siete núcleos', 'The seven cores'], cab: [['Núcleo', 'Core'], ['Lo que se cree que significa', 'What it is thought to mean']], filas: [['_khaa_', ['mirada', 'gaze']], ['_naal_', ['fin', 'end']], ['_oth_', ['vacío', 'void']], ['_sruu_', ['frío', 'cold']], ['_thol_', ['umbral', 'threshold']], ['_vuun_', ['hambre', 'hunger']], ['_zhaar_', ['lo que se extiende', 'that which spreads']]] },
      NOMBRES,
      p('A lo que viene del vacío se le da un nudo de dos núcleos. No es su nombre: es la única forma que tenemos de señalarlo.', 'Whatever comes from the void is given a knot of two cores. It is not its name: it is the only way we have of pointing at it.'),
      { t: 'tabla', titulo: ['Nudos anotados', 'Recorded knots'], cab: [['Nudo', 'Knot'], ['Lectura', 'Reading']], filas: [['_Oth’zhaar_', ['el vacío que se extiende', 'the void that spreads']], ['_Naal’zhaar_', ['un final que avanza', 'an ending that advances']], ['_Thol’oth_', ['la puerta del vacío', 'the door of the void']], ['_Vuun’khaa_', ['la mirada hambrienta', 'the hungry gaze']]] },
      h('Frases útiles', 'Useful phrases'),
      p('Ninguna. Si alguna vez oyes un nudo de cerca, no intentes contestar. Corre.', 'None. If you ever hear a knot up close, do not try to answer. Run.'),
      verMas('othzhaar', 'Oth’zhaar'),
    ],
  },
];

export const DICCIONARIO: Articulo = {
  ruta: RUTA_DICCIONARIO,
  titulo: ['Diccionario', 'Dictionary'],
  resumen: ['Todas las palabras conocidas de las seis lenguas, con buscador y filtro por lengua.', 'Every known word of the six languages, with search and a filter by language.'],
  bloques: [p('Puedes buscar en tu idioma o en cualquiera de las lenguas, y no hace falta que pongas las tildes ni las rayas.', 'You can search in English or in any of the languages, and there is no need to type the accents or the lines.')],
};
