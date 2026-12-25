---
title: "Assemblages et ordres de production"
description: "Vendez plusieurs items en un seul lot et transformez des matières en produits finis."
sourceHash: "874ed90b192b"
---
Deux fonctions gèrent les items composés d'autres items. Elles diffèrent sur un point : un **assemblage** n'est jamais lui-même en stock, alors qu'un **ordre de production** fabrique un nouvel item qui, lui, l'est.

| | Assemblage d'items | Ordre de production |
|---|---|---|
| Ce que c'est | Un lot vendu sur une seule ligne | L'enregistrement d'une fabrication |
| Possède sa propre quantité en stock | Non | Oui : le produit fini |
| Quand les composants sortent du stock | Au moment de la vente | Au moment de la production |
| Convient pour | Coffrets cadeaux, kits de démarrage, lots assemblés à la vente | Fabrication, assemblage pour le stock, reconditionnement |

## Assemblages d'items

### Créer un assemblage

Allez dans `Settings` → `Inventory Kits` et cliquez sur `New Inventory Kit`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Item code`, `Item name` | La façon dont l'assemblage apparaît sur les documents |
| `Unit Name` | Facultatif |
| `Bill of materials` | Les items d'inventaire contenus dans un assemblage et la quantité de chacun |
| Champs `Autofill` | Description, prix de vente et code de taxation par défaut |
| `Custom income account` | Si les ventes d'assemblages doivent aller ailleurs que dans le compte `Inventory - sales` |

### Vendre un assemblage

Choisissez l'assemblage dans le champ `Item` d'une facture de vente, d'une commande client ou d'un devis. Le client voit une seule ligne avec un seul prix.

En coulisse, la quantité de chaque composant diminue de sa quantité par assemblage multipliée par le nombre d'assemblages vendus, et le coût de chaque composant passe en coût des ventes.

::: example
Un « Kit de démarrage café » contient 1 moulin et 2 sachets de grains, et se vend 90. Vous vendez 3 kits.

- Revenu : 270.
- Stock : 3 moulins en moins, 6 sachets de grains en moins.
- Coût des ventes : 3 × le coût unitaire du moulin + 6 × le coût unitaire des grains.
:::

Il n'y a pas d'étape d'assemblage, et rien à compter pour l'assemblage lui-même.

## Ordres de production

Un ordre de production dit : « à cette date, nous avons utilisé ces matières et fabriqué tant d'unités de cet item ».

### Mise en place

1. Créez des items d'inventaire pour les matières et pour le produit fini.
2. Activez l'onglet `Production Orders` à l'aide de `Customize`.

### Enregistrer une production

Cliquez sur `New Production Order`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | La date à laquelle la production a été achevée |
| `Reference` | Facultatif |
| `Inventory Location` | Le lieu de la production. Les matières sont prélevées dans cette localisation et les produits finis y sont déposés |
| `Description` | Facultatif |
| `Finished item`, `Qty` | Ce que vous avez fabriqué et en quelle quantité |
| `Bill of materials` | Chaque matière et la quantité **totale** utilisée pour l'ensemble du lot, et non par unité |
| `Add non-inventory cost into production` | Cochez pour ajouter des coûts qui ne sont pas des matières. Chaque ligne comporte les champs `Account` et `Amount` |

### Ce qu'il fait

- La quantité de chaque matière diminue.
- La quantité du produit fini augmente.
- Le coût des matières, à leur coût unitaire à cette date, plus les coûts que vous avez ajoutés, devient le coût des produits finis.

::: example
Vous fabriquez 100 pots de confiture à partir de 40 kg de fruits (coût unitaire 2.00), de 30 kg de sucre (coût unitaire 1.00) et de 100 pots (coût unitaire 0.50). Vous ajoutez 60 de main-d'œuvre.

| | Qté | Coût unitaire | Coût |
|---|--:|--:|--:|
| Fruits | 40 | 2.00 | 80.00 |
| Sucre | 30 | 1.00 | 30.00 |
| Pots | 100 | 0.50 | 50.00 |
| Main-d'œuvre (coût ajouté) | | | 60.00 |
| **100 pots de confiture** | | | **220.00** |

Chaque pot de confiture coûte 2.20.
:::

### Ajouter la main-d'œuvre et les frais généraux

`Add non-inventory cost into production` sort un montant d'un autre compte pour l'intégrer au coût des produits finis. Dans l'exemple, 60 sont portés au crédit du compte que vous choisissez, en général votre compte de dépenses de salaires, et entrent dans le compte `Inventory on hand`. Ce coût salarial arrive alors au compte de résultat en tant que coût des ventes quand la confiture est vendue, et non en tant que salaires au moment où ils ont été payés.

### Lancer ensuite la correction du coût des stocks

Le coût d'un produit fini dépend des coûts unitaires de ses matières, et le coût unitaire du produit fini lui-même est fixé par `Inventory Cost Correction`. Lancez-la après avoir saisi des ordres de production. Elle gère les chaînes, où le produit d'un ordre de production sert de matière à un autre. Voir [Coût de l'inventaire](/inventory/costing/).

### Réparations et améliorations d'un item en stock

Un ordre de production peut aussi ajouter du coût à un item que vous détenez déjà, sans en fabriquer davantage. Saisissez l'item dans `Finished item` avec 0 dans le champ `Qty`. Indiquez les pièces utilisées dans `Bill of materials` et ajoutez la main-d'œuvre avec `Add non-inventory cost into production`.

Les pièces sortent du stock. Leur coût et celui de la main-d'œuvre s'ajoutent à la valeur du produit fini. Sa quantité reste la même : son coût moyen augmente donc.

::: example
Un concessionnaire automobile gère chaque voiture à vendre comme un item d'inventaire, et les pièces détachées comme des items d'inventaire également. Avant de vendre une voiture d'occasion, l'atelier monte deux pneus neufs pris sur le stock et consacre 80 de main-d'œuvre. L'ordre de production a la voiture comme produit fini avec une quantité de 0, deux pneus dans la liste des pièces et 80 de coût ajouté. Les pneus sortent du stock, et le coût de la voiture augmente du coût des pneus plus 80. Quand la voiture est vendue, ce coût complet devient le coût des ventes.
:::

### À savoir

- La production s'enregistre en une seule étape. Il n'y a pas de stade distinct de « production en cours » : saisissez l'ordre de production quand les marchandises sont terminées.
- Si les matières réellement utilisées diffèrent du reçu, saisissez ce qui a réellement été utilisé.
- Pour reconditionner, par exemple pour répartir un sac de 25 kg en sachets de 1 kg, utilisez un ordre de production : la matière est 1 sac et le produit fini est 25 sachets.

## Lequel utiliser ?

- Vous gardez des produits finis en rayon et voulez savoir combien : ordre de production.
- Vous ne composez le lot qu'au moment où il est commandé : assemblage.
