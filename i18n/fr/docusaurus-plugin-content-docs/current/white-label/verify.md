---
id: verify
title: "Contrôler une licence HabitForge"
description: "Chaque copie de HabitForge sous licence sert un fichier de licence. Contrôlez-la par sa clé ou par le domaine de la copie, et lisez ce que dit la réponse."
sidebar_label: "Contrôler une licence"
last_update:
  date: 2026-11-13
  author: Ahsan Mahmood
topics:
  - marque blanche
keywords:
  - contrôler une licence habitforge
  - vérifier une clé de licence
---

# Contrôler une licence

**Tout le monde peut contrôler si une copie de HabitForge est sous licence.** Ouvrez [la page de vérification](https://habitforge.aoneahsan.com/verify-license) et collez soit la clé de licence, soit le domaine où tourne la copie. La réponse vient de notre service de licences, jamais de la copie elle-même.

## Le fichier de licence {#the-licence-file}

Chaque copie sous licence sert un petit fichier à l’adresse :

```text
https://<the copy's domain>/.well-known/habitforge-white-label-license.json
```

Il nomme le produit, la clé de licence, le titulaire et le domaine, et renvoie directement à la page de vérification avec la clé déjà remplie. Le certificat se trouve à côté, en PDF.

## Ce que montre le contrôle {#what-the-check-shows}

Le nom du titulaire, les plateformes, les domaines et les dates : quand la licence a été délivrée et jusqu’à quand courent ses mises à jour. Il ne montre jamais une adresse e-mail ni un prix.

| Réponse | Ce qu’elle veut dire |
| --- | --- |
| Licence active | La clé est vraie et la licence est en vigueur |
| Délivrée, pas encore mise en place | Payée ; la copie est encore en cours de mise en place |
| Révoquée | Il a été mis fin à la licence, pour un usage contraire à ses conditions |
| Une vraie licence, mais pas pour ce domaine | Le fichier nomme une clé valide qui ne couvre pas ce domaine |
| Aucun fichier de licence sur ce domaine | Le domaine ne sert aucun fichier de licence |
