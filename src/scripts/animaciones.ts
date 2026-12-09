/*
 * Movimiento de la portada. Todo respeta prefers-reduced-motion: con menos movimiento
 * el contenido se muestra quieto desde el principio, y los efectos que siguen al puntero
 * solo se activan con mouse o trackpad.
 */
import { iniciarMalla } from './malla';

const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const punteroFino = matchMedia('(hover: hover) and (pointer: fine)').matches;
const hayObserver = 'IntersectionObserver' in window;

/** Aparición al hacer scroll: lo que entra en pantalla a la vez aparece en cascada. */
function revelar() {
  const elementos = document.querySelectorAll<HTMLElement>('.revelar, .trazo, .titulo-animado');
  if (reducir || !hayObserver) {
    elementos.forEach((el) => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver(
    (entradas) => {
      let orden = 0;
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty('--retraso', `${orden++ * 90}ms`);
        el.classList.add('visible');
        obs.unobserve(el);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  elementos.forEach((el) => obs.observe(el));
}

/** Menú: marca la sección que se está leyendo. */
function menuActivo() {
  if (!hayObserver) return;
  const enlaces = [...document.querySelectorAll<HTMLAnchorElement>('a[data-seccion]')];
  const obs = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        for (const a of enlaces) a.classList.toggle('activo', a.hash === `#${e.target.id}`);
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  for (const a of enlaces) {
    const seccion = document.querySelector(a.hash);
    if (seccion) obs.observe(seccion);
  }
}

/** Nombre: cada palabra se "descifra" letra por letra al cargar y al pasarle el puntero. */
function descifrar() {
  const SIGNOS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}=';
  const palabras = document.querySelectorAll<HTMLElement>('[data-descifrar]');

  const animar = (el: HTMLElement, retraso: number) => {
    const final = el.dataset.descifrar ?? '';
    if (el.dataset.animando) return;
    el.dataset.animando = '1';
    // Ancho fijo mientras cambian las letras, para que el resto del título no baile.
    el.style.width = `${el.getBoundingClientRect().width}px`;
    const inicio = performance.now() + retraso;
    const paso = (ahora: number) => {
      const t = Math.max(0, ahora - inicio);
      // Cada letra se fija 55 ms después de la anterior; antes muestra signos al azar.
      const fijas = Math.floor(t / 55);
      el.textContent = [...final]
        .map((c, i) => (i < fijas ? c : SIGNOS[Math.floor(Math.random() * SIGNOS.length)]))
        .join('');
      if (fijas < final.length) requestAnimationFrame(paso);
      else {
        el.textContent = final;
        el.style.width = '';
        delete el.dataset.animando;
      }
    };
    requestAnimationFrame(paso);
  };

  palabras.forEach((el, i) => {
    animar(el, 150 + i * 140);
    if (punteroFino) el.addEventListener('pointerenter', () => animar(el, 0));
  });
}

/** Portada: las capturas se inclinan hacia el puntero, la de adelante más que la de atrás. */
function inclinarPortada() {
  const visual = document.querySelector<HTMLElement>('[data-inclinar]');
  if (!visual || !punteroFino) return;
  const zona = visual.closest<HTMLElement>('.hero-marco') ?? visual;
  let cuadro = 0;
  const limitar = (n: number) => Math.max(-1, Math.min(1, n));
  zona.addEventListener('pointermove', (ev) => {
    cancelAnimationFrame(cuadro);
    cuadro = requestAnimationFrame(() => {
      const r = visual.getBoundingClientRect();
      visual.style.setProperty('--px', limitar((ev.clientX - r.left) / r.width - 0.5).toFixed(3));
      visual.style.setProperty('--py', limitar((ev.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  });
  zona.addEventListener('pointerleave', () => {
    cancelAnimationFrame(cuadro);
    visual.style.setProperty('--px', '0');
    visual.style.setProperty('--py', '0');
  });
}

/** Tarjetas: se inclinan en 3D y un foco de luz (relleno y borde) sigue al puntero. */
function tarjetas() {
  if (!punteroFino) return;
  for (const t of document.querySelectorAll<HTMLElement>('.tarjeta')) {
    let cuadro = 0;
    t.addEventListener('pointermove', (ev) => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(() => {
        const r = t.getBoundingClientRect();
        const x = ev.clientX - r.left;
        const y = ev.clientY - r.top;
        t.style.setProperty('--mx', `${x}px`);
        t.style.setProperty('--my', `${y}px`);
        t.style.setProperty('--ry', `${((x / r.width - 0.5) * 5).toFixed(2)}deg`);
        t.style.setProperty('--rx', `${((0.5 - y / r.height) * 5).toFixed(2)}deg`);
      });
    });
    t.addEventListener('pointerleave', () => {
      cancelAnimationFrame(cuadro);
      t.style.setProperty('--rx', '0deg');
      t.style.setProperty('--ry', '0deg');
    });
  }
}

/** Botones magnéticos: se dejan atraer un poco por el puntero. */
function magneticos() {
  if (!punteroFino) return;
  for (const b of document.querySelectorAll<HTMLElement>('[data-magnetico]')) {
    b.addEventListener('pointermove', (ev) => {
      const r = b.getBoundingClientRect();
      const x = (ev.clientX - (r.left + r.width / 2)) * 0.25;
      const y = (ev.clientY - (r.top + r.height / 2)) * 0.35;
      b.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    b.addEventListener('pointerleave', () => {
      b.style.translate = '';
    });
  }
}

revelar();
menuActivo();
if (!reducir) {
  descifrar();
  inclinarPortada();
  tarjetas();
  magneticos();
}
const lienzo = document.querySelector<HTMLCanvasElement>('canvas.malla');
if (lienzo) iniciarMalla(lienzo, { reducir, punteroFino });
