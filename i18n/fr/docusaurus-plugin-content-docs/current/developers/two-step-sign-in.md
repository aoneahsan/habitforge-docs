---
id: two-step-sign-in
title: "Connexion en deux étapes pour HabitForge"
description: "Activez la connexion en deux étapes de HabitForge avec une application d’authentification : codes de récupération, navigateur mémorisé 7 jours, téléphone perdu."
slug: /developers/two-step-sign-in
sidebar_label: "Connexion en deux étapes"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - développeurs
---

# Connexion en deux étapes

**La connexion en deux étapes ajoute, après Google, un code à six chiffres de votre téléphone :** une session Google volée ne suffit donc pas pour ouvrir vos habitudes, vos clés ou vos applications connectées.

## Comment l’activer ? {#how-do-you-turn-it-on}

1. Ouvrez **Réglages → Sécurité** et choisissez **Activer la connexion en deux étapes**.
2. Scannez le code avec une application d’authentification (Google Authenticator, 1Password, Authy ou toute application TOTP), ou tapez la clé qu’il affiche.
3. Tapez les six chiffres qu’elle vous donne.
4. Mettez les dix codes de récupération en lieu sûr, puis cochez que c’est fait.

## À quoi servent les codes de récupération ? {#what-are-recovery-codes-for}

Chacun vous connecte une fois sans votre téléphone. HabitForge les affiche quand vous activez la connexion en deux étapes, et plus jamais ensuite ; **Créer de nouveaux codes de récupération** remplace toute la série. Gardez-les ailleurs que sur le téléphone, dans un gestionnaire de mots de passe par exemple. Utiliser un code vous envoie un e-mail : vous savez donc si ce n’était pas vous.

## Que fait « Se souvenir de ce navigateur » ? {#what-does-remember-this-browser-do}

Sur l’écran du code, vous pouvez cocher **Se souvenir de ce navigateur pendant 7 jours**. La case n’est jamais cochée d’avance. Pendant cette semaine, ce navigateur saute le code ; Google est toujours demandé. Un navigateur mémorisé ne compte jamais pour afficher de nouveau une clé ni pour les pages d’administration, qui veulent toujours un code récent. **Réglages → Sécurité** liste les navigateurs mémorisés, et **Oublier** met fin à l’un d’eux aussitôt.

## Où d’autre demande-t-on un code ? {#where-else-does-it-ask-for-a-code}

Avant que HabitForge n’affiche de nouveau une clé d’accès, un secret de webhook ou l’adresse d’un flux, et quand vous approuvez un assistant. Un assistant qui ne peut que lire saute le code sur un navigateur mémorisé ; un assistant qui peut modifier ou supprimer quoi que ce soit le demande toujours.

## Vous avez perdu votre téléphone et vos codes ? {#lost-your-phone-and-your-codes}

Écrivez-nous depuis la page [Aide](https://habitforge.aoneahsan.com/help). L’assistance vérifie que c’est bien vous avant de désactiver la connexion en deux étapes, vous donne une référence qui commence par `HF-`, et HabitForge vous écrit par e-mail quand c’est fait, pour que vous puissiez la réactiver sur le nouveau téléphone.

## Les administrateurs doivent-ils l’utiliser ? {#do-admins-have-to-use-it}

Oui. L’équipe HabitForge elle-même ne peut pas ouvrir une page d’administration sans un code saisi pendant cette même connexion.
