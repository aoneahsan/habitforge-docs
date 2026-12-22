---
id: mcp
title: "Connecter un assistant IA à HabitForge"
description: "Connectez un assistant IA à HabitForge par MCP : l’adresse, les étapes pour Claude, ChatGPT, Claude Code et Cursor, l’accord et les suppressions confirmées."
slug: /developers/mcp
sidebar_label: "Assistants IA (MCP)"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - développeurs
---

# Connecter un assistant IA (MCP)

**Claude, ChatGPT et d’autres assistants peuvent lire vos habitudes et pointer pour vous quand vous le leur demandez.** Dites-lui *« J’ai médité ce matin »* et il pointe l’habitude ; demandez *« Quelles habitudes ai-je manquées cette semaine ? »* et il lit vos pointages. Chaque assistant vous envoie d’abord sur une page de HabitForge, où vous choisissez ce à quoi il a accès.

## Quelle est l’adresse ? {#what-is-the-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

Elle est aussi dans **Réglages → Autres applications**, avec un bouton pour la copier. Vous ne collez jamais de clé dans un assistant.

## Comment connecter chaque assistant ? {#how-do-you-connect-each-assistant}

Ces applications déplacent leurs menus d’une version à l’autre. Si une étape ne correspond pas à ce que vous voyez, cherchez **Connectors** dans les réglages de l’application.

### Claude {#claude}

1. Dans Claude, ouvrez **Settings → Connectors** et choisissez **Add custom connector**.
2. Nommez-le HabitForge et collez l’adresse ci-dessus.
3. Appuyez sur **Connect**. Claude ouvre une page de HabitForge ; cochez ce à quoi il peut accéder et approuvez.

### ChatGPT {#chatgpt}

1. Dans ChatGPT, ouvrez **Settings → Apps and connectors**, et activez developer mode sous **Advanced**.
2. Choisissez **Create**, nommez-le HabitForge et collez l’adresse ci-dessus.
3. Quand ChatGPT ouvre une page de HabitForge, cochez ce à quoi il peut accéder et approuvez.

### Claude Code {#claude-code}

```bash
claude mcp add --transport http habitforge https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

Tapez ensuite `/mcp` dans Claude Code et choisissez **habitforge** pour vous connecter.

### Cursor {#cursor}

Ajoutez ceci à `~/.cursor/mcp.json`, enregistrez, et appuyez sur le bouton de connexion que Cursor affiche à côté de HabitForge :

```json
{ "mcpServers": { "habitforge": { "url": "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp" } } }
```

## Que demande la page d’accord ? {#what-does-the-consent-page-ask}

Elle nomme l’application, montre l’adresse vers laquelle elle vous renverra, et liste ce à quoi elle peut accéder, dans les mêmes groupes qu’une [clé d’accès](./authentication.md#what-do-the-scopes-mean) : **Lire** est coché, **Modifier** et **Supprimer** ne le sont pas. Vous pouvez lui donner un nom, comme *Claude sur mon portable*. Rien n’est partagé tant que vous n’avez pas approuvé.

## Comment se passent les suppressions ? {#how-are-removals-handled}

Un assistant ne supprime jamais en une seule étape. Quand il veut supprimer une habitude ou annuler un pointage, il reçoit un lien vers une page de HabitForge qui montre exactement ce qui disparaîtrait ; vous le supprimez là, ou vous laissez faire et la demande expire d’elle-même après dix minutes.

## Comment le déconnecter ? {#how-do-you-disconnect-it}

**Réglages → Autres applications → Applications connectées → Retirer.** L’assistant est coupé aussitôt, même au milieu d’une conversation.
