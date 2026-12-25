---
title: "Rapprochement bancaire"
description: "Prouvez que vos écritures concordent avec le relevé bancaire, et trouvez l'écart lorsque ce n'est pas le cas."
sourceHash: "27eb22e19144"
---
Faire un rapprochement, c'est vérifier que le solde dans Manager concorde avec le solde de votre relevé bancaire à la même date. Cela permet de repérer les transactions manquantes, les doublons, les montants erronés et les transactions placées dans le mauvais compte. Faites-le pour chaque compte, chaque fois qu'un relevé arrive.

## Le principe

Vos livres et les écritures de la banque décrivent le même compte, à une différence près : **le moment**. Vous enregistrez un paiement le jour où vous le faites. La banque l'enregistre le jour où il est traité.

Manager gère cela grâce à la date de compensation de chaque transaction (voir [Comptes bancaires et de trésorerie](/banking/bank-accounts/)) :

- **Solde disponible à une date** = tout ce que la banque avait traité à cette date. C'est le chiffre qui doit être égal à celui du relevé.
- Les transactions **en attente** figurent dans vos livres mais pas encore sur un relevé.

Exercez-vous sur l'exemple ci-dessous. Au départ, il y a une erreur dans les livres. Une fois que vous l'avez corrigée, utilisez le bouton « + Ajouter » en haut pour essayer un montant mal saisi, puis un chèque que la banque n'a pas encore traité.

<div data-widget="reconciliation"></div>

## Rapprocher un compte

Activez l'onglet `Bank Reconciliations` avec `Customize`.

1. Ouvrez `Bank Reconciliations` et cliquez sur `New Bank Reconciliation`.
2. Saisissez :
   - `Date` : la date de clôture du relevé bancaire.
   - `Bank account` : le compte.
   - `Statement balance` : le solde de clôture imprimé sur le relevé.
3. Cliquez sur `Create`.

Manager compare le solde du relevé avec le total de toutes les transactions du compte qui étaient compensées à cette date ou avant.

| `Status` | Signification |
|---|---|
| `Reconciled` | Les deux concordent. Vous avez terminé |
| `Not reconciled` | Ils diffèrent. La colonne `Discrepancy` indique de combien |

Il n'y a pas de pointage ligne par ligne. Si les totaux concordent à la date du relevé, le compte est rapproché.

Cliquez sur `View` sur un rapprochement pour voir le détail du calcul, que vous pouvez imprimer pour vos archives :

| Ligne | Signification |
|---|---|
| `Closing balance as per bank statement` | Le chiffre que vous avez saisi |
| `Pending deposit`, `Pending withdrawal` | Une ligne pour chaque transaction figurant dans vos livres à cette date et que la banque n'avait pas encore traitée |
| `Adjusted closing balance as per bank statement` | Le solde du relevé après prise en compte de ces éléments en attente |
| `Closing balance as per balance sheet` | Le solde du compte dans vos livres à cette date |
| `Discrepancy` | La différence entre les deux dernières lignes. Zéro lorsque le compte est rapproché |

## Trouver un écart

Cliquez sur le montant de la colonne `Discrepancy`. Manager vous guide dans la vérification :

1. Il affiche le solde de clôture que vous avez saisi, ainsi que celui du rapprochement précédent s'il y en a un. Assurez-vous de les avoir saisis correctement.
2. Il dresse la liste des transactions encore en attente. Vérifiez si certaines d'entre elles étaient en réalité arrivées à la banque à la date du relevé. Si c'est le cas, cliquez sur `Edit` et saisissez la date de compensation.
3. Il dresse la liste des transactions compensées depuis le rapprochement précédent, avec les boutons `New Receipt` et `New Payment` pour les lignes manquantes. Le mouvement net de ces transactions doit être égal à la différence entre les deux soldes de clôture.

Comparez la liste avec le relevé.

| Ce que vous trouvez | Correction |
|---|---|
| Une ligne du relevé qui n'est pas dans Manager | Saisissez le reçu ou le paiement manquant. Les frais bancaires et les intérêts sont les suspects habituels |
| Une transaction dans Manager qui n'est pas sur le relevé | Si elle n'est pas encore arrivée à la banque, modifiez-la et réglez `Cleared` sur `On a later date` sans date, pour qu'elle soit en attente. Si elle ne devrait pas exister, supprimez-la |
| La même transaction deux fois | Supprimez-en une |
| Un montant différent | Corrigez le montant dans Manager |
| Bon montant, mauvais compte | Modifiez la transaction et choisissez le bon compte bancaire |
| Une date de compensation postérieure à la date du relevé, ou antérieure, alors que le relevé dit le contraire | Corrigez la date de compensation |

Astuces utiles :

- **L'écart est égal au montant d'une transaction :** cette transaction manque ou figure en double.
- **L'écart est le double du montant d'une transaction :** un reçu a été saisi comme un paiement, ou l'inverse.
- **L'écart est divisible par 9 :** deux chiffres ont été inversés, par exemple 540 saisi à la place de 450.
- **La liste est longue :** Manager propose de saisir un solde de clôture pour une date située au milieu de la période. Relevez le solde de ce jour-là sur votre relevé et saisissez-le. La moitié qui concorde est désormais rapprochée, et vous ne vérifiez que l'autre moitié. Recommencez, et vous n'avez bientôt plus que quelques jours à examiner au lieu d'un mois.
- **L'écart existe depuis un relevé antérieur :** rapprochez d'abord la date antérieure. Avancez à partir de la dernière date qui a pu être rapprochée.

Une fois la cause corrigée, le statut passe de lui-même à `Reconciled`. Vous n'avez pas besoin de modifier le rapprochement.

## Chèques et dépôts en circulation

Un chèque émis le 28 juin et traité par la banque le 3 juillet est correct aux deux endroits :

- Dans vos livres, l'argent est sorti le 28 juin. Le compte de résultat de juin et le bilan au 30 juin en tiennent compte.
- Sur le relevé du 30 juin, il n'apparaît pas. Sa date de compensation est le 3 juillet, donc le rapprochement du 30 juin le laisse de côté.

C'est pourquoi `Can have pending transactions` doit être coché sur le compte : cela donne à chaque transaction une date de compensation distincte de sa propre date.

## À quelle fréquence

Au moins une fois par mois, pour chaque compte bancaire et chaque carte de crédit. Si vous importez les relevés chaque semaine, comparer `Cleared balance` avec le solde de la banque prend quelques secondes à chaque fois.

## Après le rapprochement

L'onglet `Bank and Cash Accounts` affiche la date dans `Last Bank Reconciliation`. Lorsqu'une période entière est rapprochée et vérifiée, pensez à définir la [date de verrouillage](/accountants/lock-date/).
