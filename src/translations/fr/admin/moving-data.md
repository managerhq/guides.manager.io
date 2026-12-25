---
title: "Déplacer une entreprise, et où se trouvent vos données"
navTitle: "Déplacer une entreprise"
description: "Où Manager enregistre vos données, comment déplacer une entreprise vers un autre ordinateur ou une autre édition, et comment la partager avec votre expert-comptable."
---
## Où se trouvent vos données

Chaque entreprise est un fichier portant l'extension `.manager` et le nom de l'entreprise. Toutes les éditions utilisent le même format.

Avec les éditions de bureau et serveur, les fichiers se trouvent dans un **dossier de données**. Par défaut, c'est un dossier nommé `Manager.io`, situé dans votre dossier Documents.

| Dans le dossier de données | Contient |
|---|---|
| ``Businesses`` | Un fichier `.manager` par entreprise |
| ``Blobs``, ``Packs`` | Le contenu des pièces jointes |
| ``Trash`` | Les entreprises que vous avez supprimées |
| ``Users`` | Les comptes d'utilisateurs (édition serveur) |

L'écran `Businesses` énumère les fichiers `.manager` qu'il trouve dans le dossier ``Businesses`` à chaque ouverture. Rien de ce qui concerne votre comptabilité n'est enregistré dans le programme lui-même.

Les installations issues de versions antérieures peuvent conserver leurs données dans le dossier des données d'application de votre système. Manager continue d'utiliser ce dossier s'il y trouve vos entreprises.

### Changer de dossier de données (édition de bureau)

Utilisez le menu : `File` → `Change Data Folder...`. Choisissez le dossier et redémarrez Manager. `File` → `Reset Data Folder` rétablit le dossier par défaut.

Changer de dossier ne déplace pas vos fichiers. Copiez vous-même le contenu de l'ancien dossier dans le nouveau, Manager étant fermé.

Raisons d'en changer : placer vos données sur un autre disque, ou dans un dossier synchronisé par un service de stockage en ligne.

::: warning Un seul ordinateur à la fois
Synchroniser le dossier de données vous donne une copie ailleurs. Cela ne rend pas Manager multi-utilisateur. N'ouvrez jamais la même entreprise sur deux ordinateurs en même temps : vous obtiendriez des copies en conflit. Pour que plusieurs personnes travaillent en même temps, utilisez l'édition serveur ou cloud.
:::

## Déplacer une entreprise vers un autre ordinateur

1. Sur l'ancien ordinateur : ouvrez l'entreprise, cliquez sur `Backup`, cochez `Attachments` si vous utilisez les pièces jointes, puis enregistrez le fichier.
2. Transférez le fichier sur le nouvel ordinateur.
3. Sur le nouvel ordinateur : installez Manager, puis cliquez sur `Add Business` → `Import Business` et choisissez le fichier.

Cela fonctionne entre Windows, macOS et Linux.

Le Manager du nouvel ordinateur doit être de la même version ou d'une version plus récente. En cas de doute, installez-y d'abord la dernière version.

## Passer d'une édition à l'autre

Les deux mêmes étapes déplacent une entreprise entre les éditions de bureau, serveur et cloud, dans n'importe quel sens :

1. `Backup` là où l'entreprise se trouve actuellement.
2. `Add Business` → `Import Business` là où elle doit aller.

| De → vers | Remarques |
|---|---|
| Bureau → Cloud ou Serveur | Ajoutez ensuite des utilisateurs pour votre équipe. Cessez d'utiliser la copie de bureau, ou supprimez-la, pour que personne ne saisisse de données au mauvais endroit |
| Cloud ou Serveur → Bureau | Les comptes d'utilisateurs ne font pas partie du fichier d'une entreprise, et l'édition de bureau n'a pas d'identifiants de connexion |
| Serveur → Cloud, ou d'un serveur → à un autre | Les comptes d'utilisateurs ne suivent pas : recréez-les. Les permissions définies pour chaque nom d'utilisateur sont enregistrées dans l'entreprise : elles s'appliquent donc de nouveau dès que l'entreprise est attribuée à un utilisateur portant le même nom d'utilisateur |

## Travailler avec votre expert-comptable

| Organisation | Comment |
|---|---|
| Vous utilisez tous les deux l'édition de bureau | Envoyez une sauvegarde. Votre expert-comptable l'importe, travaille et vous renvoie une sauvegarde, que vous importez. **Un seul de vous deux peut saisir des données pendant ce temps**, car les deux copies ne peuvent pas être fusionnées |
| Vous utilisez l'édition cloud ou serveur | Ajoutez votre expert-comptable comme utilisateur. Vous travaillez tous les deux dans la même entreprise, en même temps si vous le souhaitez |
| Votre expert-comptable a seulement besoin de consulter | Envoyez une sauvegarde. Il l'importe pour l'examiner et vous envoie la liste des modifications à faire |

Pour trouver un expert-comptable qui connaît Manager, consultez l'annuaire sur [www.manager.io](https://www.manager.io/accountants/).

## Copier une entreprise

Pour essayer quelque chose de risqué, ou pour démarrer une nouvelle entreprise avec la même configuration qu'une entreprise existante :

1. Faites une sauvegarde.
2. Importez-la. Elle arrive comme seconde entreprise, avec un numéro après son nom.
3. Renommez-la : ouvrez-la et cliquez sur `Rename` à côté du nom, en haut.

Sous `Extensions`, il existe aussi un outil qui copie la configuration, sans les transactions, d'une entreprise à une autre.

## Renommer une entreprise

Ouvrez-la et cliquez sur `Rename` à côté de son nom. Le fichier sur le disque est renommé lui aussi.

Cela ne change le nom que dans la liste `Businesses`. Le nom imprimé sur les factures et les rapports est le champ `Business Name`, sous `Settings` → `Business Details`, et c'est là que vous le modifiez. Aucun de ces deux changements ne touche à vos données comptables ni aux sauvegardes que vous avez faites auparavant.

## Un fichier qui ne s'ouvre pas

| Message | Signification | Que faire |
|---|---|---|
| Une version plus récente est requise | Le fichier a été enregistré en dernier par un Manager plus récent que celui que vous utilisez | Mettez Manager à jour |
| La base de données est corrompue | Le fichier est endommagé, le plus souvent à cause d'un problème de disque ou d'une synchronisation interrompue | Restaurez votre dernière sauvegarde. Le message explique aussi une procédure de récupération destinée aux utilisateurs techniques |
