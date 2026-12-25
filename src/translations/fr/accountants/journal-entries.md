---
title: "Entrées du journal"
description: "Quand utiliser une entrée du journal, quand s'en abstenir, comment remplir le formulaire, et les ajustements courants avec des exemples chiffrés."
sourceHash: "f523927e0799"
---
Une entrée du journal est le seul endroit de Manager où vous saisissez vous-même des débits et des crédits. Elle sert aux ajustements qu'aucun autre document ne couvre.

## Quand en utiliser une, et quand s'en abstenir

Utilisez l'onglet prévu à cet effet chaque fois qu'il en existe un. Il vous donne une numérotation, des statuts, des relevés et des rapports qu'une entrée du journal n'offre pas.

| N'utilisez pas une entrée du journal pour | Utilisez plutôt |
|---|---|
| L'argent reçu ou payé | `Receipts`, `Payments` |
| Les mouvements d'argent entre vos comptes | `Inter Account Transfers` |
| Les ventes et les achats à crédit | `Sales Invoices`, `Purchase Invoices` |
| Les salaires | `Payslips` |
| L'amortissement | `Depreciation Entries` |
| Les pertes de stock | `Inventory Write-offs` |
| Les soldes d'ouverture | `Settings` → `Starting Balances` |

Utilisez une entrée du journal pour :

- Les charges à payer et les charges payées d'avance en fin de période
- Corriger un montant porté au mauvais compte, lorsque vous ne pouvez pas modifier le document d'origine
- Affecter le bénéfice aux comptes de capital des associés
- Déclarer un dividende
- Enregistrer les intérêts ajoutés à un emprunt
- Radier une créance irrécouvrable
- Reclasser des montants entre comptes de bilan

## Remplir le formulaire

Ouvrez `Journal Entries` et cliquez sur `New Journal Entry`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | La date à laquelle l'ajustement s'applique |
| `Reference` | Un numéro. Cochez `Automatic reference` pour que Manager numérote les entrées à votre place |
| `Narration` | La raison de l'entrée. Rédigez-la pour la personne qui la lira dans deux ans |
| `Currency` | Uniquement si l'entrée est en devise étrangère |

Chaque ligne comporte :

| Colonne | Ce qu'il faut saisir |
|---|---|
| `Account` | Le compte. Les comptes de contrôle demandent le client, le fournisseur, l'employé, l'immobilisation, etc. |
| `Description` | Un détail facultatif pour la ligne |
| `Debit` ou `Credit` | Le montant, d'un seul côté |
| `Tax Code` | Uniquement si la ligne doit apparaître dans les rapports de taxes. Voir [Lignes avec un code de taxation](#lines-with-a-tax-code) |
| `Project`, `Division` | Si vous les utilisez et que le compte les admet |

Cliquez sur `Add line` pour obtenir d'autres lignes. Une entrée en nécessite au moins deux.

**Les débits doivent être égaux aux crédits.** Manager affiche la différence sous `Out of balance` pendant que vous travaillez. Dans la liste, une colonne `Status` indique `Balanced` ou `Unbalanced`. Toute différence dans une entrée non équilibrée est portée dans `Suspense`, afin que les livres dans leur ensemble restent équilibrés.

Options sous les lignes :

- `Column` → `Item`, `Description`, `Qty` : des colonnes supplémentaires, pour les entrées qui font bouger des items d'inventaire, par exemple pour [réintégrer du stock que vous retrouvez](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is` : indique si les lignes avec un code de taxation comptent comme des ventes ou comme des achats dans les rapports de taxes.
- `Cash transaction for cash flow statement purposes` : cochez cette case si l'entrée représente un mouvement de trésorerie.

### Lignes avec un code de taxation

Dans une entrée du journal, un montant assorti d'un code de taxation est toujours le montant taxe **comprise**. Manager le ventile : la partie hors taxe va au compte de la ligne et la partie taxe va au compte de taxe, du même côté. Les lignes sans code de taxation sont comptabilisées pour leur montant intégral.

Dès qu'une ligne a un code de taxation, `For tax purposes, this is` apparaît. Choisissez `sale or sale adjustment` ou `purchase or purchase adjustment` pour que la taxe se retrouve du bon côté de vos rapports de taxes.

::: example Transférer une dépense taxée dans une immobilisation corporelle
Une galerie pour un nouveau camion a coûté 100.00, taxe de 10 % comprise, et a été enregistrée en frais de véhicules, avec récupération de la taxe. Votre comptable décide que la totalité des 100.00, taxe comprise, fait partie du coût du camion et que la taxe ne peut pas être récupérée.

| Compte | Code de taxation | Débit | Crédit |
|---|---|--:|--:|
| Actifs immobilisés, coût d'acquisition → le camion | | 100.00 | |
| Frais de véhicules | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Le coût du camion augmente de 100.00. La dépense diminue de 90.91, soit ce qui y avait été imputé au départ, et les 9.09 de taxe récupérée sont annulés.
:::

## Exemples chiffrés

Les montants sont des exemples. Les noms de comptes autres que ceux des comptes intégrés de Manager désignent des comptes que vous auriez à créer.

### Constater une charge à payer

L'électricité consommée en décembre, 400, sera facturée en janvier.

| Compte | Débit | Crédit |
|---|--:|--:|
| Électricité | 400.00 | |
| Charges à payer | | 400.00 |

Entrée datée du 31 décembre. Lorsque la facture arrive en janvier, saisissez la facture d'achat sur « Charges à payer » au lieu de `Electricity`.

### Enregistrer une charge payée d'avance

Le 1er octobre, vous avez payé 1,200 pour un an d'assurance et enregistré le paiement sur « Charges payées d'avance ». Au 31 décembre, trois mois sont consommés.

| Compte | Débit | Crédit |
|---|--:|--:|
| Assurance | 300.00 | |
| Charges payées d'avance | | 300.00 |

### Radier une créance irrécouvrable

Un client ne paiera jamais la facture 1042, d'un montant de 950.

| Compte | Débit | Crédit |
|---|--:|--:|
| Créances irrécouvrables | 950.00 | |
| Comptes à recevoir → le client → facture 1042 | | 950.00 |

La facture apparaît alors comme payée. Le revenu reste là où il a été enregistré à l'origine : vos chiffres de ventes montrent donc toujours la vente, et la dépense en « Créances irrécouvrables » l'annule.

Une radiation concerne de l'argent que vous ne pouvez pas recouvrer. Les retours de marchandises, les réductions de prix et les remboursements au titre de la garantie sont des [notes de crédit](/sales/credit-notes/), pas des créances irrécouvrables.

**Si la facture comprenait de la taxe**, l'entrée dépend de vos règles fiscales. Demandez à votre comptable laquelle s'applique. Prenons une facture de 350.00 plus 10 % de taxe, soit 385.00 en tout.

*La taxe reste due alors que vous n'avez jamais été payé.* Radiez la totalité des 385.00 sans code de taxation. Les 35.00 de taxe font alors partie de votre perte.

| Compte | Débit | Crédit |
|---|--:|--:|
| Créances irrécouvrables | 385.00 | |
| Comptes à recevoir → le client → la facture | | 385.00 |

*La taxe peut être récupérée.* Saisissez les mêmes montants, mettez le code de taxation de la facture sur la ligne « Créances irrécouvrables » et réglez `For tax purposes, this is` sur `sale or sale adjustment`. Manager impute 350.00 à « Créances irrécouvrables » et retire 35.00 de `Tax payable`.

| Compte | Code de taxation | Débit | Crédit |
|---|---|--:|--:|
| Créances irrécouvrables | 10% | 385.00 | |
| Comptes à recevoir → le client → la facture | | | 385.00 |

**Si le client finit tout de même par payer**, ne supprimez pas la radiation. Passez l'entrée inverse le jour où vous l'apprenez : débit de `Accounts receivable` pour le client et la facture, crédit de « Créances irrécouvrables », avec le même code de taxation si vous en aviez utilisé un. La facture est de nouveau impayée et vous enregistrez le reçu sur celle-ci de la manière habituelle.

### Compenser ce qu'un client vous doit avec ce que vous lui devez

Une entreprise est à la fois votre client et votre fournisseur. Elle vous doit 1,000 sur une facture de vente et vous lui devez 200 sur une facture d'achat. Vous convenez de compenser l'une par l'autre.

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à payer → le fournisseur → la facture d'achat | 200.00 | |
| Comptes à recevoir → le client → la facture de vente | | 200.00 |

Le montant est le plus petit des deux soldes. La facture d'achat apparaît comme payée et il reste 800 à recouvrer sur la facture de vente.

Si plusieurs factures sont concernées, laissez `Invoice` sur `Automatic` sur les deux lignes. Manager applique le montant d'abord aux factures dont l'échéance est la plus ancienne.

Une entrée du journal est un document interne qui ne donne rien à envoyer à l'autre partie : convenez donc de la compensation avec elle par écrit. Si vous préférez échanger des documents, émettez-lui une [note de crédit](/sales/credit-notes/) en tant que client et saisissez pour elle une [note de débit](/purchases/debit-notes/) en tant que fournisseur, chacune du montant compensé.

### Ajouter des intérêts à un emprunt

La banque a ajouté 85 d'intérêts au solde de votre emprunt.

| Compte | Débit | Crédit |
|---|--:|--:|
| Charges d'intérêts | 85.00 | |
| Emprunt bancaire | | 85.00 |

### Répartir le bénéfice entre les associés

Le bénéfice de l'exercice, 60,000, est partagé à parts égales entre deux associés.

| Compte | Débit | Crédit |
|---|--:|--:|
| Bénéfices non distribués | 60,000.00 | |
| Compte de capital → Associé A → Part du bénéfice | | 30,000.00 |
| Compte de capital → Associé B → Part du bénéfice | | 30,000.00 |

Voir [Comptes de capital](/assets/capital-accounts/).

### Déclarer un dividende

| Compte | Débit | Crédit |
|---|--:|--:|
| Bénéfices non distribués | 10,000.00 | |
| Dividendes à payer | | 10,000.00 |

Le verser plus tard est un paiement sur « Dividendes à payer ».

## Entrées du journal récurrentes

Pour une entrée que vous passez chaque mois, comme la reprise d'une charge payée d'avance, configurez une entrée du journal récurrente sous `Settings` → `Recurring Transactions`. Voir [Transactions récurrentes](/customize/recurring-transactions/).

## Contrepasser une entrée

Manager n'a pas de bouton de contrepassation. Pour contrepasser une charge à payer à la période suivante, ouvrez l'entrée avec `View`, cliquez sur `Clone`, changez la date et intervertissez les montants du débit et du crédit.
