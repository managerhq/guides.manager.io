---
title: "Courriel"
description: "Envoyez factures, relevés et fiches de salaire directement depuis Manager. Configuration du serveur de messagerie et rédaction des modèles."
sourceHash: "ade6c2793dca"
---
Une fois le courriel configuré, un bouton `Email` apparaît sur les documents et les rapports. Un clic ouvre un message auquel le document est joint en PDF, prêt à être envoyé.

## Configuration

Allez dans `Settings` → `Email Settings` → `SMTP server`.

Choisissez un `Protocol` :

### SMTP

Utilisez le serveur d'envoi de votre propre fournisseur de messagerie. Les messages partent de votre propre adresse.

| Champ | Ce qu'il faut saisir |
|---|---|
| Serveur | Le serveur d'envoi de votre fournisseur, par exemple `smtp.gmail.com` |
| `Port` | 465, 587 ou 25, selon ce qu'indique votre fournisseur |
| `Username` | En général, votre adresse courriel complète |
| `Password` | Le mot de passe de votre messagerie, ou un mot de passe d'application |
| `Email address` | Seulement si votre nom d'utilisateur n'est pas une adresse courriel |

Les pages d'aide de votre fournisseur de messagerie donnent ces informations sous « Paramètres SMTP ».

Options :

- `Send a copy of every email to this address` : vous gardez ainsi une trace dans votre propre boîte aux lettres.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate` : uniquement pour votre propre serveur de messagerie doté d'un certificat auto-signé. Laissez la case décochée pour Gmail, Outlook et les autres fournisseurs.

Votre fournisseur peut limiter le nombre de messages que vous envoyez par jour. Si vous en envoyez beaucoup, ou si vous voulez séparer les factures de votre courrier personnel, utilisez pour Manager une boîte aux lettres distincte ou un service de relais de messagerie.

::: warning Gmail, Yahoo, Outlook et la connexion en deux étapes
Les fournisseurs qui utilisent la validation en deux étapes n'acceptent pas ici votre mot de passe habituel. Créez un **mot de passe d'application** dans les paramètres de sécurité de votre compte de messagerie et utilisez celui-ci.
:::

### HTTP

L'envoi passe par un service de relais sur le Web au lieu de votre propre serveur de messagerie. Saisissez l'adresse du service, ainsi qu'une adresse `Reply-to` pour que les réponses vous parviennent. Manager exploite un service public gratuit à l'adresse `email.manager.io`. C'est utile quand votre réseau bloque le SMTP, ou quand vous ne voulez pas configurer de boîte aux lettres.

### Faire un essai

Utilisez `Test email settings` avant de cliquer sur `Update`. Si l'essai échoue, le message en donne généralement la raison : mauvais mot de passe, mauvais port, ou refus de la connexion par le fournisseur.

## Envoyer un document

1. Ouvrez le document ou le rapport avec `View`.
2. Cliquez sur `Email`.
3. Le champ `To` est rempli à partir du champ `Email` du client, du fournisseur ou de l'employé. Pour envoyer à plusieurs personnes, séparez les adresses par des virgules ou des points-virgules.
4. Vérifiez le champ `Subject` et le message. Vous pouvez modifier les deux pour ce seul courriel.
5. Cliquez sur `Send`.

Le document est joint en PDF. Un aperçu du PDF est affiché à côté du message : vous voyez exactement ce que reçoit le destinataire.

Le message est envoyé sous forme de texte mis en forme. Les sauts de ligne sont conservés, et le Markdown simple fonctionne : `**bold**` est envoyé en gras.

### Envoyer des pièces justificatives avec le document

Les fichiers joints à l'enregistrement peuvent partir dans le même courriel. Joignez-les d'abord, dans l'écran de consultation du document : voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/). L'écran du courriel énumère alors chaque fichier, avec une case à cocher, à côté du PDF. Cochez ceux qu'il faut inclure.

::: example
Vous envoyez par courriel un devis pour une installation d'éclairage. Le plan et les conditions du contrat sont joints au devis ; vous cochez donc les deux, et le client reçoit trois fichiers : le devis, le plan et les conditions.
:::

## Modèles

Pour ne pas retaper le même message à chaque fois, définissez un sujet et un message par défaut pour chaque type de document.

Allez dans `Settings` → `Email Settings` → `Email Templates`. Il existe un modèle pour les devis, les commandes clients et les factures de vente, les notes de crédit, les bons de livraison, les relevés de compte client, les offres d'achat, les bons de commande et les factures d'achat, les notes de débit, les reçus, les paiements et les fiches de salaire. Chacun apparaît dans la liste dès que son onglet est activé.

Chaque modèle comporte un champ `Subject` et un champ `Message body`. Vous pouvez toujours modifier les deux sur chaque courriel avant de l'envoyer.

Un seul espace réservé est remplacé à la création du courriel : `{{reference}}`, le numéro de référence du document. Tapez-le exactement ainsi, sans espace à l'intérieur des accolades. Il fonctionne dans le sujet et dans le message.

::: example Un modèle pour les factures de vente
**Sujet :** Facture {{reference}} de Northwind Traders

**Message :**
Madame, Monsieur,

Veuillez trouver votre facture ci-jointe. Les modalités de paiement figurent au bas de la facture.

Nous vous remercions de votre confiance.
:::

Il n'existe pas d'espace réservé pour le nom du client ni pour le montant. Gardez une formulation générale, ou ajoutez le nom à la main avant l'envoi.

Tout ce qui n'a pas de modèle, par exemple un rapport financier, commence avec son titre comme sujet et un message vide.

## Le journal des courriels envoyés

Chaque message envoyé est enregistré. Ouvrez `Emails`, en haut à droite de l'entreprise, pour voir ce qui a été envoyé, à qui et quand. Si plusieurs utilisateurs envoient des courriels, une liste déroulante filtre la liste par utilisateur. `View` montre le message tel qu'il a été envoyé. Les courriels envoyés ne peuvent pas être modifiés.

Le journal montre que Manager a remis le message au serveur de messagerie. Il ne vous dit pas si le destinataire l'a ouvert.

## Envoyer en nombre

Il n'y a pas de bouton d'envoi groupé du type « tout envoyer par courriel » pour les factures. Pour envoyer des relevés à tous les clients, ouvrez chaque relevé et envoyez-le. Pour l'impression en nombre, `Batch View` affiche de nombreux documents sur une seule page : voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).

## Si les courriels n'arrivent pas

| Symptôme | À vérifier |
|---|---|
| L'essai échoue avec une erreur de connexion au compte | Nom d'utilisateur, mot de passe, mot de passe d'application |
| L'essai échoue avec une erreur de connexion au serveur | Nom du serveur et port. Votre réseau ou votre fournisseur d'accès à Internet bloque peut-être le port : essayez 587 |
| Envoyé, mais les clients ne le reçoivent pas | Leur dossier de courrier indésirable. C'est en envoyant depuis une adresse de votre propre domaine, par votre propre fournisseur, que les messages sont le mieux acheminés |
| Pas de bouton `Email` | Les paramètres du courriel n'ont pas encore été enregistrés |
