---
title: "Reçus et paiements"
description: "Enregistrez l'argent qui entre et qui sort. Tous les champs des formulaires, avec les cas courants expliqués pas à pas."
sourceHash: "1afc8d0c0824"
---
Un **reçu** enregistre de l'argent qui arrive sur un compte bancaire ou de trésorerie. Un **paiement** enregistre de l'argent qui en sort. À eux deux, ils couvrent l'essentiel de ce qu'une petite entreprise enregistre.

Les deux formulaires sont symétriques. Ce guide décrit donc le reçu et signale les points sur lesquels le paiement diffère.

## Enregistrer un reçu

Ouvrez `Receipts` et cliquez sur `New Receipt`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | Le jour où l'argent a été reçu |
| `Reference` | Facultatif : un numéro de reçu, ou la référence figurant sur le relevé bancaire |
| `Paid by` | Qui a payé : `Customer`, `Supplier` ou `Other`. Avec `Other`, vous pouvez saisir n'importe quel nom |
| `Received in` | Le compte bancaire ou de trésorerie sur lequel l'argent est arrivé |
| `Cleared` | Seulement pour les comptes qui peuvent avoir des transactions en attente. Voir [Comptes bancaires et de trésorerie](/banking/bank-accounts/) |
| `Description` | Résumé facultatif de l'ensemble du reçu |

Viennent ensuite les lignes. Chaque ligne indique à quoi correspond une partie de l'argent.

| Colonne | Ce qu'il faut saisir |
|---|---|
| `Item` | Facultatif. Un item d'inventaire ou hors-inventaire. Il remplit le reste de la ligne |
| `Account` | À quoi correspond l'argent |
| `Description` | Précision facultative |
| `Qty`, `Unit price` | Affichés si vous activez ces colonnes. Sinon, il y a un seul `Amount` |
| `Tax Code` | Affiché dès que vous avez des codes de taxation |
| `Project`, `Division` | Affichés si vous les utilisez et que le compte les autorise |

Cliquez sur `Add line` pour répartir un reçu sur plusieurs comptes. Cliquez sur `Create` quand vous avez terminé.

Sur un **paiement**, `Paid by` devient `Payee` et `Received in` devient `Paid from`. Tout le reste est identique.

## Choisir le compte

Le compte répond à la question « à quoi correspond cet argent ? ».

| Situation | Compte à choisir |
|---|---|
| Une vente au comptant | Votre compte de revenus des ventes, ou bien choisissez l'item d'inventaire |
| Un client qui paie une facture | `Accounts receivable`, puis le client, puis la facture |
| Le paiement de la facture d'un fournisseur | `Accounts payable`, puis le fournisseur, puis la facture |
| Le paiement d'une facture que vous n'avez jamais saisie comme facture d'achat | Le compte de dépenses : loyer, électricité, carburant |
| Le propriétaire qui apporte ou retire de l'argent | `Capital Accounts`, puis le propriétaire |
| Le paiement du salaire d'un employé | `Employee clearing account`, puis l'employé |
| L'achat de matériel | `Fixed assets, at cost`, puis l'immobilisation |
| Le paiement de taxes à l'État | `Tax payable` |
| Un prêt reçu ou remboursé | Le compte du prêt |
| Des intérêts bancaires reçus, des frais bancaires payés | Un compte de revenus, un compte de dépenses |

Si vous ne savez pas si quelque chose est vraiment un revenu ou une dépense, lisez [Ce qui n'est ni un revenu ni une dépense](/concepts/not-income-not-expense/).

Si vous laissez `Account` vide, le montant est affecté à `Suspense` jusqu'à ce que vous reveniez en choisir un.

## La taxe sur les reçus et les paiements

Les montants des reçus et des paiements sont considérés comme taxes **incluses**, sauf indication contraire de votre part. Si vous avez reçu 110 et que le code de taxation est de 10 %, saisissez 110 et Manager calcule que 100 sont des revenus et 10 de la taxe.

Cochez `Amounts are tax exclusive` si les montants que vous saisissez sont hors taxes.

C'est l'inverse des factures, où les montants sont hors taxes sauf si vous cochez `Amounts are tax inclusive`. Voir [La taxe sur les transactions](/tax/tax-on-transactions/).

## Les options sous les lignes

| Option | Ce qu'elle fait |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Ajoute ces colonnes aux lignes |
| `Amounts are tax exclusive` | La taxe s'ajoute aux montants |
| `Fixed total` | Vous saisissez le total qui a réellement transité par la banque. Si la somme des lignes donne un autre chiffre, la différence est affectée à `Suspense`. Utile quand vous connaissez le total mais n'avez pas encore établi la répartition |
| `Custom title` | Modifie le titre du document imprimé |
| `Footers` | Ajoute du texte au bas du document imprimé |

## Exemples détaillés

### Une vente au comptant

Un client achète des marchandises pour 55.00, taxe de 10 % incluse, et paie en espèces.

- `Received in` : Caisse du magasin. `Paid by` : `Other`.
- Ligne : `Account` Ventes, `Tax Code` 10 %, montant 55.00.

Manager enregistre 50.00 de ventes et 5.00 de taxe due.

Une vente au comptant n'est pas forcément payée en billets et en pièces. C'est toute vente que le client paie sur-le-champ, de sorte qu'aucune facture n'est nécessaire. Un magasin qui réalise beaucoup de petites ventes peut saisir un seul reçu pour la recette de toute la journée plutôt qu'un reçu par vente.

::: note Ce qu'une vente au comptant laisse de côté
Un reçu affecté directement à un compte de revenus ou à un élément ne passe jamais par `Accounts receivable`. Il ne consomme donc pas un crédit que le client détient chez vous, et il n'apparaît pas sur le relevé de compte du client, même si vous choisissez le client dans `Paid by`. Si vous avez besoin de l'un ou de l'autre, émettez une facture de vente et enregistrez le reçu sur cette facture. Il en va de même lorsque vous achetez auprès d'un fournisseur avec un simple paiement.
:::

### Un client paie une facture

La méthode rapide : ouvrez la facture, cliquez sur `Copy to` → `New Receipt`, choisissez le compte bancaire, cliquez sur `Create`. Voir [Se faire payer](/sales/getting-paid/).

### Un seul paiement pour plusieurs choses

Vous payez 1,340 à une quincaillerie : 900 de matériaux pour un chantier, 240 d'outils et 200 de produits d'entretien.

- Trois lignes, chacune avec son propre compte et son propre montant.

Le relevé bancaire montre un seul retrait de 1,340, et Manager aussi, tandis que vos dépenses sont correctement ventilées.

### Un remboursement d'un fournisseur

- `Paid by` : `Supplier`, puis choisissez le fournisseur.
- Ligne : le même compte de dépenses que celui de l'achat d'origine. Le remboursement diminue cette dépense.

Si l'achat d'origine était une facture d'achat accompagnée d'une note de débit, utilisez plutôt `Accounts payable` et le fournisseur. Voir [Notes de débit](/purchases/debit-notes/).

### Un paiement rejeté

Le chèque d'un client est retourné impayé, ou la banque reprend un dépôt. Voir [Paiements rejetés et annulés](/banking/bounced-payments/).

## Les listes

Les listes `Receipts` et `Payments` affichent la date, la date de compensation de la transaction, la référence, la personne qui a payé ou qui a été payée, le compte bancaire, la description, les comptes utilisés et le montant. Utilisez `Search` pour retrouver une transaction par son montant, un nom ou sa référence.

Les transferts entre comptes ne figurent pas dans ces listes. Ils ont leur propre onglet. Les trois types apparaissent ensemble lorsque vous cliquez sur le solde d'un compte dans l'onglet `Bank and Cash Accounts`.

## Déplacer de nombreuses lignes vers un autre compte

`Find & recode`, au bas des onglets `Receipts` et `Payments`, modifie le compte ou le code de taxation de nombreuses lignes à la fois.

1. Cliquez sur `Find & recode`. Manager dresse la liste des lignes de reçus (ou de paiements), à raison d'une rangée par ligne, de sorte qu'une ligne d'une transaction ventilée peut être modifiée sans toucher aux autres.
2. Saisissez du texte dans la zone de recherche pour réduire la liste. La recherche porte sur la date, le compte bancaire, la description, le compte et le code de taxation.
3. Cochez les lignes à modifier.
4. En bas, choisissez le nouveau `Account`, le nouveau code de taxation, ou les deux. Ce que vous laissez vide reste inchangé.
5. Cliquez sur `Bulk Update`.

Les lignes comportant un élément ne sont pas listées, car c'est l'élément qui détermine leur compte.

::: example Scinder un compte de revenus en trois
Une traiteuse a enregistré toutes ses ventes sur un seul compte « Ventes ». Elle veut maintenant voir séparément les mariages et les réceptions privées. Elle renomme « Ventes » en « Traiteur pour entreprises », ajoute deux comptes de revenus, retrouve les reçus des mariages dans `Find & recode`, les coche et les déplace vers « Mariages ». Puis elle fait de même pour les réceptions privées.
:::

C'est aussi la solution rapide lorsqu'une [règle bancaire](/banking/bank-rules/) a envoyé des lignes importées vers le mauvais compte, ou lorsque votre comptable décide en fin d'exercice que tout un groupe de paiements relève d'un autre compte de dépenses.

## Les reçus et les paiements que vous ne saisissez pas

- **Les relevés bancaires importés** créent des reçus et des paiements pour vous. Voir [Importer des relevés bancaires](/banking/import-bank-statements/).
- **Les reçus et paiements récurrents**, comme le loyer, peuvent être configurés une fois pour toutes. Voir [Transactions récurrentes](/customize/recurring-transactions/).
- **Copier vers**, à partir d'une facture, remplit un reçu ou un paiement pour cette facture.
