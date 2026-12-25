---
title: "Comptes de contrôle"
description: "Les lignes du bilan qui totalisent vos clients, vos fournisseurs, vos comptes bancaires et les autres livres auxiliaires, et comment les scinder."
sourceHash: "9ddcd3f29660"
---
Un compte de contrôle est une ligne unique du bilan qui représente de nombreux soldes individuels.

::: owner
`Accounts receivable`, dans votre bilan, indique que les clients vous doivent 12,400 au total. Il ne dit pas qui. L'onglet `Customers`, lui, le dit : chaque client a son propre solde, et la somme de ces soldes fait 12,400. La ligne du bilan est le compte de contrôle. La liste des clients qui se trouve derrière s'appelle un livre auxiliaire.
:::

## Les comptes de contrôle créés par Manager

| Livre auxiliaire (onglet) | Compte de contrôle par défaut | Où il se trouve |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Actifs |
| `Customers` | `Accounts receivable` | Actifs |
| `Suppliers` | `Accounts payable` | Passifs |
| `Inventory Items` | `Inventory on hand` | Actifs |
| `Fixed Assets` | `Fixed assets, at cost` et `Fixed assets, accumulated depreciation` | Actifs |
| `Intangible Assets` | `Intangible assets, at cost` et `Intangible assets, accumulated amortization` | Actifs |
| `Investments` | `Investments` | Actifs |
| `Employees` | `Employee clearing account` | Passifs |
| `Capital Accounts` | `Capital Accounts` | Capitaux propres |
| `Special Accounts` | `Special Accounts` | Actifs |

Chacun apparaît lorsque vous ajoutez le premier enregistrement dans son onglet.

## Utiliser un compte de contrôle dans une transaction

Lorsque vous choisissez un compte de contrôle sur une ligne, Manager vous demande de quel sous-compte il s'agit :

- `Accounts receivable` demande de renseigner `Customer` et, facultativement, `Invoice`.
- `Accounts payable` demande de renseigner `Supplier` et, facultativement, `Invoice`.
- `Fixed assets, at cost` demande de renseigner `Fixed asset`.
- `Capital Accounts` demande de préciser le compte de capital.
- `Employee clearing account` demande de renseigner `Employee`.

Si vous laissez le sous-compte vide, Manager ne peut pas savoir quel solde modifier et porte le montant dans `Suspense`.

## Pourquoi en vouloir plusieurs

Par défaut, vous avez une ligne par livre auxiliaire. Parfois, cela ne suffit pas :

| Situation | Comptes de contrôle personnalisés à créer |
|---|---|
| Une carte de crédit est une dette, pas un actif | Un compte de contrôle de passif « Cartes de crédit » pour les comptes bancaires |
| Vous voulez que chaque banque figure sur sa propre ligne | Un compte de contrôle par banque |
| Prêts consentis à des parties liées et emprunts auprès d'elles, tenus comme des comptes spéciaux | « Prêts à recevoir » à l'actif et « Emprunts à payer » au passif |
| Véhicules et machines présentés séparément | « Véhicules, coût d'acquisition », « Machines, coût d'acquisition » et les comptes d'amortissement cumulé correspondants |
| Matières premières et produits finis présentés séparément | Deux comptes de contrôle pour les stocks |
| Créances commerciales et créances non commerciales | Deux comptes de contrôle pour les clients |
| Salaires à payer et prêts au personnel | Deux comptes de contrôle pour les employés |

## Créer un compte de contrôle personnalisé

1. Allez dans `Settings` → `Control Accounts`.
2. Choisissez le type de livre auxiliaire auquel il est destiné.
3. Cliquez sur `New Control Account`.
4. Saisissez un `Name`, facultativement un `Code`, et choisissez le `Group` du bilan auquel il appartient. Cliquez sur `Create`.

## Lui affecter des enregistrements

Dès qu'il existe au moins un compte de contrôle personnalisé pour un livre auxiliaire, le formulaire de chaque enregistrement de ce livre auxiliaire comporte un champ `Control account`.

1. Ouvrez l'enregistrement avec `Edit` : le compte bancaire, le client, l'immobilisation corporelle, etc.
2. Choisissez le compte de contrôle dans `Control account`.
3. Cliquez sur `Update`.

Si vous laissez le champ vide, l'enregistrement reste sur le compte de contrôle par défaut. Les immobilisations corporelles ont deux champs, l'un pour le coût et l'autre pour l'amortissement cumulé.

Toutes les transactions de l'enregistrement, passées et futures, passent immédiatement sur le nouveau compte de contrôle. Si plus aucun enregistrement n'utilise le compte de contrôle par défaut, celui-ci disparaît de la liste des comptes. Il reste néanmoins le compte par défaut : un nouvel enregistrement dont le champ `Control account` est vide le fait réapparaître.

::: example Immobilisations corporelles par catégorie
Une entreprise veut que les terrains et bâtiments, les véhicules et le mobilier figurent sur des lignes distinctes, chacune avec son propre amortissement cumulé.

1. Sous `Settings` → `Control Accounts`, créez trois comptes de contrôle pour le coût d'acquisition des immobilisations corporelles : « Terrains et bâtiments », « Véhicules » et « Mobilier ».
2. Créez-en trois autres pour l'amortissement cumulé : « Terrains et bâtiments, amortissement cumulé », et de même pour les deux autres.
3. Placez les six dans le même groupe du bilan, afin que chaque ligne de coût se trouve à côté de sa ligne d'amortissement.
4. Modifiez chaque immobilisation dans l'onglet `Fixed Assets` et choisissez ses deux comptes de contrôle.
:::

::: example Une carte de crédit
1. `Settings` → `Control Accounts`, type comptes bancaires, `New Control Account`, nom « Cartes de crédit », groupe `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nom « Visa de l'entreprise », `Control account` « Cartes de crédit ».
3. Enregistrez les achats par carte comme des paiements effectués depuis « Visa de l'entreprise ». Enregistrez le remboursement de la carte comme un transfert entre comptes, de votre compte bancaire vers « Visa de l'entreprise ».

Le solde de la carte apparaît désormais au passif.
:::

## Quand vous n'en avez plus besoin

Ouvrez le compte de contrôle avec `Edit` et cochez `Inactive`. Il est masqué dans les listes de sélection et conserve son historique. Seuls les comptes de contrôle que vous avez créés peuvent être rendus inactifs, pas les comptes intégrés.
