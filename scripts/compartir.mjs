// Genera las imágenes que salen al compartir un enlace (1200 x 630): una del sitio y una por proyecto.
// Uso: npm run compartir. Hace falta Chrome instalado, o la ruta de otro Chromium en CHROMIUM.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { destacados } from '../src/data/proyectos.ts';

const raiz = new URL('..', import.meta.url);
const base64 = (ruta) => readFileSync(new URL(ruta, raiz)).toString('base64');
const imagen = ({ src, tipo }) => {
  const ruta = tipo === 'video' ? `${src}.jpg` : src;
  return `data:image/${ruta.endsWith('.webp') ? 'webp' : 'jpeg'};base64,${base64(`public${ruta}`)}`;
};
const fuente = base64('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2');

const estilos = `
  @font-face { font-family: Geist; src: url(data:font/woff2;base64,${fuente}); font-weight: 100 900; }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #0a0a0b; color: #ececee; font-family: Geist; }
  img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { font-weight: 500; letter-spacing: -0.03em; line-height: 1.04; }
  .gris { color: #9a9aa3; }
  .proyecto { display: grid; grid-template-rows: 462px 168px; height: 100%; }
  .proyecto .foto { overflow: hidden; border-bottom: 1px solid #1f1f23; }
  .proyecto .pie { display: flex; justify-content: space-between; align-items: center; gap: 40px; padding: 0 56px; }
  .proyecto h1 { font-size: 68px; white-space: nowrap; }
  .proyecto .datos { font-size: 27px; line-height: 1.4; text-align: right; }
  .sitio { display: grid; grid-template: 630px / 590px 610px; }
  .sitio .texto { display: flex; flex-direction: column; justify-content: space-between; padding: 64px 40px 60px 64px; }
  .sitio h1 { font-size: 86px; }
  .sitio p { font-size: 31px; line-height: 1.35; }
  .sitio .fotos { display: grid; grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 6px; }
  .sitio .fotos div { overflow: hidden; min-height: 0; }
`;

const paginaProyecto = (p) => `
  <div class="proyecto">
    <div class="foto"><img src="${imagen(p.media)}" style="object-position: ${encuadre[p.slug] ?? '50% 40%'}"></div>
    <div class="pie">
      <h1>${p.nombre}</h1>
      <p class="datos">${p.tipo}<br><span class="gris">Juan Diego Mahecha</span></p>
    </div>
  </div>`;

// Qué parte de la portada se ve cuando el centro no es lo mejor.
const encuadre = { fiado: '50% 0%', turnos: '50% 30%', cronicas: '50% 0%', parques: '50% 0%', 'ultimo-bus': '50% 60%' };

const portada = ['la-80-capitulo-1', 'wikimuseo', 'umbral'].map((slug) => destacados.find((p) => p.slug === slug));
const paginaSitio = `
  <div class="sitio">
    <div class="texto">
      <h1>Juan Diego Mahecha</h1>
      <p>Apps web y videojuegos.<br><span class="gris">En remoto desde Colombia.</span></p>
    </div>
    <div class="fotos">${portada.map((p) => `<div><img src="${imagen(p.media)}"></div>`).join('')}</div>
  </div>`;

const navegador = await chromium.launch(
  process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : { channel: 'chrome' },
);
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
const guardar = async (nombre, cuerpo) => {
  await pagina.setContent(`<!doctype html><html lang="es"><style>${estilos}</style><body>${cuerpo}</body></html>`);
  await pagina.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  await pagina.screenshot({ path: `public/compartir/${nombre}.jpg`, type: 'jpeg', quality: 86 });
};
await guardar('sitio', paginaSitio);
for (const p of destacados) await guardar(p.slug, paginaProyecto(p));
await navegador.close();
console.log(`Listas ${destacados.length + 1} imágenes en public/compartir`);
