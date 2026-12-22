---
id: rope-strength
title: "La solidité de la corde, et son calcul"
description: "La mesure de solidité de HabitForge : la corde passe du fil à la chaîne tant que vous continuez, et s’effiloche là où vous vous êtes arrêté. Un simple calcul."
sidebar_label: "Solidité de la corde"
sidebar_position: 3
last_update:
  date: 2026-09-01
  author: Ahsan Mahmood
topics:
  - habitudes
  - visualisation
keywords:
  - solidité d’une habitude
  - corde visuelle
  - image d’une série
  - d3
---

# Solidité de la corde

**La corde est la façon dont HabitForge montre la solidité d’une habitude.** Une habitude toute neuve est un mince fil ; à mesure que vous pointez, elle s’épaissit vers une chaîne. Relâchez, et elle commence à s’effilocher. La corde est dessinée avec D3 et change à chaque pointage.

## Ce qu’elle mesure {#what-it-measures}

La solidité de la corde est un **calcul déterministe, fait sur votre appareil** : ni un modèle d’apprentissage automatique, ni une prédiction. Elle réunit trois choses :

- **La série en cours**, 40 % : combien de jours prévus d’affilée.
- **La moyenne de vos habitudes**, 30 % : comment se portent les autres.
- **La journée**, 30 % : la part d’aujourd’hui que vous avez déjà faite.

Comme le calcul est déterministe, les mêmes données donnent toujours la même corde. Il n’y a pas de note cachée, et rien n’est deviné sur vous.

## Lire la corde {#reading-the-rope}

La corde passe par des stades à mesure qu’elle devient plus solide : à peu près fil → ficelle → corde → câble → chaîne. Un brin mince et effiloché, c’est une habitude nouvelle ou interrompue il y a peu ; un brin épais et ferme, c’est une habitude que vous tenez depuis longtemps.

## Conseils {#tips}

- **Regardez la tendance, pas le jour.** Un jour manqué effiloche un peu la corde ; c’est quand les jours manqués se répètent qu’elle s’amincit.
- **Laissez l’image vous rappeler l’habitude.** Pour beaucoup d’habitudes, la corde est un meilleur déclencheur qu’une notification.
- **Réparer vaut mieux que recommencer.** Après un écart, quelques pointages honnêtes réparent visiblement la corde.

## Et ensuite {#where-to-next}

- [Pointages et séries](./check-ins-and-streaks.md) : ce qui nourrit la corde.
- [Niveaux et points](./levels-and-points.md) : l’équivalent pour tout le compte.
- [Analyses](../features/analytics.md) : les chiffres derrière l’image.
