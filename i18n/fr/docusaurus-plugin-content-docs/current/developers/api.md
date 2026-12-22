---
id: api
title: "API HabitForge : adresse de base et OpenAPI"
description: "L’API REST de HabitForge : son adresse de base, le fichier OpenAPI 3.1 qui décrit chaque route et chaque champ, les ressources, la pagination et les limites."
slug: /developers/api
sidebar_label: "Référence de l’API"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - développeurs
---

# L’API HabitForge

**Une seule API REST pour vos habitudes, décrite en entier par un fichier OpenAPI tiré de la même source.**

## Quelle est l’adresse de base ? {#what-is-the-base-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $HABITFORGE_KEY" "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/habits?limit=5"
```

## Où est la référence complète ? {#where-is-the-full-reference}

| Fichier | Adresse |
|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.json) |
| La même chose, en Markdown | [`/v1/openapi.md`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.md) |

Les deux viennent du code que l’API exécute : aucun ne cite donc une route qui n’existe pas, ni n’en oublie une qui existe.

## Quelles sont les ressources ? {#what-are-the-resources}

| Ressource | Ce qu’elle contient | Opérations |
|---|---|---|
| `habits` | Vos habitudes : déclencheur, routine, récompense, rappel, jours prévus | lister, lire, créer, modifier, supprimer |
| `habit_schedules` | Chaque rythme qu’une habitude a eu ; un nouveau commence aujourd’hui | lister, lire, créer |
| `habit_pauses` | Quand chaque habitude a été mise en pause et reprise | lister, lire, créer, modifier |
| `checkins` | Chaque jour où vous avez marqué une habitude comme faite | lister, lire, créer, supprimer |
| `settings` | Langue, début de semaine, fuseau horaire, rappels, apparence | lister, lire, modifier |
| `notifications` | Vos notifications, et si vous les avez lues | lister, lire, modifier |
| `points` · `achievements` | Ce que vous avez gagné et débloqué | lister, lire |
| `household` · `household_members` | Votre foyer et qui en fait partie | lister, lire |
| `friends` · `friend_posts` · `friend_comments` · `friend_likes` | Vos amis et leur activité, telle que votre fil l’affiche | lister, lire |
| `challenges` · `challenge_members` | Les défis que vous avez rejoints et leurs participants | lister, lire |
| `habit_days` · `challenge_days` · `calendar` | Vos jours prévus et les dates de vos défis | lister, lire |

Un pointage fait par l’API compte exactement comme un pointage fait sur le tableau de bord : la série, la corde et les points bougent de la même façon, et le délai pour pointer s’applique.

## Comment marche la pagination ? {#how-does-pagination-work}

Les listes arrivent par **20 lignes par page**, **50 au plus**. Une page suivie d’une autre porte `meta.next_cursor` ; renvoyez-le dans `cursor` pour obtenir la page suivante. Un curseur est un marque-page : un pointage fait pendant votre lecture ne décale donc pas les lignes.

## Et les limites et les erreurs ? {#what-about-limits-and-errors}

Elles sont les mêmes sur toutes les routes : voir [Clés d’accès](./authentication.md#what-are-the-rate-limits).
