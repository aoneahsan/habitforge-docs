---
id: setup
title: "Mettre en place votre copie en marque blanche"
description: "Les étapes entre le paiement d’une licence HabitForge en marque blanche et la mise en ligne de votre copie, sur votre domaine, avec votre nom et votre logo."
sidebar_label: "Mettre en place votre copie"
last_update:
  date: 2026-11-14
  author: Ahsan Mahmood
topics:
  - marque blanche
keywords:
  - mise en place marque blanche
  - application d’habitudes sur votre domaine
---

# Mettre en place votre copie

**Rien n’est mis en place tant que nous n’avons pas confirmé votre paiement.** Vous payez par virement bancaire sur notre compte Wise et envoyez la référence du virement depuis la page de paiement. La licence est délivrée une fois que nous l’avons confirmé, et sa clé et son certificat arrivent à l’adresse e-mail donnée avec votre commande. La page où vous arrivez après le paiement lit la commande une seule fois ; c’est l’e-mail qui compte.

## 1. Votre marque {#1-your-brand}

Nous demandons ce qui manque encore : le domaine que vous voulez, votre logo (en SVG si vous l’avez), vos couleurs et le nom sous lequel vos membres vous connaissent. Le domaine peut être un domaine que vous possédez déjà ; vous ajoutez l’enregistrement DNS que nous vous envoyons.

## 2. Votre copie est mise en ligne {#2-your-copy-goes-live}

Nous déployons HabitForge sur ce domaine avec votre nom sur chaque écran, sur les e-mails qu’il envoie et sur l’icône de l’application. La copie sert un fichier de licence à l’adresse `/.well-known/habitforge-white-label-license.json` et, à côté, une copie de son certificat.

## 3. L’application Android, si votre licence couvre le mobile {#3-the-android-app-if-you-licensed-mobile}

Nous construisons l’application Android sous votre nom et votre icône. Elle est publiée par un compte développeur Google Play à votre nom : la fiche, les avis et les frais du store sont donc les vôtres.

## 4. Tout le monde peut la contrôler {#4-anyone-can-check-it}

Dès le jour où la licence est active, sa clé répond sur [la page de vérification](./verify.md).
