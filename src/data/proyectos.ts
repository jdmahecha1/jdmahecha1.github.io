/** Proyectos que se muestran en el portafolio y en sus páginas de detalle. */

export interface Media {
  /** Ruta sin extensión de un video (mp4 + webm + jpg de portada) o ruta completa de una imagen. */
  src: string;
  tipo: 'video' | 'imagen';
  alt: string;
}

export interface Punto {
  titulo: string;
  texto: string;
}

export interface Proyecto {
  slug: string;
  nombre: string;
  /** Qué clase de proyecto es, en dos o tres palabras. */
  tipo: string;
  año: string;
  rol: string;
  /** Una línea para el índice. */
  resumen: string;
  /** El párrafo que abre la página del proyecto. */
  intro: string;
  /** Decisiones técnicas: lo que vale la pena contar en una entrevista. */
  puntos: Punto[];
  /** Cómo se comprobó que funciona. */
  pruebas: string;
  tecnologias: string[];
  demo?: string;
  /** Texto del enlace a la demo; por defecto «Abrir». */
  demoTexto?: string;
  /** Sin código, la página dice «Código privado» (juegos comerciales). */
  codigo?: string;
  media: Media;
}

export const destacados: Proyecto[] = [
  {
    slug: 'la-80-capitulo-1',
    nombre: 'La 80: capítulo 1',
    tipo: 'Juego de terror para PC',
    año: '2026',
    rol: 'Historia, código, arte y sonido',
    resumen: 'La 80 rehecha en Godot como juego por capítulos. El primero ya se descarga en itch.io.',
    intro:
      'Daniela cubre el turno de noche de su papá en una bomba de gasolina de carretera. Él le dejó un cuaderno con reglas: cerrar la reja a la una, no venderle al carro blanco sin placas, no contestar el teléfono a las 3:10. Es la versión completa de La 80, pensada en cuatro capítulos. El primero dura de 12 a 15 minutos, tiene cuatro finales y está publicado para medir si vale la pena seguir.',
    puntos: [
      {
        titulo: 'De Three.js a Godot',
        texto:
          'La versión web sirvió para probar la idea. Para un juego por capítulos pasé a Godot 4: escenas y scripts en texto que se versionan bien, física con Jolt y un solo ejecutable para Windows. La meta es 60 FPS en un portátil con 8 GB de RAM.',
      },
      {
        titulo: 'El look de PlayStation 1, hecho a mano',
        texto:
          'El juego se dibuja a un tercio de la resolución y se escala sin suavizado. Encima va un shader propio con tramado de 24 niveles, grano y viñeta, y los materiales hacen temblar los vértices como en las consolas de los noventa.',
      },
      {
        titulo: 'La noche vive en datos',
        texto:
          'Visitas, diálogos, decisiones y finales están en un motor de historia separado de la escena. El escenario solo escucha y actúa, así que agregar una visita o un susto no obliga a tocar el código del mundo.',
      },
      {
        titulo: 'Sonido grabado y sintetizado',
        texto:
          'Los carros, los perros, la reja y la lluvia son grabaciones de dominio público que recorté con un script propio. Lo que no existe grabado, como las voces, el tono del teléfono y el bolero del radio, se sintetiza en el juego.',
      },
    ],
    pruebas:
      '134 pruebas automáticas con GUT. Una de ellas juega la noche como lo haría una persona: camina con el teclado, apunta con la mira, se distrae y se equivoca, para encontrar lo que una prueba perfecta no ve.',
    tecnologias: ['Godot 4', 'GDScript', 'Shaders', 'Jolt', 'GUT', 'Python'],
    demo: 'https://toriikarii.itch.io/la-80',
    demoTexto: 'Descargar en itch.io',
    media: {
      src: '/media/la-80-godot',
      tipo: 'video',
      alt: 'Llegando de noche a la bomba, donde espera el carro blanco; una niña pide que le abran la reja; en el apagón, una silueta se asoma por la ventana',
    },
  },
  {
    slug: 'wikimuseo',
    nombre: 'Wikimuseo',
    tipo: 'Museo 3D en el navegador',
    año: '2026',
    rol: 'Diseño, código y pruebas',
    resumen: 'Un museo 3D sin final hecho con Wikipedia: cada artículo es una sala y cada enlace es una puerta.',
    intro:
      'Se camina en primera persona por un museo que se arma solo con Wikipedia. Cada artículo es una sala: sus imágenes cuelgan en las paredes con su pie de foto, el resumen va en un atril y cada sección tiene su placa. Los enlaces son puertas que llevan a la sala de otro artículo, así que el recorrido no se acaba. Funciona en siete idiomas y se recorre en computador.',
    puntos: [
      {
        titulo: 'Un museo infinito con dos salas en memoria',
        texto:
          'Solo existen la sala actual y la vecina hacia la que se camina. Al cruzar una puerta, la sala nueva pasa al origen y la anterior se libera. Una prueba va y vuelve entre salas y comprueba que la cantidad de geometrías y texturas no crece.',
      },
      {
        titulo: 'La sala se diseña con lo que trae el artículo',
        texto:
          'El largo de la sala depende de cuántas imágenes, secciones y enlaces tiene el artículo. La primera imagen va al centro del muro del fondo, los cuadros se reparten en las paredes y las puertas siguen el orden en que aparecen los enlaces en el texto.',
      },
      {
        titulo: 'Respeto por la API y por las licencias',
        texto:
          'Cada sala cuesta cuatro peticiones a la API pública de Wikipedia, con cola, caché y pausa cuando el servidor pide esperar. Cada cuadro muestra el autor y la licencia de Commons, y los archivos de uso no libre no se exhiben.',
      },
      {
        titulo: 'Pensado para un portátil de 8 GB',
        texto:
          'Muros, pisos y molduras se fusionan en pocas mallas, las texturas del edificio se comparten entre salas y las imágenes se decodifican fuera del hilo principal. Armar una sala se reparte en varios cuadros para que el movimiento no se trabe.',
      },
    ],
    pruebas:
      '40 pruebas con Vitest sobre respuestas reales de Wikipedia grabadas, la disposición de las salas, las colisiones y el recorrido. Playwright camina de puerta en puerta en un navegador real sin salir a la red, y la publicación en GitHub Pages solo corre si todo pasa.',
    tecnologias: ['Three.js', 'TypeScript', 'API de Wikipedia', 'Vitest', 'Playwright', 'GitHub Actions'],
    demo: 'https://jdmahecha1.github.io/wikimuseo/',
    demoTexto: 'Recorrer el museo',
    codigo: 'https://github.com/jdmahecha1/wikimuseo',
    media: {
      src: '/media/wikimuseo',
      tipo: 'video',
      alt: 'Recorrido por la sala del artículo Faro, con fotos de faros en las paredes, hasta cruzar una puerta hacia la sala de otro faro',
    },
  },
  {
    slug: 'umbral',
    nombre: 'Umbral',
    tipo: 'Juego de acción',
    año: '2026',
    rol: 'Diseño, código, arte y pruebas, con un colaborador',
    resumen: 'Acción por oleadas en pixel art: aguantar la noche en un bosque maldito con un farol que se apaga.',
    intro:
      'Un cazador con un farol aguanta diez minutos de noche en un bosque maldito. La luz es el recurso central: se gasta, y sin aceite el bosque se te viene encima a oscuras. Tiene cinco personajes, cinco armas con ocho niveles, un mercader, dos jefes y mejoras permanentes entre partidas. Se juega en computador y en celular.',
    puntos: [
      {
        titulo: 'La lógica no depende del motor',
        texto:
          'Todo lo que decide la partida (daño, oleadas, mejoras, topes) vive en un módulo de TypeScript que no importa Phaser. Se prueba con Vitest en milisegundos, y la escena solo dibuja lo que la lógica decide.',
      },
      {
        titulo: 'Ninguna combinación rompe el juego',
        texto:
          'Daño, velocidad, recargas y armadura tienen topes. Una prueba recorre todas las combinaciones de personaje, mejoras, reliquias y Altar, y comprueba que ninguna se sale de los límites.',
      },
      {
        titulo: 'Un bot que juega para ajustar la dificultad',
        texto:
          'Con un parámetro en la URL, un bot juega la noche a seis veces la velocidad normal. Un script simula varias noches y resume hasta dónde llega en cada minuto, así que la dificultad se ajusta con datos y no a ojo.',
      },
      {
        titulo: 'Arte hecho en código',
        texto: 'Los sprites son mapas de píxeles escritos en el código y las texturas se generan al arrancar. El juego no descarga ninguna imagen.',
      },
    ],
    pruebas:
      'Vitest para la lógica y Playwright en escritorio y celular. Lo desarrollo con otro programador: cada cambio entra por pull request revisado, y la publicación en GitHub Pages solo corre si pasan todas las pruebas.',
    tecnologias: ['Phaser 4', 'TypeScript', 'Vitest', 'Playwright', 'GitHub Actions'],
    demo: 'https://jdmahecha1.github.io/umbral/',
    codigo: 'https://github.com/jdmahecha1/umbral',
    media: { src: '/media/umbral', tipo: 'video', alt: 'Partida de Umbral: el cazador ataca con la hoz a una horda en un bosque oscuro' },
  },
  {
    slug: 'la-80',
    nombre: 'La 80',
    tipo: 'Juego de terror 3D',
    año: '2026',
    rol: 'Historia, código, arte y sonido',
    resumen: 'La primera versión, para el navegador: terror en primera persona en una bomba de gasolina, con un filtro propio de consola vieja.',
    intro:
      'Tu primera noche cubriendo el turno de tu papá en una bomba de gasolina del kilómetro 80 de una carretera de montaña. Él te dejó un cuaderno con cuatro reglas, y por esa vía anda desde hace años un carro blanco sin placas. Lo que decidas con cada persona que llega cambia cómo termina la noche. Hay cuatro finales.',
    puntos: [
      {
        titulo: 'Un filtro de consola vieja en GLSL',
        texto:
          'Baja resolución, pocos colores con tramado, grano, viñeta y el temblor de vértices de las consolas de los noventa, escritos como un shader propio de posproceso sobre Three.js.',
      },
      {
        titulo: 'Todo se genera en código',
        texto:
          'La bomba, los carros y las personas se arman con geometría, las texturas se pintan en canvas, y el viento, las voces, el teléfono y el latido se sintetizan con Web Audio.',
      },
      {
        titulo: 'La historia avanza con lo que haces',
        texto:
          'Atender en el surtidor, bajar la reja o prender la planta en el apagón son tareas del mundo, no botones de un menú. Un grafo de nodos, separado de la escena, decide qué pasa después.',
      },
      {
        titulo: 'Sustos con causa y efecto',
        texto: 'Cada susto responde a algo que hiciste, en el momento en que lo hiciste. Si abres la reja a quien no debías, lo sabes de inmediato.',
      },
    ],
    pruebas:
      'Las pruebas recorren miles de noches al azar para comprobar que todas llegan a un final y que los cuatro se pueden alcanzar. Antes de publicar, Playwright juega la noche completa en un navegador real.',
    tecnologias: ['Three.js', 'TypeScript', 'GLSL', 'Web Audio', 'Vitest', 'Playwright'],
    demo: 'https://jdmahecha1.github.io/la-80/',
    codigo: 'https://github.com/jdmahecha1/la-80',
    media: { src: '/media/la-80', tipo: 'video', alt: 'Saliendo de noche de la tienda de la bomba hacia los surtidores, donde está parqueado un camión de leche' },
  },
  {
    slug: 'fiado',
    nombre: 'Fiado',
    tipo: 'App web instalable',
    año: '2026',
    rol: 'Diseño, código y pruebas',
    resumen: 'El cuaderno de fiados de la tienda de barrio en el celular, sin internet y sin servidor.',
    intro:
      'En las tiendas de barrio el fiado se lleva en un cuaderno. Fiado lo pasa al celular: quién debe, cuánto y desde cuándo, abonos en efectivo o por Nequi y un recordatorio por WhatsApp con el saldo exacto. Se instala como app, funciona sin conexión y los datos nunca salen del teléfono.',
    puntos: [
      {
        titulo: 'Sin servidor, a propósito',
        texto:
          'Los datos viven en IndexedDB y un service worker deja la app lista sin internet. No hay cuentas ni costo, y la app nunca se cae porque no hay nada que se pueda caer.',
      },
      {
        titulo: 'Escribir plata como la gente la dice',
        texto:
          'Un lector de valores entiende «12.500», «20 mil», «2k» o «1,5 millones». Lo cubren pruebas basadas en propiedades con fast-check, que prueban miles de entradas al azar.',
      },
      {
        titulo: 'Un respaldo dañado no borra nada',
        texto:
          'El respaldo se descarga como archivo y, antes de cargarlo, se valida completo: ids repetidos, abonos de clientes que no existen, valores imposibles. Si algo falla, se explica por qué y el cuaderno actual queda intacto.',
      },
      {
        titulo: 'El trato importa',
        texto: 'El recordatorio respeta cómo se le dice a cada cliente: «Hola, Doña Marta», no «Hola, Doña».',
      },
    ],
    pruebas:
      'Pruebas de la lógica con Vitest y de punta a punta con Playwright en escritorio y en un Pixel 7, incluida una que corta internet y comprueba que la app sigue funcionando con sus datos.',
    tecnologias: ['React', 'TypeScript', 'IndexedDB', 'PWA', 'Vitest', 'fast-check', 'Playwright'],
    demo: 'https://jdmahecha1.github.io/fiado/',
    codigo: 'https://github.com/jdmahecha1/fiado',
    media: { src: '/media/fiado', tipo: 'video', alt: 'Tres celulares con Fiado: la lista de quién debe, la cuenta de Don Jairo y un abono de 20 mil por Nequi' },
  },
  {
    slug: 'parques',
    nombre: 'Parqués online',
    tipo: 'Juego en línea',
    año: '2026',
    rol: 'Diseño, código, base de datos y pruebas',
    resumen: 'El parqués colombiano contra bots o con amigos en línea, con un árbitro en el servidor que no se deja hacer trampa.',
    intro:
      'El juego de mesa colombiano en el navegador: contra bots, con amigos en el mismo aparato o en línea con un código de sala. No pide cuentas ni datos personales, y se juega con teclado y lector de pantalla.',
    puntos: [
      {
        titulo: 'Un motor de reglas, dos árbitros',
        texto:
          'Las reglas son un módulo de TypeScript puro, sin DOM ni azar. El navegador lo usa para jugar sin conexión y el servidor usa el mismo archivo para arbitrar las partidas en línea, así que nunca se pueden contradecir.',
      },
      {
        titulo: 'El servidor no se deja engañar',
        texto:
          'En línea, los dados se tiran en el servidor y cada jugada se valida con el motor antes de guardarla. El navegador solo pide: nunca envía un tablero ni el valor de un dado.',
      },
      {
        titulo: 'Base de datos cerrada al público',
        texto:
          'Row Level Security activo y sin políticas, y privilegios revocados a los roles públicos: la clave pública no puede leer ni escribir una sola fila. Solo la Edge Function toca los datos.',
      },
      {
        titulo: 'Tiempo real sin confiar en el tiempo real',
        texto:
          'Los mensajes del canal en vivo solo avisan que hay una versión nueva. Cada cliente le pide el estado al árbitro, así que un mensaje falso cuesta una petición de más, nunca un tablero falso.',
      },
    ],
    pruebas:
      'Unas 350 pruebas: unitarias, basadas en propiedades con fast-check, cientos de partidas completas entre bots, la API del árbitro y los componentes. Cada color tiene también una forma, para personas daltónicas.',
    tecnologias: ['React', 'TypeScript', 'Supabase', 'Edge Functions', 'PostgreSQL', 'fast-check'],
    demo: 'https://jdmahecha1.github.io/parques/',
    codigo: 'https://github.com/jdmahecha1/parques',
    media: { src: '/media/parques', tipo: 'video', alt: 'Partida de parqués entre cuatro jugadores' },
  },
  {
    slug: 'turnos',
    nombre: 'Turnos',
    tipo: 'App web',
    año: '2026',
    rol: 'Diseño, código y base de datos',
    resumen: 'Reservas en línea para negocios pequeños, donde la base de datos no deja que dos personas tomen el mismo horario.',
    intro:
      'El cliente elige servicio, día y hora libre en tres pasos desde el celular, y el dueño tiene un panel con sus citas, servicios y horarios. Lo interesante está debajo: la base de datos misma garantiza que nunca haya dos reservas en el mismo horario.',
    puntos: [
      {
        titulo: 'Cero reservas dobles, incluso al mismo tiempo',
        texto:
          'Una restricción EXCLUDE de PostgreSQL sobre el rango de cada cita rechaza los cruces. Si dos personas eligen el mismo horario en el mismo milisegundo, la base de datos se queda con una y la otra recibe un aviso con los horarios actualizados.',
      },
      {
        titulo: 'Seguridad en cada tabla',
        texto:
          'Row Level Security en todas las tablas: un visitante ve servicios y horarios, nunca el nombre ni el teléfono de otro cliente. El dueño solo ve lo suyo, y puede cancelar una cita pero no moverla.',
      },
      {
        titulo: 'La lógica de reservas vive en la base de datos',
        texto:
          'Las funciones que calculan y validan los horarios libres están en un esquema privado, detrás de envoltorios mínimos. La app nunca usa la clave de servicio, y el asesor de seguridad de Supabase reporta cero problemas.',
      },
      {
        titulo: 'Pruebas de base de datos sin Docker',
        texto:
          'Las migraciones reales corren en PGlite, PostgreSQL compilado a WebAssembly, dentro de Vitest. Las pruebas cambian de rol para comprobar cada política de seguridad.',
      },
    ],
    pruebas: 'Las políticas de seguridad se prueban en cada commit, y se verificaron también contra la API en vivo con la clave pública.',
    tecnologias: ['Next.js 16', 'TypeScript', 'Supabase', 'PostgreSQL', 'PGlite', 'Vercel'],
    demo: 'https://turnos-delta-six.vercel.app',
    codigo: 'https://github.com/jdmahecha1/turnos',
    media: { src: '/media/turnos.webp', tipo: 'imagen', alt: 'Página de inicio de Turnos' },
  },
  {
    slug: 'ultimo-bus',
    nombre: 'Último Bus',
    tipo: 'Juego narrativo',
    año: '2026',
    rol: 'Historia, código, arte y sonido',
    resumen: 'La última noche de un conductor de bus bajo la lluvia: siete pasajeros, decisiones con reloj y cuatro finales.',
    intro:
      'Don Efraín maneja por última vez la ruta 14. Llueve, son las 11:10 de la noche y todavía hay gente en los paraderos. Cada pasajero trae su propia noche encima, y lo que decidas con cada uno cambia cómo termina la vuelta. Se juega en 20 a 30 minutos, en computador o celular.',
    puntos: [
      {
        titulo: 'La historia es un grafo con pruebas',
        texto:
          'Diálogos y decisiones son nodos en un módulo separado de la escena. Las pruebas recorren miles de caminos al azar y comprueban que todos llegan a un final.',
      },
      {
        titulo: 'El reloj corre',
        texto: 'Cada desvío cuesta minutos y no todo el mundo puede esperar. El tiempo es la presión que hace pesar cada decisión.',
      },
      {
        titulo: 'Sonido sintetizado',
        texto:
          'La lluvia, el motor, la puerta neumática, una voz distinta para cada personaje y una guitarra de cuerda pulsada para la música del final se generan en el navegador con Web Audio.',
      },
      {
        titulo: 'Nada se descarga',
        texto: 'La ciudad, el bus, los pasajeros y la lluvia se dibujan en código.',
      },
    ],
    pruebas: 'Pruebas de la historia con Vitest y pruebas de punta a punta con Playwright que juegan la noche completa en escritorio y celular antes de publicar.',
    tecnologias: ['Phaser 4', 'TypeScript', 'Web Audio', 'Vitest', 'Playwright'],
    demo: 'https://jdmahecha1.github.io/ultimo-bus/',
    codigo: 'https://github.com/jdmahecha1/ultimo-bus',
    media: { src: '/media/ultimo-bus', tipo: 'video', alt: 'El bus de la ruta 14 llega bajo la lluvia a la plaza de mercado, donde espera una pasajera' },
  },
  {
    slug: 'cronicas',
    nombre: 'Crónicas',
    tipo: 'Sitio web',
    año: '2026',
    rol: 'Diseño, contenido y código',
    resumen: 'La historia de seis sagas de videojuegos sin spoilers: marcas hasta dónde jugaste y lo demás queda en la niebla.',
    intro:
      'Línea de tiempo, personajes y mapa de relaciones de seis sagas de videojuegos. Marcas el último capítulo que terminaste en cada juego y todo lo que viene después queda oculto. Sin cuentas ni servidor: la partida vive en el navegador.',
    puntos: [
      {
        titulo: 'El spoiler no se desenfoca, se omite',
        texto: 'El texto protegido sale dentro de un template inerte y solo se inserta en la página cuando corresponde. Sin JavaScript, sigue oculto.',
      },
      {
        titulo: 'Spoilers por la puerta de atrás',
        texto:
          'Los nombres de las etapas, las relaciones entre personajes y hasta el título de la pestaña pueden adelantar la historia. Cada uno espera a que el jugador llegue ahí.',
      },
      {
        titulo: 'Un grafo que no se mueve',
        texto:
          'Las posiciones del mapa de relaciones se calculan al compilar, con todas las relaciones y una semilla fija. Revelar una conexión no reacomoda el mapa ni delata cuántas faltan.',
      },
      {
        titulo: 'El contenido se valida al compilar',
        texto: 'Las sagas están en JSON validado con Zod. Una referencia rota o una etapa que no existe hace fallar la compilación con el motivo.',
      },
    ],
    pruebas:
      'El contraste WCAG AA de cada paleta se verifica en pruebas, y Playwright comprueba en el navegador que la política de seguridad de contenido no tenga violaciones. Son 79 páginas estáticas en GitHub Pages.',
    tecnologias: ['Astro', 'React', 'TypeScript', 'Zod', 'd3-force', 'Playwright'],
    demo: 'https://jdmahecha1.github.io/cronicas/',
    codigo: 'https://github.com/jdmahecha1/cronicas',
    media: { src: '/media/cronicas', tipo: 'video', alt: 'Marcando el progreso en una saga de Crónicas' },
  },
];

export interface ProyectoCorto {
  nombre: string;
  resumen: string;
  tecnologias: string;
  enlace?: string;
}

export const otros: ProyectoCorto[] = [
  {
    nombre: 'Arcos',
    resumen: 'Lo mismo que Crónicas, pero para animes: línea de tiempo, personajes y relaciones hasta el arco que hayas visto.',
    tecnologias: 'Astro, React, d3-force',
    enlace: 'https://jdmahecha1.github.io/arcos/',
  },
  {
    nombre: 'turnos-bot',
    resumen: 'Bot de Telegram que agenda citas en español con la API de Claude. El modelo propone y una persona confirma.',
    tecnologias: 'Python, Claude API, Docker',
    enlace: 'https://github.com/jdmahecha1/turnos-bot',
  },
  {
    nombre: 'ordena',
    resumen: 'Programa de consola que organiza la carpeta de Descargas. Primero muestra qué haría y cada cambio se puede deshacer.',
    tecnologias: 'Python, publicado en PyPI',
    enlace: 'https://github.com/jdmahecha1/ordena',
  },
  {
    nombre: 'VozClave',
    resumen: 'Comandos de voz para el computador que funcionan sin internet y solo obedecen la voz del dueño.',
    tecnologias: 'Python, Vosk, SpeechBrain',
    enlace: 'https://github.com/jdmahecha1/vozclave',
  },
  {
    nombre: 'CAMAND',
    resumen: 'Sistema de ventas e inventario hecho como proyecto formativo del SENA, con panel de administración y tienda.',
    tecnologias: 'Angular, PHP, MySQL',
    enlace: 'https://github.com/jdmahecha1/camand-sistema-ventas',
  },
];
