---
title: "Les quantités suivies par Manager"
navTitle: "Types de quantités"
description: "« Qté disponible », « Qté en inventaire », « Qté à livrer », « Qté à recevoir », « Quantité réservée » et les autres. Ce que chacune signifie, ce qui la fait varier, et un simulateur pour essayer."
sourceHash: "7a78d14c9cc2"
---
La plupart des systèmes de gestion de stock tiennent un seul chiffre par item : combien il y en a. Manager en tient plusieurs, parce que la question « combien en avons-nous ? » admet plus d'une réponse honnête.

Supposons que vous ayez facturé hier 10 chaises à un client et que ces chaises soient encore dans votre entrepôt, en attente du coursier. Combien de chaises avez-vous ? Dix se trouvent là. Aucune ne vous appartient. Manager montre ces deux réalités.

## Deux questions

**À qui cela appartient-il ?** La propriété change avec les **factures**. Une facture d'achat fait de vous le propriétaire des marchandises. Une facture de vente en fait la propriété du client. C'est la propriété qui compte pour votre comptabilité : la valeur du stock à votre bilan est la valeur de ce qui vous appartient.

**Où cela se trouve-t-il ?** La localisation change avec les **réceptions de marchandises et les bons de livraison**. Une réception de marchandises place les marchandises sur vos rayons. Un bon de livraison les en retire. Ces documents ne portent aucun montant et ne touchent jamais à vos comptes.

L'écart entre ces deux questions donne deux chiffres de plus : les marchandises qui vous appartiennent mais ne sont pas arrivées, et les marchandises présentes sur vos rayons qui ne sont plus à vous.

## Les colonnes de quantités

Dans l'onglet `Inventory Items`, cliquez sur `Edit columns` pour les afficher.

| Colonne | Signification | Mode de calcul |
|---|---|---|
| `Qty on hand` | Physiquement en votre possession | Marchandises reçues moins marchandises livrées |
| `Qty to receive` | Vous avez été facturé, mais les marchandises ne sont pas arrivées | Factures d'achat moins réceptions de marchandises |
| `Qty to deliver` | Vous avez facturé, mais n'avez pas remis les marchandises | Factures de vente moins bons de livraison |
| `Qty owned` | Ce qui vous appartient | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Promis sur des commandes clients qui ne sont encore ni facturées ni livrées | D'après les commandes clients |
| `Qty available` | Ce que vous pourriez encore promettre à un nouveau client | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Figurant sur des bons de commande qui ne sont encore ni facturés ni reçus | D'après les bons de commande |
| `Qty to be available` | Ce que vous pourrez vendre une fois que tout ce qui est en route sera arrivé | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Le niveau de stock que vous voulez maintenir | Le point de réapprovisionnement défini sur l'item |
| `Qty to order` | Combien acheter pour revenir au niveau désiré | `Qty desired` − `Qty to be available`, quand le résultat est supérieur à zéro |

Celle qu'il faut retenir :

**Qté en inventaire = Qté disponible + Qté à recevoir − Qté à livrer**

## Essayez

Enregistrez des documents pour un item et observez les chiffres.

L'exemple commence avec les quatre documents et les quatre quantités qui comptent le plus. Cliquez sur une facture d'achat, une réception de marchandises, une facture de vente et un bon de livraison, puis essayez-les dans le désordre : livrez avant de facturer, ou facturez avant l'arrivée des marchandises.

Quand cela est clair, utilisez le bouton « + Ajouter » en haut de l'exemple pour faire apparaître les factures qui déplacent le stock en une seule étape, puis les commandes, puis le réapprovisionnement.

<div data-widget="inventory-qty"></div>

## Ce que chaque document modifie

`q` est la quantité de la ligne. Un tiret signifie aucun changement.

| Document | Qté en inventaire | Qté disponible | Qté à recevoir | Qté à livrer | Quantité réservée | Quantité en commande |
|---|---|---|---|---|---|---|
| Bon de commande | – | – | – | – | – | +q |
| Facture d'achat | +q | – | +q | – | – | −q si elle est liée à la commande |
| Facture d'achat avec `Also acts as goods receipt` | +q | +q | – | – | – | −q si elle est liée |
| Réception de marchandises | – | +q | −q | – | – | −q si elle est liée et pas encore facturée |
| Note de débit (retour au fournisseur) | −q | – | −q | – | – | – |
| Note de débit avec `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Commande client | – | – | – | – | +q | – |
| Facture de vente | −q | – | – | +q | −q si elle est liée à la commande | – |
| Facture de vente avec `Also acts as delivery note` | −q | −q | – | – | −q si elle est liée | – |
| Bon de livraison | – | −q | – | −q | −q s'il est lié et pas encore facturé | – |
| Note de crédit (retour du client) | +q | – | – | −q | – | – |
| Note de crédit avec `Also acts as delivery note` | +q | +q | – | – | – | – |
| Reçu avec l'item sur une ligne (vente au comptant) | −q | −q | – | – | – | – |
| Paiement ou note de frais avec l'item (achat au comptant) | +q | +q | – | – | – | – |
| Radiation de stock | −q | −q | – | – | – | – |
| Transfert d'inventaire | – | −q dans une localisation, +q dans une autre | – | – | – | – |
| Ordre de production | Produit fini +, matières − | Idem | – | – | – | – |

Les ventes et les achats au comptant déplacent les marchandises immédiatement : il n'y a pas de stade « à livrer » quand le client repart avec les marchandises.

### Comment les commandes sont libérées

Une ligne de commande cesse de compter comme réservée, ou comme en commande, dès qu'elle est **soit** facturée, **soit** livrée, selon ce qui survient en premier. À partir de là, la quantité est suivie dans `Qty to deliver` ou `Qty to receive`, ou a tout simplement disparu.

Pour que cela fonctionne, la facture ou le bon de livraison doit être lié à la commande. C'est le cas quand vous le créez avec `Copy to` à partir de la commande, ou quand vous choisissez la commande dans son formulaire.

## La case à cocher qui décide de tout

Sur une facture de vente : `Also acts as delivery note`.
Sur une facture d'achat : `Also acts as goods receipt`.

| | Case cochée | Case non cochée |
|---|---|---|
| Facture de vente | Les marchandises sortent de `Qty on hand` tout de suite | Les marchandises restent sur place et apparaissent dans `Qty to deliver` jusqu'à ce que vous saisissiez un bon de livraison |
| Facture d'achat | Les marchandises s'ajoutent à `Qty on hand` tout de suite | Les marchandises apparaissent dans `Qty to receive` jusqu'à ce que vous saisissiez une réception de marchandises |

C'est un choix propre à chaque document, et non un réglage de l'entreprise ou de l'item. Manager ne vérifie pas si les onglets `Delivery Notes` ou `Goods Receipts` sont activés.

::: warning L'erreur d'inventaire la plus fréquente
Si vous ne cochez jamais la case et ne saisissez jamais de bons de livraison ni de réceptions de marchandises, `Qty on hand` reste à sa valeur de départ, tandis que `Qty to deliver` et `Qty to receive` augmentent sans limite. `Qty owned` reste correcte.

Décidez de votre façon de travailler, puis réglez-la dans `Form Defaults` :

- **Les marchandises bougent avec la facture :** cochez les deux cases dans `Form Defaults` pour les factures de vente et les factures d'achat.
- **Les marchandises bougent séparément :** laissez les cases décochées et utilisez les onglets `Delivery Notes` et `Goods Receipts`.
:::

## Exemple détaillé

Vous vendez des chaises. Rien en stock.

| Étape | Document | Qté disponible | Qté à recevoir | Qté à livrer | Qté en inventaire | Quantité réservée | Quantité en commande |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Bon de commande de 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Facture d'achat de 20, liée à la commande | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Réception de marchandises de 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Commande client de 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Facture de vente de 8, liée à la commande | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Bon de livraison de 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Après l'étape 4, `Qty available` vaut 12 : vingt en rayon, huit promises. Après l'étape 5, elle vaut toujours 12 : vingt en rayon, dont huit appartiennent à un client.

## Explorer le détail

Chaque quantité est un lien.

| Cliquez sur | Pour voir |
|---|---|
| `Qty on hand` | La quantité dans chaque localisation d'inventaire, puis les transactions |
| `Qty owned` | Toutes les transactions de l'item, avec un total cumulé |
| `Qty to deliver` | Quels clients attendent |
| `Qty to receive` | Quels fournisseurs doivent encore livrer |
| `Qty reserved` | Les commandes clients |
| `Qty on order` | Les bons de commande |

## Réapprovisionnement

Cochez `Reorder point` sur un item et renseignez `Qty desired`. Ajoutez la colonne `Qty to order` à la liste. Triez selon cette colonne, et vous obtenez une liste d'achats qui tient déjà compte du stock en route et du stock déjà promis.

## Une « Qté disponible » négative

Manager laisse `Qty on hand` descendre sous zéro et l'affiche en rouge. Cela signifie que, d'après ce que vous avez saisi, il est sorti plus de marchandises qu'il n'en est entré. Causes habituelles : une réception de marchandises non saisie, un achat saisi après la vente, ou une facture d'achat sans `Also acts as goods receipt`. Voir [Problèmes d'inventaire](/inventory/troubleshooting/).
