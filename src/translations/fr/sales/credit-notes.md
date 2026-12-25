---
title: "Notes de crédit et remboursements"
description: "Réduisez ce que doit un client en cas de retour, d'erreur ou de remise, et rendez-lui de l'argent."
sourceHash: "d6652e82c708"
---
Une note de crédit est l'inverse d'une facture. Elle réduit ce que le client vous doit et réduit vos revenus du même montant. Utilisez-en une lorsque :

- le client retourne des marchandises,
- vous avez trop facturé,
- vous accordez une remise après la facturation, ou
- une facture n'aurait pas dû être émise et le client l'a déjà reçue.

Activez `Credit Notes` à l'aide de `Customize`.

## Créer une note de crédit

Le plus rapide est de partir de la facture : ouvrez-la, puis `Copy to` → `New Credit Note`. Manager copie le client et les lignes, et relie la note de crédit à la facture. Supprimez les lignes qui ne font pas l'objet du crédit et ajustez les quantités ou les prix.

Ou bien cliquez sur `New Credit Note` dans l'onglet `Credit Notes`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Issue date` | La date du crédit |
| `Reference` | Le numéro de la note de crédit |
| `Customer` | Le client qui reçoit le crédit |
| `Sales Invoice` | La facture concernée. Laissez `Automatic` affiché pour que Manager impute le crédit aux factures les plus anciennes du client |
| Lignes | Ce qui fait l'objet du crédit : le même item ou le même compte, la même quantité et le même prix que sur la facture |
| `Amounts are tax inclusive` | Comme sur la facture |
| `Also acts as delivery note` | Pour les items d'inventaire retournés : les marchandises reviennent en stock avec cette note de crédit |

Saisissez les quantités et les montants sous forme de nombres positifs. Une note de crédit signifie déjà « moins ».

::: tip Une réduction de prix sans retour de marchandises
Si vous accordez une réduction sur un item d'inventaire et que le client garde les marchandises, laissez `Qty` vide sur cette ligne et saisissez le montant de la réduction dans `Unit price`. Sans quantité, la note de crédit réduit les revenus et ne touche pas au stock.
:::

Si vous utilisez les bons de livraison et que vous ne cochez pas `Also acts as delivery note`, enregistrez le retour des marchandises avec un [bon de livraison](/sales/delivery-notes/) dont la valeur `Qty` est négative.

## Ce qu'elle fait

Une note de crédit de 200 plus 10 % de taxe :

| Compte | Débit | Crédit |
|---|--:|--:|
| Ventes | 200.00 | |
| Taxe à payer | 20.00 | |
| Comptes à recevoir (le client) | | 220.00 |

- Si la facture est impayée, son solde dû diminue de 220.
- Si la facture était déjà payée, le client dispose maintenant d'un crédit de 220 sur son compte. Son statut devient `Overpaid`.

Pour les items d'inventaire, les marchandises retournées reviennent dans `Inventory on hand` et le coût des ventes est contrepassé.

## Rendre l'argent

Si le client dispose d'un crédit et souhaite être remboursé plutôt que de le conserver pour la prochaine fois, enregistrez un paiement :

1. `Payments` → `New Payment`.
2. `Payee` : `Customer`, puis choisissez le client.
3. Ligne : `Account` `Accounts receivable`, puis le client. Montant : le remboursement.
4. `Create`.

Le solde du client revient à zéro. Saisissez le montant sous forme de nombre positif. Si le remboursement se rapporte à une seule facture, choisissez-la dans `Invoice` ; sinon, laissez `Automatic`.

::: warning Le paiement ne fait que déplacer de l'argent
Un paiement de remboursement imputé à `Accounts receivable` ne réduit ni vos revenus ni votre taxe, et ne remet pas de marchandises en stock. C'est la note de crédit qui le fait. Si le client a droit à un remboursement à la suite d'un retour ou d'un trop-facturé, émettez d'abord la note de crédit, puis versez-lui le crédit qu'elle crée.
:::

## Rembourser une vente au comptant

Une vente enregistrée avec un reçu et sans facture n'est jamais passée par `Accounts receivable` ; une note de crédit n'a donc rien à réduire. Annulez la vente de la manière dont elle a été enregistrée : avec un reçu, en utilisant des nombres négatifs.

1. Ouvrez le reçu d'origine et cliquez sur `Clone`, ou commencez par `New Receipt`.
2. Gardez une ligne pour chaque élément remboursé, avec la même valeur dans `Item` ou `Account` et la même valeur dans `Tax Code` que pour la vente.
3. Rendez la valeur `Qty` négative pour les marchandises qui reviennent. S'il n'y a pas de colonne `Qty`, cochez `Column` → `Qty`. Pour une réduction sans retour de marchandises, laissez `Qty` vide et saisissez le montant sous forme de nombre négatif.
4. `Create`. Le reçu a un total négatif : de l'argent sort du compte bancaire, et les revenus et la taxe diminuent.

::: warning Ne remboursez pas des ventes d'items avec un paiement
Sur un paiement, un item d'inventaire signifie que vous l'achetez. Un remboursement saisi de cette façon est traité comme un achat : il n'annule ni la vente ni son coût, et il modifie le coût moyen de l'item. Un reçu avec une quantité négative est traité comme une vente inversée. Les marchandises reviennent dans `Inventory on hand` et le coût des ventes est repris.
:::

Si l'acheteur au comptant est aussi enregistré comme client et préfère un crédit sur son compte plutôt qu'un remboursement, vous pouvez émettre une note de crédit à la place.

## Que choisir

| Situation | Ce qu'il faut faire |
|---|---|
| La facture contient une erreur et n'a pas été envoyée | Modifiez la facture |
| La facture a été envoyée et une partie doit être annulée | Note de crédit pour cette partie |
| La facture a été envoyée et elle est entièrement fausse | Note de crédit pour la totalité du montant, puis une nouvelle facture correcte |
| Une vente au comptant sans facture est remboursée | Un reçu négatif. Voir [Rembourser une vente au comptant](#refunding-a-cash-sale) |
| Le client a trop payé par erreur | Pas de note de crédit. Le trop-perçu est déjà un crédit. Remboursez-le avec un paiement, ou laissez-le pour la prochaine facture |
| Un client ne paiera jamais | Note de crédit si vos règles fiscales vous permettent de récupérer la taxe ; sinon, une [entrée du journal](/accountants/journal-entries/) pour créance irrécouvrable |
