---
title: "Le compte d'attente"
description: "Ce qu'est le compte d'attente, ce qui y fait entrer des montants et comment le solder."
sourceHash: "a7119c5a9774"
---
`Suspense` est le compte où Manager place un montant lorsqu'il ne sait pas où ce montant doit aller. Il vous permet d'enregistrer un travail inachevé sans que les livres soient déséquilibrés.

Il apparaît dans l'onglet `Summary`, sous `Equity`, uniquement lorsqu'il présente un solde. **Des livres terminés n'ont pas de ligne de compte d'attente.**

Vous ne pouvez ni créer, ni renommer, ni déplacer, ni supprimer `Suspense`, et il ne figure pas dans la liste des comptes. Partout où un formulaire affiche `Suspense` en gris dans un champ de compte vide, c'est là que le montant ira tant que vous n'aurez rien choisi.

## Ce qui fait entrer des montants dans le compte d'attente

| Cause | Comment la corriger |
|---|---|
| Une ligne d'un reçu, d'un paiement ou d'une facture n'a ni `Account` ni `Item` | Ouvrez le document et choisissez le compte |
| Des transactions bancaires importées qui ne sont pas encore catégorisées | Catégorisez-les : voir [Importer des relevés bancaires](/banking/import-bank-statements/) |
| Une ligne utilise un compte de contrôle mais le sous-compte manque, par exemple `Accounts receivable` sans client ou `Fixed assets, at cost` sans immobilisation | Choisissez le client, le fournisseur, l'immobilisation, l'employé ou tout autre sous-compte |
| Une entrée du journal dont les débits et les crédits diffèrent | Corrigez l'entrée |
| Un reçu ou un paiement où `Fixed total` est coché et dont la somme des lignes ne correspond pas au total | Corrigez les lignes ou le total |
| Un reçu ou un paiement sans compte bancaire choisi | Choisissez le compte |
| Un item hors-inventaire pour lequel aucun compte n'est défini | Définissez le compte sur l'item sous `Settings` → `Non-inventory Items` |
| Un item de fiche de salaire pour lequel aucun compte n'est défini | Définissez le compte sous `Settings` → `Payslip Items` |
| Une note de frais où rien n'est choisi dans `Paid by` | Ouvrez la note de frais et choisissez qui a payé |

## Le solder

1. Dans l'onglet `Summary`, cliquez sur le solde de `Suspense`.
2. Manager énumère toutes les transactions qui y contribuent.
3. Ouvrez chacune avec `Edit` et complétez-la.

Lorsque la dernière est corrigée, la ligne disparaît.

::: warning Ne soldez pas le compte d'attente par une entrée du journal
Une entrée du journal qui déplace le solde ailleurs fait disparaître la ligne et laisse chaque transaction défectueuse en l'état. Le bilan et le compte de résultat sont alors tous deux faux, et les problèmes bien plus difficiles à retrouver. Corrigez les transactions elles-mêmes.
:::

::: tip Beaucoup à la fois
Si des dizaines de transactions sont dans le compte d'attente pour la même raison, par exemple des centaines de lignes bancaires importées, ne les corrigez pas une par une. Utilisez les [règles bancaires](/banking/bank-rules/) pour les lignes importées, ou `Batch Update` pour tout le reste. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).
:::

## Faut-il parfois y imputer un montant volontairement ?

Parfois, brièvement. Si de l'argent arrive et que vous ne savez pas encore à quoi il correspond, mieux vaut l'enregistrer sans compte que deviner : il restera dans `Suspense`, où vous ne pourrez pas l'oublier. Revenez le corriger dès que vous savez.

N'en faites le lieu de séjour permanent de rien, et soldez-le avant de produire des rapports pour une déclaration fiscale ou pour votre comptable.
