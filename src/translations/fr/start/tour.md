---
title: "Se repérer dans Manager"
description: "Les parties de l'écran et les boutons qui fonctionnent de la même façon dans tous les onglets."
sourceHash: "026399421cb0"
---
Manager a la même apparence sur tous les écrans. Une fois que vous savez comment fonctionne un onglet, vous les connaissez tous.

## L'écran des entreprises

C'est le premier écran. Il liste vos entreprises. Cliquez sur un nom pour en ouvrir une.

En haut de l'écran :

| Élément | À quoi il sert |
|---|---|
| `Businesses` | Revenir à la liste des entreprises |
| `Users` | Les personnes qui peuvent se connecter (éditions serveur et cloud) |
| `Extensions` | Les modules complémentaires, dont les configurations fiscales propres à chaque pays |
| `Support` | Où obtenir de l'aide |

La barre du haut contient aussi un sélecteur de langue et un interrupteur pour le mode sombre. Dans les éditions serveur et cloud, elle affiche votre nom et `Logout`.

## À l'intérieur d'une entreprise

| Partie de l'écran | Ce qu'elle contient |
|---|---|
| En haut à gauche | Le nom de l'entreprise, avec `Rename` |
| En haut à droite | `Backup`, `History`, `Emails`, et `Attachments` dès que vous en avez |
| Côté gauche | Les onglets. Le nombre à côté d'un onglet indique combien d'enregistrements il contient |
| Sous les onglets | `Customize`, qui active et désactive les onglets |
| Côté droit | L'onglet dans lequel vous travaillez |
| En bas de chaque écran | La version de Manager que vous utilisez, en gris |

Deux petites icônes se trouvent sur la ligne au-dessus de l'onglet dans lequel vous travaillez :

| Icône | Ce qu'elle fait |
|---|---|
| Trois barres | Réduit les onglets de gauche à des icônes, pour laisser plus de place sur un petit écran. Pointez sur une icône pour voir le nom de l'onglet. Cliquez de nouveau sur les barres pour faire réapparaître les noms |
| Masque | Floute les chiffres de l'onglet `Summary` et des listes, pour les moments où quelqu'un peut voir votre écran : un client au comptoir, un visiteur à votre bureau. Un bandeau indique `Obscure mode is on. Financial figures are concealed.` Pointez sur un chiffre pour lire uniquement celui-là. Les formulaires, les vues et les rapports ne sont pas floutés |

Ces deux choix sont mémorisés par votre navigateur, et non enregistrés dans l'entreprise.

## Un onglet est une liste

Cliquez sur un onglet, par exemple `Customers`, et vous obtenez une liste. Toutes les listes fonctionnent de la même façon.

| Commande | Où | Ce qu'elle fait |
|---|---|---|
| `New Customer`, `New Receipt`, … | En haut à droite, en bleu | Ouvre un formulaire vide pour ajouter un enregistrement |
| `Search` | En haut à droite | Masque les lignes qui ne contiennent pas ce que vous saisissez |
| `Edit` | Au début de chaque ligne | Ouvre le formulaire pour modifier l'enregistrement |
| `View` | Au début de chaque ligne | Affiche le document fini, prêt à être imprimé ou envoyé par courriel |
| En-têtes de colonnes | En haut de la liste | Cliquez pour trier |
| Chiffres en bleu | Dans la liste | Cliquez pour voir de quoi ils sont composés |
| `Edit columns` | En bas à droite | Choisir les colonnes que la liste affiche et leur ordre |
| `Form Defaults` | En bas à droite | Définir les valeurs que les nouveaux enregistrements doivent avoir au départ |
| `Batch Operations` | En bas à droite | Créer, modifier ou supprimer de nombreux enregistrements à la fois |
| `Copy to clipboard` | En bas à droite | Copier la liste pour la coller dans un tableur |

Les quatre dernières sont expliquées dans [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).

## Un formulaire crée ou modifie un enregistrement

Les formulaires ont des champs de haut en bas et des boutons tout en bas.

| Bouton | Ce qu'il fait |
|---|---|
| `Create` | Enregistre un nouvel enregistrement |
| `Create & add another` | L'enregistre et ouvre un formulaire vide pour le suivant |
| `Update` | Enregistre les modifications apportées à un enregistrement existant |
| `Delete` | Supprime l'enregistrement. Manager demande d'abord `Are you sure?` |

Ce qu'il faut savoir sur les formulaires :

- **Les cases à cocher font apparaître d'autres champs.** Beaucoup de fonctions facultatives se présentent comme une case à cocher. Cochez-la et les champs de cette fonction apparaissent. Si vous ne trouvez pas un champ décrit dans un guide, cherchez une case à cocher qui porte ce nom.
- **Les champs n'apparaissent que lorsqu'ils peuvent servir.** Le champ `Tax Code` ne s'affiche qu'après la création d'un code de taxation. Le champ `Currency` ne s'affiche qu'après l'ajout d'une devise étrangère. Le champ `Division` ne s'affiche qu'après la création d'une division.
- **Lignes.** Les documents tels que les factures ont des lignes. Cliquez sur `Add line` pour en ajouter une.
- **Vous ne pouvez pas supprimer ce qui est utilisé.** Si vous essayez de supprimer un client qui a des factures, Manager refuse et liste ces factures.

## Une vue affiche le document fini

Cliquez sur `View` dans une ligne pour voir le document tel que votre client le verrait. Les boutons en haut de l'écran :

| Bouton | Ce qu'il fait |
|---|---|
| `Edit` | Revenir au formulaire |
| `Clone` | Commence un nouveau document du même type avec le même contenu |
| `Copy to` | Commence un document d'un autre type à partir de celui-ci. Par exemple, un devis devient une commande client, puis une facture de vente |
| `Print` | L'imprime |
| `PDF` | Le télécharge sous forme de fichier PDF |
| `Email` | L'envoie par courriel en PDF. Affiché une fois que vous avez configuré le [courriel](/customize/email/) |

Manager garde le document aussi simple que ce que vous avez saisi. Une colonne qu'aucune ligne n'utilise est omise : une facture dont les lignes n'ont pas de valeur dans `Qty` est imprimée sans les colonnes de quantité et de prix unitaire.

Vous pouvez joindre des fichiers, par exemple la numérisation d'une facture de fournisseur, à n'importe quel enregistrement depuis sa vue. Le petit bouton `History`, en bas d'une vue, liste toutes les modifications apportées à cet enregistrement. Voir [Historique](/admin/history-and-updates/).

## Les nombres en bleu sont des liens

Presque tous les totaux de Manager sont cliquables. Dans l'onglet `Summary`, cliquez sur un solde pour voir les transactions qui le composent. Dans l'onglet `Customers`, cliquez sur le chiffre de la colonne `Accounts receivable` d'un client pour voir ses factures et ses paiements. C'est ce qu'on appelle explorer le détail, et c'est le moyen le plus rapide de répondre à la question « d'où vient ce chiffre ? ».

## Paramètres

L'onglet `Settings` est un ensemble de tuiles classées par ordre alphabétique. Celles que vous utilisez déjà sont en haut. Celles que vous n'avez pas encore utilisées sont grisées, sous un trait. Certaines tuiles n'apparaissent qu'après l'activation de l'onglet auquel elles appartiennent : `Inventory Kits`, par exemple, a besoin de l'onglet `Inventory Items`. La liste complète se trouve dans [Tous les paramètres](/reference/settings/).

## Obtenir de l'aide

- Cherchez dans ces guides avec la zone de recherche en haut de cette page.
- Posez votre question sur le [forum](https://forum.manager.io).
