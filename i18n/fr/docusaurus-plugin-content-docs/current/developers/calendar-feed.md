---
id: calendar-feed
title: "Vos habitudes HabitForge dans tout calendrier"
description: "Abonnez Google Calendar, Outlook ou Apple Calendar aux jours de vos habitudes et aux dates de vos défis, par un flux en lecture seule, facile à arrêter."
slug: /developers/calendar-feed
sidebar_label: "Flux de calendrier"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - développeurs
---

# Flux de calendrier

**Un flux de calendrier place les jours de vos habitudes et les dates de vos défis dans le calendrier que vous regardez déjà.** Il se met à jour tout seul et ne peut qu’être lu.

## Comment s’abonner ? {#how-do-you-subscribe}

1. Ouvrez **Réglages → Autres applications → Flux de calendrier** et choisissez **Créer un flux**.
2. Copiez son adresse.
3. Dans Google Calendar, choisissez **Other calendars → From URL** ; dans Outlook, **Add calendar → Subscribe from web** ; dans Apple Calendar, **File → New Calendar Subscription**. Collez l’adresse.

Les applications de calendrier relisent un flux à leur propre rythme, souvent toutes les quelques heures : un changement peut donc mettre un moment à apparaître.

## Que contient-il ? {#what-is-in-it}

Chaque habitude active les jours où elle est prévue, d’une semaine en arrière à huit semaines en avant, à l’heure de son rappel, ainsi que le premier et le dernier jour de chaque défi que vous avez rejoint. Une habitude en pause en disparaît tant que la pause dure.

## L’adresse est-elle secrète ? {#is-the-address-a-secret}

Oui. Toute personne qui l’a peut lire le flux : traitez-la donc comme une clé. Elle porte son propre jeton `hf_cal_`, qui ne lit que ce flux. Vous pouvez revoir l’adresse selon la [règle des dix minutes](./authentication.md#can-you-see-a-key-again).

## Comment arrêter un flux ? {#how-do-you-stop-a-feed}

Appuyez sur **Retirer** dans Réglages → Autres applications. L’adresse cesse aussitôt de marcher, et votre application affiche un calendrier vide ou inaccessible.
