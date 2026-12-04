/** Proyectos que se muestran en el portafolio. */

export interface Media {
  /** Ruta sin extensión de un video (mp4 + webm + jpg de portada) o de una imagen. */
  src: string;
  tipo: 'video' | 'imagen';
  alt: string;
}

export interface Proyecto {
  nombre: string;
  resumen: string;
  tecnologias: string[];
  demo?: string;
  codigo: string;
  media: Media;
}

export const destacados: Proyecto[] = [
  {
    nombre: 'Umbral',
    resumen:
      'Juego de acción en pixel art para el navegador. Lo desarrollo con otro programador: revisamos cada cambio por pull request y el despliegue se hace solo cuando pasan las pruebas.',
    tecnologias: ['Phaser 4', 'TypeScript', 'Vitest', 'Playwright', 'GitHub Actions'],
    demo: 'https://jdmahecha1.github.io/umbral/',
    codigo: 'https://github.com/jdmahecha1/umbral',
    media: { src: '/media/umbral', tipo: 'video', alt: 'Partida de Umbral: el cazador ataca con la hoz a una horda en un bosque oscuro' },
  },
  {
    nombre: 'Fiado',
    resumen:
      'El cuaderno de fiados de la tienda de barrio en el celular: quién debe, cuánto y desde cuándo, con un recordatorio por WhatsApp. Se instala como app, funciona sin internet y los datos no salen del teléfono.',
    tecnologias: ['React', 'TypeScript', 'IndexedDB', 'PWA', 'Vitest', 'Playwright'],
    demo: 'https://jdmahecha1.github.io/fiado/',
    codigo: 'https://github.com/jdmahecha1/fiado',
    media: { src: '/media/fiado', tipo: 'video', alt: 'Tres celulares con Fiado: la lista de quién debe, la cuenta de Don Jairo y un abono de 20 mil por Nequi' },
  },
  {
    nombre: 'Parqués online',
    resumen: 'El parqués colombiano contra bots o con amigos en línea. El mismo motor de reglas valida las jugadas en el navegador y en el servidor.',
    tecnologias: ['React', 'TypeScript', 'Supabase'],
    demo: 'https://jdmahecha1.github.io/parques/',
    codigo: 'https://github.com/jdmahecha1/parques',
    media: { src: '/media/parques', tipo: 'video', alt: 'Partida de parqués entre cuatro jugadores' },
  },
  {
    nombre: 'Turnos',
    resumen: 'Reservas en línea para negocios pequeños. La base de datos no deja que dos personas tomen el mismo horario.',
    tecnologias: ['Next.js', 'Supabase', 'PostgreSQL'],
    demo: 'https://turnos-delta-six.vercel.app',
    codigo: 'https://github.com/jdmahecha1/turnos',
    media: { src: '/media/turnos.webp', tipo: 'imagen', alt: 'Página de inicio de Turnos' },
  },
  {
    nombre: 'Crónicas',
    resumen: 'La historia de seis sagas de videojuegos sin spoilers: marcas hasta dónde jugaste y lo demás queda oculto.',
    tecnologias: ['Astro', 'React', 'TypeScript'],
    demo: 'https://jdmahecha1.github.io/cronicas/',
    codigo: 'https://github.com/jdmahecha1/cronicas',
    media: { src: '/media/cronicas', tipo: 'video', alt: 'Marcando el progreso en una saga de Crónicas' },
  },
  {
    nombre: 'Último Bus',
    resumen:
      'Juego narrativo corto: la última noche de un conductor de bus bajo la lluvia, con siete pasajeros y cuatro finales. El arte y el sonido se generan en código, y las pruebas juegan la noche completa antes de publicar.',
    tecnologias: ['Phaser 4', 'TypeScript', 'Web Audio', 'Playwright'],
    demo: 'https://jdmahecha1.github.io/ultimo-bus/',
    codigo: 'https://github.com/jdmahecha1/ultimo-bus',
    media: { src: '/media/ultimo-bus', tipo: 'video', alt: 'El bus de la ruta 14 llega bajo la lluvia a la plaza de mercado, donde espera una pasajera' },
  },
  {
    nombre: 'La 80',
    resumen:
      'Terror corto en primera persona: la primera noche cubriendo el turno de tu papá en una bomba de gasolina de carretera, con un cuaderno de reglas y cuatro finales. La bomba, los carros y el sonido se generan en código, con un filtro propio de consola vieja.',
    tecnologias: ['Three.js', 'TypeScript', 'GLSL', 'Web Audio', 'Playwright'],
    demo: 'https://jdmahecha1.github.io/la-80/',
    codigo: 'https://github.com/jdmahecha1/la-80',
    media: { src: '/media/la-80', tipo: 'video', alt: 'Saliendo de noche de la tienda de la bomba hacia los surtidores, donde está parqueado un camión de leche' },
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
