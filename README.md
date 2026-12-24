# Soffi UI

Fuente única de estilos de las apps Soffiweb: **gesnom**, **SoffiFac**,
**SoffCaja** y **Sofficon**.

CSS y JS plano. Sin Bootstrap, sin Popper, sin jQuery, sin Tailwind, sin Vue.
**Sin Node**: el build es PHP.

- **630 clases** `sw-*` — componentes base, utilidades y layout Soffiweb
- **57 funciones** JS vanilla (modales, tabs, collapse, validación, tema, sidebar…)
- Tema claro y oscuro
- Piso de navegador: **Chrome/Edge 109 · Firefox 115 ESR · Safari 15.6**

## Por qué existe

Las 4 apps tenían su propia copia de `soffi-ui/`, las 4 declarando
`version: 0.2.0`, y **ninguna con el mismo contenido**. Dos de ellas
(SoffiFac y gesnom `dev`) acumularon 204 declaraciones de `color-mix()` sin
fallback: CSS que **no pinta** en Chrome 109, la última versión que corre en
Windows 7/8/8.1.

## Instalación en una app Laravel

```bash
composer config repositories.soffi-ui vcs https://github.com/Soffiweb/soffi-ui
composer require soffiweb/soffi-ui

php artisan vendor:publish --tag=soffi-ui --force
```

Y en el layout:

```blade
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{ asset('vendor/soffi-ui/soffi-ui.css') }}?v={{ filemtime(public_path('vendor/soffi-ui/soffi-ui.css')) }}">
<script src="{{ asset('vendor/soffi-ui/soffi-ui.js') }}?v={{ filemtime(public_path('vendor/soffi-ui/soffi-ui.js')) }}"></script>
```

Para actualizar:

```bash
composer update soffiweb/soffi-ui
php artisan vendor:publish --tag=soffi-ui --force
```

La versión queda fijada en `composer.lock`, así que siempre se sabe qué tiene
cada app — que es exactamente lo que faltaba antes.

## Relación con SoffiSkills

La skill `skills/soffi-ui/` se mantiene únicamente en este repositorio y viaja
con la misma versión que los componentes. SoffiSkills la registra como externa
en su catálogo; no mantiene una segunda copia ni la instala con su instalador.

SoffiSkills mantiene las reglas generales de arquitectura, código y verificación,
además de los procedimientos `vista-previa-ui` y `revision-ui`. Esos procedimientos
consultan esta skill para tokens, componentes, responsive, UX y compatibilidad.
No es necesario copiar esas skills a este paquete para distribuir Soffi UI.

En una app con el paquete instalado, publicar también la skill:

```bash
php artisan vendor:publish --tag=soffi-ui-skills --force
```

Repetir ese comando después de actualizar el paquete, junto al publish de assets.
Publica el bundle completo en `.claude/skills/soffi-ui/` y
`.agents/skills/soffi-ui/`, desde la versión fijada en `composer.lock`.
Las copias publicadas no se editan: los cambios visuales y su documentación
se hacen juntos aquí. Las reglas generales se cambian en SoffiSkills.

## Documentación pública

La documentación se publica automáticamente desde `skills/soffi-ui/` en:

<https://soffiweb.github.io/soffi-ui/>

El sitio usa `docs/`, `scripts/build-docs.php` y el workflow
`.github/workflows/docs.yml`; no hay una copia separada de la skill ni un VPS
que mantener. En GitHub, configurar
`Settings → Pages → Source: GitHub Actions` una sola vez.

### Tags de publish

| Tag | Qué publica | ¿Obligatorio? |
|---|---|---|
| `soffi-ui` | `dist/soffi-ui.{css,js}` → `public/vendor/soffi-ui/` | sí |
| `soffi-ui-blade` | layout y componentes → `resources/views/vendor/soffi-ui/` | no |
| `soffi-ui-skills` | skill de IA → `.claude/skills/` y `.agents/skills/` | no |

La capa Blade también funciona sin publicarla, vía el namespace `soffi-ui::`.

## Uso en React

El CSS es directamente reutilizable: `className="sw-btn sw-btn-primary"`
funciona igual que `class=`.

El JS **no**: manipula el DOM directo (`swOpenModal()` mueve el nodo a `<body>`
porque `.sw-main` crea un stacking context). Desde React usar solo el CSS
(`.sw-modal-backdrop.is-open`) y manejar el estado con React.

## Estructura

```
src/
├── tokens/        color.css · spacing.css · typography.css
├── base/          reset.css · utilities.css
└── components/    37 archivos, uno por componente o familia
js/soffi-ui.js     57 funciones vanilla
blade/             layout panel + componentes sw-* (opcional)
skills/soffi-ui/   skill de IA — este repo es su origen
dist/              salida del build. NO EDITAR
scripts/
├── build.php          concatena src/ → dist/ (corre el check antes)
└── check-compat.php   falla si hay color-mix() sin fallback u oklch()
```

## Desarrollo

```bash
php scripts/build.php                              # construir dist/
php scripts/build.php --publish-laravel=../SoffCaja  # y publicar a una app
php scripts/check-compat.php                       # solo el check de compat
php scripts/check-skills.php                       # skill vs código
```

### Reglas

1. **`dist/` y `public/vendor/soffi-ui/` no se editan a mano.** Son salida de
   build; el próximo `build.php` los sobrescribe. Todo cambio va a `src/`.
2. **Ningún `color-mix()` sin su valor estático en la línea anterior. Ningún
   `oklch()`.** El check falla el build. Ver
   [skills/soffi-ui/compat.md](skills/soffi-ui/compat.md).
3. **`font-size` solo vía token** (`--sw-text-*`).
4. **Nada de `style=""` ni `<style>` en las vistas.** Valor repetido ≥3 veces →
   clase o token en el paquete.
5. **Los alias cortos** (`--p`, `--bc`, `--su`…) no se renombran: ~550 `var(--)`
   dependen de ellos, y son lo único que gesnom legacy entiende.
6. **Las skills se editan acá**, no en cada app. Fue la causa raíz del drift.
   Todo cambio en `src/`, `js/` o `blade/` actualiza `skills/soffi-ui/` en el
   mismo commit: tokens, clases y funciones nuevas, y cualquier cambio de
   aspecto o de uso. `php scripts/check-skills.php` falla en CI si un token,
   clase o función no aparece en la skill; `scripts/skills-baseline.txt` es la
   deuda anterior al check y solo debe achicarse.

## Estado de migración

| App | Estado |
|---|---|
| **SoffCaja** | ~0 legacy de Bootstrap en vistas. La adopción más limpia. |
| **Sofficon** | migrada, pero 981 `style=""` inline en 210 blades. |
| **SoffiFac** | vistas muy migradas (7 497 usos `sw-*`); falta el fix de compat. |
| **gesnom** | `dev` tiene Soffi UI (y aportó `sw-rol-summary` y `sw-table-totals`); `main` sigue en CoreUI 1.0.2 + Bootstrap 4.0.0-beta. |

## Pendientes conocidos

- Retrofit de los `font-size` heredados en Sofficon, con QA visual por pantalla.
- Publicar los artefactos actualizados en las apps consumidoras.
- Sin tests visuales. 630 clases, dos temas, ningún snapshot.
