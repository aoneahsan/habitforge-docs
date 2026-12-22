---
id: authentication
title: "Clés d’accès HabitForge : permissions et limites"
description: "Créez une clé d’accès HabitForge, choisissez ce qu’elle peut lire, modifier ou supprimer, affichez-la de nouveau dans les dix minutes, et tenez les limites."
slug: /developers/authentication
sidebar_label: "Clés d’accès"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - développeurs
---

# Clés d’accès

**Une clé d’accès permet à votre propre script d’utiliser HabitForge en votre nom, dans la limite de ce que vous cochez.** Elle commence par `hf_pat_` et se place dans l’en-tête `Authorization`.

## Comment créer une clé ? {#how-do-you-make-a-key}

1. Ouvrez **Réglages → Autres applications** et choisissez **Créer une clé**.
2. Donnez-lui le nom de l’endroit où elle servira, par exemple *Compte du matin vers mon tableur*.
3. Cochez ce qu’elle peut faire, groupe par groupe. **Lire** est coché pour vous ; **Modifier** et **Supprimer** ne le sont pas.
4. Choisissez combien de temps elle dure : 30, 90 ou 365 jours. Une clé qui ne peut que lire peut aussi ne jamais expirer.
5. Copiez-la. HabitForge l’affiche en entier cette seule fois.

## Peut-on revoir une clé ? {#can-you-see-a-key-again}

Oui, dans les **dix minutes qui suivent une connexion**. Après cela, HabitForge vous demande de vous reconnecter, puis l’affiche. Avec la connexion en deux étapes activée, il demande aussi un code. Quelqu’un qui trouve votre ordinateur ouvert une heure plus tard ne peut pas lire vos clés à l’écran.

## Que veulent dire les permissions ? {#what-do-the-scopes-mean}

| Permission | Ce qu’elle permet à une clé |
|---|---|
| `habits:read` · `habits:write` · `habits:delete` | Voir, modifier et supprimer vos habitudes, leurs rythmes et leurs pauses |
| `checkins:read` · `checkins:write` · `checkins:delete` | Voir vos pointages, pointer, et annuler un pointage |
| `settings:read` · `settings:write` | Voir et modifier vos réglages |
| `notifications:read` · `notifications:write` | Voir vos notifications et les marquer comme lues |
| `points:read` · `achievements:read` | Voir vos points et les succès débloqués |
| `household:read` · `friends:read` · `challenges:read` | Voir votre foyer, l’activité de vos amis et vos défis, en lecture seule |
| `calendar:read` | Lire ensemble les jours de vos habitudes et les dates de vos défis |

## Comment remplacer ou retirer une clé ? {#how-do-you-replace-or-remove-a-key}

**Remplacer** délivre une nouvelle clé et laisse l’ancienne marcher 24 heures, pour qu’un script passe de l’une à l’autre sans interruption. **Retirer** arrête une clé aussitôt.

## Comment une application se connecte-t-elle sans clé ? {#how-does-an-app-connect-without-a-key}

Un assistant ou une autre application passe par la [connexion MCP](./mcp.md) : elle vous envoie sur une page de HabitForge, vous cochez ce à quoi elle a accès, et elle ne voit jamais de clé.

## Quelles sont les limites de débit ? {#what-are-the-rate-limits}

Chaque clé et chaque application connectée peut envoyer **120 requêtes par minute**. Votre compte a aussi un total quotidien, fixé par votre formule et partagé par toutes les clés et toutes les applications : créer plus de clés ne le relève donc jamais. Les en-têtes `RateLimit-Limit`, `RateLimit-Remaining` et `RateLimit-Reset` disent où vous en êtes ; au-delà d’une limite, l’API répond `429` avec `Retry-After`.

## À quoi ressemble une erreur ? {#what-does-an-error-look-like}

```json
{ "error": { "code": "scope_required", "message": "This credential needs the habits:delete permission.", "details": { "scope": "habits:delete" }, "correlation_id": "req_…" } }
```

Programmez d’après `code` ; `message` s’adresse aux personnes. Une règle de HabitForge, comme la limite d’habitudes de votre formule, répond `409 conflict` avec la règle dans `message`. Citez le `correlation_id` si vous nous écrivez à propos d’une requête.

| Statut | Ce qu’il veut dire en général |
|---|---|
| `400` | Un champ manque ou n’est pas permis |
| `401` | La clé manque, a expiré ou a été retirée |
| `403` | Il manque une permission à la clé, ou vous devez vous reconnecter pour voir une clé |
| `404` | Rien qui soit à vous à cette adresse |
| `409` | Une règle de HabitForge a refusé le changement |
| `429` | Trop de requêtes ; attendez la durée donnée par `Retry-After` |
