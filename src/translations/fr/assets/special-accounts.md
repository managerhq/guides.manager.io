---
title: "Comptes spéciaux"
description: "Un emplacement souple pour les prêts, les dépôts, les retenues de garantie et tout ce pour quoi il vous faut de nombreux soldes distincts."
sourceHash: "d98f10bb54f2"
---
Vous avez parfois besoin de nombreux comptes de même nature, chacun avec son propre solde, qui ne sont ni des clients, ni des fournisseurs, ni des employés, ni des comptes bancaires. Créer pour chacun un compte distinct dans la liste des comptes encombrerait votre bilan. Les comptes spéciaux règlent ce problème.

Un compte spécial fonctionne comme un client ou un fournisseur : il a son propre solde, et tous les comptes spéciaux d'une même nature s'additionnent en une seule ligne du bilan.

## À quoi ils servent

| Usage | Chaque compte spécial correspond à | Compte de contrôle parmi |
|---|---|---|
| Les prêts que vous avez contractés | Un prêt | Les passifs |
| Les prêts que vous avez accordés | Un emprunteur | Les actifs |
| Les dépôts de garantie que vous détenez pour des clients ou des locataires | Un client ou un locataire | Les passifs |
| Les dépôts que vous avez versés | Un bailleur ou un fournisseur | Les actifs |
| Les retenues de garantie sur des contrats | Un contrat | Les actifs ou les passifs |
| Les fonds détenus en fiducie pour des clients | Un client | Les passifs |
| Les comptes courants de dirigeants ou d'actionnaires | Une personne | Les passifs ou les actifs |
| Les cartes-cadeaux et les avoirs en magasin | Une carte ou un client | Les passifs |

Les comptes spéciaux sont uniquement des comptes de bilan. Ils ne peuvent pas servir pour des revenus ou des dépenses.

## Mise en place

1. Activez l'onglet `Special Accounts` à l'aide de `Customize`.
2. Décidez de leur place au bilan. Par défaut, tous les comptes spéciaux sont regroupés en une seule ligne nommée `Special Accounts`, parmi les actifs. Pour des passifs, ou pour séparer des natures différentes, créez des comptes de contrôle personnalisés : `Settings` → `Control Accounts`, pour les comptes spéciaux, `New Control Account`, avec un nom tel que « Emprunts à payer » et le bon groupe du bilan. Voir [Comptes de contrôle](/accountants/control-accounts/).
3. Cliquez sur `New Special Account`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Name` | Par exemple « Prêt matériel, First Bank » |
| `Code` | Facultatif |
| `Currency` | Si le solde est tenu dans une devise étrangère |
| `Tax Code` | Un code de taxation par défaut pour les transactions du compte, le cas échéant |
| `Division` | Si vous utilisez les divisions |
| `Control account` | Le compte de contrôle dans lequel il est regroupé |

## Utilisation

Sur n'importe quelle ligne de reçu, de paiement, de facture ou d'entrée du journal, choisissez le compte de contrôle (par exemple « Emprunts à payer »), puis le compte spécial.

::: example Un prêt
1. Compte de contrôle « Emprunts à payer » parmi les passifs. Il contient le compte spécial « Prêt matériel, First Bank ».
2. Le prêt est versé : reçu de 30,000 sur « Emprunts à payer » → « Prêt matériel, First Bank ».
3. Chaque mois, vous remboursez 900, dont 200 d'intérêts : paiement à deux lignes, 700 sur le compte spécial et 200 sur un compte « Charges d'intérêts ».

L'onglet `Special Accounts` indique le solde restant dû.
:::

::: example Le dépôt de garantie d'un client
1. Compte de contrôle « Dépôts de clients détenus » parmi les passifs. Un compte spécial par client.
2. Dépôt encaissé : reçu sur le compte spécial.
3. Dépôt restitué : paiement sur le compte spécial.
:::

::: example Fonds détenus en fiducie
Une gestionnaire immobilière encaisse les loyers pour le compte des propriétaires des immeubles dont elle s'occupe. Elle crée un compte de contrôle « Fonds en fiducie à payer » parmi les passifs et un compte spécial pour chaque bien. Les loyers reçus vont sur le compte spécial du bien. L'argent reversé au propriétaire, ou dépensé pour le bien, en sort. Le bilan présente une seule ligne quel que soit le nombre de biens qu'elle gère, et l'onglet `Special Accounts` indique ce qui est détenu pour chacun.
:::

::: example Avoir en magasin
1. Compte de contrôle « Avoirs en magasin » parmi les passifs. Un compte spécial pour chaque carte-cadeau ou chaque client.
2. Une carte-cadeau est vendue 400 : reçu sur le compte spécial.
3. Le client achète pour 500 et utilise la carte : un reçu à deux lignes, 500 sur votre compte de ventes et −400 sur le compte spécial. Le client paie les 100 restants.

Le compte spécial est revenu à zéro : le même avoir ne peut donc pas être utilisé deux fois. Vous pouvez consulter le solde d'un client sous l'onglet `Special Accounts` même s'il a oublié sa carte.
:::

Lorsqu'un compte spécial n'a plus d'utilité, comme un prêt entièrement remboursé, modifiez-le et cochez `Inactive`. Il ne peut pas être supprimé tant que des transactions s'y rapportent.

## Compte spécial ou autre chose ?

| Vous avez besoin de | Utilisez |
|---|---|
| Un ou deux prêts | Un simple compte de passif dans la liste des comptes suffit |
| De nombreux soldes de même nature | Les comptes spéciaux |
| Un solde par propriétaire | Les [comptes de capital](/assets/capital-accounts/) |
| Un solde par client pour des biens et des services | Les [clients](/sales/customers/) |
| Un paiement d'avance d'un client à valoir sur une facture | Le compte du client lui-même : voir [Se faire payer](/sales/getting-paid/) |
