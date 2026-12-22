---
id: mcp
title: "Conectar um assistente de IA ao HabitForge"
description: "Conecte um assistente de IA ao HabitForge por MCP: o endereço, os passos para Claude, ChatGPT, Claude Code e Cursor, a aprovação e as exclusões confirmadas."
slug: /developers/mcp
sidebar_label: Assistentes de IA (MCP)
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desenvolvedores
---

# Conectar um assistente de IA (MCP)

**Claude, ChatGPT e outros assistentes podem ler os seus hábitos e fazer o seu check-in quando você pede.** Diga
*“Meditei hoje de manhã”* e ele faz o check-in do hábito; pergunte *“que hábitos perdi esta semana?”* e ele lê
os seus check-ins. Cada assistente manda você antes a uma página do HabitForge, onde você escolhe o que ele pode alcançar.

## Qual é o endereço? {#what-is-the-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

Ele também está em **Configurações → Outros apps**, com um botão de copiar. Você nunca cola uma chave em um assistente.

## Como se conecta cada assistente? {#how-do-you-connect-each-assistant}

Esses apps mudam os menus de lugar entre uma versão e outra. Se um passo não corresponder ao que você vê, procure **Connectors**
nas configurações do app.

### Claude {#claude}

1. No Claude, abra **Settings → Connectors** e escolha **Add custom connector**.
2. Dê o nome HabitForge e cole o endereço acima.
3. Aperte **Connect**. O Claude abre uma página do HabitForge; marque o que ele pode alcançar e aprove.

### ChatGPT {#chatgpt}

1. No ChatGPT, abra **Settings → Apps and connectors** e ligue o modo de desenvolvedor em **Advanced**.
2. Escolha **Create**, dê o nome HabitForge e cole o endereço acima.
3. Quando o ChatGPT abrir uma página do HabitForge, marque o que ele pode alcançar e aprove.

### Claude Code {#claude-code}

```bash
claude mcp add --transport http habitforge https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

Depois digite `/mcp` dentro do Claude Code e escolha **habitforge** para entrar.

### Cursor {#cursor}

Adicione isto a `~/.cursor/mcp.json`, salve e aperte o botão de login que o Cursor mostra ao lado de HabitForge:

```json
{ "mcpServers": { "habitforge": { "url": "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp" } } }
```

## O que a página de aprovação pergunta? {#what-does-the-consent-page-ask}

Ela diz o nome do app, mostra o endereço para o qual ele vai mandar você de volta e lista o que ele pode alcançar, nos mesmos grupos
de uma [chave de acesso](./authentication.md#what-do-the-scopes-mean): **Ler** marcado, **Mudar** e **Excluir** não.
Você pode dar um rótulo a ele, como *Claude no meu notebook*. Nada é compartilhado até você aprovar.

## Como são tratadas as exclusões? {#how-are-removals-handled}

Um assistente nunca exclui em um só passo. Quando ele quer excluir um hábito ou desfazer um check-in, recebe um link para uma
página do HabitForge que mostra exatamente o que sairia; você exclui ali, ou deixa como está, e o pedido expira
sozinho depois de dez minutos.

## Como se desconecta? {#how-do-you-disconnect-it}

**Configurações → Outros apps → Apps conectados → Remover.** O assistente perde o acesso na hora, mesmo no meio de uma conversa.
