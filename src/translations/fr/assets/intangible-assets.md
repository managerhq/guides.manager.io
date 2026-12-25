---
title: "Actifs incorporels et amortissement"
description: "Logiciels, licences, brevets et fonds commercial. Le même principe que pour les immobilisations corporelles, appliqué à ce que l'on ne peut pas toucher."
navTitle: "Actifs incorporels"
sourceHash: "d767ff305c8a"
---
Un actif incorporel est un élément de valeur qui n'a pas de forme physique et qui dure plus d'un an : un logiciel acheté, une licence, un brevet, une marque, un droit d'entrée de franchise, le fonds commercial acquis lors du rachat d'une entreprise.

Comme pour une immobilisation corporelle, son coût est réparti sur sa durée d'utilité. Pour les actifs incorporels, Manager appelle cet étalement **amortissement** tout court, et non « amortissement de dépréciation ». Tout le reste fonctionne de la même façon.

| Immobilisations corporelles | Actifs incorporels |
|---|---|
| Onglet `Fixed Assets` | Onglet `Intangible Assets` |
| Onglet `Depreciation Entries` | Onglet `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Les étapes

1. Activez les onglets `Intangible Assets` et `Amortization Entries` à l'aide de `Customize`.
2. Créez l'actif : `New Intangible Asset`, en renseignant `Item name` et `Amortization rate`.
3. Enregistrez l'achat avec un paiement ou une facture d'achat. Sur la ligne, choisissez `Intangible assets, at cost`, puis l'actif.
4. À la fin de chaque période, enregistrez l'amortissement avec `New Amortization Entry`, ou laissez `Reports` → `Amortization Calculation Worksheet` le calculer et cliquez sur `New Amortization Entry` dans le rapport.
5. Lorsque l'actif est vendu ou n'a plus aucune valeur, modifiez-le, cochez `Disposed intangible asset` et saisissez la date. Si vous l'avez vendu, enregistrez d'abord le reçu sur `Intangible assets, at cost` → l'actif, exactement comme pour une immobilisation corporelle.

Pour le détail de chaque étape, lisez [Immobilisations corporelles et amortissement](/assets/fixed-assets/) en remplaçant les noms à l'aide du tableau ci-dessus.

Si vous déteniez déjà l'actif avant de commencer avec Manager, saisissez son coût et l'amortissement enregistré à ce jour sous `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Un actif qui ne provient pas d'un achat
Tous les actifs incorporels ne sont pas achetés en une seule transaction. Une partie du prix d'une entreprise que vous rachetez peut correspondre au fonds commercial ou à un fichier clients. Des frais de développement que vous avez d'abord comptabilisés en dépenses peuvent devoir être portés plus tard à l'actif, sous la forme d'un brevet par exemple. Dans ces cas, une [entrée du journal](/accountants/journal-entries/) déplace le montant : débitez `Intangible assets, at cost` → l'actif, créditez le compte où le coût se trouve actuellement. Ce sont vos normes comptables qui déterminent quand cela est permis.
:::

## Ce qui entre dans cette catégorie

| Généralement un actif incorporel | Généralement une dépense |
|---|---|
| Un logiciel acheté définitivement, avec une licence pluriannuelle | Les abonnements mensuels à des logiciels |
| Un brevet ou une marque que vous avez payé pour acquérir | Les frais de renouvellement |
| Un droit de franchise ou de licence couvrant plusieurs années | Les redevances de licence annuelles |
| Le fonds commercial payé lors du rachat d'une entreprise | La publicité, la formation |

Les règles comptables et fiscales applicables aux actifs incorporels varient. Demandez à votre comptable lesquels de vos coûts sont concernés.
