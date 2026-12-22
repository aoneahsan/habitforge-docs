---
id: verify
title: "Verificar una licencia de HabitForge"
description: "Cada copia con licencia de HabitForge sirve un archivo de licencia. Comprueba una por su clave o por el dominio de la copia, y lee qué te muestra el resultado."
sidebar_label: Verificar una licencia
last_update:
  date: 2026-11-13
  author: Ahsan Mahmood
topics:
  - marca blanca
keywords:
  - verificar una licencia de habitforge
  - comprobar una clave de licencia
---

# Verificar una licencia

**Cualquiera puede comprobar si una copia de HabitForge tiene licencia.** Abre [la página de verificación](https://habitforge.aoneahsan.com/verify-license) y pega la clave de licencia o el dominio en el que funciona la copia. La respuesta viene de nuestro servicio de licencias, nunca de la propia copia.

## El archivo de licencia {#the-licence-file}

Cada copia con licencia sirve un archivo pequeño en:

```text
https://<the copy's domain>/.well-known/habitforge-white-label-license.json
```

Indica el producto, la clave de licencia, el titular y el dominio, y enlaza directamente a la página de verificación con la clave ya puesta. El certificado está junto a él, en PDF.

## Lo que muestra la comprobación {#what-the-check-shows}

El nombre del titular, las plataformas, los dominios y las fechas: cuándo se emitió y hasta cuándo duran sus actualizaciones. Nunca muestra una dirección de correo ni un precio.

| Respuesta | Qué significa |
| --- | --- |
| Licencia activa | La clave es real y la licencia está vigente |
| Emitida, todavía sin preparar | Está pagada; la copia aún se está preparando |
| Revocada | Se puso fin a la licencia, por un uso fuera de sus términos |
| Una licencia real, pero no para este dominio | El archivo indica una clave válida que no cubre ese dominio |
| No hay archivo de licencia en este dominio | El dominio no sirve ningún archivo de licencia |
