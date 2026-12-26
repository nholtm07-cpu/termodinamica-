# Módulo Complementario: Arquitectura Dinámica, Coreografía de Scroll y Motion Design v2.1

**Archivo canónico:** `02-motion-arquitectura.md`

> **INSTRUCCIÓN DEL SISTEMA:** Este documento actúa como un **Módulo Complementario** acoplado al **Manual Maestro de Ingeniería, Diseño y Seguridad Web (`01-definitivo.md`)** y al **Módulo de Analítica y BI (`03-analitica-bi.md`)**. Extiende **exclusivamente la Sección 2.4 (Layout y Ritmo Visual)**, la ejecución técnica de la **oclusión por capas** de la Sección 2.1 y las animaciones de `01-definitivo.md` para erradicar diseños planos, sin redefinir paletas, tipografías, arquetipos visuales, SEO técnico ni reglas de seguridad.

## 1. Frontera, Adaptabilidad por Rubro y Reglas de Compatibilidad

### 1.1. Exclusión Estricta de Vistas Operativas y Transaccionales (`01-definitivo.md` y `03-analitica-bi.md`)

* **Alcance exclusivo:** El *scrollytelling*, **Lenis** y las animaciones complejas aplican **únicamente al Storefront público**.

* **Rutas protegidas:** `/admin/dashboard`, `/gracias` y cualquier ruta transaccional o de autenticación si el proyecto las tiene (ej. `/checkout`, `/login`, `/registro`, `/auth/**`) deben permanecer **libres de Lenis** y limitarse a **Movimiento Funcional mínimo** (`150ms`–`250ms`) para no entorpecer gráficos `Recharts`, tablas filtrables, formularios ni el disparo de eventos de conversión.

### 1.2. Integridad de Tracking y Consent Mode v2 (`03-analitica-bi.md`)

* **Prohibición de *Text Splitting* en CTAs:** Queda **prohibido** aplicar *Text Splitting* o duplicación de nodos DOM dentro de botones, enlaces o CTAs para no fragmentar `Click Text`, `id` ni los atributos `data-*` consumidos por GTM.

* **Bloques ocultos en *Fade-Switches*:** Todo bloque inactivo con `opacity: 0` debe alternar dinámicamente `pointer-events-none` (o `invisible`) para impedir que intercepte clics o dispare eventos falsos.

* **Aislamiento de scroll y capas superiores:** El **Banner de Cookies (Consent Mode v2)** y cualquier modal o *drawer* con scroll interno deben llevar `z-index` superior a toda escena *sticky* y el atributo `data-lenis-prevent`.

### 1.3. Perfiles de Dinamismo y Registro en `docs/PLANO.md`

Analiza el contexto operativo del negocio y declara el perfil elegido completando esta línea (ya incluida en la plantilla) en la **Sección 1 de `docs/PLANO.md`**:

```
- Perfil de Dinamismo: [A / B / C]
```

* **PERFIL A — Fluidez Editorial (Sutil y Estructural):** *Consultoras, legal/médico, B2B, portales informativos, SaaS corporativos.* Énfasis en jerarquía, espacio negativo, catálogo de 11 estructuras, revelaciones por *viewport* (`once: true`) y microinteracciones funcionales.

* **PERFIL B — Ritmo Dinámico (Interactivo y Profundidad):** *Automotriz, mantención, transporte/logística, gastronomía, agencias, bienes raíces, e-commerce.* Perfil A + *scroll tracking* moderado, *parallax* sutil, contadores animados (*Value Change*), sliders con indicadores, *text splitting* en titulares (fuera de CTAs) y al menos una sección `sticky`.

* **PERFIL C — Experiencia Cinemática (*Scrollytelling Full-Bleed*):** *Lanzamientos de producto, marcas premium, automotriz de alta gama, arquitectura, hoteles/turismo, portafolios creativos.* **Lenis** + escenas ligadas al scroll (*scrub*), galerías zoom/*parallax*, *fade-switches*, enmascaramiento de secciones y secuencias en `<canvas>` o modelos 3D (solo con archivos físicos existentes en `/public/...`; sin inventar rutas ni fotos reales del negocio, siguiendo la regla de assets de `01-definitivo.md`).

* **Fallback para Nivel 1 sin Next.js:** Si un proyecto **Nivel 1** se construye en **React + Vite** o **HTML + Tailwind**, prioriza CSS nativo (`@keyframes`, `position: sticky`, `scroll-behavior`) e `IntersectionObserver`, incorporando Framer Motion o GSAP únicamente si el stack del proyecto lo soporta sin inflar el bundle. Esta regla aplica también a landings Nivel 1 importadas o adaptadas según `00-handoff-aistudio.md`.

### 1.4. Intencionalidad y Accesibilidad

* **Cero movimiento gratuito:** Toda animación debe orientar, explicar jerarquía o reforzar la conversión. Si retrasa la lectura o marea, elimínala.

* **Accesibilidad obligatoria:** Respeta `@media (prefers-reduced-motion: reduce)`, `useReducedMotion()` (Framer Motion) y `gsap.matchMedia()` (GSAP) para desactivar desplazamientos, *parallax*, *marquee* y *scrubbing*, mostrando el contenido de forma estática e inmediata.

## 2. Composición Espacial y Catálogo de Estructuras Anti-Planas

Aplica en cada pantalla (*viewport*): **1) Punto Focal Único** (un solo elemento dominante por contraste de tamaño, color o posición), **2) Espacio Negativo Generoso** (pausas visuales que eviten saturación) y **3) Jerarquía de Orientación** (lectura inmediata de lo primario frente a lo secundario).

### Catálogo Obligatorio de las 11 Estructuras de Sección

> **REGLA ANTI-MONOTONÍA:** Prohibido repetir la misma estructura de sección dos veces seguidas (especialmente grillas idénticas de 3 tarjetas).

| # | Estructura | Descripción Técnica | Uso Principal |
| :--- | :--- | :--- | :--- |
| **01** | **2 Columnas Clásico** | División izquierda/derecha alternando orden. | Propuestas de valor directas o comparativas. |
| **02** | **Cuadrícula de 3 Columnas (o 2B)** | 3 bloques equilibrados (extensible a 2x3). | Pilares de servicio o beneficios breves. |
| **03** | **Sección Centrada Vertical** | Columna editorial centrada + visual o CTA. | Manifiestos, cierres de venta o llamados a la acción. |
| **04** | **Slider de Contenido Compacto** | Carrusel horizontal con el último ítem **desbordado** al borde derecho, implementado con scroll horizontal nativo y `scroll-snap-type: x mandatory` para máxima fluidez táctil en móvil sin JS pesado. | Testimonios, galerías, casos de éxito o menús. |
| **05** | **Distribución Radial de Producto** | Producto/servicio protagonista al centro con atributos alrededor. | Autos, maquinaria, platos estrella o hardware. |
| **06** | **Slider de Activos con Indicadores** | Visual grande controlado por lista interactiva (tabs). | Procesos paso a paso, flotas o catálogo técnico. |
| **07** | **Grid Mixto Asimétrico** | Columna principal dominante + sub-cuadrícula `2x2` interna. | Editorial + métricas o servicios complementarios. |
| **08** | **Nesting de Alineación** | Bloques verticales anidados en horizontales (y viceversa). | Interfaces tech, SaaS y servicios modernos. |
| **09** | **Imagen Principal + 4 Columnas** | Fotografía de gran formato a la izquierda + 4 columnas a la derecha. | Talleres, clínicas, restaurantes o portafolios. |
| **10** | **Alineación Fluida (Orgánica)** | *Paddings* asimétricos que rompen la línea horizontal rígida. | Marcas creativas, gastronomía artesanal y turismo. |
| **11** | **Grid de Rejilla Variable (Bento)** | Bloques de proporciones variables jerarquizados por área. | Especificaciones técnicas y diferenciadores clave. |

### Afinidad entre los 6 Arquetipos (`01-definitivo.md`) y las 11 Estructuras

* **Inmersivo Fotográfico:** Priorizar `03`, `06`, `09` y `10` (amplio protagonismo fotográfico y ritmo editorial).

* **Editorial Minimalista Dividido:** Priorizar `01`, `03`, `07` y `08` (orden limpio, asimetría controlada y aire).

* **Tech / Futurista Oscuro:** Priorizar `06`, `08` y `11` (Bento, nesting técnico y demostración interactiva).

* **Comercial Vibrante / Gastronomía Luminosa:** Priorizar `02`, `04`, `09` y `10` (ritmo ágil, sliders de menú y evidencia visual) *(en su variante Estudio Monocromático Saturado, también priorizar `05` y `06` para destacar producto protagonista o variantes/sabores)*.

* **Producto Protagonista Oscuro:** Priorizar `04`, `05` y `11` (enfoque radial en producto, alto contraste y bloques de impacto).

* **Atmosférico Luminoso (Editorial Aéreo):** Priorizar `01`, `03`, `09` y `10` (amplio espacio negativo, fluidez orgánica y protagonismo del paisaje, cielo o agua).

## 3. Taxonomía y Patrones Accionables de Motion Design

### Categorías y Tiempos

* **Movimiento Funcional (`150ms`–`250ms`):** *Hover*, *focus*, clic, apertura de menús, validación de formularios.

* **Movimiento Estructural (`350ms`–`650ms`):** Entradas de sección, expansión de detalles, transiciones *sticky* y tabs.

* **Movimiento Emocional (uso medido):** Revelaciones de titulares o respuestas suaves al cursor.

### Patrones Accionables en CSS / JS

| Patrón | Implementación Técnica | Regla de Uso |
| :--- | :--- | :--- |
| **Easing** | `cubic-bezier(0.22, 1, 0.36, 1)` (entradas), `ease-in` (salidas), *spring* controlado en botones. | Prohibido `linear` en UI (solo permitido en *scrub* de scroll). |
| **Stagger / Offset** | Retardo escalonado de `40ms`–`80ms` entre hijos de listas o grillas. | Evita entradas en bloque rígido; tope máximo de `400ms` totales. |
| **Value Change** | Interpolación numérica disparada por `useInView` (`once: true`). | Ideal para métricas, años de experiencia o indicadores clave. |
| **Masking / Clip-Path** | `overflow-hidden` + `translateY` o `clip-path: inset(...)`. | Revelación editorial de titulares e imágenes sin saltos de layout. |
| **Parallax** | Desplazamiento diferencial en eje `Y` mediante `transform` mapeado al scroll. | Sutil (`-10%` a `+10%`); desactivar en `< 768px`. |
| **Dolly / Zoom** | Escala progresiva (`scale: 1 -> 1.15`) con `transform-origin: center`. | Enfoca al protagonista en escenas *sticky* sin distorsionar texto. |

## 4. Arquitectura Técnica en Next.js App Router (Framer Motion / GSAP + Lenis)

### 4.1. Aislamiento Obligatorio de Client Components (`'use client'`)

* **Prohibido** marcar `app/layout.tsx` o `app/page.tsx` como `'use client'`.

* Encapsula toda animación (Framer Motion, GSAP, Lenis, `<canvas>`) en **componentes cliente dedicados ("islas de movimiento")** que reciban contenido estático o `children` desde **Server Components**, preservando el SSR y el SEO del Manual Maestro.

* Centraliza curvas y duraciones en `src/lib/motion.ts`.

### 4.2. Selección de Herramientas y Ciclo de Vida Seguro

* **Perfiles A y B:** **Framer Motion** (`motion`, `useScroll`, `useTransform`, `useInView`, `useSpring`) + CSS nativo. Envuelve el árbol cliente en `<MotionConfig reducedMotion="user">` para garantizar accesibilidad global sin repetir lógica manual.

* **Perfil C:** **GSAP + ScrollTrigger (`scrub`)** + **Lenis**.

* **Aislamiento real de Lenis en Next.js:** La isla `<SmoothScrollProvider>` de Lenis debe montarse **exclusivamente dentro de un Route Group público** (ej. `app/(public)/layout.tsx`) o desactivarse dinámicamente mediante `usePathname()` cuando la ruta comience con `/admin`, `/gracias`, `/checkout`, `/login`, `/registro` o `/auth` si existen; asimismo, `<SmoothScrollProvider>` tampoco debe instanciar Lenis cuando esté activa la preferencia del usuario `(prefers-reduced-motion: reduce)`, preservando el scroll nativo del sistema.

* **Navegación por anclas (`#seccion`):** Todos los enlaces ancla internos deben coordinarse con `lenis.scrollTo()` (cuando Lenis esté activo) y declarar `scroll-margin-top` en las secciones de destino para que el header fijo nunca tape el titular.

* **Ciclo de vida obligatorio en GSAP + Lenis:**

  1. Envuelve siempre animaciones GSAP en `@gsap/react` (`useGSAP`) o `gsap.context()` ejecutando `ctx.revert()` en el *cleanup*.

  2. Usa `gsap.matchMedia()` para desactivar efectos pesados en `< 768px` y bajo `(prefers-reduced-motion: reduce)`.

  3. Sincroniza Lenis con `lenis.on('scroll', ScrollTrigger.update)`, conéctalo a `gsap.ticker` desactivando el suavizado de lag mediante `gsap.ticker.lagSmoothing(0)` y guarda la referencia del callback para ejecutar `gsap.ticker.remove(callback)` y `lenis.destroy()` al desmontar.

  4. Ejecuta `ScrollTrigger.refresh()` tras cambios de altura del DOM (ej. apertura de acordeones o carga de fuentes/assets) para evitar desfases en los puntos de disparo.

### 4.3. Técnicas Base

1. **Scroll Tracking + Map Range:** Mapear progreso `[0, 1]` a rangos de `transform`/`opacity` (`useTransform` o `gsap.utils.mapRange`).

2. **Viewport Detection:** `useInView` con `once: true` para revelaciones sin parpadeos.

3. **Text Splitting Seguro:** Solo en titulares (`H1`/`H2`) fuera de enlaces/botones; mantener texto completo en `aria-label` del padre y `aria-hidden="true"` en los spans visuales.

4. **Lerp:** `current += (target - current) * factor` dentro de `requestAnimationFrame` para suavizado ligero.

## 5. Patrones de Scrollytelling, Marquee, 3D y Puente a Conversión

### 5.1. Esqueleto de Capas *Sticky*

1. **Pista Padre (`position: relative`):** Altura en `vh`/`svh` (ej. `h-[300vh]` a `h-[500vh]`) que define la duración de la escena.

2. **Escenario Fijo (`position: sticky; top: 0; height: 100svh`):** Aloja el visual protagonista.

3. **Regla anti-rotura de `position: sticky` (Obligatoria):** **Prohibido usar `overflow: hidden` o `overflow-x: hidden`** en `<body>`, `<main>` o cualquier ancestro de una escena `sticky`, ya que anula `position: sticky`. Para prevenir scroll horizontal en contenedores padres, usa obligatoriamente **`overflow-x: clip`**.

4. **Capas Decorativas (`pointer-events-none`):** Obligatorio en todo *overlay*, fondo animado o bloque *fade-switch* inactivo.

5. **Adaptación Móvil (`< 768px`):** Usar `svh` y `aspect-ratio`; simplificar pistas `vh` excesivas y desactivar *parallax* agresivo.

### 5.2. Patrones Cinemáticos Reutilizables

* **Galería Zoom + Parallax:** Wrapper centrado (`transform-origin: center`) con escala progresiva y desplazamiento vertical diferenciado en columnas laterales.

* **Fade-Switches Sincronizados:** Bloques apilados en un mismo `sticky` que alternan opacidad por rangos porcentuales (`0%–33%`, `33%–66%`, `66%–100%`) junto con `pointer-events-none` en los inactivos.

* **Carrusel Infinito (*Infinite Marquee*) en CSS Puro:** Para barras de logos monocromáticos o prueba social. Animado exclusivamente con `@keyframes` + `translateX` sobre pista duplicada (`aria-hidden="true"` en la copia), con `animation-play-state: paused` en `:hover` y animación detenida en `prefers-reduced-motion`.

* **Modelos 3D Opcionales (`.glb` / `.gltf`):** Implementar **únicamente** si el usuario entrega un archivo real en `/public/models/`. Carga diferida obligatoria con `next/dynamic(..., { ssr: false })` (o `React.lazy` + `Suspense` en Nivel 1 con Vite), *fallback* visual `TODO` si el archivo no existe y reemplazo por imagen estática ligera en móvil (`< 768px`).

* **Oclusión por Capas (Sujeto sobre Tipografía — Arquetipos 1, 5 y 6 de `01-definitivo.md`):** Encapsula el Hero en su propio contexto de apilamiento (`position: relative; isolation: isolate`) para que sus capas internas nunca compitan con el `z-index` global del Banner de Cookies ni modales. Respeta esta jerarquía estricta: fondo/textura (`z-0`) → titular gigante `H1` (`z-10`) → sujeto recortado con canal alfa (`.webp`/`.png`) o modelo 3D (`z-20`, con `pointer-events-none` para no interceptar clics ni selección) → subtítulo, CTA y micro-HUD interno del Hero (`z-30`). Toda barra de navegación `fixed` o `sticky` debe montarse fuera del Hero aislado (a nivel de layout global, con `z-index` inferior al Banner de Cookies y modales) para que las secciones siguientes no la cubran al hacer scroll; solo un header `absolute` no persistente puede vivir en `z-30` dentro del Hero. *Legibilidad y SEO:* el recorte no debe cubrir más de ~20–25% de los caracteres del `H1`, manteniendo el texto completo y semántico en un único `H1`. En móvil (`< 768px`), reduce la escala o apila verticalmente si el recorte compromete la lectura o tapa el CTA.

* **Texturas Animadas, Partículas y WebGL Ligero:** Para fondos oscuros con trama de puntos tipo panel LED o grano fino, prioriza **CSS puro** (ej. `radial-gradient` o textura local ligera) en lugar de bucles JavaScript. Si un proyecto Perfil B o C utiliza partículas en `<canvas>`, *shaders* o WebGL: aplica carga diferida, limita resolución con `Math.min(window.devicePixelRatio, 2)`, pausa automáticamente cuando la pestaña esté oculta (`document.visibilitychange`) o la sección salga del *viewport* (`IntersectionObserver`), detén la animación bajo `prefers-reduced-motion` y reemplaza el efecto por una textura o imagen estática en móvil (`< 768px`) para proteger batería y fluidez.

* **Controles Ambientales (Pausa y Sonido Opcional):** El audio ambiental debe iniciar **siempre apagado/silenciado** (prohibido el *autoplay* con sonido). Solo puede activarse tras un clic explícito del usuario mediante un botón visible con `aria-pressed` dinámico y `aria-label` descriptivo (ej. *"Activar sonido ambiental"* / *"Silenciar sonido ambiental"*), y únicamente si existe un archivo físico real en `/public/audio/...`. Para bucles visuales continuos o fondos animados decorativos en el Hero, incluye un control discreto de pausa/reproducción (`aria-pressed` y `aria-label`) que inicie pausado cuando esté activo `prefers-reduced-motion`.

### 5.3. Puente de Continuidad hacia Conversión

Al salir de una escena cinemática `sticky`, evita cortes bruscos hacia bloques funcionales (cotizaciones, reservas, catálogo o carrito):

1. Cierra la escena con un bloque de transición limpio (margen respirable y fondo sólido de la paleta base) que recupere el flujo normal del documento.

2. Mantén el **CTA principal siempre accesible** (en el Hero, en la barra de navegación fija o en el cierre inmediato de la escena) para que el usuario nunca deba recorrer `400vh` para convertir.

### 5.4. Header Dinámico y Orientación de Navegación

* **Transición de Header:** En Heroes *full-bleed*, el header inicia transparente y transiciona suavemente a una superficie sólida/compacta tras superar un umbral de scroll (ej. `> 60px`). En Perfiles B y C, puede ocultarse al bajar y reaparecer al subir (*smart sticky header*) sin ocultar nunca el acceso rápido al CTA principal.

* **Orientación:** Implementa estado activo en los enlaces de navegación según la sección visible (vía `IntersectionObserver`) y, opcionalmente en páginas largas, una barra sutil de progreso de scroll animada exclusivamente con `scaleX` sobre `transform`.

* **Riel Lateral de Capítulos (`01–05`) y Micro-HUD Editorial:** En lanzamientos o experiencias largas de escritorio (`>= 1024px`), se permite un indicador vertical discreto de capítulos sincronizado con `IntersectionObserver`, navegable mediante `lenis.scrollTo()` (o ancla nativa si no hay Lenis), con `aria-current="location"` en el ítem activo y oculto o compactado por debajo de `1024px` (tablet y móvil) para no restar ancho de lectura. Todo micro-HUD puramente decorativo (fichas de esquina o indicador pasivo de scroll) debe llevar `pointer-events-none` y mantenerse subordinado al punto focal único.

## 6. Ingeniería de Rendimiento y Protección del LCP

### 6.1. Prohibición de `<video>` Ligado al Scroll

Queda **prohibido** controlar `video.currentTime` con el scroll (la compresión inter-frame bloquea el hilo principal y genera tirones).

### 6.2. Secuencias WebP en `<canvas>` con Protección del LCP (Regla de los 3 Segundos)

* **Prohibido usar preloaders bloqueantes en pantalla completa.**

* **Renderizado inmediato (LCP):** Muestra `frame-001.webp` de inmediato como imagen estática prioritaria (`<Image priority ... />` [o `<img fetchpriority="high">` con dimensiones explícitas en Nivel 1 con Vite/HTML] o poster visible) para garantizar el LCP y la propuesta *Above the Fold* en menos de 3 segundos.

* **Precarga progresiva en segundo plano:** Carga los frames restantes de forma asíncrona en segundo plano y activa el *scrubbing* en `<canvas>` (`ctx.drawImage()` vía `requestAnimationFrame`) solo cuando el buffer esté listo. Los frames deben estar comprimidos en WebP manteniendo un peso total acotado (evitando decenas de MB innecesarios), y al desmontar el componente libera siempre memoria y cancela cargas pendientes: si precargas con `fetch(url, { signal })` + `createImageBitmap(blob)`, aborta vía `AbortController` y ejecuta `bitmap.close()` en el cleanup; si utilizas `new Image()`, anula los callbacks pendientes y limpia `img.src = ''` y sus referencias.

* **Calidad visual y recorte responsivo en `<canvas>`:** Escala obligatoriamente el contexto por `Math.min(window.devicePixelRatio, 2)` (evitando imágenes borrosas en pantallas Retina sin sobrecargar la GPU) y calcula el recorte proporcional equivalente a `object-fit: cover`, actualizándolo en eventos `resize`.

### 6.3. Reglas de GPU

* Anima **exclusivamente `transform` y `opacity`** en scroll (prohibido animar `top`, `left`, `width`, `height` o `margin`).

* Aplica `will-change: transform` solo en elementos activamente transformados, nunca de forma global.

## 7. Contrato de Entrada para la IA y Fallbacks Seguros

Cuando un proyecto requiera secuencias cinemáticas, modelos 3D, recortes para oclusión o audio ambiental (principalmente en Perfil C, o en Perfiles A/B cuando corresponda), la IA debe validar este contrato antes de generar código:

* **Secuencias de Imágenes:** Ruta exacta en `/public/sequences/[escena]/`, cantidad total de frames (ej. `60`) y patrón de nomenclatura (ej. `frame-001.webp`).

* **Modelos 3D:** Ruta exacta en `/public/models/[modelo].glb` (o `.gltf`) y textura/poster estático de respaldo para móvil.

* **Recortes para Oclusión:** Ruta exacta en `/public/images/[sujeto]-cutout.webp` (o `.png` con canal alfa transparente).

* **Audio Ambiental (opcional):** Ruta exacta en `/public/audio/[pista].mp3` (u `.ogg`).

* **Regla de Fallback Seguro (Cero Errores de Build):** Si el usuario **aún no ha entregado** los archivos físicos en `/public/sequences/` o `/public/models/`, la IA **NO** debe inventar rutas ni instanciar loaders rotos. En su lugar, debe construir la estructura completa de la sección usando un contenedor limpio con `aspect-ratio`, paleta coherente, animación estructural base y un comentario `TODO` indicando la ruta exacta donde el usuario debe depositar los assets. Si falta el recorte con canal alfa, renderiza el Hero en composición estándar sin oclusión (o con placeholder `TODO` si también falta la foto base); si no existe pista física de audio, **omite** el botón de sonido en la interfaz (nunca dejes un botón muerto). Los visuales conceptuales autorizados y guardados en `/public/images/generated/...` (según `01-definitivo.md`) sí cuentan como archivos físicos existentes, mientras que fotos, secuencias y modelos reales del negocio nunca deben inventarse.

## 8. Checklist de Verificación (Integrado a la Fase 4 de 01-definitivo.md)

Antes de cerrar cualquier entrega, verifica en el código:

- [ ] `- Perfil de Dinamismo: [A / B / C]` declarado en la Sección 1 de `docs/PLANO.md` y coherente con el rubro.
- [ ] `app/layout.tsx` y `app/page.tsx` permanecen como Server Components (animaciones aisladas en islas `'use client'`) *(en Next.js; N/A en Nivel 1 con Vite/HTML)*.
- [ ] `/admin/dashboard`, `/gracias`, `/checkout` y rutas de autenticación (`/login`, `/registro`, `/auth/**`) si existen, libres de Lenis y de animaciones invasivas, y Lenis no instanciado bajo `prefers-reduced-motion: reduce`.
- [ ] Ninguna estructura del catálogo de 11 layouts se repite dos veces seguidas y existe afinidad verificada con los **6 arquetipos** de `01-definitivo.md` (incluidas la variante *Estudio Monocromático Saturado* y *Atmosférico Luminoso* si aplica).
- [ ] Cero *Text Splitting* dentro de botones/CTAs; `pointer-events-none` en capas decorativas y en bloques *fade-switch* con `opacity: 0`; `data-lenis-prevent` + `z-index` superior en Banner de Cookies y modales.
- [ ] Si se usa **oclusión por capas** (arquetipos 1, 5 o 6): `isolation: isolate` en el Hero, jerarquía `z-0` a `z-30`, `pointer-events-none` en el recorte, texto `H1` íntegro con legibilidad conservada, adaptación en `< 768px` y navegación `fixed`/`sticky` montada fuera del Hero aislado.
- [ ] Si se usan **texturas/partículas/WebGL**: preferencia por CSS puro en tramas/grano; WebGL/`<canvas>` con carga diferida, `dpr` tope `2`, pausa en `visibilitychange` y fuera de *viewport*, y fallback estático en `< 768px`.
- [ ] Si se incluyen **controles ambientales**: audio siempre apagado por defecto respaldado por archivo físico real en `/public/audio/...` (omitir botón si no existe), y toggles de pausa/sonido con `aria-pressed` y `aria-label` dinámicos.
- [ ] Si se usa **riel lateral de capítulos (`01–05`)**: `aria-current="location"` en el capítulo activo, navegación coordinada con Lenis/anclas, oculto o compactado en `< 1024px` y `pointer-events-none` en micro-HUD decorativo.
- [ ] Ciclo de vida limpio en GSAP/Lenis (`useGSAP` / `gsap.context().revert()`, `gsap.matchMedia()`, desuscripción de `gsap.ticker`, `lenis.destroy()` y `ScrollTrigger.refresh()` tras cambios de altura del DOM).
- [ ] Uso obligatorio de `overflow-x: clip` en ancestros de escenas `sticky` (cero `overflow: hidden`) y `scroll-margin-top` en destinos de anclas (`#seccion`).
- [ ] Protección del LCP en secuencias `<canvas>` (`frame-001.webp` inmediato, `fetchpriority="high"` en Vite/HTML si aplica, cero preloaders bloqueantes), peso total WebP acotado, cleanup seguro al desmontar (`AbortController` + `bitmap.close()` o limpieza de callbacks/`src` en `new Image()`), soporte `Math.min(window.devicePixelRatio, 2)` + recorte `object-fit: cover` en `resize` (si aplica) y `next/dynamic(..., { ssr: false })` (o `React.lazy` + `Suspense` en Vite) en modelos 3D reales.
- [ ] Respeto estricto a `prefers-reduced-motion` (incluyendo *marquee* CSS), solo `transform`/`opacity` en scroll y adaptación móvil (`svh`, `aspect-ratio`, sin *parallax* pesado en `< 768px`).