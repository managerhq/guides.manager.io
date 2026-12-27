---
title: "Les écritures de chaque transaction"
description: "Référence : les débits et crédits que Manager déduit de chaque type de document, y compris les effets de la taxe, de l'inventaire et des devises étrangères."
sourceHash: "68c539744401"
---
Manager conserve des documents et en déduit le grand livre. Cette page indique ce que chaque document comptabilise. Servez-vous-en pour prévoir l'effet d'un document, pour expliquer un chiffre, ou quand vous écrivez un logiciel qui crée des documents par l'[API](/admin/api/).

Conventions :

- **Dt** désigne un débit, **Ct** un crédit.
- Les écritures portent la date du document, sauf indication contraire.
- « Le compte de la ligne » désigne le compte choisi sur la ligne, ou le compte qui découle de l'item de la ligne.
- Les comptes de contrôle sont toujours mouvementés avec leur sous-compte : le client, le fournisseur, l'employé, l'actif, etc.
- Les montants sont convertis dans la devise de base au taux de change du document.

## Documents qui ne comptabilisent rien

Ils constatent des intentions ou des mouvements physiques. Ils ne modifient jamais le solde d'un compte.

| Document | Effet |
|---|---|
| Devis, offre d'achat | Aucun |
| Commande client | `Qty reserved` |
| Bon de commande | `Qty on order` |
| Bon de livraison | `Qty on hand` diminue. `Qty to deliver` diminue, ou bien `Qty to invoice` augmente si les marchandises ne sont pas encore facturées |
| Réception de marchandises | `Qty on hand` augmente. `Qty to receive` diminue, ou bien `Qty awaiting invoice` augmente si les marchandises ne sont pas encore facturées |
| Transfert d'inventaire | `Qty on hand` passe d'une localisation à une autre |

Voir [Les quantités suivies par Manager](/inventory/quantities/).

## Banque et trésorerie

### Reçu

| | Compte |
|---|---|
| Dt | Le compte bancaire ou de trésorerie (compris dans `Cash & cash equivalents`), pour le total |
| Ct | Le compte de la ligne, pour le montant net de chaque ligne |
| Ct | Le compte du code de taxation (normalement `Tax payable`), pour la taxe de chaque ligne |

Effets supplémentaires :

- Une ligne avec un item d'inventaire est une vente au comptant : elle comptabilise aussi la paire d'écritures du coût des ventes présentée sous Facture de vente, et diminue `Qty on hand` et `Qty owned`.
- Une ligne sans compte est imputée à `Suspense`.
- Avec `Fixed total`, tout écart entre le total et les lignes est imputé à `Suspense`.

### Paiement

| | Compte |
|---|---|
| Dt | Le compte de la ligne, pour le montant net de chaque ligne |
| Dt | Le compte du code de taxation, pour la taxe de chaque ligne |
| Ct | Le compte bancaire ou de trésorerie, pour le total |

Une ligne avec un item d'inventaire débite `Inventory on hand` et augmente `Qty on hand` et `Qty owned`.

### Transfert entre comptes

| | Compte |
|---|---|
| Dt | Le compte bancaire qui reçoit |
| Ct | Le compte bancaire qui paie |

Les deux comptes bancaires sont mouvementés directement. Le compte `Inter Account Transfers` ne sert que lorsqu'un transfert est enregistré sous forme d'un paiement et d'un reçu distincts, chacun imputé à ce compte : voir [Transferts entre comptes](/banking/transfers/).

### Rapprochement bancaire

Ne comptabilise rien. Il compare le solde d'un relevé avec les transactions compensées.

## Ventes

### Facture de vente

| | Compte |
|---|---|
| Dt | `Accounts receivable` (client, cette facture), pour le total |
| Ct | Le compte de la ligne, pour le montant net de chaque ligne. Pour un item d'inventaire : `Inventory - sales`, ou le compte de revenus personnalisé de l'item |
| Ct | Le compte du code de taxation, pour la taxe |

Pour chaque ligne avec un item d'inventaire, en plus :

| | Compte | Montant |
|---|---|---|
| Dt | `Inventory - cost`, ou le compte de dépenses personnalisé de l'item | Qté × le coût unitaire de l'item à la date de la facture |
| Ct | `Inventory on hand` | Le même |

Options :

| Option | Écriture |
|---|---|
| `Rounding` | L'écart d'arrondi va dans `Rounding expense` |
| `Withholding tax` | Dt `Withholding tax receivable` (client), Ct `Accounts receivable`, pour le montant retenu |

Quantités : `Qty owned` diminue. `Qty to deliver` augmente, ou bien `Qty on hand` diminue si `Also acts as delivery note` est coché. Si les marchandises ont été livrées avant la facture, `Qty to invoice` diminue et `Qty to deliver` ne change pas.

### Note de crédit

L'inverse d'une facture de vente.

| | Compte |
|---|---|
| Dt | Le compte de la ligne, montant net |
| Dt | Le compte du code de taxation, taxe |
| Ct | `Accounts receivable` (client ; la facture choisie, ou rapprochée automatiquement) |

Pour les items d'inventaire : Dt `Inventory on hand`, Ct `Inventory - cost`, au coût unitaire à la date de la note de crédit.

### Frais de retard de paiement

| | Compte |
|---|---|
| Dt | `Accounts receivable` (client, la facture) |
| Ct | `Late payment fees` |

### Temps facturable

| Quand | Dt | Ct |
|---|---|---|
| Saisi | `Billable time` (client) | `Billable time - movement` |
| Facturé, à la date de la facture | `Billable time - movement` | `Billable time` (client) |
| | (et la ligne de facture crédite `Billable time - invoiced`) | |
| Radié, à la date de la radiation | `Billable time - movement` | `Billable time` (client) |

### Reçu de retenue d'impôt

| | Compte |
|---|---|
| Dt | `Withholding tax` |
| Ct | `Withholding tax receivable` (client) |

## Achats

### Facture d'achat

| | Compte |
|---|---|
| Dt | Le compte de la ligne, montant net. Pour un item d'inventaire : `Inventory on hand` |
| Dt | Le compte du code de taxation, taxe |
| Ct | `Accounts payable` (fournisseur, cette facture), pour le total |

Options :

| Option | Écriture |
|---|---|
| `Freight-in` | Le montant du transport est ajouté aux lignes d'inventaire en proportion de leur valeur |
| `Withholding tax` | Dt `Accounts payable`, Ct `Withholding tax payable` (fournisseur) |

Quantités : `Qty owned` augmente. `Qty to receive` augmente, ou bien `Qty on hand` augmente si `Also acts as goods receipt` est coché. Si les marchandises ont été reçues avant la facture, `Qty awaiting invoice` diminue et `Qty to receive` ne change pas.

### Note de débit

L'inverse d'une facture d'achat : Dt `Accounts payable` ; Ct le compte de la ligne ou `Inventory on hand` ; Ct la taxe.

### Note de frais

| | Compte |
|---|---|
| Dt | Le compte de la ligne, montant net |
| Dt | Le compte du code de taxation, taxe |
| Ct | Dépend de `Paid by` : un employé → `Employee clearing account` ; un compte de capital → `Capital Accounts` ; un payeur de notes de frais → `Expense claims` |

## Paie

### Fiche de salaire

| | Compte | Montant |
|---|---|---|
| Dt | Le compte de dépenses de chaque item de gain | Gains |
| Ct | Le compte de chaque item de déduction | Déductions |
| Ct | `Employee clearing account` (employé) | Salaire net = gains − déductions |
| Dt | Le compte de dépenses de chaque item de contribution | Contributions |
| Ct | Le compte de passif de chaque item de contribution | Contributions |

## Actifs

### Entrée d'amortissement de dépréciation

| | Compte |
|---|---|
| Dt | `Fixed assets - depreciation`, ou le compte de dépenses personnalisé de l'actif |
| Ct | `Fixed assets, accumulated depreciation` (actif) |

### Entrée d'amortissement

| | Compte |
|---|---|
| Dt | `Intangible assets - amortization` |
| Ct | `Intangible assets, accumulated amortization` (actif) |

### Sortie d'une immobilisation corporelle ou d'un actif incorporel

Ce n'est pas un document : elle résulte du fait de cocher la case de sortie sur l'actif. À la date de sortie :

| | Compte | Montant |
|---|---|---|
| Dt | Amortissement cumulé (actif) | L'amortissement cumulé |
| Dt | `Fixed assets - loss on disposal`, ou le compte choisi | La valeur comptable |
| Ct | `Fixed assets, at cost` (actif) | Le coût |

Le produit de la vente, enregistré sur le coût d'acquisition de l'actif à la date de sortie ou avant, réduit le montant qui va en perte sur sortie. Voir [Immobilisations corporelles](/assets/fixed-assets/).

## Inventaire

### Radiation de stock

| | Compte | Montant |
|---|---|---|
| Dt | Le compte de radiation choisi (par défaut : le compte de dépenses des radiations de stock) | Qté × le coût unitaire à cette date |
| Ct | `Inventory on hand` | Le même |

### Ordre de production

| | Compte | Montant |
|---|---|---|
| Ct | `Inventory on hand`, pour chaque matière | Qté × le coût unitaire |
| Ct | Chaque compte de coût hors inventaire ajouté | Le montant saisi |
| Dt | `Inventory on hand`, pour l'item fini | Le total des lignes ci-dessus |

### Coût unitaire

Chaque « coût unitaire » ci-dessus est l'entrée de l'item dans `Settings` → `Inventory Unit Costs` dont la date est la plus récente à la date de la transaction ou avant. Sans entrée, le coût est nul. Voir [Coût de l'inventaire](/inventory/costing/).

## Entrée du journal

Exactement les débits et les crédits saisis, plus des lignes de taxe là où un code de taxation est utilisé. Un écart non équilibré est imputé à `Suspense`.

## Soldes d'ouverture

Chaque solde d'ouverture est imputé à son propre compte et prend sa contrepartie dans `Retained earnings`. Les soldes d'ouverture précèdent toutes les transactions datées. Voir [Soldes d'ouverture](/accountants/starting-balances/).

## Taxe

| Sur la ligne | Écriture |
|---|---|
| Montant hors taxe | Le net va au compte de la ligne ; la taxe est ajoutée et imputée au compte du code de taxation |
| Montant taxe incluse | Taxe = montant ÷ (100 + taux) × taux, extraite du montant ; le reste va au compte de la ligne |
| Code `Reverse charged` | La taxe est comptabilisée deux fois, au débit et au crédit, pour un effet net nul |
| Code `Pass-through (100%)` | Tout le montant de la ligne va au compte du code de taxation |
| Un code à plusieurs taux | Chaque composante va à son propre compte |

## Écritures que Manager ajoute dans les rapports

Elles ne sont pas conservées et ne sont liées à aucun document. Elles sont calculées chaque fois qu'un rapport est produit.

| Écriture | Ce qu'elle fait | Voir |
|---|---|---|
| Bénéfice dans les capitaux propres | Chaque écriture sur un compte de revenus ou de dépenses est aussi comptée dans `Retained earnings` au bilan | [Fin d'exercice](/accountants/year-end/) |
| Réévaluation des devises étrangères | Recalcule chaque solde en devise étrangère au dernier taux connu à la date du rapport ou avant ; l'écart va dans `Foreign exchange gains (losses)` | [Gains et pertes de change](/currencies/gains-and-losses/) |
| Réévaluation des investissements | Recalcule chaque investissement à quantité × dernier prix du marché ; l'écart va dans `Investment gains (losses)` | [Investissements](/assets/investments/) |
| Inventaire négatif | Déplace la valeur des items dont la quantité en inventaire est nulle ou négative de `Inventory on hand` vers `Negative inventory clearing` | [Problèmes d'inventaire](/inventory/troubleshooting/) |
| Rapprochement automatique des factures | Applique aux factures, dans l'ordre des dates d'échéance, les reçus, paiements et crédits qui ne désignent aucune facture | [Se faire payer](/sales/getting-paid/) |
| Comptabilité de caisse | Quand un rapport utilise `Cash basis` : retire la part impayée des revenus, des dépenses et de la taxe de chaque facture | [Le bénéfice n'est pas la trésorerie](/concepts/profit-vs-cash/) |
| Prêt interdivisionnel | Équilibre chaque division quand une transaction concerne plusieurs divisions | [Divisions et projets](/accountants/divisions-and-projects/) |
