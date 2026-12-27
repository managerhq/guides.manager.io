---
title: "Fournisseurs"
description: "Ajoutez les entreprises auprès desquelles vous achetez à crédit et suivez ce que vous devez à chacune."
sourceHash: "d66bb6988759"
---
Dans Manager, un fournisseur est quelqu'un qui vous envoie des factures que vous payez plus tard. Vous n'avez pas besoin d'une fiche fournisseur pour ce que vous payez sur-le-champ : enregistrez un [paiement](/banking/receipts-and-payments/) et saisissez le nom.

Activez l'onglet `Suppliers` à l'aide de `Customize`.

## Ajouter un fournisseur

Ouvrez `Suppliers`, cliquez sur `New Supplier`, remplissez le formulaire et cliquez sur `Create`.

| Champ | Ce qu'il fait |
|---|---|
| `Name` | Le nom du fournisseur |
| `Code` | Facultatif. Vous pouvez le saisir à la place du nom |
| `Credit limit` | Le montant maximal que le fournisseur vous laisse lui devoir. Manager indique ce qu'il en reste |
| `Currency` | Affiché si vous avez des devises étrangères. Les bons de commande, les factures et les notes de débit de ce fournisseur sont alors dans cette devise |
| `Address` | Imprimée sur les bons de commande |
| `Email` | Utilisé lorsque vous envoyez un bon de commande par courriel |
| `Division` | Affiché si vous utilisez les divisions |
| `Control account` | Affiché si vous avez créé des comptes de contrôle personnalisés pour les fournisseurs |
| `Inactive` | Masque le fournisseur dans les listes |

Un fournisseur qui a des transactions ne peut pas être supprimé, car les transactions perdraient leur fournisseur. Cochez plutôt `Inactive`. Les fournisseurs inactifs restent au bas de la liste `Suppliers`, estompés ; vous pouvez les y modifier et décocher la case.

Le champ `Code` ne sert pas qu'à saisir plus vite : il distingue deux fournisseurs qui portent le même nom, ou deux services de commande d'une même société que vous avez créés comme fournisseurs distincts. Pour enregistrer toute autre information sur un fournisseur, par exemple une personne à contacter, ajoutez un [champ personnalisé](/customize/custom-fields/).

## Lire la liste

| Colonne | Signification |
|---|---|
| `Accounts payable` | Ce que vous devez au fournisseur à ce jour, dans sa devise. Cliquez pour voir les transactions |
| `Status` | `Paid` lorsque le solde est à zéro, `Unpaid` lorsque vous lui devez de l'argent, `Overpaid` lorsque c'est lui qui vous en doit |
| `Available credit` | `Credit limit` moins `Accounts payable` |
| `Qty to receive` | Les marchandises que le fournisseur a facturées et qui ne sont pas encore arrivées |
| `Qty awaiting invoice` | Les marchandises qui sont arrivées mais que le fournisseur n'a pas encore facturées |
| `Withholding tax payable` | La taxe que vous avez retenue sur les paiements au fournisseur et que vous devez encore à l'administration fiscale |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Le nombre de chacun. Cliquez pour les voir |

Le total de la colonne `Accounts payable` correspond à la ligne `Accounts payable` de votre bilan.

## Relevés et balance âgée

| Rapport | Ce qu'il présente |
|---|---|
| `Aged Payables` | Les factures de fournisseurs impayées, classées selon leur retard. Servez-vous-en pour planifier les paiements |
| `Supplier Summary` | Le solde d'ouverture, les montants facturés, les montants payés et le solde de fermeture de chaque fournisseur sur une période |
| `Supplier Statements (Unpaid Invoices)` | Les factures impayées d'un fournisseur |
| `Supplier Statements (Transactions)` | Tout ce qui s'est passé avec un fournisseur sur une période, à rapprocher du relevé qu'il vous a envoyé |

Les relevés de compte fournisseur sont destinés à votre propre usage. Ils sont rarement envoyés au fournisseur.

Dans `Supplier Statements (Transactions)`, les débits et les crédits sont présentés du point de vue de ce que vous devez : une facture est un crédit, parce qu'elle augmente la dette, et un paiement est un débit.

Seul ce qui est passé par `Accounts payable` figure sur un relevé. Une facture que vous avez réglée par un simple paiement sur un compte de dépenses n'y figure pas, même si vous avez choisi le fournisseur dans `Payee`.

## Quand vous n'avez pas du tout besoin de fournisseurs

Si vous payez chaque facture dès qu'elle arrive, vous pouvez vous passer des onglets `Suppliers` et `Purchase Invoices` et enregistrer chaque facture comme un paiement sur un compte de dépenses. Vous perdez la possibilité de voir ce que vous devez, puisque vous ne devez jamais rien bien longtemps.

Vous pouvez combiner les deux : des factures pour les fournisseurs qui vous font crédit, de simples paiements pour le magasin, l'eau, l'électricité et tout ce qui est acheté par carte. Gardez à l'esprit qu'un simple paiement ne consomme pas l'acompte ou le crédit que vous détenez chez un fournisseur, et qu'il n'entre pas dans l'historique de ce fournisseur. Pour cela, saisissez une facture d'achat et payez-la.

Utilisez les fournisseurs et les factures d'achat lorsque :

- vous payez les factures quelque temps après les avoir reçues,
- vous voulez que les dépenses soient comptées dans le mois auquel elles se rapportent, et non dans celui où vous payez,
- vous achetez du stock à crédit, ou
- vous avez besoin d'une liste de ce que vous devez.
