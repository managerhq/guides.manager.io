---
title: "Se faire payer"
description: "Enregistrez le paiement d'un client sur une facture. Paiements partiels, un seul paiement pour plusieurs factures, acomptes, et comment Manager affecte lui-même les paiements."
sourceHash: "1d26f8855b38"
---
Lorsqu'un client paie une facture, vous enregistrez un reçu. Le reçu s'impute à `Accounts receivable`, et non à un compte de ventes : la vente a déjà été comptée lorsque vous avez émis la facture. L'enregistrer de nouveau en ventes reviendrait à la compter deux fois.

## La méthode rapide

1. Ouvrez la facture avec `View`.
2. Cliquez sur `Copy to` → `New Receipt`.
3. Manager remplit le client, le compte, la facture et le solde dû. Indiquez la `Date`, choisissez le compte dans `Received in` et modifiez le montant s'il s'agit d'un paiement partiel.
4. Cliquez sur `Create`.

## La méthode longue

Sur un nouveau reçu :

1. `Paid by` : `Customer`, puis choisissez le client.
2. Sur la ligne, `Account` : `Accounts receivable`.
3. Deux champs supplémentaires apparaissent. `Customer` : choisissez le client. `Invoice` : choisissez la facture, ou laissez `Automatic` affiché.
4. Saisissez le montant.

## Effet sur vos comptes

| Compte | Débit | Crédit |
|---|--:|--:|
| Encaisse (le compte bancaire) | 1,100.00 | |
| Comptes à recevoir (le client) | | 1,100.00 |

Le bénéfice n'est pas modifié.

## Paiements partiels

Saisissez le montant réellement reçu. La facture reste au statut `Coming due` ou `Overdue`, avec une valeur `Balance due` plus faible. Enregistrez le paiement suivant de la même façon.

## Un seul paiement pour plusieurs factures

Au choix :

- ajoutez une ligne pour chaque facture, chacune avec `Accounts receivable`, le client, la facture et le montant correspondant à cette facture ; ou
- utilisez une seule ligne, laissez `Invoice` sur `Automatic` et laissez Manager répartir l'argent.

Depuis un rapport `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` crée un reçu comportant une ligne pour chaque facture impayée.

## Affectation automatique

Lorsque de l'argent est porté au crédit d'un client sans qu'une facture soit désignée, Manager l'affecte pour vous :

1. Il prend les factures impayées du client dans l'ordre de leur **date d'échéance**, la plus proche d'abord. Les factures échéant le même jour sont prises dans l'ordre de leur référence.
2. Il solde la première, puis reporte ce qui reste sur la suivante.
3. Ce qui reste une fois toutes les factures payées demeure sur le compte du client sous forme de crédit et est utilisé par sa prochaine facture.

Désigner une facture sur la ligne prend le pas sur cette règle pour le montant concerné.

Essayez. Le client ci-dessous a trois factures impayées. Saisissez un montant reçu et voyez où il va. Utilisez ensuite le bouton « + Ajouter » en haut pour désigner une facture sur la ligne du reçu.

<div data-widget="allocation"></div>

La même affectation s'applique aux notes de crédit pour lesquelles aucune facture n'est choisie et, du côté des achats, aux paiements que vous faites aux fournisseurs.

::: tip Quand désigner la facture
Laissez l'affectation automatique lorsque le client paie simplement ce qu'il doit, en commençant par le plus ancien. Désignez la facture lorsque le client vous dit laquelle il paie, surtout s'il en conteste une plus ancienne.
:::

## Acomptes et paiements d'avance

Un client paie avant que vous n'ayez facturé.

1. Enregistrez le reçu sur `Accounts receivable` → le client. Il n'y a pas de facture à choisir.
2. La valeur `Status` du client devient `Overpaid` et son solde est négatif : vous lui devez des marchandises ou la restitution de son argent.
3. Lorsque vous émettez la facture, l'acompte lui est affecté automatiquement.

D'ici là, cet argent n'est pas un revenu. Il se trouve sur votre compte bancaire, mais vous en êtes redevable au client.

Points d'attention :

- **Ne choisissez rien dans `Item`** sur la ligne de l'acompte, même si l'acompte porte sur des marchandises. Un item enregistrerait une vente. La vente est enregistrée plus tard, par la facture.
- **Taxe.** Un acompte ne comporte généralement pas de valeur dans `Tax Code`, car rien n'a encore été fourni. Certaines administrations fiscales taxent toutefois les acomptes dès leur encaissement. Vérifiez la règle applicable chez vous.
- **Quelqu'un d'autre paie l'acompte.** Réglez `Paid by` sur `Other` et saisissez le nom du payeur. Sur la ligne `Accounts receivable`, vous pouvez alors choisir n'importe quel client.
- **L'acompte n'est utilisé que par une facture.** Si vous enregistrez plus tard la vente comme un simple reçu sur un compte de revenus, l'acompte reste intact sur le compte du client. Émettez une facture pour la vente et enregistrez sur celle-ci un reçu pour la partie que l'acompte n'a pas couverte.
- **Le client a des factures impayées plus anciennes.** Un acompte enregistré de cette manière leur est affecté en premier, en commençant par l'échéance la plus ancienne, ce qui n'est peut-être pas ce dont vous étiez convenus. Pour l'éviter, tenez l'acompte hors de `Accounts receivable`, comme décrit ci-après.

### Tenir un acompte à part

Si un acompte ne doit pas être absorbé par d'autres factures, ou si vous voulez que les acomptes apparaissent comme un chiffre distinct au bilan, conservez-le dans un [compte spécial](/assets/special-accounts/).

1. Créez un compte spécial pour l'acompte du client, dans un compte de contrôle situé au passif, tel que « Acomptes reçus des clients ».
2. Enregistrez le reçu sur ce compte spécial au lieu de `Accounts receivable`. Les factures du client restent impayées et le compte spécial montre ce que vous détenez.
3. Lorsque vous facturez le travail, ajoutez à la facture une ligne sur le même compte spécial, avec l'acompte en montant négatif. Le total de la facture est ce que le client doit encore payer, et le compte spécial revient à zéro.

::: example
Un client ayant deux factures impayées verse 5,000 d'acompte sur une nouvelle commande. Enregistrés sur `Accounts receivable`, ces 5,000 solderaient les deux anciennes factures. Enregistrés sur le compte spécial, ils laissent les anciennes factures dues. La commande est ensuite facturée 12,000 avec une seconde ligne de −5,000 sur le compte spécial ; la facture réclame donc 7,000.
:::

Cette méthode est facultative. Pour la plupart des entreprises, la méthode simple décrite plus haut suffit.

## Trop-perçus

Si un client paie plus qu'il ne doit, enregistrez ce que vous avez reçu. L'excédent reste sous forme de crédit sur son compte. Laissez-le pour la prochaine facture ou [remboursez-le](/sales/credit-notes/).

## Lorsque l'affectation vous surprend

### Une nouvelle facture est déjà partiellement payée

Vous créez une facture et sa valeur `Balance due` est d'emblée inférieure à son total. Le client avait un crédit sur son compte, et Manager l'a utilisé. C'est généralement correct : vous ne devez pas réclamer à un client de l'argent que vous détenez déjà.

Si vous ne vous attendiez pas à un crédit, cherchez d'où il vient :

1. Cliquez sur la valeur `Balance due` de la facture. La liste montre quel reçu ou quelle note de crédit lui a été affecté.
2. Pour une vue d'ensemble, cliquez sur le chiffre `Accounts receivable` du client dans l'onglet `Customers`, ou créez pour lui un rapport `Customer Statements (Transactions)`.

Les causes habituelles :

| Cause | Solution |
|---|---|
| Le client a réellement trop payé ou payé d'avance | Rien. C'est correct |
| Un reçu a été enregistré sur le mauvais client | Modifiez le reçu et choisissez le bon client |
| Un reçu ou une note de crédit destiné à une facture précise a été laissé sur `Automatic`, et cette facture n'était pas la plus ancienne | Modifiez-le et choisissez la facture |

### Une facture affiche `Overpaid`

Les sommes affectées à la facture dépassent son total ; sa valeur `Balance due` est donc négative. Cliquez sur la valeur `Balance due` pour voir tout ce qui lui a été affecté, puis modifiez la transaction erronée.

| Cause | Solution |
|---|---|
| Le client a payé plus que le montant de la facture | Modifiez le reçu et scindez-le en deux lignes : le montant de la facture avec la facture choisie, et le reste avec `Invoice` laissé sur `Automatic`. Le reste va à ses autres factures impayées ou demeure sous forme de crédit |
| Un reçu désigne la mauvaise facture | Modifiez le reçu et choisissez la bonne |
| Une note de crédit désigne une facture qui était déjà payée | Le solde du client n'a rien d'anormal. Pour que le crédit puisse aller à d'autres factures, modifiez la note de crédit et videz `Sales Invoice` |
| Vous avez désigné une facture sur un reçu alors que le client en visait une autre | Voir l'exemple |

::: example Désigner la mauvaise facture
Un client a deux factures impayées : une plus ancienne de 5,000 et une plus récente de 150.

1. Il paie 150 sans dire à quoi cela correspond. Vous enregistrez ce paiement sur la facture la plus ancienne, qui affiche maintenant 4,850 à payer.
2. Il paie 5,000 et précise que c'est pour la facture la plus ancienne. Vous l'enregistrez ainsi.

La facture la plus ancienne affiche maintenant `Overpaid` pour 150 et la plus récente affiche toujours 150 à payer, alors que le client ne doit plus rien. L'erreur venait du premier reçu. Modifiez-le et videz le champ `Invoice`. Manager déplace les 150 vers la facture qui en a encore besoin, et les deux affichent `Paid in full`.
:::

Une facture affichant `Overpaid` ne signifie pas que le total du client est faux. La valeur `Accounts receivable` du client est la même dans les deux cas. Cela signifie que l'argent est rattaché au mauvais document. Corrigez ces situations avant d'envoyer des relevés de compte.

## Paiement autrement qu'en argent

| Situation | Comment l'enregistrer |
|---|---|
| Le client a retourné des marchandises ou vous avez accordé une réduction | Une [note de crédit](/sales/credit-notes/) |
| Le client a retenu une taxe sur le paiement | [Retenue à la source](/tax/withholding-tax/) |
| Vous devez de l'argent à la même partie en tant que fournisseur et vous convenez d'une compensation | Une entrée du journal : débit de `Accounts payable` → fournisseur, crédit de `Accounts receivable` → client |
| La créance ne sera jamais payée | Passez-la en perte : voir [Entrées du journal](/accountants/journal-entries/) |
| La banque a prélevé des frais sur le paiement | Deux lignes sur le reçu : `Accounts receivable` pour le montant total de la facture, et une ligne négative sur un compte de dépenses de frais bancaires pour les frais |

## Paiements qui arrivent dans un import bancaire

Lorsque vous importez un relevé bancaire, le paiement d'un client arrive comme un reçu non catégorisé. Catégorisez-le sur `Accounts receivable` → le client. Une [règle bancaire](/banking/bank-rules/) peut le faire pour les clients qui paient régulièrement.

## Vérifier qui a payé

- Onglet `Sales Invoices` : triez par `Status` ou par `Days overdue`.
- Onglet `Customers` : la colonne `Accounts receivable`.
- `Reports` → `Aged Receivables`.
