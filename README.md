# maugallato.com — Portafolio de Mauricio Gallardo

Portafolio en **Next.js 16** (App Router) + **Tailwind CSS 4**, listo para **Vercel**.
Todas las páginas son estáticas: se generan al hacer build y se sirven desde el CDN de Vercel, sin servidor y sin costo en el plan Hobby.

## Correr en local

```bash
npm install
npm run dev        # http://localhost:3000
```

Otros comandos:

| Comando             | Qué hace                                                  |
| ------------------- | --------------------------------------------------------- |
| `npm run build`     | Build de producción (lo mismo que corre Vercel)           |
| `npm start`         | Sirve el build de producción en local                     |
| `npm run lint`      | ESLint                                                    |
| `npm run typecheck` | TypeScript                                                |
| `npm run images`    | Regenera las imágenes optimizadas (ver abajo)             |

## Dónde se edita cada cosa

| Quiero cambiar…                                  | Archivo                          |
| ------------------------------------------------ | -------------------------------- |
| Correo, teléfono, redes, experiencia, skills     | `src/data/site.ts`               |
| Casos de estudio (T1, Monadic, Estudio Yellow)   | `src/data/work.ts`               |
| Sitios de marcas de la home (Pirma, Cruz Azul…)  | `src/data/work.ts` → `brandSites` |
| Textos del hero de la home                       | `src/app/page.tsx`               |
| Texto de “About”                                 | `src/app/about/page.tsx`         |
| Colores, tipografía y animaciones                | `src/app/globals.css`            |

### Agregar un caso de estudio nuevo

1. Agrega el objeto en `caseStudies` dentro de `src/data/work.ts` (copia uno existente).
2. Crea la carpeta `src/app/<slug>/` con `page.tsx` y `opengraph-image.tsx` (copia los de `src/app/t1/` y cambia el slug).
3. Agrega el slug al tipo `slug` de `CaseStudy` y a `workRoutes` en `src/components/nav-links.tsx`.

### Agregar o cambiar imágenes

Las imágenes **no** usan el optimizador de Vercel (que cobra por uso). Se optimizan una sola vez en tu compu:

1. Pon el JPG/PNG original en `assets/source/`.
2. Regístralo en el objeto `images` de `scripts/optimize-images.mjs` (nombre → archivo, y recorte opcional).
3. Corre `npm run images`. Genera WebP en varios tamaños en `public/img/` y actualiza `src/data/images.json`.
4. Úsalo en el código con `<Img name="tu-nombre" … />` (o en `src/data/work.ts`).

Los nombres de archivo llevan un hash del contenido, así que se cachean un año sin riesgo de ver versiones viejas.

## Qué incluye

- **UI/UX**: hero con tipografía editorial (Geist + Instrument Serif), casos de estudio con metodología por pasos, tarjetas de sitios con vista de celular que hace scroll al pasar el mouse, sección de contacto con “copiar correo”.
- **Animaciones**: entrada del hero solo con CSS, revelado al hacer scroll (un único IntersectionObserver), transiciones entre páginas con React `<ViewTransition>` (la portada “viaja” de la tarjeta al caso de estudio), barra de progreso de lectura. Todo respeta “reducir movimiento” del sistema.
- **Rendimiento**: páginas estáticas, cero librerías de animación, fuentes auto-hospedadas con `next/font`, imágenes WebP responsivas con placeholder borroso, JS de cliente mínimo (solo menú, observer y botón de copiar).
- **SEO**: metadatos por página, imágenes para compartir (Open Graph) generadas en el build, `sitemap.xml`, `robots.txt`, datos estructurados `Person`, URLs canónicas. Las URLs viejas con `/` final (`/t1/`) redirigen solas.

## Deploy en Vercel

**Opción A — con GitHub (deploy automático en cada push, como roadto):**

1. Sube este repo a GitHub.
2. En [vercel.com](https://vercel.com) (cuenta `maugallatocontacto@gmail.com`) → **Add New → Project** → importa el repo. No necesita variables de entorno. Framework: Next.js (se detecta solo).

**Opción B — directo desde la terminal:**

```bash
npx vercel login
npx vercel --prod
```

## Dominio (maugallato.com en GoDaddy)

1. En Vercel → tu proyecto → **Settings → Domains** → agrega `maugallato.com` y `www.maugallato.com`.
2. Vercel te muestra los registros DNS exactos. En GoDaddy → **Mis productos → DNS** de `maugallato.com`:
   - Registro **A** con nombre `@` → el valor que indique Vercel (reemplaza el A actual que apunta al hosting de GoDaddy).
   - Registro **CNAME** con nombre `www` → el valor que indique Vercel.
   - No borres registros **MX** o **TXT** si usas correo con el dominio.
3. Espera a que Vercel marque el dominio como válido (minutos a unas horas). El HTTPS se configura solo.
4. Cuando el sitio ya cargue desde Vercel, **cancela el plan de hosting en GoDaddy** (no el dominio).
5. Opcional, para pagar menos por el dominio: cuando se acerque la renovación, transfiérelo a un registrador más barato (Cloudflare Registrar cobra precio de costo). En GoDaddy: desbloquea el dominio y pide el código de autorización (EPP).
