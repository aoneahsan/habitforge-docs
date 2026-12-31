---
id: webhooks
title: "Webhooks HabitForge : événements et signatures"
description: "HabitForge écrit à votre serveur quand une habitude, un pointage, une pause ou un succès change : événements, signature Standard Webhooks, reprises et tests."
slug: /developers/webhooks
sidebar_label: "Webhooks"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - développeurs
---

# Webhooks

**HabitForge prévient votre serveur quand quelque chose change dans votre compte, avec une signature pour qu’il puisse vérifier que cela vient de nous.** Ajoutez une adresse dans **Réglages → Autres applications → Webhooks**, choisissez ses événements, et vérifiez la signature de chaque requête.

## Quels événements existe-t-il ? {#which-events-are-there}

Les webhooks couvrent votre propre compte. Rien de ce qui est partagé (foyer, amis, défis) n’en envoie.

| Événement | Envoyé quand |
|---|---|
| `habit.created` · `habit.updated` · `habit.deleted` | Vous ajoutez, modifiez ou supprimez une habitude |
| `habit.paused` · `habit.resumed` | Vous mettez une habitude en pause, ou elle reprend |
| `completion.created` · `completion.deleted` | Vous pointez, ou annulez un pointage |
| `achievement.unlocked` | Vous débloquez un succès |
| `webhook.test` | Vous envoyez un événement de test |

Chaque message contient les mêmes champs que ceux que l’API renvoie pour cet élément, et rien de plus. Le [fichier OpenAPI](./api.md#where-is-the-full-reference) les liste.

## Quelles adresses sont acceptées ? {#which-addresses-are-accepted}

- `https://` uniquement, sur le port 443 ou 8443.
- Jamais une adresse privée ou locale : `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, les adresses de lien local ou celles des métadonnées d’un cloud. Un nom d’hôte qui mène à l’une d’elles est refusé aussi, à l’ajout comme à l’envoi.

## Que contient une requête ? {#what-does-a-request-carry}

HabitForge suit <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>. Chaque requête porte `webhook-id` (le même à chaque nouvel essai : servez-vous-en pour ignorer une répétition), `webhook-timestamp` (en secondes depuis 1970) et `webhook-signature` (`v1,` suivi d’un HMAC-SHA256 en base64 ; plusieurs pendant le remplacement d’un secret).

Le secret de signature commence par `whsec_`. Vous pouvez le revoir selon la même [règle des dix minutes](./authentication.md#can-you-see-a-key-again) qu’une clé. Après un remplacement, les deux secrets signent pendant 24 heures.

## Comment vérifier une requête ? {#how-do-you-check-a-request}

Vérifiez avant de lire le contenu, sur les octets exacts que vous avez reçus.

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.HABITFORGE_WEBHOOK_SECRET); // la valeur whsec_…

app.post('/hooks/habitforge', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // lève une erreur si la signature est fausse ou l’horodatage trop ancien
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // répondez vite, faites le travail ensuite
  res.sendStatus(200);
});
```

Dans tout autre langage : décodez depuis base64 la partie du secret qui suit `whsec_`, signez `webhook-id + "." + webhook-timestamp + "." + raw body` en HMAC-SHA256, passez le résultat en base64, comparez-le à chaque valeur `v1,` en temps constant, et refusez un horodatage à plus de 300 secondes de l’heure actuelle.

## Et si votre serveur ne répond pas ? {#what-if-your-server-does-not-answer}

Tout `2xx` compte comme reçu. Toute autre réponse est un essai en échec, repris aussitôt, puis après 5 secondes, 5 minutes, 30 minutes, 2 heures, 5 heures, 10 heures et 10 heures. Un envoi qui échoue les huit fois reste dans la liste, prêt à être renvoyé.

Une adresse n’est désactivée que par **`410 Gone`** (aussitôt ; répondez-le quand vous abandonnez une adresse) ou par **5 jours d’échecs** sans un seul envoi réussi. HabitForge vous écrit alors par e-mail avec la dernière erreur.

## Comment tester, renvoyer et mettre en pause ? {#how-do-you-test-replay-and-pause}

**Envoyer un événement de test** envoie `webhook.test` maintenant. La liste des **Envois** montre chaque essai avec son état, le code de réponse et l’heure du prochain essai. **Renvoyer** répète un envoi avec le même `webhook-id`. **Mettre en pause** arrête les envois jusqu’à la reprise.
