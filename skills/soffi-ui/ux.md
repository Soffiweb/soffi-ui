# UX — estados, mensajes y formularios

Reglas de comportamiento para toda vista. `components.md` dice **con qué** se
arma; este capítulo dice **cómo debe responder**.

## Estados que toda pantalla cubre

| Estado | Con qué | Regla |
|---|---|---|
| Cargando página o bloque | `sw-skeleton-card` con `aria-busy="true"` | solo si tarda más de medio segundo |
| Guardando | `data-sw-loading="Guardando…"` en el form | siempre: evita el doble registro. Si el envío no recarga la página (`fetch`), liberar el botón con `swSetLoading(boton, false)` al terminar **y también al fallar**, o se queda cargando para siempre |
| Vacío, primera vez | `sw-empty-state` | decir qué falta y ofrecer la acción: "Todavía no hay socios" + botón Agregar |
| Vacío por filtros | `sw-empty-state` | "Ningún resultado con estos filtros" + Limpiar filtros |
| Éxito | `sw-alert sw-alert-success sw-alert-toast` con `role="status"` | corto y en pasado: "Depósito guardado" |
| Error de campo | `sw-hint-error` bajo el campo | nunca solo en un toast |
| Error general | `sw-alert sw-alert-error` fijo, con `role="alert"` | no se cierra solo; conserva lo escrito (`old()`) |
| Sin permiso | `sw-alert sw-alert-info` con `data-sw-persist` | qué no puede hacer y a quién pedirlo |

Los avisos `success` e `info` se cierran solos a los 7 segundos; `error`, `warning` y
`role="note"` no. Un aviso `info` que explica la pantalla lleva `data-sw-persist`.

"Vacío por primera vez" y "vacío por filtros" son mensajes distintos: el
segundo hace creer que se perdieron los datos si dice "Sin registros".

## Formularios

- Etiqueta siempre visible. El `placeholder` es un ejemplo, no la etiqueta.
- Marcar lo obligatorio con `sw-required`. Si casi todo lo es, marcar lo opcional.
- Agrupar con `sw-section-block` cuando haya más de 6 campos.
- El orden sigue al documento o a la conversación real, no a la tabla de la base.
- Valores por defecto razonables: fecha de hoy, periodo activo, única opción
  posible ya elegida.
- Lo que calcula el sistema (número de comprobante, total) se muestra como dato,
  no como un campo que parece editable.
- Permitir pegar en todos los campos.
- `autocomplete`: el valor correcto en acceso y datos personales; `off` en
  buscadores y códigos internos.
- El botón de guardar no se deshabilita por campos incompletos: se deja pulsar y
  se muestra qué falta. `.needs-validation` lleva el foco al primer error.
- Los botones que no envían llevan `type="button"`.
- **Campos que otra librería esconde** (select2 u otro): `.needs-validation`
  marca y enfoca el `<select>` original, que está oculto. Comprobar en el
  navegador que el foco llega al control visible y que el error (borde y texto)
  se ve junto a él; si no, marcar también el control visible.

## Mensajes

Español claro y corto. Usar el trato que ya tiene la app (tú o usted) y no
mezclarlos; los ejemplos van en tú.

| En vez de | Escribir |
|---|---|
| Error 422 / Datos inválidos | Revisa los campos marcados |
| El campo identificación es inválido | La cédula debe tener 10 dígitos |
| ¿Está seguro? | ¿Anular el depósito 0296 de Ana Demo? |
| Operación exitosa | Depósito guardado |
| Aceptar / Sí | Anular depósito |
| No se pudo procesar | No se guardó porque el periodo está cerrado. Elige un periodo abierto. |

- Un error dice **qué pasó y qué hacer**.
- El botón nombra la acción (Guardar, Anular, Imprimir), no "Aceptar" ni "OK".
- La misma acción se llama igual en el botón, el modal y el aviso.
- Tildes y signos de apertura siempre. "…" en vez de "...".
- Sin nombres de tablas, códigos internos ni mensajes de excepción.

## Confirmar y deshacer

- **Reversible** (editar, activar): sin confirmación; basta el aviso.
- **Difícil de revertir** (anular, eliminar, cerrar periodo): `sw-modal-sm` que
  nombra el registro y la consecuencia. Botón `sw-btn-error` con el verbo;
  Cancelar al lado.
- **Masivo o contable:** además, decir cuántos registros afecta.
- Preferir desactivar o anular antes que eliminar, y decirlo: "Dejará de aparecer
  en los listados. Puedes activarlo de nuevo".
- Un formulario con cambios sin guardar no se cierra con un clic afuera:
  `data-modal-backdrop="static"`.

## Jerarquía

- Un solo `sw-btn-primary` por zona. Lo secundario va en `sw-btn-ghost` o
  `sw-btn-light`.
- El rojo se reserva para acciones destructivas y errores.
- El estado nunca se entiende solo por el color: el `sw-badge` lleva texto.
- Montos a la derecha con `sw-money`, siempre con dos decimales y el
  mismo formato en toda la app. Fechas `dd/mm/aaaa`, con la zona horaria de la
  app (`APP_TIMEZONE`), no en UTC.
- Ordenar listados por lo que más se busca (lo reciente primero) y mantener
  filtros, página y pestaña en la URL.

## Accesibilidad mínima

- Botón solo con ícono: `aria-label` con acción y registro ("Editar a Ana Demo").
- Íconos decorativos: `aria-hidden="true"`.
- `<button>` para acciones, `<a>` para ir a otra página. Nunca `<div onclick>`.
- Cada campo con `<label for>`; el `id` es único aunque el parcial se repita.
- Un solo `<h1>` por página y títulos en orden.
- Todo se puede usar con teclado y el foco se ve siempre. No quitar `outline` sin
  poner otro indicador.
- El modal lleva `role="dialog"`, `aria-modal="true"` y `aria-labelledby`.
- Animar solo `transform` y `opacity`, y respetar `prefers-reduced-motion`.

## Lista de cierre

- [ ] Vacío, vacío por filtros, cargando, error y sin permiso resueltos.
- [ ] Doble clic en Guardar no crea dos registros.
- [ ] Si el guardado falla sin recargar, el botón vuelve a quedar usable.
- [ ] Un error de validación conserva lo escrito y lleva al campo.
- [ ] Anular o eliminar nombra el registro y lo que va a pasar.
- [ ] Se completa la tarea principal solo con teclado.
- [ ] Textos con tildes, sin jerga y con el verbo en el botón
      (excepción: los de exportar, que dicen "PDF" o "Excel").
