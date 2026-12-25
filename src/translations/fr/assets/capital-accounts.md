---
title: "Comptes de capital"
description: "Suivez ce que chaque propriétaire a apporté à l'entreprise, ce qu'il en a retiré et ce qu'il a gagné."
sourceHash: "7187821dab87"
---
Un compte de capital enregistre la part d'un propriétaire dans l'entreprise. Utilisez-le pour les entrepreneurs individuels, les associés et les membres d'entreprises similaires dirigées par leurs propriétaires.

::: owner
Dans la comptabilité, l'entreprise et son propriétaire sont distincts, même si la loi les considère comme une seule et même personne. Lorsque vous versez votre propre argent sur le compte bancaire de l'entreprise, l'entreprise ne l'a pas gagné : elle vous le doit. Lorsque vous retirez de l'argent pour vous-même, l'entreprise ne l'a pas dépensé : elle vous a rendu une partie de votre part. C'est dans un compte de capital que l'un et l'autre sont enregistrés.
:::

## Mise en place

1. Activez l'onglet `Capital Accounts` à l'aide de `Customize`.
2. Cliquez sur `New Capital Account` et saisissez le nom du propriétaire. Ajoutez-en un pour chaque propriétaire.

Tous les comptes de capital s'additionnent dans la ligne `Capital Accounts`, parmi les capitaux propres au bilan. Le solde de chacun figure sous l'onglet `Capital Accounts`.

Le nombre qu'il vous en faut dépend de l'entreprise : un pour un entrepreneur individuel, un pour chaque associé d'une société de personnes, un pour chaque bénéficiaire d'une fiducie, un pour chaque membre d'un fonds.

Vous pouvez renommer la ligne du bilan, par exemple en « Capital de l'exploitant » pour un entrepreneur individuel. Modifiez le compte sous `Settings` → `Chart of Accounts`.

Lorsqu'un propriétaire quitte l'entreprise, son compte de capital ne peut pas être supprimé, car des transactions s'y rapportent. Modifiez-le et cochez `Inactive`.

## Enregistrer les opérations du propriétaire

| Ce qui s'est passé | Enregistrez | Ligne |
|---|---|---|
| Le propriétaire apporte de l'argent à l'entreprise | Un reçu | `Capital Accounts` → le propriétaire |
| Le propriétaire retire de l'argent | Un paiement | `Capital Accounts` → le propriétaire |
| L'entreprise paie une facture privée du propriétaire | Un paiement | `Capital Accounts` → le propriétaire |
| Le propriétaire paie de sa poche un frais de l'entreprise | Une [note de frais](/purchases/expense-claims/) avec le propriétaire dans `Paid by` | Le compte de dépenses |
| Le propriétaire prélève du stock pour lui-même | Une [radiation de stock](/inventory/locations-and-write-offs/) | Compte : `Capital Accounts` → le propriétaire |
| Un paiement est en partie privé, comme une facture de téléphone | Un paiement à deux lignes | Le compte de dépenses pour la part de l'entreprise, `Capital Accounts` → le propriétaire pour le reste |

Aucune de ces opérations n'est un revenu ni une dépense : aucune ne modifie donc le bénéfice.

## Sous-comptes : voir de quoi se compose le solde

Le solde d'un compte de capital est un chiffre unique. Pour voir comment il se décompose, utilisez des sous-comptes. Allez dans `Settings` → `Capital subaccounts` et créez, par exemple :

- Fonds versés
- Retraits
- Part du bénéfice

Les mêmes sous-comptes s'appliquent à tous les comptes de capital. Lorsque vous imputez un montant à `Capital Accounts`, vous choisissez alors le propriétaire et le sous-compte.

`Reports` → `Capital Accounts Summary` présente, pour chaque propriétaire, le solde d'ouverture, les mouvements par sous-compte et le solde de fermeture.

## Bénéfice

Le bénéfice n'est pas ajouté automatiquement aux comptes de capital. Il s'accumule dans `Retained earnings`.

- **Entrepreneur individuel :** vous pouvez l'y laisser. Les capitaux propres se composent de `Capital Accounts` et de `Retained earnings`, et les deux vous appartiennent.
- **Société de personnes :** à la clôture de l'exercice, répartissez le bénéfice entre les associés avec une entrée du journal. Cela évite que le bénéfice s'entasse dans `Retained earnings` année après année, et montre quelle part en revient désormais à chaque associé.

| Compte | Débit | Crédit |
|---|--:|--:|
| Bénéfices non distribués | 60,000.00 | |
| Compte de capital → Associé A → Part du bénéfice | | 36,000.00 |
| Compte de capital → Associé B → Part du bénéfice | | 24,000.00 |

Voir [Fin d'exercice](/accountants/year-end/).

## Rémunération du propriétaire

Dans de nombreux pays, un entrepreneur individuel ou un associé ne peut pas être employé de sa propre entreprise, et l'argent qu'il prend est un retrait, non un salaire. Enregistrez-le sur son compte de capital. Un dirigeant de société qui figure sur la paie est un [employé](/payroll/employees/). Demandez à votre comptable quel cas s'applique.

## Sociétés

Les capitaux propres d'une société se composent généralement du capital social et des bénéfices non distribués, et non de comptes de capital. Créez un compte « Capital social » sous `Equity` dans la liste des comptes. Pour le compte courant d'un dirigeant ou d'un actionnaire, utilisez un [compte spécial](/assets/special-accounts/) ou un compte de passif.
