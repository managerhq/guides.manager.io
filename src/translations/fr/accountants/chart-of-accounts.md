---
title: "Liste des comptes"
description: "Comment construire votre liste de comptes. Les groupes, les sous-totaux, les comptes que Manager ajoute de lui-même et la façon dont la présentation détermine vos rapports."
sourceHash: "ec0c81c82ef0"
---
La liste des comptes recense les comptes entre lesquels vos transactions sont réparties. Dans Manager, c'est aussi la présentation de votre onglet `Summary`, de votre bilan et de votre compte de résultat : l'ordre que vous définissez ici est celui dans lequel ils s'affichent.

Ouvrez-la sous `Settings` → `Chart of Accounts`.

## Deux côtés

L'écran comporte deux volets.

| Volet | Contenu | Boutons |
|---|---|---|
| `Balance Sheet` | Trois rubriques fixes : `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Vos groupes et comptes de revenus et de dépenses | `New Group`, `New Account`, `New Total` |

Chaque ligne a un bouton `Edit` et des flèches pour la déplacer vers le haut ou vers le bas.

Il n'y a pas de « type de compte » à choisir. Un compte est un actif parce que vous le placez sous `Assets`. C'est une dépense parce que vous le placez dans un groupe de dépense.

`Assets` et `Liabilities` ne peuvent pas être renommés. `Equity` peut l'être : cliquez sur `Edit` à côté pour l'appeler, par exemple, « Fonds des membres » pour un club ou « Fonds accumulés » pour une association caritative.

## Réfléchissez avant de construire

La liste des comptes détermine ce que vos rapports pourront vous apprendre. Consacrez-lui donc quelques minutes avant de saisir des transactions.

- **Partez des formulaires que vous devez déposer.** Si votre déclaration fiscale demande séparément les frais de véhicules et les frais de déplacement, faites-en des comptes distincts. Il est bien plus facile d'imputer à des comptes qui correspondent au formulaire que de ventiler un compte à l'approche de l'échéance.
- **Pensez à ce que vous voudrez comparer.** Créez un compte pour chaque chiffre que vous voulez suivre d'un mois à l'autre ou d'une année à l'autre. Ne recueillez pas de détails dont vous ne vous servirez jamais.
- **Créez des comptes durables.** Un compte qui contient des transactions ne peut pas être supprimé. « Événements » est un bon compte. « Dîner de bienfaisance 2026 » n'en est pas un : il figurera encore dans vos états des années plus tard. Utilisez un [projet](/accountants/divisions-and-projects/) pour les travaux ponctuels, et ne créez jamais un compte par client.
- **Notez par écrit ce qui va où.** Une ligne par compte, indiquant quelles transactions y ont leur place, aidera la personne qui tiendra les livres après vous.

::: tip Essayez dans une entreprise de test
Créez une deuxième entreprise, construisez-y la liste des comptes et saisissez quelques transactions typiques. Regardez `Summary` et les rapports. Il est plus facile de jeter une entreprise de test que de réorganiser de vrais livres.
:::

## Ajouter un compte de revenus ou de dépense

1. Du côté `Profit and Loss Statement`, cliquez sur `New Account`.
2. Remplissez le formulaire et cliquez sur `Create`.

| Champ | À quoi il sert |
|---|---|
| `Name` | Le nom du compte à l'écran et dans les rapports |
| `Code` | Facultatif. Si vous utilisez des codes, le compte apparaît sous la forme « Code - Nom » dans les listes |
| `Group` | Le groupe dans lequel il se trouve. Un compte sans groupe est affiché sous `Uncategorized` |
| `Cash Flow Statement` | Indique si les mouvements relèvent des activités d'exploitation, d'investissement ou de financement |
| `Autofill` → `Line description` | Texte inscrit sur une ligne lorsque ce compte est choisi |
| `Autofill` → `Tax Code` | Code de taxation inscrit sur une ligne lorsque ce compte est choisi. Affiché dès que vous avez un code de taxation |
| `Inactive` | Masque le compte dans les listes sans toucher à son historique |

::: tip Commencez avec peu de comptes
Créez un compte lorsque vous voudriez voir son total dans un rapport. « Frais de véhicules » est utile. Un compte distinct pour chaque véhicule l'est rarement : utilisez pour cela des [projets ou des divisions](/accountants/divisions-and-projects/) ou un champ personnalisé.
:::

## Groupes et totaux du côté du compte de résultat

Les groupes rassemblent des comptes sous une rubrique dotée d'un sous-total. Lorsque vous créez un groupe, vous indiquez s'il s'agit d'un `Income group`, d'un `Expense group` ou d'un sous-groupe d'un autre groupe (`Subgroup of`).

`New Total` ajoute une ligne de total cumulé entre des groupes. C'est ainsi que vous obtenez un compte de résultat à plusieurs niveaux :

| Ligne | Nature |
|---|---|
| Ventes | Groupe de revenu |
| Coût des ventes | Groupe de dépense |
| **Marge brute** | Total |
| Dépenses d'exploitation | Groupe de dépense |
| **Résultat d'exploitation** | Total |
| Autres revenus | Groupe de revenu |
| Charges financières | Groupe de dépense |
| **Profit net (pertes nettes)** | Le total final, toujours présent. Vous pouvez le renommer |

## Ajouter un compte de bilan

Cliquez sur `New Account` du côté `Balance Sheet`. Les champs sont les mêmes. Utilisez vos propres comptes de bilan pour ce que Manager ne gère pas par une fonction dédiée, par exemple un emprunt, des charges payées d'avance, des charges à payer ou un dépôt versé.

Utilisez `New Group` pour créer des rubriques telles que « Actifs courants » et « Actifs non courants ». Un groupe peut en contenir d'autres.

Avant de créer un compte de bilan, vérifiez que Manager ne propose pas déjà une fonction pour cela :

| Pour | Utilisez ceci plutôt qu'un simple compte |
|---|---|
| Comptes bancaires, caisse, cartes de crédit | L'onglet `Bank and Cash Accounts` |
| Sommes dues par les clients | `Customers` et `Sales Invoices` |
| Sommes que vous devez aux fournisseurs | `Suppliers` et `Purchase Invoices` |
| Matériel et véhicules | `Fixed Assets` |
| Stocks | `Inventory Items` |
| Apports et prélèvements des propriétaires | `Capital Accounts` |
| Nombreux prêts ou dépôts de même nature | `Special Accounts` |
| Salaires dus au personnel | `Employees` et `Payslips` |

Chacune de ces fonctions tient un solde par compte bancaire, par client, par immobilisation ou par personne, ce qu'un simple compte ne peut pas faire.

::: warning Ne créez pas vos propres « Comptes à recevoir »
Si vous créez un simple compte portant ce nom, Manager ne peut pas rattacher les factures de vente aux clients, classer les sommes dues par ancienneté, ni appliquer un acompte ou un trop-perçu à une facture. Il en va de même pour des « Comptes à payer » faits maison. Ajoutez un client ou un fournisseur et le vrai compte apparaît.
:::

## Les comptes que Manager ajoute pour vous

Lorsque vous commencez à utiliser une fonction, les comptes dont elle a besoin apparaissent dans la liste des comptes. Vous pouvez les renommer, leur attribuer un code et les déplacer dans un autre groupe. Vous ne pouvez pas les supprimer tant que la fonction est utilisée. Un compte intégré renommé affiche toujours sur cet écran son nom d'origine, barré, à côté du nouveau : vous pouvez ainsi toujours savoir de quoi il s'agit. Exemples :

| Compte | Apparaît quand |
|---|---|
| `Retained earnings` | Toujours |
| `Cash & cash equivalents` | Vous ajoutez un compte bancaire ou de trésorerie |
| `Accounts receivable` | Vous ajoutez un client |
| `Accounts payable` | Vous ajoutez un fournisseur |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Vous ajoutez un item d'inventaire |
| `Tax payable` | Vous ajoutez un code de taxation assorti d'un taux |
| `Employee clearing account` | Vous ajoutez un employé |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Vous ajoutez une immobilisation corporelle |
| `Capital Accounts` | Vous ajoutez un compte de capital |
| `Foreign exchange gains (losses)` | Vous ajoutez une devise étrangère |

La liste complète se trouve dans [Comptes intégrés](/reference/built-in-accounts/).

::: tip Organisez les comptes intégrés à l'avance
Un compte intégré n'apparaît qu'une fois que sa fonction contient un enregistrement. Pour le placer, le renommer et lui donner un code avant de commencer, ajoutez dès maintenant un enregistrement : un compte bancaire, un client, une immobilisation corporelle. Le compte apparaît et vous pouvez l'organiser.
:::

## Mettre de l'ordre

Utilisez les flèches de chaque ligne pour déplacer les comptes et les groupes. L'ordre défini ici est celui de `Summary` et des états financiers. L'usage courant est de classer les actifs du plus liquide au moins liquide (banque, créances, stocks, immobilisations) et les passifs de l'échéance la plus proche à la plus lointaine.

## Modifier la liste des comptes par la suite

- **Renommer ou déplacer** un compte est sans risque à tout moment. Les rapports des périodes antérieures utilisent le nouveau nom et le nouvel emplacement, car le grand livre est recalculé à chaque fois.
- **Fusionner** deux comptes : il n'y a pas de bouton de fusion. Utilisez `Batch Recode` dans les onglets qui contiennent des transactions, ou une recherche avec recodage, pour faire passer les transactions d'un compte à l'autre, puis supprimez le compte vide. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).
- **Supprimer** un compte n'est possible que si rien ne l'utilise. Sinon, marquez-le `Inactive`.

## Listes de comptes prêtes à l'emploi

Si vous préférez ne pas partir de rien, regardez sous `Extensions` dans la barre supérieure. Vous y trouverez un outil de création de liste de comptes, et certains modules par pays en comprennent une. Voir [Extensions](/customize/extensions/).
