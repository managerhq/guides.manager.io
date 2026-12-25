---
title: "Frais de retard et escomptes pour paiement anticipé"
description: "Facturez des frais aux clients qui paient en retard et récompensez ceux qui paient tôt."
sourceHash: "6f0ed76f5a3a"
---
## Frais de retard de paiement

Des frais de retard de paiement sont un supplément facturé sur une facture échue. Dans Manager, il s'agit d'un petit document à part entière, qui s'ajoute à ce que le client doit sur cette facture.

### Mise en place

1. Activez l'onglet `Late Payment Fees` à l'aide de `Customize`.
2. Sur chaque facture qui doit donner lieu à des frais, cochez `Late payment fees` et saisissez le pourcentage mensuel. Pour que ce soit le cas sur chaque nouvelle facture, définissez-le dans `Form Defaults` pour les factures de vente.

### Facturer les frais

Manager n'ajoute pas de frais à votre insu. Il détermine ceux qui sont dus et vous demande votre accord.

1. Ouvrez l'onglet `Late Payment Fees`. Si des frais sont dus, Manager affiche un avis indiquant le nombre de frais en attente.
2. Ouvrez la liste des frais en attente. Chaque ligne est une facture échue, avec les frais calculés par Manager.
3. Cochez ceux que vous voulez facturer et cliquez sur `New Late Payment Fee`.

Comment les frais sont calculés :

- Les premiers frais sont dus le lendemain de la date d'échéance de la facture.
- Les frais suivants sont dus chaque fois un mois après les précédents.
- Le montant est le solde dû de la facture à ce moment-là, multiplié par le pourcentage mensuel.

::: example Les frais se cumulent
Une facture de 100.00 prévoit 1.5 % par mois. Le lendemain de son échéance, Manager propose des frais de 1.50 et le solde dû passe à 101.50. Un mois plus tard, elle est toujours impayée ; les frais suivants sont donc de 1.5 % de 101.50, soit 1.52. Les frais sont toujours calculés sur ce qui est dû, frais antérieurs compris.
:::

Détails utiles à connaître :

- **Des frais à la fois pour chaque facture.** Si une facture a plusieurs mois de retard, la liste des frais en attente n'affiche que ses prochains frais. Créez-les, et la liste affiche les suivants. Recommencez jusqu'à ce qu'il n'y ait plus rien en attente. C'est nécessaire, car les frais de chaque mois dépendent des précédents.
- **Mois courts.** « Un mois plus tard » suit le calendrier. Des frais datés du 31 octobre sont suivis de frais au 30 novembre, puis au 30 décembre.
- **Le délai court à partir des derniers frais de la facture**, y compris ceux que vous avez saisis à la main. Des frais manuels datés d'aujourd'hui repoussent les prochains frais automatiques à un mois à compter d'aujourd'hui.
- **Une facture payée ne donne plus lieu à rien.** Les frais cessent lorsque le solde dû atteint zéro.
- Une facture marquée `Closed invoice` ne génère plus de frais.

::: tip Transiger pour un montant inférieur
Si vous convenez de frais moins élevés pour obtenir le paiement d'une ancienne facture, supprimez les frais déjà facturés dans l'onglet `Late Payment Fees`, saisissez à la main le montant convenu en une seule fois, et décochez `Late payment fees` sur la facture afin que plus rien ne soit proposé.
:::

Vous pouvez aussi saisir des frais à la main : `New Late Payment Fee`, puis `Date`, `Customer`, `Sales Invoice` et `Amount`.

### Ce que cela fait

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir (le client, sur cette facture) | 15.00 | |
| Frais de paiement tardif (revenus) | | 15.00 |

Le solde dû de la facture augmente du montant des frais. Le compte de revenus `Late payment fees` est ajouté à votre liste des comptes par Manager. Vous pouvez le renommer ou le déplacer dans un autre groupe sous `Settings` → `Chart of Accounts`.

## Escomptes pour paiement anticipé

Un escompte pour paiement anticipé est une offre : payez dans un certain nombre de jours et payez moins.

### Le proposer

Sur la facture, cochez `Early payment discount`. Saisissez l'escompte sous forme de pourcentage ou de montant, et le nombre de jours dans `If paid within`.

L'offre est imprimée sur la facture. Rien ne change encore dans vos comptes, car vous ne savez pas si le client en profitera.

Les jours sont comptés à partir de la date d'émission de la facture. Un pourcentage s'applique au total de la facture, taxe comprise.

Ce n'est pas la même chose que la colonne `Discount` des lignes. Une remise sur une ligne baisse le prix pour tout le monde, immédiatement. Un escompte pour paiement anticipé est conditionnel et porte sur la totalité de la facture.

### Lorsque le client en profite

Le client paie le montant réduit dans le délai. Enregistrez le reçu pour ce que vous avez réellement encaissé.

Il reste alors un petit solde sur la facture : l'escompte. Manager constate que la facture a été payée dans le délai d'escompte et la fait figurer comme escompte en attente dans l'onglet `Credit Notes`. Ouvrez la liste des escomptes en attente, cochez la facture et cliquez sur `New Credit Note`. La note de crédit solde le montant restant et réduit vos revenus du montant de l'escompte.

Pour y avoir droit, le client doit avoir tout payé, sauf l'escompte, avant la date limite. Un paiement partiel d'un montant inférieur n'y donne pas droit.

::: example
Une facture de 300.00 plus 10 % de taxe s'élève à 330.00 et propose 5 % en cas de paiement sous 10 jours. L'escompte est de 16.50.

Le client paie 313.50 le 8e jour. Vous enregistrez un reçu de 313.50 imputé à la facture, ce qui laisse 16.50 à payer. Manager fait figurer la facture comme escompte en attente. `New Credit Note` crée ceci :

| Compte | Débit | Crédit |
|---|--:|--:|
| Ventes | 15.00 | |
| Taxe à payer | 1.50 | |
| Comptes à recevoir (le client, sur cette facture) | | 16.50 |

La facture a maintenant le statut `Paid in full`.
:::

La note de crédit est datée du jour où vous la créez. Elle utilise les mêmes comptes et les mêmes codes de taxation que les lignes de la facture et répartit l'escompte entre elles au prorata, si bien que les revenus et la taxe diminuent tous les deux.

::: warning Taxe sur l'escompte
Dans la plupart des pays, un escompte pour paiement anticipé réduit le prix taxable, et c'est ce que fait la note de crédit. Dans certains, la taxe reste due sur le prix total. Si c'est votre cas, modifiez la note de crédit et retirez le code de taxation de ses lignes, afin que la totalité de l'escompte vienne en déduction des revenus. Demandez à votre comptable quelle règle s'applique.
:::

### Lorsque le client paie en retard

Il doit le montant total. S'il a tout de même payé le montant réduit, la facture reste partiellement impayée. Réclamez la différence ou émettez à la main une note de crédit de ce montant.
