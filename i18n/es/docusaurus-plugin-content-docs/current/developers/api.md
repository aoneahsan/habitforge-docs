---
id: api
title: "API de HabitForge: dirección base y OpenAPI"
description: "La API REST de HabitForge: su dirección base, el archivo OpenAPI 3.1 con todas las rutas y campos, los recursos, la paginación por cursor y los límites."
slug: /developers/api
sidebar_label: Referencia de la API
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desarrolladores
---

# La API de HabitForge

**Una sola API REST para tus hábitos, descrita por completo en un archivo OpenAPI que sale del mismo código.**

## ¿Cuál es la dirección base? {#what-is-the-base-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $HABITFORGE_KEY" "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/habits?limit=5"
```

## ¿Dónde está la referencia completa? {#where-is-the-full-reference}

| Archivo | Dirección |
|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.json) |
| Lo mismo, en Markdown | [`/v1/openapi.md`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.md) |

Los dos salen del código con el que funciona la API, así que ninguno enumera una ruta que no existe ni omite una que sí.

## ¿Cuáles son los recursos? {#what-are-the-resources}

| Recurso | Qué contiene | Puede |
|---|---|---|
| `habits` | Tus hábitos: señal, rutina, recompensa, recordatorio, días que tocan | listar, obtener, crear, actualizar, eliminar |
| `habit_schedules` | Todos los horarios que ha tenido un hábito; uno nuevo empieza hoy | listar, obtener, crear |
| `habit_pauses` | Cuándo se pausó y se reanudó cada hábito | listar, obtener, crear, actualizar |
| `checkins` | Todos los días en que marcaste un hábito como hecho | listar, obtener, crear, eliminar |
| `settings` | Idioma, inicio de la semana, zona horaria, recordatorios, apariencia | listar, obtener, actualizar |
| `notifications` | Tus notificaciones, y si las leíste | listar, obtener, actualizar |
| `points` · `achievements` | Lo que ganaste y desbloqueaste | listar, obtener |
| `household` · `household_members` | Tu hogar y quiénes están en él | listar, obtener |
| `friends` · `friend_posts` · `friend_comments` · `friend_likes` | Tus amistades y su actividad, tal como la muestran tus novedades | listar, obtener |
| `challenges` · `challenge_members` | Los retos a los que te uniste y quiénes participan | listar, obtener |
| `habit_days` · `challenge_days` · `calendar` | Los días que tocan tus hábitos y las fechas de tus retos | listar, obtener |

Un registro hecho mediante la API cuenta exactamente igual que uno hecho en el panel: la racha, la cuerda y los
puntos se mueven de la misma forma, y rige el mismo plazo para registrar.

## ¿Cómo funciona la paginación? {#how-does-pagination-work}

Las listas llegan con **20 filas por página**, **50 como máximo**. Una página con más filas después lleva `meta.next_cursor`; devuélvelo
como `cursor` para pedir la siguiente. Un cursor es un marcador, así que un registro hecho mientras lees no desplaza
las filas.

## ¿Y los límites y los errores? {#what-about-limits-and-errors}

Son iguales en todas las rutas: mira [Claves de acceso](./authentication.md#what-are-the-rate-limits).
