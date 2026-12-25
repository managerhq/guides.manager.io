---
title: "Rapports personnalisés et requêtes avancées"
navTitle: "Rapports personnalisés"
description: "Construisez votre propre rapport à partir du grand livre, ou votre propre vue de n'importe quelle liste, en choisissant les colonnes, les filtres, le tri et le regroupement."
sourceHash: "1ab2f21e90d6"
---
Quand aucun rapport intégré ne répond à votre question, Manager propose deux outils qui vous permettent de concevoir le vôtre. Ils reposent sur les quatre mêmes éléments :

| Élément | Détermine |
|---|---|
| `Select` | Les colonnes à afficher |
| `Where` | Les lignes à retenir |
| `Order by` | Le tri |
| `Group by` | Le critère de totalisation |

`Select` est toujours présent. Les trois autres sont des cases à cocher : cochez-en une pour ajouter ses lignes.

| | Rapports personnalisés | Requêtes avancées |
|---|---|---|
| Portent sur | Les transactions du grand livre : toutes les écritures de l'entreprise | Les lignes d'un onglet, par exemple les factures de vente ou les clients |
| Se trouvent dans | `Reports` → `Custom Reports` | La liste déroulante à côté de `Search` dans n'importe quelle liste |
| Utiles pour | « Dépenses par fournisseur », « ventes par projet et par mois » | « Factures impayées de plus de 1,000 », « clients d'une même ville » |

## Requêtes avancées

Une requête avancée est une vue enregistrée d'une liste.

### En créer une

1. Ouvrez l'onglet, par exemple `Sales Invoices`.
2. Ouvrez la liste déroulante à côté de la zone `Search` et cliquez sur `New Advanced Query`.
3. Donnez-lui un nom dans `Name`.
4. Dans `Select`, choisissez les colonnes.
5. Ajoutez si vous le souhaitez des conditions, un tri et un regroupement.
6. Cliquez sur `Create`.

La requête est enregistrée pour cet onglet. Choisissez-la dans la même liste déroulante chaque fois que vous en avez besoin.

### Conditions

Chaque condition compare une colonne à une valeur : est égal à, contient, est supérieur à, est vide, etc. Toutes les conditions doivent être vraies pour qu'une ligne soit affichée.

### Regroupement

Regroupez selon une colonne pour obtenir une ligne par valeur. Les colonnes numériques sont totalisées.

### Exemples

| Onglet | Requête | Configuration |
|---|---|---|
| `Sales Invoices` | Factures en retard par client | Condition : `Status` est `Overdue`. Regroupement selon `Customer`. Colonnes : `Customer`, `Balance due` |
| `Sales Invoices` | Factures du mois | Condition : `Issue date` est dans le mois. Tri selon `Issue date` |
| `Payments` | Paiements à un même bénéficiaire | Condition : `Payee` contient le nom |
| `Inventory Items` | Items à recommander | Condition : `Qty to order` est supérieur à 0. Colonnes : `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Clients qui dépassent leur limite | Condition : `Available credit` est inférieur à 0 |

Les champs personnalisés peuvent servir de colonnes, de conditions et de critères de regroupement. C'est la principale raison d'en ajouter : voir [Champs personnalisés](/customize/custom-fields/).

Utilisez `Copy to clipboard` pour reprendre le résultat dans un tableur.

## Rapports personnalisés

Un rapport personnalisé interroge le grand livre : tous les débits et crédits que Manager déduit de vos documents.

### En créer un

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Saisissez un nom dans `Name` et la période dans `From` et `To`.
3. Choisissez l'option voulue dans `Accounting method`.
4. Construisez la requête avec `Select`, et si vous le souhaitez des conditions, un tri et un regroupement.
5. Cliquez sur `Create`.

Chaque ligne de `Select` devient une colonne. Si le nom du champ est long, tapez un intitulé plus court dans `Alias`. Quand `Group by` est coché, vous pouvez aussi cocher `Groups to collapse`, qui affiche chaque groupe sur une seule ligne de total.

### Ce que vous pouvez demander

Chaque écriture du grand livre connaît sa date, son compte, son montant, le document dont elle provient et, le cas échéant, le client, le fournisseur, l'item d'inventaire, le projet, la division et le code de taxation. Vous pouvez donc poser des questions comme :

| Question | Regrouper par | Condition |
|---|---|---|
| Dépenses par fournisseur | Fournisseur | Le compte fait partie de vos groupes de dépenses |
| Ventes par projet | Projet | Le compte est votre compte de ventes |
| Dépenses par division et par compte | Division, compte | – |

Commencez par une petite sélection et une période courte, regardez le résultat, puis affinez.

Deux points surprennent souvent :

- **Les lignes sont des écritures, pas des documents.** Une seule facture de vente portant sur un item d'inventaire mouvemente les comptes à recevoir, les ventes, la taxe, l'inventaire et le coût des ventes ; sans condition, elle apparaît donc plusieurs fois. Ajoutez une condition `Where` sur le compte pour ne garder que les écritures voulues.
- **Les conditions sont reliées par « et ».** Une écriture doit les satisfaire toutes. Il n'y a pas de « ou » : pour obtenir « ceci ou cela », excluez plutôt tout le reste.

Pour créer une variante d'un rapport, ouvrez-le avec `View`, cliquez sur `Clone` et modifiez la copie.

## Lequel utiliser

| Vous voulez | Utilisez |
|---|---|
| D'autres colonnes dans une liste | `Edit columns` : voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/) |
| Une liste de documents filtrée ou totalisée | Une requête avancée |
| Les totaux des mouvements de comptes selon un critère | Un rapport personnalisé |
| Les états habituels | Les [rapports intégrés](/reports/all-reports/) |
