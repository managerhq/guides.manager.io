---
title: "Comptes intégrés"
description: "Référence : tous les comptes que Manager crée de lui-même, leur emplacement, ce qui les fait apparaître et à quoi ils servent."
sourceHash: "1efad2ad0ded"
---
Manager ajoute des comptes à votre [liste des comptes](/accountants/chart-of-accounts/) à mesure que vous commencez à utiliser des fonctionnalités. Vous pouvez les renommer, leur donner un code et les déplacer dans un autre groupe. Vous ne pouvez pas les supprimer tant que la fonctionnalité qui en a besoin est utilisée. Ils disparaissent dès qu'elle ne l'est plus.

## Bilan : actifs

| Compte | Apparaît quand | Contient |
|---|---|---|
| `Cash & cash equivalents` | Vous ajoutez un compte bancaire ou de trésorerie | Le total de tous les comptes bancaires et de trésorerie |
| `Accounts receivable` | Vous ajoutez un client | Ce que les clients vous doivent |
| `Inventory on hand` | Vous ajoutez un item d'inventaire | Le coût du stock qui vous appartient |
| `Negative inventory clearing` | Vous ajoutez un item d'inventaire | Le coût rattaché aux items dont la quantité en inventaire est nulle ou négative. Normalement vide |
| `Fixed assets, at cost` | Vous ajoutez une immobilisation corporelle | Ce que vous avez payé pour les immobilisations corporelles |
| `Fixed assets, accumulated depreciation` | Vous ajoutez une immobilisation corporelle | L'amortissement comptabilisé à ce jour (un montant négatif) |
| `Intangible assets, at cost` | Vous ajoutez un actif incorporel | Ce que vous avez payé pour les actifs incorporels |
| `Intangible assets, accumulated amortization` | Vous ajoutez un actif incorporel | L'amortissement comptabilisé à ce jour |
| `Investments` | Vous ajoutez un investissement | Les investissements à leur valeur de marché |
| `Special Accounts` | Vous ajoutez un compte spécial | Le total des comptes spéciaux rattachés au compte de contrôle par défaut |
| `Billable time` | Vous enregistrez du temps facturable | Le travail effectué et pas encore facturé |
| `Billable expenses` | Vous activez les dépenses facturables | Les frais à refacturer aux clients |
| `Withholding tax receivable` | Vous l'activez dans `Settings` → `Withholding tax` | La taxe retenue par les clients, dans l'attente des attestations |
| `Withholding tax` | Vous enregistrez un reçu de retenue d'impôt | La retenue attestée que vous pouvez récupérer |

## Bilan : passifs

| Compte | Apparaît quand | Contient |
|---|---|---|
| `Accounts payable` | Vous ajoutez un fournisseur | Ce que vous devez aux fournisseurs |
| `Tax payable` | Vous ajoutez un code de taxation avec un taux, sur le compte par défaut | La taxe collectée moins la taxe payée : ce que vous devez à l'administration fiscale |
| `Employee clearing account` | Vous ajoutez un employé | Ce que vous devez aux employés, ou ce qu'ils vous doivent |
| `Expense claims` | Vous ajoutez un payeur de notes de frais | Ce que vous devez aux personnes qui ont payé des frais de l'entreprise |
| `Withholding tax payable` | Vous l'activez dans `Settings` → `Withholding tax` | La taxe que vous avez retenue aux fournisseurs et que vous devez à l'administration fiscale |
| `Interdivisional loan` | Vous ajoutez une division | Ce que les divisions se doivent entre elles. S'annule au niveau de l'entreprise |

## Bilan : capitaux propres

| Compte | Apparaît quand | Contient |
|---|---|---|
| `Retained earnings` | Toujours | Tous les bénéfices et pertes à ce jour, plus les contreparties des soldes d'ouverture et les écritures directes |
| `Capital Accounts` | Vous ajoutez un compte de capital | Les parts des propriétaires |
| `Inter Account Transfers` | Vous ajoutez un compte bancaire ou de trésorerie | Un compte de compensation pour les transferts enregistrés sous forme d'un paiement et d'un reçu distincts. Doit être à zéro |
| `Suspense` | Toujours, mais affiché seulement quand il a un solde | Les montants que Manager n'a pas pu classer. Doit être à zéro |

## Compte de résultat : revenus

| Compte | Apparaît quand | Contient |
|---|---|---|
| `Inventory - sales` | Vous ajoutez un item d'inventaire | Les ventes d'items d'inventaire |
| `Billable time - invoiced` | Vous enregistrez du temps facturable | Le temps facturé |
| `Billable time - movement` | Vous enregistrez du temps facturable | Le temps enregistré moins le temps facturé ou radié |
| `Billable expenses - invoiced` | Vous activez les dépenses facturables | Les dépenses refacturées |
| `Late payment fees` | Vous enregistrez des frais de retard de paiement | Les frais facturés aux clients |
| `Investment gains (losses)` | Vous ajoutez un investissement | La variation de la valeur de marché des investissements |

## Compte de résultat : dépenses

| Compte | Apparaît quand | Contient |
|---|---|---|
| `Inventory - cost` | Vous ajoutez un item d'inventaire | Le coût des items d'inventaire vendus |
| Radiations de stock | Vous enregistrez une radiation de stock | Le coût du stock radié |
| `Billable expenses - cost` | Vous activez les dépenses facturables | Le coût des dépenses refacturées |
| `Fixed assets - depreciation` | Vous ajoutez une immobilisation corporelle | L'amortissement de la période |
| `Fixed assets - loss on disposal` | Vous sortez une immobilisation corporelle | La valeur comptable des immobilisations sorties, moins le produit de la vente |
| `Intangible assets - amortization` | Vous ajoutez un actif incorporel | L'amortissement de la période |
| `Intangible assets - loss on disposal` | Vous sortez un actif incorporel | La valeur comptable des actifs incorporels sortis, moins le produit de la vente |
| `Foreign exchange gains (losses)` | Vous ajoutez une devise étrangère | Les gains et pertes de change, réalisés et latents |
| `Rounding expense` | Vous utilisez `Rounding` sur une facture de vente | Les écarts d'arrondi |

## Les comptes de contrôle et leurs versions personnalisées

Beaucoup des comptes de bilan ci-dessus sont des comptes de contrôle : une seule ligne qui totalise un grand livre auxiliaire. Vous pouvez en créer d'autres de chaque type sous `Settings` → `Control Accounts` et leur affecter des fiches. Dès que plus rien n'utilise le compte par défaut, il disparaît. Voir [Comptes de contrôle](/accountants/control-accounts/).

## Les comptes que vous créez

Tout le reste : vos comptes de ventes pour les services, toutes les dépenses courantes, les emprunts, le capital social, les charges à payer et les charges payées d'avance. Voir [Liste des comptes](/accountants/chart-of-accounts/).
