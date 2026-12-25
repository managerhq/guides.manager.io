---
title: "L'onglet Sommaire"
description: "Comment lire le premier écran de chaque entreprise, régler la période qu'il couvre et s'en servir pour repérer les problèmes."
sourceHash: "8e867a6b164a"
---
`Summary` est le premier onglet de chaque entreprise. Il présente côte à côte vos deux principaux états financiers, toujours à jour :

| À gauche : `Balance Sheet` | À droite : `Profit and Loss Statement` |
|---|---|
| Ce que l'entreprise possède et ce qu'elle doit | Ce qu'elle a gagné et dépensé |
| `Assets`, `Liabilities`, `Equity` | Revenus, dépenses, `Net profit (loss)` |
| Une situation à une date | Un total sur une période |

Les comptes et leur ordre viennent de votre [liste des comptes](/accountants/chart-of-accounts/).

## Comment le lire

Commencez par cinq chiffres.

| Regardez | Ce que cela vous dit |
|---|---|
| `Net profit (loss)` | Si l'entreprise a gagné ou perdu de l'argent sur la période |
| `Cash & cash equivalents` | Combien d'argent vous avez |
| `Accounts receivable` | Combien les clients vous doivent |
| `Accounts payable` | Combien vous devez aux fournisseurs |
| Le total de `Equity` | Ce qui resterait aux propriétaires si tout était vendu et toutes les dettes payées, à la valeur comptable |

Deux vérifications pour savoir si la comptabilité est en ordre :

- Actifs = Passifs + Capitaux propres. C'est toujours vrai dans Manager.
- Il n'y a pas de ligne `Suspense`. S'il y en a une, quelque chose est inachevé : voir [Le compte d'attente](/accountants/suspense/).

Si ces mots sont nouveaux pour vous, lisez [La comptabilité en dix minutes](/concepts/the-big-picture/).

## Chaque chiffre est un lien

Cliquez sur n'importe quel solde pour voir de quoi il se compose.

- `Accounts receivable` → la liste des clients qui ont un solde → les factures et les paiements d'un client → le document.
- Un compte de dépenses → toutes les transactions qui y sont imputées.
- `Retained earnings` → les écritures de revenus et de dépenses qui le composent.

Le bouton `Transactions` affiche la liste de toutes les écritures de l'entreprise.

## Régler la période

Une nouvelle entreprise affiche tout ce qui a été saisi depuis le début. Cela convient pour la première année. Ensuite, le côté compte de résultat montrerait toutes les années additionnées ; vous réglez donc une période.

1. Dans l'onglet `Summary`, cliquez sur `Edit`, à côté du titre.
2. Cochez `Show balances for specified period`.
3. Renseignez `From` : le premier jour de votre exercice en cours.
4. Laissez `To` sur aujourd'hui, ou choisissez une date. Avec aujourd'hui, l'écran est toujours à jour, et les transactions datées dans le futur sont laissées de côté jusqu'à ce que leur jour arrive.
5. Cliquez sur `Update`.

Le bilan est alors présenté à la date `To`, et le compte de résultat couvre la période de `From` à `To`.

Au début de chaque exercice, revenez ici et avancez la date `From`. C'est tout ce qu'il faut faire pour commencer une nouvelle année dans Manager : voir [Fin d'exercice](/accountants/year-end/).

::: tip Vous venez d'un autre système ?
Si vous avez saisi d'anciennes factures impayées datées d'avant votre date de démarrage, réglez la période tout de suite. Sinon, les revenus de ces anciennes factures sont compris dans le bénéfice affiché.
:::

## Autres options du formulaire Modifier

| Option | Ce qu'elle fait |
|---|---|
| `Show balances on cash basis` | Laisse de côté les factures impayées, de sorte que les revenus et les dépenses comptent au moment du paiement. Pour l'affichage seulement. Voir [Le bénéfice n'est pas la trésorerie](/concepts/profit-vs-cash/) |
| `Show account codes` | Affiche le code de chaque compte à côté de son nom |
| `Exclude zero balances` | Masque les comptes qui ne contiennent rien |
| `Groups to collapse` | Affiche chacun des groupes choisis sur une seule ligne, pour un écran plus court |

## Bénéfices non distribués et profit net

Le compte `Retained earnings`, à gauche, comprend déjà le montant `Net profit (loss)` affiché à droite. Le bénéfice appartient aux propriétaires, il fait donc partie des capitaux propres dès qu'il est gagné. Manager n'a aucune étape qui le « transfère » à la clôture de l'exercice.

## Le Sommaire n'est pas un rapport à envoyer

C'est un écran de travail. Pour un état à imprimer, à envoyer par courriel ou à remettre à une banque, utilisez l'onglet `Reports` : voir [États financiers](/reports/financial-statements/).

## Masquer les chiffres

Deux petites icônes, vers le haut de la zone de travail, sont utiles quand quelqu'un regarde par-dessus votre épaule ou quand vous partagez votre écran : l'une replie la liste des onglets, l'autre dissimule les chiffres financiers.
