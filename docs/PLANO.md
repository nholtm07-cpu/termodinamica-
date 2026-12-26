# Plano de Arquitectura Web Moderna — FluidoTermo Lab

## 1. Visión de diseño y arquitectura

**FluidoTermo Lab** abandona el esquema rígido de manual con barra lateral fija y adopta una **arquitectura de plataforma web educativa moderna, amplia e interactiva** (inspirada en el estándar visual de Brilliant.org, Linear, Vercel y Stripe):
- **100 % de aprovechamiento horizontal** en Inicio y portadas de ramo (`max-w-7xl` centrado con amplio espaciado).
- **Cero pérdida de contenido ni lógica:** los **49 recursos verificados** (`22` lecciones, `10` simuladores interactivos, `15` casos tipo certamen y `2` tablas SI/IAPWS-IF97) y las **19 pruebas unitarias** del motor físico se preservan íntegramente.

---

## 2. Sistema de navegación web de 3 piezas

1. **Navbar superior sticky con glassmorphism (`TopBar.tsx`)**:
   - **Izquierda:** logotipo limpio `FluidoTermo Lab`.
   - **Centro:** enlaces claros con indicador activo (`Inicio`, `Termodinámica`, `Fluidos`, `Calor`, `Simuladores`, `Certámenes`).
   - **Derecha:** botón discreto `Buscar` (con atajo `Ctrl+K` / `⌘K`) + indicador compacto de progreso (`X/49`).
2. **Páginas dedicadas por Ramo (`CourseLandingPage.tsx`)**:
   - Portadas propias, espaciosas y con identidad cromática por disciplina:
     - `01 · MEC110 Termodinámica` (cian / azul)
     - `02 · MEC120 Fluidos` (esmeralda / turquesa)
     - `03 · Transferencia de Calor` (ámbar / naranja)
   - Incluyen cabecera editorial, barra de progreso del ramo, pestañas tipo píldora únicamente para las categorías existentes en ese ramo y tarjetas limpias de acceso directo.
3. **Buscador Spotlight Modal (`SearchModal.tsx`) + Panel deslizable opcional `Temario` (`SyllabusDrawer.tsx`)**:
   - `SearchModal`: buscador instantáneo sobre los 49 recursos con navegación por teclado (`Ctrl+K`/`⌘K`, flechas, `Enter`, `Esc`).
   - `SyllabusDrawer`: disponible únicamente dentro de vistas internas mediante el botón `☰ Ver temario` junto a `← Volver al ramo` y migas de pan clicables; se cierra automáticamente al elegir un recurso.

---

## 3. Portada de Inicio (`HomeDashboard.tsx`)

1. **Hero amplio con resplandor ambiental sutil**:
   - Izquierda: etiqueta editorial (`Laboratorio Interactivo de Ingeniería Térmica · SI / IAPWS-IF97`), titular fuerte, subtítulo breve y 2 botones principales (`Continuar donde lo dejaste →` o `Empezar por Termodinámica →` + `Explorar simuladores`).
   - Derecha: **Vista rápida interactiva en vivo**, con selector entre los 3 ramos y control deslizable SI en tiempo real conectado a un gráfico SVG reactivo y un único enlace `Abrir simulador completo →`.
2. **Franja ligera de métricas** integrada (`22 Lecciones · 10 Simuladores · 15 Certámenes · 2 Tablas SI/IF97`) sin cajas pesadas.
3. **Explora por ramo**: 3 tarjetas web editoriales simétricas con identidad propia por disciplina, barra de progreso, accesos directos solo para categorías reales (sin mostrar ceros vacíos) y botón principal `Entrar al ramo →`.
4. **Galería «Acceso directo a herramientas»**: pestañas interactivas (`Simuladores`, `Lecciones destacadas`, `Certámenes`, `Tablas SI`), filtro opcional por ramo y grilla responsiva sin scroll horizontal oculto.

---

## 4. Experiencia interna de Lecciones y Simuladores

- **Barra fina de progreso de lectura** bajo la navbar en vistas internas.
- **Lecciones:** ancho editorial centrado cómodo (`max-w-4xl`), controles pedagógicos limpios y cierre interactivo (`← Anterior` | `Marcar como completada ✓` | `Siguiente →`).
- **Simuladores:** ancho completo (`max-w-7xl`) en 2 columnas (controles SI a la izquierda, resultados y visualizaciones en tiempo real a la derecha).

---

## 5. Inventario exacto verificado (49 recursos + 19 pruebas unitarias)

| Ramo | Lecciones | Simuladores | Tablas SI / IF97 | Casos tipo certamen | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| **01 · MEC110 Termodinámica** | 13 (`T00.01`–`T09.07`) | 4 (`Boltzmann`, `Carnot`, `Brayton`, `Rankine IF97`) | 1 (`Tablas IF97, SI, Glosario y 7 pasos`) | 10 (`P00-01`–`C09-01`) | **28** |
| **02 · MEC120 Fluidos** | 0 | 1 (`Laboratorio Hidráulico Darcy–Weisbach e Hidrostática`) | 0 | 0 | **1** |
| **03 · Transferencia de Calor** | 9 (`HT-00`–`HT-08`) | 5 (`Lab A`–`Lab E`: `TC-C01`–`TC-C05`) | 1 (`Formulario SI, Conversor y Bibliografía Çengel`) | 5 (`TC-C01`–`TC-C05`) | **20** |
| **TOTAL PLATAFORMA** | **22** | **10** | **2** | **15** | **49** |
