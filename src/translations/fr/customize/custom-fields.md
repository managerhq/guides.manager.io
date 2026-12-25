---
title: "Champs personnalisés"
description: "Ajoutez vos propres champs aux formulaires : un numéro de bon de commande sur les factures, un numéro d'identification fiscale sur les clients, un numéro de série sur les lignes."
sourceHash: "5227818c96b7"
---
Les formulaires de Manager contiennent les champs dont toute entreprise a besoin. Les champs personnalisés vous permettent d'ajouter ceux dont seule la vôtre a besoin.

Exemples :

- Un « N° de bon de commande » sur les factures de vente
- Un « Numéro d'identification fiscale » sur les clients et les fournisseurs
- Une liste déroulante « Vendeur » sur les factures de vente, pour analyser les ventes par personne
- Un « Numéro de série » sur chaque ligne d'une facture
- Une date de « Fin de garantie » sur les immobilisations corporelles
- Une photo du produit sur les items d'inventaire

## Créer un champ personnalisé

Allez dans `Settings` → `Custom Fields`. Les champs sont classés par type :

| Type | Contient | Exemple |
|---|---|---|
| `Text Custom Fields` | Une seule ligne, un paragraphe ou un choix dans une liste déroulante | N° de bon de commande, notes, vendeur |
| `Number Custom Fields` | Un nombre | Poids, heures |
| `Date Custom Fields` | Une date | Fin de garantie |
| `Checkbox Custom Fields` | Oui ou non | « Contrat signé reçu » |
| `Multiple Value Custom Fields` | Plusieurs choix dans une liste | Étiquettes |
| `Image Custom Fields` | Une image | Photo du produit, signature |

Ouvrez le type voulu et cliquez sur `New Custom Field`.

| Réglage | Ce qu'il fait |
|---|---|
| `Name` | Le libellé affiché sur le formulaire |
| `Placement` | Les formulaires sur lesquels le champ apparaît. Un même champ peut être placé sur plusieurs : un champ « Numéro d'identification fiscale » à la fois sur les clients et sur les fournisseurs |
| `Position` | Un nombre. Les champs dont le nombre est le plus petit viennent en premier |
| `Description` | Texte d'aide affiché sous le champ |
| `Show custom field on printed documents` | Imprime le champ sur le document |
| `Show at the top of printed documents` | L'imprime vers le haut du document plutôt qu'en bas |
| `Exclude from copying or cloning` | La valeur n'est pas reprise quand un document est dupliqué ou copié vers un autre type |
| `Inactive` | Masque le champ sans perdre les valeurs déjà saisies |

Les champs de texte vous laissent aussi choisir le type (une seule ligne, paragraphe, liste déroulante) et, pour une liste déroulante, les options, une par ligne.

## Où les champs peuvent être placés

Sur les détails de l'entreprise ; sur les comptes bancaires, les clients, les fournisseurs, les employés, les items d'inventaire, les items hors-inventaire, les immobilisations corporelles et les actifs incorporels, les comptes de capital et les comptes spéciaux, les codes de taxation et les dossiers ; et sur presque tous les types de documents.

Pour les devis, les commandes clients, les factures de vente, les notes de crédit, les bons de livraison, les notes de débit, les réceptions de marchandises et les transferts d'inventaire, vous pouvez placer un champ soit sur le document dans son ensemble, soit sur **chaque ligne**.

## Ce que vous pouvez faire avec un champ personnalisé

| Usage | Comment |
|---|---|
| L'afficher comme colonne dans une liste | `Edit columns` dans l'onglet |
| Faire une recherche dessus | La zone `Search` cherche aussi dans ce champ |
| Filtrer et totaliser d'après lui | Une [requête avancée](/reports/custom-reports/) |
| L'imprimer sur les documents | `Show custom field on printed documents`, ou placez-le dans un [pied de page ou un thème](/customize/themes-and-footers/) |
| Lui donner une valeur par défaut | `Form Defaults` dans l'onglet |
| Analyser les ventes d'après lui | `Reports` → `Sales Invoice Totals by Custom Field` |
| Le remplir pour de nombreux enregistrements à la fois | `Batch Update` : voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/) |

## Les champs personnalisés des clients sont repris sur leurs documents

Un champ du client, par exemple son numéro d'identification fiscale, peut être imprimé sur ses factures au moyen d'un pied de page ou d'un thème. Vous ne le saisissez donc qu'une fois.

## Champs numériques sur les lignes

Un champ personnalisé numérique placé sur les lignes affiche un total au bas de la colonne sur le document imprimé. Cochez `Hide total amount` sur le champ si un total n'a aucun sens, comme pour un champ « Largeur ».

## Champ personnalisé, projet, division ou compte ?

| Vous voulez | Utilisez |
|---|---|
| Enregistrer une information supplémentaire, et peut-être filtrer d'après elle | Un champ personnalisé |
| Voir le bénéfice d'une affaire | Un [projet](/accountants/divisions-and-projects/) |
| Voir un compte de résultat et un bilan pour une succursale | Une [division](/accountants/divisions-and-projects/) |
| Voir un total dans les états financiers | Un compte |

## Entreprises plus anciennes

Dans les entreprises créées il y a longtemps, les champs peuvent se trouver sous `Settings` → `Obsolete Features` → `Classic Custom Fields`. Les nouveaux champs doivent être créés sous `Custom Fields`.
