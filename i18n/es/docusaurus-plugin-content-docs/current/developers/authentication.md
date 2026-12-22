---
id: authentication
title: "Claves de acceso de HabitForge: permisos y límites"
description: "Crea una clave de acceso de HabitForge, elige qué puede leer, cambiar o eliminar, vuelve a verla en los diez minutos tras iniciar sesión y respeta los límites."
slug: /developers/authentication
sidebar_label: Claves de acceso
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desarrolladores
---

# Claves de acceso

**Una clave de acceso permite que tu propio script use HabitForge en tu nombre, dentro de lo que marcas.** Empieza con `hf_pat_` y
va en el encabezado `Authorization`.

## ¿Cómo se crea una clave? {#how-do-you-make-a-key}

1. Abre **Configuración → Otras apps** y elige **Crear una clave**.
2. Ponle el nombre del lugar donde va a vivir, por ejemplo *Conteo de la mañana en mi hoja de cálculo*.
3. Marca lo que puede hacer, grupo por grupo. **Leer** viene marcado; **Cambiar** y **Eliminar**, no.
4. Elige cuánto dura: 30, 90 o 365 días. Una clave que solo puede leer también puede no vencer nunca.
5. Cópiala. HabitForge la muestra completa esta única vez.

## ¿Puedes volver a ver una clave? {#can-you-see-a-key-again}

Sí, dentro de los **diez minutos después de iniciar sesión**. Pasado ese tiempo, HabitForge te pide iniciar sesión otra vez y entonces la muestra. Con el
inicio de sesión en dos pasos activado, también pide un código. Quien encuentre tu computadora abierta una hora después no puede leer tus
claves en la pantalla.

## ¿Qué significan los permisos? {#what-do-the-scopes-mean}

| Permiso | Deja que una clave |
|---|---|
| `habits:read` · `habits:write` · `habits:delete` | Vea, cambie y elimine tus hábitos, sus horarios y sus pausas |
| `checkins:read` · `checkins:write` · `checkins:delete` | Vea tus registros, registre y deshaga un registro |
| `settings:read` · `settings:write` | Vea y cambie tu configuración |
| `notifications:read` · `notifications:write` | Vea tus notificaciones y las marque como leídas |
| `points:read` · `achievements:read` | Vea tus puntos y los logros que desbloqueaste |
| `household:read` · `friends:read` · `challenges:read` | Vea tu hogar, la actividad de tus amistades y tus retos, solo lectura |
| `calendar:read` | Lea juntos los días de tus hábitos y las fechas de tus retos |

## ¿Cómo se reemplaza o se quita una clave? {#how-do-you-replace-or-remove-a-key}

**Reemplazar** emite una clave nueva y deja funcionando la anterior durante 24 horas, así que un script se puede pasar a la nueva sin
interrupciones. **Quitar** detiene una clave al instante.

## ¿Cómo se conecta una app sin una clave? {#how-does-an-app-connect-without-a-key}

Un asistente u otra app usa la [conexión MCP](./mcp.md): te envía a una página de HabitForge, marcas a qué
puede llegar, y nunca ve una clave.

## ¿Cuáles son los límites de uso? {#what-are-the-rate-limits}

Cada clave y cada app conectada puede enviar **120 solicitudes por minuto**. Tu cuenta también tiene un total diario, que fija
tu plan y comparten todas las claves y las apps, así que crear más claves nunca lo sube. Los encabezados `RateLimit-Limit`,
`RateLimit-Remaining` y `RateLimit-Reset` dicen cómo vas; pasado un límite, la API responde `429` con
`Retry-After`.

## ¿Cómo se ve un error? {#what-does-an-error-look-like}

```json
{ "error": { "code": "scope_required", "message": "This credential needs the habits:delete permission.", "details": { "scope": "habits:delete" }, "correlation_id": "req_…" } }
```

Programa según `code`; `message` es para las personas. Una regla de HabitForge, como el límite de hábitos de tu plan, responde
`409 conflict` con la regla en `message`. Incluye el `correlation_id` si nos escribes sobre una solicitud.

| Estado | Lo que suele significar |
|---|---|
| `400` | Falta un campo o no está permitido |
| `401` | La clave falta, venció o se quitó |
| `403` | A la clave le falta un permiso, o tienes que iniciar sesión otra vez para ver una clave |
| `404` | No hay nada tuyo en esa dirección |
| `409` | Una regla de HabitForge rechazó el cambio |
| `429` | Demasiadas solicitudes; espera lo que diga `Retry-After` |
