---
title: "Asetet jomateriale dhe amortizimi"
navTitle: "Asetet jomateriale"
description: "Programe kompjuterike, licenca, patenta dhe emër i mirë. E njëjta ide si për asetet fikse, por për gjëra që nuk mund t'i prekni."
sourceHash: "d767ff305c8a"
---
Aset jomaterial është diçka me vlerë që nuk ka formë fizike dhe zgjat më shumë se një vit: një program kompjuterik i blerë, një licencë, një patentë, një markë tregtare, një tarifë franshize, emri i mirë nga blerja e një biznesi.

Ashtu si për një aset fiks, kostoja e tij shpërndahet gjatë jetës së tij të dobishme. Për asetet jomateriale kjo shpërndarje quhet **amortizim** në vend të zhvlerësimit. Gjithçka tjetër funksionon njësoj.

| Asetet fikse | Asetet jomateriale |
|---|---|
| Skeda `Fixed Assets` | Skeda `Intangible Assets` |
| Skeda `Depreciation Entries` | Skeda `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Hapat

1. Aktivizoni `Intangible Assets` dhe `Amortization Entries` te `Customize`.
2. Krijoni asetin: `New Intangible Asset`, duke plotësuar `Item name` dhe `Amortization rate`.
3. Regjistroni blerjen me një pagesë ose faturë blerjeje. Në rresht zgjidhni `Intangible assets, at cost` dhe pastaj asetin.
4. Në fund të çdo periudhe, regjistroni amortizimin me `New Amortization Entry`, ose lëreni `Reports` → `Amortization Calculation Worksheet` ta llogaritë dhe klikoni `New Amortization Entry` në raport.
5. Kur aseti shitet ose nuk ka më asnjë vlerë, ndryshojeni, shënoni `Disposed intangible asset` dhe shkruani datën. Nëse e keni shitur, regjistroni më parë arkëtimin te `Intangible assets, at cost` → aseti, pikërisht si për një aset fiks.

Për hollësitë e secilit hap, lexoni [Asetet fikse dhe zhvlerësimi](/assets/fixed-assets/) dhe zëvendësoni emrat sipas tabelës më sipër.

Nëse e kishit asetin para se të fillonit me Manager, shkruani koston e tij dhe amortizimin deri në atë datë te `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Një aset që nuk ka ardhur nga një blerje
Jo çdo aset jomaterial blihet me një transaksion të vetëm. Një pjesë e çmimit të një biznesi që blini mund të jetë emër i mirë ose një listë klientësh. Kostot e zhvillimit që fillimisht i keni regjistruar si shpenzime mund të duhet të paraqiten më vonë si aset, për shembull si patentë. Në këto raste shumën e kalon një [regjistrim kontabël](/accountants/journal-entries/): debitoni `Intangible assets, at cost` → aseti, kreditoni llogarinë ku ndodhet kostoja tani. Standardet tuaja të kontabilitetit vendosin se kur lejohet kjo.
:::

## Çfarë përfshihet

| Zakonisht aset jomaterial | Zakonisht shpenzim |
|---|---|
| Program kompjuterik i blerë përfundimisht, me licencë shumëvjeçare | Abonimet mujore për programe kompjuterike |
| Një patentë ose markë tregtare që keni paguar për ta fituar | Tarifat e ripërtëritjes |
| Një tarifë franshize ose licence që mbulon disa vjet | Tarifat vjetore të licencës |
| Emri i mirë i paguar në blerjen e një biznesi | Reklama, trajnimi |

Rregullat kontabël dhe tatimore për asetet jomateriale ndryshojnë. Pyesni kontabilistin tuaj cilat nga kostot tuaja plotësojnë kushtet.
