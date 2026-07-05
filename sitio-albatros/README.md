# Grupo Cultural Albatros — Sitio web

Sitio institucional **bilingüe (ES/EN)** construido con **Astro 5 + TypeScript**.
Diseño *premium* oscuro (glassmorphism azul marino + rojo de marca) con recorrido virtual
("Tour"), galería con lightbox y secciones predispuestas para video de scroll.

> Excelencia educativa en Zumpango, Estado de México · De Preescolar a Secundaria.

---

## 🚀 Puesta en marcha

```bash
npm install          # instala dependencias (una vez)
npm run dev          # servidor local -> http://localhost:4321
npm run build        # genera el sitio estático en /dist
npm run preview      # sirve /dist para revisar el build
```

Requiere Node 18+ (probado con Node 24).

---

## 🗂️ Estructura

```
sitio-albatros/
├─ src/
│  ├─ data/
│  │  ├─ site.ts          ← FUENTE ÚNICA DE CONTENIDO (bilingüe). Editar aquí.
│  │  └─ gallery.json     ← generado desde /public/img (no editar a mano)
│  ├─ layouts/Layout.astro    ← head/SEO, fuentes, View Transitions y TODO el JS del cliente
│  ├─ components/
│  │  ├─ Nav.astro · Footer.astro · Tour.astro · VideoBand.astro · Icon.astro
│  ├─ pages/              ← una página por archivo (.astro)
│  │  ├─ index.astro nosotros.astro oferta.astro niveles.astro
│  │  └─ planteles.astro galeria.astro admisiones.astro contacto.astro
│  └─ styles/global.css   ← sistema de diseño (tokens + componentes)
├─ public/
│  ├─ img/                ← 122 fotos + logo.svg
│  └─ video/              ← suelta aquí los videos de scroll (ver abajo)
└─ scripts/gen-gallery.mjs    ← regenera gallery.json
```

## ✍️ Editar contenido

Casi todo el texto y los datos viven en **`src/data/site.ts`** como pares `{ es, en }`.
Cambiar algo ahí lo actualiza en todas las páginas y en ambos idiomas.

## 🌐 Bilingüe (ES/EN)

El español es el idioma base. Cada texto traducible lleva `data-en="..."`.
El botón **ES/EN** del header intercambia el idioma (se recuerda en el navegador).

## 🎬 Videos de scroll

Las secciones de video usan el componente `VideoBand` con **fallback a foto**:
funcionan aunque todavía no haya video.

1. Coloca tus archivos en **`public/video/`** (ej. `recorrido.mp4`).
2. La portada (Inicio) ya espera `public/video/recorrido.mp4`.
3. Para más secciones:
   ```astro
   <VideoBand poster="/img/plantel_tecno_5.jpg" src="/video/mi-video.mp4" badge="Vida Albatros">
     <h2 class="title">Título</h2>
   </VideoBand>
   ```
   - `scrub` (booleano): el video avanza con el scroll en vez de reproducirse en bucle.
   - Sin `src`: muestra solo el póster.
   - Recomendado: MP4 (H.264) optimizado, sin audio, < 6 MB.

## 🖼️ Galería

Las imágenes están en `public/img/`. Tras agregar o quitar fotos:

```bash
node scripts/gen-gallery.mjs   # regenera src/data/gallery.json (categorías + items)
```

## ☁️ Despliegue

Salida 100% estática (`/dist`). Sube esa carpeta a cualquier hosting:
Netlify, Vercel, Cloudflare Pages, GitHub Pages, Hostinger, etc.
(En Netlify/Vercel: build `npm run build`, publish `dist`.)

Antes de publicar, ajusta `site` en `astro.config.mjs` al dominio final.

---

## 📌 Pendientes de la escuela (placeholders en el sitio)

- Enlaces oficiales de redes sociales (FB/IG/YouTube/TikTok) → en `Footer.astro`.
- Horarios de atención y **costos/colegiaturas** (no inventados; el sitio invita a contactar).
- Nombres completos de las directoras (hoy se muestran por nivel/plantel).
- Video(s) del recorrido para `public/video/`.
- Fotos en alta resolución / logo en vector original.
