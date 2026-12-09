/*
 * Malla de puntos del fondo de la portada. Respira con una onda lenta, se enciende en
 * el color de acento alrededor del puntero y aparece al cargar como una onda que sale
 * de las capturas. Solo se dibuja mientras la portada está en pantalla.
 */

interface Opciones {
  reducir: boolean;
  punteroFino: boolean;
}

const PASO = 26; // separación entre puntos, en px
const RADIO = 1.1; // radio de un punto en reposo
const ALCANCE = 170; // radio de influencia del puntero
const ENTRADA = 1400; // duración de la onda de entrada, en ms

export function iniciarMalla(lienzo: HTMLCanvasElement, { reducir, punteroFino }: Opciones) {
  const ctx = lienzo.getContext('2d');
  if (!ctx) return;

  let ancho = 0;
  let alto = 0;
  let puntos: { x: number; y: number }[] = [];
  let colorBase = '';
  let colorAcento = '';
  let origen = { x: 0, y: 0 };
  // El puntero se suaviza: el foco lo sigue con un poco de retraso, que se siente más físico.
  const puntero = { x: -9999, y: -9999, fx: -9999, fy: -9999, fuerza: 0, meta: 0 };
  let corriendo = false;
  let visible = true;
  const inicio = performance.now();

  function leerColores() {
    const estilo = getComputedStyle(document.documentElement);
    colorBase = estilo.getPropertyValue('--muted').trim() || '#71717a';
    colorAcento = estilo.getPropertyValue('--accent').trim() || '#34d399';
  }

  function medir() {
    const r = lienzo.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ancho = r.width;
    alto = r.height;
    lienzo.width = Math.round(ancho * dpr);
    lienzo.height = Math.round(alto * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    puntos = [];
    const ox = (ancho % PASO) / 2;
    const oy = (alto % PASO) / 2;
    for (let y = oy; y <= alto; y += PASO) for (let x = ox; x <= ancho; x += PASO) puntos.push({ x, y });
    // La onda de entrada sale de donde están las capturas (a la derecha en escritorio).
    const visual = document.querySelector('[data-inclinar]')?.getBoundingClientRect();
    origen = visual
      ? { x: visual.left - r.left + visual.width / 2, y: visual.top - r.top + visual.height / 2 }
      : { x: ancho / 2, y: alto / 2 };
  }

  function dibujar(ahora: number) {
    const t = (ahora - inicio) / 1000;
    const entrada = reducir ? 1 : Math.min(1, (ahora - inicio) / ENTRADA);
    const frente = entrada * Math.hypot(ancho, alto); // distancia que ya alcanzó la onda

    puntero.fx += (puntero.x - puntero.fx) * 0.18;
    puntero.fy += (puntero.y - puntero.fy) * 0.18;
    puntero.fuerza += (puntero.meta - puntero.fuerza) * 0.08;

    ctx!.clearRect(0, 0, ancho, alto);
    ctx!.fillStyle = colorBase;
    ctx!.beginPath();
    const encendidos: { x: number; y: number; r: number; a: number }[] = [];

    for (const p of puntos) {
      const dOrigen = Math.hypot(p.x - origen.x, p.y - origen.y);
      if (dOrigen > frente) continue;
      // Justo en el frente de la onda los puntos crecen un instante.
      const cresta = entrada < 1 ? Math.max(0, 1 - Math.abs(frente - dOrigen) / 60) : 0;
      const onda = reducir ? 0 : Math.sin(t * 1.2 + p.x * 0.018 + p.y * 0.012) * 0.35;

      const dx = p.x - puntero.fx;
      const dy = p.y - puntero.fy;
      const d = Math.hypot(dx, dy);
      const cerca = puntero.fuerza * Math.max(0, 1 - d / ALCANCE);

      if (cerca > 0.02) {
        // Cerca del puntero: se apartan un poco, crecen y toman el color de acento.
        const empuje = (cerca * 10) / (d || 1);
        encendidos.push({ x: p.x + dx * empuje, y: p.y + dy * empuje, r: RADIO + cerca * 1.8, a: 0.35 + cerca * 0.65 });
      } else {
        const r = RADIO + onda * 0.4 + cresta * 1.6;
        ctx!.moveTo(p.x + r, p.y);
        ctx!.arc(p.x, p.y, r, 0, Math.PI * 2);
      }
    }
    ctx!.globalAlpha = 0.42;
    ctx!.fill();

    ctx!.fillStyle = colorAcento;
    for (const e of encendidos) {
      ctx!.globalAlpha = e.a;
      ctx!.beginPath();
      ctx!.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx!.fill();
    }
    ctx!.globalAlpha = 1;
  }

  function bucle(ahora: number) {
    if (!visible || document.hidden) {
      corriendo = false;
      return;
    }
    dibujar(ahora);
    requestAnimationFrame(bucle);
  }

  function arrancar() {
    if (reducir) {
      dibujar(performance.now());
      return;
    }
    if (corriendo) return;
    corriendo = true;
    requestAnimationFrame(bucle);
  }

  leerColores();
  medir();
  arrancar();

  new ResizeObserver(() => {
    medir();
    if (reducir) dibujar(performance.now());
  }).observe(lienzo);

  // El tema puede cambiar con el botón o con el sistema: los colores se vuelven a leer.
  new MutationObserver(() => {
    leerColores();
    if (reducir) dibujar(performance.now());
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    leerColores();
    if (reducir) dibujar(performance.now());
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) arrancar();
    }).observe(lienzo);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) arrancar();
  });

  if (punteroFino && !reducir) {
    const zona = lienzo.parentElement ?? lienzo;
    zona.addEventListener('pointermove', (ev) => {
      const r = lienzo.getBoundingClientRect();
      puntero.x = ev.clientX - r.left;
      puntero.y = ev.clientY - r.top;
      if (puntero.meta === 0) {
        // Al entrar, el foco aparece donde está el puntero en vez de viajar desde lejos.
        puntero.fx = puntero.x;
        puntero.fy = puntero.y;
      }
      puntero.meta = 1;
    });
    zona.addEventListener('pointerleave', () => {
      puntero.meta = 0;
    });
  }
}
