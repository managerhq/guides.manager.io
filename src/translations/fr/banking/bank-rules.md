---
title: "Règles bancaires"
description: "Apprenez à Manager à catégoriser pour vous les transactions bancaires importées, en repérant des mots dans leur description."
sourceHash: "aab639849be3"
---
Une règle bancaire dit : « quand une transaction importée ressemble à ceci, catégorisez-la comme cela ». Après quelques mois passés à créer des règles, la plus grande partie de chaque import se catégorise toute seule.

Les règles ne s'appliquent qu'aux transactions importées et non catégorisées. Elles ne modifient jamais les transactions que vous avez saisies à la main ou que vous avez déjà catégorisées.

## Créer une règle

Le plus simple est de partir de la liste des transactions non catégorisées : à côté d'une transaction à laquelle aucune règle ne correspond, utilisez le bouton pour créer une règle. Manager remplit la description pour vous.

Vous pouvez aussi aller dans `Settings` → `Bank Rules`. Il y a deux listes : `Receipt Rules` pour les entrées d'argent et `Payment Rules` pour les sorties d'argent. Cliquez sur `New Receipt Rule` ou sur `New Payment Rule`.

### Les conditions

Toutes les conditions doivent être remplies pour que la règle s'applique.

| Condition | Signification |
|---|---|
| `If bank account is:` | La règle ne s'applique qu'à ce compte. Laissez vide pour n'importe quel compte |
| `... and amount is` | `Any amount`, `Exactly`, `More than` ou `Less than`, suivi d'un chiffre |
| `... and description contains` | Un ou plusieurs mots ou expressions. La description de la transaction doit les contenir tous. Les majuscules et les minuscules n'ont pas d'importance |

Une règle a besoin d'au moins un mot de description. Une règle qui n'en a aucun ne s'applique jamais.

### Le résultat

| Champ | Signification |
|---|---|
| `Paid by` ou `Payee` | Le client, le fournisseur ou un autre nom à indiquer sur la transaction |
| Lignes | Une ou plusieurs lignes, chacune avec un `Account` ou un `Item` et, si vous le souhaitez, `Description`, `Tax Code` et `Division` |

Pour ventiler une transaction, ajoutez plusieurs lignes. Chaque ligne reçoit soit un `Exact amount`, soit un `Percentage`. Les pourcentages s'appliquent à ce qui reste une fois les montants exacts déduits.

## Exemples

**Le loyer versé à un propriétaire**

- La description contient : `ACME PROPERTY`
- Ligne : compte `Rent`

**Les frais bancaires, qui sont toujours faibles**

- La description contient : `FEE`
- Le montant est : `Less than` 50
- Ligne : compte `Bank charges`

**Une facture de téléphone dont 30 % sont à usage privé**

- La description contient : `TELCO MOBILE`
- Ligne 1 : compte `Telephone`, `Percentage` 70
- Ligne 2 : compte `Capital Accounts` → le propriétaire → retraits, `Percentage` 30

**Un client régulier qui paie par virement**

- La description contient : `BLUE HARBOUR CAFE`
- Payé par : le client Blue Harbour Café
- Ligne : compte `Accounts receivable` → Blue Harbour Café

Manager affecte alors l'argent à la plus ancienne facture impayée de ce client. Voir [Se faire payer](/sales/getting-paid/).

## Quand plusieurs règles correspondent

Manager utilise la plus précise : la règle dont les mots de description sont, au total, les plus longs. Ainsi, une règle pour `FUEL STATION MAIN ST` l'emporte sur une règle pour `FUEL`.

## Appliquer les règles

1. Dans `Bank and Cash Accounts`, cliquez sur le nombre affiché sous `Uncategorized Receipts` ou `Uncategorized Payments`.
2. Les lignes auxquelles une règle correspond affichent le compte proposé.
3. Si une proposition est fausse parce que la règle est fausse, cliquez sur `Edit Bank Rule` sur la ligne et corrigez la règle.
4. Cochez les lignes avec lesquelles vous êtes d'accord, ou cochez-les toutes.
5. Cliquez sur `Batch Update`.

Les transactions que vous catégorisez à la main avec `Edit` quittent la liste aussitôt. Ce que vous cochez se limite donc normalement à ce que les règles ont reconnu.

## Conseils pour de bonnes règles

- **Utilisez le texte le plus court qui soit unique.** Les descriptions des banques contiennent souvent des dates et des numéros de référence qui changent. Faites correspondre `NETFLIX`, et non `NETFLIX.COM 0412 REF 88213`.
- **Utilisez la condition sur le montant pour distinguer** deux choses provenant du même bénéficiaire, par exemple un abonnement mensuel et un abonnement annuel.
- **Mettez le nom dans la règle.** Les transactions importées arrivent sans client ni fournisseur. Une règle est le moyen le plus simple de remplir `Paid by` ou `Payee`.
- **Laissez de côté les opérations ponctuelles.** Une transaction qui ne se reproduira pas se catégorise plus vite avec `Edit` qu'avec une règle que vous n'utiliserez jamais deux fois.
- **Vérifiez les propositions avant de les appliquer.** Une règle qui reconnaît `SHELL` reconnaîtra aussi « SHELLEY CONSULTING ».
- **Faites le ménage.** Marquez comme inactives les règles des fournisseurs auxquels vous ne faites plus appel.
