---
title: "Utilisateurs et permissions"
description: "Avec les éditions serveur et cloud, donnez à chaque personne son propre identifiant et décidez de ce qu'elle peut voir et faire."
sourceHash: "51271923cc98"
---
L'édition de bureau n'a qu'un seul utilisateur, qui peut tout faire, et aucune connexion n'est demandée. L'onglet `Users` s'y borne à vous indiquer que l'accès multi-utilisateur nécessite l'édition serveur ou cloud.

Avec les **éditions serveur et cloud**, chaque personne a son propre nom d'utilisateur et son propre mot de passe, et vous décidez de ce que chacune peut voir.

## Deux rôles

| Rôle | Peut |
|---|---|
| `Administrator` | Voir toutes les entreprises. Ajouter et supprimer des entreprises. Ajouter, modifier et supprimer des utilisateurs |
| `Restricted user` | Voir uniquement les entreprises que vous lui attribuez et, dans chacune, uniquement ce que vous autorisez |

Limitez le nombre d'administrateurs.

L'utilisateur dont le nom d'utilisateur est « administrator » est intégré. Il existe toujours et il est toujours administrateur. Les autres administrateurs, que vous ajoutez vous-même, ont les mêmes pouvoirs.

::: warning Les administrateurs voient toutes les entreprises
Si vous tenez la comptabilité de plusieurs clients sans lien entre eux sur un même serveur ou un même compte cloud, ne faites pas du personnel d'un client des administrateurs : ils verraient vos autres clients. Donnez à la personne responsable d'une entreprise le rôle `Restricted user`, attribuez-lui uniquement cette entreprise et accordez-lui le type d'accès `Full access`.
:::

## Ajouter un utilisateur

1. Cliquez sur `Users` dans la barre supérieure.
2. Cliquez sur `New User`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Name` | Le nom de la personne |
| `Email address` | Nécessaire pour réinitialiser le mot de passe par courriel |
| `Username` | Ce que la personne saisit pour se connecter. Il est enregistré en minuscules |
| `Password` | Son premier mot de passe. Elle peut le changer |
| `Role` | `Administrator` ou `Restricted user` |
| `Businesses` | Pour un utilisateur restreint : les entreprises qu'il peut ouvrir |
| `Enforce multi-factor authentication` | Exige, à la connexion, un code fourni par une application d'authentification |

3. Cliquez sur `Create`.

Un utilisateur restreint à qui une entreprise a été attribuée peut l'ouvrir, mais il n'y voit rien tant que vous n'avez pas défini ses permissions.

Un utilisateur n'est pas forcément une seule personne. Une équipe qui se partage des tâches peut partager un identifiant, mais l'écran `History` ne peut alors pas vous dire lequel de ses membres a fait une modification.

## Définir les permissions

Sur l'écran `Users`, cliquez sur une entreprise sous le nom de l'utilisateur. Ou bien, dans l'entreprise, allez dans `Settings` → `User Permissions`.

Choisissez une valeur pour `Access type` :

| Type d'accès | Donne |
|---|---|
| `Full access` | Tout dans cette entreprise, y compris `Backup`, `History`, `Rename` et `Customize` |
| `Custom access` | Uniquement ce que vous cochez |

Avec `Custom access`, vous cochez un par un des **onglets**, des **rapports** et des **paramètres**. Pour chaque onglet, vous choisissez un niveau :

| Niveau | L'utilisateur peut |
|---|---|
| `View` | Consulter |
| `View, Create` | Consulter et ajouter |
| `View, Create, Update` | Consulter, ajouter et modifier |
| `View, Create, Update, Delete` | Tout faire dans cet onglet |

Si vous donnez accès à l'onglet `Bank and Cash Accounts`, vous pouvez aussi limiter l'utilisateur à certains comptes.

### Qui peut définir les permissions

Les administrateurs, ainsi que tout utilisateur restreint qui dispose de l'accès `Full access` à l'entreprise. Un tel utilisateur gère entièrement l'entreprise, y compris les permissions de ses autres utilisateurs, sous `Settings` → `User Permissions` : il clique sur `New User Permissions` et saisit exactement le contenu du champ `Username` de la personne. Ce qu'il ne peut pas faire, c'est créer des utilisateurs ou leur attribuer des entreprises. Seul un administrateur le peut.

Les permissions sont enregistrées dans l'entreprise, en regard du nom d'utilisateur. Vous pouvez les préparer avant que l'entreprise ait été attribuée à l'utilisateur. Elles prennent effet lorsqu'un administrateur la lui attribue.

Un utilisateur dont l'accès est `Custom access` ne peut pas ouvrir `User Permissions`. Si un utilisateur qui dispose d'un accès illimité remplace son propre accès par `Custom access`, il ne peut pas revenir en arrière. Un administrateur doit s'en charger.

### Exemples

| Personne | Permissions |
|---|---|
| Un assistant commercial qui établit des factures | `Customers` : Afficher, Créer, Actualiser. `Sales Invoices` et `Sales Quotes` : Afficher, Créer, Actualiser. Rien d'autre |
| Un magasinier | `Inventory Items` : Afficher. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers` : Afficher, Créer |
| Un responsable de production | `Inventory Items` : Afficher. `Production Orders` : Afficher, Créer |
| Un chargé de recouvrement qui relance les impayés | `Customers` et `Sales Invoices` : Afficher. `Receipts` : Afficher, Créer. `Credit Notes` et `Late Payment Fees` : Afficher, Créer, Actualiser. Le rapport de la balance âgée des créances clients. Pas de `Summary` |
| Une personne qui s'occupe des dossiers du personnel | `Employees` uniquement |
| Un aide-comptable | La plupart des onglets avec Afficher, Créer, Actualiser, Supprimer. Les rapports. Pas de `Settings` → `Lock Date` |
| Votre comptable | `Full access` |
| Un propriétaire qui veut seulement consulter | `Summary` et les rapports : Afficher |

Le niveau `View, Create` sans `Update` convient aux enregistrements qui ne doivent plus être modifiés une fois saisis, comme les reçus : la personne peut en ajouter un, mais doit demander à quelqu'un d'autre de le corriger. Les onglets sensibles, comme `Capital Accounts` et `Payslips`, peuvent être réservés aux propriétaires.

Une personne qui n'a pas accès à un onglet ne voit pas cet onglet. Une personne qui n'a accès ni à l'écran `Summary` ni aux rapports ne peut pas voir votre bénéfice.

## Vérifier ce que voit un utilisateur

Sur l'écran `Users`, le bouton `Impersonate` vous connecte en tant que cet utilisateur : vous voyez ainsi exactement ce qu'il voit. Déconnectez-vous pour revenir à votre propre compte.

## Se connecter

Les utilisateurs se rendent à l'adresse de votre serveur ou de votre compte cloud, saisissent leur nom d'utilisateur, cliquent sur `Next`, puis saisissent leur mot de passe et cliquent sur `Login`.

### Authentification à plusieurs facteurs

Lorsque la case `Enforce multi-factor authentication` est cochée, un code QR est présenté à l'utilisateur à sa prochaine connexion. Il le scanne avec une application d'authentification sur son téléphone. Dès lors, la connexion exige aussi le code à six chiffres fourni par l'application.

Activez-la au moins pour les administrateurs.

### Mots de passe

- Les utilisateurs changent leur propre mot de passe en cliquant sur leur nom dans la barre supérieure.
- Un administrateur peut définir un nouveau mot de passe pour n'importe qui sur l'écran `Users`.
- Avec l'édition serveur, un lien `Forgot password?` apparaît sur l'écran de connexion si le serveur a été configuré pour envoyer des courriels. Voir [Édition serveur](/admin/server-edition/).

## Quand quelqu'un s'en va

Supprimez son utilisateur sur l'écran `Users`, ou changez son mot de passe. Ce qu'il a saisi demeure, et l'écran `History` continue d'y associer son nom.

## Qui a fait quoi

L'écran `History`, en haut à droite de chaque entreprise, consigne chaque création, chaque modification et chaque suppression, avec le nom de l'utilisateur et l'heure. Voir [Historique, mises à jour et maintenance](/admin/history-and-updates/).

## Votre logo sur l'écran de connexion

Sur l'écran `Users`, le bouton en forme d'image, à côté de `New User`, vous permet de téléverser un logo affiché sur la page de connexion. Le fichier doit être un PNG de moins de 1 Mo.

Il y a un seul logo de connexion pour toute l'installation. Tous les utilisateurs de toutes les entreprises le voient : un cabinet comptable qui héberge ses clients peut donc y afficher son propre logo. Il n'a rien à voir avec le logo imprimé sur les documents d'une entreprise, qui se définit sous `Settings` → `Business Details`.

## Des clients qui consultent leurs propres factures

Il s'agit d'une autre fonction : un portail client. Voir [Clients](/sales/customers/).
