---
title: "Offres d'achat, bons de commande et réceptions de marchandises"
description: "Demandez des prix aux fournisseurs, passez des commandes et enregistrez l'arrivée des marchandises séparément de la facture."
navTitle: "Commandes et réceptions"
sourceHash: "5aa6aea78fda"
---
Ces trois documents entourent la facture d'achat. Aucun d'eux n'a d'effet sur vos comptes.

| Document | Ce qu'il dit | Effet sur les comptes | Effet sur les quantités en stock |
|---|---|---|---|
| Offre d'achat | « Combien cela coûterait-il ? » ou « Voici ce que le fournisseur a proposé » | Non | Non |
| Bon de commande | « Nous commandons ceci » | Non | `Qty on order` |
| Facture d'achat | « Nous devons de l'argent au fournisseur » | Oui | Oui |
| Réception de marchandises | « Les marchandises sont arrivées » | Non | Oui |

N'utilisez que ce dont vous avez besoin. Une entreprise qui achète au comptoir n'a besoin d'aucun d'eux.

## La chaîne

Chacun peut être copié vers le suivant avec `Copy to` :

1. Offre d'achat → `New Purchase Order`
2. Bon de commande → `New Goods Receipt` à l'arrivée des marchandises
3. Bon de commande → `New Purchase Invoice` à l'arrivée de la facture

Le nouveau document est lié à celui dont il est issu.

`Copy to` permet aussi de passer des ventes aux achats. Si vous n'achetez les marchandises qu'une fois qu'un client les a commandées, ouvrez le devis, la commande client ou la facture de vente et utilisez `Copy to` → `New Purchase Order`. Les lignes sont reprises et vous choisissez le fournisseur. Lorsque les lignes relèvent de plusieurs fournisseurs, copiez une fois pour chacun et supprimez les lignes qui ne le concernent pas.

## Offres d'achat

Activez l'onglet `Purchase Quotes`. Servez-vous-en pour enregistrer les offres des fournisseurs, ou pour envoyer une demande.

Cochez `Request for quotation` pour produire un document qui énumère ce que vous voulez, sans prix, à envoyer aux fournisseurs.

Lorsque le fournisseur répond, vous pouvez soit modifier la demande, décocher `Request for quotation` et y inscrire ses prix, soit laisser la demande telle quelle et saisir son offre comme une seconde offre d'achat. La seconde façon garde une trace des deux.

| Statut | Quand |
|---|---|
| `Active` | En cours |
| `Accepted` | Un bon de commande ou une facture d'achat a été créé à partir d'elle |
| `Cancelled` | Vous avez coché `Cancelled` |

## Bons de commande

Activez l'onglet `Purchase Orders`. Cliquez sur `New Purchase Order`, saisissez le fournisseur et les lignes, puis envoyez-le au fournisseur avec `Email`, `PDF` ou `Print`.

| Colonne | Signification |
|---|---|
| `Order Amount` | La valeur de la commande |
| `Invoice Amount` | Le total des factures d'achat qui lui sont liées |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ou `Invoiced` |
| `Qty on order` | Pour les items d'inventaire : ce qui n'a encore été ni facturé ni reçu |
| `Status` | `Pending`, `Completed` ou `Cancelled` |

Un bon de commande portant sur des items d'inventaire augmente la valeur `Qty on order` de ces items : vous savez ainsi que du stock est en route, ce qui vous évite de recommander par erreur.

`Status` vous indique si la commande demande encore votre attention :

- `Pending` tant qu'un item d'inventaire de la commande n'a été ni facturé ni reçu.
- `Completed` dès que chaque item d'inventaire de la commande a été soit facturé, soit reçu, selon ce qui survient en premier.
- `Cancelled` si vous avez coché `Cancelled`.

L'un des deux suffit, car à partir de là Manager suit les marchandises pour le fournisseur, et non pour la commande. Les marchandises facturées mais pas encore reçues apparaissent dans `Qty to receive`. Les marchandises reçues mais pas encore facturées apparaissent dans `Qty awaiting invoice`. Ce sont deux colonnes des onglets `Suppliers` et `Inventory Items`. Une commande au statut `Completed` peut donc encore attendre des marchandises ou une facture, et c'est là qu'il faut les chercher. Pour les raisons de ce fonctionnement, voir [Pourquoi cela fonctionne ainsi](/inventory/quantities/#why-it-works-this-way).

Une commande sans item d'inventaire passe au statut `Completed` dès que le total de ses factures liées atteint la valeur `Order Amount`. Si une commande comporte à la fois des items d'inventaire et d'autres lignes, `Status` ne suit que les items d'inventaire ; vérifiez donc aussi `Invoice Status`.

Les lignes d'un bon de commande peuvent porter un `Project`. L'onglet [Projets](/accountants/divisions-and-projects/) présente les bons de commande non facturés comme des coûts engagés.

Cochez `Cancelled` sur une commande qui ne sera pas honorée.

## Réceptions de marchandises

Une réception de marchandises constate que les marchandises sont physiquement arrivées. Elle comporte des quantités et aucun prix.

### Ai-je besoin des réceptions de marchandises ?

| Votre situation | Utiliser les réceptions de marchandises ? |
|---|---|
| Vous ne tenez pas de stock | Non |
| Les marchandises et la facture arrivent ensemble, ou presque | Non. Cochez `Also acts as goods receipt` sur les factures d'achat |
| Les marchandises arrivent avant ou après la facture, et vous devez savoir ce qui n'est pas encore arrivé | Oui |
| Vous avez plusieurs localisations et devez noter où les marchandises ont été rangées | Oui |

::: warning Si vous achetez des items d'inventaire, choisissez l'une des deux solutions
Une facture d'achat portant sur des items d'inventaire fait que les marchandises vous appartiennent dans Manager, mais elle ne les met pas sur vos étagères. Elles attendent dans `Qty to receive` jusqu'à ce qu'une réception de marchandises soit saisie, ou que la case `Also acts as goods receipt` soit cochée sur la facture.

Si vous ne voulez pas de réceptions de marchandises, cochez `Also acts as goods receipt` dans `Form Defaults` pour les factures d'achat.
:::

### Créer une réception de marchandises

Activez l'onglet `Goods Receipts`. Copiez depuis le bon de commande ou la facture d'achat, ou cliquez sur `New Goods Receipt`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | Le jour où les marchandises sont arrivées |
| `Reference` | Votre numéro, ou le numéro du bon de livraison du fournisseur |
| `From` | Le fournisseur |
| `To` | La localisation de l'inventaire où les marchandises ont été rangées |
| Liens vers la commande et la facture | Le bon de commande et la facture d'achat |
| Lignes | `Item`, `Qty` |

Elle augmente `Qty on hand`. Si le fournisseur a déjà facturé les marchandises, elle réduit `Qty to receive`. Sinon, elle augmente `Qty awaiting invoice`, qui redescend lorsque vous saisissez la facture d'achat. Voir [Les quantités suivies par Manager](/inventory/quantities/).

## Livraisons incomplètes

Le fournisseur envoie 80 unités sur les 100 commandées.

1. Réception de marchandises pour 80. `Qty on hand` augmente de 80, et `Qty awaiting invoice` indique 80 jusqu'à la saisie de la facture.
2. S'il facture les 100, `Qty to receive` indique 20 jusqu'à l'arrivée du reste.
3. S'il n'en facture que 80, la commande affiche `Partially Invoiced` et `Qty on order` indique 20.
