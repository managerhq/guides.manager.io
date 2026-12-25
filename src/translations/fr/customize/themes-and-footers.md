---
title: "Thèmes et pieds de page"
description: "Modifiez l'apparence des factures et des autres documents, et ajoutez en bas un texte tel que vos coordonnées bancaires et vos conditions."
sourceHash: "6bffc3093548"
---
Trois choses déterminent l'apparence d'un document imprimé :

| Quoi | Ce que cela détermine | Effort |
|---|---|---|
| Détails de l'entreprise | Votre nom, votre adresse et votre logo en haut | Une minute |
| Pieds de page | Le texte en bas : modalités de paiement, conditions, remarques | Quelques minutes |
| Thèmes | Toute la mise en page | Davantage. Il faut connaître le HTML, ou se faire aider |

La plupart des entreprises n'ont besoin que des deux premières.

## Détails de l'entreprise

`Settings` → `Business Details`. Saisissez votre nom et votre adresse, et ajoutez votre logo dans `Image`. Ils apparaissent sur tous les documents.

## Pieds de page

Un pied de page est un bloc de texte imprimé au bas d'un document. Pieds de page courants :

- Coordonnées bancaires pour le paiement
- Conditions de paiement et pénalités de retard
- Un mot de remerciement
- Les mentions légales que votre pays impose sur les factures

### Créer un pied de page

1. Allez dans `Settings` → `Footers`.
2. Choisissez le type de document : factures de vente, devis, bons de commande, fiches de salaire, etc. Chaque type a sa propre liste.
3. Cliquez sur `New Footer`.
4. Saisissez un `Name`, pour votre propre usage, et le `Content`.

`Content` peut être du texte brut ou du HTML. Le formulaire énumère les balises de fusion que vous pouvez insérer : des espaces réservés qui sont remplacés par des valeurs du document au moment de l'impression.

Le texte brut conserve ses sauts de ligne. Le HTML vous permet de maîtriser l'apparence :

| Vous voulez | Contenu |
|---|---|
| Des conditions en petits caractères gris | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Un cadre vide pour une signature | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Utilisez un pied de page pour un texte identique sur tous les documents, comme les coordonnées bancaires et les conditions. Utilisez un [champ personnalisé](/customize/custom-fields/) pour ce qui change d'un document à l'autre. Placez le texte mis en forme dans un pied de page, et non dans une description ou dans un champ personnalisé de texte : ceux-ci sont imprimés tels qu'ils ont été tapés, de sorte que le HTML y apparaît sous forme de code.

### Utiliser un pied de page

Sur un document, choisissez-le dans le champ `Footers`. Vous pouvez en choisir plusieurs : ils sont imprimés l'un après l'autre.


Pour avoir un pied de page sur chaque nouveau document de ce type, définissez-le dans `Form Defaults` dans l'onglet : ouvrez `Sales Invoices`, cliquez sur `Form Defaults`, choisissez le pied de page, cliquez sur `Update`.

### Images dans les pieds de page

Pour inclure une image, par exemple une signature ou un code QR de paiement, il faut l'incorporer dans le HTML du pied de page sous la forme d'une balise `<img>` en Base64.

## Titres

Chaque type de document a une case à cocher `Custom title`. Cochez-la pour remplacer le titre par défaut : « Facture fiscale » au lieu de « Facture », « Pro forma » pour un devis.

## Thèmes

Un thème remplace la mise en page standard des documents par votre propre présentation.

### Obtenir un thème prêt à l'emploi

Ouvrez `Extensions` dans la barre supérieure et cherchez l'extension des thèmes. Elle propose des présentations que vous pouvez installer sans rien écrire. Voir [Extensions](/customize/extensions/).

### Créer le vôtre

1. Allez dans `Settings` → `Themes` et cliquez sur `New Theme`.
2. Donnez-lui un `Name`.
3. `Template` contient la présentation. Un nouveau thème commence avec un squelette fonctionnel.

Un thème est une page HTML complète, avec ses propres styles et son propre script. Quand un document est affiché, la page charge les données du document et les met en page. Les commentaires du squelette décrivent les données et suggèrent de confier le squelette à un assistant d'IA avec une description de la présentation voulue, ce qui est un moyen pratique d'obtenir un thème sans apprendre le HTML.

Les thèmes des versions antérieures, écrits dans le langage de modèles Liquid (reconnaissables à des balises telles que `{{ business.name }}`), fonctionnent toujours, mais les nouveaux thèmes devraient utiliser le format actuel.

### Appliquer un thème

- Sur un seul document : cochez `Custom theme` et choisissez-le.
- Sur chaque nouveau document d'un type : définissez-le dans `Form Defaults` dans l'onglet correspondant.

Un thème n'a pas d'aperçu propre. Gardez ouvert, dans un deuxième onglet du navigateur, un document qui utilise le thème, et actualisez-le après chaque modification.

## Ce qui apparaît sur le document

Beaucoup d'éléments d'un document imprimé dépendent de cases à cocher du document lui-même, et non du thème :

| Case à cocher | Effet |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Affiche ces colonnes |
| `Show tax amount column` | Affiche la taxe par ligne |
| `Show item images` | Affiche l'image de l'item sur chaque ligne |
| `Hide` → `Due date`, `Balance due` | Omet ces éléments |
| `Total amount in base currency` | Ajoute un total dans votre propre devise sur les factures en devise étrangère |
| `Hide item name on printed documents` (sur l'item) | N'imprime que le code de l'item |

Définissez dans `Form Defaults` celles que vous voulez toujours.

Les formats de date et de nombre viennent de `Settings` → `Date & Number Format`.
