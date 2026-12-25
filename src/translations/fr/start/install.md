---
title: "Installer Manager et créer une entreprise"
navTitle: "Installer et créer une entreprise"
description: "Téléchargez l'édition de bureau, installez-la, créez votre première entreprise et saisissez ses coordonnées."
sourceHash: "33e4dbfb909d"
---
Ce guide utilise l'édition de bureau, qui est gratuite. Si vous utilisez l'édition cloud ou l'édition serveur, passez directement à [Créer une entreprise](#create-a-business) : à partir de là, tout est identique.

## Télécharger et installer

1. Allez sur [www.manager.io/download](https://www.manager.io/download/).
2. Téléchargez le fichier qui correspond à votre ordinateur et ouvrez-le.

| Système | Configuration requise | Fichier |
|---|---|---|
| Windows | Windows 10 (64 bits) ou plus récent | `Manager-x64.appx` |
| macOS | macOS 12 ou plus récent | `Manager-arm64.dmg` pour Apple Silicon, `Manager-x64.dmg` pour Intel |
| Linux | Ubuntu 20.04, Fedora 38 ou plus récent (64 bits) | `Manager-x86_64.AppImage` |

Vous n'avez besoin ni d'un compte, ni d'une clé de licence, ni d'une connexion Internet pour l'utiliser.

## Créer une entreprise

À l'ouverture de Manager, vous voyez l'écran `Businesses`. Il liste toutes les entreprises que vous tenez dans Manager. La première fois, il est vide.

1. Cliquez sur `Add Business`, puis sur `Create New Business`.
2. Saisissez le nom dans le champ `Business Name`.
3. Cliquez sur `Create New Business`.

Manager ouvre la nouvelle entreprise. Elle a quatre onglets, disposés sur le côté gauche : `Summary`, `Journal Entries`, `Reports` et `Settings`.

::: tip Une entreprise ou plusieurs ?
Dans Manager, une « entreprise » est une comptabilité. Si vous dirigez deux entités juridiques distinctes, créez deux entreprises. Si vous dirigez une seule entité avec plusieurs succursales ou activités, créez une seule entreprise et utilisez les [divisions](/accountants/divisions-and-projects/).
:::

## Saisir les coordonnées de votre entreprise

1. Allez dans l'onglet `Settings`.
2. Cliquez sur `Business Details`.
3. Saisissez le nom et l'adresse. Ils sont imprimés en haut de vos factures et de vos autres documents.
4. Pour ajouter un logo, utilisez le champ `Image`.
5. Cliquez sur `Update`.

Le champ `Address` est une seule zone de texte, imprimée telle que vous la saisissez. Mettez-y tout ce dont vos clients ont besoin : adresse postale, numéro de téléphone, adresse électronique. Vous pouvez aussi y indiquer un numéro d'identification fiscale ou d'immatriculation de l'entreprise, ou le placer dans un [champ personnalisé](/customize/custom-fields/) ajouté à `Business Details`.

::: note Deux noms
Une entreprise a deux noms. Le nom que vous avez saisi à la création est celui de son fichier, et c'est lui que l'écran `Businesses` affiche. Le champ `Business Name` de `Business Details` contient le nom imprimé sur les factures et les rapports. Ils peuvent être différents : un nom court dans la liste, la dénomination commerciale complète sur les documents. Si vous laissez `Business Name` vide, les documents affichent le premier nom.
:::

## Définir votre devise et vos formats

Toujours dans `Settings` :

- `Currencies` → `Base Currency` : saisissez le code (par exemple USD), le nom et le symbole. La devise de base est la devise dans laquelle vos rapports sont établis. Définissez-la avant de saisir des transactions.
- `Date & Number Format` : choisissez comment les dates, les heures et les nombres sont affichés, et quel jour commence la semaine dans le calendrier où vous choisissez les dates. Ces formats sont propres à cette entreprise. Une autre entreprise peut en utiliser d'autres.

Si vous travaillez avec plusieurs devises, lisez plus tard [Comment fonctionne le multidevise](/currencies/how-it-works/). Vous n'en avez pas encore besoin.

## Vos données sont enregistrées au fur et à mesure

Il n'y a pas de bouton Enregistrer pour l'entreprise dans son ensemble. Chaque fois que vous cliquez sur `Create` ou sur `Update` dans un formulaire, la modification est écrite sur le disque.

Chaque entreprise est un fichier, qui porte le nom de l'entreprise et l'extension `.manager`. Dans l'édition de bureau, ces fichiers se trouvent dans un dossier appelé `Manager.io`, à l'intérieur de votre dossier Documents. Pour les protéger, faites des sauvegardes : voir [Sauvegarder et restaurer](/admin/backup/).

## Et ensuite

- [Se repérer dans Manager](/start/tour/)
- [Choisir vos onglets](/start/tabs/)
- [Vos premières transactions](/start/first-transactions/)
- [S'exercer dans une entreprise de test](/start/practice-business/)
