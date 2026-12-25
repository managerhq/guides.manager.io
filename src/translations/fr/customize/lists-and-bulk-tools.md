---
title: "Listes et outils de traitement en lot"
description: "Choisissez les colonnes, définissez des valeurs par défaut pour les nouveaux enregistrements, exportez vers un tableur et créez, modifiez ou supprimez de nombreux enregistrements à la fois."
sourceHash: "38eaa623057d"
---
Quatre petits boutons, en bas à droite de chaque liste, rendent de grands services : `Edit columns`, `Form Defaults`, `Batch Operations` et `Copy to clipboard`.

## Modifier les colonnes

Chaque liste peut afficher beaucoup plus de colonnes qu'elle n'en montre au départ.

1. Cliquez sur `Edit columns`.
2. Cochez les colonnes à afficher. Faites-les glisser pour changer leur ordre.
3. Cliquez sur `Update`.

Les champs personnalisés sont proposés comme colonnes. Il en va de même d'une colonne `Timestamp`, qui indique quand chaque enregistrement a été modifié pour la dernière fois.

Le choix est enregistré pour cet onglet.

## Rechercher

La zone `Search` masque les lignes qui ne contiennent pas ce que vous tapez. Elle cherche dans le texte de toutes les colonnes affichées : noms, références, descriptions, montants. Une ligne sous la liste vous indique combien de lignes sont masquées, avec un lien pour effacer la recherche.

Comment la recherche fonctionne :

- Tapez plusieurs mots pour affiner le résultat. Une ligne doit les contenir tous, dans n'importe quel ordre : « bob ware » et « ware bob » trouvent tous deux « Bob's Hardware ».
- Les parties de mots sont trouvées, et les majuscules et minuscules ne font aucune différence.
- Les nombres et les dates sont comparés comme du texte. « 55 » trouve la facture 55, mais aussi un solde de 1,550.00.
- Les guillemets n'ont pas de rôle particulier. Ne les tapez pas.
- La recherche porte sur toute la liste, pas seulement sur la page où vous vous trouvez.
- Seules les colonnes affichées sont parcourues. Pour chercher d'après autre chose, ajoutez d'abord la colonne correspondante avec `Edit columns`.
- Les totaux des colonnes, en bas, deviennent le total des lignes trouvées.

::: example
Un client vous interroge sur un achat fait au début de 2015. Dans `Sales Invoices`, cherchez à la fois son nom et « 2015 » pour ne voir que ces factures.
:::

## Trier

Cliquez sur un en-tête de colonne pour trier la liste d'après cette colonne. Cliquez de nouveau pour inverser l'ordre.

Le tri et la recherche se combinent : triez d'abord puis cherchez, ou l'inverse, et les deux restent en vigueur. `Copy to clipboard` et les opérations par lots utilisent la liste telle que vous l'avez réduite.

## Passer d'un enregistrement à l'autre

Quand vous ouvrez un enregistrement avec `View` depuis une liste, des flèches en haut à droite de l'écran de consultation vous mènent au premier enregistrement de cette liste, au précédent, au suivant et au dernier, sans que vous ayez à y revenir. Entre les flèches, vous voyez où vous en êtes, par exemple 5 / 51.

Les flèches suivent la liste telle qu'elle était quand vous l'avez quittée, y compris votre recherche et votre ordre de tri. Cherchez un client dans `Sales Invoices`, ouvrez la première facture et parcourez uniquement les factures de ce client.

Pour des filtres plus précis, utilisez une [requête avancée](/reports/custom-reports/).

## Champs par défaut

`Form Defaults` définit le contenu de départ d'un nouvel enregistrement de cet onglet. Cliquez dessus, remplissez le formulaire tel qu'un nouvel enregistrement doit se présenter, puis cliquez sur `Update`. `Reset` efface les valeurs par défaut.

Les valeurs par défaut les plus utiles :

| Onglet | Valeur par défaut |
|---|---|
| `Sales Invoices` | `Automatic reference` cochée ; votre délai habituel dans `Due date` ; un pied de page avec les modalités de paiement ; `Also acts as delivery note` si vous n'utilisez pas les bons de livraison |
| `Purchase Invoices` | `Also acts as goods receipt` si vous n'utilisez pas les réceptions de marchandises |
| `Sales Quotes` | `Automatic reference` ; le nombre de jours dans `Valid for` |
| `Receipts`, `Payments` | Votre compte bancaire principal |
| Tout document | Un `Custom theme` ; des valeurs pour les champs personnalisés |

Les valeurs par défaut ne concernent que les nouveaux enregistrements. Pour modifier ceux qui existent, utilisez `Batch Update`.

À savoir :

- `Form Defaults` se trouve sur les listes d'enregistrements comme sur celles de documents : `Customers`, `Suppliers`, `Inventory Items`, etc.
- Une date ne peut pas être une valeur par défaut. Les nouveaux enregistrements commencent à la date du jour.
- `Clone` et `Copy to` reprennent le contenu du document d'origine, qui prend alors la place des valeurs par défaut.

### Numéros de référence

Le champ `Reference` d'un document accepte n'importe quel texte : votre propre numéro, un numéro de chèque, le numéro de facture du fournisseur. Si vous cochez plutôt `Automatic reference`, Manager inscrit le numéro quand vous cliquez sur `Create`.

Le numéro automatique est supérieur d'une unité au plus grand numéro déjà utilisé sur ce type de document. Pour trouver le plus grand, Manager ne regarde que les chiffres de chaque référence existante et ignore les lettres et la ponctuation.

::: warning Préfixes et numéros automatiques ne font pas bon ménage
Si votre dernière facture a été saisie sous la forme « INV2018-45 », Manager lit 201845, et le prochain numéro automatique est 201846. Utilisez de simples nombres sur tout type de document que vous numérotez automatiquement.
:::

Chaque type de document a sa propre série. Vous pouvez numéroter automatiquement les factures de vente et continuer de saisir les numéros des fournisseurs sur les factures d'achat.

Pour faire commencer une série à un numéro précis, tapez ce numéro sur le premier document et cochez `Automatic reference` à partir du deuxième.

## Copier dans le presse-papiers

`Copy to clipboard` copie la liste telle qu'elle est affichée, avec vos colonnes, votre recherche et votre tri, pour que vous puissiez la coller dans un tableur. C'est ainsi que vous exportez depuis Manager. Cela fonctionne sur toutes les listes et tous les rapports.

## Opérations par lots

La liste déroulante `Batch Operations` propose :

| Opération | Ce qu'elle fait |
|---|---|
| `Batch Create` | Crée de nombreux enregistrements à partir de lignes d'un tableur |
| `Batch Update` | Modifie de nombreux enregistrements existants à partir de lignes d'un tableur |
| `Batch Recode` | Donne la même valeur à un champ sur de nombreux enregistrements. Pour déplacer des lignes de reçus et de paiements vers un autre compte, voir `Find & recode` dans [Reçus et paiements](/banking/receipts-and-payments/) |
| `Batch Delete` | Supprime les enregistrements que vous cochez |
| `Batch View` | Affiche de nombreux documents sur une seule page, pour l'impression |

::: warning Sauvegardez d'abord
Les opérations par lots modifient beaucoup de choses d'un coup et aucune commande ne permet de tout annuler. Faites une [sauvegarde](/admin/backup/) avant un lot important.
:::

### Création en lot

Utilisez-la pour importer des clients, des fournisseurs, des items d'inventaire, des factures d'ouverture ou toute autre chose que vous avez dans un tableur.

1. Dans l'onglet, choisissez `Batch Operations` → `Batch Create`.
2. Cliquez sur `Copy to clipboard`. Vous copiez ainsi les **en-têtes de colonnes** que Manager attend.
3. Collez dans un tableur. Vous obtenez un en-tête par champ.
4. Remplissez une ligne par enregistrement. Laissez vides les colonnes dont vous n'avez pas besoin.
5. Sélectionnez les en-têtes et vos lignes, copiez-les et collez-les dans la zone prévue dans Manager.
6. Cliquez sur `Next`. Manager montre ce qu'il a compris.
7. Vérifiez, puis cliquez sur `Batch Create`.

Conseils :

- Quand une colonne renvoie à un autre enregistrement, par exemple le client d'une facture, vous pouvez taper le **nom ou le code** de cet enregistrement.
- Vous ne savez pas ce qu'une colonne attend ? Créez un enregistrement à la main en remplissant tout, puis ouvrez `Batch Update` et copiez-le. Cette ligne est votre modèle.
- Gardez la ligne d'en-têtes exactement telle que Manager l'a fournie.
- Essayez d'abord avec trois lignes.
- Les dates et les nombres doivent être au format défini sous `Settings` → `Date & Number Format`.

### Mise à jour en lot

Le même aller-retour, à partir de données existantes.

1. Choisissez `Batch Update`. Réduisez d'abord la liste avec `Search` ou une requête avancée si vous ne voulez que certains enregistrements.
2. `Copy to clipboard` copie les enregistrements avec tous leurs champs, y compris une colonne de clé qui identifie chaque enregistrement.
3. Collez dans un tableur et modifiez ce qu'il faut. **Ne modifiez pas et ne supprimez pas la colonne de clé**, et gardez toutes les autres colonnes, même celles que vous ne modifiez pas. Vous pouvez supprimer les lignes que vous ne voulez pas modifier.
4. Copiez et collez le tout dans Manager, cliquez sur `Next`, vérifiez, puis cliquez sur `Batch Update`.

Usages courants : de nouveaux prix de vente pour tous les items ; un compte de contrôle pour de nombreux clients ; cocher `Also acts as delivery note` sur toutes les factures passées.

`Batch Update` ne peut pas ajouter d'enregistrements, car une nouvelle ligne n'a pas de clé. Utilisez `Batch Create` pour cela.

### Recodage en lot

Donne une même valeur à un champ sur tous les enregistrements que vous sélectionnez. Usage courant : déplacer des transactions d'un compte à un autre quand vous fusionnez deux comptes.

### Suppression en lot

Cochez les enregistrements et confirmez. Les enregistrements protégés par la [date de verrouillage](/accountants/lock-date/) et ceux dont dépendent d'autres enregistrements ne peuvent pas être supprimés.

Usages courants : retirer un relevé bancaire importé deux fois ou dans le mauvais compte, et éliminer des enregistrements d'essai. Utilisez d'abord `Search` pour que seules les lignes que vous voulez supprimer soient affichées.

### Consultation en lot

Affiche les documents sélectionnés l'un après l'autre sur une seule page. Imprimez la page pour les imprimer tous : les factures d'un mois, les fiches de salaire d'une paie, les bons de livraison du jour. Pour obtenir un seul PDF de l'ensemble, lancez l'impression et choisissez l'imprimante « Enregistrer au format PDF » de votre ordinateur.

::: example
Un client a cessé de payer. Dans `Sales Invoices`, cherchez son nom, choisissez `Batch View`, cochez les factures en retard et imprimez un jeu de copies à joindre à votre rappel.
:::

## Dupliquer et Copier vers

Dans l'écran de consultation d'un document :

- `Clone` commence un nouveau document du même type avec le même contenu.
- `Copy to` commence, à partir de ce document, un document d'un autre type : du devis à la commande, de la commande à la facture, de la facture à la note de crédit, de la facture au reçu, de n'importe quel document à une transaction récurrente.

Ni l'un ni l'autre n'enregistre quoi que ce soit tant que vous n'avez pas cliqué sur `Create` ; vous pouvez donc d'abord modifier le nouveau document.

Une copie obtenue par duplication reprend tout, sauf la référence. La référence est vide au départ, ou réglée sur `Automatic reference` si c'est votre valeur par défaut : une copie ne répète donc jamais le numéro de l'original. Vérifiez la date avant d'enregistrer.

`Copy to` ne propose que les types de documents dont l'onglet est activé. Quand des items sont copiés d'un document de vente vers un document d'achat, ou l'inverse, vérifiez les prix et les comptes sur le nouveau document.

Les rapports ont aussi `Clone`. Cette commande copie les réglages du rapport, pas ses chiffres : dupliquez le rapport de la période précédente et changez les dates.

## Calculs dans les champs numériques

Les champs numériques des formulaires, comme `Qty`, `Unit price` et `Amount`, acceptent un calcul à la place d'un nombre. Tapez `3*12.5`, `1200/12` ou `(40+25)*2` et Manager utilise le résultat. Utilisez `+`, `-`, `*`, `/` et les parenthèses, sans signe égal.

Les totaux du formulaire se mettent à jour pendant la saisie. Si le calcul est incomplet ou non valide, le champ est signalé en erreur jusqu'à ce que vous le corrigiez. Seul le résultat est enregistré : quand vous modifiez l'enregistrement plus tard, vous voyez le nombre, pas le calcul.

## Pièces jointes

Dans l'écran de consultation d'un document, et d'enregistrements tels que les clients, les fournisseurs et les items d'inventaire, vous pouvez joindre des fichiers : une facture numérisée, un contrat signé, la photo d'un ticket de caisse.

- Pour en ajouter une, cliquez sur `New Attachment` au bas de l'écran de consultation et choisissez le fichier, ou faites glisser le fichier sur cette zone.
- Cliquez sur le nom d'une pièce jointe pour l'ouvrir. La retirer de l'enregistrement ne touche pas au fichier d'origine sur votre ordinateur.
- `Attachments`, en haut à droite de l'entreprise, énumère tous les fichiers joints avec l'enregistrement auquel chacun appartient. Utilisez-y `Edit` pour en renommer un.
- Quand vous envoyez un document [par courriel](/customize/email/), vous pouvez envoyer ses pièces jointes avec lui.

Les fichiers joints sont stockés à part du reste des données de votre entreprise. Cochez `Attachments` quand vous faites une [sauvegarde](/admin/backup/), sinon ils en sont exclus.

## Dossiers

Certains fichiers ne se rattachent à aucune transaction en particulier : la déclaration fiscale de l'année, un bail, une police d'assurance. Un dossier est un endroit où les joindre.

Activez l'onglet `Folders` avec `Customize`, cliquez sur `New Folder` et donnez-lui une `Description`, par exemple « Documents fiscaux 2025 ». Ouvrez ensuite le dossier avec `View` et joignez des fichiers comme sur n'importe quel autre enregistrement.

Un dossier n'a aucun effet sur vos comptes. Pour consigner davantage d'informations sur chaque dossier, ajoutez un [champ personnalisé](/customize/custom-fields/) placé sur les dossiers et affichez-le comme colonne.
