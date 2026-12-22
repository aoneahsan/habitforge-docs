---
id: index
title: "Desarrolladores: API, MCP, webhooks y dos pasos"
description: "Usa HabitForge desde un script, un asistente de IA, otra app o tu calendario: una API, una conexión para asistentes, webhooks firmados y dos pasos al entrar."
slug: /developers
sidebar_label: Resumen
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desarrolladores
---

# HabitForge para desarrolladores

**Tus hábitos no tienen que vivir solo en HabitForge.** Una hoja de cálculo puede contar tus registros cada mañana,
Claude puede registrar por ti cuando le dices que saliste a correr, y tu propio servidor puede enterarse en el momento en que termina
una racha. Todo lo de aquí funciona en todos los planes, Gratis incluido, y cada puerta se abre solo hasta donde tú marcas.

## ¿Cuál necesitas? {#which-one-do-you-need}

| Quieres | Usa |
|---|---|
| Que un script o una app tuya lea o cambie tus hábitos | Una [clave de acceso](./authentication.md) y la [API](./api.md) |
| Que Claude, ChatGPT, Claude Code o Cursor trabajen con tus hábitos | La [conexión MCP](./mcp.md) |
| Que tu servidor se entere cuando algo cambia | [Webhooks](./webhooks.md) |
| Los días de tus hábitos y las fechas de tus retos en Google Calendar, Outlook o Apple Calendar | Un [calendario por suscripción](./calendar-feed.md) |
| Tu cuenta protegida mientras todo esto está encendido | [Inicio de sesión en dos pasos](./two-step-sign-in.md) |

## ¿A qué puede llegar? {#what-can-it-reach}

- **Lo tuyo, completo:** los hábitos, sus horarios y sus pausas, los registros, la configuración y las notificaciones. Los puntos y los
  logros se pueden leer; se ganan, nunca se escriben.
- **Lo compartido, solo lectura:** el hogar al que perteneces, tus amistades y sus publicaciones tal como las muestran tus novedades, y los
  retos a los que te uniste. Nada desde fuera de HabitForge publica, comenta, da me gusta, invita, se une ni sale.
- **Nunca:** los hábitos de otra persona, nada de lo que ve la administración, ni tus pagos.

## ¿Qué vale, uses lo que uses? {#what-holds-whichever-way-you-use}

- Una clave o un asistente actúa en tu nombre y no va más allá. La base de datos comprueba cada fila contra tu cuenta, así que una
  conexión no puede llegar a lo que tu propia pantalla no puede.
- Eliminar nunca está activado de forma predeterminada. Es una marca aparte, y un asistente que quiere eliminar algo te envía
  primero a HabitForge para confirmarlo.
- Todas las claves, conexiones y direcciones de webhook están en **Configuración → Otras apps**, donde puedes quitarlas al
  instante. Recibes un correo cuando se agrega una.

| Límite | Gratis | Pro | Familia |
|---|---|---|---|
| Claves de acceso | 5 | 25 | 50 |
| Solicitudes a la API al día | 5,000 | 50,000 | 100,000 |
| Direcciones de webhook | 3 | 20 | 40 |
| Conexiones de asistentes | 3 | 10 | 25 |
| Calendarios por suscripción | 2 | 10 | 20 |
