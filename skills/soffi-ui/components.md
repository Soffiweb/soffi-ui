# Soffiweb UI — Components (CSS)

Regla de uso: no introducir bloques `.sw-metric` o `.sw-metrics-grid` por defecto en pantallas CRUD/listado. Usarlos solo si el usuario pide métricas/totales.

`.sw-btn-secondary` fue removido de soffi-ui (color `--s` confundía con el primary). Para acciones no primarias (exportar, filtrar, cancelar) usar siempre `.sw-btn-ghost`.

## Accordion visual

Usar `.sw-accordion` con un botón accesible y un panel `.collapse`. El JS
existente de `swToggleCollapse()` respeta `data-parent` y cierra los hermanos.

```blade
<div id="detalle-acordeon" class="sw-accordion">
    <div class="sw-accordion-item">
        <button type="button" class="sw-accordion-trigger"
                data-toggle="collapse" data-target="#detalle-general"
                aria-controls="detalle-general" aria-expanded="false">
            <span>Datos generales</span>
            <span class="sw-accordion-trigger-icon" aria-hidden="true">⌄</span>
        </button>
        <div id="detalle-general" class="sw-accordion-panel collapse"
             data-parent="#detalle-acordeon">
            <div class="sw-accordion-panel-inner">Contenido.</div>
        </div>
    </div>
</div>
```

### Título y resumen en la cabecera

Dentro del trigger, `.sw-accordion-title` ocupa el espacio y `.sw-accordion-meta`
queda a la derecha: sirve para mostrar un dato clave (por ejemplo
"1 producto · Total $4.14") aunque el panel esté cerrado. Para que el panel
arranque cerrado basta omitir `.show` y poner `aria-expanded="false"`.

```blade
<button type="button" class="sw-accordion-trigger"
        data-sw-collapse data-target="#detalle"
        aria-controls="detalle" aria-expanded="false">
    <span class="sw-accordion-title">Detalle de productos</span>
    <span class="sw-accordion-meta">1 producto · Total $4.14</span>
    <span class="sw-accordion-trigger-icon" aria-hidden="true"><i class="fa-solid fa-chevron-down"></i></span>
</button>
```

Usar `data-sw-collapse` en vez de `data-toggle="collapse"` en las apps que aún
cargan el JS de Bootstrap: con `data-toggle` los dos alternan el panel y
Bootstrap deja un `height` en línea que recorta el relleno inferior.

## Pantallas de captura compactas — `.sw-crud-page-compact`

Para formularios largos (facturas, notas de crédito y débito, compras) que deben
entrar en una sola pantalla. Se pone en el contenedor de la página y se combina
con las variantes compactas ya existentes:

```blade
<main class="main sw-crud-page sw-crud-page-compact">
    <div class="sw-crud-container">
        <section class="sw-card sw-list-card sw-card-compact sw-form-compact">
            <div class="sw-row sw-row-compact">...</div>
        </section>
    </div>
</main>
```

`.sw-crud-page-compact` reduce el título a 22 px y el aire arriba y en la
cabecera. `.sw-card-compact` compacta el card, `.sw-row-compact` las columnas y
`.sw-form-compact` las etiquetas, inputs y selects (38 px de alto).

## Contador de caracteres — `.sw-field-counter`

Debajo de un campo con `maxlength`, `data-sw-counter` apunta al `id` del campo.
`soffi-ui.js` muestra "largo / máximo" al escribir, pasa a ámbar al 90 % y a
rojo al llenarse. Si el valor se asigna por JS, llamar `swRefreshCounters()`;
`swOpenModal()` ya lo hace al abrir un modal.

```blade
<input type="text" id="nombre" class="sw-input" maxlength="50">
<small class="sw-field-counter" data-sw-counter="nombre"></small>
```

## Total alineado a la derecha — `.sw-total-panel-end`

Añadido a `.sw-total-panel`, lo pega a la derecha con el texto alineado a la
derecha (cierres de factura, retenciones).

## Campo de búsqueda con selector — `.sw-search-field`

Un solo campo con el selector de "buscar por" pegado a la izquierda del buscador.

```html
<div class="sw-search-field">
    <select name="campo" class="sw-select sw-search-field-select" aria-label="Buscar por">
        <option value="nombre">Nombre</option>
        <option value="documento">Documento</option>
    </select>
    <div class="sw-input-icon-wrap sw-search-field-input">
        <i class="fa-solid fa-search sw-input-icon" aria-hidden="true"></i>
        <input type="text" name="buscarTexto" class="sw-input sw-input-has-icon"
               placeholder="Escribe lo que buscas">
    </div>
</div>
```

## Filtros plegables de listado

Por debajo de 576px los filtros se esconden detrás de un botón "Filtros"; desde
576px quedan en la fila de siempre. Usa el collapse de la librería con `data-sw-collapse` (igual que `data-toggle="collapse"`, pero sin chocar con el JS de Bootstrap en las apps que todavía lo cargan).

```html
<div class="sw-list-filter-row">
    <div class="sw-list-filter-main">...buscador...</div>

    <button type="button" class="sw-btn sw-btn-light sw-list-filters-toggle"
            data-sw-collapse data-target="#filtros"
            aria-controls="filtros" aria-expanded="false">
        <span>Filtros <span class="sw-list-filters-count">2</span></span>
        <i class="fa-solid fa-chevron-down sw-list-filters-chevron" aria-hidden="true"></i>
    </button>

    <div id="filtros" class="sw-list-filters-panel collapse">
        <div class="sw-list-filter-control sw-list-filter-control-sm">...</div>
    </div>

    <div class="sw-list-filter-actions">...botón Buscar...</div>
</div>
```

Con filtros activos, abrir el panel desde el servidor (`collapse show` y
`aria-expanded="true"`) para que se vea qué está aplicado.

## Tabla que pasa a tarjetas — `.sw-table-cards`

Por debajo de 992px cada fila se ve como tarjeta: el título arriba, los datos en
dos columnas con su etiqueta y las acciones abajo, en botones de 44px. En tablet
van dos tarjetas por fila. En escritorio la tabla no cambia.

```html
<div class="sw-table-wrap sw-list-table-wrap sw-table-cards-wrap">
    <table class="sw-table sw-table-min-xl sw-table-cards">...</table>
</div>
```

- No hay que escribir `data-label` en cada celda: `swLabelTableCards()` lo toma
  del `<thead>` al cargar. Para cambiar una etiqueta, escribir su `data-label`.
- La primera columna es el título: poner ahí lo que identifica al registro
  (nombre), no un número de fila ni un checkbox.
- `.sw-table-cards-full` en un `<td>` lo muestra a todo el ancho (observaciones).
- La celda con `.sw-table-actions` recibe `.sw-table-cards-actions` sola.
- Si las filas llegan por AJAX, llamar `swLabelTableCards(contenedor)`.
- **Menos campos por tarjeta:** con más de 5 o 6 columnas la tarjeta se vuelve
  larguísima. Marcar con `.sw-table-cards-hide` el `<th>` de las columnas
  secundarias: en tarjeta se ocultan y en escritorio se ven igual. Solo para
  datos que también están en la ficha del registro; nunca el estado ni las
  acciones.
- No usar en reportes donde se comparan cifras entre filas: ahí se mantiene el
  scroll horizontal.

### Tabla de captura (inputs por fila) — `.sw-table-cards-form`

Para tablas con campos editables, como el detalle de un depósito. Junto a
`.sw-table-cards`, cada fila es una tarjeta de una columna y cada campo ocupa
todo el ancho (44px de alto). La primera celda es una casilla con su etiqueta al
lado: escribir `data-label="Incluir"` en ella.

```html
<div class="sw-table-wrap sw-table-cards-wrap">
    <table class="sw-table sw-detail-table sw-table-cards sw-table-cards-form">
        <thead><tr><th>Sel.</th><th>Descripción</th><th>Valor</th><th>Concepto</th></tr></thead>
        <tbody>
            <tr>
                <td data-label="Incluir"><input type="checkbox" name="chk[]"></td>
                <td><input class="sw-input" name="descripcion[]"></td>
                <td><input class="sw-input" name="valor[1]" inputmode="decimal"></td>
                <td><input class="sw-input" name="concepto[1]"></td>
            </tr>
        </tbody>
    </table>
</div>
```

## Botón con carga — `data-sw-loading`

En el `<form>`. Al enviar, el botón muestra el spinner con ese texto y se ignora
un segundo envío, así no se guarda dos veces.

```blade
<form action="{{ route('modulo.store') }}" method="post"
      class="needs-validation" novalidate data-sw-loading="Guardando…">
```

- No actúa si la validación falla ni si el formulario abre otra pestaña (PDF).
- En envíos por `fetch`: `swSetLoading(boton, true, 'Guardando…')` y, al terminar
  o fallar, `swSetLoading(boton, false)`.

## SweetAlert2

El override `vendor-sweetalert2.css` ya está incluido en `soffi-ui.css`. Cargar
la hoja de Soffi UI después de SweetAlert2; no crear overrides por aplicación.
La API de `Swal.fire()` se conserva y hereda tokens de tema, botones, inputs,
iconos, toast, foco y `prefers-reduced-motion`.

## Familias canónicas

- Página: `.sw-crud-page`, `.sw-crud-container`, `.sw-crud-head`, `.sw-crud-title`, `.sw-crud-actions`.
- Layout base: `.sw-app`, `.sw-body`, `.sw-main`, `.sw-footer`, `.sw-footer-links` (topbar y sidebar tienen su propia familia, ver abajo).
- Filtros y listados: `.sw-list-card`, `.sw-list-toolbar`, `.sw-list-search`, `.sw-list-filter-row`, `.sw-list-filter-main`, `.sw-list-filter-control` (`.sw-list-filter-control-sm` para selectores cortos), `.sw-list-filter-actions`, `.sw-list-meta`, `.sw-list-count`, `.sw-list-context`.
- Tablas: `.sw-table-wrap`, `.sw-list-table-wrap`, `.sw-table`, `.sw-table-min-md`, `.sw-table-min-lg`, `.sw-table-min-xl`, `.sw-table-actions`, `.sw-bico` (+ `:disabled` para acciones no disponibles), `.sw-row-menu`/`.sw-row-menu-dropdown`/`.sw-row-menu-item` (menu "..." de acciones secundarias por fila), `.sw-bico-hide-compact`/`.sw-row-menu-compact-only` (mueven una acción de fila al menú "..." por debajo de 1200px; usar con 3+ acciones; en `.sw-row-menu` crea un menú que solo existe por debajo de 1200px), `.sw-money`.
- Formularios: `.sw-field`, `.sw-label`, `.sw-input`, `.sw-select`, `.sw-textarea`, `.sw-error`, `.sw-required`, `.sw-hint`, `.sw-hint-error`, `.sw-form-actions`.
- Tabs: `.sw-panel-tabs`, `.sw-panel-card`, `.sw-panel-tab-pane`.
- Resúmenes funcionales: `.sw-section-block`, `.sw-section-title`, `.sw-data-grid`, `.sw-data-item`, `.sw-data-label`, `.sw-data-value`, `.sw-total-panel`, `.sw-total-label`, `.sw-total-value`, `.sw-total-copy`.
- Avatares e imágenes: `.sw-user-avatar` (+ modificador `.sw-avatar-lg`), `.sw-report-logo`, `.sw-logo-preview` (combinar con `.sw-card` para fondo/borde), `.sw-table-thumb` (miniatura 40px en filas de tabla, ej. imagen de producto).
- Dashboard: `.sw-metric`, `.sw-metrics-grid` (solo si el usuario pide métricas), `.sw-quicklink-grid`, `.sw-quicklink`, `.sw-quicklink-icon`, `.sw-quicklink-title`, `.sw-quicklink-subtitle`, `.sw-chart-card`, `.sw-chart-wrap`, `.sw-chart-empty`.

## Utilidades

> ⚠️ **Las utilidades de Bootstrap NO existen en este sistema.** `row`, `col-*`,
> `mb-4`, `d-flex`, `justify-content-between`, `h-100`, `text-right`,
> `font-weight-bold`, `text-muted`, `w-100`… no tienen CSS y fallan en silencio:
> el layout se rompe sin ningún error visible. Usar siempre la versión `sw-`.

**Grid** — `.sw-row` + `.sw-col-4` / `.sw-col-6` / `.sw-col-8` / `.sw-col-12`.
Los `sw-col-*` son 100% en móvil y toman su fracción desde 768px. El gutter sale
del padding de la columna, así que un `sw-col-*` **siempre** va dentro de un
`.sw-row`. Para campos cortos (números, códigos, porcentajes) que en celular
no necesitan todo el ancho, agregar `.sw-col-xs-1` … `.sw-col-xs-12`, que rigen
desde 0px: `sw-col-xs-6 sw-col-4` da 2 por fila en celular y 3 desde 768px.

**Display / flex** — `.sw-d-flex`, `.sw-d-block`, `.sw-d-none`, `.sw-flex-wrap`,
`.sw-flex-column`, `.sw-flex-row`, `.sw-align-items-start|end|center|stretch`,
`.sw-align-self-start|end|center`,
`.sw-justify-content-start|end|center|between|around`.

**Responsive** (para cabeceras que se apilan en móvil):
`.sw-flex-sm-row` (≥576), `.sw-flex-md-row` (≥768), `.sw-flex-lg-row` (≥992),
`.sw-align-items-sm-center`, `.sw-align-items-md-center|start`,
`.sw-align-items-lg-center|start`, `.sw-justify-content-lg-end`.

Patrón típico de cabecera de card:

```html
<div class="sw-d-flex sw-flex-column sw-flex-md-row sw-justify-content-between sw-align-items-md-center sw-mb-3">
    <div>
        <h2 class="sw-card-title sw-mb-1">Título</h2>
        <p class="sw-card-body sw-mb-0">Subtítulo.</p>
    </div>
    <span class="sw-badge sw-badge-success">Activo</span>
</div>
```

**Espaciado** — escala `0=0, 1=.25rem, 2=.5rem, 3=1rem, 4=1.5rem, 5=3rem`:
`.sw-mt-0..4`, `.sw-mb-0..4`, `.sw-mr-0|2|3`, `.sw-ml-0|2`, `.sw-pt-3|4`,
`.sw-pb-0|3|4`, `.sw-px-4`, `.sw-py-2|3|5`, `.sw-p-0`.
Variantes responsive para resetear al subir de breakpoint:
`.sw-mb-sm-0`, `.sw-mt-sm-0`, `.sw-ml-sm-2`, `.sw-mr-sm-2`, `.sw-mb-md-0`,
`.sw-mt-md-0`, `.sw-mb-lg-0`, `.sw-mt-lg-0`, `.sw-mr-lg-3`, `.sw-mb-xl-0`,
`.sw-mt-xl-0`.

**Texto y otros** — `.sw-text-left|center|right`, `.sw-text-muted`,
`.sw-text-3xs|2xs|xs|sm|base|md|lg|lg-plus|xl|2xl|3xl`,
`.sw-text-success`, `.sw-font-bold`, `.sw-nowrap`, `.sw-h-100`, `.sw-border-0`,
`.sw-border-bottom`.

`text-left`, `text-center` y `text-right` (sin prefijo) están aliasados a sus
equivalentes `sw-` por compatibilidad con vistas heredadas. Es la **única**
excepción; en código nuevo usar el prefijo.

Si falta una utilidad, agregarla a `src/base/utilities.css` y reconstruir.
No inventar clases sueltas por vista.

El CSS de cada clase no se copia aquí: vive en `src/components/*.css` (en una
app, `vendor/soffiweb/soffi-ui/src/components/`). Para saber si una clase existe
y en qué archivo está, usar [classes.md](classes.md) con una búsqueda, sin
leerlo completo.

---

## Modal con botón cerrar — HTML

Abrir y cerrar **siempre** con `swOpenModal(id)` / `swCloseModal(id)` de
`soffi-ui.js`. Nunca con `style.display` a mano ni con `data-toggle="modal"`
(no hay Bootstrap en el proyecto).

```html
<button type="button" class="sw-btn sw-btn-primary" onclick="swOpenModal('exampleModal')">
    Abrir
</button>

<div class="sw-modal-backdrop" id="exampleModal">
    <div class="sw-modal" role="dialog" aria-modal="true" aria-labelledby="exampleModalTitle" tabindex="-1">
        <div class="sw-modal-title" id="exampleModalTitle">
            <span>Título del modal</span>
            <button type="button" class="sw-modal-close" onclick="swCloseModal('exampleModal')" aria-label="Cerrar">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>
        <div class="sw-modal-body">
            Contenido del modal aquí. Visible en ambos temas.
        </div>
        <div class="sw-modal-actions">
            <button class="sw-btn sw-btn-ghost" onclick="swCloseModal('exampleModal')">
                Cancelar
            </button>
            <button class="sw-btn sw-btn-primary">
                Confirmar
            </button>
        </div>
    </div>
</div>
```

### Sin cuerpo — `.sw-modal-no-body`

Para confirmaciones en las que el título ya lo dice todo: solo título y botones.
El título pregunta por la acción y nombra qué se afecta ("¿Cerrar el período
enero 2027?"). Si hay una consecuencia que explicar, usar `.sw-modal-body`. No
poner el mensaje en un `.sw-alert`: las alertas se cierran solas y dejan el hueco.
Los campos ocultos del formulario no cuentan como cuerpo.

```html
<div class="sw-modal sw-modal-sm sw-modal-no-body" role="dialog" aria-modal="true" aria-labelledby="estadoTitulo">
    <div class="sw-modal-title" id="estadoTitulo">
        <span>¿Cerrar el período enero 2027?</span>
        <button type="button" class="sw-modal-close" onclick="swCloseModal('estado')" aria-label="Cerrar">&times;</button>
    </div>
    <form method="post" data-sw-loading="Procesando…">
        <input type="hidden" name="id" value="">
        <div class="sw-form-actions">
            <button type="button" class="sw-btn sw-btn-ghost" onclick="swCloseModal('estado')">Cancelar</button>
            <button type="submit" class="sw-btn sw-btn-primary">Cerrar período</button>
        </div>
    </form>
</div>
```

Dentro de un formulario parcial reutilizado, cerrar sin hardcodear el id:

```html
<button type="button" class="sw-btn sw-btn-ghost"
        onclick="swCloseModal(this.closest('.sw-modal-backdrop').id)">
    Cerrar
</button>
```

**Notas:**
- La visibilidad la controla la clase `.is-open`, no `style.display`.
- `swOpenModal()` mueve el modal a `<body>`: dentro de `.sw-main` (que anima
  opacidad) un `position: fixed` queda atrapado bajo el topbar.
- El clic en el backdrop y la tecla `Escape` cierran el modal.
- Ancho: `.sw-modal-sm` para confirmaciones, `.sw-modal` por defecto y
  `.sw-modal-lg` para formularios o contenido amplio.
- `.sw-modal-mobile-full` (opcional) junto a `.sw-modal`: por debajo de 576px
  el modal ocupa toda la ventana. Úsalo en formularios largos.
- El foco pasa al primer campo al abrir, queda atrapado dentro del modal y
  vuelve al botón que lo abrió al cerrar.
- El backdrop y `Escape` cierran por defecto. Para un modal obligatorio usar
  `data-modal-backdrop="static"` y/o `data-modal-escape="false"`.
- La X (`.sw-modal-close`) usa `var(--bc)` que cambia automático light/dark
- Hover a color primary (`var(--p)`)
- Icono con Font Awesome `fa-xmark`
- `justify-content: space-between` en título alinea X a derecha

---

## Collapse / acordeón — HTML

```html
<button type="button" class="sw-btn sw-btn-ghost sw-btn-sm"
        data-toggle="collapse" data-target="#detalle-1" aria-expanded="false">
    <i class="fa fa-chevron-down"></i>
    <span class="sw-ml-2">Ver detalle</span>
</button>

<div id="detalle-1" class="collapse" data-parent="#acordeon">
    ...
</div>
```

- Lo maneja `swToggleCollapse()` vía listener global; no requiere `onclick`.
- El panel arranca oculto salvo que traiga `.show`.
- `data-parent` en el panel lo vuelve acordeón (cierra a sus hermanos).
- `.collapse` / `.show` conservan el nombre sin prefijo `sw-` por
  compatibilidad con las vistas que ya los usaban.

---

## Validación de formularios

Marcar el `<form>` y dejar que `soffi-ui.js` haga el resto:

```html
<form action="..." method="post" class="needs-validation" novalidate>
    <div class="sw-field">
        <label class="sw-label" for="celular">Celular <span class="sw-required">*</span></label>
        <input type="text" id="celular" name="celular" class="sw-input"
               required pattern="[0-9]{7,15}" title="Debe tener entre 7 y 15 dígitos">
        @error('celular')
            <small class="sw-hint-error">{{ $message }}</small>
        @enderror
    </div>
</form>
```

- Valida al enviar; pinta `sw-error` en el campo y agrega un
  `<small class="sw-hint-error">` con el mensaje, igual que un error de servidor.
- Mensajes en español, generados desde `field.validity`.
- `title` se usa como mensaje cuando falla el `pattern`.
- `novalidate` es obligatorio: sin él el navegador muestra su propio tooltip.

---

# Componentes nuevos en 0.3.0 (unificación de las 4 apps)

Estos venían de una sola app y pasan al estándar.

## Toast — `.sw-alert-toast` (venía de SoffiFac)

Aviso corto que flota sobre el contenido y se cierra solo. **Distinto de
`.sw-alert`**, que es un bloque fijo que se queda en el flujo de la página.

```html
<div class="sw-alert sw-alert-success sw-alert-toast">
    <i class="fa-solid fa-circle-check"></i>
    Producto creado correctamente
</div>
```

`swInitAlerts()` (en `soffi-ui.js`, corre solo en `DOMContentLoaded`) le agrega
el botón de cerrar, lo auto-cierra a los 7s (`SW_ALERT_TIMEOUT`) y apila varios
toasts con `swStackAlerts()`.

Cuándo usar cuál:

| Caso | Clase |
|---|---|
| "Guardado correctamente" | `.sw-alert .sw-alert-toast` |
| Lista de errores de validación | `.sw-alert` solo |
| Mensaje largo o contextual | `.sw-alert` solo |

> Sofficon puede seguir usando `sweetalert2`: el override canónico vive en
> `vendor-sweetalert2.css` y se incluye en `soffi-ui.css`.

## Banner de impersonación — `.sw-impersonation-banner` (venía de SoffiFac)

La barra que avisa "estás viendo el sistema como Juan Pérez — salir".

```html
<div class="sw-impersonation-banner">
    <span class="sw-impersonation-banner-text">
        <i class="fa-solid fa-user-secret"></i>
        Estás viendo el sistema como <strong>{{ $usuario->name }}</strong>
    </span>
    <a href="{{ route('impersonate.leave') }}" class="sw-btn sw-impersonation-banner-exit">
        Salir
    </a>
</div>
```

No lleva la clase `.sw-alert` a propósito: debe quedarse visible mientras dure
la sesión impersonada, así que no entra en `swInitAlerts()` ni se auto-cierra.

## Totales anclados — `.sw-table-totals` (venía de gesnom `dev`)

Modificador opt-in: tabla que cierra con una fila de sumas en el `tfoot`.
Dentro de un `.sw-list-table-wrap` los totales quedan anclados al pie mientras
se scrollea.

```html
<div class="sw-list-table-wrap">
    <table class="sw-table sw-table-totals">
        <tbody>...</tbody>
        <tfoot>
            <tr>
                <th class="sw-table-total-label" colspan="3">Totales del rol</th>
                <td>1 234,56</td>
            </tr>
        </tfoot>
    </table>
</div>
```

La tabla normal no lleva la clase y su `tfoot` queda sin tratamiento.

## Resumen de rol — `.sw-rol-summary` (venía de gesnom `dev`)

Banda compacta con el contexto vigente (rol, periodo) sobre un listado.

```html
<div class="sw-rol-summary">
    <div class="sw-rol-summary-main">
        <span class="sw-rol-summary-tag">Rol vigente</span>
        <h2 class="sw-rol-summary-title">Nómina junio 2026</h2>
    </div>
    <div class="sw-rol-summary-stats">
        <div class="sw-rol-summary-stat">
            <span class="sw-rol-summary-label">Empleados</span>
            <span class="sw-rol-summary-value">42</span>
        </div>
        <div class="sw-rol-summary-stat">
            <span class="sw-rol-summary-label">Total</span>
            <span class="sw-rol-summary-value">18 420,00 <span class="sw-rol-summary-unit">USD</span></span>
        </div>
    </div>
</div>
```

## Regla anti doble-espaciado (venía de SoffiFac)

```css
.sw-mb-3 > .sw-field,
.sw-mb-4 > .sw-field { margin-bottom: 0; }
```

Evita el hueco doble en el patrón `sw-col-* sw-mb-3 > sw-field`: la columna ya
aporta el margen, el `.sw-field` no debe sumar el suyo encima.

---

# Utilidades nuevas en 0.11.0

Componentes sin dependencias externas. Todos soportan tema claro y oscuro.

## Dropdown — `.sw-dropdown*`

```html
<div class="sw-dropdown">
    <button type="button" aria-haspopup="true" aria-expanded="false"
            aria-controls="menu-acciones" onclick="swToggleDropdown(this)">
        Acciones
    </button>
    <div id="menu-acciones" class="sw-dropdown-menu" role="menu">
        <a class="sw-dropdown-item" href="/perfil" role="menuitem">Perfil</a>
        <button class="sw-dropdown-item" type="button" role="menuitem">Exportar</button>
    </div>
</div>
```

`.sw-dropdown-menu-start` alinea el menú a la izquierda. El JS cierra menús
abiertos con clic externo o `Escape`. `.sw-dropdown-divider` dibuja una línea
de separación entre grupos y agrega espacio vertical intencional.

## Spinner — `.sw-spinner*`

Indicador de carga. Variantes: `.sw-spinner-sm`, `.sw-spinner-lg` y
`.sw-spinner-light` para fondos oscuros.

```html
<span class="sw-spinner" role="status" aria-label="Cargando"></span>
```

## Tooltip — `.sw-tooltip`

Tooltip CSS para texto corto. El elemento debe ser enfocable si contiene
información necesaria para teclado.

```html
<button type="button" class="sw-tooltip" data-tooltip="Guardar cambios"
        aria-label="Guardar cambios">💾</button>
<span class="sw-tooltip sw-tooltip-bottom" data-tooltip="Ayuda" tabindex="0">?</span>
```

## Switch — `.sw-switch*`

Control booleano basado en checkbox nativo. Mantener `label` asociado para
preservar teclado y accesibilidad.

```html
<label class="sw-switch">
    <input class="sw-switch-input" type="checkbox" name="activo">
    <span class="sw-switch-track" aria-hidden="true"><span class="sw-switch-thumb"></span></span>
    <span class="sw-switch-label">Cuenta activa</span>
</label>
```

## Skeleton — `.sw-skeleton*`

Placeholder para contenido que todavía carga. Variantes: `.sw-skeleton-text`,
`.sw-skeleton-title`, `.sw-skeleton-avatar` y `.sw-skeleton-media`.

Para una composición estable, usar `.sw-skeleton-card`,
`.sw-skeleton-layout`, `.sw-skeleton-row` y `.sw-skeleton-content`. El ancho
de la tarjeta se configura con `--sw-skeleton-card-width`; cada placeholder
acepta `--sw-skeleton-width` y `--sw-skeleton-height`.

```html
<div class="sw-card sw-skeleton-card" aria-busy="true" aria-label="Cargando">
    <div class="sw-skeleton-layout">
        <div class="sw-skeleton-row">
            <span class="sw-skeleton sw-skeleton-avatar" aria-hidden="true"></span>
            <div class="sw-skeleton-content">
                <span class="sw-skeleton sw-skeleton-title" aria-hidden="true"></span>
                <span class="sw-skeleton sw-skeleton-text" aria-hidden="true"></span>
            </div>
        </div>
        <span class="sw-skeleton sw-skeleton-media" aria-hidden="true"></span>
    </div>
</div>
```

## Stepper — `.sw-stepper*`

Flujo de pasos. Marcar paso actual con `.is-active`, pasos terminados con
`.is-complete` y usar `.sw-stepper-vertical` para orientación vertical.

```html
<ol class="sw-stepper" aria-label="Progreso">
    <li class="sw-step is-complete"><span class="sw-step-marker">1</span><span class="sw-step-content"><strong class="sw-step-title">Datos</strong></span></li>
    <li class="sw-step is-active"><span class="sw-step-marker">2</span><span class="sw-step-content"><strong class="sw-step-title">Confirmación</strong></span></li>
</ol>
```

Para pasos informativos que no registran avance (instrucciones, "flujo
sugerido"), agregar `.sw-stepper-guide`: marcadores en primario y conector
tenue. No combinar con `.is-active` ni `.is-complete`, y no simular esos
estados para darle color a una guía.

```html
<ol class="sw-stepper sw-stepper-vertical sw-stepper-guide" aria-label="Flujo sugerido">
    <li class="sw-step"><span class="sw-step-marker">1</span><span class="sw-step-content"><strong class="sw-step-title">Revisar empleados</strong><span class="sw-step-description">Validar datos activos.</span></span></li>
</ol>
```

El conector lo dibuja el componente (`::after` de cada paso menos el último):
no agregar líneas ni separadores a mano. En horizontal ocupa el espacio libre
después del texto y se oculta por debajo de 768px; en vertical va centrado bajo
el marcador y crece con títulos o descripciones de varias líneas. `.is-complete`
se pinta con el acento de marca (`--a`, con el check en `--ac`), `.is-active` con
el primario (`--p`).

## Impresión — `.sw-print-*`

En impresión se ocultan topbar, sidebar, footer y `.sw-print-hide`. Mostrar
contenido exclusivo con `.sw-print-only`; separar páginas con
`.sw-print-break-before`, `.sw-print-break-after` o `.sw-print-avoid-break`.

```html
<button class="sw-print-hide" type="button" onclick="window.print()">Imprimir</button>
<p class="sw-print-only">Documento generado para impresión</p>
```

El paquete incluye los estilos `@media print`; no requiere JavaScript.

## Actualizaciones 0.11.1–0.11.3

- Cada utilidad tiene página propia en la galería y navegación anterior/siguiente.
- `.sw-dropdown-divider` usa una línea real (`border-top`) y conserva separación
  vertical entre grupos.
- Skeleton composable: `.sw-skeleton-card`, `.sw-skeleton-layout`,
  `.sw-skeleton-row`, `.sw-skeleton-content`, `--sw-skeleton-card-width`,
  `--sw-skeleton-width` y `--sw-skeleton-height`.
- `.sw-row-menu-dropdown` se portaliza a `<body>` mediante JS cuando abre. Esto
  evita recorte por `overflow` y mantiene el menú sobre columnas sticky.
- `.is-table-sticky-displaced` muestra el separador de la columna sticky cuando
  todavía existe desplazamiento horizontal.

La lógica `gal*` usada en la galería es demo; aplicaciones deben usar la API
`sw*` del paquete.

---

# Componentes de contenido

## Action card — `.sw-action-card` (nuevo)

Icono arriba, título, descripción, botón de ancho completo. Ninguna de las 4
apps lo tenía — lo más cercano era `.sw-quicklink` (horizontal, sin botón).
Pensado para pantallas de selección de acción: "Importar datos", accesos a
módulos, selección de tipo de operación.

```html
<div class="sw-action-card-grid">
    <div class="sw-action-card">
        <div class="sw-action-card-icon sw-action-card-icon-primary">
            <i class="fa-solid fa-building"></i>
        </div>
        <h3 class="sw-action-card-title">Departamentos</h3>
        <p class="sw-action-card-desc">
            Importa o actualiza la lista de departamentos desde Excel/CSV.
        </p>
        <a href="{{ route('import.departamentos') }}" class="sw-btn sw-btn-primary sw-action-card-action">
            <i class="fa-solid fa-file-import"></i> Ir a importación
        </a>
    </div>
</div>
```

Variantes de color del icono (mismo criterio que `.sw-metric-icon-*`):
`-primary`, `-secondary`, `-accent`, `-success`, `-warning`, `-info`.

Deshabilitada (ej. "Próximamente"): agregar `.sw-action-card-disabled` a
`.sw-action-card` y usar un `<span>` en vez de `<a>` para la acción — no hay
JS que dependa de la clase, es solo opacidad.

## Insignia que se reduce a icono

En listados con muchas columnas, una insignia puede quedar solo con el icono
cuando la tabla, con las insignias completas, no cabe en el ancho visible:

```html
<span class="sw-badge sw-badge-collapsible sw-badge-success" title="Activa">
    <i class="fa-solid fa-circle"></i>
    <span class="sw-badge-label">Activa</span>
</span>
```

Requisitos: la tabla debe ir dentro de `.sw-list-table-wrap`, el texto dentro
de `.sw-badge-label` y conviene un `title` (el texto sigue disponible para
lectores de pantalla). Reacciona al ancho del listado, no al de la ventana, vía
`swSyncCollapsibleBadges()` (se conecta solo al cargar; llamarla tras inyectar
contenido dinámico). Sin JS la insignia conserva el texto.


# Referencia complementaria

Clases que existen en el CSS y que las secciones anteriores solo mencionan
con atajos (`start|end|center`). Aquí van con su nombre exacto.

## Utilidades: nombres exactos

| Grupo | Clases |
| --- | --- |
| Alineación de ítems | `.sw-align-items-center`, `.sw-align-items-end`, `.sw-align-items-stretch` |
| Alineación responsive | `.sw-align-items-md-start` (≥768px), `.sw-align-items-lg-start` (≥992px) |
| Alineación propia | `.sw-align-self-center`, `.sw-align-self-end` |
| Justificación | `.sw-justify-content-center`, `.sw-justify-content-end`, `.sw-justify-content-around` |
| Display / flex | `.sw-d-grid`, `.sw-flex-grow-1` |
| Separación | `.sw-gap-2` (`.5rem`), `.sw-gap-3` (`1rem`) |
| Margen superior | `.sw-mt-1`, `.sw-mt-2`, `.sw-mt-3`, `.sw-mt-4`, `.sw-mt-5`, `.sw-mt-auto` (empuja al final de un flex en columna) |
| Margen inferior | `.sw-mb-2`, `.sw-mb-5` |
| Margen derecho | `.sw-mr-2`, `.sw-mr-3` |
| Margen vertical | `.sw-my-3` (`1rem`), `.sw-my-4` (`1.5rem`) |
| Relleno | `.sw-p-3`, `.sw-pt-4`, `.sw-pb-3`, `.sw-pb-4`, `.sw-py-3`, `.sw-py-5` |
| Color de texto | `.sw-text-primary`, `.sw-text-info`, `.sw-text-warning`, `.sw-text-error`, `.sw-text-inverse` (texto sobre fondo primario) |
| Texto | `.sw-text-uppercase`, `.sw-small` (`--sw-text-sm`) |
| Fondo y borde | `.sw-bg-success`, `.sw-border-primary` (35 % del primario), `.sw-border-success` (40 % del éxito) |

## Botones, badges y cards: tamaños

| Clase | Qué hace |
| --- | --- |
| `.sw-btn-xs` | Botón extra chico (`--sw-text-xs`, radio `sm`). Para acciones dentro de una celda. |
| `.sw-btn-xl` | Botón extra grande (`--sw-text-xl`, relleno `0.9rem 2rem`). |
| `.sw-btn-icon` | Botón cuadrado 38 × 38 px, solo icono. Poner siempre `aria-label`. |
| `.sw-badge-sm` | Badge chico (`--sw-text-2xs`). |
| `.sw-badge-lg` | Badge grande (`--sw-text-base`). |
| `.sw-card-lg` | Card con más aire (`1.6rem 1.8rem`). Par grande de `.sw-card-compact`. |

## Formularios: estados

| Clase | Qué hace |
| --- | --- |
| `.sw-select-empty` | Pone el `<select>` en color atenuado mientras no tiene valor. La agrega y quita sola `soffi-ui.js` según `select.value`. |
| `.sw-date-empty` | Igual, para `input[type=date\|time\|datetime-local]` vacíos. |
| `.sw-file-input-btn` | Botón "Seleccionar archivo" dentro de `.sw-file-input`. |
| `.sw-file-input-native` | `<input type="file">` real, oculto visualmente (1 × 1 px) pero accesible; el wrapper dibuja el control. |

## Tablas: detalle expandible y de captura

```html
<tr class="sw-table-detail-row">
    <td colspan="5">
        <div class="sw-table-detail">
            <div class="sw-table-detail-item">
                <span class="sw-table-detail-label">Cliente</span>
                <span class="sw-table-detail-value">ACME S.A.</span>
            </div>
        </div>
    </td>
</tr>
```

- `.sw-table-detail`: grid de 3 columnas con los datos de la fila expandida.
- `.sw-table-detail-item`: un dato (etiqueta arriba, valor abajo).
- `.sw-table-detail-label`: etiqueta en mayúsculas, atenuada.
- `.sw-table-detail-value`: valor en color de texto base.
- `.sw-detail-table`: tabla de **captura** de líneas (factura, compra): celdas con más aire, inputs de 38 px, sin flechas en `input[type=number]`, pie `tfoot` resaltado.
- `.sw-table-thumb-lg`: miniatura de 64 px (la base `.sw-table-thumb` es de 40 px).
- `.sw-row-error` / `.sw-row-warning`: fondo rojo o ámbar suave en el `<tr>` completo (8 % y 10 % mezclado con la superficie).

## Paginación y layout auxiliar

- `.sw-pagination-nav`: `<nav>` dentro de `.sw-list-pagination`. Resumen a la izquierda y botones a la derecha; en celular (<576px) se apila.
- `.sw-sticky-aside`: columna lateral fija (`top: 92px`). Por debajo de 992px vuelve a `static`.
- `.sw-content-stack`: grid vertical con separación `--sw-spacing-lg`. Sustituye a varios `.sw-mb-4`.
- `.sw-row-gap`: añade `row-gap` entre filas de un `.sw-row`.
- `body.sw-modal-open`: la pone `swOpenModal()` y la quita `swCloseModal()`; bloquea el scroll del fondo. No agregarla a mano.

## Action card: tamaños de grid y de acción

- `.sw-action-card-grid-sm` (mínimo 180px por card) y `.sw-action-card-grid-lg` (280px) cambian cuántas cards caben por fila. Se pueden ajustar con `--sw-grid-min`.
- `.sw-action-card-action-sm`: botón de acción chico y centrado (`align-self: center`).
- `.sw-action-card-action-xs`: botón muy chico, pegado a la derecha (`align-self: flex-end`).
- Sin modificador el botón ocupa todo el ancho. Los modificadores van junto a `.sw-action-card-action`.
- Colores del icono: `.sw-action-card-icon-secondary`, `.sw-action-card-icon-accent`, `.sw-action-card-icon-success`, `.sw-action-card-icon-warning` y `.sw-action-card-icon-info` (además de `-primary`).

## Dashboard: layout

```html
<div class="sw-dashboard-grid">
    <div class="sw-dashboard-main">
        <div class="sw-metrics-grid">...</div>
        <div class="sw-card sw-chart-card">...</div>
    </div>
    <aside class="sw-dashboard-aside">
        <div class="sw-quicklink-grid">...</div>
        <div class="sw-card">...actividad reciente...</div>
    </aside>
</div>
```

- `.sw-dashboard-grid`: dos columnas, principal (2fr) y lateral (mínimo 300px). Por debajo de 1200px pasa a una columna.
- `.sw-dashboard-main` y `.sw-dashboard-aside`: apilan sus hijos con separación `--sw-spacing-lg`. Dentro de `-aside`, `.sw-quicklink-grid` va en una sola columna.
- `.sw-metrics-grid-sm` (mínimo 150px) y `.sw-metrics-grid-lg` (230px); la base es 190px. Por debajo de 576px las métricas van en 2 columnas.
- `.sw-quicklink-grid-sm` (180px) y `.sw-quicklink-grid-lg` (260px); la base es 220px.

## Métricas: icono y tendencia

- Colores de `.sw-metric-icon`: `.sw-metric-icon-primary`, `.sw-metric-icon-accent`, `.sw-metric-icon-info` y `.sw-metric-icon-secondary`.
- `.sw-metric-trend`: variación bajo el valor (por ejemplo "+12 %"), en línea con icono. Se combina con `.sw-metric-trend-up` (verde, sube) o `.sw-metric-trend-down` (rojo, baja).
- `.sw-metric-trend-note`: texto de comparación ("vs mes anterior"), atenuado y de peso normal, dentro de `.sw-metric-trend`.

```html
<div class="sw-metric-trend sw-metric-trend-up">
    <i class="fa-solid fa-arrow-up"></i> 12 %
    <span class="sw-metric-trend-note">vs mes anterior</span>
</div>
```

## Tarjetas de gráfico: tamaños

`.sw-chart-card` mide 360px de alto mínimo y su `.sw-chart-wrap` 270px. Con
`.sw-chart-card-lg` el área del gráfico sube a 300px; con `.sw-chart-card-sm`
la card baja a 320px y el gráfico a 230px.

## Dona con leyenda

```html
<div class="sw-donut-wrap">
    <div class="sw-donut-canvas">
        <canvas id="donut"></canvas>
        <div class="sw-donut-total">
            <span class="sw-donut-total-value">1.240</span>
            <span class="sw-donut-total-label">Total</span>
        </div>
    </div>
    <div class="sw-donut-legend">
        <div class="sw-donut-legend-item">
            <span class="sw-donut-legend-dot" style="background: var(--p)"></span>
            <span class="sw-donut-legend-label">Ventas</span>
            <span class="sw-donut-legend-value">62 %</span>
        </div>
    </div>
</div>
```

- `.sw-donut-wrap`: dona a la izquierda y leyenda a la derecha.
- `.sw-donut-canvas`: contenedor de 130 × 130 px para el `<canvas>`.
- `.sw-donut-total`: capa centrada sobre la dona, sin captura de clics. `-value` es la cifra y `-label` la etiqueta en `--sw-text-3xs`, mayúsculas.
- `.sw-donut-legend`: columna de ítems. `-item` es la fila; `-dot` el punto de color (el color va inline); `-label` el nombre con elipsis; `-value` el valor en negrita.

## Actividad reciente

```html
<div class="sw-activity-list">
    <div class="sw-activity-item">
        <span class="sw-activity-icon sw-activity-icon-venta"><i class="fa-solid fa-arrow-up"></i></span>
        <div class="sw-activity-body">
            <span class="sw-activity-title">Factura 001-0123</span>
            <span class="sw-activity-subtitle">Hace 5 minutos</span>
        </div>
        <span class="sw-activity-amount sw-activity-amount-venta">$120,00</span>
    </div>
</div>
```

- `.sw-activity-list`: lista vertical; `.sw-activity-item` es una fila con borde inferior (la última no lo lleva).
- `.sw-activity-icon`: círculo de 36px. Colores: `.sw-activity-icon-venta` (primario) y `.sw-activity-icon-compra` (acento).
- `.sw-activity-body`: ocupa el espacio restante. Contiene `.sw-activity-title` (una línea, negrita) y `.sw-activity-subtitle` (atenuado).
- `.sw-activity-amount`: monto a la derecha, números tabulares. `.sw-activity-amount-venta` va en verde y `.sw-activity-amount-compra` en acento.

## Stepper: descripción

`.sw-step-description`: texto de apoyo bajo el título de un paso del stepper
(`--sw-text-sm`, atenuado).

## Product card — `.sw-product-card`

Tarjeta de catálogo: imagen, etiqueta, valoración, precio y botón de compra.
Usar en catálogos de producto o de servicio, no en listados CRUD (para eso
están las tablas).

```html
<div class="sw-product-card-grid">
    <article class="sw-product-card">
        <div class="sw-product-card-media">
            <img src="..." alt="Nombre del producto">
            <span class="sw-product-card-tag sw-product-card-tag-accent">
                <i class="fa-solid fa-bolt"></i> Oferta
            </span>
            <button type="button" class="sw-product-card-fav" aria-label="Guardar" aria-pressed="false">
                <i class="fa-regular fa-heart"></i>
            </button>
        </div>
        <div class="sw-product-card-body">
            <h3 class="sw-product-card-title">Nombre del producto</h3>
            <p class="sw-product-card-desc">Descripción corta.</p>
            <ul class="sw-product-card-meta">
                <li><i class="fa-solid fa-clock"></i> 23 horas</li>
            </ul>
            <div class="sw-product-card-foot">
                <span class="sw-rating" aria-label="4.7 de 5">
                    <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                    <span class="sw-rating-value">4.7</span>
                </span>
                <span class="sw-product-card-price">$39<small>.00</small></span>
            </div>
            <button type="button" class="sw-btn sw-btn-primary sw-product-card-cta">Comprar ahora</button>
        </div>
    </article>
</div>
```

| Clase | Qué hace |
| --- | --- |
| `.sw-product-card-grid` | Grid automático (mínimo 250px por card). `.sw-product-card-grid-sm` baja a 200px y `.sw-product-card-grid-lg` sube a 300px; también acepta `--sw-grid-min` y `--sw-grid-cols`. |
| `.sw-product-card` | Card en columna con borde y esquinas `--rl`. |
| `.sw-product-card-media` | Zona de imagen, proporción 16:10, la imagen se recorta con `object-fit: cover`. |
| `.sw-product-card-tag` | Etiqueta flotante arriba a la izquierda sobre la imagen. Colores: `.sw-product-card-tag-accent`, `.sw-product-card-tag-success`, `.sw-product-card-tag-warning`. |
| `.sw-product-card-fav` | Botón de favorito arriba a la derecha. Se marca con `aria-pressed="true"` (color acento, corazón sólido). **No hay JS**: la app alterna el atributo. |
| `.sw-product-card-body` | Cuerpo que ocupa el resto de la altura, para alinear todos los pies en una fila. |
| `.sw-product-card-title` | Título, máximo 2 líneas. |
| `.sw-product-card-desc` | Descripción, máximo 2 líneas. |
| `.sw-product-card-meta` | Lista de datos con icono (duración, categoría). |
| `.sw-product-card-foot` | Fila con valoración a la izquierda y precio a la derecha, empujada al fondo. |
| `.sw-product-card-price` | Precio grande en color primario; `<small>` para los decimales. |
| `.sw-product-card-cta` | Botón a todo el ancho, junto con `.sw-btn`. |

## Rating — `.sw-rating`

Estrellas en línea (color de advertencia, 11px) con un `.sw-rating-value`
opcional al final (número atenuado y en negrita). Poner siempre `aria-label`
con la nota ("4.7 de 5") en el contenedor, porque las estrellas son iconos.

## Profile card — `.sw-profile-card`

Tarjeta de persona o usuario: avatar con anillo, estado, descripción y dos
acciones divididas al pie.

```html
<div class="sw-profile-card-grid">
    <article class="sw-profile-card">
        <div class="sw-profile-card-head">
            <div class="sw-profile-card-avatar-wrap">
                <span class="sw-user-avatar sw-avatar-lg sw-profile-card-avatar">
                    <img src="..." class="sw-user-avatar-img" alt="">
                </span>
                <span class="sw-profile-card-status" title="Activo"></span>
            </div>
            <div class="sw-row-menu">...menú "…" (ver Menú de acciones por fila)...</div>
        </div>
        <h3 class="sw-profile-card-name">Ana Torres</h3>
        <p class="sw-profile-card-role"><i class="fa-solid fa-location-dot"></i> Panamá, PA</p>
        <p class="sw-profile-card-desc">Contadora senior, 6 años en nómina.</p>
        <div class="sw-profile-card-actions">
            <a href="mailto:..." class="sw-profile-card-action"><i class="fa-regular fa-envelope"></i> Enviar correo</a>
            <a href="..." class="sw-profile-card-action"><i class="fa-solid fa-pen"></i> Editar perfil</a>
        </div>
    </article>
</div>
```

| Clase | Qué hace |
| --- | --- |
| `.sw-profile-card-grid` | Grid automático (mínimo 260px). `.sw-profile-card-grid-sm` baja a 210px y `.sw-profile-card-grid-lg` sube a 310px. |
| `.sw-profile-card-head` | Fila superior: avatar a la izquierda, menú de acciones a la derecha. |
| `.sw-profile-card-avatar-wrap` | Anillo en degradado primario → acento alrededor del avatar. |
| `.sw-profile-card-avatar` | Avatar con borde interior del color de fondo. Va junto a `.sw-user-avatar`. |
| `.sw-profile-card-status` | Punto de estado en la esquina del avatar: verde (activo). `.sw-profile-card-status-away` ámbar (ausente), `.sw-profile-card-status-offline` gris (sin conexión). |
| `.sw-profile-card-name` | Nombre en negrita. |
| `.sw-profile-card-role` | Línea de rol o ubicación con icono primario a la izquierda. |
| `.sw-profile-card-desc` | Descripción, máximo 3 líneas. |
| `.sw-profile-card-actions` | Barra de dos columnas pegada a los bordes del card, separada por una línea. |
| `.sw-profile-card-action` | Cada enlace de la barra: centrado, color primario, con fondo de superficie al pasar el cursor. |
