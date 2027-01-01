// La guía del juego: solo lo de los dos primeros anillos. Los números y las listas salen de guia.json, que genera un
// script del juego; aquí no se escribe ninguno a mano.
import G from '../datos/guia.json';
import armas from '../imagenes/armas-por-piezas.png';
import comercio from '../imagenes/comercio-ofertas.png';
import cuba from '../imagenes/cuba-de-vino.png';
import cultivos from '../imagenes/cultivos-isla.png';
import faro from '../imagenes/isla-del-faro.png';
import gremio from '../imagenes/gremio-curtidores.png';
import menas from '../imagenes/menas-nuevas.png';
import pesca from '../imagenes/pesca.png';
import plantas from '../imagenes/plantas-medicinales.png';
import yunqueEn from '../imagenes/barra-yunque-en.png';
import yunqueEs from '../imagenes/barra-yunque-es.png';
import fogata from '../imagenes/cocina-fogata.jpg';
import objetivo from '../imagenes/combate-objetivo.jpg';
import desollar from '../imagenes/desollar.jpg';
import tablon from '../imagenes/gremio-tablon.jpg';
import granja from '../imagenes/isla-granja.jpg';
import caballo from '../imagenes/montura-caballo.jpg';
import muerteEn from '../imagenes/muerte-en.png';
import muerteEs from '../imagenes/muerte-es.png';
import cobre from '../imagenes/picar-cobre.jpg';
import talar from '../imagenes/talar-roble.jpg';
import velero from '../imagenes/velero-puerto.jpg';
import vasijas from '../imagenes/vasijas-rompibles.png';
import { h, p, type Articulo, type Bloque, type Celda, type Foto, type Txt } from './tipos';

const lista = (...x: Celda[]): Bloque => ({ t: 'lista', x });
const pasos = (...x: Celda[]): Bloque => ({ t: 'pasos', x });
const tabla = (titulo: Txt, cab: Celda[], filas: Celda[][]): Bloque => ({ t: 'tabla', titulo, cab, filas });
const img = (src: Foto, es: string, en: string): Bloque => ({ t: 'img', src, alt: [es, en] });

/** Los pares [español, inglés] del JSON, y varios juntos en una sola celda. */
const dos = (x: string[]): Txt => [x[0], x[1]];
const juntos = (l: string[][]): Txt => [l.map((x) => x[0]).join(', '), l.map((x) => x[1]).join(', ')];
const piden = (l: (string | number)[][]): Txt => [l.map((x) => `${x[2]} × ${x[0]}`).join(', '), l.map((x) => `${x[2]} × ${x[1]}`).join(', ')];
const miles = (n: number): Txt => [n.toLocaleString('es', { useGrouping: 'always' }), n.toLocaleString('en')];
const lista2 = (l: string[][], i: 0 | 1) => l.map((x) => x[i]).join(', ');

const { isla: I, oficio: O, bebidas: B, pesca: P, comercio: C } = G;

const EMPEZAR: Articulo[] = [
  {
    ruta: ['primeros-pasos', 'first-steps'],
    titulo: ['Primeros pasos y controles', 'First steps and controls'],
    resumen: ['Cómo empieza tu viaje y qué hace cada botón.', 'How your journey begins and what every button does.'],
    bloques: [
      img(faro, 'El faro de la isla visto de frente y desde arriba: una torre de franjas rojas y blancas, con un personaje junto a la puerta.', 'The island\'s lighthouse seen from the front and from above: a tower with red and white stripes, with a character by the door.'),
      p('Tu viaje empieza en la **Isla del Faro**. Tamsin Brea, del Gremio de Aventureros, te acompaña de parada en parada: aprendes a moverte, a talar, a fabricar tus herramientas y a pelear. Aquí caer no cuesta nada, así que prueba todas las armas del estante antes de elegir la tuya.', 'Your journey begins on **Lighthouse Isle**. Tamsin Brea, of the Adventurers\' Guild, goes with you from stop to stop: you learn to move, to fell trees, to make your tools and to fight. Falling costs nothing here, so try every weapon on the rack before you choose yours.'),
      p('Cuando enciendas el faro llegará tu barco. Eliges ciudad y ya no hay vuelta atrás.', 'When you light the lighthouse, your ship will come. You choose a city, and there is no going back.'),
      h('Teclado y ratón', 'Keyboard and mouse'),
      tabla(['Controles de teclado y ratón', 'Keyboard and mouse controls'], [['Tecla', 'Key'], ['Qué hace', 'What it does']], [
        ['{W} {A} {S} {D}', ['Andar', 'Walk']], [['{Mayús}', '{Shift}'], ['Correr', 'Run']], [['{Espacio}', '{Space}'], ['Saltar', 'Jump']], ['{Ctrl}', ['Rodar; en el agua, bucear', 'Roll; in water, dive']], ['{Z}', ['Agacharte para que te vean menos', 'Crouch, so you are harder to spot']],
        [['{Clic derecho}', '{Right click}'], ['Atacar', 'Attack']], [['{Clic izquierdo}', '{Left click}'], ['Ir a un sitio, usar algo o atacar a quien pulses', 'Go somewhere, use something or attack whoever you click']], ['{Tab}', ['Fijar un objetivo', 'Lock on to a target']], ['{R}', ['Cubrirte y parar', 'Guard and parry']], ['{1} {2} {3} {4}', ['Habilidades del arma', 'Weapon skills']], ['{X}', ['Guardar o sacar el arma', 'Sheathe or draw your weapon']],
        ['{E}', ['Hablar, usar y recoger', 'Talk, use and pick up']], ['{I}', ['Inventario', 'Inventory']], ['{C}', ['Tu personaje', 'Your character']], ['{B}', ['Fabricar a mano', 'Craft by hand']], ['{J}', ['Diario y misiones', 'Journal and quests']], ['{G}', ['Gremio', 'Guild']], ['{M}', ['Mapa', 'Map']], ['{H}', ['Montura', 'Mount']], ['{Alt}', ['Ver los nombres', 'Show names']], ['{Esc}', ['Pausa', 'Pause']],
      ]),
      p('Casi todas las teclas se pueden cambiar en Opciones.', 'Almost every key can be changed in Options.'),
      h('Mando', 'Controller'),
      p('Puedes jugar con un mando de Xbox o de PlayStation. El juego cambia los dibujos de los botones solo, vibra si quieres y te deja recolocarlos.', 'You can play with an Xbox or PlayStation controller. The game switches the button icons by itself, rumbles if you like and lets you rearrange them.'),
      tabla(['Controles de mando', 'Controller controls'], [['Qué hace', 'What it does'], 'Xbox', 'PlayStation'], G.mando.map(([que, b]) => [dos(que), `{${b[0]}}`, `{${b[1]}}`])),
      h('Pantalla táctil', 'Touch screen'),
      p('El control táctil está **en desarrollo**. Por ahora puedes tocar a un enemigo para fijarlo, volver a tocarlo para soltarlo, pulsar los botones de las ventanas y deslizar las listas con el dedo. Para moverte todavía necesitas teclado o mando.', 'Touch control is **in development**. For now you can tap an enemy to lock on, tap again to let go, press the buttons in windows and scroll lists with your finger. To move around you still need a keyboard or a controller.'),
    ],
  },
  {
    ruta: ['combate', 'combat'],
    titulo: ['Combate', 'Combat'],
    resumen: ['Elige un objetivo, mide la distancia y no te quedes quieto.', 'Pick a target, mind the distance and never stand still.'],
    bloques: [
      h('Fija a tu objetivo', 'Lock on to your target'),
      p('Pulsa {Tab} y fijarás al enemigo que tengas más a mano. Verás un aro a sus pies y su barra de vida arriba. Mantén {Tab} para soltarlo. Con el mando se hace apretando el stick derecho, y en pantalla táctil, tocándolo.', 'Press {Tab} and you will lock on to the handiest enemy. A ring appears at its feet and its health bar at the top. Hold {Tab} to let go. On a controller, press the right stick; on a touch screen, tap it.'),
      p('Tus golpes van siempre a ese objetivo. Si está demasiado lejos o hay una pared en medio, el juego te avisa y no gastas nada.', 'Your blows always go to that target. If it is too far away or there is a wall between you, the game tells you and nothing is spent.'),
      img(objetivo, 'Un personaje ante dos goblins: el que está fijado tiene un aro blanco a los pies y su barra de vida en lo alto de la pantalla.', 'A character facing two goblins: the locked one has a white ring at its feet and its health bar at the top of the screen.'),
      h('Ataque automático', 'Auto attack'),
      p('Si lo activas en Opciones, tu personaje sigue golpeando al objetivo mientras lo tengas a tiro. Se detiene un momento cuando ruedas o te cubres, y del todo si sueltas al objetivo o guardas el arma. Las habilidades las lanzas siempre tú.', 'If you turn it on in Options, your character keeps striking the target while it is within reach. It pauses when you roll or guard, and stops if you drop the target or sheathe your weapon. Skills are always yours to use.'),
      h('Esquivar y parar', 'Dodging and parrying'),
      lista(
        ['**Rodar** ({Ctrl}) te saca de lo que se marca en el suelo. Si ves un aviso, muévete primero y piensa después.', '**Rolling** ({Ctrl}) gets you out of anything marked on the ground. If you see a warning, move first and think later.'],
        ['**Cubrirte** ({R}) reduce el golpe. Si levantas el escudo justo antes de que llegue, lo **paras**: no te hace nada y el enemigo se queda aturdido un momento.', '**Guarding** ({R}) softens the blow. Raise your shield just before it lands and you **parry**: it does nothing to you and the enemy is stunned for a moment.'],
        ['Los proyectiles enemigos no te persiguen: un paso a un lado basta.', 'Enemy projectiles do not chase you: a step to the side is enough.'],
      ),
      h('Contra varios', 'Against several'),
      p(`Muchas armas golpean en barrido. El objetivo recibe el golpe entero, y hasta ${G.combate.otros} enemigos más de los que estén al lado, el ${G.combate.barrido} %.`, `Many weapons strike in a sweep. The target takes the full hit, and up to ${G.combate.otros} more enemies beside it take ${G.combate.barrido}%.`),
      h('Mejorar con un arma', 'Getting better with a weapon'),
      p('Usar un arma te da experticia con ella, y la experticia abre habilidades nuevas para elegir. Llevas cuatro a la vez, de la {1} a la {4}, y una pasiva; se cambian fuera de combate. Cambiar de arma no borra lo aprendido, así que puedes llevar una para cada ocasión.', 'Using a weapon earns you expertise with it, and expertise unlocks new skills to choose from. You carry four at a time, on {1} to {4}, plus a passive; you can swap them outside combat. Switching weapons does not erase what you have learned, so you can carry one for every occasion.'),
      // Las tres ventanas en español solo salen en las páginas en español, hasta tener las inglesas.
      img([armas, null], 'La ventana del yunque con un estoque de hierro: el arma en 3D, las listas para elegir cabezal y mango, y lo que cambia con ellos.', 'The anvil window, in Spanish, with an iron estoc: the weapon in 3D, the lists to choose its head and grip, and what they change.'),
    ],
  },
  {
    ruta: ['morir-y-reaparecer', 'death-and-return'],
    titulo: ['Morir y reaparecer', 'Death and return'],
    resumen: ['Caer es un tropiezo, no el final.', 'Falling is a stumble, not the end.'],
    bloques: [
      p('Vas a caer alguna vez. Cuando pase verás un aviso y, a los pocos segundos, un botón para volver.', 'You will fall sooner or later. When you do, you will see a message and, a few seconds later, a button to come back.'),
      img([muerteEs, muerteEn], 'La pantalla de «Has muerto», con el aviso de dónde volverás y el botón Reaparecer.', 'The "You have died" screen, with a note on where you will return and the Respawn button.'),
      h('Dónde vuelves', 'Where you return'),
      lista(
        ['Normalmente, a la ciudad donde te dejó tu barco.', 'Usually, to the city where your ship left you.'],
        ['Si no elegiste ciudad al empezar, junto a la capital de tu reino.', 'If you did not choose a city at the start, near the capital of your kingdom.'],
        ['Si has elegido una base, a ella.', 'If you have chosen a base, there.'],
        ['Si caes dentro de una mazmorra o una cripta, a su entrada.', 'If you fall inside a dungeon or a crypt, to its entrance.'],
        ['Si caes ante un jefe, a la puerta de su sala, para volver a intentarlo.', 'If you fall to a boss, to the door of its room, ready to try again.'],
        ['En la Isla del Faro, a la parada en la que estabas.', 'On Lighthouse Isle, to the stop you were at.'],
      ),
      h('Qué pierdes', 'What you lose'),
      p('Tu equipo y lo que llevas en la mochila se quedan contigo. Vuelves con la vida llena, y si tenías mucha hambre, con algo menos. Lo único que puedes perder son monedas de las que llevas encima, y solo según quién te venza:', 'Your gear and everything in your bag stay with you. You come back with full health, and if you were very hungry, a little less so. The only thing you can lose is some of the coins you are carrying, and only depending on who beats you:'),
      lista(
        ['Un **bandido** o un **ratero** se queda con una parte. Búscalo y véncelo para recuperarla.', 'A **bandit** or a **pickpocket** keeps a share. Find them and beat them to get it back.'],
        ['Con cualquier otra caída no pierdes nada, y lo que guardas en un banco no lo toca nadie.', 'Any other fall costs you nothing, and nobody can touch what you keep in a bank.'],
      ),
      p('Si tu montura cae, no la pierdes: vuelve al cabo de un rato.', 'If your mount falls, you do not lose it: it comes back after a while.'),
    ],
  },
  {
    ruta: ['jugar-con-amigos', 'playing-with-friends'],
    titulo: ['Jugar con amigos', 'Playing with friends'],
    resumen: ['Un mundo, un código y hasta ocho aventureros.', 'One world, one code and up to eight adventurers.'],
    bloques: [
      p(`Uno abre su mundo y los demás entran. Caben hasta **${G.jugadores} jugadores**, contando al anfitrión.`, `One of you opens a world and the rest join in. Up to **${G.jugadores} players** fit, host included.`),
      h('Abrir tu mundo', 'Opening your world'),
      pasos(['En el menú, entra en **Multijugador** y elige abrir una partida.', 'From the menu, go to **Multiplayer** and choose to host a game.'], ['El juego te da un **código de sala**. Lo tienes también en el menú de pausa.', 'The game gives you a **room code**. You can also find it in the pause menu.'], ['Pásaselo a tus amigos.', 'Send it to your friends.']),
      h('Entrar en el de un amigo', 'Joining a friend'),
      pasos(['Entra en **Multijugador** y luego en **Unirse a un amigo**.', 'Go to **Multiplayer**, then **Join a friend**.'], ['Escribe el código y listo. También podéis jugar por red local o por Steam.', 'Type the code and that is it. You can also play over a local network or through Steam.'], ['Si se corta la conexión, vuelves con el mismo código.', 'If the connection drops, come back with the same code.']),
      h('Qué se comparte', 'What is shared'),
      lista(
        ['Tu **personaje viaja contigo**, con su nivel, su equipo y su dinero.', 'Your **character travels with you**, with its level, gear and money.'],
        ['El **mundo y la historia** son los del anfitrión. Las decisiones importantes se votan.', 'The **world and the story** are the host\'s. Important decisions are put to a vote.'],
        ['En tu isla, tú decides quién puede visitar, construir, romper o usar tus cosas.', 'On your island, you decide who may visit, build, break or use your things.'],
      ),
    ],
  },
];

const HACER: Articulo[] = [
  {
    ruta: ['recoleccion', 'gathering'],
    titulo: ['Recolección', 'Gathering'],
    resumen: ['Talar, picar, recoger plantas y aprovechar la caza.', 'Felling, mining, picking plants and making the most of the hunt.'],
    bloques: [
      p('Acércate a lo que quieras y pulsa {E}. No hace falta que lleves la herramienta en la mano: el juego usa la mejor que tengas en la mochila.', 'Walk up to what you want and press {E}. You do not need to hold the tool: the game uses the best one in your bag.'),
      h('Talar', 'Felling'),
      p('El **roble** cae con el hacha de cobre. Para el **abedul** necesitas la de bronce. Si tu hacha no basta, verás cuál te falta.', '**Oak** falls to a copper axe. For **birch** you need a bronze one. If your axe is not good enough, you will see which one you need.'),
      img(talar, 'Un personaje levanta el hacha ante un tronco de roble cubierto de musgo.', 'A character raising an axe before a moss-covered oak log.'),
      h('Picar', 'Mining'),
      p('En los primeros anillos buscarás **cobre**, **estaño** y carbón. El color de la roca te dice qué hay dentro. Con cobre y estaño, fundidos juntos, sale el **bronce**, y con él tu siguiente pico.', 'In the first rings you will be after **copper**, **tin** and coal. The colour in the rock tells you what is inside. Copper and tin smelted together make **bronze**, and with it, your next pickaxe.'),
      img(menas, 'Nueve clases de roca, tres de cada una: con musgo, con capas negras, con bultos verdes, con vetas blancas, con óxido, con hilos plateados, con pepitas de oro, con granos pálidos y con columnas azules.', 'Nine kinds of rock, three of each: mossy, with black layers, green lumps, white veins, rust, silver threads, gold nuggets, pale grains and blue columns.'),
      img(cobre, 'Un personaje levanta el pico ante una veta de cobre, una roca clara con bultos verdes.', 'A character raising a pickaxe before a copper vein, a pale rock with green lumps.'),
      h('Plantas', 'Plants'),
      p('Cada planta crece donde le gusta. Estas son las más corrientes y las tierras en las que se dan:', 'Every plant grows where it likes. These are the most common ones and the lands they grow in:'),
      tabla(['Plantas corrientes', 'Common plants'], [['Planta', 'Plant'], ['Dónde crece', 'Where it grows']], G.plantas.map(([n, d]) => [dos(n as string[]), juntos(d as string[][])])),
      img(plantas, 'Los iconos en pixel art de las 61 plantas medicinales.', 'The pixel art icons of the 61 medicinal plants.'),
      h('Desollar', 'Skinning'),
      p('Después de cazar, vuelve sobre la presa y pulsa {E}: sacarás carne, piel y a veces hueso. La carne se asa, la piel va al banco de curtidor y el hueso le gusta a más de una criatura. Las presas de nivel 21 o más dan además carne selecta, y desde el 41, suprema.', 'After a hunt, go back to your prey and press {E}: you will get meat, hide and sometimes bone. Meat gets roasted, hide goes to the tanner\'s bench, and more than one creature is fond of bones. Prey of level 21 and above also give choice meat, and from level 41, supreme meat.'),
      img(desollar, 'Un personaje junto a un ciervo recién cazado, tumbado en la hierba.', 'A character beside a freshly hunted deer lying on the grass.'),
      h('Y rompe cosas', 'And break things'),
      p('Las vasijas y los barriles de ruinas y criptas se rompen de un golpe, y a veces guardan algo.', 'The jars and barrels in ruins and crypts break with one hit, and sometimes there is something inside.'),
      img(vasijas, 'Doce recipientes que se rompen: vasijas de barro y de piedra, jarrones blancos y azules, dos barriles y dos cajas.', 'Twelve breakable containers: clay and stone pots, blue and white vases, two barrels and two crates.'),
    ],
  },
  {
    ruta: ['profesiones-y-crafteo', 'professions-and-crafting'],
    titulo: ['Profesiones y crafteo', 'Professions and crafting'],
    resumen: ['Dónde se hace cada cosa y cómo sacar la mejor calidad.', 'Where everything is made and how to get the best quality.'],
    bloques: [
      p(`Hay ${O.profesiones.length} profesiones y puedes aprenderlas todas. Cada una sube por su lado, con solo usarla: fabricar da experiencia y abre recetas nuevas.`, `There are ${O.profesiones.length} professions and you can learn them all. Each one goes up on its own just by using it: crafting gives experience and unlocks new recipes.`),
      h('Las estaciones', 'The stations'),
      p('Las encontrarás en los talleres de pueblos y ciudades, y puedes tener las tuyas en casa. Lo más sencillo se hace a mano, con {B}.', 'You will find them in the workshops of villages and cities, and you can have your own at home. The simplest things are made by hand, with {B}.'),
      tabla(['Estaciones y profesiones', 'Stations and professions'], [['Estación', 'Station'], ['Profesión', 'Profession']], O.estaciones.map(([e, q]) => [dos(e), dos(q)])),
      h('El juego de la barra', 'The bar game'),
      p('Al hacer armas, armaduras, comida y pociones aparece una barra con una marca que se mueve. Párala con {Espacio} o con un clic.', 'When you make weapons, armour, food and potions, a bar appears with a moving marker. Stop it with {Space} or a click.'),
      img([yunqueEs, yunqueEn], 'El minijuego del yunque: un martillo golpea una daga de cobre al rojo y, al lado, la barra con sus zonas roja, amarilla y verde.', 'The anvil minigame: a hammer strikes a red-hot copper dagger and, beside it, the bar with its red, yellow and green zones.'),
      lista(['**Verde**: perfecto.', '**Green**: perfect.'], ['**Amarilla**: bien.', '**Yellow**: good.'], ['**Negra**: pasable.', '**Black**: passable.'], ['**Roja**: ese paso no cuenta.', '**Red**: that step does not count.']),
      p(`Empiezas con ${O.pasos[0]} pasos por pieza y, con oficio, llegas a ${O.pasos[1]}. De cómo lo hagas depende la calidad: ${lista2(O.calidades, 0).toLowerCase()}. La última solo sale si no fallas ni una.`, `You start with ${O.pasos[0]} steps per piece and, with practice, reach ${O.pasos[1]}. How well you do decides the quality: ${lista2(O.calidades, 1).toLowerCase()}. The last one only comes if you never miss.`),
      h('Los rangos', 'The ranks'),
      p(`Cada diez niveles cambias de rango: ${lista2(O.rangos, 0).toLowerCase()}. El tope es el nivel ${O.nivel_max}.`, `Every ten levels you change rank: ${lista2(O.rangos, 1).toLowerCase()}. The cap is level ${O.nivel_max}.`),
      p('¿No quieres hacerlo tú? Los artesanos aceptan encargos: pagas, esperas y lo recoges.', 'Would you rather not do it yourself? Artisans take orders: you pay, wait and pick it up.'),
    ],
  },
  {
    ruta: ['cocina-y-bebidas', 'cooking-and-drinks'],
    titulo: ['Cocina y bebidas', 'Cooking and drinks'],
    resumen: ['Comer bien antes de salir y brindar bien al volver.', 'Eat well before you leave and toast well when you return.'],
    bloques: [
      p('Correr, pelear y picar piedra dan hambre. Si dejas que suba demasiado no podrás correr ni recuperarte, así que lleva siempre algo en la mochila. Para comer, abre el inventario con {I} y haz clic derecho en la comida.', 'Running, fighting and mining make you hungry. Let it climb too high and you will not be able to run or recover, so always keep something in your bag. To eat, open the inventory with {I} and right-click the food.'),
      img(fogata, 'Un personaje de noche junto a una fogata encendida, rodeada de piedras.', 'A character at night beside a lit campfire ringed with stones.'),
      h('Recetas para empezar', 'Recipes to start with'),
      tabla(['Recetas sencillas', 'Simple recipes'], [['Plato', 'Dish'], ['Dónde', 'Where'], ['Lleva', 'Needs']], G.comidas.map((c) => [dos(c.nombre), dos(c.estacion), piden(c.pide)])),
      p('La carne asada sale con casi cualquier carne. Cocinar usa el juego de la barra: cuanto mejor lo hagas, mejor te sentará.', 'Roast meat works with almost any meat. Cooking uses the bar game: the better you do, the more good it does you.'),
      h('Bebidas', 'Drinks'),
      img([cuba, null], 'El minijuego de la cuba, en español: un barril de vino sobre el fuego y, al lado, una barra de temperatura con la zona verde que hay que mantener.', 'The vat minigame, shown in Spanish: a barrel of wine over a fire and, next to it, a temperature bar with the green zone you have to stay in.'),
      pasos(
        [`Llena la **cuba de fermentación**. Mantén la temperatura en la zona verde, y deja que fermente: ${B.dias[0]} días de juego para ${B.tanda} botellas.`, `Fill the **fermenting vat**. Keep the temperature in the green zone, then let it ferment: ${B.dias[1]} game days for ${B.tanda} bottles.`],
        [`Si quieres algo más fuerte, pásalo por el **alambique**: ${B.por_destilado} botellas se convierten en una.`, `If you want something stronger, run it through the **alembic**: ${B.por_destilado} bottles become one.`],
        [`Guárdalo en un **barril** de roble o de abedul, con sitio para ${B.barril} botellas, y ten paciencia.`, `Store it in an oak or birch **barrel**, with room for ${B.barril} bottles, and be patient.`],
      ),
      tabla(['Bebidas', 'Drinks'], [['Bebida', 'Drink'], ['Lleva', 'Needs'], ['Destilada da', 'Distils into']], B.lista.map(([n, q, d]) => [dos(n as string[]), piden(q as (string | number)[][]), dos(d as string[])])),
      p('El tiempo en el barril sube lo que vale la botella. No todas aguantan hasta el final: la cerveza se queda en reposada y el vino en añejo; los destilados llegan a gran reserva.', 'Time in the barrel raises what the bottle is worth. Not all of them last to the end: beer stops at rested and wine at aged; spirits go all the way to grand reserve.'),
      tabla(['Edades', 'Ages'], [['Edad', 'Age'], ['Vale', 'Worth'], ['Días de barril', 'Days in the barrel']], B.edades.map(([n, d, f]) => [dos(n), [`× ${f[0]}`, `× ${f[1]}`], dos(d)])),
    ],
  },
  {
    ruta: ['pesca', 'fishing'],
    titulo: ['Pesca', 'Fishing'],
    resumen: ['Una caña, un poco de cebo y mucha calma, hasta que pica.', 'A rod, a bit of bait and plenty of calm, until something bites.'],
    bloques: [
      img(pesca, 'Un personaje pesca desde la orilla: el sedal llega hasta un corcho rojo y, encima de él, una barra muestra al pez dentro de la red.', 'A character fishing from the shore: the line runs out to a red float and, above the character, a bar shows the fish inside the net.'),
      pasos(
        [`Con la caña en la mano, mantén el botón de atacar para tomar fuerza. El lance llega de ${P.lance[0]} a ${P.lance[1]} bloques.`, `With the rod in hand, hold the attack button to build up strength. A cast reaches ${P.lance[0]} to ${P.lance[1]} blocks.`],
        [`Espera. Suele tardar entre ${P.espera[0]} y ${P.espera[1]} segundos, y el corcho avisa con algún toque.`, `Wait. It usually takes between ${P.espera[0]} and ${P.espera[1]} seconds, and the float gives you a nudge or two first.`],
        [`Cuando salga el «!», pulsa. Tienes ${P.ventana[0]} segundos.`, `When the "!" appears, press. You have ${P.ventana[1]} seconds.`],
        ['Empieza el tira y afloja: mantén pulsado para llevar la red a un lado y suelta para que vuelva. Que el pez no se salga.', 'Now comes the tug of war: hold to move the net one way and let go for it to drift back. Keep the fish inside.'],
      ),
      p('Si el pez no sale de la red ni una vez, la captura es **limpia**: un ejemplar grande, que vale el doble.', 'If the fish never leaves the net, it is a **clean catch**: a big one, worth double.'),
      h('Cañas y cebo', 'Rods and bait'),
      p(`En los dos primeros anillos bastan las cañas de ${P.canas[0][0]} y de ${P.canas[1][0]}. El cebo acorta la espera un ${P.cebo} %, si es el de esa agua:`, `In the first two rings, ${P.canas[0][1]} and ${P.canas[1][1]} rods will do. Bait shortens the wait by ${P.cebo}%, as long as it suits the water:`),
      tabla(['Cebos', 'Bait'], [['Cebo', 'Bait'], ['Sirve en', 'Works in']], P.cebos.map(([n, a]) => [dos(n as string[]), juntos(a as string[][])])),
      h('Qué puede picar', 'What may bite'),
      tabla(['Peces de los anillos 1 y 2', 'Fish of rings 1 and 2'], [['Pez', 'Fish'], ['Agua', 'Water']], P.peces.map(([n, a]) => [dos(n as string[]), juntos(a as string[][])])),
      p('Si ves un remolino de peces cerca de la orilla, es un **banco**: ahí pican antes y nunca sacas basura.', 'If you see fish swirling near the shore, that is a **shoal**: they bite sooner there and you never pull up rubbish.'),
    ],
  },
];

const TUYO: Articulo[] = [
  {
    ruta: ['tu-isla', 'your-island'],
    titulo: ['Tu isla', 'Your island'],
    resumen: ['Tierra propia para construir, plantar y criar animales.', 'Land of your own to build on, plant and raise animals.'],
    bloques: [
      p(`Habla con el **barquero**, en las plazas de las ciudades y de las aldeas grandes. La primera isla cuesta **${I.precio[0]}**, y cada una que añadas, el triple que la anterior. Puedes tener hasta ${I.max}. El mismo barquero te lleva y te trae.`, `Talk to the **ferryman**, in the squares of cities and large villages. Your first island costs **${I.precio[1]}**, and each one after that, three times the last. You can own up to ${I.max}. The same ferryman takes you there and back.`),
      img(cultivos, 'Un personaje en su isla, entre un bancal de trigo maduro y otro de algodón.', 'A character on their island, between a bed of ripe wheat and another of cotton.'),
      h('Niveles', 'Levels'),
      p('Subir la isla de nivel agranda la zona donde puedes construir.', 'Raising the island\'s level widens the area you can build on.'),
      tabla(['Niveles de la isla', 'Island levels'], [['Nivel', 'Level'], ['Radio de obra (bloques)', 'Building radius (blocks)'], ['Precio', 'Price']], I.tabla.map(([n, r, c]) => [String(n), String(r), dos(c as string[])])),
      h('La casa', 'The house'),
      tabla(['Casas', 'Houses'], [['Casa', 'House'], ['Precio', 'Price']], I.casas.map(([n, c]) => [dos(n), dos(c)])),
      h('Cultivos', 'Crops'),
      pasos(['Labra la tierra fértil con la azada.', 'Till the fertile soil with your hoe.'], ['Pulsa {E} y elige semilla. Las venden los comerciantes, y cada pueblo tiene las suyas.', 'Press {E} and choose a seed. Merchants sell them, and every village has its own.'], ['Vuelve cuando madure. Un día de juego dura media hora.', 'Come back when it is ripe. A game day lasts half an hour.']),
      p(`Tu isla tiene un tipo de tierra, y a cada cultivo le va mejor en unas que en otras. Donde solo lo tolera, tarda más (su ritmo baja un ${I.tolera[0]} %) y la cosecha se queda en un ${100 - I.tolera[1]} %.`, `Your island has a kind of land, and each crop does better in some than in others. Where it merely puts up with the land, it takes longer (${I.tolera[0]}% slower growth) and the harvest is only ${100 - I.tolera[1]}%.`),
      tabla(['Cultivos', 'Crops'], [['Cultivo', 'Crop'], ['Días', 'Days'], ['Tierras que le gustan', 'Lands it likes']], G.cultivos.map(([n, d, b]) => [dos(n as string[]), dos(d as string[]), juntos(b as string[][])])),
      h('Animales', 'Animals'),
      img(granja, 'Una granja en la isla: un huerto de trigo, zanahorias y calabazas, con vacas, cerdos y gallinas al lado.', 'A farm on the island: a plot of wheat, carrots and pumpkins, with cows, pigs and chickens beside it.'),
      p(`Compra crías a los comerciantes y pon un **comedero** y un **bebedero**. Bien comidos, dan su producto cada día y tienen crías. Caben ${I.animales} por isla.`, `Buy young animals from merchants and set out a **feeder** and a **water trough**. Well fed, they give their produce every day and have young. Each island holds ${I.animales}.`),
      tabla(['Animales de granja', 'Farm animals'], [['Animal', 'Animal'], ['Come', 'Eats'], ['Da', 'Gives']], I.especies.map(([n, c, q]) => [dos(n as string[]), juntos(c as string[][]), dos(q as string[])])),
      p(`También puedes poner una colmena, un molino que muele hasta ${I.molino_dia} de trigo al día, un establo y un corral de mascotas.`, `You can also set up a beehive, a mill that grinds up to ${I.molino_dia} wheat a day, a stable and a pet pen.`),
      h('La cuota', 'The upkeep'),
      p(`Cada ${I.cuota_dias} días se cobra un mantenimiento. Si no te llega, la isla se para: nada crece, pero nada se pierde. Paga al barquero y todo sigue.`, `Upkeep is charged every ${I.cuota_dias} days. If you cannot cover it, the island stops: nothing grows, but nothing is lost. Pay the ferryman and everything carries on.`),
    ],
  },
  {
    ruta: ['construccion-y-muebles', 'building-and-furniture'],
    titulo: ['Construcción y muebles', 'Building and furniture'],
    resumen: ['Pon la primera pared y decide dónde va la cama.', 'Put up the first wall and decide where the bed goes.'],
    bloques: [
      h('Dónde se puede', 'Where you can'),
      p('En tu isla puedes poner y quitar bloques dentro de la zona de obra. En el resto del mundo el terreno no se toca. Si prefieres vivir en un pueblo, busca una casa con un cartel de venta: se compra y se amuebla.', 'On your island you can place and remove blocks inside the building area. Everywhere else, the land stays as it is. If you would rather live in a village, look for a house with a sale sign: buy it and furnish it.'),
      h('Bloques', 'Blocks'),
      pasos(['Abre el inventario y haz clic derecho en un bloque.', 'Open the inventory and right-click a block.'], ['Verás una silueta donde va a quedar. Clic izquierdo para ponerlo, y sigue mientras te queden.', 'You will see an outline where it will go. Left-click to place it, and carry on while you have some left.'], ['Clic derecho o {Esc} para terminar.', 'Right-click or {Esc} to finish.']),
      p('Para quitar un bloque, mantén el clic izquierdo sobre él. Con el pico o el hacha vas mucho más deprisa.', 'To remove a block, hold the left button on it. A pickaxe or an axe makes it much quicker.'),
      h('Muebles', 'Furniture'),
      lista(['Clic derecho en el mueble, dentro del inventario, para colocarlo. Verde, cabe; rojo, no.', 'Right-click the piece in your inventory to place it. Green, it fits; red, it does not.'], ['{R} lo gira y el clic izquierdo lo deja puesto.', '{R} turns it and a left click sets it down.'], ['{F} lo recoge si cambias de idea.', '{F} picks it up again if you change your mind.']),
      p('Los cofres guardan tus cosas y las estaciones funcionan igual que las del pueblo, así que una casa bien puesta es también un taller.', 'Chests keep your things and stations work just like those in the village, so a well-arranged house is a workshop too.'),
      h('Con qué se hacen', 'What they are made with'),
      lista(['**Banco de carpintero**: muebles y piezas de madera.', '**Carpenter\'s bench**: furniture and wooden parts.'], ['**Cortador de piedra**: bloques, escalones y columnas.', '**Stonecutter**: blocks, steps and columns.'], ['**Horno de alfarero**: ladrillos y tejas.', '**Potter\'s kiln**: bricks and tiles.']),
    ],
  },
  {
    ruta: ['monturas-y-barcos', 'mounts-and-ships'],
    titulo: ['Monturas y barcos', 'Mounts and ships'],
    resumen: ['Cuatro patas para los caminos y una vela para lo demás.', 'Four legs for the roads and a sail for the rest.'],
    bloques: [
      h('Domar', 'Taming'),
      p(`Acércate a la criatura con la comida que le gusta y pulsa {E}. No puede tener más de ${G.doma_niveles} niveles por encima de ti. Las que muerden hay que cansarlas antes: bájales la vida a menos de la mitad.`, `Approach the creature with the food it likes and press {E}. It cannot be more than ${G.doma_niveles} levels above you. The ones that bite must be tired out first: bring their health below half.`),
      tabla(['Monturas de los anillos 1 y 2', 'Mounts of rings 1 and 2'], [['Montura', 'Mount'], ['Clase', 'Class'], ['Le gusta', 'Likes'], ['Vive en', 'Lives in']], G.monturas.map(([n, c, q, d, f]) => {
        const nombre = dos(n as string[]);
        return [f ? ([`${nombre[0]} (hay que cansarla)`, `${nombre[1]} (must be tired out)`] as const) : nombre, dos(c as string[]), juntos(q as string[][]), juntos(d as string[][])];
      })),
      p('Tu primer caballo lo conoces en la Isla del Faro. Le gustan las manzanas.', 'You will meet your first horse on Lighthouse Isle. It likes apples.'),
      h('Montar', 'Riding'),
      img(caballo, 'Un personaje cabalga por la hierba en un caballo rojizo de crines claras.', 'A character riding across the grass on a reddish horse with a pale mane.'),
      lista(['{E} para subir y bajar, {Mayús} para galopar.', '{E} to mount and dismount, {Shift} to gallop.'], ['{H} abre su silla y su carga. Cuanto más peso lleva, más despacio va.', '{H} opens its saddle and its load. The more weight it carries, the slower it goes.'], ['Las livianas corren, las pesadas aguantan y las de carga llevan de todo, y pueden tirar de una carreta.', 'Light ones run, heavy ones endure and pack ones carry everything, and can pull a cart.'], ['El carretero la cura y la cuida.', 'The carter heals it and looks after it.']),
      h('Barcos', 'Ships'),
      img(velero, 'Un barco de dos mástiles amarrado al final de un muelle de madera, con un personaje sobre las tablas.', 'A two-masted ship moored at the end of a wooden dock, with a character standing on the planks.'),
      p('Los venden en los puertos. En un pueblo costero encontrarás los pequeños; los grandes están en las ciudades con buen muelle. Un barco no frena en seco: suelta el timón con tiempo antes de llegar a la orilla.', 'They are sold in harbours. A coastal village has the small ones; the big ones are in cities with a proper dock. A ship does not stop dead: ease off in good time before you reach the shore.'),
      tabla(['Barcos', 'Ships'], [['Barco', 'Ship'], ['Plazas', 'Seats']], G.barcos.map(([n, a]) => [dos(n as string[]), String(a)])),
    ],
  },
];

const GENTE: Articulo[] = [
  {
    ruta: ['comercio-y-monedas', 'trade-and-money'],
    titulo: ['Comercio y monedas', 'Trade and money'],
    resumen: ['A quién venderle cada cosa, y cuándo regatear.', 'Who to sell each thing to, and when to haggle.'],
    bloques: [
      p(`Hay tres monedas: ${C.plata} de cobre hacen una de plata, y ${C.oro} de plata, una de oro.`, `There are three coins: ${C.plata} copper make one silver, and ${C.oro} silver make one gold.`),
      img([comercio, null], 'La ventana de comercio de un herrero: arriba, lo que vende; abajo, la bandeja con cuatro objetos marcados con puntos de color y lo que ofrece por ellos.', 'A blacksmith\'s trading window: his wares at the top and, below, the tray with four items marked with coloured dots and his offer for them.'),
      h('Véndele a quien lo necesite', 'Sell to whoever needs it'),
      p('Cada oficio paga bien lo suyo y muy mal lo que no le sirve. Esto es lo que ofrecen, sobre el valor del objeto:', 'Every trade pays well for its own goods and very badly for what it cannot use. This is what they offer, out of the item\'s value:'),
      tabla(['Cuánto pagan', 'What they pay'], [['Quién', 'Who'], ['Paga', 'Pays']], [
        [['Quien trabaja con ello', 'Someone who works with it'], `${C.oficio} %`], [['Quien lo usa para trabajar', 'Someone who uses it in their work'], `${C.usa} %`], [['El comerciante general', 'The general merchant'], `${C.general} %`], [['Quien no lo quiere para nada', 'Someone with no use for it'], `${C.nada} %`],
      ]),
      lista(
        ['Si vendes mucho de lo mismo, el precio baja. Reparte.', 'Sell a lot of the same thing and the price drops. Spread it around.'],
        ['El vendedor también tiene su bolsa: cuando se queda sin dinero, no compra más.', 'The merchant has a purse too: when it is empty, they stop buying.'],
        ['Puedes regatear, pero no abuses: también se cansan.', 'You can haggle, but do not push it: they get tired too.'],
        ['Los precios cambian de una región a otra. Lo que sobra en la costa puede faltar en la montaña.', 'Prices change from region to region. What the coast has too much of, the mountains may lack.'],
      ),
      h('Llevar y guardar el dinero', 'Carrying and keeping money'),
      p('Las monedas pesan y tienen un límite. Si no puedes cargar con lo que te pagan, el vendedor no te compra.', 'Coins have weight, and there is a limit to how many you can carry. If you cannot carry the payment, the merchant will not buy.'),
      p('En las ciudades hay un **banco**. Guardar dinero es gratis; al sacarlo pagas una comisión: pequeña en el banco donde lo dejaste, algo mayor en otro del mismo reino y bastante más en otro reino. También guarda objetos, pero esos solo se recogen donde los dejaste.', 'Cities have a **bank**. Putting money in is free; taking it out costs a fee: small at the bank where you left it, a little higher at another in the same realm, and much higher in a different realm. Banks store items too, but you can only collect those where you left them.'),
      p('Ten cuidado con los **rateros** de las ciudades y los caminos: te quitan unas monedas y echan a correr. Si los alcanzas y los vences, las recuperas.', 'Watch out for **pickpockets** in cities and on the roads: they grab some of your coins and run. Catch them and beat them, and you get the coins back.'),
    ],
  },
  {
    ruta: ['gremio-de-aventureros', 'adventurers-guild'],
    titulo: ['El Gremio de Aventureros', 'The Adventurers\' Guild'],
    resumen: ['Trabajo para todo el mundo y una letra que dice hasta dónde has llegado.', 'Work for everyone, and a letter that says how far you have come.'],
    bloques: [
      p('Sales de la Isla del Faro con tu licencia y el rango **F**. En las aldeas y las ciudades hay una casa del gremio con su tablón y su recepcionista: elige una misión, hazla y vuelve a cobrar. Con {G} ves las tuyas en cualquier momento.', 'You leave Lighthouse Isle with your licence and rank **F**. Villages and cities have a guild house with its board and its receptionist: choose a quest, do it and come back to be paid. Press {G} to see yours at any time.'),
      img(tablon, 'Un personaje junto al tablón del gremio, lleno de papeles clavados, en una sala con suelo de madera.', 'A character beside the guild board, covered in pinned notes, in a hall with a wooden floor.'),
      h('Los primeros rangos', 'The first ranks'),
      tabla(['Primeros rangos', 'First ranks'], [['Rango', 'Rank'], ['Experiencia de gremio', 'Guild experience']], G.gremio.rangos.map(([l, x]) => [`**${l}**`, miles(x as number)])),
      p(`Puedes llevar ${G.gremio.activas} misiones del gremio a la vez. Se te permite coger alguna de una letra por encima de la tuya: es más dura, pero enseña más.`, `You can carry ${G.gremio.activas} guild quests at once. You are allowed to take one a letter above your own: it is harder, but it teaches you more.`),
      h('Qué te van a pedir', 'What you will be asked for'),
      lista(['**Cazar** lo que molesta a los vecinos.', '**Hunting** whatever is bothering the locals.'], ['**Recolectar** plantas, madera o mineral.', '**Gathering** plants, wood or ore.'], ['**Fabricar** algo que hace falta en el pueblo.', '**Making** something the village needs.'], ['**Limpiar un campamento** cerca del camino.', '**Clearing a camp** near the road.'], ['**Llevar un paquete** a otra parte, entero si puede ser.', '**Carrying a parcel** somewhere else, in one piece if possible.']),
      h('Cómo encontrar lo que buscas', 'How to find what you are after'),
      p('Si hay que ir a por alguien, la misión te da una pista: en qué zona está y hacia dónde queda. En el mapa ({M}) verás un círculo grande. Al entrar en él se encoge, y cuando estás muy cerca desaparece: ahí te toca buscar. En los carteles de «Se busca», el círculo no se encoge.', 'If you have to go after someone, the quest gives you a clue: which area they are in and which way it lies. On the map ({M}) you will see a large circle. It shrinks once you step inside, and when you are very close it disappears: from there, you do the searching. With Wanted posters, the circle does not shrink.'),
      p('En el Diario ({J}) puedes fijar hasta tres misiones. Cada una lleva un color distinto, y con él la reconoces en los dos mapas y en la flecha. Con «Ver en el mapa» miras cualquiera, aunque no la tengas fijada.', 'In the Journal ({J}) you can pin up to three quests. Each has its own colour on the map, the minimap and the arrow. "Show on map" lets you check any of them, pinned or not.'),
      h('Los otros gremios', 'The other guilds'),
      p('Además del de Aventureros, cada oficio tiene el suyo, con su sede, su gente y sus propios encargos.', 'Besides the Adventurers\' Guild, every craft has one of its own, with its hall, its people and its own jobs.'),
      img(gremio, 'El patio del gremio de curtidores: pilas de tinte rojas, amarillas y marrones, pieles tensadas y varios Rúhai trabajando.', 'The yard of the tanners\' guild: red, yellow and brown dye vats, stretched hides and several Rúhai at work.'),
    ],
  },
  {
    ruta: ['reputacion', 'reputation'],
    titulo: ['Reputación', 'Reputation'],
    resumen: ['La gente recuerda lo que haces, lo bueno y lo otro.', 'People remember what you do, the good and the other.'],
    bloques: [
      p('Cada reino lleva la cuenta de cómo te portas. Sube cuando ayudas: misiones, encargos, enemigos vencidos cerca de sus aldeas. Baja si pegas a un vecino, robas o algo peor.', 'Every realm keeps track of how you behave. It rises when you help: quests, jobs, enemies beaten near its villages. It falls if you hit a neighbour, steal or do something worse.'),
      tabla(['Niveles de reputación', 'Reputation levels'], [['Nivel', 'Level'], ['Desde', 'From']], [...G.reputacion].reverse().map(([n, v]) => [dos(n as string[]), miles(v as number)])),
      h('Para qué sirve', 'What it is for'),
      lista(['Las tiendas del reino te hacen descuento, mayor en cada nivel.', 'The realm\'s shops give you a discount, bigger at every level.'], ['Te confían misiones más importantes.', 'You are trusted with more important quests.'], ['Puedes unirte a un solo reino a la vez, así que piénsalo.', 'You can belong to only one realm at a time, so think it over.']),
      h('Por debajo de cero', 'Below zero'),
      p('Si pierdes su confianza, primero te miran mal, luego te cierran la puerta y al final te echan los guardias encima. Un delito solo cuenta si alguien lo ve, pero en los pueblos casi siempre hay alguien en una ventana.', 'Lose their trust and first they frown, then they shut the door, and in the end they set the guards on you. A crime only counts if somebody sees it, but in villages there is nearly always someone at a window.'),
    ],
  },
];

export const GUIA = [
  { titulo: ['Para empezar', 'Getting started'] as Txt, articulos: EMPEZAR },
  { titulo: ['Oficios', 'Trades'] as Txt, articulos: HACER },
  { titulo: ['Lo tuyo', 'What is yours'] as Txt, articulos: TUYO },
  { titulo: ['La gente', 'The people'] as Txt, articulos: GENTE },
];
