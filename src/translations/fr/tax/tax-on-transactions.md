---
title: "Taxe sur les transactions"
description: "Placer un code de taxation sur une ligne, montants taxes comprises et hors taxes, et en quoi la case à cocher diffère d'un document à l'autre."
sourceHash: "faf4d62d41a2"
---
Dès que vous avez au moins un [code de taxation](/tax/tax-codes/), une colonne `Tax Code` apparaît sur les lignes de vos transactions. Choisissez un code sur une ligne et Manager calcule la taxe de cette ligne.

## Taxes comprises ou hors taxes

Un prix peut être indiqué **avant** taxe (« 100 plus la taxe ») ou taxe **comprise** (« 110 taxe comprise »). Vous indiquez à Manager quel genre de nombre vous tapez.

<div data-widget="tax"></div>

Le calcul, pour un montant de 110 à 10 % :

| Vous tapez | Signification | Taxe | Net | Total |
|---|---|--:|--:|--:|
| 110, hors taxes | 110 avant taxe | 110 × 10 % = 11.00 | 110.00 | 121.00 |
| 110, taxes comprises | 110 taxe comprise | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

La taxe est calculée et arrondie sur chaque ligne.

## La case à cocher n'est pas la même sur tous les documents

C'est un piège courant.

| Document | Les montants sont considérés comme | Pour changer cela, cochez |
|---|---|---|
| Devis, commandes clients et factures de vente ; notes de crédit | **Hors taxes** | `Amounts are tax inclusive` |
| Offres d'achat, bons de commande et factures d'achat ; notes de débit | **Hors taxes** | `Amounts are tax inclusive` |
| Notes de frais | **Hors taxes** | `Amounts are tax inclusive` |
| Reçus et paiements | **Taxes comprises** | `Amounts are tax exclusive` |
| Entrées du journal | **Taxes comprises**, toujours | – |

La logique : une facture est généralement établie à partir de prix avant taxe. Un reçu ou un paiement part du montant qui a réellement transité par la banque, lequel comprend la taxe.

Si vous travaillez toujours de la même façon, réglez la case à cocher dans `Form Defaults` pour cet onglet.

::: warning Les prix des items ne sont pas convertis
Un prix de vente ou un prix d'achat enregistré sur un item d'inventaire ou hors-inventaire est repris tel quel. Cocher ou décocher la case ne le recalcule pas. Décidez si les prix de vos items comprennent la taxe, et réglez la case en conséquence.
:::

## Ce qui est comptabilisé

Le montant net va au compte indiqué sur la ligne. La taxe va au compte du code de taxation, normalement `Tax payable`.

Une vente de 100 plus 10 % de taxe :

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir | 110.00 | |
| Ventes | | 100.00 |
| Taxe à payer | | 10.00 |

Un achat de 100 plus 10 % de taxe :

| Compte | Débit | Crédit |
|---|--:|--:|
| Réparations | 100.00 | |
| Taxe à payer | 10.00 | |
| Comptes à payer | | 110.00 |

Après les deux, `Tax payable` est à zéro : vous avez perçu 10 et payé 10.

## Lignes sur lesquelles il ne faut pas utiliser de code de taxation

- **Le règlement d'une facture.** Une ligne de reçu ou de paiement affectée à `Accounts receivable` ou à `Accounts payable` n'a pas de code de taxation. La taxe a été traitée sur la facture.
- **L'argent qui n'est ni une vente ni un achat :** transferts, emprunts, argent du propriétaire, salaires.
- **Le paiement à l'administration fiscale.** C'est un paiement affecté à `Tax payable`, sans code de taxation.
- **Les achats dont vous ne pouvez pas récupérer la taxe.** Saisissez le montant total sans code de taxation, pour que la taxe fasse partie du coût.

## Dépenses en partie privées

Quand une partie d'un achat sert à l'usage privé du propriétaire, la taxe sur cette partie ne peut généralement pas être récupérée. Répartissez l'achat sur deux lignes : la part professionnelle avec le code de taxation, et la part privée, taxe comprise, sans code de taxation et imputée au propriétaire.

::: example Carburant pour 110, taxe de 10 % comprise, dont la moitié à usage privé
Saisi sur un paiement, où les montants comprennent la taxe :

| Ligne | Compte | Montant | Code de taxation |
|---|---|--:|---|
| Part professionnelle | Dépenses des véhicules moteurs | 55.00 | GST 10% |
| Part privée | Le compte de capital du propriétaire, en retraits | 55.00 | Aucun |

| Compte | Débit | Crédit |
|---|--:|--:|
| Dépenses des véhicules moteurs | 50.00 | |
| Taxe à payer | 5.00 | |
| Compte de capital (propriétaire) | 55.00 | |
| Encaisse | | 110.00 |

Seuls 5 des 10 de taxe sont récupérés, et les rapports de taxes montrent un achat de 50.
:::

La même répartition fonctionne sur une facture d'achat ou une note de frais. Demandez à votre comptable quelle part est admise.

## Taxe sur les entrées du journal

Si une ligne d'entrée du journal doit apparaître dans les rapports de taxes, donnez-lui un code de taxation. Le montant est considéré comme taxe comprise, et Manager en extrait la taxe. Utilisez `For tax purposes, this is` pour indiquer si la ligne compte comme une vente ou comme un achat.

## Taux différents sur un même document

Chaque ligne a son propre code de taxation : une même facture peut donc réunir des lignes au taux normal, au taux réduit et au taux zéro.

## La colonne de taxe sur les documents imprimés

Cochez `Show tax amount column` sur un document pour imprimer la taxe de chaque ligne. Les totaux par code de taxation sont imprimés en bas.

## Taxe selon la comptabilité de caisse

Si vous déclarez la taxe quand vous êtes payé, et non quand vous facturez, vous saisissez tout de même tout de la même manière. Choisissez `Cash basis` comme `Accounting method` dans les rapports de taxes. Voir [Rapports de taxes](/tax/tax-reports/).
