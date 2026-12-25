---
title: "Configurer les devises"
description: "Définissez la devise de base, ajoutez des devises étrangères et saisissez les taux de change."
sourceHash: "679d68fe80f9"
---
Les réglages des devises se trouvent dans `Settings` → `Currencies`. Ils comportent trois parties : `Base Currency`, `Foreign Currencies` et `Exchange Rates`.

## Devise de base

C'est la devise dans laquelle vos livres et vos rapports sont tenus. En général, celle du pays où vous exercez votre activité et payez vos impôts.

Ouvrez `Base Currency` et remplissez :

| Champ | Exemple |
|---|---|
| `Code` | USD |
| `Name` | Dollar américain |
| Symbole avant le montant | $ |
| Symbole après le montant | (vide) |
| Nombre de décimales | 2 |

::: warning Définissez-la une fois pour toutes
Choisissez la devise de base avant de saisir des transactions et ne la changez plus ensuite. Modifier plus tard le code ou le nombre de décimales ne convertit aucun montant.
:::

## Devises étrangères

Ouvrez `Foreign Currencies` et cliquez sur `New Foreign Currency` pour chaque devise dans laquelle vous traitez. Les champs sont les mêmes que pour la devise de base.

Marquez une devise comme `Inactive` lorsque vous cessez de l'utiliser.

L'ajout de la première devise étrangère crée le compte `Foreign exchange gains (losses)` et fait apparaître des champs de devise sur les comptes bancaires, les clients, les fournisseurs, les employés et les comptes spéciaux.

## Taux de change

Ouvrez `Exchange Rates` et cliquez sur `New Exchange Rate`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | La date à partir de laquelle le taux s'applique |
| `Currency` | La devise étrangère |
| `Exchange rate` | Combien d'unités de la devise de base vaut une unité de la devise étrangère |

Le formulaire se lit, par exemple, `1 EUR = [ ] USD`. Si vous disposez du taux dans l'autre sens, utilisez le bouton situé à côté du champ pour l'inverser, de sorte qu'il se lise `1 USD = [ ] EUR`.

### Comment les taux sont utilisés

- Un taux s'applique **de sa date jusqu'au taux suivant** que vous saisissez pour cette devise. Vous n'avez pas besoin d'un taux pour chaque jour.
- Lorsqu'un document a besoin d'un taux, Manager prend le plus récent à la date du document ou avant.
- Lorsqu'un rapport évalue un solde en devise étrangère, il prend le plus récent à la date du rapport ou avant.

### À quelle fréquence saisir les taux

| Votre situation | Saisissez les taux |
|---|---|
| Quelques transactions en devises étrangères par an | À la date de chaque transaction, et à la fin de l'exercice |
| Des échanges réguliers avec l'étranger | Au moins une fois par mois, à la fin du mois |
| Des soldes bancaires en devises étrangères qui pèsent sur vos résultats | Chaque fois que vous produisez des rapports |

Saisissez toujours un taux pour votre **date de fin d'exercice**, afin que le bilan évalue les soldes en devises étrangères au taux de clôture.

::: warning Un taux manquant vaut 1
Si Manager ne trouve aucun taux pour une devise, il utilise 1 : un euro est compté comme un dollar. Rien ne vous avertit. Si un solde en devise étrangère paraît complètement faux, vérifiez que la devise a des taux de change.
:::

### Récupérer les taux

Allez dans `Settings` → `Web Services` et activez le service de taux de change. Un bouton d'actualisation apparaît alors à côté des champs de taux de change. Il récupère le taux pour la date concernée.

### Vérifier les taux sur les documents

Chaque document conserve le taux avec lequel il a été enregistré. La liste `Exchange Rates` comporte une colonne `Transactions` qui indique combien de transactions tombent dans la période de chaque taux. Cliquez dessus pour comparer le taux propre à chaque transaction avec celui de la table, et pour les mettre à jour en bloc si vous avez saisi les taux tardivement.

## Indiquer qui et quoi est en devise étrangère

Sur chacun de ces éléments, choisissez la devise dans le champ `Currency` :

- [Comptes bancaires et de trésorerie](/banking/bank-accounts/)
- [Clients](/sales/customers/)
- [Fournisseurs](/purchases/suppliers/)
- [Employés](/payroll/employees/)
- [Comptes spéciaux](/assets/special-accounts/)

Laissez-le vide pour la devise de base.

::: warning Choisissez la devise avant la première transaction
Définissez la devise d'un client, d'un fournisseur ou d'un compte bancaire au moment où vous le créez. La modifier plus tard réinterprète chaque montant existant de cette fiche comme étant dans la nouvelle devise.
:::

Un client facturé dans deux devises a besoin de deux fiches client, une par devise.

## Soldes d'ouverture

Si vous démarrez avec des soldes en devises étrangères, saisissez le taux de chaque devise dans `Settings` → `Starting Balances` → `Exchange Rates`. Il convertit les soldes d'ouverture en devises étrangères et c'est le taux utilisé jusqu'à ce que vous en saisissiez un qui soit daté. Voir [Soldes d'ouverture](/accountants/starting-balances/).
