---
title: "Date de verrouillage"
description: "Empêchez l'ajout, la modification ou la suppression de transactions dans une période terminée."
sourceHash: "39a4e0c0ca23"
---
Comme Manager calcule ses rapports à partir de vos documents, modifier un ancien document modifie d'anciens rapports. C'est utile tant qu'une période est ouverte, et dangereux une fois qu'elle a fait l'objet d'une déclaration ou d'un rapport. La date de verrouillage protège les périodes terminées.

## La définir

1. Allez dans `Settings` → `Lock Date`.
2. Cochez `Lock accounting periods`.
3. Saisissez dans `Until` le dernier jour de la période que vous voulez protéger.
4. Cliquez sur `Update`.

Un cadenas apparaît en haut de l'entreprise tant qu'une date de verrouillage est définie. Passez le pointeur dessus pour voir la date. Cliquez dessus pour accéder directement au formulaire `Lock Date`.

## Ce qu'elle bloque

Les transactions datées **du jour de la date de verrouillage ou d'avant** ne peuvent pas être :

- créées,
- supprimées, ni
- modifiées d'une manière qui changerait les comptes.

Sur une transaction verrouillée, vous pouvez toujours corriger ce qui n'a pas d'incidence sur les chiffres, une description par exemple.

Elle bloque aussi :

- les taux de change et les coûts unitaires des stocks datés dans la période verrouillée,
- `Batch Delete` pour les transactions verrouillées,
- les lignes de relevé bancaire importées dont la date est égale ou antérieure à la date de verrouillage, qui sont ignorées.

`Inventory Cost Correction` ne recalcule que les dates postérieures à la date de verrouillage.

## Quand la déplacer

| Quand | Réglez la date de verrouillage sur |
|---|---|
| Vous avez déposé une déclaration fiscale pour une période | Le dernier jour de cette période |
| Votre comptable a terminé les comptes de l'exercice | La date de fin d'exercice |
| Vous avez terminé et vérifié un mois | Le dernier jour de ce mois, si vous voulez un contrôle mois par mois |

## Modifier une période verrouillée

Si vous devez corriger quelque chose dans une période verrouillée :

1. Allez dans `Settings` → `Lock Date` et reculez la date, ou décochez la case.
2. Faites la modification.
3. Définissez de nouveau la date de verrouillage.

Tant que le verrouillage est désactivé, le cadenas est affiché ouvert, pour vous rappeler de le réactiver.

La date de verrouillage est un garde-fou contre les accidents, pas une barrière de sécurité : toute personne qui peut ouvrir le paramètre `Lock Date` peut la modifier. Dans les éditions serveur et Cloud, n'accordez cette permission qu'aux personnes qui doivent l'avoir. Voir [Utilisateurs et permissions](/admin/users-and-permissions/).

::: warning Réfléchissez avant de déverrouiller
Si les chiffres de la période ont déjà été communiqués à une administration fiscale, à une banque ou à des actionnaires, une modification signifie que les livres ne correspondent plus à ce qui a été déclaré. Il vaut souvent mieux faire la correction dans la période en cours et noter pourquoi.
:::
