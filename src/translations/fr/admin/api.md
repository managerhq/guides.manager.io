---
title: "L'API et les jetons d'accès"
navTitle: "L'API"
description: "Permettez à d'autres logiciels de lire et d'écrire vos données Manager. Ce que l'API sait faire, comment un programme se connecte et où trouver la référence."
sourceHash: "71ce3c43e84a"
---
Manager dispose d'une interface de programmation, une API, qui permet à d'autres logiciels de travailler avec vos données : une boutique en ligne qui crée des factures, un script qui importe des transactions, un outil de reporting qui lit des soldes.

Vous n'avez besoin de l'API que si vous, ou un développeur qui travaille pour vous, reliez Manager à autre chose. Elle est surtout utile avec les éditions serveur et cloud, que d'autres logiciels peuvent atteindre par le réseau.

## Ce qu'elle sait faire

Presque tout ce que permettent les formulaires :

- **Lire** des listes et des enregistrements individuels : clients, factures, reçus, items d'inventaire, paramètres.
- Les **créer, les modifier et les supprimer**.
- **Lire les rapports** et les vues.
- **Téléverser des pièces jointes.**

Un programme connecté en tant qu'utilisateur peut faire ce que cet utilisateur a le droit de faire : un utilisateur qui ne peut pas supprimer de reçus à l'écran ne peut pas non plus en supprimer par l'API.

Il en va autrement de la date de verrouillage. Elle est contrôlée par les formulaires à l'écran, pas par l'API, si bien qu'un programme peut quand même écrire dans une période verrouillée. Intégrez ce contrôle à votre programme si c'est important pour vous.

## À quoi ressemblent les requêtes

Les requêtes sont des requêtes HTTPS ordinaires qui envoient et reçoivent du JSON. Les enregistrements sont identifiés par une clé, et les champs qui renvoient à d'autres enregistrements, comme le client d'une facture, contiennent la clé de cet enregistrement.

Dans les grandes lignes :

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Se connecter.** Avec les éditions serveur et cloud, envoyez avec chaque requête le nom d'utilisateur et le mot de passe d'un utilisateur de Manager, au moyen de l'authentification HTTP Basic. Créez un utilisateur pour le programme et ne lui donnez que l'accès dont il a besoin. L'édition de bureau n'a pas d'utilisateurs et ne demande aucune connexion.
- **Choisir l'entreprise.** Indiquez le nom de l'entreprise dans le paramètre de requête ``business`` ou dans l'en-tête ``Manager-Business``. ``GET /api4/businesses`` énumère les entreprises et n'a pas besoin qu'on en indique une.

Si vous envoyez des requêtes plus vite que le serveur ne les accepte, il répond par le statut 429 et vous demande de réessayer après une seconde.

## La référence

Chaque opération a sa propre spécification, qui énumère les champs de chaque enregistrement, au format OpenAPI, que la plupart des outils de développement savent lire. Les spécifications sont publiées sur [www.manager.io](https://www.manager.io/extend/).

Votre propre installation fournit les mêmes spécifications pour la version que vous utilisez, à l'adresse ``/openapi/<operation>.json``. Reportez-vous-y pour connaître les chemins et les noms de champs exacts : elles sont générées à partir du logiciel lui-même et sont toujours à jour.

## Les jetons d'accès

Un jeton d'accès est un moyen plus ancien, pour un programme, de se connecter : un secret qui appartient à une seule entreprise et qui tient lieu de nom d'utilisateur et de mot de passe. L'API actuelle, à l'adresse ``/api4``, n'accepte pas les jetons d'accès. Pour tout nouveau développement, utilisez un nom d'utilisateur et un mot de passe.

Si vous avez un programme qui utilise déjà un jeton :

1. Ouvrez l'entreprise et allez dans `Settings` → `Access Tokens`.
2. Cliquez sur `New Access Token` et donnez au jeton un nom qui indique à quoi il sert, par exemple « Boutique en ligne ».
3. Ouvrez le jeton. L'écran affiche l'adresse à laquelle envoyer les requêtes, ainsi que le secret. Le secret n'est affiché qu'une seule fois : copiez-le tout de suite et conservez-le en lieu sûr.

Donnez à chaque programme son propre jeton : vous pourrez ainsi en retirer un sans toucher aux autres. Pour retirer un accès, supprimez le jeton.

::: warning Traitez un jeton comme un mot de passe
Quiconque détient le secret peut lire et modifier votre comptabilité. Ne l'envoyez pas par courriel, ne le placez pas dans une page web et ne l'enregistrez pas dans un dépôt de code. Il en va de même du mot de passe d'un utilisateur que vous avez créé pour un programme.
:::

## Conseils aux développeurs

- **Développez sur une copie.** Importez une sauvegarde comme seconde entreprise et faites pointer votre programme vers celle-ci pendant le développement.
- **Regardez d'abord un enregistrement réel.** Créez-en un à l'écran, lisez-le par l'API et servez-vous du résultat comme modèle de ce que vous envoyez.
- **Noms et codes.** Renseignez le champ `Code` des clients, des items et des comptes si vous avez besoin d'un identifiant stable qui vous soit propre pour les retrouver.
- **N'enregistrez pas d'écritures dans le grand livre.** Créez des documents : une facture de vente, un reçu. Manager en déduit les écritures comptables, exactement comme pour les documents saisis à la main. Voir [Les écritures de chaque transaction](/reference/postings/).
- **Importer en lot sans code.** S'il s'agit d'un import ponctuel, la fonction `Batch Create` à partir d'un tableur peut suffire : voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).

## Les extensions utilisent la même API

Une [extension](/customize/extensions/) est une page web affichée dans Manager qui appelle l'API ``/api4`` au nom de l'utilisateur connecté. Si vous voulez un outil pour les personnes qui utilisent Manager, et non une connexion avec un autre système, écrivez une extension.

## Ces guides sont accessibles aux agents d'IA

Chaque guide de ce site est aussi publié en Markdown brut, avec un index à l'adresse [/llms.txt](/llms.txt) et l'ensemble réuni dans un seul fichier à l'adresse [/llms-full.txt](/llms-full.txt). Un assistant d'IA qui vous aide à utiliser Manager, ou qui écrit une intégration, peut les lire.
