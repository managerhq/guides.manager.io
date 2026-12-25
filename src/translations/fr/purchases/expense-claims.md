---
title: "Notes de frais"
description: "Enregistrez les frais de l'entreprise que quelqu'un a payés de sa poche, et remboursez cette personne."
sourceHash: "c3de8b983313"
---
Un employé achète du papier pour l'imprimante avec sa propre carte. Le propriétaire règle un déjeuner d'affaires en espèces, avec l'argent de son portefeuille. L'entreprise n'a rien payé, il n'y a donc aucun paiement à enregistrer, mais il y a bien une dépense, et l'entreprise doit désormais cette somme à la personne.

Une note de frais enregistre les deux.

Utilisez-en une aussi pour un frais professionnel porté sur une carte de crédit personnelle. Ne créez pas la carte personnelle comme un compte bancaire.

Les notes de frais conviennent aussi aux indemnités : un tarif par kilomètre pour l'usage d'une voiture personnelle, ou une indemnité de repas journalière. Aucun commerce n'a été payé, mais l'entreprise supporte un coût et doit de l'argent à la personne. Décrivez l'indemnité dans `Payee` ou `Description`, par exemple « Indemnité kilométrique », et saisissez la quantité et le tarif sur la ligne.

Activez l'onglet `Expense Claims` à l'aide de `Customize`.

## Qui peut être le payeur

| Payeur | Créé dans | L'entreprise lui doit alors la somme par le compte |
|---|---|---|
| Un employé | L'onglet `Employees` | `Employee clearing account` |
| Un propriétaire | L'onglet `Capital Accounts` | Son compte de capital |
| Toute autre personne | `Settings` → `Expense Claim Payers` | `Expense claims` |

Une même personne peut être créée à plusieurs de ces endroits. Un associé peut ainsi être ajouté aussi comme payeur de notes de frais, pour que ses notes de frais courantes ne passent pas par son compte de capital. Il apparaît alors deux fois dans la liste `Paid by` : donnez donc aux deux fiches des noms que vous saurez distinguer.

## Saisir une note de frais

Ouvrez `Expense Claims` et cliquez sur `New Expense Claim`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | La date figurant sur le ticket ou le justificatif |
| `Reference` | Facultatif |
| `Paid by` | La personne qui a payé |
| `Payee` | Le commerce ou le fournisseur qui a reçu l'argent |
| `Description` | Facultatif |
| Lignes | `Account` (la dépense), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Cochez si les montants du justificatif comprennent la taxe, ce qui est généralement le cas |

Après l'enregistrement, joignez une photo du justificatif.

Si le coût doit être refacturé à un client, choisissez `Billable expenses` comme compte, puis le client. Voir [Temps et dépenses facturables](/sales/billable-time/).

## Ce qu'elle fait

Une note de frais d'un employé pour 66.00 de fournitures de bureau, 10 % de taxe incluse :

| Compte | Débit | Crédit |
|---|--:|--:|
| Fournitures de bureau | 60.00 | |
| Taxe à payer | 6.00 | |
| Compte de compensation de l'employé (l'employé) | | 66.00 |

## Rembourser la personne

Enregistrez un paiement sur le compte même que la note de frais a crédité :

| Le payeur était | Ligne du paiement |
|---|---|
| Un employé | `Employee clearing account` → l'employé. Ou ajoutez le montant à son prochain paiement de salaire : la note de frais est déjà comprise dans son solde |
| Un propriétaire | Souvent rien. La note de frais a augmenté ce que l'entreprise doit au propriétaire, comme un apport. Si vous la remboursez tout de même : `Capital Accounts` → le propriétaire |
| Un payeur de notes de frais | `Expense claims` → le payeur |

Un dirigeant ou un entrepreneur individuel créé comme payeur de notes de frais ne souhaite pas forcément récupérer l'argent. Soldez alors la note de frais avec une [entrée du journal](/accountants/journal-entries/) : débitez `Expense claims` → le payeur, créditez le compte courant du dirigeant ou le compte de capitaux propres du propriétaire.

## Note de frais ou paiement ?

| Qui a payé | Utilisez |
|---|---|
| L'entreprise, depuis son compte bancaire, sa carte ou sa caisse | Un paiement |
| Une personne, avec son propre argent | Une note de frais |
| Un fournisseur, à crédit | Une facture d'achat |

`Reports` → `Expense Claims Summary` présente les notes de frais, les remboursements et le solde dû à chaque payeur de notes de frais. Ce rapport ne comprend pas les notes de frais des employés, qui figurent dans le solde de chaque employé sous l'onglet `Employees`, ni celles des propriétaires, qui figurent dans leurs comptes de capital. Si vous voulez réunir les notes de frais de tout le monde dans ce seul rapport, créez tout le monde comme payeur de notes de frais.
