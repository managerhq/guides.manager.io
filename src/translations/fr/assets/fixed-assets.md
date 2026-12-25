---
title: "Immobilisations corporelles et amortissement"
description: "Enregistrez le matériel, les véhicules et les bâtiments, répartissez leur coût sur les années pendant lesquelles vous les utilisez, et traitez leur vente ou leur mise au rebut."
sourceHash: "60f9b8881bfa"
---
Une immobilisation corporelle est un bien que l'entreprise achète pour l'utiliser pendant plusieurs années : un véhicule, une machine, un ordinateur, du mobilier, un bâtiment. Son coût n'est pas une dépense de l'année de l'achat. Il est réparti sur sa durée d'utilité. La part imputée à chaque année s'appelle l'**amortissement**.

::: owner
Vous achetez une camionnette 20,000 et comptez l'utiliser cinq ans. Si les 20,000 pesaient en entier sur le bénéfice de cette année, celle-ci paraîtrait désastreuse et les quatre suivantes trop belles, alors que la camionnette a travaillé tout autant chaque année. L'amortissement impute une part à chaque année.
:::

## Les trois comptes

| Compte | Nature | Ce qu'il contient |
|---|---|---|
| `Fixed assets, at cost` | Actif | Ce que vous avez payé pour les immobilisations |
| `Fixed assets, accumulated depreciation` | Actif (négatif) | Tout l'amortissement enregistré jusqu'ici |
| `Fixed assets - depreciation` | Dépense | L'amortissement enregistré sur la période |

**Valeur comptable** = coût − amortissement cumulé. C'est la valeur pour laquelle l'immobilisation figure au bilan.

## 1. Créer l'immobilisation

Activez l'onglet `Fixed Assets` à l'aide de `Customize`. Cliquez sur `New Fixed Asset`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Item code` | Facultatif : un numéro d'immobilisation |
| `Item name` | Par exemple « Camionnette de livraison, ABC-123 » |
| `Description` | Facultatif : numéro de série, emplacement |
| `Depreciation rate` | En pour cent par an. Utilisé par la feuille de calcul de l'amortissement |
| `Division` | Si vous utilisez les divisions |
| Comptes de contrôle | Si vous en avez créé des personnalisés, pour le coût et pour l'amortissement cumulé |
| `Custom depreciation expense account` | Pour imputer l'amortissement de cette immobilisation à un autre compte de dépenses |

Il n'y a pas de champ pour le coût. Le coût provient de la transaction par laquelle vous avez acheté le bien.

## 2. Enregistrer l'achat

Sur le paiement ou la facture d'achat de l'immobilisation :

1. Sur la ligne, choisissez le compte `Fixed assets, at cost`.
2. Choisissez l'immobilisation dans le champ `Fixed asset` qui apparaît.
3. Saisissez le montant.

| Compte | Débit | Crédit |
|---|--:|--:|
| Actifs immobilisés, coût d'acquisition (Camionnette de livraison) | 20,000.00 | |
| Encaisse | | 20,000.00 |

Le montant `Acquisition cost` de l'immobilisation apparaît désormais sous l'onglet `Fixed Assets`.

Créer l'immobilisation n'enregistre rien dans vos comptes. Tant que vous n'avez pas saisi l'achat, elle reste sous l'onglet `Fixed Assets` sans aucun coût. Le document à utiliser dépend de la façon dont vous avez payé :

| Comment vous l'avez achetée | Enregistrez |
|---|---|
| Payée comptant depuis un compte bancaire ou un compte de caisse | Un paiement |
| À crédit auprès d'un fournisseur | Une [facture d'achat](/purchases/purchase-invoices/) |
| Quelqu'un l'a payée de sa poche | Une [note de frais](/purchases/expense-claims/) |
| Avec un prêt versé directement au vendeur | Une [entrée du journal](/accountants/journal-entries/) : débitez `Fixed assets, at cost` → l'immobilisation, créditez le compte du prêt |

::: note Les remboursements du prêt ne font pas partie de l'immobilisation
Lorsqu'un prêt finance une immobilisation, créez d'abord un compte de passif pour le prêt. Les remboursements vont sur ce compte de prêt, et les intérêts sur un compte de dépenses. Ils ne modifient ni le coût de l'immobilisation, ni son amortissement, ni sa valeur comptable.
:::

Les coûts ultérieurs qui améliorent l'immobilisation, comme un moteur neuf, s'ajoutent de la même façon. Les réparations et l'entretien sont des dépenses ordinaires.

Si vous possédiez déjà l'immobilisation avant de commencer avec Manager, saisissez son coût et l'amortissement enregistré à ce jour sous `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Enregistrer l'amortissement

Manager n'amortit pas automatiquement. C'est vous qui saisissez l'amortissement, en général une fois par an ou une fois par mois.

Activez l'onglet `Depreciation Entries`. Cliquez sur `New Depreciation Entry`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | Le dernier jour de la période |
| `Reference`, `Description` | Facultatif |
| Lignes | `Fixed asset` et `Amount` pour chaque immobilisation |

| Compte | Débit | Crédit |
|---|--:|--:|
| Immobilisations - Amortissement | 4,000.00 | |
| Immobilisations corporelles, amortissement cumulé (Camionnette de livraison) | | 4,000.00 |

Manager additionne ce que vous saisissez. Sous l'onglet `Fixed Assets`, cliquez sur le chiffre `Depreciation` d'une immobilisation pour voir toutes les entrées qui la concernent.

::: example Linéaire, mensuel
Une machine d'emballage coûte 10,500 et devrait durer 10 ans, soit 120 mois. Chaque mois, vous saisissez 10,500 ÷ 120 = 87.50.
:::

### Laisser Manager le calculer

`Reports` → `Depreciation Calculation Worksheet` calcule les montants pour vous.

1. Cliquez sur `New Report` et saisissez la période.
2. Pour chaque immobilisation, le rapport indique l'amortissement qu'il calcule, l'amortissement que vous avez déjà saisi pour la période, et la différence.
3. Cliquez sur `New Depreciation Entry` dans le rapport. Manager remplit une entrée d'amortissement avec les différences, datée du dernier jour de la période. Vérifiez les chiffres, modifiez ceux qui doivent l'être et cliquez sur `Create`.

La feuille de calcul utilise la méthode de l'**amortissement dégressif** : à chaque période, elle applique le `Depreciation rate` de l'immobilisation à la valeur comptable du début de période, au prorata du nombre de jours. Les immobilisations achetées en cours de période sont amorties à partir du jour de leur achat.

Deux choses à savoir :

- **Procédez dans l'ordre chronologique.** La feuille de calcul part de la valeur comptable de chaque immobilisation au premier jour de la période. Si l'amortissement d'une période antérieure n'a pas encore été saisi, cette valeur comptable est trop élevée, et le résultat aussi. Saisissez d'abord les périodes antérieures.
- **Le taux s'entend pour 365 jours.** L'amortissement d'une journée est le taux annuel ÷ 365 : une année bissextile donne donc un montant très légèrement supérieur à celui d'une année normale.

### Deux méthodes comparées

| Méthode | Dotation de chaque année | Profil |
|---|---|---|
| Linéaire | Coût × taux | La même chaque année, jusqu'à zéro |
| Dégressif | Valeur comptable × taux | Plus forte au début, plus faible ensuite, jamais tout à fait zéro |

<div data-widget="depreciation"></div>

Si vous utilisez la méthode linéaire, ou toute méthode imposée par vos règles fiscales, calculez les montants vous-même et saisissez-les dans l'entrée d'amortissement. La feuille de calcul est une commodité, pas une obligation.

## Lire l'onglet Immobilisations corporelles

| Colonne | Signification |
|---|---|
| `Acquisition cost` | Le total de ce que vous avez payé |
| `Depreciation` | L'amortissement cumulé |
| `Book value` | Le coût moins l'amortissement |
| `Status` | `Active` ou `Disposed` |

`Reports` → `Fixed Asset Summary` présente le coût, l'amortissement et la valeur comptable sur une période : c'est un registre des immobilisations.

## 4. Vendre ou mettre au rebut une immobilisation

Lorsqu'une immobilisation est vendue, mise au rebut, perdue ou donnée, sortez-la du bilan. Sinon, le coût et l'amortissement cumulé continuent de gonfler avec des biens que vous n'avez plus.

Procédez dans cet ordre :

1. **Enregistrez l'amortissement** jusqu'à la date de sortie, si telle est votre politique.
2. **Si vous l'avez vendue, enregistrez d'abord la vente.** Saisissez un reçu (ou une facture de vente, si l'acheteur paie plus tard) datée du jour de la sortie ou d'avant. Sur la ligne, choisissez le compte `Fixed assets, at cost`, puis l'immobilisation, et saisissez le prix de vente. Cela réduit la valeur pour laquelle l'immobilisation figure dans votre comptabilité.
3. **Marquez-la comme sortie.** Modifiez l'immobilisation, cochez `Disposed fixed asset`, saisissez la `Date of disposal` et cliquez sur `Update`.

À la date de sortie, Manager retire tout ce qui reste pour l'immobilisation dans `Fixed assets, at cost` et dans `Fixed assets, accumulated depreciation`, et porte la différence au compte de dépenses `Fixed assets - loss on disposal`. Pour utiliser un autre compte, choisissez-le dans le champ `Account` qui apparaît à côté de la date.

Comme le prix de vente a déjà été retranché de l'immobilisation, le montant qui arrive dans `Fixed assets - loss on disposal` est la valeur comptable moins le prix de vente : votre perte sur la vente. Si vous avez vendu au-dessus de la valeur comptable, c'est une dépense négative, c'est-à-dire un gain. Si vous avez mis l'immobilisation au rebut sans rien en tirer, c'est la valeur comptable tout entière.

::: example
La camionnette a coûté 20,000 et son amortissement cumulé est de 12,000 : sa valeur comptable est donc de 8,000. Vous la vendez 9,500.

Le reçu :

| Compte | Débit | Crédit |
|---|--:|--:|
| Encaisse | 9,500.00 | |
| Actifs immobilisés, coût d'acquisition (Camionnette de livraison) | | 9,500.00 |

La sortie, effectuée par Manager :

| Compte | Débit | Crédit |
|---|--:|--:|
| Immobilisations corporelles, amortissement cumulé (Camionnette de livraison) | 12,000.00 | |
| Actifs immobilisés, coût d'acquisition (Camionnette de livraison) | | 10,500.00 |
| Immobilisations - perte sur disposition | | 1,500.00 |

Un crédit de 1,500 dans un compte de dépenses : un gain de 1,500 sur la vente.
:::

::: warning Enregistrez la vente avant de cocher la case
Une immobilisation sortie ne peut plus être choisie dans de nouvelles transactions, et seuls les montants datés du jour de la sortie ou d'avant sont pris en compte dans la sortie. Si vous avez déjà sorti l'immobilisation, vous pouvez soit décocher la case, saisir la vente et la cocher de nouveau, soit enregistrer le reçu directement sur `Fixed assets - loss on disposal`. Le bénéfice est le même dans les deux cas.
:::

`Reports` → `Fixed Asset Summary` retrace toute l'histoire sur une période. Pour chaque immobilisation, les achats apparaissent sous `Acquisition cost`, une vente enregistrée comme ci-dessus sous `Consideration received`, et les montants retirés lors de la sortie sous `Profit (loss)`. Une vente enregistrée directement sur `Fixed assets - loss on disposal` n'apparaît pas dans ce rapport, car elle n'a pas été imputée à l'immobilisation.

Une immobilisation sortie reste sous l'onglet `Fixed Assets` avec le statut `Disposed`, et son historique est conservé.

## Déduire la totalité du coût la première année

Certaines règles fiscales vous permettent de déduire le coût total d'une immobilisation l'année de son achat. Créez tout de même l'immobilisation et enregistrez l'achat comme ci-dessus. Saisissez ensuite une entrée d'amortissement pour la totalité du coût. L'immobilisation reste dans votre registre avec une valeur comptable de zéro, et c'est bien ce qu'il faut : vous la possédez toujours, et si vous la vendez plus tard, le prix de vente est un gain.

Si ces règles exigent que l'immobilisation reste en service pendant un certain nombre d'années, suivez-le avec des [champs personnalisés](/customize/custom-fields/) sur les immobilisations corporelles, par exemple la date de mise en service, la méthode utilisée et la date de fin de la période. Affichés en colonnes, ils font de l'onglet `Fixed Assets` un registre que vous pouvez consulter avant de sortir quoi que ce soit.

## Biens de faible valeur

La plupart des entreprises fixent un seuil au-dessous duquel un achat est simplement une dépense, même s'il dure des années : une agrafeuse, une chaise. Vos règles fiscales fixent peut-être ce seuil pour vous.
