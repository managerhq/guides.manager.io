---
title: "Codes de taxation"
description: "Configurez la taxe de vente, la TVA ou la TPS. Taux, taxes composées, autoliquidation et compte dans lequel la taxe s'accumule."
sourceHash: "c373a0837853"
---
Si vous facturez une taxe de vente, la TVA ou la TPS, ou si vous pouvez récupérer la taxe sur ce que vous achetez, vous l'indiquez à Manager au moyen de codes de taxation. Un code de taxation est un taux doté d'un nom, que vous placez sur une ligne d'une transaction. Manager calcule alors la taxe et tient à jour le total de ce que vous devez à l'administration fiscale.

Si vous n'êtes assujetti à aucune taxe de ce genre, passez cette section. Sans code de taxation, les champs de taxe n'apparaissent pas.

::: tip Vérifiez d'abord s'il existe une configuration prête à l'emploi
Ouvrez `Extensions` dans la barre supérieure. De nombreux pays disposent d'un module qui crée pour vous les bons codes de taxation et, parfois, des rapports de déclaration fiscale. Voir [Extensions](/customize/extensions/).
:::

## Comment la taxe fonctionne dans vos livres

La taxe que vous facturez aux clients n'est pas un revenu pour vous. Vous la percevez pour le compte de l'État. La taxe que vous payez aux fournisseurs, si vous pouvez la récupérer, n'est pas une dépense pour vous. Les deux vont dans un même compte de bilan, `Tax payable` :

- La taxe sur les ventes augmente ce que vous devez.
- La taxe sur les achats le diminue.
- Le solde est ce que vous devez payer à l'administration fiscale, ou ce qu'elle doit vous rembourser.

## Créer un code de taxation

Allez dans `Settings` → `Tax Codes` et cliquez sur `New Tax Code`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Name` | Ce que vous verrez au moment de le choisir, par exemple « GST 10% » ou « VAT 20% standard » |
| `Label` | Facultatif. Ce qui est imprimé sur les documents à la place du nom |
| Taux de taxation | `Zero (0%)`, `Pass-through (100%)` ou `Custom %` |
| `Rate` | Pour `Custom %` : le pourcentage |
| `Account` | Là où va la taxe. Laissez `Tax payable`, sauf si vous avez besoin de comptes distincts |
| `Reverse charged` | Voir ci-dessous |
| `Custom sales invoice title`, `Custom credit note title` | Si les factures utilisant ce code doivent s'intituler « Facture fiscale », par exemple |
| `Inactive` | Masque un code que vous n'utilisez plus |

### De quels codes ai-je besoin ?

Créez-en un pour chaque traitement que votre déclaration fiscale vous demande de déclarer séparément. Un jeu courant :

| Code | Taux | Pour |
|---|---|---|
| Taux normal | Le taux de votre pays | La plupart des ventes et des achats |
| Taux réduit | Un taux plus bas | Les biens et services taxés à un taux réduit |
| Taux zéro | `Zero (0%)` | Les opérations taxables à 0 %, comme les exportations. Elles sont tout de même déclarées |
| Exonéré | `Zero (0%)` | Les opérations exonérées, si votre déclaration en demande le total |

Un code à taux zéro ne calcule aucune taxe, mais la transaction apparaît dans les rapports de taxes. Une ligne sans aucun code de taxation est exclue des rapports de taxes. C'est la différence entre « taxable à 0 % » et « sans rapport avec la taxe ».

## Plusieurs taux dans un même code

Certains territoires appliquent deux taxes à la même vente, par exemple une taxe fédérale et une taxe d'État. Choisissez `Custom %`, puis `Multiple rates`, et ajoutez une ligne pour chaque composante avec son `Name`, son `Rate` et son `Account`. Les taux s'additionnent, et les rapports montrent chaque composante.

Chaque composante est calculée séparément sur le montant de la ligne. Si une taxe est perçue sur une autre, saisissez le taux effectif de cette composante.

Si les composantes sont payées à des administrations différentes, ou à des dates différentes, donnez à chaque composante son propre compte de passif. `Summary` montre alors ce que vous devez à chaque administration, et vous payez chacune par un paiement affecté à son propre compte.

::: example Taxe d'État, taxe de comté et taxe de transport
Une vente est taxée à 4 % par l'État, à 1.5 % par le comté et à 0.75 % par un district de transport. Un seul code, « Taxe de vente 6.25% », a trois composantes, imputées à « Taxe de vente d'État à payer », « Taxe de vente de comté à payer » et « Taxe de transport à payer ».

Les ventes livrées hors du comté ne supportent pas la taxe de comté. Pour celles-ci, créez un second code, « Taxe de vente 4.75% », avec seulement les composantes de l'État et du transport, imputées aux deux mêmes comptes.
:::

Créez un code pour chaque combinaison de composantes susceptible de s'appliquer. Quand le taux d'une composante change, créez de nouveaux codes avec le nouveau taux et gardez les mêmes comptes.

## Intermédiaire (100 %)

Avec `Pass-through (100%)`, tout le montant de la ligne est de la taxe. Utilisez-le quand vous payez la taxe seule, sans montant hors taxes, comme la TVA à l'importation payée à la douane ou à un transitaire.

## Autoliquidation

Dans le cadre d'une autoliquidation, vous achetez quelque chose sans que la taxe vous soit facturée et vous devez la comptabiliser vous-même, comme si vous étiez à la fois vendeur et acheteur. C'est fréquent pour les services achetés à l'étranger.

Cochez `Reverse charged` sur un code `Custom %`. Manager calcule alors la taxe et l'inscrit deux fois, une fois comme taxe due et une fois comme taxe récupérable. Les deux s'annulent dans `Tax payable`, le montant que vous payez au fournisseur ne change pas, et les deux chiffres apparaissent dans vos rapports de taxes.

::: example Logiciel acheté à l'étranger pour 1,000, avec une autoliquidation de 5 %
| Compte | Débit | Crédit |
|---|--:|--:|
| Frais informatiques | 1,000.00 | |
| Taxe à payer | 50.00 | |
| Taxe à payer | | 50.00 |
| Comptes à payer | | 1,000.00 |

Vous payez 1,000 au fournisseur. Les 50 sont déclarés à la fois comme taxe sur les ventes et comme taxe sur les achats pour ce code.
:::

Un code à taux zéro laisserait le même solde, mais les déclarations fiscales demandent généralement les deux chiffres. C'est à cela que sert un code d'autoliquidation.

## Régimes forfaitaires

Dans un régime forfaitaire, vous facturez le taux normal aux clients mais vous payez à l'administration fiscale un pourcentage plus faible, et vous ne récupérez pas la taxe sur les achats. La différence vous reste acquise comme revenu.

Configurez cela sous la forme d'un code `Multiple rates` à deux composantes :

| Composante | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| La taxe que voit le client | Par exemple « GST » | 10 | Votre compte de taxe |
| La part que vous gardez | Laissez vide | -3 | Le même compte de taxe |

Le client se voit facturer 10 %. Seuls 7 % restent dans le compte de taxe. Les 3 % restants s'ajoutent au compte de revenus de la ligne.

::: example Une vente de 100 avec ce code
| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir | 110.00 | |
| Ventes | | 103.00 |
| Taxe à payer | | 7.00 |
:::

Les deux composantes sont calculées sur le montant hors taxes. Si votre régime exprime son pourcentage comme une part du total taxes comprises, convertissez-le d'abord. Dans un tel régime, n'utilisez pas de code de taxation sur les achats : saisissez-les avec la taxe incluse dans le coût.

## Comptes de taxe distincts

Par défaut, tous les codes sont imputés à `Tax payable`. Si vous avez besoin de soldes distincts, par exemple pour deux taxes différentes payées à deux administrations, créez des comptes de passif dans votre [plan comptable](/accountants/chart-of-accounts/) et choisissez-les dans `Account` sur le code de taxation.

## Faire en sorte que les codes de taxation se remplissent tout seuls

Vous voulez rarement choisir un code de taxation à la main sur chaque ligne.

| Définir la valeur par défaut sur | Où | Effet |
|---|---|---|
| Un compte | `Settings` → `Chart of Accounts` → le compte → `Autofill` → `Tax Code` | Choisir le compte sur une ligne inscrit le code |
| Un item d'inventaire ou hors-inventaire | L'item → `Autofill` → `Tax Code` | Choisir l'item inscrit le code |

## Changer un taux

Quand l'État modifie un taux, **créez un nouveau code de taxation** pour le nouveau taux et cochez `Inactive` sur l'ancien. Ne modifiez pas le taux du code existant : cela recalculerait la taxe sur toutes les transactions passées qui l'ont utilisé.

Un code inactif n'est plus proposé quand vous choisissez un code de taxation sur une ligne. Les transactions passées le conservent, et vous pouvez décocher `Inactive` si le code est de nouveau utilisé. Un code qui a été utilisé ne peut pas être supprimé. Renommer l'ancien code, par exemple en « GST 10% (jusqu'en 2025) », rend les anciens rapports plus faciles à lire.

## Ensuite

- [Taxe sur les transactions](/tax/tax-on-transactions/) : montants taxes comprises et hors taxes.
- [Rapports de taxes](/tax/tax-reports/) : les chiffres de votre déclaration, et le paiement de la taxe.
