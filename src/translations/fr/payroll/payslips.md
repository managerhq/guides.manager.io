---
title: "Fiches de salaire"
description: "Configurez les items de fiche de salaire, créez une fiche de salaire, payez l'employé et reversez ce que vous avez retenu. Avec un exemple détaillé."
sourceHash: "594e5123bd7a"
---
Une fiche de salaire indique ce qu'un employé a gagné au cours d'une période de paie, ce qui en a été retenu et ce qu'il reçoit. Dans votre comptabilité, elle enregistre le coût salarial et ce que vous devez à l'employé, à l'administration fiscale et à d'autres organismes.

Une fiche de salaire ne déplace pas d'argent. Le paiement de l'employé est une étape distincte.

::: note Manager ne calcule pas l'impôt
Manager ne connaît ni les barèmes de l'impôt sur le revenu ni les taux de cotisations sociales de votre pays. Vous calculez les déductions vous-même, ou à l'aide d'un simulateur de votre administration fiscale, puis vous saisissez les montants. Regardez sous `Extensions` dans la barre supérieure : certains pays disposent d'un module complémentaire de paie.
:::

## 1. Configurer les items de fiche de salaire

Les items de fiche de salaire sont les éléments de base : les types de gains, de déductions et de contributions qui figurent sur vos fiches de salaire. Configurez-les une seule fois dans `Settings` → `Payslip Items`.

| Type | Ce que c'est | Exemples | Vous choisissez |
|---|---|---|---|
| Gains | Ce que gagne l'employé | Salaire mensuel, salaire horaire, heures supplémentaires, prime, commission | Un compte de dépenses, par exemple « Salaires » |
| Déductions | Retenues sur la paie de l'employé | Impôt sur le revenu retenu à la source, cotisation de retraite salariale, remboursement de prêt | En général un compte de passif, par exemple « Retenues d'impôt à payer » |
| Contributions | Payées par vous en plus de la paie de l'employé | Cotisation de retraite patronale, cotisations sociales patronales | Un compte de dépenses et un compte de passif |

Créez d'abord les comptes dans votre [liste des comptes](/accountants/chart-of-accounts/). Comptes typiques :

- Dépenses : « Salaires et traitements », « Cotisations de retraite patronales »
- Passifs : « Retenues d'impôt à payer », « Cotisations de retraite à payer »

Un item sans compte envoie ses montants vers le compte `Suspense`.

Quelques repères utiles pour choisir les items et les comptes :

- **Les items sont ce que voit l'employé. Les comptes sont ce que vous voyez.** Plusieurs items peuvent partager un même compte. « Salaire de base », « Indemnité de congés payés » et « Heures supplémentaires » peuvent tous aller dans « Salaires et traitements », ou chacun dans son propre compte si vous voulez les distinguer dans le compte de résultat. Vérifiez si votre administration fiscale demande que certains types de rémunération soient déclarés séparément.
- **Choisissez le compte d'une déduction en vous demandant qui reçoit l'argent.** L'impôt va à l'administration fiscale et les cotisations syndicales au syndicat : ce sont donc des comptes de passif. Une déduction que l'entreprise conserve elle-même, comme le remboursement d'un prêt au personnel, va dans le compte d'actif où le prêt est inscrit. Voir [Avances et prêts au personnel](/payroll/employees/#advances-and-loans-to-staff).
- **Une contribution est à la fois un coût et une dette.** Vous la payez en plus de la paie de l'employé : c'est donc une dépense. Vous ne l'avez pas encore reversée : c'est donc aussi un passif. C'est pourquoi un item de contribution a deux comptes. Les cotisations de retraite de l'employeur et de l'employé peuvent partager un même compte de passif, puisque les deux vont à la même caisse.
- **Anciens items.** Cochez `Inactive` sur un item que vous n'utilisez plus. Il reste sur les fiches de salaire passées.

## 2. Créer une fiche de salaire

Activez l'onglet `Payslips` à l'aide de `Customize`. Cliquez sur `New Payslip`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | La date de paie, ou le dernier jour de la période de paie |
| `Reference` | Facultatif |
| `Employee` | La personne concernée |
| `Description` | Par exemple « Salaire de mars » |
| Lignes `Earnings` | `Item`, `Description` facultative, `Units` et taux (par exemple heures × taux horaire ; pour un salaire mensuel, 1 × le montant) |
| Lignes `Deductions` | `Item`, `Amount` |
| Lignes `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Imprime sur la fiche de salaire les cumuls depuis le début de l'année. Saisissez la date à partir de laquelle les totaux sont calculés |

Cliquez sur `Create`. La fiche de salaire affiche `Gross pay`, `Deduction`, `Net pay` et `Contribution`.

- **Salaire brut** = total des gains
- **Salaire net** = salaire brut − déductions. C'est ce que reçoit l'employé.
- **Les contributions** ne modifient pas le salaire net.

## 3. Exemple détaillé

Maria gagne 3,000 par mois. Vous retenez 450 d'impôt sur le revenu et 150 pour sa retraite. Vous versez en plus 240 pour sa retraite.

| | Montant |
|---|--:|
| Gains : Salaire | 3,000.00 |
| Déduction : Impôt sur le revenu | 450.00 |
| Déduction : Retraite (employé) | 150.00 |
| **Salaire net** | **2,400.00** |
| Contribution : Retraite (employeur) | 240.00 |

Effet de la fiche de salaire sur vos comptes :

| Compte | Débit | Crédit |
|---|--:|--:|
| Salaires et traitements | 3,000.00 | |
| Cotisations de retraite patronales | 240.00 | |
| Retenues d'impôt à payer | | 450.00 |
| Cotisations de retraite à payer | | 390.00 |
| Compte de compensation de l'employé (Maria) | | 2,400.00 |

Votre coût salarial du mois est de 3,240. Vous devez 2,400 à Maria, 450 à l'administration fiscale et 390 à la caisse de retraite.

## 4. Payer l'employé

Il y a trois façons de commencer le paiement. Toutes aboutissent à la même écriture.

| Situation | Marche à suivre |
|---|---|
| Une fiche de salaire pour un employé | Ouvrez la fiche de salaire et cliquez sur `Copy to` → `New Payment`. La ligne est préremplie avec `Employee clearing account`, l'employé et le salaire net. Choisissez le compte bancaire dans `Paid from` |
| Tout le monde en une fois, le jour de la paie | Dans l'onglet `Employees`, ouvrez `Amount to pay` et cliquez sur `New Payment`. Le paiement comporte une ligne pour chaque employé à qui vous devez de l'argent, avec le montant dû. Dans `Payee`, saisissez par exemple « Paie » |
| À la main | `Payments` → `New Payment`. `Paid from` : votre compte bancaire. Ligne : `Account` `Employee clearing account`, puis l'employé. Montant : ce que vous payez |

Si vous devez à un employé plus d'une fiche de salaire, ou aussi des notes de frais, payez la totalité de son solde sur une seule ligne. Cliquez sur le solde dans l'onglet `Employees` pour voir de quoi il se compose.

Enregistrer un paiement n'envoie pas d'argent. Effectuez aussi les virements bancaires, émettez les chèques ou préparez les enveloppes de paie.

| Compte | Débit | Crédit |
|---|--:|--:|
| Compte de compensation de l'employé (Maria) | 2,400.00 | |
| Encaisse | | 2,400.00 |

Le solde de Maria est revenu à zéro.

::: warning N'enregistrez pas les salaires versés comme une dépense
La dépense a déjà été enregistrée par la fiche de salaire. Si le paiement va lui aussi dans « Salaires », votre coût salarial est compté deux fois et le compte `Employee clearing account` ne cesse de grossir. Les paiements au personnel vont dans le compte `Employee clearing account`.
:::

## 5. Reverser les déductions

Quand vous payez l'administration fiscale, enregistrez un paiement vers « Retenues d'impôt à payer ». Quand vous payez la caisse de retraite, enregistrez un paiement vers « Cotisations de retraite à payer ». Ces comptes doivent revenir à zéro après chaque paiement.

## Fiches de salaire qui se répètent

Pour le personnel au salaire fixe dont la fiche de salaire est la même chaque mois, créez une fiche de salaire récurrente dans `Settings` → `Recurring Transactions`. Voir [Transactions récurrentes](/customize/recurring-transactions/).

## Envoyer les fiches de salaire

Depuis l'écran de consultation d'une fiche de salaire, utilisez `Print`, `PDF` ou `Email`. Pour imprimer toute une paie en une fois, utilisez `Batch View` dans l'onglet `Payslips`.

## Projets et divisions

Les lignes de gains peuvent porter les champs `Project` et `Division` : le coût salarial peut ainsi être imputé à un chantier ou à un service.

## Questions fréquentes

**Un employé a reçu un montant erroné.** Modifiez la fiche de salaire. Son solde fait apparaître la différence, que vous régularisez avec le paiement suivant.

**Congés payés, indemnités de maladie, allocations.** Créez un item de gains pour chaque type que vous voulez voir séparément sur les fiches de salaire et dans `Payslip Summary`.

**Avantages imposables mais non versés en espèces.** Ajoutez-les comme item de gains et retirez le même montant avec un item de déduction : le salaire net reste inchangé tandis que les totaux servant au calcul de l'impôt sont corrects.

**Prestataires indépendants.** Un prestataire indépendant qui vous facture est un fournisseur, et non un employé.
