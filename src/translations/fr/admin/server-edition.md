---
title: "Édition serveur"
description: "Faites tourner Manager sur votre propre ordinateur pour que toute votre équipe puisse l'utiliser depuis un navigateur. Installation, options et entretien."
sourceHash: "6dc7d03bb100"
---
L'édition serveur, c'est Manager sous la forme d'un site web privé, sur un ordinateur que vous contrôlez. Chaque membre de votre équipe l'ouvre dans un navigateur web et travaille dans les mêmes entreprises, en même temps.

Si vous préférez ne pas gérer vous-même un serveur, l'[édition cloud](https://www.manager.cloud) est la même chose, hébergée pour vous.

## Ce qu'il vous faut

- Un ordinateur qui reste allumé tant que des personnes ont besoin d'y accéder : Windows, macOS ou Linux.
- Un navigateur web sur l'appareil de chaque personne.

Aucune base de données ni aucun autre logiciel n'est nécessaire.

## Installer et démarrer

1. Téléchargez l'édition serveur pour votre système depuis [www.manager.io](https://www.manager.io/server-edition/) et extrayez-la.
2. Démarrez-la :
   - Windows : double-cliquez sur `ManagerServer.exe`.
   - macOS ou Linux : exécutez `./ManagerServer` dans un terminal.
3. Une fenêtre indique que le serveur fonctionne. Laissez-la ouverte. La fermer arrête le serveur.
4. Sur le même ordinateur, ouvrez un navigateur et allez à l'adresse `http://localhost:5000`.

La première fois, le nom d'utilisateur `administrator` est déjà rempli et vous choisissez son mot de passe.

## Permettre aux autres de se connecter

Les autres personnes de votre réseau ouvrent `http://` suivi du nom ou de l'adresse de l'ordinateur serveur et de `:5000`, par exemple `http://office-pc:5000`.

- Autorisez les connexions entrantes sur ce port dans le pare-feu de l'ordinateur serveur.
- Créez un utilisateur pour chaque personne : voir [Utilisateurs et permissions](/admin/users-and-permissions/).

## Options

Démarrez le serveur avec des options pour modifier son fonctionnement.

| Option | Effet | Exemple |
|---|---|---|
| `--urls` | Définit l'adresse et le port d'écoute | `--urls http://*:8080` |
| `--path` | Définit le dossier de données | `--path /srv/manager-data` |
| `--smtp` | Permet aux utilisateurs de réinitialiser par courriel un mot de passe oublié | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Il existe une image de conteneur.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Les données se trouvent dans `/data`, à l'intérieur du conteneur : conservez-les sur un volume, comme ci-dessus, pour qu'elles survivent aux mises à jour. À l'intérieur du conteneur, le serveur écoute sur le port 8080.

## Accéder depuis l'extérieur de votre bureau

Manager ne chiffre pas lui-même la connexion. Avant de le rendre accessible depuis Internet, placez-le derrière un proxy inverse qui fournit le HTTPS, ou accédez-y par un VPN. Si cette phrase ne vous dit rien, utilisez plutôt l'édition cloud : une erreur à ce niveau expose vos comptes.

Activez aussi l'authentification à plusieurs facteurs pour chaque utilisateur.

## Où se trouvent les données

Dans le dossier de données, que le serveur affiche à son démarrage. Par défaut, il s'agit de `Manager.io`, dans le dossier Documents du compte qui exécute le serveur. Voir [Déplacer une entreprise](/admin/moving-data/) pour savoir ce qu'il contient.

## Sauvegarder

Sauvegardez régulièrement **tout le dossier de données** : entreprises, pièces jointes et utilisateurs. Copiez-le sur une autre machine ou dans un stockage en ligne. Chaque entreprise peut aussi être sauvegardée séparément depuis le navigateur avec `Backup`. Voir [Sauvegarder et restaurer](/admin/backup/).

## Mettre à jour

1. Sauvegardez le dossier de données.
2. Arrêtez le serveur.
3. Remplacez les fichiers du programme par ceux de la nouvelle version. Avec Docker, récupérez la nouvelle image et recréez le conteneur.
4. Démarrez le serveur.

Votre dossier de données est distinct du programme et n'est pas touché. Les entreprises sont mises à niveau à leur première ouverture. Vous ne pouvez plus revenir ensuite à une version plus ancienne : c'est pourquoi vous sauvegardez d'abord.

## Mot de passe administrateur oublié

1. Arrêtez le serveur.
2. Dans le dossier de données, ouvrez le dossier ``Users`` et supprimez le fichier nommé `administrator`.
3. Démarrez le serveur. Il vous demande de créer un nouveau mot de passe administrateur.

Le serveur affiche cette procédure à chaque démarrage.

## Passer de l'édition de bureau à l'édition serveur

Pour chaque entreprise : `Backup` dans l'édition de bureau, puis `Add Business` → `Import Business` sur le serveur. Voir [Déplacer une entreprise](/admin/moving-data/).
