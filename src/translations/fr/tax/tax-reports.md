---
title: "Rapports de taxes et paiement de la taxe"
description: "Obtenez les chiffres de votre déclaration fiscale, vérifiez-les et enregistrez le paiement à l'administration fiscale."
navTitle: "Rapports de taxes"
sourceHash: "b35b156167b0"
---
À la fin de chaque période fiscale, il vous faut deux choses : les chiffres à porter sur la déclaration, et une trace du paiement ou du remboursement.

## Les rapports

Ils se trouvent dans l'onglet `Reports`, sous le titre `Tax Codes`, dès que vous avez un code de taxation.

| Rapport | Ce qu'il montre | À utiliser pour |
|---|---|---|
| `Tax Summary` | Pour chaque code de taxation : la taxe perçue sur les ventes, la taxe payée sur les achats et le montant net | Les principaux chiffres de la déclaration |
| `Tax Audit` | Pour chaque code de taxation : les ventes et les achats hors taxes et la taxe, avec accès au détail de chaque transaction | Vérifier les chiffres et répondre aux questions à leur sujet |
| `Tax Totals` | Pour chaque code de taxation et chaque composante : total hors taxes, taxe, total taxes comprises | Les déclarations qui demandent le chiffre d'affaires taxable |
| `Tax Transactions` | Toutes les lignes taxées de la période | Une liste complète, à contrôler ou à exporter |
| `Tax Reconciliation` | Les comptes de taxe : solde d'ouverture, taxe résultant des codes de taxation, paiements et remboursements, solde de fermeture | Prouver que le bilan concorde avec vos déclarations |
| `Taxable Sales per Customer` | Les ventes taxables regroupées par client | Les déclarations qui énumèrent les clients |
| `Taxable Purchases per Supplier` | Les achats taxables regroupés par fournisseur | Les déclarations qui énumèrent les fournisseurs |

## Créer un rapport

1. Cliquez sur le nom du rapport, puis sur `New Report`.
2. Saisissez la période dans `From` et `To`.
3. Choisissez la `Accounting method` :
   - `Accrual basis` : la taxe compte à la date de la facture.
   - `Cash basis` : la taxe compte quand la facture est payée, en proportion du montant payé.
4. Cliquez sur `Create`.

Les rapports sont enregistrés. À la période suivante, ouvrez le rapport de la période précédente, cliquez sur `Clone` et changez les dates.

## Vérifier avant de déclarer

1. **Soldez le compte `Suspense`** et catégorisez toutes les transactions bancaires importées. Tout ce qui n'est pas catégorisé n'a pas de code de taxation.
2. **Ouvrez `Tax Audit`** et parcourez les transactions de chaque code. Cherchez les achats portant un code destiné aux ventes, et les montants élevés ou inhabituels.
3. **Cherchez les codes manquants.** Cliquez sur le solde d'un compte de revenus dans `Summary` et vérifiez que chaque ligne qui doit porter une taxe en porte bien une.
4. **Rapprochez.** Dans `Tax Reconciliation`, le solde de fermeture de `Tax payable` doit être le montant que vous vous apprêtez à payer, plus tout ce qui reste impayé des périodes antérieures.

## Enregistrer le paiement

Quand vous payez l'administration fiscale :

1. `Payments` → `New Payment`.
2. `Paid from` : votre compte bancaire. `Payee` : `Other`, l'administration fiscale.
3. Ligne : `Account` `Tax payable`. Montant : ce que vous avez payé. **Pas de code de taxation.**

| Compte | Débit | Crédit |
|---|--:|--:|
| Taxe à payer | 1,850.00 | |
| Encaisse | | 1,850.00 |

Un remboursement de l'administration fiscale est, de la même manière, un reçu affecté à `Tax payable`.

Après le paiement, `Tax payable` ne doit plus montrer que la taxe née depuis la fin de la période que vous avez payée.

## Arrondis et ajustements

Les déclarations sont souvent arrondies à l'unité. Si vous payez 1,850 et que les livres indiquent 1,850.37, les 0.37 restent dans `Tax payable`. Soldez-les par une petite entrée du journal vers un compte de dépenses ou de revenus.

Les pénalités et les intérêts réclamés par l'administration fiscale ne sont pas de la taxe : enregistrez-les dans un compte de dépenses, et non dans `Tax payable`.

## Verrouiller la période

Une fois la déclaration déposée, fixez la [date de verrouillage](/accountants/lock-date/) au dernier jour de la période, afin que les chiffres déclarés ne puissent plus changer.

## Déclarations propres à un pays

Les déclarations de certains pays comportent des cases qui ne correspondent pas une à une aux codes de taxation. Regardez sous `Extensions`, dans la barre supérieure, ce qui existe pour votre pays : plusieurs extensions fournissent une feuille de calcul ou une déclaration dans la présentation officielle. Voir [Extensions](/customize/extensions/).
