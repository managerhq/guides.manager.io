---
title: "Transferts entre comptes"
description: "Déplacez de l'argent entre vos propres comptes bancaires et de trésorerie sans que cela ressemble à un revenu ou à une dépense."
sourceHash: "5e8de1d3eefe"
---
Déplacer de l'argent de l'un de vos comptes vers un autre ne rend l'entreprise ni plus riche ni plus pauvre. Cela ne doit pas apparaître comme un revenu dans un compte et comme une dépense dans l'autre. Manager a un document prévu pour cela : le transfert entre comptes.

Transferts typiques :

- Déposer à la banque les espèces de la caisse
- Réapprovisionner la petite caisse
- Déplacer de l'argent vers un compte d'épargne
- Solder une carte de crédit
- Déplacer des fonds entre un compte en devise étrangère et votre compte principal

## Enregistrer un transfert

Activez `Inter Account Transfers` avec `Customize`. Ouvrez cet onglet et cliquez sur `New Inter Account Transfer`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | Le jour où l'argent a été déplacé |
| `Reference` | Facultatif |
| `Description` | Facultatif |
| `Paid from` | Le compte d'où l'argent est sorti |
| `Amount` | Le montant |
| `Received in` | Le compte sur lequel l'argent est arrivé |

Si l'un des deux comptes peut avoir des transactions en attente, chaque côté a son propre champ `Cleared`, car l'argent peut quitter une banque le lundi et arriver dans l'autre le mercredi.

Cliquez sur `Create`. Un compte diminue et l'autre augmente du même montant.

Un transfert n'apparaît pas dans les onglets `Receipts` ou `Payments`. Vous le voyez dans l'onglet `Inter Account Transfers` et dans les transactions de chacun des deux comptes.

Enregistrer un transfert ne déplace pas d'argent. Vous devez toujours effectuer le virement à la banque, ou transporter les espèces.

## Transferts entre devises

Si les deux comptes sont dans des devises différentes, un second `Amount` apparaît à côté de `Received in`. Saisissez ce qui est sorti du premier compte et ce qui est arrivé sur le second. Le taux de change que la banque vous a appliqué découle des deux montants.

Si les deux comptes sont dans des devises étrangères, différentes l'une de l'autre, un champ `Exchange rate` apparaît également afin que Manager puisse évaluer le transfert dans votre devise de base. Voir [Transactions en devises étrangères](/currencies/transactions/).

## Transferts et relevés bancaires importés

Lorsque vous importez les relevés des deux comptes, un transfert apparaît deux fois : comme un paiement dans le relevé d'un compte et comme un reçu dans celui de l'autre. Si vous catégorisiez l'un comme une dépense et l'autre comme un revenu, les deux seraient faux.

Catégorisez les deux sur le compte `Inter Account Transfers` et, sur chacun, choisissez l'autre compte bancaire :

| Ligne importée | Compte | Puis choisissez |
|---|---|---|
| Paiement de 2,000 sortant du compte principal | `Inter Account Transfers` | Compte d'épargne |
| Reçu de 2,000 arrivant sur le compte d'épargne | `Inter Account Transfers` | Compte principal |

Les deux s'annulent. `Inter Account Transfers` est un compte transitoire : l'argent ne fait qu'y passer et son solde doit finir à zéro.

Si vous n'importez les relevés que pour l'un des deux comptes, enregistrez plutôt le transfert à la main comme un transfert entre comptes et ignorez la ligne importée, sinon l'autre compte ne recevra jamais sa part de l'opération.

::: warning Un solde sur Transferts entre comptes
Si `Inter Account Transfers` affiche un solde dans l'onglet `Summary`, il manque un côté d'un transfert : un paiement y a été catégorisé mais pas le reçu correspondant, ou bien les montants diffèrent. Cliquez sur le solde pour voir les transactions et trouver celle qui n'a pas de contrepartie.
:::

Une [règle bancaire](/banking/bank-rules/) peut le faire pour vous. Par exemple : la description contient `TRANSFER TO SAVINGS`, compte `Inter Account Transfers`.
