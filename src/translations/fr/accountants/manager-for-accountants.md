---
title: "Manager pour les comptables"
description: "Ce qui distingue Manager si vous connaissez déjà la comptabilité en partie double, et pourquoi il est conçu ainsi. Le grand livre, les comptes de contrôle, la fin d'exercice et plus encore."
sourceHash: "aa8c8382c328"
---
Si vous avez utilisé d'autres logiciels de comptabilité, l'essentiel de Manager vous semblera familier. Quelques éléments fonctionnent différemment, chacun pour une raison. Cette page explique lesquels et ce que vous y gagnez, dit clairement où la conception vous laisse du travail, et renvoie aux explications détaillées.

## Le grand livre est calculé, pas enregistré

Manager enregistre des documents : reçus, paiements, factures, fiches de salaire, entrées du journal. Il n'enregistre pas d'écritures de grand livre. Le grand livre est généré à partir des documents chaque fois qu'un chiffre est nécessaire, de sorte que le grand livre et les documents ne peuvent jamais diverger.

Ce que vous y gagnez :

- **Un document enregistré est dans le grand livre.** Il n'y a ni étape de validation, ni lots, ni état « non comptabilisé » à surveiller.
- **Vous corrigez une erreur là où elle a été commise.** Corrigez une ancienne facture, le compte associé à un item d'inventaire, le compte de contrôle d'un client ou le taux d'un code de taxation, et chaque transaction concernée est juste à sa date d'origine. Il n'y a ni contrepassations ni ressaisies à expliquer plus tard.
- **La piste d'audit est complète sans écritures de contrepassation.** L'écran `History` consigne chaque création, modification et suppression avec les valeurs avant et après.
- **Vous décidez quand une période est définitive.** Fixez la [date de verrouillage](/accountants/lock-date/) dès qu'une période a fait l'objet d'une déclaration ou d'un rapport, et plus rien ne peut changer à cette date ou avant.

## La fin d'exercice ne demande aucune écriture de clôture

Les comptes de résultat ne sont jamais soldés dans les capitaux propres, parce que ce n'est pas nécessaire. Chaque écriture sur un compte de résultat est, au même instant, comptée dans `Retained earnings` au bilan. Un bilan établi à n'importe quelle date présente donc les bénéfices non distribués, résultat jusqu'à cette date compris, et il est toujours équilibré.

Un compte de résultat additionne les comptes de revenus et de dépenses entre deux dates quelconques, si bien qu'un nouvel exercice repart de zéro parce que vous choisissez de nouvelles dates. Il n'y a aucune procédure de clôture à lancer et rien à rouvrir si un chiffre d'un exercice antérieur doit être corrigé. Toute période se présente de la même manière : un exercice, une année civile ou les douze derniers mois. Voir [Fin d'exercice](/accountants/year-end/).

## Les livres auxiliaires sont des comptes de contrôle, automatiquement

Les clients, les fournisseurs, les comptes bancaires, les employés, les items d'inventaire, les immobilisations corporelles, les investissements, les comptes de capital et les comptes spéciaux sont des livres auxiliaires. Chacun est centralisé dans un compte de contrôle que Manager crée lorsque le premier enregistrement est ajouté : `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etc.

- Vous ne pouvez pas imputer un montant à un compte de contrôle sans indiquer le sous-compte. Une ligne sur `Accounts receivable` demande le client. Si le sous-compte manque, le montant va dans `Suspense`.
- Le livre auxiliaire concorde toujours avec son compte de contrôle, puisqu'il s'agit des mêmes données.
- Vous pouvez créer des comptes de contrôle supplémentaires et leur affecter individuellement des clients, des comptes bancaires ou des immobilisations, par exemple pour présenter une carte de crédit au passif. Voir [Comptes de contrôle](/accountants/control-accounts/).

## La liste des comptes, c'est vous qui la concevez

La liste des comptes n'a presque aucune structure imposée. Vous construisez vous-même la présentation du compte de résultat à l'aide de groupes, de groupes imbriqués et de sous-totaux, si bien qu'un compte de résultat à plusieurs niveaux, avec la marge brute, le résultat d'exploitation et tout autre sous-total que vous présentez, n'est qu'une question d'agencement. Il n'y a pas de champ « type » de compte : la nature d'un compte découle de l'endroit où vous le placez, du côté du bilan, sous `Assets`, `Liabilities` ou `Equity`, ou du côté du compte de résultat, dans un groupe de revenu ou de dépense. Le type d'un compte et sa place dans les états ne peuvent donc pas se contredire.

Pour la même raison, il n'y a pas de plan de comptes modèle. Une nouvelle entreprise démarre avec quelques comptes seulement, et les comptes de contrôle apparaissent à mesure que les fonctions sont utilisées, de sorte que la liste contient ce dont l'entreprise a besoin plutôt qu'une liste par défaut à élaguer. En contrepartie, la mise en place initiale est un travail que vous faites à la main. Voir [Liste des comptes](/accountants/chart-of-accounts/).

Les codes de compte sont facultatifs.

## Les saisies incomplètes sont enregistrées et signalées, pas refusées

Manager enregistre un document incomplet et le signale au lieu de refuser de l'enregistrer. Une ligne sans compte, une entrée du journal déséquilibrée ou une importation bancaire non catégorisée porte le montant inexpliqué dans `Suspense`. Aucun travail n'est perdu parce qu'un détail manque, les livres restent équilibrés et tout ce qui demande votre attention se trouve au même endroit. `Suspense` n'apparaît dans l'onglet `Summary` que lorsqu'il présente un solde, si bien que des livres en ordre ne l'affichent pas. Voir [Le compte d'attente](/accountants/suspense/).

## Des livres en comptabilité d'exercice, la comptabilité de caisse à la demande

Les livres sont toujours tenus en comptabilité d'exercice. La comptabilité de caisse est une option de présentation (`Accounting method`) des états financiers et des rapports de taxes, calculée à la volée en constatant chaque facture au prorata du montant payé. Un seul jeu de livres donne les deux vues. Voir [Le bénéfice n'est pas la trésorerie](/concepts/profit-vs-cash/).

## Les paiements sont affectés automatiquement, sauf indication contraire

Un reçu imputé à `Accounts receivable` pour un client, sans facture sélectionnée, est appliqué aux factures de ce client en commençant par l'échéance la plus ancienne. Il en va de même pour les fournisseurs. Sélectionnez une facture sur la ligne pour en décider autrement. Voir [Se faire payer](/sales/getting-paid/).

## Les devises étrangères sont réévaluées dans les rapports, jamais par une écriture

Les soldes en devise étrangère (comptes bancaires, clients, fournisseurs, employés, comptes spéciaux) sont convertis au dernier taux de change connu à la date du rapport ou avant, chaque fois qu'un rapport est généré. L'écart va dans `Foreign exchange gains (losses)`. Un bilan établi à n'importe quelle date est donc déjà réévalué : il n'y a aucune écriture de réévaluation de fin de mois à passer, ni aucune à contrepasser le mois suivant.

Le compte de résultat présente un seul chiffre pour les écarts de change, réalisés et latents confondus. Le total se calcule rapidement. La ventilation, non, car elle oblige à parcourir une à une toutes les transactions en devise étrangère de la période ; elle n'est donc calculée que lorsque vous la demandez, dans un rapport distinct. Les états financiers restent ainsi rapides, et la ventilation demeure une analyse du total, pas une écriture dans vos livres. Voir [Gains et pertes de change](/currencies/gains-and-losses/).

## Stocks : inventaire permanent, et les coûts ne changent que lorsque vous le décidez

Les stocks sont tenus en inventaire permanent. Les achats débitent `Inventory on hand`. Les ventes comptabilisent le coût des ventes à la date de la facture à partir d'un coût unitaire daté. Les coûts unitaires sont mis à jour lorsque vous lancez `Inventory Cost Correction`, qui calcule un coût moyen pondéré mobile à partir de l'historique des transactions et vous montre ce qu'il propose de modifier avant que quoi que ce soit ne soit enregistré.

Cette étape est voulue. Si les coûts étaient recalculés automatiquement, un achat antidaté modifierait sans bruit le coût des ventes des mois suivants, éventuellement dans des périodes pour lesquelles vous avez déjà établi vos rapports. Beaucoup de systèmes évitent cela en ne recalculant jamais les coûts après une saisie antidatée, ce qui ne vous laisse aucun moyen de rectifier une véritable erreur. Manager vous permet de corriger rétroactivement, mais seulement quand vous le décidez et après avoir vu les modifications. Comme les coûts unitaires sont des chiffres enregistrés, vos livres ne bougent pas non plus du seul fait qu'une nouvelle version de Manager calcule le coût différemment.

Ce que cela vous demande : lancez-la régulièrement, et avant d'établir vos rapports. Tant que vous ne l'avez pas fait, les ventes d'un item sans coût unitaire comptabilisent un coût nul. Voir [Coût de l'inventaire](/inventory/costing/).

Les quantités sont suivies selon deux dimensions, la propriété et la localisation physique, de sorte que les marchandises facturées mais non livrées restent visibles, tout comme les marchandises livrées mais non facturées.

La propriété suit la facture, et non le mouvement des marchandises. Une facture de vente comptabilise la vente et le coût des ventes. Un bon de livraison ne comptabilise rien. Les marchandises que vous avez livrées mais pas facturées restent donc dans `Inventory on hand`, et aucun produit n'est encore enregistré pour elles. Côté achats, les marchandises que vous avez reçues mais qui ne vous ont pas été facturées ne figurent pas dans `Inventory on hand`, et aucune dette fournisseur n'est enregistrée.

C'est une simplification délibérée. Un seul document décide de toutes les écritures : un bon de livraison ou une réception de marchandises peut donc être saisi, modifié ou omis sans faire bouger le solde d'un compte, et une entreprise qui ne les utilise jamais a tout de même une comptabilité correcte.

Ce que cela vous demande : si une vente doit être constatée au moment où les marchandises partent, datez la facture de ce jour-là. `Qty to invoice` et `Qty awaiting invoice` montrent ce qui a bougé sans facture, ce qui vous permet de le vérifier avant d'établir vos rapports. Voir [Les quantités suivies par Manager](/inventory/quantities/).

## L'amortissement se saisit, il n'est pas planifié

Manager ne tient pas de plan d'amortissement pour chaque immobilisation et ne comptabilise pas l'amortissement de lui-même. Vous saisissez l'amortissement de chaque période, si bien que rien n'arrive dans les livres sans que vous l'ayez vu. Un rapport de travail calcule les montants selon la méthode dégressive et peut créer l'entrée pour vous ; pour toute autre méthode, vous calculez le montant et vous le saisissez. Avec de nombreuses immobilisations, c'est plus de travail qu'un traitement planifié. Voir [Immobilisations corporelles et amortissement](/assets/fixed-assets/).

## Les soldes d'ouverture n'ont pas de date

Les soldes d'ouverture se saisissent sous `Settings` → `Starting Balances`. Ils se placent avant toute transaction datée et chacun a pour contrepartie `Retained earnings`, si bien qu'il n'y a aucune écriture d'ouverture à équilibrer et que vous pouvez les saisir une section à la fois, dans n'importe quel ordre. Les créances et les dettes sont reprises sous forme de factures impayées individuelles. Voir [Soldes d'ouverture](/accountants/starting-balances/).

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
