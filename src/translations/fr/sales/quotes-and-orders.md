---
title: "Devis et commandes clients"
navTitle: "Devis et commandes"
description: "Envoyez un devis, transformez-le en commande, puis en facture. À quoi sert chaque document et ce que signifie son statut."
sourceHash: "543675053929"
---
Les devis et les commandes précèdent la facture. Ni les uns ni les autres n'ont d'effet sur vos comptes : ils enregistrent des intentions, pas des ventes.

| Document | Ce qu'il dit | Effet sur les comptes | Effet sur les quantités en stock |
|---|---|---|---|
| Devis | « Voici ce que cela coûterait » | Non | Non |
| Commande client | « Le client a accepté d'acheter » | Non | Réserve du stock |
| Facture de vente | « Le client nous doit de l'argent » | Oui | Oui |
| Bon de livraison | « Les marchandises ont été remises » | Non | Oui |

N'utilisez que ceux dont vous avez besoin. Beaucoup d'entreprises passent directement à la facture.

## La chaîne

Chaque document peut être transformé en document suivant avec `Copy to`, sur son écran d'affichage. Manager copie le client et les lignes, et relie le nouveau document à l'ancien.

1. Créez un devis. Envoyez-le.
2. Le client accepte : ouvrez le devis, puis `Copy to` → `New Sales Order`.
3. Vous êtes prêt à facturer : ouvrez la commande, puis `Copy to` → `New Sales Invoice`.
4. Vous expédiez : ouvrez la facture ou la commande, puis `Copy to` → `New Delivery Note`.

Les dates et les numéros de référence ne sont pas copiés ; chaque document reçoit donc les siens. Vous pouvez aussi sauter des étapes : un devis peut être copié directement vers une facture.

## Devis

Activez `Sales Quotes`. Cliquez sur `New Sales Quote`.

Le formulaire ressemble à celui d'une facture, avec les différences suivantes :

| Champ | Signification |
|---|---|
| `Valid for` … `Days` | La durée de validité de l'offre. Passé ce délai, le devis apparaît comme expiré |
| `Cancelled` | Cochez cette case pour marquer un devis que le client a refusé ou que vous avez retiré |
| `Hide total amount` | Pour les devis qui indiquent des prix unitaires sans total général |

Autres usages qu'une simple offre de prix :

- **Un devis pour quelqu'un qui n'est pas encore client.** Laissez `Customer` vide et saisissez le nom et l'adresse dans `Billing address`. Ils sont imprimés à l'endroit habituel. Si le devis débouche sur une vente, créez le client à ce moment-là. Tant que vous ne l'avez pas fait, le nom n'est pas repris lorsque vous copiez le devis vers une commande ou une facture.
- **Un choix entre plusieurs options.** Indiquez chaque option sur sa propre ligne et cochez `Hide total amount`, afin que le devis n'additionne pas des variantes dont le client ne retiendra qu'une seule.
- **Une facture pro forma, une proposition ou une liste de prix.** Cochez `Custom title` et saisissez le nom que le document doit porter.
- **Des prix mis à jour pour une commande renouvelée.** Ouvrez la facture précédente, puis `Copy to` → `New Sales Quote`.

### Statut du devis

Manager détermine le statut. Vous ne le définissez pas vous-même.

| Statut | Quand |
|---|---|
| `Active` | Le devis est ouvert et encore valide |
| `Accepted` | Une commande client ou une facture de vente a été créée à partir de ce devis |
| `Expired` | La durée de validité est écoulée sans commande ni facture |
| `Cancelled` | Vous avez coché `Cancelled` |

Un devis ne passe au statut `Accepted` que par son lien avec une commande ou une facture. `Copy to` crée ce lien. Si vous saisissez vous-même la commande ou la facture, choisissez le devis dans son champ `Sales Quote`.

Les devis au statut `Active` ou `Expired` sont ceux qui attendent une décision. Gardez une liste fidèle à la réalité : lorsqu'un client dit non, cochez `Cancelled` au lieu de supprimer le devis, afin de conserver la trace de ce que vous avez proposé.

## Commandes clients

Activez `Sales Orders`. Cliquez sur `New Sales Order`, ou copiez un devis.

Une commande client enregistre que le client s'est engagé. Elle est surtout utile lorsqu'un délai sépare la commande de la facture : marchandises à fabriquer ou à acheter, ou livraison en plusieurs fois.

### Colonnes des commandes

| Colonne | Signification |
|---|---|
| `Order Amount` | La valeur de la commande |
| `Invoice Amount` | Le total des factures qui lui sont liées |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ou `Invoiced` |
| `Qty reserved` | Pour les items d'inventaire : ce qui n'a encore été ni facturé ni livré |
| `Status` | `Pending`, `Completed` ou `Cancelled` |

`Status` vous indique si la commande demande encore votre attention :

- `Pending` tant qu'un item d'inventaire de la commande n'a été ni facturé ni livré.
- `Completed` dès que chaque item d'inventaire de la commande a été soit facturé, soit livré, selon ce qui survient en premier.
- `Cancelled` si vous avez coché `Cancelled`.

L'un des deux suffit, car à partir de là Manager suit les marchandises pour le client, et non pour la commande. Les marchandises facturées mais pas encore livrées apparaissent dans `Qty to deliver`. Les marchandises livrées mais pas encore facturées apparaissent dans `Qty to invoice`. Ce sont deux colonnes des onglets `Customers` et `Inventory Items`. Une commande au statut `Completed` peut donc encore attendre une livraison ou une facture, et c'est là qu'il faut les chercher. Pour les raisons de ce fonctionnement, voir [Pourquoi cela fonctionne ainsi](/inventory/quantities/#why-it-works-this-way).

Une commande sans item d'inventaire passe au statut `Completed` dès que le total de ses factures liées atteint la valeur `Order Amount`. Si une commande comporte à la fois des items d'inventaire et d'autres lignes, `Status` ne suit que les items d'inventaire ; vérifiez donc aussi `Invoice Status`.

Les statuts d'une commande ne disent rien du paiement : celui-ci est suivi sur la facture.

Cochez `Cancelled` sur une commande qui n'aura pas de suite.

### Commandes et stock

Une commande client portant sur des items d'inventaire les réserve. La valeur `Qty reserved` de l'item augmente et la valeur `Qty available` diminue : vous voyez ainsi que le stock en rayon est déjà promis. Lorsque vous facturez ou livrez la commande, la réservation est levée, et les marchandises passent dans `Qty to deliver` ou `Qty to invoice`. Voir [Les quantités suivies par Manager](/inventory/quantities/).

### Facturer une partie d'une commande

Copiez la commande vers une facture et supprimez ou réduisez les lignes que vous ne facturez pas encore. La commande affiche `Partially Invoiced`. Recommencez plus tard pour le reste. Chaque facture doit conserver son lien avec la commande : le champ `Sales Order` de la facture.

`Invoice Status` compare des montants, pas des lignes. La commande affiche `Invoiced` dès que le total de ses factures liées atteint au moins la valeur `Order Amount`. Si vous facturez finalement moins que ce que prévoyait la commande, par exemple après un changement de prix, la commande reste au statut `Partially Invoiced` jusqu'à ce que vous la modifiiez pour qu'elle corresponde. Une facture saisie de zéro et non liée à la commande n'est pas comptée du tout.

### Livrer en plusieurs fois

Copiez la commande vers un bon de livraison pour ce que vous expédiez maintenant. Plus tard, copiez chaque bon de livraison vers une facture, ou facturez la commande en bloc à la fin. D'ici là, ce que vous avez livré apparaît dans la valeur `Qty to invoice` du client.

## Conseils

- Donnez aux devis, aux commandes et aux factures leurs propres séries de numéros. Activez `Automatic reference` dans `Form Defaults`, dans chaque onglet.
- Un devis que vous voulez réviser : utilisez `Clone`, modifiez la copie et cochez `Cancelled` sur l'original.
- Les devis et les commandes peuvent être récurrents. Voir [Transactions récurrentes](/customize/recurring-transactions/).
