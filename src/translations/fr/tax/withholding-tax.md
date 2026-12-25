---
title: "Retenue à la source"
description: "Quand les clients doivent retenir une partie de ce qu'ils vous doivent et la verser à l'État, ou quand vous devez faire de même avec vos fournisseurs."
sourceHash: "342a3184fd9f"
---
Dans certains pays, celui qui paie une facture doit en retenir un pourcentage et le verser à l'administration fiscale pour le compte du fournisseur. Le fournisseur encaisse moins et reçoit une attestation qui lui permet de faire valoir cette taxe comme crédit.

Ce n'est pas la même chose que la taxe de vente, la TVA ou la TPS, qui sont traitées au moyen des [codes de taxation](/tax/tax-codes/). Si la retenue à la source n'existe pas là où vous êtes, passez cette page.

Ce n'est pas non plus la même chose que l'impôt prélevé sur la paie des employés, qui est une déduction sur la [fiche de salaire](/payroll/payslips/).

Manager gère les deux sens.

| Sens | Qui retient | Réglage |
|---|---|---|
| À recevoir | Vos clients retiennent sur ce qu'ils vous paient | `Withholding tax receivable` |
| À payer | Vous retenez sur ce que vous payez aux fournisseurs | `Withholding tax payable` |

## L'activer

Allez dans `Settings` → `Withholding tax` et cochez l'un des deux réglages, ou les deux. Chacun ajoute son compte de bilan et une case à cocher `Withholding tax` sur les factures.

La retenue à la source s'enregistre uniquement sur les factures. Un reçu ou un paiement n'a pas cette case à cocher : une vente qui donne lieu à une retenue doit donc être saisie comme facture de vente, même si elle est payée sur-le-champ.

## Quand les clients retiennent sur ce qu'ils vous doivent

### Sur la facture

Sur une facture de vente, cochez `Withholding tax` et saisissez un pourcentage dans `Rate`, ou une somme dans `Amount`.

Le pourcentage saisi dans `Rate` s'applique au total de la facture, y compris la taxe de vente, la TVA ou la TPS qu'elle comporte. Si votre règle est différente, par exemple un pourcentage du montant hors taxes, ou des taux différents selon les lignes, calculez vous-même le chiffre et saisissez-le dans `Amount`.

Le total de la facture ne change pas. La partie retenue est retirée de ce que le client vous doit et portée à un solde distinct, lui aussi tenu par client : `Withholding tax receivable`.

::: example
Facture de 1,000. Le client doit retenir 10 %.

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir (client) | 900.00 | |
| Taxes recevables retenues (client) | 100.00 | |
| Ventes | | 1,000.00 |

Le client vous paie 900 et la facture est entièrement réglée.
:::

L'onglet `Customers` comporte une colonne `Withholding tax receivable`, qui montre ce que chaque client a retenu et n'a pas encore justifié par une attestation.

Une [note de crédit](/sales/credit-notes/) comporte la même case à cocher `Withholding tax`. Utilisez-la quand vous créditez une facture sur laquelle une retenue a été pratiquée, afin que le montant retenu soit réduit lui aussi.

### Quand l'attestation arrive

Le client vous remet une attestation prouvant qu'il a versé les 100 à l'administration fiscale.

Le plus rapide est de passer par l'onglet `Customers` : cliquez sur le chiffre du client dans la colonne `Withholding tax receivable`, puis sur `New Receipt`. Le client est déjà indiqué. Remplissez les champs `Date`, `Amount` et `Description`, ce dernier avec le numéro de l'attestation par exemple.

Ou bien activez l'onglet `Withholding Tax Receipts` avec `Customize` et cliquez sur `New Withholding Tax Receipt`. L'onglet énumère toutes les attestations que vous avez enregistrées.

| Compte | Débit | Crédit |
|---|--:|--:|
| Taxes retenues | 100.00 | |
| Taxes recevables retenues (client) | | 100.00 |

`Withholding tax` est un actif : de l'impôt déjà payé pour votre compte, que vous pouvez imputer sur votre propre impôt à payer. Le compte apparaît dès que vous avez enregistré votre premier reçu de retenue à la source.

### Quand vous utilisez le crédit dans votre déclaration fiscale

Le crédit se fait valoir dans la déclaration fiscale, pas dans Manager. Ensuite, soldez le montant que vous avez fait valoir par une [entrée du journal](/accountants/journal-entries/) qui crédite `Withholding tax`. Le compte à débiter dépend de l'impôt que la retenue a servi à payer :

| L'impôt est | Débit |
|---|---|
| Un impôt de l'entreprise, comme l'impôt sur les sociétés | Le compte de charge d'impôt ou de dette fiscale qu'il réduit |
| L'impôt sur le revenu personnel du propriétaire, comme pour un entrepreneur individuel ou une société de personnes | Le compte de capital du propriétaire, en retraits |

| Compte | Débit | Crédit |
|---|--:|--:|
| Charge d'impôt sur le revenu | 100.00 | |
| Taxes retenues | | 100.00 |

Votre comptable vous dira quel cas s'applique.

## Quand vous retenez sur ce que vous devez aux fournisseurs

### Sur la facture d'achat

Saisissez la facture d'achat à son coût total, avec ses comptes et ses codes de taxation habituels. Cochez ensuite `Withholding tax` et saisissez le taux ou le montant. La retenue n'est pas une dépense pour vous : la dépense reste au montant total, et seul ce que vous devez au fournisseur diminue.

::: example
Facture d'un fournisseur de 2,000. Vous devez retenir 5 %.

| Compte | Débit | Crédit |
|---|--:|--:|
| Honoraires de conseil | 2,000.00 | |
| Comptes à payer (fournisseur) | | 1,900.00 |
| Impôt à la source à payer (fournisseur) | | 100.00 |

Vous payez 1,900 au fournisseur.
:::

L'onglet `Suppliers` comporte une colonne `Withholding tax payable`.

### La verser à l'administration fiscale

Dans l'onglet `Suppliers`, cliquez sur le chiffre du fournisseur dans la colonne `Withholding tax payable`, puis sur `New Payment`. Le paiement s'ouvre avec une ligne où `Withholding tax payable`, le fournisseur et le montant dû sont déjà indiqués. Choisissez le compte bancaire et enregistrez.

Vous pouvez aussi partir de `Payments` : sur la ligne, choisissez le compte `Withholding tax payable`, puis le fournisseur.

| Compte | Débit | Crédit |
|---|--:|--:|
| Impôt à la source à payer (fournisseur) | 100.00 | |
| Encaisse | | 100.00 |

Cela ne change pas ce que vous devez au fournisseur. Payez-lui les 1,900 restants comme d'habitude.

Si vous devez remettre une attestation aux fournisseurs, ou les énumérer dans une déclaration, l'écran qui s'ouvre derrière chaque chiffre de la colonne `Withholding tax payable` énumère tous les montants retenus et versés pour ce fournisseur.

## Points à vérifier localement

Les taux, les paiements concernés, l'application du pourcentage avant ou après la taxe de vente et la forme des attestations dépendent tous de votre pays. Renseignez-vous auprès de votre comptable ou de l'administration fiscale, et saisissez une somme dans `Amount` plutôt qu'un pourcentage dans `Rate` quand le calcul n'est pas un simple pourcentage de la facture.
