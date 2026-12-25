---
title: "Le bénéfice n'est pas la trésorerie"
description: "Pourquoi une entreprise rentable peut se retrouver à court d'argent, ce que signifient la comptabilité d'exercice et la comptabilité de caisse, et comment Manager vous permet de voir les deux."
sourceHash: "eaab2c916b02"
---
Les nouveaux chefs d'entreprise regardent souvent le solde bancaire pour juger de la santé de l'entreprise. Ce n'est pas le bon chiffre pour cela. Une entreprise peut être rentable et à court de trésorerie, ou perdre de l'argent avec un solde bancaire confortable.

## Pourquoi les deux diffèrent

Quatre choses font bouger la trésorerie sans toucher au bénéfice, ou le bénéfice sans toucher à la trésorerie :

| Événement | Trésorerie | Bénéfice |
|---|---|---|
| Vous facturez un client qui paie le mois prochain | Pas encore de changement | Augmente maintenant |
| Un fournisseur vous facture et vous payez le mois prochain | Pas encore de changement | Diminue maintenant |
| Vous achetez du matériel ou du stock | Diminue maintenant | Pas encore de changement (l'achat devient une dépense plus tard, sous forme d'amortissement ou quand le stock est vendu) |
| Vous contractez un prêt, vous remboursez un prêt, ou le propriétaire apporte ou retire de l'argent | Change | Ne change jamais |

## Deux façons de compter

**La comptabilité d'exercice** compte les revenus quand vous les gagnez (à la date de la facture) et les dépenses quand vous les engagez (à la date de la facture du fournisseur). C'est ainsi que les comptables mesurent la performance, et c'est ainsi que Manager tient vos comptes.

**La comptabilité de caisse** compte les revenus quand l'argent arrive et les dépenses quand l'argent sort. Certaines administrations fiscales autorisent les petites entreprises à déclarer de cette façon.

L'exemple ci-dessous montre la même entreprise comptée des deux façons. Il commence par une seule facture : changez le mois où elle est émise et le mois où elle est payée. Utilisez ensuite le bouton « + Ajouter » situé en haut pour ajouter des paiements partiels, puis une facture de fournisseur et un loyer.

<div data-widget="cash-accrual"></div>

## Le même exemple dans un tableau

Un client est facturé 4,000 en janvier, paie la moitié en février et le reste en mars. Une facture de fournisseur de 1,500 est datée de janvier et payée en février. Le loyer est de 500 par mois.

| Mois | Exercice : revenus | Exercice : dépenses | Exercice : bénéfice | Caisse : revenus | Caisse : dépenses | Caisse : bénéfice |
|---|--:|--:|--:|--:|--:|--:|
| Janvier | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Février | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mars | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Avril | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Les totaux concordent. Seul le moment diffère.

## Dans Manager, vous choisissez rapport par rapport

Vous ne dites jamais à Manager « cette entreprise est en comptabilité de caisse ». Vous saisissez toujours les factures à la date où elles ont été émises et les reçus à la date où l'argent est arrivé. Ensuite, dans chaque rapport, vous choisissez une option dans `Accounting method` : `Accrual basis` ou `Cash basis`.

- Les rapports `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` et les rapports de taxes ont tous cette option.
- L'onglet `Summary` a une case à cocher, `Show balances on cash basis`, dans son formulaire `Edit`.

En comptabilité de caisse, Manager compte chaque facture en proportion de ce qui en a été payé. Une facture payée à moitié montre la moitié de son revenu et la moitié de sa taxe. Les factures impayées disparaissent des comptes `Accounts receivable` et `Accounts payable`.

::: tip Laquelle utiliser ?
Utilisez la comptabilité d'exercice pour piloter l'entreprise : elle vous dit si vous gagnez réellement de l'argent. N'utilisez la comptabilité de caisse que là où vos règles fiscales l'exigent. Si vous ne savez pas laquelle s'applique à vous, demandez à votre comptable ou à l'administration fiscale.
:::

## Surveiller la trésorerie

Pour voir où la trésorerie est passée, utilisez ceci :

- L'onglet `Bank and Cash Accounts` affiche le solde de chaque compte.
- Le rapport `Cash Flow Statement` explique la variation de la trésorerie sur une période, répartie entre activités d'exploitation, d'investissement et de financement.
- Le rapport `Aged Receivables` montre qui vous doit de l'argent et depuis combien de temps. Les factures impayées sont du bénéfice que vous ne pouvez pas encore dépenser.

Pour en savoir plus, voir [États financiers](/reports/financial-statements/).
