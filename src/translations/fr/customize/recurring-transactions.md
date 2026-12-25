---
title: "Transactions récurrentes"
description: "Préparez des factures de vente et d'achat, des fiches de salaire et des entrées du journal qui se répètent, et créez-les à chaque période en quelques clics."
sourceHash: "1a0ba54e5fab"
---
Certaines transactions sont les mêmes tous les mois : un loyer, une facture d'honoraires forfaitaires, un salaire, un remboursement d'emprunt. Une transaction récurrente est un modèle assorti d'un calendrier. Quand l'une d'elles arrive à échéance, Manager vous le rappelle et crée le document pour vous.

## Ce qui peut être récurrent

Les devis, les commandes clients, les factures de vente, les bons de commande, les factures d'achat, les reçus, les paiements, les transferts entre comptes, les fiches de salaire et les entrées du journal. Chaque type est disponible dès que son onglet est activé.

## En créer une

**À partir d'un document existant** (le plus simple) : ouvrez le document avec `View`, cliquez sur `Copy to` et choisissez `New Recurring Sales Invoice` ou l'équivalent. Manager copie le contenu ; vous ajoutez le calendrier.

**En partant de zéro :** allez dans `Settings` → `Recurring Transactions`, choisissez le type et cliquez sur le bouton `New Recurring …`.

### Le calendrier

| Champ | Signification |
|---|---|
| Prochaine date d'émission | La date que doit porter le prochain document |
| `Every` | La fréquence : un nombre de mois, de semaines ou de jours. Pour une fréquence annuelle, indiquez 12 mois |
| Jour du mois | Pour les calendriers mensuels : le même jour chaque mois, ou le dernier jour |
| Fin | `Until further notice`, ou à une date donnée |

Le reste du formulaire est identique à celui du document ordinaire : client ou fournisseur, lignes, montants, codes de taxation. Les factures de vente récurrentes comportent aussi le délai de paiement en jours.

## Comment elles sont créées

Les transactions récurrentes ne sont **pas créées à votre insu**. Manager attend votre confirmation, afin que rien ne soit inscrit dans vos livres ni envoyé à un client sans que vous le sachiez.

1. Quand la prochaine date d'un modèle arrive, un compteur apparaît à côté de l'onglet concerné, et l'onglet affiche un avis indiquant que des transactions récurrentes sont en attente.
2. Cliquez sur l'avis pour voir la liste des transactions en attente.
3. Cochez celles qu'il faut créer et cliquez sur `Batch Create`.

Chaque document :

- porte la date prévue par le calendrier,
- reçoit le numéro de référence automatique suivant, et
- est dès lors un document ordinaire. Le modifier ne change pas le modèle.

La prochaine date du modèle avance ensuite d'un intervalle.

::: tip Rattraper le retard
Si vous n'avez pas ouvert Manager depuis trois mois, un modèle mensuel a trois périodes de retard. Chaque `Batch Create` crée une période ; répétez donc l'opération jusqu'à ce que plus rien ne soit en attente.
:::

## Modifier ou arrêter

Allez dans `Settings` → `Recurring Transactions`, ouvrez le modèle et modifiez-le. Les modifications s'appliquent aux documents créés à partir de ce moment. Pour l'arrêter, fixez une date de fin ou supprimez le modèle. Les documents déjà créés ne sont pas touchés.

Pour sauter une période, par exemple quand un client suspend un abonnement pendant un mois, modifiez le modèle et reportez la prochaine date d'émission à la prochaine date à laquelle vous voulez bien un document.

Pour ne modifier qu'un seul document, créez-le d'abord, puis modifiez le document.

## Ce qui varie un peu

Si le montant change à chaque fois, comme pour une facture d'électricité, une transaction récurrente vous épargne quand même du travail : créez-la depuis la liste des transactions en attente, puis modifiez le montant sur le document.

## Idées

| Élément récurrent | Pour |
|---|---|
| Facture de vente | Loyers facturés aux locataires, honoraires forfaitaires, abonnements, contrats d'entretien |
| Facture d'achat | Loyers, crédits-bails, primes d'assurance échelonnées, abonnements à des logiciels |
| Paiement | Remboursements d'emprunt, ordres de virement permanents |
| Fiche de salaire | Personnel payé au salaire fixe |
| Entrée du journal | Étalement mois par mois d'une charge payée d'avance, une charge à payer mensuelle |
| Transfert entre comptes | Un virement régulier vers un compte d'épargne ou de réserve pour impôts |
