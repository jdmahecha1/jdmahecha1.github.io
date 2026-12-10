/*
 * Comportamiento del sitio. Con el enrutador de Astro las páginas cambian sin
 * recargar, así que todo se engancha en `astro:page-load` (que también corre en
 * la primera carga) y se limpia antes del siguiente cambio de página.
 */

const reducir = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let limpiar: Array<() => void> = [];

/** Tema: alterna claro y oscuro y lo recuerda en este navegador. */
function tema() {
  const boton = document.querySelector<HTMLButtonElement>('.tema');
  if (!boton) return;
  const alternar = () => {
    const raiz = document.documentElement;
    // Oscuro es el predeterminado: solo es claro si la persona lo eligió.
    const oscuro = raiz.dataset.tema !== 'claro';
    raiz.dataset.tema = oscuro ? 'claro' : 'oscuro';
    try {
      localStorage.setItem('tema', raiz.dataset.tema);
    } catch {}
  };
  boton.addEventListener('click', alternar);
  limpiar.push(() => boton.removeEventListener('click', alternar));
}

/** Videos: solo se reproducen mientras se ven, y nunca si la persona pidió menos movimiento. */
function videos() {
  if (reducir() || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        const v = e.target as HTMLVideoElement;
        // Un video escondido por CSS (la otra versión del índice) no se descarga.
        const visible = e.isIntersecting && v.offsetParent !== null && !v.closest('[data-panel]');
        if (visible) {
          v.preload = 'auto';
          v.play().catch(() => {});
        } else if (!v.closest('[data-panel]')) v.pause();
      }
    },
    { threshold: 0.3 },
  );
  document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((v) => obs.observe(v));
  limpiar.push(() => obs.disconnect());
}

/**
 * Índice de proyectos: al pasar el puntero o el foco por una fila, el panel de la
 * derecha muestra ese proyecto. El panel es decorativo (cada fila ya es un enlace
 * con su texto), así que está oculto para lectores de pantalla.
 */
function indice() {
  const lista = document.querySelector<HTMLElement>('[data-indice]');
  const panel = document.querySelector<HTMLElement>('[data-panel]');
  if (!lista || !panel) return;
  const filas = [...lista.querySelectorAll<HTMLAnchorElement>('[data-slug]')];
  const medios = new Map([...panel.querySelectorAll<HTMLElement>('[data-medio]')].map((m) => [m.dataset.medio!, m]));
  const pie = panel.querySelector<HTMLElement>('[data-pie]');
  let actual = '';

  const activar = (slug: string) => {
    if (slug === actual) return;
    actual = slug;
    for (const [s, m] of medios) {
      const activo = s === slug;
      m.classList.toggle('activo', activo);
      const v = m.querySelector('video');
      if (!v) continue;
      if (activo && !reducir()) {
        v.preload = 'auto';
        v.currentTime = 0;
        v.play().catch(() => {});
      } else v.pause();
    }
    for (const f of filas) f.classList.toggle('activa', f.dataset.slug === slug);
    const fila = filas.find((f) => f.dataset.slug === slug);
    if (pie && fila) pie.textContent = fila.dataset.stack ?? '';
  };

  // Al volver de la página de un proyecto, el panel muestra ese proyecto para que
  // la transición regrese al mismo lugar.
  let inicial = filas[0]?.dataset.slug ?? '';
  try {
    const ultimo = sessionStorage.getItem('ultimo-proyecto');
    if (ultimo && medios.has(ultimo)) inicial = ultimo;
  } catch {}
  panel.classList.add('sin-transicion');
  activar(inicial);
  requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.remove('sin-transicion')));

  for (const f of filas) {
    const entrar = () => activar(f.dataset.slug!);
    f.addEventListener('pointerenter', entrar);
    f.addEventListener('focus', entrar);
    limpiar.push(() => {
      f.removeEventListener('pointerenter', entrar);
      f.removeEventListener('focus', entrar);
    });
  }
}

/** Recuerda qué proyecto se abrió, para que el índice lo muestre al volver. */
function recordarProyecto() {
  const slug = document.querySelector<HTMLElement>('[data-proyecto]')?.dataset.proyecto;
  if (!slug) return;
  try {
    sessionStorage.setItem('ultimo-proyecto', slug);
  } catch {}
}

/*
 * Antes de que la transición tome la foto de la página nueva, el panel del índice
 * ya debe mostrar el proyecto del que se viene; si no, el video volaría hacia otro.
 */
document.addEventListener('astro:after-swap', () => {
  const panel = document.querySelector<HTMLElement>('[data-panel]');
  if (!panel) return;
  let ultimo = '';
  try {
    ultimo = sessionStorage.getItem('ultimo-proyecto') ?? '';
  } catch {}
  if (!ultimo || !panel.querySelector(`[data-medio="${ultimo}"]`)) return;
  panel.classList.add('sin-transicion');
  panel.querySelectorAll<HTMLElement>('[data-medio]').forEach((m) => m.classList.toggle('activo', m.dataset.medio === ultimo));
  document.querySelectorAll<HTMLElement>('[data-indice] [data-slug]').forEach((f) => f.classList.toggle('activa', f.dataset.slug === ultimo));
});

document.addEventListener('astro:page-load', () => {
  tema();
  videos();
  indice();
  recordarProyecto();
});
document.addEventListener('astro:before-swap', () => {
  for (const f of limpiar) f();
  limpiar = [];
});
