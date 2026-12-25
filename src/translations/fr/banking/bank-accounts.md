---
title: "Comptes bancaires et de trésorerie"
description: "Ajoutez vos comptes bancaires, vos caisses et vos cartes de crédit, et comprenez les soldes que Manager affiche pour chacun."
sourceHash: "cf1b30d7cb99"
---
Dans Manager, un compte bancaire ou de trésorerie est tout endroit où l'entreprise conserve de l'argent : un compte courant, un compte d'épargne, une caisse, une petite caisse, un service de paiement tel que PayPal ou une carte de crédit. Manager les traite tous de la même façon.

Activez l'onglet `Bank and Cash Accounts` avec `Customize` si ce n'est pas déjà fait.

## Ajouter un compte

1. Ouvrez `Bank and Cash Accounts` et cliquez sur `New Bank or Cash Account`.
2. Remplissez le formulaire et cliquez sur `Create`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Name` | Le nom que vous donnez au compte, par exemple « Compte professionnel ANZ » ou « Caisse du magasin » |
| `Code` | Code court, facultatif |
| `Currency` | Affiché seulement si vous avez des devises étrangères. Laissez vide pour votre devise de base |
| `Division` | Affiché seulement si vous utilisez des divisions |
| `Control account` | Affiché seulement si vous avez créé des comptes de contrôle personnalisés pour les comptes bancaires. Servez-vous-en pour présenter une carte de crédit comme un passif : voir [Comptes de contrôle](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Cochez pour enregistrer l'IBAN |
| `Can have pending transactions` | Cochez pour les comptes sur lesquels un paiement peut être enregistré avant que la banque ne le traite. Expliqué plus bas |
| `Credit limit` | Cochez pour enregistrer un découvert autorisé ou un plafond de carte |
| `Inactive` | Masque un compte clôturé dans les listes |

Un nouveau compte a un solde nul. Pour saisir l'argent qui s'y trouve déjà, allez dans `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Voir [Soldes d'ouverture](/accountants/starting-balances/).

::: note N'ajoutez que les comptes qui appartiennent à l'entreprise
N'ajoutez pas un compte bancaire personnel ou une carte personnelle qui ne sert à l'entreprise que de temps en temps. Enregistrez plutôt ce qui a été acheté avec comme une [note de frais](/purchases/expense-claims/).
:::

L'ajout de votre premier compte crée deux comptes dans votre liste des comptes : `Cash & cash equivalents`, qui totalise au bilan tous vos comptes bancaires et de trésorerie, et `Inter Account Transfers`, expliqué dans [Transferts entre comptes](/banking/transfers/).

## Entrées et sorties d'argent

Trois onglets enregistrent les mouvements d'un compte bancaire ou de trésorerie :

| Onglet | Enregistre |
|---|---|
| `Receipts` | L'argent reçu |
| `Payments` | L'argent payé |
| `Inter Account Transfers` | L'argent déplacé de l'un de vos comptes vers un autre |

Voir [Reçus et paiements](/banking/receipts-and-payments/).

## Les colonnes

| Colonne | Signification |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Les transactions importées auxquelles il manque encore un compte. Cliquez sur le nombre pour les traiter |
| `Cleared balance` | Le total des transactions que la banque a traitées. Il doit correspondre à votre relevé bancaire |
| `Pending deposits` | L'argent que vous avez enregistré comme reçu et que la banque n'a pas encore traité |
| `Pending withdrawals` | Les paiements que vous avez enregistrés et que la banque n'a pas encore traités |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Ce que le compte contiendra une fois que tout sera passé. C'est le solde qui figure dans vos livres |
| `Last Bank Reconciliation` | La date du dernier rapprochement du compte |

Utilisez `Edit columns` pour choisir celles qui sont affichées.

## En attente et compensé

Certaines transactions prennent du temps. Vous émettez un chèque le 28 et le fournisseur l'encaisse le 4. Vous acceptez des paiements par carte le vendredi et l'argent arrive sur votre compte le lundi.

Si `Can have pending transactions` est coché sur le compte, chaque reçu, paiement et transfert qui le concerne comporte un champ `Cleared` :

| Choix | Signification |
|---|---|
| `On the same date` | La banque l'a traitée à la date de la transaction |
| `On a later date` | Saisissez la date à laquelle elle est apparue sur le relevé bancaire. Laissez la date vide tant que vous attendez encore : la transaction est alors `Pending` |

Dans vos livres, la transaction compte à partir de sa propre date. Pour la comparaison avec le relevé bancaire, elle compte à partir de sa date de compensation. C'est cette différence qui fait fonctionner le [rapprochement bancaire](/banking/reconciliation/).

Pour une caisse, laissez `Can have pending transactions` décoché. Les espèces ne sont jamais en attente. Vous pouvez aussi le laisser décoché pour un compte bancaire que vous n'alimentez qu'en important des relevés : les transactions importées sont toujours compensées à leur propre date.

### Quand une transaction en attente est compensée

Dans l'onglet `Bank and Cash Accounts`, cliquez sur le montant affiché sous `Pending deposits` ou `Pending withdrawals` pour le compte. Manager dresse la liste des transactions qui sont encore en attente. Cliquez sur `Edit` pour celle qui est arrivée à la banque et saisissez la date figurant sur le relevé.

## Comptes de trésorerie

Créez un compte de trésorerie pour chaque endroit où vous détenez des espèces : « Caisse du magasin », « Petite caisse ». Enregistrez les ventes au comptant comme des reçus dans la caisse, et le dépôt de la recette à la banque comme un transfert entre comptes, de la caisse vers le compte bancaire.

Comptez les espèces régulièrement et comparez-les avec le solde dans Manager. S'ils diffèrent, enregistrez un paiement (manquant de caisse) ou un reçu (excédent de caisse) sur un compte tel que « Écarts de caisse ».

## Cartes de crédit

Une carte de crédit qui appartient à l'entreprise est un compte bancaire dont le solde est négatif. Les achats sont des paiements effectués à partir de la carte, donc le solde baisse. Les remboursements et le règlement du relevé de la carte le font remonter.

1. Ajoutez la carte comme un compte bancaire. Cochez `Credit limit` pour enregistrer le plafond de la carte.
2. Enregistrez chaque achat comme un paiement à partir de la carte.
3. Enregistrez le règlement du relevé de la carte comme un transfert entre comptes, de votre compte bancaire vers la carte.

Si vous deviez déjà de l'argent sur la carte lorsque vous avez commencé à utiliser Manager, saisissez son solde d'ouverture comme un montant négatif.

Vous pouvez présenter la carte au bilan de deux façons. Les deux sont correctes.

| Où la carte apparaît | Comment | Utile pour |
|---|---|---|
| Dans `Cash & cash equivalents`, qu'elle diminue | Ne faites rien. C'est le comportement par défaut | Voir d'un coup d'œil combien d'argent il vous reste une fois la carte réglée |
| Comme un passif | Créez sous les passifs un compte de contrôle personnalisé pour les comptes bancaires, appelé par exemple « Cartes de crédit », et choisissez-le dans `Control account` sur la carte. Voir [Comptes de contrôle](/accountants/control-accounts/) | Voir séparément ce que vous possédez et ce que vous devez. Préférable si vous ne soldez pas la carte chaque mois |

Dans l'onglet `Bank and Cash Accounts`, le solde de la carte est négatif dans les deux cas. Sous les passifs, dans l'onglet `Summary`, le même solde apparaît comme un montant dû positif.

## Importer les relevés au lieu de les saisir

Si votre banque vous permet de télécharger des relevés, vous pouvez les importer et catégoriser les lignes, au lieu de saisir chaque reçu et chaque paiement à la main. Voir [Importer des relevés bancaires](/banking/import-bank-statements/).
