---
title: "Comment fonctionne le multidevise"
description: "Les principes des devises étrangères dans Manager, avec une facture en euros sur laquelle vous pouvez faire des essais."
sourceHash: "e65e509fb28f"
---
Si vous ne travaillez jamais que dans une seule devise, passez cette section. Si vous avez un compte bancaire dans une autre devise, ou des clients ou des fournisseurs qui facturent et paient dans une autre devise, poursuivez votre lecture.

## Trois principes

### 1. Une seule devise de base

Vos livres sont tenus dans une seule devise, votre **devise de base**. Tous les rapports sont établis dans cette devise. Tout montant dans une autre devise est converti en devise de base pour les livres.

### 2. Des soldes qui existent dans une devise étrangère

Certains éléments ont un solde qui est réellement dans une autre devise : un compte bancaire en euros contient des euros, et un client que vous facturez en euros vous doit des euros. Manager conserve côte à côte le **montant en devise étrangère** et sa **valeur en devise de base**.

Peuvent être dans une devise étrangère :

- les comptes bancaires et de trésorerie
- les clients
- les fournisseurs
- les employés
- les comptes spéciaux

Tout le reste est toujours en devise de base : vos comptes de revenus et de dépenses, l'inventaire, les immobilisations corporelles, les comptes de capital et les autres comptes du bilan.

### 3. Les taux de change varient, donc les valeurs varient

Un euro que l'on vous doit vaut chaque jour un nombre différent de dollars. Par conséquent :

- Lorsqu'une transaction a lieu, elle est convertie au **taux du jour** et sa valeur en devise de base est figée.
- Lorsque vous consultez un rapport, tout solde en devise étrangère encore ouvert est présenté au **dernier taux connu à la date du rapport ou avant**.
- La différence est un **gain ou une perte de change**.

Manager effectue cette réévaluation de lui-même, chaque fois qu'un rapport est ouvert. Vous ne la comptabilisez jamais.

## Essayez

Vos livres sont tenus en dollars américains. Vous facturez 1,000 euros à un client. L'exemple démarre avec deux taux de change : celui du jour où vous facturez et celui du jour où vous êtes payé. Modifiez-les.

Utilisez ensuite le bouton « + Ajouter » en haut de l'exemple pour ajouter entre les deux un rapport de fin de mois, puis une facture qui reste impayée.

<div data-widget="currency"></div>

À essayer :

- Mettez les deux taux à la même valeur. Ni gain ni perte.
- Augmentez le taux du paiement. Les euros se transforment en plus de dollars que vous n'en avez enregistré en ventes : un gain.
- Une fois le rapport de fin de mois ajouté, augmentez le taux de fin janvier. La créance vaut plus de dollars : un gain apparaît en janvier, alors que rien n'a été payé. C'est un gain **latent**.
- Modifiez de nouveau le taux du paiement. Une fois que le client a payé, le gain est fixé par ce qui est réellement arrivé. C'est un gain **réalisé**.
- Une fois la facture impayée ajoutée, décochez `The customer pays in February`. La créance reste ouverte et continue d'être réévaluée.

## Le même exemple en chiffres

| Date | Événement | Taux (1 EUR =) | Dans les livres |
|---|---|--:|---|
| 10 janv. | Facture de 1,000 EUR | 1.10 USD | Créance et ventes de 1,100 USD |
| 31 janv. | Fin de mois | 1.12 USD | Créance présentée à 1,120 USD. Gain de janvier : 20 |
| 15 févr. | Le client paie ; votre banque convertit en 1,150 USD | 1.15 USD | Banque : +1,150 USD. Créance soldée. Gain de février : 30 |

Gain total : 50, soit 1,150 reçus moins 1,100 enregistrés en ventes.

## Qui détermine la devise d'un document

Sur la plupart des documents, vous ne choisissez pas de devise. Elle découle de la personne ou de l'élément auquel le document se rapporte.

| Document | Sa devise est celle |
|---|---|
| Devis, commande client, facture de vente ; note de crédit | Du client |
| Offre d'achat, bon de commande, facture d'achat ; note de débit | Du fournisseur |
| Reçu, paiement | Du compte bancaire ou de trésorerie |
| Fiche de salaire | De l'employé |
| Entrée du journal, note de frais | Que vous choisissez sur le formulaire |

Ainsi, pour facturer quelqu'un en euros, faites-en un client en euros.

## Où vont les gains et les pertes

Dans un seul compte du compte de résultat : `Foreign exchange gains (losses)`. Manager l'ajoute lorsque vous créez votre première devise étrangère.

## Ce que vous devez faire

1. Définissez votre devise de base et ajoutez les devises étrangères. Voir [Configurer les devises](/currencies/setup/).
2. Saisissez régulièrement les taux de change : au moins à chaque fin de mois et à la fin de l'exercice.
3. Indiquez leur devise sur les comptes bancaires, les clients et les fournisseurs.
4. Saisissez les transactions comme d'habitude. Voir [Transactions en devises étrangères](/currencies/transactions/).

La façon de comprendre les chiffres des gains et des pertes est expliquée dans [Gains et pertes de change](/currencies/gains-and-losses/).
