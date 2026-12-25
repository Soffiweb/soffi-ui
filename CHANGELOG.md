# Changelog

## 1.6.6 — 2026-12-25

### Corregido

- Abrir un select2 con `dropdownParent` ancho (por ejemplo, el modal) ya no ensancha la ventana ni crea scroll horizontal.

## 1.6.5 — 2026-12-25

### Cambiado

- Los avisos `.sw-alert-error`, `.sw-alert-warning` y `role="note"` ya no se cierran solos; se cierran con su botón. `success` e `info` siguen igual.

### Agregado

- `data-sw-persist` para que cualquier aviso se quede.

## 1.6.4 — 2026-12-24

### Corregido

- Por debajo de 576px, un selector de texto largo (por ejemplo con select2) ya no ensancha la fila de filtros ni se sale de la tarjeta.

## 1.6.3 — 2026-12-24

### Agregado

- `.sw-modal-no-body` junto a `.sw-modal`: modal de solo título y botones, con una sola línea entre ambos. Opcional; los modales actuales no cambian.

## 1.6.2 — 2026-12-24

### Corregido

- `.sw-tabs` pasa a otra fila cuando los tabs no caben (`.sw-panel-tabs` ya lo hacía).

### Cambiado

- Skill: nombres cortos en tabs y botones de cabecera.

## 1.6.1 — 2026-12-24

### Corregido

- Por debajo de 576px, un botón de `.sw-crud-actions` con etiqueta larga pasa el texto a otra línea en vez de salirse del botón (se veía con `.sw-crud-actions-row`).

## 1.6.0 — 2026-12-23

### Agregado

- `.sw-table-cards` + `.sw-table-cards-wrap`: por debajo de 992px cada fila de la tabla se ve como tarjeta (dos por fila en tablet). Opt-in; en escritorio no cambia nada. `swLabelTableCards()` toma las etiquetas del `<thead>`.
- `data-sw-loading="Guardando…"` en un `<form>`: spinner en el botón al enviar y bloqueo del segundo envío. `swSetLoading()` para envíos por `fetch`.
- `.sw-table-cards-hide` en un `<th>`: oculta esa columna en las tarjetas (datos secundarios). `.sw-table-cards-form`: tabla de captura con inputs que pasa a tarjetas de una columna. `.sw-modal-mobile-full`: modal a pantalla completa en celular.
- Galería: ejemplos de tabla que pasa a tarjetas, tabla de captura, botón con carga y modal a pantalla completa.
- Skill: capítulos `responsive.md` y `ux.md`, e índice `classes.md` generado con `php scripts/build-class-index.php`. Reglas nuevas: tarjetas con número par de campos visibles, tablas con inputs en modales de celular, liberar el botón de carga si el envío falla sin recargar, y revisar el foco con campos que otra librería esconde (select2).

### Cambiado

- `.needs-validation`: al fallar, el foco pasa al primer campo con error y los campos llevan `aria-invalid`.
- En pantallas táctiles de menos de 992px, los campos usan letra de 16px para que Safari en iPhone no acerque la pantalla.
- Skill: `components.md` ya no copia el CSS del paquete (estaba desactualizado).

### Para actualizar

No hay clases ni tokens eliminados y todo lo nuevo es opcional. Dos cambios se notan sin tocar el markup: el foco al primer error de `.needs-validation` y la letra de 16px en campos de pantallas táctiles de menos de 992px. Después de actualizar el paquete, publicar los assets (`php artisan vendor:publish --tag=soffi-ui --force`) y revisar los formularios en celular.

## 1.5.0 — 2026-12-20

### Agregado

- Modo opcional `data-sw-sidebar-mode="auto"`: barra compacta en escritorio, expansión con cursor o foco, transición de ancho y apertura por botón en móvil y dispositivos táctiles. Ignora la preferencia manual guardada sin modificarla.
- Submenús se cierran al contraer; el grupo activo conserva su resaltado. En compacto se eliminan huecos de los títulos de grupo.
- Isotipo PNG de Soffiweb distribuido mediante el build y el tag de publicación `soffi-ui`.
- Documentación de integración y pruebas de estado del sidebar. El modo manual mantiene su comportamiento.

## 1.4.0 — 2026-12-16

**Requiere PHP 8.2 o superior.** Se quita el soporte para PHP 8.1 (#13).

### Agregado

- `.sw-topbar-logo-company`: modificador de `.sw-topbar-logo` para el logo que sube cada empresa. Lo pone sobre fondo blanco en ambos temas (un logo oscuro con transparencia desaparecía en el tema oscuro) y acota el tamaño para logos cuadrados u horizontales: 38 px de alto y hasta 140 px de ancho (34 × 76 px en celular). Venía de gesnom, que lo tenía como `<style>` local.
- `.sw-stepper-guide`: variante de `.sw-stepper` para pasos informativos sin avance (marcadores en primario, conector tenue). La galería suma ejemplos del stepper vertical, con estados y en modo guía.

### Cambiado

- **`.sw-step.is-complete` pasa de verde (`--su`) a rosado de marca (`--a`)**, en marcador y conector, con el check en `--ac` para que se lea sobre el rosado. Es un cambio visual y afecta a todas las apps que usen `.is-complete`; no requiere cambiar markup.
- `.sw-stepper-guide`: el conector tenue usa `opacity` en vez de `color-mix()`, así se ve igual en navegadores antiguos.

### Corregido

- `.sw-stepper` horizontal: el conector pasaba por debajo del título y parecía un subrayado. Ahora ocupa solo el espacio entre el texto y el paso siguiente.
- `.sw-stepper-vertical`: conector centrado con el marcador y sin espacio sobrante después del último paso. `.sw-stepper` resetea `margin`, `padding` y viñetas para usarse sobre `<ol>`.

## 1.3.0 — 2026-11-17

### Corregido

- **Sidebar contraído sin parpadeo:** al recargar con el sidebar contraído se veía abierto un instante, porque `swRestoreSidebar()` corre al cargar `soffi-ui.js`, al final del body. Ahora la clase `sw-sidebar-collapsed` también vive en `<html>` y un script en el `<head>` la pone antes del primer paint, igual que el tema. **Agregar ese script al layout de cada app** (ver `layout.md`); el layout de `blade/layouts/panel.blade.php` ya lo trae. Sin el script todo sigue funcionando como antes.

### Cambiado

Refinamiento de contraste y profundidad en claro y oscuro. Es un cambio visual en todas las apps; no hay clases ni tokens eliminados.

- **Fondo de página:** `.sw-main` usa el token nuevo `--sw-page-bg` (celeste del logo mezclado con la superficie en claro; `#1f2430` en oscuro) en vez de `--sw-surface`, para que los cards se despeguen.
- **Cards, tablas, acordeón y modal:** borde y sombra más definidos (`.sw-card`, `.sw-table-wrap`, `.sw-accordion`, `.sw-modal`). Cabecera de tabla con línea inferior más firme, separadores de fila más visibles y hover de fila con el celeste del logo. En oscuro, tabla `#262c3b` con borde claro tenue.
- **Controles:** `.sw-input`, `.sw-select` y `.sw-textarea` usan `--sw-input-bg` y `--sw-input-border` (borde azul secundario al 92 % en claro; fondo `#20263a` y borde al 60 % en oscuro).
- **Texto secundario:** `.sw-label`, `.sw-page-subtitle`, `.sw-list-search-label`, `.sw-list-count`, `.sw-list-context` y `.sw-data-label` usan `--sw-text-soft`, más oscuro que `--sw-text-muted`.
- **`.sw-btn-ghost`:** fondo blanco, borde neutro de 1,5 px y seminegrita; el hover pasa a celeste con borde y texto primarios. En oscuro queda transparente con borde tenue. **Revisar** ghosts que dependían de ser transparentes en claro.
- **`.sw-bico-delete`:** pasa de relleno rojo a contorno rojo, que se rellena al pasar el cursor (claro y oscuro). `.sw-bico-edit` con borde más marcado.
- **Presionar:** `.sw-btn` y `.sw-bico` bajan 1 px al activarse.
- **`.sw-modal`:** borde y sombra más definidos; `.sw-modal-title` y `.sw-form-actions` dentro del modal con una línea separadora.
- **Separadores:** el token nuevo `--sw-divider` (alias `--dv`) unifica la línea bajo el título del modal, sobre sus botones y entre `.sw-section-block-separated`, un poco más marcada que antes (32 % del primario en claro, 16 % de blanco en oscuro).
- **Sidebar en oscuro:** borde derecho para separarlo del contenido.

### Agregado

- `.sw-crud-page-compact`: modificador de página para pantallas de captura (título de 22 px, menos aire arriba y en la cabecera). Se usa junto con `.sw-card-compact`, `.sw-row-compact` y `.sw-form-compact`.
- Tokens `--sw-sky`, `--sw-page-bg`, `--sw-text-soft`, `--sw-table-bg`, `--sw-input-bg`, `--sw-input-border` y `--sw-divider` (alias `--sky`, `--pg`, `--bc3`, `--tbg`, `--ibg`, `--ibd`, `--dv`), con variante oscura.
- `.sw-accordion-title` y `.sw-accordion-meta`: título y resumen en la cabecera del accordion.
- `.sw-total-panel-end`: panel de total alineado a la derecha.
- Contador de caracteres: `.sw-field-counter` con `data-sw-counter="id"` y `swRefreshCounters()` en `soffi-ui.js`.

## 1.2.1 — 2026-11-09

### Cambiado

- El sidebar pasa a overlay (hamburguesa + backdrop) por debajo de 1200px, antes 1024px. Desde 1200px es fijo y la flecha lo contrae. Afecta `navigation.css` y `SW_SIDEBAR_QUERY` en `soffi-ui.js`; ambos deben mantenerse en 1199.98px / 1200px. Los demás `@media` de 1024px/1200px (tablas, dashboard, grid) no cambian.

## 1.2.0 — 2026-11-09

### Cambiado

- `.sw-table-totals`: el pie de totales ahora sigue la densidad de la tabla. Por encima de 1280px usa el relleno y la letra de `.sw-table`; hasta 1280px, o siempre con `.sw-table-compact`, usa los de la tabla compacta, para que las cifras queden alineadas con su columna.
- `.sw-table-totals`: ya no fuerza `text-align: right`. Cada `th`/`td` del pie sigue a su columna con `.sw-text-right` o `.sw-text-center`, igual que el cuerpo; sin clase queda a la izquierda. **Revisar** los pies que dependían de la alineación forzada y ponerles su clase.

### Agregado

- Dentro de `.sw-list-table-wrap`, el pie de `.sw-table-totals` queda anclado abajo mientras se scrollea, como ya hacía la cabecera. Una celda del pie con `.sw-table-sticky-col` queda fija a la derecha en todos los anchos.

## 1.1.1 — 2026-11-09

### Corregido

- `.sw-list-meta`: el conteo y el contexto del listado ya no se salen de la card cuando no caben en una línea (celular, o un contexto largo como "Análisis del 01/01/2026 al 09/11/2026"). La fila ahora hace `flex-wrap` y `.sw-list-context` baja a la siguiente línea y puede partirse; `.sw-list-count` sigue en una sola línea.

## 1.1.0 — 2026-11-08

### Agregado

- `data-sw-collapse`: igual que `data-toggle="collapse"` para el collapse de la librería, pero sin chocar con el data-api de Bootstrap en las apps que aún cargan su JS (con `data-toggle` los dos alternaban el panel a la vez y no cerraba).
- `.sw-col-xs-1` … `.sw-col-xs-12`: columnas desde 0px. Sin ellas `.sw-col-N` vale 100% hasta 768px; ahora `sw-col-xs-6 sw-col-4` da 2 campos por fila en celular y 3 desde 768px. Útil para campos cortos (secuenciales, códigos, cantidades).
- `.sw-badge-collapsible` + `.sw-badge-label`: la insignia queda solo con icono cuando la tabla, con las insignias completas, no cabe en el ancho visible del listado. Se activa con `swSyncCollapsibleBadges()` (automático al cargar).

- `data-sw-overflow="N"` en `.sw-crud-actions`: por debajo de 992px (celular y tablet vertical), los botones que pasen de N se mueven al menú "Más acciones". Si la cabecera ya tiene un `.sw-dropdown`, lo usa; si no, lo crea. En pantallas grandes los botones vuelven a su lugar. Sin el atributo no cambia nada.
- `.sw-crud-actions-row`: en celular (<576px) los botones de la cabecera van de a dos por fila en vez de apilarse.

- `.sw-sb-close`: flecha para cerrar el sidebar, arriba a la derecha de la marca. Ya viene incluida en `<x-sw-sidebar>`; quien arme el sidebar a mano debe agregar el botón dentro de `.sw-sb-brand` con `onclick="swCollapseSidebar()"`. En escritorio contrae el sidebar (`body.sw-sidebar-collapsed`) para ver el contenido a todo el ancho; la hamburguesa lo vuelve a abrir y la elección se recuerda en `localStorage`. Por debajo de 1024px cierra el overlay como antes.
- `swCollapseSidebar()`; `swToggleSidebar()` ahora también contrae/expande en escritorio. La hamburguesa (`.sw-sidebar-toggle`) se muestra en todos los anchos.

- `.sw-list-filter-control-sm`: variante angosta de `.sw-list-filter-control` (190px) para selectores cortos dentro de la fila de filtros de un listado, como "Buscar por".

- `.sw-list-filters-toggle` + `.sw-list-filters-panel` (+ `.sw-list-filters-count`): filtros plegables de un listado. Por debajo de 576px los controles del panel se esconden detrás del botón "Filtros" (usa `data-sw-collapse`); desde 576px el panel se disuelve y los controles siguen en la fila de filtros. El botón puede mostrar cuántos filtros hay activos.

- `.sw-bico-hide-compact` + `.sw-row-menu-compact-only`: por debajo de 1200px (celular, tablet y portátil chico) mueven acciones de fila al menú "...", para que los iconos sueltos no le quiten ancho a las demás columnas. El botón lleva `.sw-bico-hide-compact` (se oculta) y se repite como `.sw-row-menu-item.sw-row-menu-compact-only` dentro del menú (solo se ve por debajo de 1200px). Regla: con 1 o 2 acciones van todas sueltas; con 3 o más queda suelta solo la principal. Nunca un menú con una sola opción. Si la fila no tenía menú, el `.sw-row-menu` entero lleva `.sw-row-menu-compact-only` y solo aparece por debajo de 1200px.

- `.sw-search-field`: campo de búsqueda con un selector pegado a la izquierda ("Nombre ▾ | Buscar..."), con un solo borde y un solo foco. Pensado para listados con "buscar por" (`.sw-search-field-select` + `.sw-search-field-input`).

### Cambiado

- Fila de filtros: el botón de limpiar ahora dice "Limpiar" junto al icono, en todos los anchos.
- `.sw-search-field`: por debajo de 992px (celular y tablet vertical) el campo de texto pierde la lupa interior para dejar más sitio al escribir; desde 992px la conserva.
- En celular, los botones de la fila de filtros (Buscar, Limpiar y los extra como PDF) quedan en una sola fila en vez de apilarse, a partes iguales.
- `.sw-list-filter-row` ahora pasa los controles a una segunda línea cuando no caben (antes los apretaba) y `.sw-list-filter-control` baja de 340px a 185px de base, con 20px de separación. Así las filas con búsqueda + fechas + estado caben en una sola línea con el menú lateral abierto y el buscador no queda diminuto en tablet.
- La tabla normal (`.sw-table`) se ajusta sola hasta 1280px: letra de 11/13px y relleno lateral de ~10px, la misma densidad que `.sw-table-compact`. Por encima de 1280px conserva la letra normal y el relleno lateral baja de 16 a 13px. `.sw-table-compact` sigue densa en todos los anchos, para reportes con muchas columnas.
- `.sw-table-sticky-col` se fija en todos los anchos, antes solo desde 992px. Mantiene alcanzables las acciones en tablet y móvil. Toma solo el ancho de su contenido, para no tapar las demás columnas cuando la tabla tiene pocas y le sobra ancho.
- El sidebar pasa a overlay (hamburguesa + backdrop) por debajo de 1024px, antes 768px. En tablets verticales (~820px) libera ~245px de contenido. La cabecera sigue compactándose a 768px.

### Corregido

- En la fila de filtros, el botón de limpiar (solo icono) ya no queda más bajo que el botón Buscar: `.sw-list-filter-actions` iguala la altura de sus botones.
- La cabecera (`.sw-topbar`) ya no provoca scroll horizontal de la página: las acciones (tema y menú de usuario) no se encogen y cede la marca.
- `sw-text-center` y `sw-text-right` (y el alias `text-right`) no alineaban los `th` de `.sw-table`: la regla base del encabezado, más específica, los dejaba siempre a la izquierda. Ahora el encabezado puede alinearse igual que su columna.
- La cabecera de página (`.sw-crud-head`) ya no alinea el título a la derecha por debajo de 992px.

## 1.0.4 — 2026-10-08

### Corregido

- Submenús del sidebar móvil ya no se recortan; todos los ítems se muestran y el sidebar hace scroll.

## 1.0.3 — 2026-10-07

### Corregido

- Inputs y selects conservan sus bordes en navegadores sin soporte para `color-mix()`.

## 1.0.2 — 2026-10-07

### Corregido

- Filtros móviles ya no generan espacio vertical excesivo ni desplazan la tabla.
- Métricas del dashboard se acomodan en dos columnas en pantallas pequeñas.

## 1.0.1 — 2026-09-29

### Corregido

- Columnas sticky de tablas solo permanecen fijas desde 992px; en tablet y móvil vuelven al flujo normal.

## 0.11.3 — 2026-09-29

### Corregido

- Menús de acciones de filas ahora se muestran por encima de columnas sticky y contenedores con overflow.
- La galería reposiciona los menús al hacer scroll y resize.

## 0.11.2 — 2026-09-29

### Corregido

- Skeleton configurable con composición, tamaños y layout documentados.
- Divider de dropdown visible con línea de separación real.

## 0.11.1 — 2026-09-29

### Corregido

- Cada utilidad tiene ahora su propia página completa.
- El sidebar ya no marca siempre Impresión al navegar entre utilidades.
- La navegación anterior/siguiente incluye las siete páginas de utilidades.

## 0.11.0 — 2026-09-29

### Agregado

- Dropdown genérico con cierre por clic externo y `Escape`.
- Spinner, tooltip, switch, skeleton y stepper.
- Utilidades de impresión con contenido exclusivo y saltos de página.
- Documentación y ejemplos de las nuevas utilidades en la galería.

## 0.10.0 — 2026-09-29

### Agregado

- Galería de documentación reorganizada por familias y con navegación anterior/siguiente.
- Layout exclusivo para la documentación, header con logo Soffiweb y vista operativa de empleados.
- Ejemplos de tablas con selección por checkbox y filas expandibles.
- Bloques de código abiertos por defecto y navegación activa sincronizada con la página actual.

## 0.9.0 — 2026-09-28

Release estable promovida desde `0.9.0-rc.1` después de validar contrato,
artefactos y CI.

## 0.9.0-rc.1 — 2026-09-28

### Agregado

- Contrato automatizado de releases con validación de SemVer, changelog, tag y artefactos.
- CI para pull requests, ramas `main`/`dev` y tags de release.
- Verificación de artefactos generados durante releases.

## 0.8.0 — 2026-09-28

### Agregado

- Dependencia explícita de `illuminate/support` para el `SoffiUiServiceProvider`.
- Tests de contrato del paquete con PHPUnit.
- CI con PHP 8.1, 8.2 y 8.3.

### Corregido

- Eliminadas dependencias CSS de `:has()`, no soportado por Firefox 115 ESR.
- El checker de compatibilidad ahora bloquea nuevos usos de `:has()`.
- Select nativo, Select2 y grupos de auth conservan sus estados mediante fallback JS.

## 0.7.0 — 2026-09-28

### Agregado

- Columna sticky configurable por clase, con indicador de desplazamiento.
- Selección masiva, acordeón de fila y totales para tablas.
- Vista de empleados como referencia integrada en la galería.

## 0.6.1 — 2026-09-26

### Corregido

- **`forms.css`**: 4 `border-radius` sueltos que había quedado sin
  tokenizar en 0.2.0 (indicador de fecha/hora, `.sw-toggle`, `.sw-checkbox`
  y `.sw-checkbox-input`) — 3 a `--sw-radius-sm` (4px, calzaba exacto) y
  `.sw-toggle` a `--sw-radius-pill` (era `25px`, el valor viejo del pill
  antes de migrar a `9999px`; mismo resultado visual en un switch de 26px
  de alto). Sin cambio visual.

## 0.6.0 — 2026-09-26

Cierra la auditoría de customización rumbo a 1.0.0 (ver 0.2.0 a 0.6.0).

### Agregado

- Hooks de tamaño pisables en la familia "caja de ícono" — mismo criterio
  que `--sw-grid-min` (0.5.0), aplicado a `width`/`height`:
  - `--sw-action-card-icon-size` (56px) — `.sw-action-card-icon`
  - `--sw-metric-icon-size` (40px) — `.sw-metric-icon`
  - `--sw-quicklink-icon-size` (42px) — `.sw-quicklink-icon`
  - `--sw-activity-icon-size` (36px) — `.sw-activity-icon`
  - `--sw-table-thumb-size` (40px) — `.sw-table-thumb`
  - `--sw-auth-mark-size` (48px) — `.sw-auth-mark`
  - `--sw-user-avatar-size` (32px) — `.sw-user-avatar`

  Alcance acotado a esta familia (la más repetida del set); se dejó afuera
  checkbox/radio/toggle (tamaños de reemplazo de input nativo) y los
  modificadores `-lg` ya existentes, que ya son la variante. Mismos
  valores por defecto que antes, sin cambio visual.

## 0.5.0 — 2026-09-26

### Agregado

- **`--sw-grid-min`** / **`--sw-grid-cols`** en los 5 grids `auto-fit`
  (`.sw-action-card-grid`, `.sw-metrics-grid`, `.sw-quicklink-grid`,
  `.sw-product-card-grid`, `.sw-profile-card-grid`): antes cada uno traía
  su `minmax()` fijo sin forma de ajustarlo ni de fijar una cantidad
  exacta de columnas. Ahora `--sw-grid-min` controla el ancho mínimo por
  card (pisable, con modificadores `-sm`/`-lg` por grid) y `--sw-grid-cols`
  fuerza N columnas ignorando el ancho disponible
  (`style="--sw-grid-cols: 2"`). Mismos valores por defecto que antes, sin
  cambio visual.

## 0.4.0 — 2026-09-26

### Agregado

- **`.sw-btn-xs`** / **`.sw-btn-xl`** — completan la escala de tamaño del
  botón (antes solo había `-sm`/`-lg`, sin variante base).
- **`.sw-badge-sm`** / **`.sw-badge-lg`** — el badge no tenía ninguna
  variante de tamaño.
- **`.sw-card-lg`** — par grande de `.sw-card-compact` (ya existía en
  `tables.css`, mismo criterio de nombre que `.sw-form-compact`; no se
  agregó un `.sw-card-sm` que hubiera quedado duplicado).

### Corregido

- **`.sw-badge`** tenía `border-radius: 25px` suelto — mismo valor viejo
  de antes de que `--sw-radius-pill` migrara a `9999px` (ver 0.1.x). Ahora
  usa el token; sin cambio visual (25px en un badge de esa altura ya se
  veía full-round, igual que 9999px).

## 0.3.0 — 2026-09-26

### Cambiado

- **Escala de espaciado aplicada**: `--sw-spacing-xs/sm/md/lg/xl`
  (`src/tokens/spacing.css`) existía desde antes pero no se usaba en
  ningún componente. Ahora 69 `padding`/`margin`/`gap` en `dashboard.css`,
  `navigation.css`, `forms.css`, `tables.css` y `auth.css` la usan — mismo
  valor que antes (reemplazo dentro del shorthand, ej. `padding: 3px 8px
  3px 4px` → `padding: 3px var(--sw-spacing-sm) 3px var(--sw-spacing-xs)`),
  sin cambio visual. Los valores que no calzan exacto con la escala (ej.
  `0.78rem`, `2.2rem`) quedan igual, no se fuerza ningún numero nuevo.

## 0.2.0 — 2026-09-26

Primer paso de la auditoría de customización rumbo a 1.0.0: tokens que
faltaban y un bug de stacking real.

### Agregado

- **Escala de z-index** (`src/tokens/z-index.css`): `--sw-z-sidebar-backdrop`,
  `--sw-z-sidebar`, `--sw-z-sticky`, `--sw-z-dropdown`, `--sw-z-modal-backdrop`,
  `--sw-z-toast`. Ninguna de las 4 apps la tenía — cada componente traía su
  número suelto sin relación con los demás.
- **`--sw-text-3xs`** (10px) en la escala tipográfica — completa el piso,
  usado hoy por la etiqueta bajo la dona del dashboard.
- Sección **Capas (z-index)** y **Ejemplos de uso** en el gallery de tokens
  (`docs/gallery/index.html`).

### Corregido

- **`.sw-row-menu-dropdown.is-portal`** (tables.css) tenía `z-index: 3000`
  fijo — por encima del backdrop de modal (1060) y del toast (1080) sin
  motivo. Es el mismo menú que `.sw-row-menu-dropdown` normal, solo que se
  posiciona `fixed` para escapar de un contenedor con overflow; si quedaba
  abierto y se abría un modal, el menú lo tapaba. Ahora comparte capa
  (`--sw-z-dropdown`) con su variante no-portal.

### Cambiado

- 86 `font-size` sueltos en `dashboard.css`, `navigation.css`, `forms.css`,
  `tables.css` y `auth.css` ahora usan la escala `--sw-text-*` en vez de un
  px suelto — mismo tamaño, ahora personalizable desde un solo lugar. Sin
  cambio visual.

## 0.1.1 — 2026-09-25

### Cambiado

- **Action card** (`.sw-action-card-action`): el botón dejó de ser
  `.sw-btn-primary` sólido de ancho completo — en un grid se leía como una
  fila de barras azules repetidas y el card entero parecía formulario, no
  tile. Ahora es outline/ghost y toma el color del icono de su propia card
  (`primary/secondary/accent/success/warning/info`) vía combinador de
  hermanos, más una flecha que se anima en hover. No rompe markup viejo con
  `sw-btn-primary` todavía puesto (el selector nuevo gana por especificidad).
- **Action card**: modificadores de tamaño `.sw-action-card-action-sm`
  (chico, centrado) y `.sw-action-card-action-xs` (muy chico, alineado a la
  derecha) para cards donde el botón de ancho completo pesa demasiado.

## 0.1.0 — 2026-09-25

Primera versión pública del paquete, publicada en
[github.com/Soffiweb/soffi-ui](https://github.com/Soffiweb/soffi-ui).

### Agregado

- **Product card** (`.sw-product-card`): imagen con chip vidrio-esmerilado y
  favorito, meta con iconos, rating, precio tipográfico (no píldora) y CTA en
  `--p`. Pensado para catálogos de producto o cursos/recursos.
- **Profile card** (`.sw-profile-card`): avatar con anillo degradé
  `--p`→`--a`, punto de estado real (no decorativo), menú "..." (reusa
  `.sw-bico` + `.sw-row-menu-dropdown`) y acciones divididas en el footer.

## 0.4.0 — 2026-09-25

### Agregado

- **Action card** (`.sw-action-card`, `.sw-action-card-grid`): icono arriba,
  título, descripción, botón de ancho completo. Ninguna de las 4 apps lo
  tenía — lo más cercano era `.sw-quicklink` (horizontal, sin botón). Pensado
  para pantallas de selección de acción (importar datos, accesos a módulo).
  6 variantes de color de icono (mismo criterio que `.sw-metric-icon-*`) +
  variante `.sw-action-card-disabled`.
- Publicada la primera versión navegable de la galería de componentes
  (`docs/gallery/`): tokens + 24 componentes con preview en vivo sobre el CSS
  real del paquete.

## 0.3.0 — 2026-09-24

Primera versión del paquete unificado. Consolida los 4 forks de `soffi-ui/`
que vivían dentro de gesnom, SoffiFac, SoffCaja y Sofficon.

### Unificación

- **461 clases `sw-*`**: la unión exacta de las 4 apps, verificada sin pérdidas.
  Base Sofficon (350, la más completa de las compatibles) + los aportes de las
  otras tres.
- **26 funciones JS**: las 23 de Sofficon (incluye el reposicionamiento de
  row-menu) + las 3 de alertas de SoffiFac.
- Componentes que venían de una sola app y pasan al estándar:
  - `.sw-alert-toast`, `.sw-alert-close`, `.sw-alert-hide` (de SoffiFac)
  - `.sw-impersonation-banner*` (de SoffiFac)
  - `.sw-rol-summary*` (de gesnom `dev`)
  - `.sw-table-totals`, `.sw-table-total-label` (de gesnom `dev`)
  - la regla anti doble-espaciado `.sw-mb-3 > .sw-field` (de SoffiFac)
- Tokens `--sw-auth-bg` / `--sw-auth-card-bg` (venían solo de SoffCaja).

### Compatibilidad

El piso queda fijado: **Chrome/Edge 109 · Firefox 115 ESR · Safari 15.6**.
Chrome 109 es la última versión que corre en Windows 7/8/8.1; `color-mix()` y
`oklch()` llegaron en Chrome 111, dos versiones por encima.

- **`oklch()` eliminado.** Los 7 usos que traían SoffiFac y gesnom `dev` pasan
  a hex: `--sw-success #00ba7b`, `--sw-warning #fa9700`, `--sw-info #00a4f2`.
- **Los 118 `color-mix()` llevan fallback estático**: 116 por doble
  declaración, 2 dentro de `@supports` (los tokens de `:root`, donde la doble
  declaración no sirve porque una custom property inválida hereda `unset`).
- **`scripts/check-compat.php`**: falla el build si algo viola la regla. La
  convención escrita ya había fallado — SoffiFac y gesnom `dev` acumularon 204
  declaraciones sin fallback.
- Corregidas 2 violaciones que no estaban contadas en la auditoría original:
  `.sw-border-primary` y `.sw-border-success` usaban `color-mix()` sin fallback
  en `base.css` de Sofficon (el conteo 108/108 solo cubría `components.css`).

### Agregado

- **Tokens tipográficos** (`--sw-text-2xs` … `--sw-text-3xl`, pesos, leading).
  Ninguna de las 4 apps los tenía: había 123 `font-size` en px sueltos con 15
  valores distintos. La escala sale de los px ya usados.
- **Capa Blade opcional**: `layouts/panel`, `<x-sw-sidebar>`, `<x-sw-breadcrumb>`.
  Generalizados y data-driven — el menú entra por props, sin lógica de negocio.
- **Distribución por Composer** con `SoffiUiServiceProvider` y tres tags:
  `soffi-ui`, `soffi-ui-blade`, `soffi-ui-skills`.
- **Las skills viven acá.** `components.md` y `js.md` divergían en las 4 apps;
  `tokens.md`, `layout.md` y `auth.md` ya habían convergido byte a byte. Nuevo
  capítulo `compat.md`, para que la IA que trabaje en cualquier app no vuelva a
  escribir `color-mix()` suelto.
- CI: check de compat, sintaxis PHP/JS, `composer validate`, y verificación de
  que `dist/` coincide con `src/`.

### Cambios incompatibles

- `--sw-radius-pill`: `25px` → **`9999px`**. Era el único radio en px de una
  escala en rem.
- `html { font-size }` queda en 16px. gesnom legacy usaba 14px; los componentes
  ya no dependen de la base porque los tokens tipográficos son px absolutos.

### Estructura

- `src/` pasa de 3 archivos monolíticos (`tokens.css`, `base.css`,
  `components.css` de 3 873 líneas) a 30 archivos: `tokens/` ×3, `base/` ×2,
  `components/` ×25.
- `scripts/build.php` sigue siendo PHP plano y concatena, como en las 4 apps.
  Sin Sass, sin npm: las apps que consumen el paquete no necesitan Node.
