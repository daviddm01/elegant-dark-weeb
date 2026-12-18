---
name: elegant-dark-weeb
description: Reproduce al milímetro el estilo visual elegante oscuro con dorado (wiki de videojuegos). Úsala siempre que haya que crear o modificar cualquier pantalla, componente, página o prototipo que deba tener este estilo; también para clonar su look en otro proyecto. Incluye tokens, CSS real, tarjetas flip, brasas animadas, panel lateral, Tier List y reglas de precios.
---

# Elegant Dark Weeb · Estilo de front

Objetivo: que cualquier IA o persona produzca una interfaz **indistinguible** de la demo. La fuente de verdad es el CSS real, no una descripción. **No reinterpretes: copia los assets y reutiliza las clases.**

## Flujo obligatorio

1. Copia `assets/base.css`, `assets/card-flip.js` y `assets/media/*` al proyecto destino (mantén la carpeta `media/` junto al CSS: la fuente se carga con `url('media/barlow-condensed-bold.woff2')`).
2. Enlaza `base.css` y, si hay tarjetas flip, importa `flipFace` de `card-flip.js`.
3. Abre `assets/demo.html` (sírvelo por HTTP, usa módulos ES) y úsalo como plantilla de marcado. Cada bloque de la demo es un patrón válido.
4. Construye con las **clases existentes**. Solo añade CSS nuevo si no hay clase equivalente, y siempre con los tokens de abajo.
5. Compara con la demo. Si algo difiere, gana la demo.
6. Referencia completa: `assets/styles.full.reference.css` (copia íntegra de `WEB/styles.css`; búscala con grep antes de inventar nada).

## Tokens (nunca uses otros valores)

```css
:root {
  color-scheme: dark;
  --page: #000;        /* fondo de página */
  --paper: #121212;    /* tarjetas, controles, superficies */
  --ink: #000;         /* texto sobre dorado, fondos de barra */
  --text: #f5f2ea;     /* texto principal (blanco cálido, no #fff) */
  --muted: #bbb9b2;    /* texto secundario */
  --line: #2a2a2a;     /* bordes de tarjetas */
  --control-line: #747477; /* bordes de botones/inputs/select */
  --price: #74df96;    /* verde de precios y costes */
  --signal: #d2af78;   /* dorado de acento (único acento) */
  --signal-hover: #e6c58c;
  --signal-wash: #241f16; /* relleno dorado oscuro */
  --signal-edge: #7a6545; /* borde dorado suave */
  --radius: .55rem;
  --sidebar: 13.25rem; --header: 4.5rem;
  --body: 'Segoe UI Variable','Segoe UI',system-ui,sans-serif;
  --display: 'Barlow Condensed','Arial Narrow',sans-serif;
}
```

- Un solo acento: **dorado `--signal`**. Sin azules, morados, degradados de color ni sombras de neón salvo las brasas.
- Tipografía: títulos `h1/h2` y etiquetas de tarjeta en **Barlow Condensed 700** (`var(--display)`), `letter-spacing:-.025em`; cuerpo en Segoe UI. Etiquetas de tarjeta de inicio: versalitas (`font-variant-caps: all-small-caps; letter-spacing:.06em`).
- Unidades en `rem`, radios `.4–.55rem` (tarjetas de inicio `.85rem`), bordes de `1px`, sin sombras grandes (solo `0 .55rem 1.1rem #0008` al hover de tarjetas de inicio).
- Tema siempre oscuro, fondo `#000` con **brasas** detrás (ver abajo).

## Composición de página

- `.shell` = rejilla `var(--sidebar) 1fr`; `.sidebar` (sticky, translúcido `rgb(11 11 11 / .55)` + `backdrop-filter: blur(14px)`, **sin borde**, plegable a iconos con `html.sidebar-collapsed`), `.stage` > `.topbar` (buscador centrado) + `.workspace`.
- Cabeceras de sección: **solo** `<h1 class="page-title">Título</h1>` (sin foto, sin párrafo descriptivo). Excepciones heredadas: Tier List (`.tier-header`) y Equipo.
- Navegación: `#sections a` (muted → hover `--page` → activo `aria-current` con fondo dorado sólido y texto `--ink`). Pestañas: `.tier-tabs a` (subrayado dorado de 2px en el activo).
- Buscador: `#search-form` con icono CSS `.search-icon` y atajo `.search-shortcut`; foco = contorno dorado de 2px.
- Móvil: a ≤50rem la barra lateral pasa a barra horizontal; breakpoints 1120/800/560/480px (están en `base.css`).
- Brasas: `<div class="site-embers">` con `<i class="ember" style="--x:..%; --delay:-..s; --dur:..s">` fijo detrás de todo; `.shell{position:relative;z-index:1}`. Respeta `prefers-reduced-motion`.
- Pantalla Start (opcional): `.start-screen` con logo, título en dos palabras (la segunda en dorado) y botón `.action.primary#start-button`; se recuerda por pestaña con `sessionStorage['entered']`.

## Componentes

| Componente | Marcado / clase |
| --- | --- |
| Botón | `.action` (secundario), `.action.primary` (dorado sólido), `.action.quiet`, `[aria-pressed=true]` (lavado dorado con ✓) |
| Botón de icono | `.action.icon-toggle` + SVG de trazo 1.8, tooltip por `aria-label` |
| Tarjeta de lista | `.record` en `.grid` (`minmax(13rem,1fr)`, gap `.6rem`), imagen `3.1rem` en `--page` |
| Tarjeta de inicio | `.home-card` + `.home-icon` + `<strong>` + `.home-description` dentro de `.home-grid` |
| Tarjeta flip | `flipFace(el,{title,cta})` de `card-flip.js`: gira 180° en `rotateY` (550 ms, `cubic-bezier(.2,.7,.2,1)`); la cara trasera lleva degradado radial dorado que sigue al cursor sobre `--paper` y borde `--signal-edge`. Solo con `(hover:hover) and (pointer:fine)` |
| Tarjeta de mapa | `.map-record` con foto + degradado inferior `linear-gradient(transparent 35%, rgb(0 0 0 / .88))` y título blanco abajo a la derecha |
| Rango tier | `.tier-rank[data-rank=S|A|B|C|D]` (S `#f0bf72`, A `#b7cf89`, B `#92bfd1`, D `#d3a1ad`, resto `#a7b3be`) |
| Banda tier | `.tier-board > .tier-band > .tier-rank + .tier-entries` |
| Calibres | `.tier-caliber-list a`: mínimo `5.7rem`, imagen `1.65rem`, texto `.68rem`, rango en esquina; activo con `box-shadow: inset 0 -3px var(--signal)` |
| Aviso | `.notice` (lavado dorado) |
| Diálogo | `<dialog class="tier-dialog">` con `::backdrop rgb(0 0 0 / .74)` |

## Reglas de contenido (de negocio, no negociables)

- **Precios y costes en verde**: `<span class="price-amount">` (usa `--price`), con `font-variant-numeric: tabular-nums`, en cualquier vista y divisa.
- Toda referencia a un objeto lleva **su imagen y precio por unidad**; si la cantidad supera 1, muestra cantidad y total. Si falta cotización, dilo expresamente («Sin precio»).
- Interfaz bilingüe ES/EN: ningún texto fijo en el HTML; todo por claves i18n.
- Excepción: la sección Equipo muestra solo imagen, nombre y cantidad, sin precios.
- Accesibilidad: `:focus-visible` con contorno dorado 2px, objetivos táctiles ≥2.5rem, `aria-current` en navegación, `[hidden]{display:none!important}`.

## Antipatrones (rechazar)

- Colores nuevos, `#fff` puro para texto, gradientes de color, glassmorphism fuera del panel lateral, esquinas muy redondeadas (>.85rem), iconos de librerías de terceros (los `.glyph-*` son CSS puro), fuentes distintas de Barlow Condensed/Segoe UI, bordes blancos (todo borde es `--line` o `--control-line`).
- Reescribir en Tailwind/otro framework o renombrar clases: copia `base.css` tal cual.
- Imágenes de cabecera en secciones, líneas blancas en el panel lateral, volver a mostrar Start tras entrar.

## Verificación

1. Sirve `assets/demo.html` por HTTP y compáralo con tu pantalla a 1440px y a 375px.
2. Pasa un barrido: ¿todos los colores salen de los tokens? ¿títulos en Barlow Condensed? ¿precios verdes? ¿hover/focus dorados?
3. Con `prefers-reduced-motion: reduce` no debe haber giros ni brasas animadas.
