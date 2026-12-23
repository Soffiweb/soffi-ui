<?php

declare(strict_types=1);

/*
 * Genera skills/soffi-ui/classes.md: que clases sw-* define cada archivo de
 * src/. Reemplaza al CSS que antes se copiaba a mano en components.md y que se
 * desactualizaba. Correr al agregar, renombrar o quitar una clase.
 *
 * Uso:
 *   php scripts/build-class-index.php          # escribe el archivo
 *   php scripts/build-class-index.php --check  # falla si esta desactualizado
 */

$root = dirname(__DIR__);
$target = $root . '/skills/soffi-ui/classes.md';

$out = "# Índice de clases por archivo\n\n"
    . "Generado por `php scripts/build-class-index.php`. No editar a mano.\n\n"
    . "Sirve para saber **si una clase existe** y **en qué archivo está su CSS real**.\n"
    . "En una app, ese CSS está en `vendor/soffiweb/soffi-ui/src/`. El markup y los\n"
    . "ejemplos de uso están en [components.md](components.md).\n";

foreach (glob($root . '/src/{base,components}/*.css', GLOB_BRACE) ?: [] as $file) {
    preg_match_all('/\\.(sw-[a-z0-9_-]+)/', (string) file_get_contents($file), $m);
    $classes = array_unique($m[1]);
    if ($classes === []) {
        continue;
    }
    sort($classes);
    $out .= sprintf("\n**`%s`** — %s\n", substr($file, strlen($root) + 1), implode(' ', $classes));
}

if (in_array('--check', $argv, true)) {
    if (! is_file($target) || file_get_contents($target) !== $out) {
        fwrite(STDERR, "skills/soffi-ui/classes.md esta desactualizado. Correr: php scripts/build-class-index.php\n");
        exit(1);
    }
    echo "classes.md OK\n";
    exit(0);
}

file_put_contents($target, $out);
echo "classes.md actualizado\n";
