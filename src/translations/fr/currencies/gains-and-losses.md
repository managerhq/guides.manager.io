---
title: "Gains et pertes de change"
description: "D'où vient le chiffre du compte Gains (pertes) de conversion de devises, la différence entre réalisé et latent, et comment le vérifier."
sourceHash: "4ab156596423"
---
Si vous détenez des soldes en devises étrangères, votre compte de résultat comporte une ligne appelée `Foreign exchange gains (losses)`. Vous n'y passez jamais d'écriture. Cette page explique comment Manager obtient ce chiffre.

## Le calcul

Chaque fois qu'un rapport est produit pour une date, Manager procède ainsi pour chaque compte bancaire, client, fournisseur, employé et compte spécial en devise étrangère :

1. Il additionne le solde en **devise étrangère** jusqu'à la date du rapport.
2. Il additionne la valeur à laquelle ce solde est enregistré en **devise de base**, au taux auquel chaque transaction a été saisie.
3. Il convertit le solde en devise étrangère au **taux de clôture** : le dernier taux de change à la date du rapport ou avant.
4. La différence entre 3 et 2 est le gain ou la perte.

Le bilan présente le solde à sa valeur au taux de clôture. Le gain ou la perte va dans `Foreign exchange gains (losses)`.

Pour une période, le compte de résultat présente la **variation** de ce chiffre entre la veille du début de la période et le jour où elle se termine.

::: example
Un compte bancaire en euros contient 5,000 EUR. Les euros sont arrivés quand le taux était de 1.08 : les livres les portent donc pour 5,400 USD.

| Date du rapport | Taux de clôture | Valeur au bilan | Gain (perte) cumulé |
|---|--:|--:|--:|
| 31 mars | 1.10 | 5,500 | 100 |
| 30 avril | 1.07 | 5,350 | (50) |

Le compte de résultat d'avril présente une perte de 150 : le passage de +100 à −50.
:::

## Réalisé et latent

| | Signification |
|---|---|
| **Latent** | Le solde est encore ouvert. Le gain existe sur le papier et changera avec le prochain taux |
| **Réalisé** | Le solde a été réglé ou converti. Le gain est définitif |

Le compte de résultat ne sépare **pas** les deux. `Foreign exchange gains (losses)` est le total.

Pour voir la partie réalisée, utilisez `Reports` → `Realized Currency Gains and Losses`. Ce rapport liste les règlements avec leur `Acquisition cost`, leur `Settlement amount` et leur `Realized Gain`. La partie latente est le chiffre du compte de résultat moins le total de ce rapport.

::: accountant
Le rapport des gains réalisés regroupe tous les soldes **par devise**, et non par compte, et valorise chaque diminution de cet ensemble au taux moyen de l'ensemble. Un transfert entre deux comptes dans la même devise étrangère n'est donc pas une réalisation. Si vos règles fiscales imposent une autre méthode, par exemple premier entré, premier sorti par facture, faites le calcul en dehors de Manager.
:::

## Le taux qui compte le plus : le taux de clôture

La valeur au bilan de chaque solde en devise étrangère dépend du dernier taux de change à la date du rapport ou avant. Si votre dernier taux pour l'euro date de janvier et que vous produisez un bilan de juin, les euros sont évalués au taux de janvier.

Avant de produire les rapports de fin de période, saisissez le taux pour la date de fin de période. Voir [Configurer les devises](/currencies/setup/).

S'il n'y a aucun taux, Manager se rabat sur le taux de change de départ et, s'il n'y en a pas non plus, sur 1.

## Pourquoi le chiffre change alors que je ne change rien

Parce qu'il est recalculé à chaque fois. Ajouter un nouveau taux de change modifie le taux de clôture de tous les rapports datés du même jour ou d'un jour ultérieur. C'est voulu : c'est ainsi que les soldes restent à leur valeur actuelle.

Les rapports d'une période passée ne changent pas, sauf si vous ajoutez ou modifiez un taux daté de cette période ou d'avant, ou si vous y modifiez des transactions. Utilisez la [date de verrouillage](/accountants/lock-date/) pour l'empêcher.

## Vérifier un solde

1. Dans `Summary`, cliquez sur le compte de contrôle, par exemple `Accounts receivable`.
2. Cliquez sur le solde du client étranger.
3. La liste des transactions affiche chaque montant dans la devise du client et en devise de base, et la réévaluation sur une ligne à part.

Un solde nul en devise étrangère accompagné d'un solde non nul en devise de base est normal : ce montant en devise de base est le gain ou la perte réalisé sur les transactions réglées.

## Problèmes courants

| Symptôme | Cause probable |
|---|---|
| Un gain ou une perte énorme | Aucun taux de change pour la devise (donc 1 a été utilisé), un taux saisi à l'envers, ou un document enregistré avec un taux erroné |
| Une facture payée en totalité affiche encore un petit solde | Le reçu n'avait pas de montant en devise, donc le taux de la table a été utilisé. Modifiez le reçu et saisissez le montant en devise étrangère |
| Le solde d'un compte bancaire en devise étrangère dans Manager diffère de celui de la banque | Comparez dans la devise **étrangère**. La valeur en devise de base ne correspondra jamais à ce que la banque affiche |
| Des gains apparaissent sur un compte que vous pensez être en devise de base | Son champ `Currency` est renseigné. Vérifiez la fiche |

## Dois-je parfois passer une écriture de réévaluation ?

Non. Et n'en passez pas une « par précaution » : Manager appliquerait quand même sa propre réévaluation et le gain serait compté deux fois.
