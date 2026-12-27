---
title: "Clients"
description: "Ajoutez les personnes et les entreprises à qui vous vendez à crédit, voyez ce que chacune vous doit et envoyez des relevés de compte."
sourceHash: "810b109ce1fd"
---
Dans Manager, un client est une personne ou une entreprise à qui vous envoyez des factures et qui paie plus tard. Vous n'avez pas besoin de fiche client pour quelqu'un qui paie sur-le-champ : enregistrez un [reçu](/banking/receipts-and-payments/) et saisissez son nom.

Activez l'onglet `Customers` à l'aide de `Customize`.

## Ajouter un client

Ouvrez `Customers`, cliquez sur `New Customer`, remplissez le formulaire et cliquez sur `Create`.

| Champ | À quoi il sert |
|---|---|
| `Name` | Le nom du client, imprimé sur les documents |
| `Code` | Facultatif. Vous pouvez saisir le code à la place du nom lorsque vous choisissez le client |
| `Credit limit` | Le montant maximal que vous acceptez que le client vous doive. Manager indique le crédit encore disponible. Il ne vous empêche pas de facturer au-delà |
| `Currency` | Affiché si vous utilisez des devises étrangères. Tous les devis, commandes, factures et notes de crédit de ce client sont alors dans cette devise |
| `Billing address` | Reprise automatiquement sur les devis, commandes, factures et notes de crédit |
| `Delivery address` | Reprise sur les bons de livraison. Affiché si vous utilisez l'onglet `Delivery Notes` |
| `Email` | Utilisé lorsque vous envoyez un document au client par courriel |
| `Division` | Affiché si vous utilisez des divisions |
| `Control account` | Affiché si vous avez créé des comptes de contrôle personnalisés pour les clients |
| `Autofill` → `Sales Invoice` → `Due date` | Vos conditions de paiement pour ce client, par exemple `Net` 30 `Days`. Les nouvelles factures du client reprennent ces conditions au départ |
| `Autofill` → `Billable Time` → `Hourly rate` | Affiché si vous utilisez le temps facturable |
| `Inactive` | Masque le client dans les listes. L'historique est conservé |

::: tip À quoi servent les codes
Un `Code` permet de distinguer deux clients portant le même nom. Il permet aussi de créer chaque service ou chaque succursale d'un gros client comme un client à part entière, avec ses propres factures et son propre solde.
:::

Pour toute autre information que vous souhaitez conserver sur un client, comme une tournée de livraison ou une zone de vente, ajoutez un [champ personnalisé](/customize/custom-fields/).

Un nouveau client ne doit rien. Si un client vous devait déjà de l'argent lorsque vous avez commencé à utiliser Manager, saisissez ses factures impayées : voir [Soldes d'ouverture](/accountants/starting-balances/).

## Supprimer un client

Vous ne pouvez supprimer un client que tant que rien ne fait référence à lui : `Edit`, puis `Delete`. Dès qu'un client a des factures ou d'autres transactions, Manager refuse et énumère ce qui fait référence à lui. Cochez plutôt `Inactive`. Décochez la case si le client revient.

## Lire la liste

Utilisez `Edit columns` pour choisir les colonnes. Les plus utiles :

| Colonne | Signification |
|---|---|
| `Accounts receivable` | Ce que le client vous doit actuellement, dans sa devise. Cliquez pour voir les transactions qui composent ce montant |
| `Status` | `Paid` lorsque le solde est nul, `Unpaid` lorsque le client vous doit de l'argent, `Overpaid` lorsque c'est vous qui lui en devez |
| `Available credit` | `Credit limit` moins `Accounts receivable`. Vide si aucune limite n'est définie |
| `Uninvoiced` | Le temps facturable et les dépenses facturables du client que vous n'avez pas encore facturés. Cliquez pour les facturer |
| `Qty to deliver` | Les marchandises que vous avez facturées au client mais pas encore livrées |
| `Qty to invoice` | Les marchandises que vous avez livrées au client mais pas encore facturées |
| `Withholding tax receivable` | Les taxes que le client a retenues sur ses paiements et pour lesquelles vous attendez une attestation |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Le nombre de documents de chaque type pour ce client. Cliquez sur un nombre pour les voir |

Le total de la colonne `Accounts receivable` correspond à la ligne `Accounts receivable` de votre bilan.

## Un client avec un solde créditeur

`Overpaid` et un montant négatif dans `Accounts receivable` signifient que vous devez de l'argent au client. Cela arrive lorsque :

- il a versé un acompte avant que vous ne facturiez,
- il a payé deux fois ou a trop payé, ou
- vous avez émis une note de crédit après son paiement.

Ce crédit est utilisé automatiquement par sa prochaine facture. Pour lui rendre l'argent à la place, voir [Notes de crédit et remboursements](/sales/credit-notes/).

## Relevés de compte

Un relevé de compte est un récapitulatif que vous envoyez à un client pour lui rappeler ce qu'il doit. Il en existe deux sortes, toutes deux sous `Reports` :

| Rapport | Ce qu'il montre | Quand l'utiliser |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Chaque facture impayée, avec sa date d'échéance et son solde | Pour relancer un paiement |
| `Customer Statements (Transactions)` | Toutes les factures, notes de crédit et tous les paiements d'une période, avec un solde cumulé | Lorsqu'un client veut rapprocher ses comptes des vôtres |

Cliquez sur le rapport, puis sur `New Report`, choisissez le client et les dates, puis cliquez sur `Create`. Depuis le relevé, vous pouvez utiliser `Print`, produire un `PDF` ou l'envoyer avec `Email`.

Un relevé n'a aucun effet sur vos comptes. Sur un relevé des transactions, les factures sont des débits (le client doit davantage) et les paiements sont des crédits (le client doit moins).

::: note Les ventes au comptant ne figurent pas sur les relevés
Un relevé montre ce qui est passé par le solde `Accounts receivable` du client. Une vente enregistrée uniquement comme un reçu sur un compte de revenus n'a jamais touché ce solde ; elle n'y figure donc pas, même si vous avez choisi le client dans `Paid by`.
:::

## Qui vous doit de l'argent, et depuis combien de temps

`Reports` → `Aged Receivables` classe les factures impayées selon l'ancienneté de leur retard. Consultez ce rapport chaque semaine. Voir [Tous les rapports](/reports/all-reports/).

## Portail client

Dans les éditions serveur et cloud, vous pouvez permettre à un client de consulter ses propres documents en ligne.

### Créer un portail

Allez dans `Settings` → `Customer Portals`, cliquez sur `New Customer Portal`, choisissez le client et cochez ce qu'il peut voir : devis, commandes clients, factures de vente, notes de crédit, bons de livraison.

### Donner l'accès au client

Il n'y a ni nom d'utilisateur ni mot de passe. Le portail est une adresse web qui contient un long identifiant aléatoire, et quiconque possède cette adresse peut l'ouvrir.

1. Dans `Settings` → `Customer Portals`, cliquez sur `View` en regard du portail.
2. Le champ `Customer Portal` affiche un lien, `Go to Customer Portal`. Copiez l'adresse de ce lien.
3. Envoyez l'adresse au client.

### Ce que voit le client

- Une page `Summary` avec son nom, son adresse de facturation, son adresse de livraison et son adresse de courriel, tels que vous les avez enregistrés.
- Une liste pour chaque type de document que vous avez coché. La liste des factures indique, pour chaque facture, son total, son solde dû et si elle est payée.
- Chaque document peut être ouvert et imprimé.

Le portail est en lecture seule. Le client ne peut rien modifier et ne voit ni les reçus, ni les relevés, ni les rapports. Le portail lit vos données en direct : une facture nouvelle ou modifiée apparaît donc dès la consultation suivante.

### À savoir

- Le navigateur du client doit pouvoir atteindre votre Manager. Dans l'édition cloud, c'est toujours le cas. Dans l'édition serveur, votre serveur doit être accessible depuis Internet. Dans l'édition de bureau, le lien ne s'ouvre que sur votre propre ordinateur.
- Pour changer ce que voit le client, modifiez le portail et cochez ou décochez des types de documents.
- Pour fermer le portail, modifiez-le et cliquez sur `Delete`. L'adresse cesse aussitôt de fonctionner.

::: warning Traitez le lien comme une clé
Toute personne qui obtient l'adresse voit les mêmes documents, avec vos prix. L'adresse ne peut pas être devinée, mais elle peut être transférée. Ne cochez que les types de documents dont le client a besoin, et supprimez le portail si l'adresse tombe entre de mauvaises mains.
:::

## Un fournisseur qui est aussi client

Créez-le une fois dans chaque onglet. Depuis l'écran `View` d'un client, `Copy to` → `New Supplier` recopie ses coordonnées. Ses deux soldes sont tenus séparément. Pour compenser l'un par l'autre, voir [Payer les fournisseurs](/purchases/paying-suppliers/).
