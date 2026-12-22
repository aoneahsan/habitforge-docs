---
id: index
title: "Développeurs : API, MCP, webhooks, deux étapes"
description: "Utilisez HabitForge depuis un script, un assistant IA, une autre application ou votre calendrier : une API, une connexion MCP et des webhooks signés pour vous."
slug: /developers
sidebar_label: "Vue d’ensemble"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - développeurs
---

# HabitForge pour les développeurs

**Vos habitudes ne sont pas obligées de vivre seulement dans HabitForge.** Un tableur peut compter vos pointages chaque matin, Claude peut pointer pour vous quand vous lui dites que vous avez couru, et votre propre serveur peut apprendre la fin d’une série au moment où elle arrive. Tout ce qui est ici marche avec toutes les formules, Gratuit compris, et chaque porte ne s’ouvre que jusqu’où vous le cochez.

## Laquelle vous faut-il ? {#which-one-do-you-need}

| Vous voulez | Utilisez |
|---|---|
| Un script ou une application à vous qui lit ou modifie vos habitudes | Une [clé d’accès](./authentication.md) et l’[API](./api.md) |
| Claude, ChatGPT, Claude Code ou Cursor qui travaille avec vos habitudes | La [connexion MCP](./mcp.md) |
| Votre serveur prévenu quand quelque chose change | Les [webhooks](./webhooks.md) |
| Les jours de vos habitudes et les dates de vos défis dans Google Calendar, Outlook ou Apple Calendar | Un [flux de calendrier](./calendar-feed.md) |
| Votre compte protégé pendant que tout cela est activé | La [connexion en deux étapes](./two-step-sign-in.md) |

## À quoi a-t-on accès ? {#what-can-it-reach}

- **Ce qui est à vous, en entier :** les habitudes, leurs rythmes et leurs pauses, les pointages, les réglages et les notifications. Les points et les succès peuvent être lus ; ils se gagnent, ils ne s’écrivent jamais.
- **Ce qui est partagé, en lecture seule :** le foyer dont vous faites partie, vos amis et leurs publications telles que votre fil les affiche, et les défis que vous avez rejoints. Rien en dehors de HabitForge ne publie, ne commente, n’aime, n’invite, ne rejoint ni ne quitte.
- **Jamais :** les habitudes de quelqu’un d’autre, ce que voit un administrateur, et vos paiements.

## Ce qui vaut quelle que soit la voie {#what-holds-whichever-way-you-use}

- Une clé ou un assistant agit en votre nom et pas plus loin. La base de données contrôle chaque ligne par rapport à votre compte : une connexion ne peut donc pas atteindre ce que votre propre écran n’atteint pas.
- La suppression n’est jamais activée au départ. C’est une case à part, et un assistant qui veut supprimer quelque chose vous envoie d’abord dans HabitForge pour le confirmer.
- Chaque clé, chaque connexion et chaque adresse de webhook figure dans **Réglages → Autres applications**, où vous pouvez la retirer aussitôt. Vous recevez un e-mail quand on en ajoute une.

| Limite | Gratuit | Pro | Famille |
|---|---|---|---|
| Clés d’accès | 5 | 25 | 50 |
| Requêtes API par jour | 5 000 | 50 000 | 100 000 |
| Adresses de webhook | 3 | 20 | 40 |
| Connexions d’assistant | 3 | 10 | 25 |
| Flux de calendrier | 2 | 10 | 20 |
