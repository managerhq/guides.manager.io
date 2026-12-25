---
title: "Manager pour les comptables"
description: "Ce qui distingue Manager si vous connaissez déjà la comptabilité en partie double. Le grand livre, les comptes de contrôle, la fin d'exercice et ce qui risque de vous surprendre."
sourceHash: "4dc3ee6ed1d7"
---
Si vous avez utilisé d'autres logiciels de comptabilité, l'essentiel de Manager vous semblera familier. Quelques choix de conception sont toutefois assez différents pour qu'il vaille la peine de les connaître avant de commencer. Cette page les énumère et renvoie aux explications détaillées.

## Le grand livre est calculé, pas enregistré

Manager enregistre des documents : reçus, paiements, factures, fiches de salaire, entrées du journal. Il n'enregistre pas d'écritures de grand livre. Le grand livre est généré à partir des documents chaque fois qu'un chiffre est nécessaire.

Conséquences :

- **Pas d'étape de validation, pas de lots, pas d'état « non comptabilisé ».** Un document enregistré est dans le grand livre.
- **Une modification recalcule le passé.** Modifier une ancienne facture, le compte associé à un item d'inventaire, le compte de contrôle d'un client ou le taux d'un code de taxation modifie le grand livre pour toutes les transactions concernées, à leurs dates d'origine.
- **Une suppression ne laisse aucune écriture de contrepassation.** La piste d'audit est l'écran `History`, qui consigne chaque création, modification et suppression avec les valeurs avant et après, et non une chaîne de contrepassations.
- **L'intégrité des périodes relève de vous.** Utilisez la [date de verrouillage](/accountants/lock-date/) dès qu'une période a fait l'objet d'une déclaration ou d'un rapport.

## Il n'y a pas de clôture d'exercice

Les comptes de résultat ne sont jamais soldés dans les capitaux propres. Chaque écriture sur un compte de résultat est, au même instant, comptée dans `Retained earnings` au bilan. Un bilan établi à n'importe quelle date présente donc les bénéfices non distribués, résultat jusqu'à cette date compris, et il est toujours équilibré.

Un compte de résultat se contente d'additionner les comptes de revenus et de dépenses entre deux dates. Un nouvel exercice repart de zéro parce que vous choisissez de nouvelles dates. Voir [Fin d'exercice](/accountants/year-end/).

## Les livres auxiliaires sont des comptes de contrôle, automatiquement

Les clients, les fournisseurs, les comptes bancaires, les employés, les items d'inventaire, les immobilisations corporelles, les investissements, les comptes de capital et les comptes spéciaux sont des livres auxiliaires. Chacun est centralisé dans un compte de contrôle que Manager crée lorsque le premier enregistrement est ajouté : `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etc.

- Vous ne pouvez pas imputer un montant à un compte de contrôle sans indiquer le sous-compte. Une ligne sur `Accounts receivable` demande le client. Si le sous-compte manque, le montant va dans `Suspense`.
- Le livre auxiliaire concorde toujours avec son compte de contrôle, puisqu'il s'agit des mêmes données.
- Vous pouvez créer des comptes de contrôle supplémentaires et leur affecter individuellement des clients, des comptes bancaires ou des immobilisations, par exemple pour présenter une carte de crédit au passif. Voir [Comptes de contrôle](/accountants/control-accounts/).

## La liste des comptes est presque vide au départ

Il n'y a ni plan de comptes modèle ni champ « type » de compte. La nature d'un compte découle de l'endroit où vous le placez : du côté du bilan, sous `Assets`, `Liabilities` ou `Equity`, ou du côté du compte de résultat, dans un groupe de revenu ou de dépense. Vous construisez vous-même la présentation du compte de résultat à l'aide de groupes et de sous-totaux. Voir [Liste des comptes](/accountants/chart-of-accounts/).

Les codes de compte sont facultatifs.

## Un compte d'attente plutôt que des erreurs de validation

Manager préfère enregistrer un document incomplet et le signaler plutôt que de refuser de l'enregistrer. Une ligne sans compte, une entrée du journal déséquilibrée ou une importation bancaire non catégorisée porte le montant inexpliqué dans `Suspense`, qui n'apparaît dans l'onglet `Summary` que lorsqu'il présente un solde. Voir [Le compte d'attente](/accountants/suspense/).

## Des livres en comptabilité d'exercice, la comptabilité de caisse à la demande

Les livres sont toujours tenus en comptabilité d'exercice. La comptabilité de caisse est une option de présentation (`Accounting method`) des états financiers et des rapports de taxes, calculée à la volée en constatant chaque facture au prorata du montant payé. Un seul jeu de livres donne les deux vues. Voir [Le bénéfice n'est pas la trésorerie](/concepts/profit-vs-cash/).

## Les paiements sont affectés automatiquement, sauf indication contraire

Un reçu imputé à `Accounts receivable` pour un client, sans facture sélectionnée, est appliqué aux factures de ce client en commençant par l'échéance la plus ancienne. Il en va de même pour les fournisseurs. Sélectionnez une facture sur la ligne pour en décider autrement. Voir [Se faire payer](/sales/getting-paid/).

## Les devises étrangères sont réévaluées dans les rapports, jamais par une écriture

Les soldes en devise étrangère (comptes bancaires, clients, fournisseurs, employés, comptes spéciaux) sont convertis au dernier taux de change connu à la date du rapport ou avant, chaque fois qu'un rapport est généré. L'écart va dans `Foreign exchange gains (losses)`. Vous ne passez jamais d'écriture de réévaluation. Les montants réalisés et latents ne sont pas séparés dans le compte de résultat ; un rapport distinct donne la partie réalisée. Voir [Gains et pertes de change](/currencies/gains-and-losses/).

## Stocks : inventaire permanent, avec une étape de calcul des coûts que vous lancez

Les stocks sont tenus en inventaire permanent. Les achats débitent `Inventory on hand`. Les ventes comptabilisent le coût des ventes à la date de la facture à partir d'un coût unitaire daté. Ces coûts unitaires ne sont pas tenus à jour automatiquement : vous lancez `Inventory Cost Correction`, qui calcule un coût moyen pondéré mobile à partir de l'historique des transactions et les met à jour. Tant que vous ne l'avez pas fait, les ventes d'un item sans coût unitaire comptabilisent un coût nul. Voir [Coût de l'inventaire](/inventory/costing/).

Les quantités sont suivies selon deux dimensions, la propriété et la localisation physique, de sorte que les marchandises facturées mais non livrées restent visibles. Voir [Les quantités suivies par Manager](/inventory/quantities/).

## L'amortissement se saisit, il n'est pas planifié

Il n'y a pas de calcul automatique des amortissements. Un rapport de travail calcule les montants selon la méthode dégressive et peut créer l'entrée pour vous ; dans tous les autres cas, vous saisissez le montant vous-même. Voir [Immobilisations corporelles et amortissement](/assets/fixed-assets/).

## Les soldes d'ouverture n'ont pas de date

Les soldes d'ouverture se saisissent sous `Settings` → `Starting Balances`. Ils se placent avant toute transaction datée et chacun a pour contrepartie `Retained earnings`, si bien qu'il n'y a aucune écriture d'ouverture à équilibrer. Les créances et les dettes sont reprises sous forme de factures impayées individuelles. Voir [Soldes d'ouverture](/accountants/starting-balances/).

## Travailler avec des clients

- Un client qui utilise l'édition de bureau peut vous envoyer un fichier de sauvegarde. Vous l'importez, vous travaillez, puis vous lui renvoyez une sauvegarde. Une seule personne à la fois doit saisir des données.
- Avec l'édition serveur ou l'édition Cloud, le client vous ajoute comme utilisateur. Voir [Utilisateurs et permissions](/admin/users-and-permissions/).
- Les modifications en masse se font en copiant une liste dans un tableur, en la modifiant, puis en la recollant. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).

## Aide-mémoire

| Vous voulez | Allez à |
|---|---|
| Voir la balance générale | `Reports` → `Trial Balance` |
| Voir le grand livre d'un compte | Cliquez sur son solde dans `Summary`, ou `Reports` → `General Ledger Transactions` |
| Passer une écriture d'ajustement | `Journal Entries` |
| Voir ce qu'un document comptabilise | [Les écritures de chaque transaction](/reference/postings/) |
| Verrouiller une période | `Settings` → `Lock Date` |
| Voir qui a modifié quoi | `History`, en haut à droite dans l'entreprise |
