---
title: "Les quantités suivies par Manager"
navTitle: "Types de quantités"
description: "« Qté disponible », « Qté en inventaire », « Qté à livrer », « Qté à facturer », « Qté à recevoir », « Quantité réservée » et les autres. Ce que chacune signifie, ce qui la fait varier, et un simulateur pour essayer."
sourceHash: "41f0388ef16c"
---
La plupart des systèmes de gestion de stock tiennent un seul chiffre par item : combien il y en a. Manager en tient plusieurs, parce que la question « combien en avons-nous ? » admet plus d'une réponse honnête.

Supposons que vous ayez facturé hier 10 chaises à un client et que ces chaises soient encore dans votre entrepôt, en attente du coursier. Combien de chaises avez-vous ? Dix se trouvent là. Aucune ne vous appartient. Manager montre ces deux réalités.

## Deux questions

**À qui cela appartient-il ?** La propriété change avec les **factures**. Une facture d'achat fait de vous le propriétaire des marchandises. Une facture de vente en fait la propriété du client. C'est la propriété qui compte pour votre comptabilité : la valeur du stock à votre bilan est la valeur de ce qui vous appartient.

**Où cela se trouve-t-il ?** La localisation change avec les **réceptions de marchandises et les bons de livraison**. Une réception de marchandises place les marchandises sur vos rayons. Un bon de livraison les en retire. Ces documents ne portent aucun montant et ne touchent jamais à vos comptes.

L'écart entre ces deux questions donne deux chiffres de plus : les marchandises qui vous appartiennent mais ne sont pas arrivées, et les marchandises présentes sur vos rayons qui ne sont plus à vous.

L'écart peut aussi jouer dans l'autre sens, quand les marchandises bougent avant la facture : des marchandises présentes sur vos rayons qui ne sont pas encore à vous, et des marchandises qui sont parties mais vous appartiennent toujours. Cela donne encore deux chiffres.

## Les colonnes de quantités

Dans l'onglet `Inventory Items`, cliquez sur `Edit columns` pour les afficher.

| Colonne | Signification | Mode de calcul |
|---|---|---|
| `Qty on hand` | Physiquement en votre possession | Marchandises reçues moins marchandises livrées |
| `Qty to receive` | Vous avez été facturé, mais les marchandises ne sont pas arrivées | Factures d'achat moins réceptions de marchandises |
| `Qty awaiting invoice` | Les marchandises sont arrivées, mais le fournisseur ne vous a pas facturé | Réceptions de marchandises moins factures d'achat |
| `Qty to deliver` | Vous avez facturé, mais n'avez pas remis les marchandises | Factures de vente moins bons de livraison |
| `Qty to invoice` | Vous avez remis les marchandises, mais n'avez pas facturé | Bons de livraison moins factures de vente |
| `Qty owned` | Ce qui vous appartient | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Promis sur des commandes clients qui ne sont encore ni facturées ni livrées | D'après les commandes clients |
| `Qty available` | Ce que vous pourriez encore promettre à un nouveau client | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Figurant sur des bons de commande qui ne sont encore ni facturés ni reçus | D'après les bons de commande |
| `Qty to be available` | Ce que vous pourrez vendre une fois que tout ce qui est en route sera arrivé | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Le niveau de stock que vous voulez maintenir | Le point de réapprovisionnement défini sur l'item |
| `Qty to order` | Combien acheter pour revenir au niveau désiré | `Qty desired` − `Qty to be available`, quand le résultat est supérieur à zéro |

`Qty to deliver` et `Qty to invoice` sont les deux faces d'un même solde, tenu pour chaque client : les factures de vente moins les bons de livraison. Quand un client a été facturé pour plus que ce que vous avez livré, la différence est `Qty to deliver`. Quand vous avez livré plus que ce que vous avez facturé, c'est `Qty to invoice`. Un client n'a jamais les deux pour le même item.

`Qty to receive` et `Qty awaiting invoice` fonctionnent de la même façon pour chaque fournisseur.

Comme le solde est tenu pour chaque client et chaque fournisseur, l'un n'annule pas l'autre. Si vous devez 10 chaises à un client et en avez livré 4 à un autre sans facturer, l'item affiche 10 dans `Qty to deliver` et 4 dans `Qty to invoice`.

Celle qu'il faut retenir, quand la facture vient toujours en premier :

**Qté en inventaire = Qté disponible + Qté à recevoir − Qté à livrer**

La version complète, pour le cas où des marchandises bougent aussi avant la facture :

**Qté en inventaire = Qté disponible + Qté à recevoir − Qty awaiting invoice − Qté à livrer + Qté à facturer**

## Essayez

Enregistrez des documents pour un item et observez les chiffres.

L'exemple commence avec les quatre documents et les quatre quantités qui comptent le plus. Cliquez sur une facture d'achat, une réception de marchandises, une facture de vente et un bon de livraison, puis essayez-les dans le désordre : livrez avant de facturer, ou recevez des marchandises avant que le fournisseur ne vous facture. `Qty to invoice` et `Qty awaiting invoice` apparaissent dans l'exemple la première fois que vous en avez besoin.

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

### Quand les marchandises bougent avant la facture

Le tableau ci-dessus suppose que la facture vient en premier. Quand les marchandises bougent d'abord, c'est l'autre quantité de la paire qui change :

| Document | Ce qui change |
|---|---|
| Bon de livraison pour des marchandises pas encore facturées | `Qty to invoice` +q, et `Qty to deliver` ne change pas |
| Facture de vente pour des marchandises déjà livrées | `Qty to invoice` −q, et `Qty to deliver` ne change pas |
| Réception de marchandises pour des marchandises pas encore facturées | `Qty awaiting invoice` +q, et `Qty to receive` ne change pas |
| Facture d'achat pour des marchandises déjà reçues | `Qty awaiting invoice` −q, et `Qty to receive` ne change pas |

« Qté en inventaire » et « Qté disponible » changent comme dans le tableau ci-dessus.

Manager rapproche les factures et les mouvements par client et par item, ou par fournisseur et par item, et non document par document. La facture de vente n'a pas à mentionner le bon de livraison, et ni l'une ni l'autre n'a à être liée à une commande client.

Un document peut faire un peu des deux. Si un client a été facturé pour 6 chaises qui sont encore chez vous et que vous en livrez 10, `Qty to deliver` baisse de 6 et `Qty to invoice` augmente de 4.

### Comment les commandes sont libérées

Une ligne de commande cesse de compter comme réservée, ou comme en commande, dès qu'elle est **soit** facturée, **soit** livrée, selon ce qui survient en premier. À partir de là, la quantité est suivie pour le client ou le fournisseur, et non pour la commande, ou a tout simplement disparu :

| Ce qui est survenu en premier | Où va la quantité |
|---|---|
| Facture de vente | `Qty to deliver`, jusqu'à ce que vous livriez |
| Bon de livraison | `Qty to invoice`, jusqu'à ce que vous facturiez |
| Facture d'achat | `Qty to receive`, jusqu'à l'arrivée des marchandises |
| Réception de marchandises | `Qty awaiting invoice`, jusqu'à ce que le fournisseur vous facture |

C'est pourquoi l'un des deux suffit pour en finir avec la commande. Quelle que soit la moitié qui reste à venir, une quantité continue de vous la rappeler.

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

La même vente, les marchandises partant en premier. Les étapes 1 à 4 sont les mêmes que ci-dessus.

| Étape | Document | Qté disponible | Qté à livrer | Qté à facturer | Qté en inventaire | Quantité réservée |
|---|---|--:|--:|--:|--:|--:|
| 4 | Commande client de 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Bon de livraison de 8, lié à la commande | 12 | 0 | 8 | 20 | 0 |
| 6 | Facture de vente de 8 | 12 | 0 | 0 | 12 | 0 |

Après l'étape 5, les chaises sont parties, la commande ne réserve plus rien, et 20 vous appartiennent toujours : les huit qui figurent dans `Qty to invoice` sont à vous jusqu'à ce que vous les facturiez.

## Explorer le détail

Chaque quantité est un lien.

| Cliquez sur | Pour voir |
|---|---|
| `Qty on hand` | La quantité dans chaque localisation d'inventaire, puis les transactions |
| `Qty owned` | Toutes les transactions de l'item, avec un total cumulé |
| `Qty to deliver` | Quels clients attendent |
| `Qty to invoice` | Quels clients ont des marchandises que vous n'avez pas facturées |
| `Qty to receive` | Quels fournisseurs doivent encore livrer |
| `Qty awaiting invoice` | Quels fournisseurs doivent encore vous facturer |
| `Qty reserved` | Les commandes clients |
| `Qty on order` | Les bons de commande |

## Réapprovisionnement

Cochez `Reorder point` sur un item et renseignez `Qty desired`. Ajoutez la colonne `Qty to order` à la liste. Triez selon cette colonne, et vous obtenez une liste d'achats qui tient déjà compte du stock en route et du stock déjà promis.

## Pourquoi cela fonctionne ainsi

Manager fait trois choix dans sa façon de compter, dont il vaut la peine de connaître les raisons.

### Une commande n'a besoin que de l'un des deux

On pourrait penser qu'une commande devrait rester ouverte jusqu'à ce qu'elle soit à la fois facturée et livrée. Manager la libère après le premier des deux, pour les raisons suivantes :

- **Tout le monde n'utilise pas les deux documents.** Si vous cochez `Also acts as delivery note`, ou si vous ne suivez pas du tout les livraisons, une règle qui attendrait les deux laisserait toutes les commandes ouvertes indéfiniment.
- **Un seul document doit être lié à la commande.** La seconde moitié est retrouvée par client et par item, elle est donc comptée même si personne n'y a choisi la commande.
- **Rien n'est perdu.** La moitié qui reste à venir n'est pas oubliée, elle est déplacée : vers `Qty to deliver` ou `Qty to invoice` pour une vente, vers `Qty to receive` ou `Qty awaiting invoice` pour un achat. Ces chiffres restent jusqu'à la saisie du second document.

Une commande répond donc à une seule question : y reste-t-il quelque chose dont personne ne s'est encore occupé ? Ce que vous devez encore à un client, ou ce qu'un client vous doit encore, est une question qui porte sur le client, et c'est là que Manager y répond.

### Les factures et les livraisons sont rapprochées par item, et non une à une

Dix chaises du même modèle sont interchangeables. Si vous en avez livré 10 à un client en trois trajets et que vous les facturez en une fois à la fin du mois, peu importe quelle ligne de facture couvre quel trajet : 10 livrées et 10 facturées, il ne reste rien en suspens.

C'est pourquoi une facture de vente n'a pas à mentionner ses bons de livraison, et pourquoi facturer en bloc de nombreuses petites livraisons fonctionne sans étape supplémentaire.

### Chaque client et chaque fournisseur est compté séparément

Les marchandises que vous devez à un client ne sont pas couvertes par celles que vous avez livrées à quelqu'un d'autre. Si les deux étaient additionnées, 10 chaises encore dues à un client et 10 livrées sans facture à un autre donneraient l'impression qu'il n'y a rien à faire, alors qu'il y a deux choses à faire. Il en va de même pour les fournisseurs.

## Une « Qté disponible » négative

Manager laisse `Qty on hand` descendre sous zéro et l'affiche en rouge. Cela signifie que, d'après ce que vous avez saisi, il est sorti plus de marchandises qu'il n'en est entré. Causes habituelles : une réception de marchandises non saisie, un achat saisi après la vente, ou une facture d'achat sans `Also acts as goods receipt`. Voir [Problèmes d'inventaire](/inventory/troubleshooting/).
