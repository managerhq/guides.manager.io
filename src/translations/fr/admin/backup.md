---
title: "Sauvegarder et restaurer"
description: "Faites une copie d'une entreprise que vous pourrez restaurer après une erreur, une panne d'ordinateur ou un vol. À quelle fréquence, où la conserver et comment la récupérer."
sourceHash: "2274e2bbb696"
---
Une sauvegarde est une copie d'une entreprise dans un seul fichier. Elle vous permet de retrouver votre comptabilité après une panne de disque, le vol d'un ordinateur portable ou une erreur que vous ne pouvez pas annuler. Sans elle, vous risquez de tout perdre.

Avec les éditions de bureau et serveur, **les sauvegardes relèvent de votre responsabilité**. Rien ne les fait à votre place.

## Faire une sauvegarde

1. Ouvrez l'entreprise.
2. Cliquez sur `Backup` en haut à droite.
3. Choisissez les options :

| Option | Ce qu'elle fait |
|---|---|
| `Timestamp` | Ajoute la date du jour au nom du fichier, par exemple `Northwind (2026-03-31).manager`. Cochez-la pour que les sauvegardes ne s'écrasent pas les unes les autres |
| `Attachments` | Inclut les fichiers que vous avez joints aux enregistrements. La sauvegarde est alors un fichier `.tar` qui contient l'entreprise et ses pièces jointes |

4. Enregistrez le fichier.

Une sauvegarde contient une seule entreprise. Si vous tenez plusieurs entreprises, sauvegardez chacune d'elles.

::: warning Les pièces jointes sont à part
Le fichier `.manager` contient toutes vos données comptables : transactions, paramètres, historique et journal des courriels envoyés. Il ne contient **pas** les fichiers joints, comme les factures numérisées. Si vous utilisez les pièces jointes, cochez `Attachments`, sinon elles ne figurent pas dans votre sauvegarde.
:::

## Où conserver les sauvegardes

Une sauvegarde placée sur le même disque que l'original vous protège des erreurs, mais pas de la perte de l'ordinateur. Conservez des copies ailleurs :

- sur un disque externe que vous débranchez ensuite,
- dans un service de stockage en ligne,
- sur un autre ordinateur.

Gardez-en plusieurs. Si un problème est survenu il y a trois semaines et que vous ne le remarquez qu'aujourd'hui, la sauvegarde d'hier contient le même problème.

## À quelle fréquence

Le critère est simple : sauvegardez assez souvent pour que vous soyez disposé à ressaisir tout ce qui a été enregistré depuis la dernière sauvegarde, et en mesure de le faire.

| Activité | Sauvegarder |
|---|---|
| Utilisation quotidienne | Chaque jour où vous saisissez des données, ou au moins une fois par semaine |
| Avant une opération en lot ou un import bancaire | À chaque fois |
| Avant de mettre à jour Manager | À chaque fois |
| Après avoir terminé un mois ou une année | Conservez cette sauvegarde définitivement |

Une routine simple : cochez `Timestamp` et, à la fin de chaque journée de travail, sauvegardez dans un dossier que votre service de stockage en ligne synchronise.

## Restaurer une sauvegarde

Restaurer, c'est importer la sauvegarde en tant qu'entreprise.

1. Allez à l'écran `Businesses`.
2. Cliquez sur `Add Business` → `Import Business`.
3. Choisissez le fichier de sauvegarde : un fichier `.manager`, ou un fichier `.tar` s'il comprend des pièces jointes.
4. Cliquez sur `Import Business`.

L'import **n'écrase jamais** une entreprise existante. S'il existe déjà une entreprise du même nom, celle qui est importée est ajoutée avec un numéro après son nom, par exemple « Northwind(1) ». Vérifiez que c'est bien celle que vous voulez, puis supprimez l'ancienne et renommez la nouvelle.

L'entreprise importée porte le nom du fichier. Une sauvegarde faite avec l'option `Timestamp` arrive donc avec la date dans son nom, par exemple « Northwind (2026-03-31) », ce qui vous indique quelle copie vous avez sous les yeux. Pour enlever la date, renommez le fichier avant de l'importer, ou utilisez ensuite `Rename`. Le nom imprimé sur vos documents n'est pas concerné : il s'agit du champ `Business Name`, sous `Settings` → `Business Details`.

Ouvrez l'entreprise importée et regardez l'écran `Summary` avant de vous y fier. Assurez-vous ensuite qu'une seule copie est utilisée. Avec deux entreprises au nom presque identique, on a vite fait de saisir des écritures dans la mauvaise.

Exercez-vous une fois à restaurer, avant d'en avoir besoin.

Une sauvegarde faite avec une version plus récente de Manager ne peut pas être ouverte par une version plus ancienne. Mettez d'abord Manager à jour.

## Annuler sans sauvegarde

Pour une erreur isolée, vous n'aurez peut-être pas besoin de sauvegarde du tout :

- **Modifiez ou supprimez** la transaction erronée. Les rapports se corrigent d'eux-mêmes.
- **L'historique**, en haut à droite de l'entreprise, énumère chaque modification, avec son auteur et sa date, et montre à quoi ressemblait un enregistrement auparavant. Voir [Historique, mises à jour et maintenance](/admin/history-and-updates/).
- **Une entreprise supprimée** n'est pas effacée. Elle va dans une corbeille, d'où vous pouvez la restaurer.

## Supprimer une entreprise

Sur l'écran `Businesses`, cliquez sur `Remove Business`, choisissez l'entreprise et confirmez. Elle est déplacée dans la corbeille.

Cliquez sur l'icône de la corbeille pour voir les entreprises supprimées. De là, vous pouvez utiliser `Restore Business`. La suppression définitive n'est possible que lorsqu'une entreprise est dans la corbeille depuis plus de 30 jours.

## L'édition cloud

Avec l'édition cloud, le service conserve des sauvegardes pour vous. Vous pouvez tout de même télécharger les vôtres avec `Backup`, et il est sage de le faire à chaque clôture d'exercice.

## Édition de bureau : une copie automatique hors site

L'édition de bureau conserve toutes les entreprises dans un seul dossier de données. Si vous déplacez ce dossier dans un dossier synchronisé par un service de stockage en ligne, chaque modification est copiée automatiquement hors de votre ordinateur : voir [Déplacer une entreprise](/admin/moving-data/). C'est un complément utile, mais il ne remplace pas les sauvegardes datées, car une erreur est synchronisée elle aussi.
