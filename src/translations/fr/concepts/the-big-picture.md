---
title: "La comptabilité en dix minutes"
navTitle: "La comptabilité en dix minutes"
description: "Toute l'idée de la tenue des comptes sur une seule page, pour ceux qui ne l'ont jamais étudiée. Avec une petite boulangerie que vous pouvez gérer vous-même."
sourceHash: "d15c51860822"
---
Vous n'avez pas besoin d'être comptable pour utiliser Manager. Vous avez en revanche besoin d'une idée générale de ce que signifient les chiffres à l'écran, car Manager vous les montre dès le premier jour. Cette page vous donne cette idée.

## À quoi répond la comptabilité

Tenir des comptes répond à deux questions :

1. **Où en est l'entreprise en ce moment ?** Que possède-t-elle, et qui a des droits dessus ?
2. **Comment s'en est-elle sortie sur une période ?** A-t-elle gagné plus qu'elle n'a consommé ?

Chaque question a son propre rapport. Le premier est le **bilan**. Le second est le **compte de résultat**. Dans Manager, les deux se trouvent sur le premier écran que vous voyez, l'onglet `Summary`, côte à côte.

## Cinq types de comptes

Tout ce que vous enregistrez est classé dans des **comptes**. Un compte n'est rien d'autre qu'une pile qui porte un nom, comme « argent en banque » ou « loyer ». Chaque compte appartient à l'un de ces cinq types :

| Type | Ce qu'il contient | Exemples | Rapport |
|---|---|---|---|
| **Actifs** | Ce que l'entreprise possède | L'argent en banque, l'argent que les clients vous doivent, le stock, le matériel | Bilan |
| **Passifs** | Ce que l'entreprise doit à d'autres | Les factures de fournisseurs impayées, les prêts, les taxes collectées pour l'État | Bilan |
| **Capitaux propres** | Ce qui reste pour les propriétaires | L'argent apporté par les propriétaires, plus le bénéfice conservé dans l'entreprise | Bilan |
| **Revenus** | Ce que l'entreprise a gagné | Les ventes, les intérêts perçus | Compte de résultat |
| **Dépenses** | Ce que l'entreprise a consommé pour le gagner | Le loyer, les salaires, le coût des marchandises vendues | Compte de résultat |

## La règle unique

Tout ce que l'entreprise possède vient de quelque part. Soit quelqu'un l'a prêté, soit les propriétaires l'ont apporté, soit l'entreprise l'a gagné. Ceci est donc toujours vrai :

**Actifs = Passifs + Capitaux propres**

Cette phrase s'appelle l'équation comptable. C'est la raison pour laquelle un bilan est « équilibré ». Vous n'avez pas à la rendre vraie : si chaque événement est enregistré correctement, elle ne peut pas être fausse.

Le bénéfice appartient aux propriétaires, donc **le bénéfice fait partie des capitaux propres**. Quand l'entreprise gagne 100, ses actifs augmentent de 100 et les capitaux propres aussi. C'est le lien entre les deux rapports.

## Chaque événement touche deux comptes

Comme l'équation doit rester vraie, rien ne peut changer à un seul endroit. Si de l'argent arrive en banque, il y a toujours une raison : un client a payé, un prêt a été versé, le propriétaire a apporté des fonds. Enregistrer les deux côtés de chaque événement s'appelle la **comptabilité en partie double**.

Les deux côtés portent des noms étranges, **débit** et **crédit**. Pour l'instant, considérez-les comme le « côté gauche » et le « côté droit ». Le guide suivant, [Débits et crédits](/concepts/debits-and-credits/), les explique comme il faut.

## Essayez : gérez une boulangerie

Cliquez sur les événements ci-dessous dans l'ordre que vous voulez. Observez deux choses : l'écriture qui est enregistrée, et les deux barres qui gardent toujours la même longueur.

L'exemple commence petit, avec cinq événements. Quand tout cela est clair, utilisez le bouton « + Ajouter » situé en haut de l'exemple pour faire apparaître les deux rapports, puis la vente à crédit et l'emprunt, puis le stock.

<div data-widget="ledger"></div>

Ce qui vaut la peine d'être essayé :

Dans la version simple :

- Cliquez sur `Owner puts in 10,000`. La trésorerie est de 10,000 et rien n'a été gagné. **L'argent qui entre n'est pas la même chose qu'un revenu.**
- Cliquez sur `Buy an oven for 3,000`. La longueur des barres ne change pas. **Acheter quelque chose qui dure n'est pas une dépense.** L'achat remplace un actif par un autre.
- Cliquez sur `Sell 400 of bread for cash`, puis sur `Pay 600 rent`. Un revenu fait grandir le côté des propriétaires, une dépense le fait diminuer.

Après avoir ajouté les deux rapports, refaites ces clics et regardez dans quel rapport chaque événement arrive.

Après avoir ajouté le crédit et les prêts :

- Cliquez sur `Borrow 5,000 from the bank`. La trésorerie augmente, mais pas le bénéfice. Emprunter n'est pas non plus un revenu.
- Cliquez sur `Invoice a café 1,200 for cakes`. Le bénéfice augmente alors qu'aucun argent n'est arrivé. **Vous gagnez un revenu au moment où vous réalisez la vente, et non au moment où vous êtes payé.**
- Cliquez sur `The café pays 1,200`. La trésorerie augmente. Le bénéfice ne change pas.
- Cliquez sur `Owner takes out 500`. La trésorerie diminue. Le bénéfice ne change pas. **L'argent que le propriétaire retire n'est pas une dépense.**

Après avoir ajouté le stock :

- Cliquez sur `Buy 800 of flour on credit`. Pas encore de dépense : la farine est un actif sur votre étagère.
- Cliquez sur `Invoice a café 1,200 for cakes`. Cette fois, la vente fait aussi passer 500 d'ingrédients de l'étagère vers une dépense, si bien que le bénéfice augmente de 700, et non de 1,200.

::: manager Comment cela se présente dans Manager
Vous ne saisissez jamais d'écritures comme celles ci-dessus. Vous remplissez un reçu, un paiement, une facture de vente ou une facture d'achat, et Manager passe l'écriture. Les comptes `Cash & cash equivalents`, `Accounts receivable` et `Accounts payable` de la boulangerie sont des comptes que Manager crée pour vous. Voir [Comment Manager tient les comptes pour vous](/concepts/documents-not-journals/).
:::

## Le même exemple dans un tableau

Si vous préférez lire plutôt que cliquer, voici un parcours possible à travers le mois de la boulangerie.

| Événement | Actifs | Passifs | Capitaux propres | Bénéfice à ce jour |
|---|--:|--:|--:|--:|
| Le propriétaire apporte 10,000 | 10,000 | 0 | 10,000 | 0 |
| Emprunt de 5,000 à la banque | 15,000 | 5,000 | 10,000 | 0 |
| Achat d'un four pour 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Achat de 800 de farine à crédit | 15,800 | 5,800 | 10,000 | 0 |
| Facture de 1,200 à un café (les gâteaux ont coûté 500) | 16,500 | 5,800 | 10,700 | 700 |
| Le café paie 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Paiement de 600 de loyer | 15,900 | 5,800 | 10,100 | 100 |

Sur chaque ligne, les actifs sont égaux aux passifs plus les capitaux propres.

## Ce qu'il faut retenir

- Le **bilan** est une photographie à une date donnée. Le **compte de résultat** est le film d'une période.
- Actifs = Passifs + Capitaux propres, toujours.
- Le bénéfice est l'augmentation des capitaux propres que l'entreprise a gagnée par elle-même.
- La trésorerie et le bénéfice sont deux choses différentes. [Le bénéfice n'est pas la trésorerie](/concepts/profit-vs-cash/) explique pourquoi.
