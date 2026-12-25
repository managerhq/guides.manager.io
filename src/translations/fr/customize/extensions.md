---
title: "Extensions"
description: "Des modules complémentaires qui configurent les taxes de votre pays, construisent une liste des comptes, fournissent des thèmes de documents, et plus encore."
sourceHash: "388f8d754fd8"
---
Les extensions ajoutent à Manager ce qui n'y est pas intégré pour tout le monde : configurations et déclarations fiscales propres à un pays, listes de comptes prêtes à l'emploi, modèles de présentation des documents et outils destinés à des tâches particulières.

## Trouver et ouvrir une extension

Cliquez sur `Extensions` dans la barre supérieure. Le répertoire présente ce qui est disponible, regroupé par région et adapté à votre langue.

Vous y trouverez notamment :

| Type | Exemples |
|---|---|
| Outils de configuration | Un générateur de liste des comptes ; un outil qui copie la configuration d'une entreprise vers une autre |
| Apparence | Thèmes de documents |
| Modules par pays | Codes de taxation, déclarations fiscales et aides à la paie pour certains pays, parmi lesquels l'Australie, le Royaume-Uni, l'Irlande, la Nouvelle-Zélande, les Pays-Bas, l'Afrique du Sud, les Émirats arabes unis, l'Arabie saoudite, Bahreïn, Oman et le Ghana |
| Communauté | Extensions écrites par d'autres utilisateurs |

Cliquez sur une extension pour l'ouvrir. Elle s'ouvre dans un volet à côté de votre travail.

::: tip Commencez par là lors de la configuration
S'il existe un module pour votre pays, exécutez-le avant de créer des codes de taxation à la main. Vous gagnez du temps et les catégories de déclaration sont correctes.
:::

## Ce qu'une extension peut faire

Une extension est une petite page Web qui travaille avec les données de votre entreprise au moyen de l'interface de programmation de Manager. Elle agit en **votre nom** : elle ne peut voir et modifier que ce que votre propre utilisateur est autorisé à voir et à modifier. Elle ne peut pas s'attribuer davantage de droits.

Cela signifie aussi qu'une extension peut modifier vos données. Avant d'en exécuter une qui apporte des modifications, faites une [sauvegarde](/admin/backup/).

## Boutons personnalisés

Un bouton personnalisé place une extension sur un écran précis : elle est ainsi à un clic, là où vous en avez besoin.

Allez dans `Settings` → `Custom Buttons` et cliquez sur `New Custom Button`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Name` | Le libellé du bouton |
| Source | Soit une adresse Web externe commençant par https, soit le code HTML de la page elle-même |
| `Placement` | L'écran sur lequel le bouton apparaît, par exemple l'écran de consultation d'une facture de vente |

## Écrire la vôtre

Si vous savez écrire une page Web, vous savez écrire une extension. Elle communique avec Manager par la même interface que celle décrite dans [L'API](/admin/api/). La documentation destinée aux développeurs se trouve sur [www.manager.io](https://www.manager.io/extend/).

## Anciennes extensions à base de scripts

Les entreprises qui utilisaient l'ancien type d'extension les trouvent sous `Settings` → `Obsolete Features`. Elles sont conservées pour que les anciens fichiers continuent de fonctionner et ne doivent servir à rien de nouveau.
