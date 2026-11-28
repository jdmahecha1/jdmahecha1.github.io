# Portafolio de Juan Diego Mahecha

Sitio personal: https://jdmahecha1.github.io

Hecho con [Astro](https://astro.build), sin frameworks de interfaz: HTML, CSS y un poco de TypeScript. Tipografía Geist, íconos Phosphor, modo claro y oscuro según el sistema (o con el botón del menú).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

Los proyectos que se muestran están en `src/data/proyectos.ts`. Los videos de `public/media` se recortaron de grabaciones de cada proyecto con ffmpeg (MP4 y WebM, con una imagen de portada).

La hoja de vida de `public/` es la versión pública: sin teléfono ni ciudad.

## Publicación

Cada push a `main` compila el sitio y lo publica en GitHub Pages con GitHub Actions.
