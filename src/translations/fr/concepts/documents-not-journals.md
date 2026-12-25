---
title: "Comment Manager tient les comptes pour vous"
navTitle: "Comment Manager tient les comptes"
description: "Vous enregistrez ce qui s'est passé sous forme de reçu, de paiement ou de facture. Manager le transforme en partie double. Voici comment les deux sont liés."
sourceHash: "1e9c951303ec"
---
Les anciens systèmes comptables, et la plupart des manuels, partent du journal : vous passez une écriture, puis vous la reportez au grand livre. Manager fait l'inverse. Vous enregistrez **ce qui s'est passé**, à l'aide du type de document qu'une entreprise possède déjà, et Manager en déduit l'écriture.

## Vous enregistrez des documents

| Ce qui s'est passé | Ce que vous saisissez dans Manager | Onglet |
|---|---|---|
| De l'argent est arrivé sur un compte bancaire ou de trésorerie | Un reçu | `Receipts` |
| De l'argent est sorti d'un compte bancaire ou de trésorerie | Un paiement | `Payments` |
| Vous avez déplacé de l'argent entre vos propres comptes | Un transfert entre comptes | `Inter Account Transfers` |
| Vous avez facturé un client qui paiera plus tard | Une facture de vente | `Sales Invoices` |
| Un fournisseur vous a facturé et vous paierez plus tard | Une facture d'achat | `Purchase Invoices` |
| Vous avez remboursé un client ou réduit ce qu'il doit | Une note de crédit | `Credit Notes` |
| Un fournisseur a réduit ce que vous lui devez | Une note de débit | `Debit Notes` |
| Quelqu'un a payé de sa poche des frais de l'entreprise | Une note de frais | `Expense Claims` |
| Vous avez calculé la paie d'un employé | Une fiche de salaire | `Payslips` |
| Tout ce qui n'a sa place nulle part ailleurs | Une entrée du journal | `Journal Entries` |

Chaque onglet n'est activé que lorsque vous en avez besoin. Une entreprise qui vend au comptant et n'a pas de stock peut n'utiliser que `Bank and Cash Accounts`, `Receipts` et `Payments`, et rien d'autre. Voir [Choisir vos onglets](/start/tabs/).

## Manager passe les écritures

Chaque document suit un schéma fixe. Quelques exemples, chacun pour un montant de 100 sans taxe :

**Un paiement de loyer depuis le compte bancaire**

| Compte | Débit | Crédit |
|---|--:|--:|
| Loyer | 100.00 | |
| Encaisse | | 100.00 |

**Une facture de vente pour du conseil**

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir | 100.00 | |
| Revenus de conseil | | 100.00 |

**Un reçu provenant de ce client, qui règle la facture**

| Compte | Débit | Crédit |
|---|--:|--:|
| Encaisse | 100.00 | |
| Comptes à recevoir | | 100.00 |

Sur les documents, vous avez seulement choisi « quel compte bancaire », « quel client » et « quel compte de revenus ou de dépenses ». L'autre côté découlait du type de document.

La liste complète se trouve dans [Les écritures de chaque transaction](/reference/postings/).

## Le grand livre est toujours à jour

Manager ne stocke pas les écritures du grand livre. Il les calcule à partir de vos documents chaque fois qu'il affiche un chiffre. Trois choses utiles en découlent :

- **Il n'y a pas d'étape de « report ».** Un document agit sur les rapports dès que vous l'enregistrez.
- **Une modification corrige tout.** Si vous changez le montant, la date ou le compte d'une ancienne facture, tous les rapports reflètent le changement. Il n'y a rien à contrepasser ni à ressaisir.
- **Une suppression supprime vraiment.** Un document supprimé ne laisse aucune trace dans les comptes.

C'est en raison de cette liberté que Manager a aussi une [date de verrouillage](/accountants/lock-date/) : une fois qu'une période est définitive, vous la verrouillez pour que personne ne la modifie par accident.

## Voir les écritures derrière n'importe quel chiffre

Dans l'onglet `Summary`, chaque solde est un lien. Cliquez sur le chiffre à côté du compte `Accounts receivable` et Manager montre qui doit cet argent. Cliquez sur le solde d'un client et il liste les factures et les reçus qui le composent. Cliquez sur le chiffre à côté d'un compte de dépenses et vous voyez toutes les transactions de ce compte, avec des colonnes `Debit` et `Credit`.

Quand un chiffre semble faux, voici comment en trouver la raison : cliquez dessus, et continuez à cliquer jusqu'à atteindre le document.

## Des comptes que vous n'avez jamais à créer

Certains comptes apparaissent d'eux-mêmes quand vous commencez à utiliser une fonction :

| Quand vous ajoutez | Manager ajoute le compte |
|---|---|
| Un compte bancaire ou de trésorerie | `Cash & cash equivalents` |
| Un client | `Accounts receivable` |
| Un fournisseur | `Accounts payable` |
| Un item d'inventaire | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Un employé | `Employee clearing account` |
| Une immobilisation corporelle | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Un code de taxation | `Tax payable` |

Chacun est une seule ligne du bilan qui totalise de nombreux soldes plus petits. Le compte `Accounts receivable` est le total dû par tous les clients ; le montant de chaque client se trouve dans l'onglet `Customers`. Les comptables les appellent des **comptes de contrôle**. Vous pouvez les renommer et vous pouvez les scinder, mais vous ne pouvez pas les supprimer tant que la fonction est utilisée. Pour en savoir plus, voir [Comptes de contrôle](/accountants/control-accounts/).

Les comptes de revenus et de dépenses, c'est à vous de les concevoir. Voir [Liste des comptes](/accountants/chart-of-accounts/).

## Quand Manager ne sait pas où ranger quelque chose

Si vous enregistrez une ligne sans choisir de compte, le montant va dans un compte appelé `Suspense`. Il n'apparaît dans l'onglet `Summary` que lorsqu'il contient quelque chose. Traitez-le comme une liste de choses à faire : cliquez sur le solde, ouvrez chaque transaction et choisissez le bon compte. Une comptabilité terminée n'a aucun solde dans le compte `Suspense`. Voir [Le compte d'attente](/accountants/suspense/).
