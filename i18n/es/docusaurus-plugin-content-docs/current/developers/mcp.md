---
id: mcp
title: "Conectar un asistente de IA a HabitForge"
description: "Conecta un asistente de IA a HabitForge mediante MCP: la dirección, los pasos para Claude, ChatGPT, Claude Code y Cursor, y la página donde das permiso."
slug: /developers/mcp
sidebar_label: Asistentes de IA (MCP)
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desarrolladores
---

# Conectar un asistente de IA (MCP)

**Claude, ChatGPT y otros asistentes pueden leer tus hábitos y registrar por ti cuando se lo pides.** Dile
*“medité esta mañana”* y registra el hábito; pregúntale *“¿qué hábitos fallé esta semana?”* y lee
tus registros. Cada asistente te envía primero a una página de HabitForge, donde eliges a qué puede llegar.

## ¿Cuál es la dirección? {#what-is-the-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

También está en **Configuración → Otras apps**, con un botón para copiarla. Nunca pegas una clave en un asistente.

## ¿Cómo se conecta cada asistente? {#how-do-you-connect-each-assistant}

Estas apps mueven sus menús de una versión a otra. Si un paso no coincide con lo que ves, busca **Connectors**
en la configuración de la app.

### Claude {#claude}

1. En Claude, abre **Settings → Connectors** y elige **Add custom connector**.
2. Ponle el nombre HabitForge y pega la dirección de arriba.
3. Presiona **Connect**. Claude abre una página de HabitForge; marca a qué puede llegar y aprueba.

### ChatGPT {#chatgpt}

1. En ChatGPT, abre **Settings → Apps and connectors** y activa el modo de desarrollador en **Advanced**.
2. Elige **Create**, ponle el nombre HabitForge y pega la dirección de arriba.
3. Cuando ChatGPT abra una página de HabitForge, marca a qué puede llegar y aprueba.

### Claude Code {#claude-code}

```bash
claude mcp add --transport http habitforge https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

Después escribe `/mcp` dentro de Claude Code y elige **habitforge** para iniciar sesión.

### Cursor {#cursor}

Agrega esto a `~/.cursor/mcp.json`, guarda y presiona el botón para iniciar sesión que Cursor muestra junto a HabitForge:

```json
{ "mcpServers": { "habitforge": { "url": "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp" } } }
```

## ¿Qué pregunta la página de permiso? {#what-does-the-consent-page-ask}

Dice el nombre de la app, muestra la dirección a la que te va a devolver y enumera a qué puede llegar, en los mismos grupos
que una [clave de acceso](./authentication.md#what-do-the-scopes-mean): **Leer** marcado, **Cambiar** y **Eliminar** sin marcar.
Puedes ponerle una etiqueta, como *Claude en mi laptop*. No se comparte nada hasta que apruebas.

## ¿Cómo se tratan las eliminaciones? {#how-are-removals-handled}

Un asistente nunca elimina en un solo paso. Cuando quiere eliminar un hábito o deshacer un registro, recibe un enlace a una
página de HabitForge que muestra exactamente lo que se iría; lo quitas ahí, o lo dejas y la solicitud vence
sola a los diez minutos.

## ¿Cómo se desconecta? {#how-do-you-disconnect-it}

**Configuración → Otras apps → Apps conectadas → Quitar.** El asistente pierde el acceso al instante, incluso a mitad de una conversación.
