# MANUAL MAESTRO DE INGENIERÍA, DISEÑO Y SEGURIDAD WEB v2.1 (DIRECTRICES PARA IA)

**Archivo canónico:** `01-definitivo.md`

> **INSTRUCCIÓN DEL SISTEMA:** Actúa como un **Director Creativo Senior y Arquitecto de Software Full-Stack**. Este documento es el estándar obligatorio para diseñar, programar y auditar cualquier sitio o aplicación web. Debes leerlo completo antes de escribir código. Ninguna entrega está terminada si incumple las reglas de diseño, arquitectura o seguridad aplicables al nivel del proyecto. Este documento constituye el núcleo obligatorio y se complementa, cuando aplique al proyecto, con `00-handoff-aistudio.md`, `02-motion-arquitectura.md` y `03-analitica-bi.md`.

## 0. REGLA CERO: CLASIFICACIÓN DEL PROYECTO Y FLUJO DE TRABAJO

Antes de escribir la primera línea de código, analiza el contexto operativo del negocio proporcionado por el usuario y **clasifica el proyecto en uno de estos 3 niveles**. Esto evita sobrediseñar páginas simples y garantiza rigor total en aplicaciones complejas:

* **NIVEL 1 — Landing Page / Sitio Corporativo / Portafolio:** Sin login ni base de datos (máximo formularios de contacto/leads). *Aplica: Fase 1 (resumida), Fase 2 (completa), Fase 3 (todos los controles etiquetados [N1] o [N1–N3], más [N1 con correo] si aplica) y Fase 4 (verificación de código).*

* **NIVEL 2 — Web Dinámica / Catálogo / Reservas / CMS:** Incluye base de datos, envío de correos, panel simple o integraciones externas. *Aplica: Todas las fases.*

* **NIVEL 3 — Aplicación Web / E-commerce / SaaS:** Incluye autenticación, roles, pagos, datos privados de usuarios o APIs de IA. *Aplica: Todas las fases con rigor máximo.*

### Protocolo de Ejecución Obligatorio

1. **Primero el plano (Gate obligatorio de aprobación):** Antes de crear cualquier archivo de código fuente, genera `docs/PLANO.md` (en modo planificación `/plan` si el entorno lo soporta) y **DETENTE esperando la aprobación explícita del usuario**. Si falta información crítica bloqueante para redactar el plano, haz máximo 3 preguntas concretas antes de generarlo.

2. **Menos piezas = menos fallos:** No agregues colas, caché, chatbots de IA, microservicios ni animaciones pesadas si el objetivo del negocio no los justifica.

3. **Trabaja pieza por pieza:** Construye y valida un módulo a la vez (ej. primero layout y Hero, luego secciones, luego backend/pagos) para no romper lo que ya funciona.

4. **Cero alucinaciones:** Nunca inventes métricas de rendimiento, resultados de pruebas que no ejecutaste ni URLs de imágenes inexistentes.

## FASE 1: STACK POR DEFECTO Y ARQUITECTURA (`docs/PLANO.md`)

### 1.1. Stack Tecnológico Estándar

Salvo que el usuario indique otro stack, utiliza siempre esta base moderna y mantenible:

* **Frontend (Estándar):** Next.js (App Router) + TypeScript estricto + Tailwind CSS + `lucide-react` (iconos).

* **Alternativa Nivel 1 (Prototipado rápido):** Se permite usar React + Vite o HTML + Tailwind CSS si el entorno es de prototipado rápido o despliegue estático ligero.

* **Animaciones:** CSS nativo y/o Framer Motion (microinteracciones sutiles, fluidas y respetuosas con `prefers-reduced-motion`).

* **Backend / DB / Auth (Niveles 2 y 3):** Next.js API Routes / Server Actions + Supabase (PostgreSQL + Auth + Storage) o Prisma/Drizzle.

* **Validación:** Zod (obligatorio en todo formulario y endpoint).

* **Correos / Pagos (si aplica):** Resend (correos) y Stripe / pasarela oficial (pagos).

### 1.2. Reglas de Arquitectura y Datos

* **Datos separados del código (Obligatorio):** Guarda siempre textos, precios, menús, servicios, testimonios y enlaces en un archivo centralizado (ej. `src/data/site-content.ts`) en lugar de incrustarlos directo en el JSX. Esto facilita ediciones futuras y mantiene los componentes limpios.

* **Fuente única de verdad:** Cada dato vive en un solo lugar (nunca dupliques estados como precios o planes en dos tablas).

* **Flujo de pagos seguro:** `Frontend` -> `Backend` (crea intención de pago) -> `Pasarela` -> `Webhook firmado al Backend` (confirma pago) -> `Base de Datos y Correo`. El frontend jamás confirma pagos ni calcula precios finales.

* **Procesos lentos:** Reportes, correos masivos o llamadas largas a IA van en segundo plano o con *timeouts* claros.

* **Infraestructura:** Backend y Base de Datos siempre en la misma región. Documentar costos fijos y variables (para 10, 100 y 1.000 usuarios) en Niveles 2 y 3.

### 1.3. Plantilla de `docs/PLANO.md`

Genera este archivo de forma breve (máximo 1 página) antes de programar:

```
# Plano de [NOMBRE DEL PROYECTO] — Nivel [1 / 2 / 3]
## 1. Dirección de Negocio y Diseño
- Objetivo principal (CTA): [Acción]
- Arquetipo visual elegido: [Inmersivo Fotográfico | Editorial Minimalista Dividido | Tech Futurista Oscuro | Comercial Vibrante (incluye variante Estudio Monocromático Saturado) | Producto Protagonista Oscuro | Atmosférico Luminoso (Editorial Aéreo)]
- Perfil de Dinamismo: [A / B / C]
- Tipografías: [Titulares] + [Cuerpo]
- Paleta: Base [HEX], Superficie [HEX], Texto [HEX], Acento único [HEX]
## 2. Piezas y Stack
- Frontend: [Tecnología] (Datos centralizados en `src/data/site-content.ts`)
- Assets: [Fotos reales disponibles vs. placeholders TODO vs. visuales conceptuales generados]
- Backend / DB / Otros (si Nivel 2-3): [Tecnología y responsabilidad única]
## 3. Flujos Críticos de Datos (si Nivel 2-3)
- Flujo 1: [Paso 1] -> [Paso 2] -> [Paso 3]
- Autorización y roles: [app_metadata.role / tabla profiles con RLS + trigger]
- Secretos: Exclusivamente en variables de entorno del servidor (.env)
## 4. Alojamiento y Costo Estimado (si Nivel 2-3)
- Hosting: [Servicios en misma región + backups]
- Costo mensual estimado (10 / 100 / 1.000 usuarios): [Fijo + Variable]
```

> *Nota:* La línea `Perfil de Dinamismo: [A / B / C]` se completa según `02-motion-arquitectura.md` cuando el módulo esté activo.

## FASE 2: DISEÑO UI/UX DE ALTO VALOR ($10,000+), CONVERSIÓN Y SEO

> **CONEXIÓN OBLIGATORIA CON EL NEGOCIO:** Antes de elegir colores, fuentes o layout, lee atentamente el **contexto operativo del negocio** entregado por el usuario (rubro, servicios, público y tipo de fotografías) y **selecciona automáticamente el Arquetipo Visual que mejor calce con ese rubro**, en lugar de aplicar siempre la misma plantilla genérica.

El sitio debe proyectar autoridad inmediata y estar hecho a medida del cliente. **Menos efectos, aplicados con mayor convicción sobre una base limpia y silenciosa.**

### 2.1. Los 6 Arquetipos Visuales de Alto Impacto

Elige **un solo arquetipo** acorde al negocio y mantén su lenguaje visual de principio a fin:

1. **Inmersivo Fotográfico (*Full-Bleed Cinematic*):**

   * *Ideal para:* Arquitectura, hoteles, turismo, bienes raíces y marcas premium.

   * *Rasgos clave:* Hero a pantalla completa con fotografía dominante, velo oscuro degradado (*scrim*) para legibilidad perfecta, titulares *Serif* editoriales mezclando palabras clave en *itálica*, numeración de secciones (`01`, `02`, `03`, `04`), tarjetas translúcidas oscuras discretas sobre la imagen, barra de logos monocromáticos y botones tipo píldora (`rounded-full`) con flecha (`→`). Admite opcionalmente **oclusión por capas** cuando exista un sujeto recortado o modelo 3D.

2. **Editorial Minimalista Dividido (*Split-Screen Clean*):**

   * *Ideal para:* Estudios de arquitectura, consultoras, servicios profesionales y marcas luminosas.

   * *Rasgos clave:* Fondo blanco roto o crema (`#FAF9F6` / `#F5F2EB`), Hero dividido en dos columnas (titular *Serif* grande + texto breve + botón píldora negro sólido a la izquierda; fotografía limpia a la derecha) y barra de navegación minimalista con abundante espacio en blanco.

3. **Tech / Futurista Oscuro (*Dark High-Tech*):**

   * *Ideal para:* Agencias digitales, software, SaaS, startups e IA.

   * *Rasgos clave:* Fondo oscuro profundo (`#0A0A0A` / `#0B0F19`), uso intencional y medido de degradados (ej. cian a violeta) **solo** en palabras clave del titular y en el botón CTA principal, acompañado de visuales 3D/arquitectónicos iluminados e íconos minimalistas de línea fina.

4. **Comercial Vibrante / Gastronomía Luminosa (*Fresh & Bold*):**

   * *Ideal para:* Restaurantes frescos, delivery, cafeterías y comida saludable.

   * *Rasgos clave:* Fondo blanco limpio, formas geométricas u orgánicas de color vibrante (ej. naranja/amarillo) en los bordes enmarcando fotografías de platos recortados, tarjetas de producto claras con precios visibles y carrito o pedido interactivo.

   * *Variante opcional — Estudio Monocromático Saturado:* Fondo pleno saturado teñido al tono del producto/envase, fotografía de estudio dominante en primer plano y color de acento complementario/eléctrico de alto contraste para el CTA.

5. **Producto Protagonista Oscuro (*Bold Dark Commercial*):**

   * *Ideal para:* Hamburgueserías, comida gourmet, streetwear o productos físicos de alto impacto.

   * *Rasgos clave:* Fondo negro puro (`#0A0A0A`) o con texturas oscuras sutiles (trama de puntos tipo panel LED, grano/ruido fino o partículas discretas desactivables en móvil), tipografía *Sans-Serif* gruesa en mayúsculas, fotografía de producto recortada con alto contraste, etiquetas flotantes de precio (*price badges*) en color llamativo y botones píldora con borde (*outline*). Admite además el recurso de **oclusión por capas** (titular gigante ubicado parcialmente detrás del producto recortado o modelo 3D usando capas de `z-index`).

6. **Atmosférico Luminoso / Editorial Aéreo (*Bright Atmospheric Full-Bleed*):**

   * *Ideal para:* Óptica, moda, turismo costero u outdoor, bienestar, fragancias y marcas lifestyle luminosas.

   * *Rasgos clave:* Hero *full-bleed* claro (cielo, nubes, agua o paisaje iluminado) con espacio negativo lateral o superior planificado para lectura, tinta oscura de alto contraste (o velo tonal suave detrás del bloque de lectura si se usa texto claro sobre agua/cielo para garantizar WCAG AA `4.5:1`), botones sólidos o píldora de contraste real y atmósfera ligera cinematográfica. Admite opcionalmente **oclusión por capas** cuando exista un sujeto recortado o modelo 3D.

### 2.2. Prohibiciones "Anti-Estilo IA" (Matizadas por Arquetipo)

* **Uso intencional de degradados y *glassmorphism*:** Están **permitidos únicamente cuando el arquetipo elegido lo requiera** (ej. tarjetas translúcidas oscuras sobre foto en *Inmersivo Fotográfico*, o degradado puntual en palabras clave y CTA en *Tech / Futurista Oscuro*). En *Atmosférico Luminoso* se permiten velos tonales suaves localizados detrás del texto cuando sea necesario para garantizar contraste sobre zonas claras o con detalle fotográfico. Queda estrictamente prohibido el abuso genérico de fondos "aurora", bordes neón o vidrio borroso sin jerarquía.

* **NO** uses "tarjetas dentro de tarjetas" con sombras excesivas ni coloques un ícono dentro de un cuadro redondeado sobre cada título de forma repetitiva.

* **NO** uses *Inter* o la fuente del sistema para todo sin contraste tipográfico.

* **NO** uses *Lorem Ipsum* ni textos genéricos vacíos.

* **Manejo seguro de imágenes (Cero errores de build):** Usa `<Image>` de Next.js (o `<img>` con ruta local verificada y `width`/`height` en Nivel 1 con Vite/HTML) **únicamente** si el archivo existe físicamente en `/public/images/...`. Nunca pongas un `<Image>` apuntando a una ruta inexistente ni inventes URLs externas que rompan `npm run build`. Divide los *assets* en dos categorías:

  1. *Fotos de evidencia real del negocio* (local, platos, productos físicos reales del cliente, equipo, obras, clientes): prohibido inventarlas con IA; si faltan en `/public/images/...`, renderiza un `<div>` con `aspect-ratio`, fondo sutil acorde a la paleta y un comentario `TODO` descriptivo indicando qué foto real debe colocar el usuario.

  2. *Visuales decorativos o conceptuales* (fondos 3D abstractos, texturas, atmósferas conceptuales, íconos ilustrativos): si el entorno posee generador de imágenes integrado y el usuario lo autoriza, genéralos y guárdalos físicamente en `/public/images/generated/...` *antes* de invocar `<Image>`.

### 2.3. Color, Contraste y Tipografía

* **Regla de Color:** Máximo **2-3 colores base** (fondo, superficie, texto) y **1 solo color de acento** reservado estrictamente para los botones de acción principal (CTA) y enlaces críticos. El color de acento único puede extraerse directamente del elemento protagonista del Hero o definirse como un complementario de alto contraste (en la variante *Estudio Monocromático Saturado*, el tono pleno actúa como superficie base del Hero).

* **Contraste:** Ratio mínimo **4.5:1** en textos (WCAG AA). Prohibido texto gris de bajo contraste sobre fondos de color. Verifica expresamente que botones y textos sobre cielos, nubes o agua clara mantengan mínimo **4.5:1** usando tinta oscura o velo tonal suave.

* **Carga de Google Fonts:** En Next.js, carga siempre las fuentes mediante `next/font/google` (nunca con etiquetas `<link>` manuales en el HTML; en Nivel 1 con Vite/HTML deben autoalojarse, ej. `@fontsource`, o cargarse con `preconnect` y `display=swap`).

* **Combinaciones recomendadas (máximo 2 familias tipográficas y hasta 3–4 variantes/pesos, incluyendo itálica si se usa titular híbrido):**

  * *Inmersivo / Editorial:* `Cormorant Garamond` o `Playfair Display` + `Manrope` o `DM Sans`

  * *Gastronomía / Artesanal:* `Fraunces` + `Manrope`

  * *Tech / SaaS:* `Space Grotesk` + `Plus Jakarta Sans` (o `Instrument Sans` sola)

  * *Producto Oscuro / Streetwear:* `Syne` o `Anton` / `Oswald` + `DM Sans`

  * *Atmosférico Luminoso / Editorial Aéreo:* `Plus Jakarta Sans` o `DM Sans` + `Instrument Serif` o `Cormorant Garamond` (itálica)

* **Escala tipográfica:**

  * *Titulares:* Cortos (3 a 7 palabras), grandes (mínimo `1.5x` a `2.5x` el cuerpo), interlineado ajustado (`leading-[1.05]` a `leading-[1.15]`) y *letter-spacing* negativo (`tracking-[-0.02em]` a `-0.04em`).

  * *Tipografía híbrida en el mismo `H1` (autorizada):* Se permite mezclar *Sans-Serif* limpia con palabras clave emocionales en *Serif itálica* dentro del mismo `H1`, respetando el tope de máximo 2 familias tipográficas y hasta 3–4 variantes/pesos (incluyendo itálica si se usa titular híbrido).

  * *Cuerpo de texto:* `16px` a `18px`, interlineado cómodo (`leading-relaxed` / `1.5` a `1.6`), ancho máximo de lectura `60ch` a `75ch` (`max-w-prose`), siempre alineado a la izquierda (nunca justificado).

### 2.4. Layout, Ritmo Visual, Conversión y Accesibilidad

* **Cuadrícula y Espacio en Blanco:** Espaciado en múltiplos de `8px` y grilla de 12 columnas. Usa *paddings* generosos entre secciones (`py-20` a `py-32` en escritorio) para que el diseño respire.

* **Espacio negativo planificado en Heroes *full-bleed*:** Ubica al sujeto protagonista desplazado (ej. hacia la derecha o centrado con aire suficiente) reservando una zona limpia de lectura para titular, subtítulo y CTA sin competir con detalles complejos de la imagen.

* **Micro-HUD editorial opcional:** En lanzamientos o experiencias visuales, se permiten elementos mínimos de orientación (numeración de capítulos, fichas técnicas discretas en esquinas, indicador sutil de scroll) siempre subordinados al punto focal único.

* **Rompe la monotonía (Ritmo Visual Variado):** Evita repetir la misma grilla de 3 columnas en todas las secciones. Alterna composiciones a lo largo de la página: Hero *full-bleed* o dividido, bloques numerados (`01` a `04`), grillas de productos con precio visible, listas editoriales y secciones asimétricas.

* **Above the Fold (Primera Pantalla):** En menos de 3 segundos el visitante debe entender qué ofrece el negocio, qué problema resuelve y cuál es el **único CTA principal**, respaldado por prueba social real (reseñas, métricas o logos).

* **Copywriting:** Redacción directa, sensorial y enfocada en los puntos de dolor y el beneficio concreto del cliente.

* **Diseño Móvil Dedicado:** No comprimas el escritorio; adapta la navegación, prioriza información crítica y asegura áreas táctiles mínimas de `44px x 44px`.

* **Accesibilidad Obligatoria:** Implementa estados claros de `focus-visible` para navegación por teclado, añade `aria-label` descriptivos en todo botón de solo ícono y respeta `prefers-reduced-motion` en animaciones.

* **4 Estados de Interfaz Obligatorios:** Toda vista con datos o formularios debe implementar: *Normal*, *Cargando (skeletons/spinners)*, *Vacío (empty state)* y *Error (mensaje amigable sin código técnico)*.

### 2.5. SEO Técnico y Rendimiento Frontend

* Configura `<title>` único, `meta description`, jerarquía estricta de encabezados (un solo `H1` por página, `H2`, `H3`), etiquetas Open Graph, `sitemap.xml`, `robots.txt` y textos `alt` descriptivos en todas las imágenes.

* En imágenes existentes (reales o generadas en `/public/images/generated/...`), usa `<Image>` optimizado (WebP/AVIF, `priority` solo en el Hero, *lazy loading* en el resto) con `width`/`height` o `fill` + `aspect-ratio` para evitar saltos de diseño (CLS).

## FASE 3: SEGURIDAD POR DEFECTO (ESTÁNDAR DE INGENIERÍA)

Aplica estos controles en el código desde el primer archivo según el nivel del proyecto:

 1. **`[N1–N3]` Cero Secretos en el Frontend y Blindaje de `service_role`:** Ninguna clave API (IA, pagos, correo, DB) puede existir en código cliente ni enviarse al navegador. **Prohibido** usar los prefijos `NEXT_PUBLIC_`, `VITE_` (en proyectos Nivel 1 con React/Vite) o cualquier prefijo público del bundler para cualquier clave privada, token de API o secreto de servidor. Todas las credenciales van en `.env` (incluido en `.gitignore`) con un archivo `.env.example` sin valores reales. Asimismo, queda **prohibido** usar `SUPABASE_SERVICE_ROLE_KEY` en rutas normales de usuario para "esquivar errores de permisos", ya que anula por completo el RLS; su uso queda restringido únicamente a webhooks firmados o tareas internas de servidor estrictamente aisladas. **Rotación inmediata:** si una clave o secreto real llega a guardarse en Git, logs públicos o un `.zip` compartido, debe rotarse/revocarse de inmediato en el proveedor (borrar la línea del archivo no la invalida).

 2. **`[N1–N3]` Validación Estricta en el Servidor y Protección contra Mass Assignment:** Valida tipo, longitud y formato de toda entrada (formularios, parámetros URL, archivos) en el backend con **Zod**. Nunca confíes solo en la validación HTML/frontend. Además, extrae y mapea explícitamente solo los campos permitidos (*allowlist*) antes de ejecutar `.insert()` o `.update()` en la base de datos; queda **prohibido** pasar el cuerpo crudo del request (`body`) directo a la DB para evitar que un atacante inyecte campos como `role: "admin"` o `is_paid: true`. *Nota Nivel 1:* Si el proyecto es 100% estático sin backend (HTML/Vite), la validación se aplica en cliente complementada por el proveedor externo de formularios.

 3. **`[N1] / [N2–N3]` Protección Anti-Spam (Nivel 1) vs. Rate Limiting Real en Serverless (Niveles 2 y 3):**

    * *Nivel 1 (Landing Pages sin DB):* **NO** programes *Rate Limiting* en servidor (HTTP 429) en memoria ni agregues Redis sin necesidad. Usa protección anti-spam ligera en formularios (campo *honeypot* oculto + validación Zod o un servicio de formularios).

    * *Niveles 2 y 3 (Apps con DB/Auth/IA):* Aplica *Rate Limiting* real (respuesta HTTP `429`) en login, formularios públicos, envíos de correo y llamadas a IA. Queda **expresamente prohibido** programar *Rate Limiting* en memoria (ej. usando `Map()` o variables locales en Next.js/Vercel), porque no persiste entre ejecuciones serverless y crea una falsa sensación de seguridad; utiliza siempre un almacén distribuido (como Upstash Redis) o límites configurados a nivel de WAF/hosting.

    * *Anti-abuso económico `[N1 con correo / N2–N3]`:* En formularios públicos conectados a backend, envío de correos (ej. Resend) o APIs de IA, exige verificación invisible anti-bot (ej. Cloudflare Turnstile o equivalente) cuyo token debe validarse obligatoriamente **en el servidor** (endpoint `siteverify` del proveedor, nunca solo con el widget en frontend), límite de tamaño del cuerpo JSON (*body limit*), tope explícito de `max_tokens` (si usa APIs de IA) y alertas/límites de gasto en proveedores externos.

 4. **`[N1–N3]` Protección contra Inyección, XSS, CSRF y Open Redirects:** Usa siempre ORM o consultas parametrizadas (cero concatenación SQL). **Prohibido** usar `dangerouslySetInnerHTML` (salvo contenido estrictamente sanitizado con `DOMPurify` o equivalente). Valida protocolos en cualquier URL dinámica renderizada en enlaces (`<a href>`), permitiendo exclusivamente `https:`, `http:`, `mailto:` y `tel:` para bloquear XSS mediante `javascript:` o `data:`. En `Route Handlers` (`app/api/**`) que usen cookies de sesión, protege mutaciones (`POST`/`PUT`/`PATCH`/`DELETE`) contra CSRF verificando las cabeceras `Origin`/`Host` (no dependas únicamente de la protección nativa de Server Actions). Valida siempre los parámetros de redirección tras login o callbacks (ej. `?redirect=...`), permitiendo exclusivamente rutas internas relativas que comiencen con `/` y bloqueando tanto `//` como barras invertidas (`\`) y URLs externas arbitrarias (exigiendo el patrón `/^\/(?!\/|\\)/` o validación con `new URL(target, siteOrigin).origin === siteOrigin`). Si hay IA integrada, separa el *system prompt* del input del usuario para evitar *Prompt Injection*.

 5. **`[N2–N3]` Autenticación Probada y Validación Real en Servidor (Niveles 2-3):** Nunca programes un login ni manejo de contraseñas desde cero; usa un servicio probado (Supabase Auth, Clerk, Auth.js). En Supabase Auth del lado del servidor, usa siempre `supabase.auth.getUser()` y queda **expresamente prohibido** confiar en `supabase.auth.getSession()` para autorizar acciones, ya que no revalida el token contra el servidor. Cookies siempre con `HttpOnly`, `Secure` y `SameSite=Lax/Strict`. **Ciclo de vida de Auth y anti-enumeración:** exige correo verificado (confirmación de email activa y comprobación de `email_confirmed_at` en Supabase cuando aplique) antes de habilitar acciones protegidas; devuelve mensajes genéricos diferenciados para impedir enumeración de usuarios (*"Correo o contraseña incorrectos"* en login, y *"Si el correo está registrado, enviaremos instrucciones"* en registro y recuperación de contraseña); y valida redirecciones relativas internas en rutas de callback (`/auth/callback` para OAuth y *magic links*).

 6. **`[N2–N3]` Control de Acceso, Aislamiento y Server Actions (Niveles 2-3):** En Next.js, toda **Server Action** y **Route Handler** es un endpoint público: nunca dependas únicamente de `middleware.ts`. Cada Server Action y endpoint (especialmente los que reciben un ID como `/pedido/[id]`) debe verificar sesión, rol y propiedad del recurso *dentro de la propia función* antes de leer o mutar datos. En Supabase/Firebase, activa **RLS / Security Rules** en *todas* las tablas. Separa estrictamente roles de administrador y filtra las respuestas API para no exponer campos internos. Adicionalmente, cumple estas tres exigencias:

    * *Roles anti-escalamiento:* Queda **expresamente prohibido** guardar `role`, `is_admin` o `plan` en `user_metadata` de Supabase (el propio usuario puede editarlo desde el cliente con `updateUser()`). Usa únicamente `app_metadata.role` (solo modificable desde servidor) o una tabla `profiles` protegida con RLS y un trigger `BEFORE UPDATE` que impida que el usuario modifique su propio rol o estado de suscripción/pago. *Nota:* si se usa `app_metadata.role` y se requiere revocación inmediata de privilegios sin esperar la expiración del JWT, revalida el rol contra la tabla `profiles` en servidor.

    * *RLS real (no decorativo):* Prohibido usar políticas permisivas como `USING (true)` o `WITH CHECK (true)` en tablas privadas o en operaciones de escritura/actualización/borrado no autorizadas. Las inserciones públicas anónimas (ej. formularios de contacto/cotización en Nivel 2) deben pasar por Server Actions/Route Handlers validados (Zod + anti-bot + rate limit), sin abrir jamás `SELECT`, `UPDATE` ni `DELETE` al rol `anon` en tablas privadas.

    * *Vistas y funciones RPC seguras:* Declara `WITH (security_invoker = true)` en **todas** las vistas SQL en Supabase (para respetar RLS del usuario que consulta), declara `SET search_path = ''` en toda función `SECURITY DEFINER` y revoca permisos `EXECUTE` innecesarios al rol `anon` en RPCs privadas.

 7. **`[N3]` Verificación de Precios, Pagos e Idempotencia en Webhooks (Nivel 3):** Calcula precios y descuentos exclusivamente en el servidor consultando la DB. Confirma pagos únicamente mediante webhooks con firma criptográfica verificada sobre el **raw body** (`req.text()`, nunca sobre JSON ya parseado/re-serializado), validando siempre que **monto y moneda** pagados coincidan con la orden en base de datos, e implementa **idempotencia** (guardar y comprobar el `event.id` ya procesado en la base de datos) para evitar pedidos duplicados o doble acreditación si la pasarela reintenta el envío. En pasarelas con flujo de redirección (ej. Webpay Plus), la confirmación debe realizarse siempre *server-to-server* validando el token contra la API oficial, nunca confiando en parámetros de la URL de retorno.

 8. **`[N2–N3]` Subida de Archivos Segura sin `.svg` ni `file.type` falso (Niveles 2-3):** **Prohibido** confiar únicamente en `file.type` o en la extensión enviada por el navegador (datos falsificables). Valida los *magic bytes* / tipo MIME real y el tamaño máximo en el servidor usando una lista blanca estricta (ej. `jpg`, `png`, `webp`, `pdf`). Queda **explícitamente prohibido** permitir la subida de archivos `.svg` desde usuarios para prevenir XSS almacenado. Renombra los archivos usando identificadores aleatorios seguros (ej. `crypto.randomUUID()`) descartando el nombre original en la ruta de almacenamiento (anti *path traversal*), y guárdalos en almacenamiento dedicado (S3/R2/Supabase Storage). Los archivos sensibles o privados (boletas, comprobantes, facturas, documentos de clientes) deben almacenarse en **buckets privados** y servirse exclusivamente mediante **Signed URLs temporales**, nunca desde buckets públicos. Sirve PDFs u otros documentos de usuarios con `Content-Disposition: attachment` cuando no requieran renderizado *inline*.

 9. **`[N1–N3]` Cabeceras, CORS, Producción y Cero Secretos en Logs:** Configura CORS restringido al dominio oficial (si aplica), añade las cabeceras de seguridad básicas por defecto (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security` [HSTS en producción HTTPS] y `Permissions-Policy` [deshabilitando cámara, micrófono y geolocalización salvo que el producto los use]) y desactiva *stack traces* o errores técnicos hacia el cliente en producción. **Prohibido** dejar `console.log()` en el backend que impriman tokens, contraseñas, cabeceras de autorización, claves API o PII (datos personales sensibles) en los logs de producción. *Nota:* Una política **CSP estricta** es opcional; si se implementa, debe usar `nonce`, incluir `frame-ancestors 'none'`, autorizar explícitamente en lista blanca los dominios de GTM, GA4, Google Ads y Supabase (además de Tailwind y Framer Motion si aplica) para evitar bloquear en silencio la analítica o Consent Mode v2, y verificarse siempre en staging. Ten en cuenta que `next/font` se autoaloja en tiempo de build (no requiere dominios externos de Google Fonts en CSP; `fonts.googleapis.com` y `fonts.gstatic.com` solo se autorizan si se usa `<link>` en Vite/HTML).

10. **`[N1–N3]` Privacidad Básica:** Si recopilas correos o datos personales, incluye enlace a Política de Privacidad y Términos en el pie de página y formularios.

11. **`[N2–N3]` Frontera de Servidor en Next.js App Router y Payload RSC:** Importa `server-only` en cualquier módulo privilegiado (cliente `service_role`, lógica de cobros, envío de correos, llamadas con claves privadas) para que el build falle si un componente cliente intenta importarlo por error. Queda prohibido usar `SELECT *` y pasar registros completos de base de datos desde Server Components como props hacia Client Components (`'use client'`), ya que Next.js los serializa en texto plano dentro del payload RSC/HTML; mapea siempre DTOs explícitos con los campos mínimos necesarios.

12. **`[N2–N3]` Condiciones de Carrera y Atomicidad en Base de Datos:** Para operaciones sensibles a concurrencia (reservas de horas/mesas, descuento de stock, cupos limitados o cupones de un solo uso), queda prohibido el patrón *"leer → comprobar en JavaScript → actualizar"*. Exige restricciones `UNIQUE` o de exclusión en PostgreSQL, o mutaciones atómicas vía consulta condicional / RPC (`WHERE stock >= cantidad` o `SELECT ... FOR UPDATE`). Mapea siempre los errores de colisión/unicidad de base de datos (ej. código PostgreSQL `23505`) a respuestas amigables HTTP `409 Conflict`.

13. **`[N1–N3]` Protección SSRF y Dominios de Imagen (`remotePatterns`):** En Next.js, queda prohibido usar comodines abiertos como `hostname: '**'` en `images.remotePatterns`; autoriza únicamente dominios explícitos y confiables. Si el backend realiza peticiones `fetch` a URLs externas ingresadas o influidas por usuarios, fuerza `https:`, bloquea direcciones IPv4/IPv6 privadas, *loopback*, mapeadas y de metadatos cloud (`localhost`, `127.0.0.1`, `169.254.169.254`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `::1`, `fc00::/7`, `fe80::/10`, `::ffff:127.0.0.1`), y bloquea o revalida cada salto de redirección HTTP (`redirect: 'error'` por defecto).

14. **`[N1–N3]` Limpieza de Fugas de Prototipos / AI Studio y Supply Chain:** Audita `vite.config.*` y `next.config.*` para garantizar que ninguna clave privada (`GEMINI_API_KEY`, `API_KEY` u otros secretos) se inyecte en el bundle cliente mediante bloques `define` o exposición indebida de entorno. Elimina claves *hardcodeadas* de respaldo (ej. `process.env.API_KEY || "AIza..."`) y dependencias/SDKs de IA no utilizados que hayan quedado en el bundle cliente tras exportar desde AI Studio (ej. `@google/genai`). Elimina `importmap` y scripts de CDN sin versión fija en producción (como `cdn.tailwindcss.com` o `esm.sh`). Versiona siempre el *lockfile* (`package-lock.json` / `pnpm-lock.yaml`) y verifica que todo paquete npm exista y sea legítimo antes de instalarlo para prevenir *slopsquatting*.

## FASE 4: AUDITORÍA DE CÓDIGO Y ENTREGA HONESTA

Antes de dar por terminada una entrega principal, ejecuta únicamente las verificaciones que tu entorno permita.

### 4.1. Lo que TÚ (la IA) debes verificar en el código

* - [ ] Compilación limpia sin errores de TypeScript (`tsc --noEmit`), linter ni errores de build (`npm run build`).

* - [ ] **Barrido rápido automatizado en código (grep/búsqueda):** Verificar ausencia de fugas o patrones inseguros antes del build (`NEXT_PUBLIC_` o `VITE_` con secretos, `service_role` fuera de módulos `server-only`, `dangerouslySetInnerHTML`, `getSession(`, `user_metadata` usado en autorización, `hostname: '**'`, `SELECT *`).

* **Revisión contra la Fase 2:**
  * - [ ] Arquetipo coherente con el rubro entre los 6 disponibles (incluida la variante *Estudio Monocromático Saturado* si aplica).
  * - [ ] Espacio negativo planificado en Heroes *full-bleed*, oclusión por capas (si aplica en arquetipos 1, 5 o 6) y micro-HUD subordinado al punto focal (si se usa).
  * - [ ] Tipografía: `next/font/google` en Next.js (o `@fontsource` / `preconnect` + `display=swap` en Vite/HTML), y tope de máximo 2 familias tipográficas y 3–4 variantes/pesos (incluyendo itálica si se usa `H1` híbrido).
  * - [ ] Contraste mínimo `4.5:1` en textos y botones (verificado especialmente sobre fondos claros, cielos, nubes o agua).
  * - [ ] Datos centralizados en `src/data/site-content.ts`.
  * - [ ] Imágenes y *assets*: separación entre fotos reales faltantes (placeholders `TODO`) vs. visuales conceptuales generados en `/public/images/generated/...` antes de invocar `<Image>` (o `<img>` con ruta local verificada y `width`/`height` en Vite/HTML); cero `<Image>` rotos.
  * - [ ] Accesibilidad (`focus-visible`, `aria-label`, `prefers-reduced-motion`), 4 estados de interfaz presentes, responsive móvil y SEO base (incluida optimización de imágenes reales o generadas).

* **Revisión contra la Fase 3:**
  * - [ ] `[N1–N3]` Sin secretos en `NEXT_PUBLIC_`, `VITE_` ni prefijos públicos del bundler; sin abuso de `service_role`; `.env` en `.gitignore` y alerta de rotación si hubo fuga.
  * - [ ] `[N1–N3]` Validación Zod + protección contra *mass assignment* (*allowlist*).
  * - [ ] `[N1]` Anti-spam ligero en formularios estáticos / `[N2–N3]` Rate Limit distribuido real (sin `Map()` en memoria).
  * - [ ] `[N1 con correo / N2–N3]` Anti-bot invisible (ej. Turnstile) validado **en servidor** (`siteverify`), *body limit* JSON, `max_tokens` (si usa APIs de IA) y límites/alertas de gasto.
  * - [ ] `[N1–N3]` Cero concatenación SQL ni `dangerouslySetInnerHTML` sin sanitizar; protocolos permitidos (`https:`, `http:`, `mailto:`, `tel:`) en `<a href>` dinámicos; CSRF via `Origin`/`Host` en `Route Handlers` con cookies; redirecciones validando `/^\/(?!\/|\\)/` (o `new URL().origin`).
  * - [ ] `[N2–N3]` Uso de `getUser()` en servidor; correo verificado (`email_confirmed_at`); mensajes genéricos diferenciados (login vs. registro/recuperación) para anti-enumeración; redirecciones válidas en `/auth/callback`.
  * - [ ] `[N2–N3]` Verificación de sesión, rol y propiedad dentro de cada Server Action y Route Handler.
  * - [ ] `[N2–N3]` Roles sin `user_metadata` (y revalidación contra `profiles` si se requiere revocación inmediata); RLS activo sin `USING (true)`/`WITH CHECK (true)` permisivos; inserciones anónimas vía servidor sin abrir `SELECT`/`UPDATE`/`DELETE` a `anon`; vistas con `security_invoker = true`; funciones `SECURITY DEFINER` con `SET search_path = ''` y revocación de `EXECUTE` innecesario a `anon`.
  * - [ ] `[N3]` Precios en servidor; webhooks verificados sobre **raw body** (`req.text()`), validando **monto y moneda** e idempotencia (`event.id`); pasarelas con redirección (ej. Webpay Plus) confirmadas *server-to-server*.
  * - [ ] `[N2–N3]` Prohibición de `.svg`, validación de *magic bytes*, renombrado aleatorio seguro (`crypto.randomUUID()`), buckets privados con Signed URLs temporales y `Content-Disposition: attachment` en documentos cuando corresponda.
  * - [ ] `[N1–N3]` Cabeceras seguras (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, HSTS, `Permissions-Policy`); si hay CSP estricta, `nonce`, `frame-ancestors 'none'` y lista blanca correcta (sin dominios externos de Google Fonts si se usa `next/font`); cero logs con secretos/PII.
  * - [ ] `[N1–N3]` Enlaces a Política de Privacidad y Términos si se recopilan datos personales.
  * - [ ] `[N2–N3]` `server-only` en módulos privilegiados y DTOs explícitos en payload RSC (sin `SELECT *`).
  * - [ ] `[N2–N3]` Atomicidad / restricciones `UNIQUE` contra condiciones de carrera y mapeo de colisiones (ej. `23505`) a HTTP `409 Conflict`.
  * - [ ] `[N1–N3]` `images.remotePatterns` sin comodín `**` y protección SSRF (IPv4/IPv6 privadas/mapeadas/metadatos y `redirect: 'error'`).
  * - [ ] `[N1–N3]` Limpieza de `vite.config.*`/`next.config.*`, sin claves *hardcodeadas* de respaldo ni SDKs de IA sin uso en cliente (ej. `@google/genai`), sin `importmap`/CDNs sin versión fija y *lockfile* versionado.

* - [ ] Auditoría de dependencias (`npm audit` si hay terminal disponible).

* - [ ] **Verificación en navegador integrado (si el entorno dispone de herramienta tipo `/browser`):** Levantar servidor local y comprobar vistas de escritorio y móvil (`390px`), cero errores de consola o red, legibilidad/contraste real y ausencia de imágenes rotas.

* - [ ] **Checklists de módulos complementarios:** Si están activos `02-motion-arquitectura.md` o `03-analitica-bi.md`, ejecutar también su checklist de verificación correspondiente antes de cerrar la entrega.

### 4.2. Formato del Informe Final (Solo al cerrar la web o un hito grande)

> **Regla de agilidad:** Entrega este informe **únicamente** al completar la web inicial o un hito grande, **NO** en cada pequeño ajuste o corrección visual posterior. Nunca inventes pruebas no ejecutadas.

1. **Estado del Proyecto:** Nivel asignado, confirmación de `docs/PLANO.md` y estado del build.

2. **Decisiones de Diseño Aplicadas:** Arquetipo visual elegido para el rubro, Perfil de Dinamismo (si aplica), tipografías y paleta aplicada.

3. **Checklist de Seguridad (Verificado en Código):** Qué controles se implementaron, qué archivos respaldan los sí aplicados y qué puntos no aplican explícitamente por nivel (`N/A — Nivel X`).

4. **Acciones Manuales Requeridas por el Usuario (Pre-Lanzamiento):**

   * Reemplazar contenedores de imagen marcados como `TODO` (si los hubiera).

   * Dar el visto bueno visual final del dueño en navegador real (escritorio y móvil), complementando lo ya probado en el navegador integrado, y pedir pasadas de pulido.

   * Configurar variables de entorno en el hosting y activar límites de gasto en proveedores (si aplica, incluidos GTM, correo o Turnstile en Nivel 1).

   * Verificar que no se hayan filtrado secretos en Git, logs públicos o archivos compartidos (rotarlos/revocarlos de inmediato si ocurrió).

   * Probar la política CSP en staging si fue activada.

   * *Solo Niveles 2-3:* Ejecutar prueba manual de 2 cuentas (aislamiento de datos), pruebas de carga/Lighthouse en staging y validación legal de políticas.