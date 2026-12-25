---
title: "Débits et crédits"
description: "Ce que signifient ces deux mots, une règle qui couvre tous les cas et un quiz pour bien la retenir."
sourceHash: "a68ec4320b0d"
---
Le débit et le crédit sont les deux côtés de toute écriture. Ils déroutent parce que le langage courant emploie ces mots autrement (« nous avons crédité votre compte » sonne comme une bonne nouvelle). En comptabilité, ils n'ont aucune connotation positive ou négative. Ils veulent seulement dire **gauche** et **droite**.

## La règle

Une écriture liste des comptes et place, pour chacun, un montant du côté débit ou du côté crédit. Le total des débits doit être égal au total des crédits.

Le côté qui fait augmenter un compte dépend du type de compte :

| Type de compte | Augmente avec un | Diminue avec un |
|---|---|---|
| Actif | Débit | Crédit |
| Dépense | Débit | Crédit |
| Passif | Crédit | Débit |
| Capitaux propres | Crédit | Débit |
| Revenu | Crédit | Débit |

Une façon de le garder en tête : **les actifs et les dépenses, c'est là où l'argent est allé, ils se trouvent donc du côté débit. Les passifs, les capitaux propres et les revenus, c'est là d'où l'argent est venu, ils se trouvent donc du côté crédit.**

<div data-widget="dc-rule"></div>

## D'où vient la règle

Le tableau n'est pas arbitraire. Partez de l'équation comptable :

Actifs = Passifs + Capitaux propres

Le bénéfice appartient aux propriétaires. Tant qu'il n'est pas intégré aux capitaux propres, les revenus s'ajoutent donc au côté droit et les dépenses s'en retranchent :

Actifs = Passifs + Capitaux propres + Revenus − Dépenses

Faites passer les dépenses de l'autre côté :

**Actifs + Dépenses = Passifs + Capitaux propres + Revenus**

Les types de comptes de gauche augmentent avec un débit, ce qui veut dire « gauche ». Ceux de droite augmentent avec un crédit, ce qui veut dire « droite ». Comme chaque écriture a des débits et des crédits égaux, les deux côtés restent égaux après chaque transaction.

## Lire une écriture

Voici une vente à crédit de 1,200, sous forme d'écriture :

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir | 1,200.00 | |
| Ventes | | 1,200.00 |

Lisez-la ainsi : « Le client nous doit 1,200 de plus (un actif a augmenté, donc débit). Nous avons gagné 1,200 (un revenu a augmenté, donc crédit). »

Et le paiement du client :

| Compte | Débit | Crédit |
|---|--:|--:|
| Encaisse | 1,200.00 | |
| Comptes à recevoir | | 1,200.00 |

« Le solde bancaire a augmenté (on débite un actif). Le client ne nous doit plus rien (on crédite un actif pour le faire diminuer). »

## Pourquoi votre relevé bancaire semble inversé

Votre relevé bancaire présente l'argent que vous déposez comme un crédit. Votre comptabilité le présente comme un débit. Les deux ont raison. Le relevé est établi du point de vue de la banque : votre dépôt est de l'argent que la banque vous doit, un passif pour elle, et les passifs augmentent avec un crédit. Dans votre comptabilité, ce même argent est un actif.

## Exercez-vous

Dix événements de tous les jours. Pour chacun, choisissez le compte débité et le compte crédité.

<div data-widget="dc-quiz"></div>

## En ai-je besoin pour utiliser Manager ?

Pour le travail de tous les jours, non. Quand vous enregistrez le paiement d'un loyer, Manager sait que le compte bancaire diminue et que la dépense augmente. Vous choisissez le compte et il détermine les côtés.

Vous en avez besoin à trois endroits :

- **Les entrées du journal**, où vous saisissez vous-même les débits et les crédits. Voir [Entrées du journal](/accountants/journal-entries/).
- **Les soldes d'ouverture** de certains comptes, pour lesquels Manager demande si le solde est un débit ou un crédit. Les actifs sont des débits. Les passifs et les capitaux propres sont des crédits.
- **La lecture du grand livre.** Cliquez sur n'importe quel chiffre de l'onglet `Summary` et Manager liste les transactions qui le composent, avec des colonnes `Debit` et `Credit`.

::: tip Une vérification rapide
Si vous ne savez pas de quel côté placer un montant, demandez-vous ce qui est arrivé au compte bancaire, car celui-là est facile : l'argent qui entre est un débit, l'argent qui sort est un crédit. L'autre compte prend le côté opposé.
:::
