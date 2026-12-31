---
id: changelog
title: "Journal des modifications de HabitForge"
description: "Les nouveautés de HabitForge, de la plus récente à la plus ancienne : modèles à jours numérotés, brouillons de l’IA et Speak, paiement par carte, et avant."
sidebar_label: "Journal des modifications"
sidebar_position: 1
last_update:
  date: 2026-12-31
  author: Ahsan Mahmood
topics:
  - journal des modifications
  - versions
keywords:
  - journal des modifications habitforge
  - notes de version
  - nouveautés
---

# Journal des modifications

**Les nouveautés de HabitForge, de la plus récente à la plus ancienne.** Ces notes reprennent les notes de version de l’application : ce que vous lisez ici correspond donc à ce qui est sorti.

## Web, 2026-12-31 : chaque habitude a sa propre page {#web--2026-12-31--every-habit-has-its-own-page}

Appuyez sur le nom d’une habitude pour l’ouvrir. Sa corde, ses jours, sa boucle et son modèle sont sur une seule page, et chaque partie se modifie à partir de là.

- **Les jours :** corrigez aujourd’hui et les deux jours d’avant, sautez un jour sans rompre la série, ou laissez-vous une note.
- **Rythmes et objectifs :** un jour sur deux, ou un certain nombre de jours par semaine. Une habitude peut avoir une quantité à atteindre, comme 8 verres, et plus d’un rappel.
- **Modèles :** ajoutez-en un à une habitude que vous tenez déjà, changez-en ou retirez-le. Revenez-y plus tard et continuez au jour où vous l’aviez laissé.
- **Ce que vous écrivez** dans la boucle garde son gras, ses listes et ses paragraphes.
- **La liste** peut montrer le mois entier. Une habitude dont vous n’avez plus besoin peut être terminée au lieu d’être supprimée.
- **À emporter :** la corde en image, et vos pointages en CSV.

Speak se trouve maintenant dans une petite barre en bas de l’écran, que vous pouvez masquer. L’application Android aura tout cela dans sa prochaine version.

Pour en savoir plus : [Gérer une habitude](../habits/manage.md).

## Web, 2026-12-31 : le cours d’arabe a sa page complète, et une autre explique comment proposer le vôtre {#web--2026-12-31--the-arabic-course-page-and-offering-yours}

[Arabic Language: The Complete Course](https://habitforge.aoneahsan.com/templates/arabic-language-the-complete-course) dit maintenant ce que le cours a de bon : une nouvelle leçon par jour et jamais deux, quatre façons de travailler chacune, et les 180 jours en une image. Elle se termine par ce que son auteur peut nous demander de changer.

[Mettez votre cours ici](https://habitforge.aoneahsan.com/templates/offer-yours) est nouvelle. Elle explique comment un cours, un livre ou une routine arrive sur la liste, et ce qui reste à la personne qui l’a fait.

## Web, 2026-12-23 : Annuler fonctionne quand le panneau de Speak est ouvert {#web--2026-12-23--undo-in-speak-works-again}

Quand vous enregistrez les suggestions de Speak, Annuler s’affiche pendant dix secondes. Tant que le panneau était ouvert, le bouton ne faisait rien. Il retire maintenant ces éléments et rouvre les cartes, pour que vous puissiez les modifier et enregistrer de nouveau. L’application Android aura cette correction dans sa prochaine version.

Le déroulé des visites, qui nous montre où une page déroute, n’est maintenant enregistré que sans connexion à un compte. Il s’arrête quand vous vous connectez.

## Web, 2026-12-22 : HabitForge en dix langues {#web--2026-12-22--ten-languages}

Le site, l’application, ses e-mails et la documentation se lisent désormais en anglais, chinois, hindi, espagnol, arabe, français, portugais, russe, japonais et ourdou.

Le globe en haut de la page change la langue, et votre compte s’en souvient. Ce que les gens écrivent, comme une publication ou le nom d’une habitude, reste tel qu’ils l’ont écrit. L’application Android aura les dix langues dans sa prochaine version.

## Web, 2026-12-22 : Speak enregistre de nouveau sur le web, et les pages s’ouvrent là où vous les aviez laissées {#web--2026-12-22--speak-records-again-on-the-web-and-pages-open-where-you-left-them}

Dans un navigateur, Speak ne pouvait pas atteindre le micro : une règle envoyée par notre propre site le refusait avant même qu’on vous le demande. Il marche de nouveau. Ouvrir Aujourd’hui ou une autre page de votre compte depuis un favori montrait d’abord notre page d’accueil pendant quelques secondes ; la page s’ouvre maintenant directement.

Les nouvelles notifications arrivent en une seconde environ, et un paiement s’affiche sur la page des formules dès qu’il est confirmé. Si vous avez fixé un fuseau horaire, Aujourd’hui et vos pointages le suivent même quand votre téléphone est ailleurs. Quitter le classement prend effet aussitôt. Sans connexion, une page que vous n’avez pas encore ouverte le dit dans l’application, et s’ouvre toute seule quand vous êtes de nouveau en ligne.

Les graphiques gardent des légendes lisibles sur un téléphone, les petits liens sont plus faciles à toucher, et chaque [page de comparaison](https://habitforge.aoneahsan.com/compare) mène maintenant à la suivante. L’application Android reçoit tout cela avec sa prochaine version.

La page d’accueil a moins de choses à charger. En bas de chaque page publique se trouve une rangée de nos autres produits à parcourir, et chacun a sa propre page [sur le site](https://habitforge.aoneahsan.com/ecosystem) et [ici](/ecosystem/), où nous notons ce qu’il faut avoir sous la main avant de commencer.

## Web, 2026-12-17 : les modèles, pour suivre un cours par ses jours numérotés {#web--2026-12-17--templates-follow-a-course-by-its-numbered-days}

Une habitude peut maintenant suivre un modèle : une liste de jours numérotés, avec quelque chose à cocher pour chacun. Le premier est [Arabic Language: The Complete Course](https://habitforge.aoneahsan.com/templates/arabic-language-the-complete-course), 180 jours. Commencez au jour où vous en êtes, cochez ce qu’il demande, et terminez-le depuis sa propre page ou avec le pointage habituel dans Aujourd’hui. Un jour manqué attend que vous y reveniez. Tout le monde peut nous envoyer un modèle, et nous lisons chacun d’eux avant qu’il n’entre dans la liste. Détails : [Modèles](../habits/templates.md).

Trois défauts disparaissent en même temps. Depuis le 2 décembre, la touche Entrée ne faisait rien dans les champs de plusieurs lignes. Un pointage fait après une coupure de connexion pouvait se perdre ; il est maintenant gardé sur l’appareil jusqu’à son envoi. Sur un téléphone, l’onglet ouvert des Réglages pouvait se trouver hors de l’écran. L’application Android reçoit tout cela avec sa prochaine version.

## Web, 2026-10-29 : la carte seulement, une politique de confidentialité plus claire, et HabitForge sur Google Play {#web--2026-10-29--card-only-a-clearer-privacy-policy-and-habitforge-on-google-play}

Les formules se paient par carte sur la page des formules ; l’autre moyen de paiement a disparu. La politique de confidentialité nomme maintenant OpenAI, qui écrit les brouillons de l’IA quand notre crédit Anthropic est épuisé. Le clavier montre de nouveau où il se trouve sur chaque commande, la page d’aide parle au nom de l’équipe HabitForge, et la page Nouveautés donne les dernières versions. L’application Android est sur [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.habitforge), et ces pages le disent maintenant. Le panneau d’apparence propose neuf choix : le pointeur est de nouveau celui du navigateur.

## Web, 2026-10-25 : les visites des pages, et Comment ça marche {#web--2026-10-25--page-tours-and-how-habitforge-works}

Neuf pages ont maintenant une courte visite derrière le bouton en forme de panneau de l’en-tête, et une nouvelle page, [Comment ça marche](https://habitforge.aoneahsan.com/how-habitforge-works), explique toute l’application en six étapes. Une première visite affiche en bas une ligne discrète sur la Politique de confidentialité et les Conditions d’utilisation, qui s’en va toute seule. Détails : [Visites des pages et Comment ça marche](../features/tours-and-walkthrough.md).

## Web, 2026-10-13 : des brouillons de l’IA, la semaine relue, et Speak {#web--2026-10-13--ai-drafts-a-weekly-read-back-and-speak}

Une nouvelle habitude peut être rédigée avec l’IA : le déclencheur, la routine, la récompense, l’envie et l’investissement, à partir de son nom. Le tableau de bord relit vos sept derniers jours terminés avec une suggestion, et le mur de la communauté peut aider à formuler une publication que vous avez écrite. Speak écoute ce que vous avez fait et ce que vous voulez commencer, puis suggère des pointages, une nouvelle habitude ou une publication, que vous vérifiez. Rien n’est enregistré tant que vous n’appuyez pas sur Enregistrer. Chaque formule a une part d’IA mensuelle, et les niveaux sont Spark, Pulse et Surge. Détails : [IA et Speak](../features/ai-and-speak.md). L’autorisation du micro arrive dans l’application Android avec sa prochaine version.

## Web, 2026-10-02 : payer une formule par carte {#web--2026-10-02--pay-for-a-plan-by-card}

Pro et Famille peuvent maintenant se payer par carte sur la page des formules. La carte se saisit sur une page tenue par Polar, le prestataire de paiement ; l’application ne la voit jamais. La formule commence quand le paiement est confirmé, en général en moins d’une minute, et la même page montre l’abonnement avec sa date de renouvellement, de quoi l’annuler ou le reprendre et, pour Famille, de quoi changer le nombre de places. Payer autrement marche toujours, et la formule est alors encore accordée à la main. Sur le web seulement : l’application Android ne vend rien.

## Web, 2026-09-05 : venir avec quelqu’un, le programme de parrainage {#web--2026-09-05--bring-somebody-with-you-the-referral-programme}

Chaque membre a maintenant un lien. Quand quelqu’un crée un compte grâce à lui et confirme son adresse e-mail, le membre gagne des points et un badge, puis un mois de formule une fois qu’assez de personnes sont arrivées ; ces nombres se règlent depuis l’écran d’administration et ne sont pas figés dans l’application. La page montre un compte et un état, jamais qui est venu, et elle donne un lien et rien d’autre.

La personne qui accepte une invitation en est informée sur la page d’inscription, et son nom n’est jamais donné à la personne qui l’a invitée.

## Web, 2026-09-03 : des encarts pour les autres applications du développeur, et une carte de partage pour les tarifs {#web--2026-09-03--promotions-for-the-developers-other-apps-and-a-share-card-for-pricing}

Deux petits encarts montrent maintenant l’une des autres applications du développeur : sur la page du jour et sous le mur de la communauté. Aucune régie publicitaire n’intervient, HabitForge ne fait jamais sa propre promotion, et les textes se modifient depuis l’écran d’administration. Partager la page des tarifs produit maintenant une carte qui nomme les formules. Sur le web seulement : la version Android de ce jour-là n’avait pas changé, et sa réponse au store sur les publicités reste « Non » jusqu’à ce qu’une version contienne ces encarts.

## 1.0.0, 2026-08-31 : la première version publique {#100--2026-08-31--the-first-public-release}

:::note À propos de la numérotation
Les versions listées sous celle-ci (1.2.0, 1.1.0 et 1.0) sont l’historique de développement de l’**ancienne application** que celle-ci a remplacée. **Aucune n’a jamais été publiée** : on ne demande donc à personne de revenir en arrière. C’est la première version de HabitForge à atteindre un store, et elle fait partir la numérotation de 1.0.0.
:::

**HabitForge a été reconstruit de zéro.** La même idée, la même corde, de nouvelles fondations : une nouvelle base technique, un nouveau serveur, et beaucoup de choses que l’application 1.x ne savait pas faire.

- **Fonction** : les habitudes ont de vrais rythmes, et des pauses qui gardent votre historique pendant que la série repart de zéro à la reprise.
- **Fonction** : **les pointages marchent hors ligne.** Ils attendent sur votre appareil et se synchronisent à votre retour en ligne.
- **Fonction** : **les défis ont un score.** Les participants sont classés par rapport à l’objectif, une égalité est une victoire partagée, et un défi peut être lié à une habitude que chacun choisit pour soi.
- **Fonction** : **des formules, et une formule gratuite vraiment généreuse.** Gratuit comprend **30 habitudes, 30 défis par mois et jusqu’à 500 amis** : ce qui ne coûte rien à faire tourner ne mérite pas d’être rationné. Au-dessus se trouvent Pro et un foyer Famille dont les membres héritent de la formule. Voir la [page des tarifs](pathname:///pricing.md), qui lit ses nombres dans la table des formules en service et non sur une page que quelqu’un doit penser à mettre à jour.
- **Fonction** : **une cloche de notification** pour ce qui s’est passé en votre absence.
- **Fonction** : **des rappels affichés par votre propre appareil.** Un rappel quotidien à l’heure de votre choix, et **un rappel par habitude**, les jours où elle est vraiment prévue. Les deux se programment sur votre téléphone au lieu de partir d’un serveur : ils restent donc justes quand vous changez de fuseau horaire, et marchent sans aucune connexion.
- **Fonction** : **un troisième type d’habitude : à garder**, à côté des habitudes à créer et à arrêter, pour ce que vous entretenez au lieu de le commencer ou de l’arrêter.
- **Fonction** : **votre plus longue série de tous les temps**, sur le tableau de bord et dans le classement, gardée à part de celle en cours : une série rompue n’efface donc plus ce que vous avez fait.
- **Fonction** : **une ligne sur votre tableau de bord à propos des gens que vous connaissez** : qui a tenu quoi aujourd’hui.
- **Fonction** : **exportez tout ce que vous avez, ou supprimez votre compte**, depuis l’application.
- **Amélioration** : le panneau d’apparence passe d’une poignée d’options à **dix réglages**, appliqués avant le premier affichage pour que le mauvais thème ne passe jamais à l’écran.
- **Amélioration** : chaque écran a été refait pour le clavier et les lecteurs d’écran.
- **Amélioration** : **les écrans du foyer.** Si vous êtes propriétaire d’une formule Famille, vous avez la liste des membres, un compteur de places, la liste des invitations et de quoi transmettre le foyer ; si vous en êtes membre, vous avez un exposé simple de ce dont vous héritez et une seule façon d’en sortir.
- **Amélioration** : **supprimer votre compte vous dit maintenant que c’est fait** avant de vous déconnecter, au lieu de voir l’application simplement disparaître.
- **Amélioration** : chaque lien qui quitte HabitForge s’ouvre dans un nouvel onglet.
- **Retiré** : les photos de profil. Un profil porte maintenant un identifiant et un nom affiché.

**Android :** l’application native est construite, signée et **envoyée sur Google Play** pour être testée, première étape avant le canal public. En attendant, l’application web s’installe sur votre écran d’accueil.

## 1.2.0, 2026-07-23 {#120--2026-07-23}

- **Fonction** : envoyez une photo de profil, affichée dans le classement et sur les publications de la communauté.
- **Fonction** : un [formulaire de contact](./support.md) sur la page Aide de l’application, pour se passer d’une application de messagerie.
- **Amélioration** : des [mises à jour automatiques dans l’application](../apps/android.md), pour que les correctifs arrivent sans attendre le store.
- **Amélioration** : un démarrage plus rapide et des pages plus légères, grâce au découpage du code et au chargement différé.
- **Amélioration** : les bases d’une gestion des erreurs et d’une mesure d’usage plus fiables.
- **Correctifs** : données, fiabilité et finition de l’interface, un peu partout.

## 1.1.0, 2026-07-08 {#110--2026-07-08}

- **Fonction** : partagez vos séries, vos succès et l’application avec vos amis.
- **Amélioration** : les pages Confidentialité, Conditions et Suppression du compte dans l’application.
- **Amélioration** : des Android App Links et un lien profond `habitforge://`, pour que les liens partagés s’ouvrent directement dans l’application.
- **Amélioration** : une marque et une icône d’application rafraîchies.
- **Correctifs** : stabilité et finition.

## 1.0, version initiale {#10--initial-release}

- **Fonction** : créer et suivre des habitudes avec la boucle déclencheur, routine et récompense.
- **Fonction** : des pointages quotidiens avec séries et points.
- **Fonction** : la solidité de la corde en image, qui grandit avec votre régularité.
- **Fonction** : des analyses et des graphiques hebdomadaires.
- **Fonction** : une communauté facultative : publications, commentaires, défis, amis et classement.
- **Fonction** : des succès, avec de quoi marquer le coup.
- **Fonction** : des thèmes clair et sombre, avec un panneau d’apparence.
- **Fonction** : la prise en charge du hors ligne, pour que le suivi marche sans connexion.

## Et ensuite {#where-to-next}

- [L’application Android](../apps/android.md) : là où arrivent les mises à jour automatiques.
- [Bien démarrer](../getting-started.md) : essayer la dernière version.
