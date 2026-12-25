---
title: "Historique, mises à jour et maintenance"
navTitle: "Historique et mises à jour"
description: "Voyez qui a modifié quoi et quand, gardez Manager à jour et comprenez les numéros de version."
sourceHash: "0a3f02673854"
---
## Historique

Manager consigne chaque modification apportée à une entreprise : chaque enregistrement créé, modifié ou supprimé.

Ouvrez l'entreprise et cliquez sur `History` en haut à droite. Vous devez disposer d'un accès illimité à l'entreprise.

| Colonne | Indique |
|---|---|
| `Timestamp` | Quand |
| `User` | Qui. L'édition de bureau n'a qu'un seul utilisateur |
| `Description` | Quel enregistrement |
| `Action` | Création, modification ou suppression |

Filtrez par utilisateur, par type d'enregistrement ou par action. Cliquez sur `View` dans une ligne pour voir les valeurs de l'enregistrement avant et après, les anciennes valeurs étant barrées.

Pour voir l'historique d'un seul enregistrement, ouvrez l'enregistrement avec `View` et cliquez sur le petit bouton `History` en bas de l'écran. Il répond à la question « quand cette facture a-t-elle été créée, et qui l'a modifiée depuis ? » sans que vous ayez à chercher.

L'envoi d'un courriel n'est pas une modification de votre comptabilité : il ne figure donc pas dans l'écran `History`. Les courriels envoyés ont leur propre liste : voir ci-dessous.

À quoi il sert :

- **Quelque chose a changé et vous ne savez pas pourquoi.** Retrouvez l'enregistrement dans l'écran `History` et voyez qui l'a modifié et ce qu'il contenait avant.
- **Quelque chose a été supprimé.** L'écran `History` montre ce qu'il contenait, ce qui vous permet de le ressaisir.
- **Une modification doit être annulée.** Le bouton `Undo`, en bas d'une page de l'historique, rétablit les valeurs précédentes des modifications qui y sont affichées. Si une même action a modifié plusieurs enregistrements, ils sont rétablis ensemble. Une annulation ne peut pas elle-même être annulée : lisez donc d'abord ce que la page énumère.
- **Contrôle.** Un propriétaire ou un comptable peut passer en revue ce qui a été saisi depuis sa dernière visite.

::: warning Avant d'annuler
- Le bouton `Undo` ne se limite pas à la dernière modification. Vous pouvez annuler n'importe quelle entrée de la liste, dans n'importe quel ordre.
- Il ne fonctionne que si l'enregistrement est encore dans l'état où cette modification l'a laissé. Si l'enregistrement a de nouveau été modifié depuis, rien ne se passe : annulez d'abord la modification la plus récente, ou corrigez l'enregistrement à la main.
- Une entrée que vous annulez disparaît de l'écran `History`.
- Les enregistrements renvoient les uns aux autres. Annuler la création d'une immobilisation corporelle, par exemple, a des répercussions sur la facture d'achat par laquelle elle a été acquise. Lorsque d'autres enregistrements dépendent de celui que vous rétablissez, faites d'abord une [sauvegarde](/admin/backup/).
:::

L'historique fait partie du fichier de l'entreprise : il suit donc les sauvegardes.

## Courriels et pièces jointes

À côté de `History` :

- `Emails` énumère tous les courriels envoyés depuis l'entreprise, avec leur statut.
- `Attachments` énumère tous les fichiers joints à un enregistrement, dès qu'il en existe au moins un.

## Mettre à jour Manager

Manager est amélioré en permanence, et de nouvelles versions paraissent souvent. Vous n'avez pas besoin de chacune d'elles. Mettez à jour lorsqu'une version contient quelque chose qui vous intéresse, ou tous les mois ou tous les deux mois pour rester à jour.

### Numéros de version

Un numéro de version se compose d'une date et d'un numéro de build : `26.5.15.3605` est la version publiée le 15 mai 2026. La liste des versions, avec ce qui a changé dans chacune, se trouve sur [www.manager.io/releases](https://www.manager.io/releases/).

La version que vous utilisez est affichée en gris en bas de chaque écran. Dans l'édition de bureau, elle se trouve aussi sous `Help` → `About`. Indiquez-la lorsque vous demandez de l'aide.

### Édition de bureau

1. Faites une [sauvegarde](/admin/backup/) de chaque entreprise.
2. Téléchargez la version actuelle depuis [www.manager.io/download](https://www.manager.io/download/).
3. Installez-la par-dessus l'ancienne. Ne désinstallez rien au préalable. Sous macOS, faites glisser le nouveau Manager dans Applications et laissez-le remplacer l'ancienne copie.

L'installation ne touche pas à vos données. Chaque entreprise est mise à niveau automatiquement la première fois que vous l'ouvrez.

### Édition serveur

Voir [Édition serveur](/admin/server-edition/).

### Édition cloud

Elle exécute toujours la dernière version. Il n'y a rien à faire.

::: warning Vous ne pouvez pas revenir en arrière
Une fois qu'une version plus récente a ouvert une entreprise, une version plus ancienne ne l'ouvrira plus. C'est important lorsque deux ordinateurs sont en jeu : si votre comptable met à jour Manager et vous renvoie votre entreprise, vous devez mettre à jour vous aussi avant de pouvoir l'importer. L'édition cloud utilise toujours la dernière version : mettez donc à jour votre édition de bureau avant d'importer une sauvegarde provenant du cloud.

Si vous devez un jour revenir à une version plus ancienne, le seul moyen est de restaurer une sauvegarde faite avant la mise à jour.
:::

## Langue et apparence

- Le sélecteur de langue de la barre supérieure change pour vous la langue des écrans de Manager. Il ne change ni vos données ni ce qui est imprimé avec vos propres mots. Manager existe dans environ soixante-dix langues.
- Le bouton du mode sombre se trouve à côté.

### Ce qu'un changement de langue traduit, et ce qu'il ne traduit pas

Manager traduit ses propres mots : noms des onglets, libellés des champs, boutons, titres des rapports et noms des comptes intégrés. Il ne traduit rien de ce que vous avez saisi : les comptes et les groupes que vous avez créés, les noms des items, les descriptions, les noms des champs personnalisés, les pieds de page.

Les libellés intégrés des documents imprimés suivent la langue dans laquelle vous travaillez à ce moment-là. Pour produire une facture en français pour un client, passez au français, ouvrez la facture et imprimez-la ou envoyez-la par courriel, puis revenez à votre langue.

Si vous travaillez en deux langues :

- Nommez vos propres comptes dans les deux, par exemple « Donaciones | Donations ». Les comptes intégrés sont traduits pour vous.
- Rédigez les descriptions, les conditions de paiement et les pieds de page dans la langue de la personne qui lira le document.
- Passez d'une langue à l'autre et regardez vos documents dans chacune avant d'en envoyer un.

Avec l'arabe, le divehi, l'hébreu, le kurde, le pachto, le persan ou l'ourdou, tout l'écran, ainsi que vos documents, se lit de droite à gauche.

## Récupérer de l'espace disque

Sur l'écran `Businesses`, chaque entreprise indique la taille de son fichier. Cliquez sur la taille pour accéder à la fonction `Vacuum`, qui reconstruit le fichier et libère l'espace laissé par les enregistrements supprimés. Elle est rarement nécessaire.

## Date de verrouillage

Pour empêcher la modification des périodes terminées, voir [Date de verrouillage](/accountants/lock-date/).
