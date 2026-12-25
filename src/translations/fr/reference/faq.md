---
title: "Questions et problèmes fréquents"
navTitle: "Questions fréquentes"
description: "Des réponses courtes aux questions les plus souvent posées, chacune avec un lien vers le guide complet."
sourceHash: "2faf14128f93"
---
## Premiers pas

**L'édition de bureau est-elle vraiment gratuite ?** Oui. Elle comprend toutes les fonctionnalités, sans limite de durée et sans inscription. Voir [Qu'est-ce que Manager ?](/start/what-is-manager/).

**Où sont mes données ?** Dans un fichier par entreprise, dans le dossier `Manager.io` de votre dossier Documents. Voir [Déplacer une entreprise](/admin/moving-data/).

**Où est le bouton Enregistrer ?** Il n'y en a pas pour l'entreprise. Chaque formulaire est enregistré quand vous cliquez sur `Create` ou sur `Update`.

**Je ne vois que quatre onglets.** Cliquez sur `Customize` sous les onglets et cochez ceux dont vous avez besoin. Voir [Choisir vos onglets](/start/tabs/).

**Je ne trouve pas un champ dont parle un guide.** Les champs apparaissent quand ils peuvent servir. Pour `Tax Code`, il faut qu'un code de taxation existe ; pour `Currency`, une devise étrangère ; pour `Division`, une division ; pour `Control account`, un compte de contrôle personnalisé. D'autres se trouvent derrière une case à cocher du formulaire.

**Deux personnes peuvent-elles utiliser l'édition de bureau en même temps ?** Non. Utilisez l'édition serveur ou l'édition cloud. Voir [Utilisateurs et permissions](/admin/users-and-permissions/).

## L'onglet Sommaire

**Il y a un compte appelé « Compte suspendue ».** Quelque chose est incomplet. Cliquez sur le solde et corrigez chaque transaction. Voir [Le compte d'attente](/accountants/suspense/).

**Le bénéfice paraît beaucoup trop élevé.** Vérifiez, dans l'ordre : la période du Sommaire couvre plus d'un an ([L'onglet Sommaire](/reports/summary/)) ; des emprunts ou de l'argent du propriétaire enregistrés comme revenus ([Ce qui n'est ni un revenu ni une dépense](/concepts/not-income-not-expense/)) ; des paiements de clients enregistrés comme ventes en plus de la facture ([Se faire payer](/sales/getting-paid/)) ; des items d'inventaire sans coût unitaire ([Coût de l'inventaire](/inventory/costing/)).

**Le bénéfice paraît beaucoup trop faible.** Du matériel ou du stock enregistré comme dépense ; des paiements aux fournisseurs enregistrés comme dépenses en plus de la facture d'achat ; des paiements de salaires enregistrés comme dépense en plus de la fiche de salaire.

**Mon solde bancaire est juste, mais le bénéfice ne correspond pas à ce que j'ai en banque.** Ce sont deux choses différentes. Voir [Le bénéfice n'est pas la trésorerie](/concepts/profit-vs-cash/).

**Comment commencer un nouvel exercice ?** Modifiez la date `From` dans l'onglet `Summary`. Rien d'autre n'est nécessaire. Voir [Fin d'exercice](/accountants/year-end/).

**Les bénéfices non distribués changent tous les jours.** Ils comprennent le bénéfice réalisé à ce jour. C'est ainsi que Manager fonctionne. Voir [Fin d'exercice](/accountants/year-end/).

**Il y a un solde dans Transferts entre comptes.** Il manque un côté d'un transfert. Voir [Transferts entre comptes](/banking/transfers/).

## Banque

**Le solde dans Manager ne correspond pas à celui de ma banque.** Comparez `Cleared balance`, et non `Actual balance`, avec le relevé, puis faites le rapprochement. Voir [Rapprochement bancaire](/banking/reconciliation/).

**J'ai importé un relevé deux fois.** Les lignes qui ont la même date et le même montant que des transactions déjà compensées sont ignorées, donc en général rien n'est en double. Voir [Importer des relevés bancaires](/banking/import-bank-statements/).

**Comment enregistrer une carte de crédit ?** Comme un compte bancaire rattaché à un compte de contrôle de passif. Voir [Comptes bancaires et de trésorerie](/banking/bank-accounts/).

**Comment enregistrer un emprunt ?** L'argent reçu va dans un compte de passif, pas dans les revenus. Voir [Comptes spéciaux](/assets/special-accounts/).

## Ventes et achats

**Une facture apparaît toujours comme impayée alors que j'ai enregistré le paiement.** Le reçu a probablement été imputé à un compte de revenus. Il doit aller dans `Accounts receivable` → le client. Voir [Se faire payer](/sales/getting-paid/).

**Un client a payé d'avance.** Imputez le reçu à `Accounts receivable` → le client. Il est appliqué à sa prochaine facture. Voir [Se faire payer](/sales/getting-paid/).

**Comment rembourser un client ?** Pour une vente facturée : une note de crédit, puis un paiement imputé à `Accounts receivable`. Pour une vente au comptant enregistrée comme reçu : un reçu négatif. Voir [Notes de crédit et remboursements](/sales/credit-notes/).

**Comment obtenir des numéros de facture automatiques ?** Cochez `Automatic reference`, et réglez-le dans `Form Defaults` pour qu'il soit toujours activé. Voir [Factures de vente](/sales/sales-invoices/).

**Le numéro de facture automatique a sauté à un nombre énorme.** Une facture antérieure a une référence contenant des lettres ou de la ponctuation, par exemple « INV2018-45 ». Manager ne lit que les chiffres, elle compte donc pour 201845. Remplacez cette référence par un simple nombre. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).

**Comment faire figurer mes coordonnées bancaires sur les factures ?** Avec un pied de page. Voir [Thèmes et pieds de page](/customize/themes-and-footers/).

**Puis-je joindre d'autres fichiers à une facture envoyée par courriel ?** Oui. Joignez-les d'abord à la facture, puis cochez-les sur l'écran d'envoi du courriel. Voir [Courriel](/customize/email/).

**Puis-je voir si le client a ouvert mon courriel ?** Non. `Emails` montre ce qui a été envoyé, à qui et quand.

**Puis-je mettre le nom du client dans un modèle de courriel ?** Non. Le seul champ de substitution est `{{reference}}`, le numéro du document. Voir [Courriel](/customize/email/).

**Comment radier une créance irrécouvrable ?** Voir [Entrées du journal](/accountants/journal-entries/).

**Comment enregistrer une remise ?** Sur la facture, activez la colonne de remise. Après la facturation, émettez une note de crédit.

## Inventaire

**La quantité disponible ne change jamais.** Cochez `Also acts as delivery note` sur les factures de vente et `Also acts as goods receipt` sur les factures d'achat, ou utilisez des bons de livraison et des réceptions de marchandises. Voir [Les quantités suivies par Manager](/inventory/quantities/).

**Le coût des ventes est à zéro.** Lancez `Inventory Cost Correction`. Voir [Coût de l'inventaire](/inventory/costing/).

**Il y a un solde dans Liquidation d'inventaire négatif.** Voir [Problèmes d'inventaire](/inventory/troubleshooting/).

**Quelle est la différence entre Qté disponible et Qté en inventaire ?** La quantité disponible est ce qui se trouve physiquement chez vous. La quantité en inventaire est ce qui vous appartient. Voir [Les quantités suivies par Manager](/inventory/quantities/).

## Taxe

**La taxe est ajoutée alors que mes prix la comprennent déjà.** Cochez `Amounts are tax inclusive` sur la facture. Voir [Taxe sur les transactions](/tax/tax-on-transactions/).

**Comment enregistrer le paiement de ma taxe ?** Un paiement imputé à `Tax payable`, sans code de taxation. Voir [Rapports de taxes](/tax/tax-reports/).

**Le taux de taxe a changé.** Créez un nouveau code de taxation. Ne modifiez pas l'ancien. Voir [Codes de taxation](/tax/tax-codes/).

**Une partie d'une dépense est privée.** Répartissez-la sur deux lignes : la part professionnelle avec le code de taxation, la part privée sans code, imputée au propriétaire. Voir [Taxe sur les transactions](/tax/tax-on-transactions/).

**J'achète à l'étranger et je dois déclarer la taxe moi-même.** Utilisez un code de taxation pour lequel `Reverse charged` est coché. Voir [Codes de taxation](/tax/tax-codes/).

**Un client a payé moins parce qu'il a retenu de la taxe.** Enregistrez la retenue sur la facture de vente, pas sur le reçu. Voir [Retenue à la source](/tax/withholding-tax/).

## Paie

**Le compte de compensation de l'employé ne cesse d'augmenter.** Les paiements de salaires vont probablement dans un compte de dépenses. Ils doivent aller dans `Employee clearing account` → l'employé. Voir [Fiches de salaire](/payroll/payslips/).

**Manager calcule-t-il les charges sur les salaires ?** Non. C'est vous qui saisissez les montants. Voir [Fiches de salaire](/payroll/payslips/).

## Devises

**Un solde en devise étrangère affiche un gain ou une perte énorme.** Un taux de change manquant ou inversé. Voir [Gains et pertes de change](/currencies/gains-and-losses/).

**Comment facturer dans une autre devise ?** Renseignez le champ `Currency` du client. Voir [Configurer les devises](/currencies/setup/).

## Données

**Comment faire une sauvegarde ?** `Backup`, en haut à droite de l'entreprise. Voir [Sauvegarder et restaurer](/admin/backup/).

**J'ai supprimé quelque chose par erreur.** Regardez dans `History`. Voir [Historique et mises à jour](/admin/history-and-updates/).

**Comment envoyer ma comptabilité à mon comptable ?** Avec un fichier de sauvegarde, ou en l'ajoutant comme utilisateur. Voir [Déplacer une entreprise](/admin/moving-data/).

**Puis-je importer des données depuis un tableur ?** Oui, avec `Batch Create`. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).

**Puis-je exporter vers un tableur ?** Oui : `Copy to clipboard` sur n'importe quelle liste ou n'importe quel rapport.

**Puis-je taper un calcul dans un champ de montant ?** Oui. Tapez `1200/12` ou `(40+25)*2` et Manager utilise le résultat. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).

**La recherche ne trouve rien, mais je sais que la fiche existe.** La recherche ne porte que sur les colonnes affichées. Ajoutez la colonne avec `Edit columns`. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).


**Manager indique qu'une version plus récente est nécessaire.** Le fichier a été enregistré par une version plus récente. Faites la mise à jour. Voir [Historique et mises à jour](/admin/history-and-updates/).

## Toujours bloqué ?

Cherchez dans ces guides avec la zone de recherche en haut de la page, ou posez votre question sur le [forum](https://forum.manager.io).
