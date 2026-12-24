# Graph Report - soffi-ui  (2026-12-24)

## Corpus Check
- 92 files · ~78,678 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .dist 1)

## Summary
- 614 nodes · 732 edges · 65 communities (36 shown, 29 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 72 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2ce87d43`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- composer.json
- gallery.js
- soffi-ui.js
- PackageContractTest
- API
- Referencia complementaria
- swOpenModal
- Compatibilidad — la regla que no se negocia
- Changelog
- Soffiweb UI — Base Layout
- panel.blade.php
- Soffi UI
- build-docs.php
- release
- AI agent instructions
- CLAUDE.md
- THIRD_PARTY_NOTICES.md
- sidebar-auto.cjs
- Contrato de releases
- Soffiweb UI — Components (CSS)
- 0.10.0 — 2026-09-29
- steps
- 0.2.0 — 2026-09-26
- docs/getting-started.md
- docs/agents.md
- Soffiweb UI — Tokens
- docs/components.md
- index.md
- 1.4.0 — 2026-12-16
- 0.4.0 — 2026-09-26
- Reglas por tipo de pantalla
- 0.11.0 — 2026-09-29
- 0.11.1 — 2026-09-29
- 0.11.2 — 2026-09-29
- 0.1.0 — 2026-09-25
- 0.4.0 — 2026-09-25
- 0.3.0 — 2026-09-26
- 1.1.0 — 2026-11-08
- 0.5.0 — 2026-09-26
- 0.6.0 — 2026-09-26
- 0.1.1 — 2026-09-25
- 1.0.3 — 2026-10-07
- 0.11.3 — 2026-09-29
- 1.0.4 — 2026-10-08
- 0.7.0 — 2026-09-28
- swInitAlerts
- 0.6.1 — 2026-09-26
- 0.9.0-rc.1 — 2026-09-28
- Soffiweb UI — Auth / Entry Screens
- Soffi UI — sistema de diseño Soffiweb
- _config.yml
- 1.5.0 — 2026-12-20
- docs/tokens.md
- 1.2.0 — 2026-11-09
- Primeros pasos
- UX — estados, mensajes y formularios
- Soffi UI — distribución para agentes

## God Nodes (most connected - your core abstractions)
1. `Changelog` - 32 edges
2. `swOpenModal()` - 16 edges
3. `Referencia complementaria` - 16 edges
4. `Soffi UI — Laravel + Blade` - 16 edges
5. `Soffiweb UI — Components (CSS)` - 15 edges
6. `API` - 13 edges
7. `Soffi UI — sistema de diseño Soffiweb` - 11 edges
8. `Soffiweb UI — Base Layout` - 10 edges
9. `Soffi UI` - 10 edges
10. `Funciones internas` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Corregido` --references--> `swRestoreSidebar()`  [INFERRED]
  CHANGELOG.md → js/soffi-ui.js
- `Insignia que se reduce a icono` --references--> `swSyncCollapsibleBadges()`  [INFERRED]
  skills/soffi-ui/components.md → js/soffi-ui.js
- `Uso en React` --references--> `swOpenModal()`  [INFERRED]
  README.md → js/soffi-ui.js
- `Modal con botón cerrar — HTML` --references--> `swOpenModal()`  [INFERRED]
  skills/soffi-ui/components.md → js/soffi-ui.js
- `Agregado` --references--> `SoffiUiServiceProvider`  [INFERRED]
  CHANGELOG.md → src-php/SoffiUiServiceProvider.php

## Import Cycles
- None detected.

## Communities (65 total, 29 thin omitted)

### Community 0 - "composer.json"
Cohesion: 0.07
Nodes (28): autoload, autoload-dev, psr-4, psr-4, config, sort-packages, description, extra (+20 more)

### Community 1 - "gallery.js"
Cohesion: 0.06
Nodes (28): GAL_MODAL_FOCUSABLE_SELECTOR, GAL_SIDEBAR_GROUPS, galCloseAllRowMenus(), galCloseDropdowns(), galCreatePageLink(), galFocusModal(), galGetGalleryUrl(), galGetOpenModal() (+20 more)

### Community 2 - "soffi-ui.js"
Cohesion: 0.07
Nodes (46): Agregado, SW_MODAL_FOCUSABLE_SELECTOR, swCloseAllRowMenus(), swCloseDropdowns(), swCloseSidebar(), swCloseUserMenu(), swCollapseSidebar(), swFileInputName() (+38 more)

### Community 3 - "PackageContractTest"
Cohesion: 0.09
Nodes (11): 0.3.0 — 2026-09-24, 0.8.0 — 2026-09-28, Agregado, Agregado, Cambios incompatibles, Compatibilidad, Corregido, Estructura (+3 more)

### Community 4 - "API"
Cohesion: 0.18
Nodes (11): swCloseAllModals(), Acciones de cabecera con desborde, API, Collapse / acordeón, Dropdown genérico, Inputs, Modales, Select buscador propio (+3 more)

### Community 6 - "Referencia complementaria"
Cohesion: 0.07
Nodes (28): Índice de clases por archivo, Action card — `.sw-action-card` (nuevo), Action card: tamaños de grid y de acción, Actividad reciente, Actualizaciones 0.11.1–0.11.3, Botones, badges y cards: tamaños, Componentes de contenido, Dashboard: layout (+20 more)

### Community 7 - "swOpenModal"
Cohesion: 0.06
Nodes (42): 1.3.0 — 2026-11-17, Agregado, Cambiado, Corregido, Contrato de vistas, Instalación, Layout recomendado, swCloseModal() (+34 more)

### Community 8 - "Compatibilidad — la regla que no se negocia"
Cohesion: 0.22
Nodes (9): Compatibilidad — la regla que no se negocia, Cómo calcular el valor estático, El check, El número que explica todo, El piso, Features permitidas y prohibidas, Regla 1 — `color-mix()` siempre con fallback estático, Regla 2 — dentro de `:root` va `@supports`, no doble declaración (+1 more)

### Community 9 - "Changelog"
Cohesion: 0.18
Nodes (10): 0.9.0 — 2026-09-28, 1.0.1 — 2026-09-29, 1.0.2 — 2026-10-07, 1.1.1 — 2026-11-09, 1.2.1 — 2026-11-09, Cambiado, Changelog, Corregido (+2 more)

### Community 10 - "Soffiweb UI — Base Layout"
Cohesion: 0.15
Nodes (12): Breadcrumb, Contenido del footer (reglas), Cómo agregar secciones al sidebar, Datos del header — vienen del backend, nunca desde Blade, Enlace simple, Estructura HTML, Footer: contacto y redes, Responsabilidades por zona (+4 more)

### Community 15 - "Soffi UI"
Cohesion: 0.08
Nodes (22): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+14 more)

### Community 16 - "build-docs.php"
Cohesion: 0.28
Nodes (3): buildGallery(), copyTree(), writeFile()

### Community 17 - "release"
Cohesion: 0.07
Nodes (35): name, runs-on, steps, strategy, name, runs-on, steps, concurrency (+27 more)

### Community 18 - "AI agent instructions"
Cohesion: 0.40
Nodes (4): AI agent instructions, caveman, graphify, skills

### Community 19 - "CLAUDE.md"
Cohesion: 0.50
Nodes (3): caveman, graphify, skills

### Community 21 - "sidebar-auto.cjs"
Cohesion: 0.12
Nodes (10): assert, body, context, { readFileSync }, root, sidebar, source, sub (+2 more)

### Community 22 - "Contrato de releases"
Cohesion: 0.29
Nodes (6): CI, Commits, Contrato de releases, Fuente de verdad, Puerta local, Tag estable

### Community 23 - "Soffiweb UI — Components (CSS)"
Cohesion: 0.09
Nodes (22): 1.6.0 — 2026-12-23, Agregado, Cambiado, Para actualizar, swLabelTableCards(), swSetLoading(), Accordion visual, Botón con carga — `data-sw-loading` (+14 more)

### Community 26 - "steps"
Cohesion: 0.07
Nodes (28): concurrency, cancel-in-progress, group, environment, name, runs-on, steps, name (+20 more)

### Community 27 - "0.2.0 — 2026-09-26"
Cohesion: 0.50
Nodes (4): 0.2.0 — 2026-09-26, Agregado, Cambiado, Corregido

### Community 28 - "docs/getting-started.md"
Cohesion: 0.40
Nodes (4): Desarrollo del paquete, Instalación, Layout, Siguiente paso

### Community 29 - "docs/agents.md"
Cohesion: 0.50
Nodes (3): Activación, Instalación, Validación

### Community 30 - "Soffiweb UI — Tokens"
Cohesion: 0.12
Nodes (16): Anchos de columna del grid, Breakpoints, Cambio incompatible en 0.3.0, Compatibilidad, CSS Variables — Pegar en `<style>` o CSS global, Escala de z-index, Grids automáticos: `--sw-grid-min` y `--sw-grid-cols`, Nombres largos `--sw-*` y alias (+8 more)

### Community 33 - "1.4.0 — 2026-12-16"
Cohesion: 0.50
Nodes (4): 1.4.0 — 2026-12-16, Agregado, Cambiado, Corregido

### Community 34 - "0.4.0 — 2026-09-26"
Cohesion: 0.67
Nodes (3): 0.4.0 — 2026-09-26, Agregado, Corregido

### Community 35 - "Reglas por tipo de pantalla"
Cohesion: 0.20
Nodes (10): Dashboard, Detalle o ficha, Formulario y modal, Lista de cierre, Listado, Lo que el paquete ya hace solo, Reglas generales, Reglas por tipo de pantalla (+2 more)

### Community 42 - "1.1.0 — 2026-11-08"
Cohesion: 0.67
Nodes (3): 1.1.0 — 2026-11-08, Cambiado, Corregido

### Community 51 - "swInitAlerts"
Cohesion: 0.22
Nodes (13): swDismissAlert(), swInitAlerts(), swStackAlerts(), Banner de impersonación — `.sw-impersonation-banner` (venía de SoffiFac), Componentes nuevos en 0.3.0 (unificación de las 4 apps), Regla anti doble-espaciado (venía de SoffiFac), Resumen de rol — `.sw-rol-summary` (venía de gesnom `dev`), Toast — `.sw-alert-toast` (venía de SoffiFac) (+5 more)

### Community 55 - "Soffiweb UI — Auth / Entry Screens"
Cohesion: 0.22
Nodes (9): Campos con icono y avisos, Card con cabecera de color, Componentes, Ejemplo — login, Layout base, Pantalla dividida (visual + formulario), Prohibido en estas pantallas, Soffiweb UI — Auth / Entry Screens (+1 more)

### Community 56 - "Soffi UI — sistema de diseño Soffiweb"
Cohesion: 0.18
Nodes (11): Capa Blade del paquete, Capítulos, Familias de componentes estándar, Flujo obligatorio, Instalación y actualización, La fuente única, Regla de compatibilidad — leer antes de escribir CSS, Regla maestra (+3 more)

### Community 57 - "_config.yml"
Cohesion: 0.22
Nodes (8): baseurl, description, header_pages, lang, markdown, theme, title, url

### Community 60 - "docs/tokens.md"
Cohesion: 0.50
Nodes (3): Escala tipográfica, Reglas rápidas, Variables frecuentes

### Community 61 - "1.2.0 — 2026-11-09"
Cohesion: 0.67
Nodes (3): 1.2.0 — 2026-11-09, Agregado, Cambiado

### Community 62 - "Primeros pasos"
Cohesion: 0.25
Nodes (6): 1. Preparar el agente, 2. Usar el agente, 3. Crear un componente, 4. Usar estilos en Laravel + Blade, 5. Definition of done, Primeros pasos

### Community 63 - "UX — estados, mensajes y formularios"
Cohesion: 0.25
Nodes (8): Accesibilidad mínima, Confirmar y deshacer, Estados que toda pantalla cubre, Formularios, Jerarquía, Lista de cierre, Mensajes, UX — estados, mensajes y formularios

### Community 64 - "Soffi UI — distribución para agentes"
Cohesion: 0.29
Nodes (7): Activación, Bundle, Flujo mínimo, Origen y catálogo, Rutas, Soffi UI — distribución para agentes, Validación de instalación

## Knowledge Gaps
- **1 isolated node(s):** `soffi-ui::layouts.panel`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 367 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Changelog` connect `Changelog` to `PackageContractTest`, `swOpenModal`, `Soffiweb UI — Components (CSS)`, `0.10.0 — 2026-09-29`, `0.2.0 — 2026-09-26`, `1.4.0 — 2026-12-16`, `0.4.0 — 2026-09-26`, `0.11.0 — 2026-09-29`, `0.11.1 — 2026-09-29`, `0.11.2 — 2026-09-29`, `0.1.0 — 2026-09-25`, `0.4.0 — 2026-09-25`, `0.3.0 — 2026-09-26`, `1.1.0 — 2026-11-08`, `0.5.0 — 2026-09-26`, `0.6.0 — 2026-09-26`, `0.1.1 — 2026-09-25`, `1.0.3 — 2026-10-07`, `0.11.3 — 2026-09-29`, `1.0.4 — 2026-10-08`, `0.7.0 — 2026-09-28`, `0.6.1 — 2026-09-26`, `0.9.0-rc.1 — 2026-09-28`, `1.5.0 — 2026-12-20`, `1.2.0 — 2026-11-09`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `swOpenModal()` (e.g. with `Contrato de vistas` and `swSyncDateInputColor()`) actually correct?**
  _`swOpenModal()` has 13 INFERRED edges - model-reasoned connections that need verification._
- **What connects `soffi-ui::layouts.panel` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `composer.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Why does `Patrón 4: Listado interactivo` connect `gallery.js` to `soffi-ui.js`, `swOpenModal`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `gallery.js` be split into smaller, more focused modules?**
  _Cohesion score 0.057624113475177305 - nodes in this community are weakly interconnected._
- **Should `soffi-ui.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07474747474747474 - nodes in this community are weakly interconnected._