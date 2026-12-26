---
title: "Factures de vente"
description: "Créez une facture, comprenez chaque option du formulaire et lisez les statuts des factures."
sourceHash: "dc61139d94e2"
---
Une facture de vente indique à un client ce qu'il vous doit et pour quelle date. Dans votre comptabilité, elle fait deux choses à sa date d'émission : elle enregistre le revenu, et elle enregistre que le client vous doit de l'argent.

::: note Payé sur-le-champ ? Vous n'avez pas besoin de facture
Une facture est destinée à un client qui paie plus tard. Si le client paie au moment de la vente, enregistrez plutôt un reçu et choisissez sur sa ligne votre compte de ventes ou l'item : voir [Une vente au comptant](/banking/receipts-and-payments/#a-cash-sale). L'exception est une vente avec retenue à la source, qui doit être une facture même si elle est payée immédiatement.
:::

Activez `Customers` et `Sales Invoices` à l'aide de `Customize`.

## Créer une facture

Ouvrez `Sales Invoices` et cliquez sur `New Sales Invoice`.

### Le haut du formulaire

| Champ | Ce qu'il faut saisir |
|---|---|
| `Issue date` | La date de la facture. Le revenu est compté à partir de cette date |
| `Due date` | `Immediate`, `Net` suivi d'un nombre de jours après la date d'émission, ou `By` suivi d'une date fixe |
| `Reference` | Le numéro de la facture. Cochez `Automatic reference` et Manager utilise le numéro qui suit le plus élevé déjà utilisé. Seuls les chiffres des références existantes sont lus ; évitez donc les préfixes tels que INV- avec la numérotation automatique : voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Le client que vous facturez. Ses conditions de paiement et son adresse de facturation sont reprises |
| `Sales Quote`, `Sales Order` | Liens facultatifs vers le devis ou la commande à l'origine de cette facture. Affichés une fois le client choisi |
| `Billing address` | Reprise de la fiche du client. Vous pouvez la modifier pour cette facture |
| `Exchange rate` | Uniquement pour les clients dans une devise étrangère |
| `Description` | Intitulé facultatif pour l'ensemble de la facture |

### Les lignes

| Colonne | Ce qu'il faut saisir |
|---|---|
| `Item` | Un item d'inventaire, un item hors-inventaire ou un assemblage d'items. En choisir un remplit la description, le prix, le compte et le code de taxation |
| `Account` | Le compte de revenus de la ligne. Rempli si vous avez choisi un item |
| `Description` | Ce que vous facturez |
| `Qty` | La quantité |
| `Unit price` | Le prix à l'unité |
| `Discount` | Affichée si vous activez la colonne des remises. Un pourcentage ou un montant |
| `Tax Code` | Affichée dès que vous avez des codes de taxation |
| `Project`, `Division` | Affichées si vous les utilisez |

Total de la ligne = `Qty` × `Unit price` − `Discount`. Cliquez sur `Add line` pour en ajouter d'autres.

Une remise saisie dans la colonne `Discount` n'est pas comptabilisée sur un compte à part. Elle réduit la ligne, de sorte qu'un revenu moins élevé est enregistré, exactement comme si vous aviez saisi un prix plus bas. Si vous voulez que les remises accordées apparaissent comme un chiffre dans vos comptes, ajoutez plutôt une ligne distincte : choisissez un compte tel que « Remises accordées », décrivez la remise et saisissez-la sous forme de valeur négative dans `Unit price`.

Vous n'avez pas besoin d'items. Pour une entreprise simple, saisissez une description, choisissez votre compte de ventes et indiquez un prix. Les items évitent de la saisie lorsque vous vendez régulièrement les mêmes choses : voir [Items hors-inventaire](#non-inventory-items) plus bas.

### Les options

Sous les lignes se trouve une liste de cases à cocher. Chacune active une fonction pour cette facture.

| Option | À quoi elle sert |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Affiche ces colonnes |
| `Amounts are tax inclusive` | Les prix que vous avez saisis comprennent déjà la taxe. Si la case est décochée, la taxe s'ajoute au prix |
| `Rounding` | Arrondit le total de la facture. La différence va sur le compte `Rounding expense` |
| `Withholding tax` | Pour les clients qui doivent retenir une taxe lorsqu'ils vous paient. Voir [Retenue à la source](/tax/withholding-tax/) |
| `Early payment discount` | Propose un escompte en cas de paiement dans un certain nombre de jours |
| `Late payment fees` | Facture un pourcentage mensuel en cas de paiement tardif. Voir [Frais de retard et escomptes pour paiement anticipé](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Pour les factures en devise étrangère, imprime aussi le total dans votre propre devise |
| `Custom title` | Remplace le mot « Facture » en haut du document, par exemple par « Facture fiscale » |
| `Custom theme` | Utilise une autre mise en page. Voir [Thèmes et pieds de page](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Les retire de la facture imprimée |
| `Show item images`, `Show tax amount column` | Les ajoute à la facture imprimée |
| `Also acts as delivery note` | Pour les factures comportant des items d'inventaire : les marchandises sortent de votre stock avec cette facture. Voir [Les quantités suivies par Manager](/inventory/quantities/) |
| `Footers` | Du texte en bas du document, par exemple vos coordonnées bancaires |
| `Closed invoice` | Sur les factures existantes. Masque la facture dans les listes où vous choisissez une facture |

Cliquez sur `Create`. Vous voyez la facture terminée.

::: tip Réglez-le une fois pour toutes
Si vous cochez les mêmes options sur chaque facture, définissez-les comme valeurs par défaut. Dans la liste `Sales Invoices`, cliquez sur `Form Defaults`, remplissez le formulaire tel qu'une nouvelle facture doit se présenter au départ, puis cliquez sur `Update`. La numérotation automatique, les conditions de paiement et les pieds de page sont les réglages les plus courants. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).
:::

## Partir d'un document existant

Vous avez rarement besoin de saisir une facture de zéro.

| Point de départ | Comment faire |
|---|---|
| Une facture antérieure pour la même chose | Ouvrez-la et cliquez sur `Clone` |
| Un devis, une commande ou un bon de livraison | Ouvrez-le, puis `Copy to` → `New Sales Invoice`. Voir [Devis et commandes](/sales/quotes-and-orders/) |
| Une facture d'achat pour des marchandises que vous revendez | Ouvrez-la, puis `Copy to` → `New Sales Invoice`. Les lignes sont reprises à vos prix de vente. Choisissez le client |
| Du temps et des dépenses facturables | Depuis la colonne `Uninvoiced` de l'onglet `Customers`. Voir [Temps et dépenses facturables](/sales/billable-time/) |

::: tip Mettre à jour un ancien prix
Une facture dupliquée ou copiée reprend les prix du document dont elle provient. Si vous avez changé le prix d'un item depuis, videz le champ `Item` sur la ligne et choisissez de nouveau le même item. Manager remplit le prix actuel de l'item, ainsi que sa description, sa quantité et son code de taxation habituels ; vérifiez-les donc ensuite. Cela fonctionne sur tous les formulaires qui comportent des items.
:::

## L'envoyer

Depuis l'écran d'affichage de la facture :

- `Print` l'imprime.
- `PDF` la télécharge.
- `Email` l'envoie en pièce jointe PDF, une fois le [courriel](/customize/email/) configuré.

## Effet de la facture sur vos comptes

Une facture de 1,000 plus 10 % de taxe :

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir (le client) | 1,100.00 | |
| Ventes | | 1,000.00 |
| Taxe à payer | | 100.00 |

Si les lignes contiennent des items d'inventaire, le coût de ces marchandises passe de `Inventory on hand` à `Inventory - cost` à la même date. Voir [Coût de l'inventaire](/inventory/costing/).

## Statuts

La colonne `Status` vous indique où en est chaque facture.

| Statut | Signification |
|---|---|
| `Coming due` | Impayée, et la date d'échéance n'est pas dépassée |
| `Overdue` | Impayée, et la date d'échéance est dépassée |
| `Paid in full` | Il ne reste rien à payer |
| `Overpaid` | Les sommes reçues pour cette facture dépassent son total |

`Balance due` indique ce qui reste impayé. Cliquez dessus pour voir les paiements et les crédits imputés à la facture. `Days to Due Date` et `Days overdue` vous aident à trier par urgence.

L'enregistrement des paiements est traité dans [Se faire payer](/sales/getting-paid/).

## Modifier ou annuler une facture

- **Une erreur, avant que le client n'y ait donné suite :** utilisez `Edit` sur la facture et corrigez-la.
- **Le client l'a déjà reçue :** laissez la facture telle quelle et émettez une [note de crédit](/sales/credit-notes/), afin que votre comptabilité et la sienne montrent les mêmes documents.
- **Créée par erreur :** `Edit`, puis `Delete`. Une facture à laquelle un paiement est imputé ne peut pas être supprimée tant que ce paiement n'a pas été modifié.

Si la facture est datée d'une période verrouillée, voir [Date de verrouillage](/accountants/lock-date/).

## Items hors-inventaire

Si vous facturez régulièrement les mêmes services, créez-les une fois sous `Settings` → `Non-inventory Items`. Chacun a un nom, une description par défaut, un prix de vente, un compte de revenus et un code de taxation. Choisir l'item sur une ligne remplit tous ces éléments.

Un item hors-inventaire n'a ni quantité en stock ni coût. Pour les marchandises que vous tenez en stock, utilisez des [items d'inventaire](/inventory/basics/).

## Factures qui se répètent

Pour un client à qui vous facturez le même montant chaque mois, créez une facture de ventes récurrente sous `Settings` → `Recurring Transactions`, ou ouvrez une facture existante et utilisez `Copy to` → `New Recurring Sales Invoice`. Voir [Transactions récurrentes](/customize/recurring-transactions/).

## Rapports utiles

| Rapport | Ce qu'il montre |
|---|---|
| `Aged Receivables` | Les factures impayées par ancienneté |
| `Sales Invoice Totals by Customer` | À qui vous avez le plus vendu sur une période |
| `Sales Invoice Totals by Item` | Ce que vous avez le plus vendu |
| `Sales Invoice Totals by Custom Field` | Les ventes regroupées selon un champ que vous avez défini, par exemple le vendeur |

Les trois rapports de totaux ne comptent que les factures de vente. Une vente enregistrée comme un reçu sans facture n'y figure pas ; leurs totaux peuvent donc être inférieurs à ceux de vos comptes de ventes.

`Sales Invoice Totals by Custom Field` peut regrouper selon un champ personnalisé de la facture, de la ligne de facture, du client, de l'item d'inventaire ou de l'item hors-inventaire. Cela répond à la plupart des questions : ventes par vendeur (un champ de la facture), par pays (un champ du client), par marque (un champ de l'item). Les ventes pour lesquelles le champ est vide sont exclues du rapport. Voir [Champs personnalisés](/customize/custom-fields/).
