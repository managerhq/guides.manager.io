---
title: "Les bases de l'inventaire"
description: "Ce qu'est un item d'inventaire, comment en créer un et ce qui se passe quand vous l'achetez et le vendez."
sourceHash: "8b1343ea0c40"
---
Un item d'inventaire est un bien matériel que vous achetez ou fabriquez, que vous conservez et que vous vendez. Manager en suit deux choses : **combien** vous en avez et **ce qu'ils vous ont coûté**.

Utilisez les items d'inventaire quand vous avez besoin de connaître les quantités ou le bénéfice réalisé sur chaque produit. Si vous ne vendez que des services, ou si vous achetez des marchandises pour les utiliser aussitôt, vous n'en avez pas besoin. Pour les services et les frais que vous facturez régulièrement, utilisez des items hors-inventaire : voir [Factures de vente](/sales/sales-invoices/).

## L'idée en un paragraphe

Acheter du stock n'est pas une dépense. Vous échangez de l'argent contre des marchandises, et ces marchandises figurent à votre bilan dans le compte `Inventory on hand`. Quand vous vendez un item, deux choses se produisent : le prix de vente est un revenu (`Inventory - sales`), et le coût de cet item passe du compte `Inventory on hand` à une dépense (`Inventory - cost`). La différence est votre marge brute sur la vente.

## Créer un item

Activez l'onglet `Inventory Items` à l'aide de `Customize`. Ouvrez-le et cliquez sur `New Inventory Item`.

| Champ | À quoi il sert |
|---|---|
| `Item code` | Facultatif. Un code de stock ou un SKU. Affiché sous la forme « code - nom ». N'utilisez pas de numéros de série : chaque unité deviendrait un item distinct |
| `Item name` | Le nom de l'item sur les documents |
| `Unit Name` | Facultatif : pièce, boîte, kg, mètre. Imprimé après les quantités. Un item n'a qu'une seule unité : achetez-le, vendez-le et comptez-le donc dans cette unité |
| `Valuation method` | Une mention qui indique la méthode que vous utilisez. Voir [Coût de l'inventaire](/inventory/costing/) pour savoir comment Manager calcule le coût |
| `Division` | Si vous utilisez des divisions |
| `Control account` | Si vous avez créé des comptes de contrôle personnalisés pour l'inventaire |
| `Reorder point` | Cochez pour définir `Qty desired` : le niveau que vous voulez maintenir. Manager vous indique alors combien commander |
| `Custom income account` | Cochez pour envoyer les ventes de cet item vers un autre compte que `Inventory - sales` |
| `Custom expense account` | Cochez pour envoyer son coût des ventes vers un autre compte que `Inventory - cost` |
| `Autofill` → `Line description` | Texte inscrit sur une ligne quand l'item est choisi |
| `Autofill` → `Purchases` → `Unit price` | Votre prix d'achat habituel |
| `Autofill` → `Sales` → `Unit price` | Votre prix de vente habituel |
| `Autofill` → `Tax Code` | Le code de taxation inscrit sur la ligne |
| `Hide item name on printed documents` | N'imprime que le code |
| `Inactive` | Masque un item que vous ne vendez plus |

Si vous modifiez plus tard les prix ou le texte de remplissage automatique d'un item, seuls les nouveaux documents sont concernés. Les documents déjà saisis conservent leurs chiffres.

Un nouvel item n'a aucune quantité. Pour le stock que vous détenez déjà, saisissez un solde d'ouverture : voir [Soldes d'ouverture](/accountants/starting-balances/).

Quand vous ajoutez votre premier item, quatre comptes apparaissent dans votre liste des comptes :

| Compte | Nature | Contient |
|---|---|---|
| `Inventory on hand` | Actif | Le coût du stock qui vous appartient |
| `Inventory - sales` | Revenu | Les ventes d'items d'inventaire |
| `Inventory - cost` | Dépense | Le coût des items que vous avez vendus |
| `Negative inventory clearing` | Actif | Généralement vide. Voir [Problèmes d'inventaire](/inventory/troubleshooting/) |

## Acheter du stock

Choisissez l'item sur la ligne d'une facture d'achat (ou d'un paiement, si vous payez sur-le-champ). Saisissez la quantité et le prix que vous avez payé.

Un achat de 10 unités à 5.00 :

| Compte | Débit | Crédit |
|---|--:|--:|
| Inventaire physique | 50.00 | |
| Comptes à payer | | 50.00 |

Aucune dépense pour l'instant.

## Vendre du stock

Choisissez l'item sur la ligne d'une facture de vente (ou d'un reçu, pour une vente au comptant). Saisissez la quantité et le prix de vente.

Une vente de 4 unités à 12.00, qui ont coûté 5.00 chacune :

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir | 48.00 | |
| Inventaire - ventes | | 48.00 |
| Inventaire - Coût | 20.00 | |
| Inventaire physique | | 20.00 |

Marge brute : 28.00. Vous ne saisissez jamais la seconde paire de lignes. Manager les ajoute en utilisant le coût unitaire de l'item à la date de la vente.

::: warning Deux choses à faire pour que cela fonctionne
**1. Indiquez à Manager quand les marchandises arrivent et repartent physiquement.** Une facture change le propriétaire des marchandises. Elle ne les fait ni entrer sur vos rayons ni en sortir, sauf si vous cochez `Also acts as goods receipt` (factures d'achat) ou `Also acts as delivery note` (factures de vente), ou si vous saisissez des réceptions de marchandises et des bons de livraison distincts. Voir [Les quantités suivies par Manager](/inventory/quantities/).

**2. Tenez les coûts unitaires à jour.** Le coût d'une vente provient du coût unitaire de l'item, et les coûts unitaires sont mis à jour quand vous lancez `Inventory Cost Correction`. Si un item n'a pas de coût unitaire, ses ventes sont enregistrées avec un coût nul. Voir [Coût de l'inventaire](/inventory/costing/).
:::

## Retours et échanges

Les marchandises que vous rend un client que vous avez facturé s'enregistrent avec une [note de crédit](/sales/credit-notes/). Les marchandises que vous renvoyez à un fournisseur qui vous a facturé s'enregistrent avec une [note de débit](/purchases/debit-notes/).

Quand aucune facture n'entre en jeu, parce que les marchandises ont été payées sur-le-champ, vous pouvez enregistrer un échange dans un seul document. Donnez à chaque item sa propre ligne et saisissez une quantité **négative** pour l'item retourné.

| Qui | Document | Quantité positive | Quantité négative |
|---|---|---|---|
| Un client échange un item | Reçu | L'item que le client emporte | L'item que le client rapporte |
| Vous échangez un item avec un fournisseur | Paiement | L'item que vous recevez | L'item que vous renvoyez |

Utilisez pour l'item retourné le même prix et le même code de taxation que lors de la vente ou de l'achat d'origine. Le total est la différence de prix. Un total négatif signifie que l'argent va dans l'autre sens : sur un reçu, vous remboursez le client.

::: example
Un client qui a payé 195 en espèces pour une lampe la rapporte et prend à la place une lampe en kit au prix de 87. Saisissez un reçu de deux lignes : lampe en kit, quantité 1, prix 87, et lampe, quantité −1, prix 195. Le total est de −108, le montant que vous rendez. Le stock de lampes augmente d'une unité et celui de lampes en kit diminue d'une unité.
:::

Utilisez un reçu pour un client et un paiement pour un fournisseur, et non l'inverse. Un reçu traite ses lignes comme des ventes : l'item retourné annule donc le revenu et le coût des ventes. Un paiement traite ses lignes comme des achats : l'item retourné sort donc du compte `Inventory on hand` au prix que vous saisissez.

## Lire l'onglet « Items d'inventaire »

La liste commence par ces colonnes :

| Colonne | Signification |
|---|---|
| `Item name` | |
| `Qty owned` | Combien vous en possédez |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Ce que vous a coûté le stock qui vous appartient. Le total de cette colonne correspond à votre compte `Inventory on hand` |

Il existe bien d'autres colonnes de quantités. Ajoutez-les avec `Edit columns`. Elles sont toutes expliquées dans [Les quantités suivies par Manager](/inventory/quantities/).

Cliquez sur n'importe quel chiffre pour voir les transactions qui le composent.

## Une configuration simple qui fonctionne

Pour une petite boutique ou un commerçant qui n'a besoin ni de bons de livraison ni de réceptions de marchandises :

1. Activez `Inventory Items`, `Suppliers`, `Purchase Invoices`, ainsi que `Customers` et `Sales Invoices` si vous vendez à crédit.
2. Dans `Form Defaults` pour les factures d'achat, cochez `Also acts as goods receipt`. Dans `Form Defaults` pour les factures de vente, cochez `Also acts as delivery note`.
3. Créez vos items avec leurs prix de vente.
4. Saisissez les achats et les ventes au fur et à mesure.
5. Une fois par mois, ou avant d'examiner votre bénéfice, lancez `Inventory Cost Correction`.
6. Comptez votre stock de temps en temps et radiez la différence. Voir [Localisations, transferts et radiations](/inventory/locations-and-write-offs/).

## Rapports

| Rapport | Contenu |
|---|---|
| `Inventory Value Summary` | Pour chaque item sur une période : valeur d'ouverture, achats, production, ajustements, coût des ventes, valeur de clôture |
| `Inventory Quantity Summary` | La même chose en unités |
| `Inventory Profit Margin` | Ventes, coût des ventes, bénéfice et marge pour chaque item |
| `Inventory Price List` | Vos prix de vente |
| `Inventory Quantity by Location` | La quantité disponible dans chaque localisation |
