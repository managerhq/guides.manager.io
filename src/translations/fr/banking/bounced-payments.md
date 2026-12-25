---
title: "Paiements rejetés et annulés"
description: "Que faire lorsque le chèque d'un client est retourné impayé ou que la banque reprend un dépôt que vous aviez déjà enregistré."
navTitle: "Paiements rejetés"
sourceHash: "15e4fd83a520"
---
Vous avez enregistré un reçu d'un client. Puis le chèque est retourné impayé, ou la banque annule le dépôt. Le client vous doit toujours l'argent, et vos livres doivent le montrer.

Le choix entre les trois corrections possibles dépend d'une seule question : **l'argent est-il apparu, à un moment ou à un autre, sur votre relevé bancaire ?**

| Ce qui s'est passé à la banque | Que faire dans Manager |
|---|---|
| Rien pour l'instant. Le chèque sera présenté de nouveau | Laissez le reçu en attente |
| Rien. Le chèque est sans valeur et n'est jamais arrivé sur votre relevé | Supprimez le reçu |
| Le dépôt est apparu sur le relevé puis a été repris | Enregistrez l'annulation comme un paiement |

## Le laisser en attente

Utilisez cette solution lorsque le problème est temporaire et que la banque acceptera de nouveau le chèque.

Modifiez le reçu, réglez `Cleared` sur `On a later date` et laissez la date vide. Le reçu est maintenant `Pending`. Lorsque le chèque passe enfin, saisissez la date.

Cela ne fonctionne que pour un compte bancaire sur lequel `Can have pending transactions` est coché. Voir [Comptes bancaires et de trésorerie](/banking/bank-accounts/).

## Supprimer le reçu

Un chèque qui n'a jamais été honoré équivaut à une absence totale de paiement. S'il n'est jamais apparu sur votre relevé bancaire, supprimez le reçu. La facture redevient impayée.

::: warning Pas pour une vente au comptant
Si le reçu était une vente au comptant, sans facture de vente derrière, il est la seule trace de la vente et de toute marchandise sortie du stock. Le supprimer supprime la vente. Annulez-le plutôt, comme décrit ci-dessous.
:::

## Enregistrer l'annulation

Si la banque a enregistré le dépôt puis l'a repris, votre relevé montre deux lignes : une entrée et une sortie d'argent. Vos livres ont besoin des deux, sinon le compte ne pourra pas être [rapproché](/banking/reconciliation/).

Conservez le reçu d'origine. Enregistrez un paiement pour l'argent qui est sorti :

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | La date à laquelle la banque a annulé le dépôt |
| `Paid from` | Le compte bancaire |
| `Payee` | `Customer`, puis choisissez le client |
| `Account` | `Accounts receivable`, puis le client, puis la facture à laquelle le reçu avait été affecté |
| Montant | Le montant du chèque |
| `Description` | Par exemple « Chèque 1234 retourné impayé » |

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir (le client) | 550.00 | |
| Encaisse (le compte bancaire) | | 550.00 |

La facture est de nouveau impayée et apparaît comme échue si sa date d'échéance est dépassée.

Si vous importez les relevés bancaires, l'annulation arrive d'elle-même sous la forme d'un paiement non catégorisé. Catégorisez-le de la même façon.

### S'il n'y avait pas de facture

Pour une vente au comptant, il n'y a pas de facture à rouvrir, et peut-être pas de fiche client. Créez le client, puis enregistrez le paiement sur `Accounts receivable` et le client, sans facture. La vente et le mouvement de stock restent tels quels, et le client vous doit désormais l'argent.

Lorsqu'il paie pour de bon, enregistrez un reçu sur `Accounts receivable` et le client. S'il ne paie jamais, passez le solde en perte comme créance irrécouvrable : voir [Entrées du journal](/accountants/journal-entries/#write-off-a-bad-debt).

## Les frais de la banque

Les frais que la banque vous facture pour le chèque retourné sont un paiement distinct : `Payee` la banque, compte votre compte de dépenses pour les frais bancaires.

Si vous répercutez les frais sur le client, émettez pour cela une facture de vente distincte. Ne les ajoutez pas à l'annulation.
