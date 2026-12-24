# Responsive — celular, tablet y escritorio

Adaptar no es solo achicar botones: en celular cambia **la forma** de la
pantalla. Toda vista se diseña y se revisa en tres anchos.

| Ancho de prueba | Rango | Qué cambia |
|---|---|---|
| 390 (probar también 360) | menos de 576px | una columna, filtros plegados, botones a todo el ancho |
| 768 | de 576 a 991px | tarjetas de a dos (desde 768px), cabecera apilada |
| 1440 | 992px o más | tabla completa, acciones a la derecha |

El sidebar va encima del contenido por debajo de 1200px y fijo desde ahí.

## Lo que el paquete ya hace solo

Usando el markup estándar no hay que escribir nada para esto. No duplicarlo:

- `sw-crud-head` se apila por debajo de 992px.
- `sw-crud-actions` pasa a botones de ancho completo por debajo de 576px.
- `sw-form-actions` se apila en celular con la acción principal arriba.
- `sw-col-*` ocupa 100% por debajo de 768px.
- `sw-list-filters-panel` se pliega por debajo de 576px.

## Reglas por tipo de pantalla

### Listado

- **Tabla:** `sw-table-cards` en la tabla y `sw-table-cards-wrap` en su
  contenedor. Es la opción por defecto en todo listado administrativo.
- **Primera columna:** lo que identifica al registro (nombre, con el código o
  documento debajo en `sw-table-subtitle`). Es el título de la tarjeta.
- **Largo de la tarjeta:** título + 3 o 4 datos + estado + acciones. Con más de
  5 o 6 columnas, marcar las secundarias con `sw-table-cards-hide` (solo lo que
  también está en la ficha). Una tarjeta con 8 campos hace una pantalla de
  22 filas de casi 7 000px. Dejar un número **par** de campos visibles: van de a
  dos y uno impar queda solo en una fila (ocultar uno solo puede alargar la
  lista). Medir el alto de la página antes y después.
- **Filas por página:** 10 en celular. Paginar es mejor que una lista infinita
  de tarjetas.
- **Filtros:** el buscador siempre visible; los demás dentro de
  `sw-list-filters-panel`, con `sw-list-filters-toggle` y su contador. Con algún
  filtro activo, el panel llega abierto desde el servidor.
- **Botones de cabecera:** con dos, `sw-crud-actions-row` (van lado a lado). Una etiqueta larga baja de línea dentro del botón. Con
  tres o más, `data-sw-overflow="1"`: queda el principal y el resto pasa a "Más
  acciones".
- **Acciones de fila:** máximo tres a la vista; el resto en `sw-row-menu`.

```blade
<div class="sw-table-wrap sw-list-table-wrap sw-table-cards-wrap">
    <table class="sw-table sw-table-min-xl sw-table-cards">
        <thead><tr><th>Socio</th><th>Fecha</th><th class="sw-text-right">Total</th><th>Estado</th><th>Acciones</th></tr></thead>
        ...
    </table>
</div>
```

**Cuándo no usar tarjetas:** reportes donde se comparan cifras entre filas
(balances, roles de pago). Ahí se deja el scroll horizontal, con la columna que
identifica la fila o la de acciones fija (`sw-table-sticky-col`).

**Tabla con inputs por fila** (detalle de un depósito, líneas de una factura):
en un modal de celular los campos quedan de 40px y no se puede escribir. Usar
`sw-table-cards sw-table-cards-form`: cada fila es una tarjeta con campos a
todo el ancho. Ver `components.md`.

### Formulario y modal

- Una columna en celular. Campos cortos relacionados (desde/hasta, cantidad y
  precio) pueden ir de a dos con `sw-col-xs-6`.
- `sw-modal-lg` para formularios, con `sw-modal-mobile-full` si es largo: en
  celular ocupa toda la pantalla y hay un solo scroll. Más de unos 12 campos, o
  pasos que dependen entre sí: página propia o `sw-stepper`, no modal.
- Nada de scroll dentro de scroll: ni una tabla con scroll lateral dentro de un
  modal con scroll vertical.
- El teclado del celular tapa media pantalla: el botón de guardar va al final
  del formulario, nunca fijo encima de los campos.
- Teclado correcto: `type="email"`, `type="tel"`, `inputmode="decimal"` para
  dinero, `inputmode="numeric"` para cédula y RUC (con `type="text"`, para no
  perder los ceros iniciales).
- No usar `autofocus`: en celular abre el teclado sin que nadie lo pida.

### Detalle o ficha

- Datos en `sw-data-grid`; en celular queda en una columna.
- Orden: qué es y en qué estado está → total o dato clave → acciones → detalle.

### Dashboard

- Métricas de a dos por fila en celular (`sw-col-xs-6 sw-col-4`).
- Un gráfico por fila. Con más de 6 etiquetas en el eje, mostrar una de cada dos.

### Reporte

- En pantalla chica, primero los totales y después el detalle.
- Ofrecer PDF o Excel para el detalle ancho en vez de forzarlo en la pantalla.

## Tabs y botones de cabecera

- **Nombres cortos:** una o dos palabras. El título de la pantalla ya dice de
  qué se trata: "Cuentas" y "Por socio", no "Listado de cuentas" y "Resumen por
  socio". En botones: "Agregar", "Nuevo", "PDF".
- **Muchos tabs** (4, 6 o más): se quedan todos a la vista y pasan a otra fila.
  `sw-tabs` y `sw-panel-tabs` lo hacen solos; no agregar scroll lateral ni
  esconderlos en un menú.
- Comprobar a 320px que ningún texto se salga de su botón o tab.

## Reglas generales

- **Nada desborda de lado.** El único scroll horizontal permitido es dentro de
  `sw-table-wrap`.
- **Tocar con el dedo:** en celular, botones de acción de al menos 44px de alto y
  8px entre ellos.
- **Nada depende de pasar el cursor.** Lo que solo aparece con `hover` o en un
  tooltip no existe en celular: ponerlo a la vista o en un menú.
- **Textos largos:** probar con un nombre de 60 caracteres. Se parte en líneas o
  se recorta con el texto completo accesible; nunca empuja el layout.
- **No esconder información** en celular para que "quepa". Si un dato sobra ahí,
  probablemente sobra también en escritorio.
- `<meta name="viewport" content="width=device-width, initial-scale=1">`, sin
  bloquear el zoom.
- Los cortes son los de `tokens.md` (576, 768, 992, 1200). No inventar otros ni
  escribir `@media` en la vista.

## Lista de cierre

Revisar en 360, 390, 768 y 1440, en claro y oscuro:

- [ ] Sin scroll horizontal de página.
- [ ] El listado se ve como tarjetas y cada dato tiene su etiqueta.
- [ ] La primera línea de la tarjeta dice de qué registro se trata.
- [ ] Filtros plegados, con contador si hay activos.
- [ ] La acción principal se ve sin buscarla.
- [ ] El modal se puede llenar, enviar y cerrar en 360px. Abrir también el de
      **editar**, que suele ser el más largo, con datos cargados.
- [ ] Cada campo mide al menos 44px de alto y se ve completo mientras se escribe.
- [ ] Probado con textos largos, montos grandes y lista vacía.

Prueba rápida de desborde en la consola del navegador (debe dar `[]`):

```js
[...document.querySelectorAll('body *')].filter(e => !e.closest('.sw-table-wrap') && e.getBoundingClientRect().right > innerWidth + 1)
```
