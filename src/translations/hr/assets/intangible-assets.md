---
title: "Nematerijalna imovina i amortizacija"
navTitle: "Nematerijalna imovina"
description: "Softver, licencije, patenti i goodwill. Ista zamisao kao kod osnovnih sredstava, za ono što ne možete dotaknuti."
sourceHash: "d767ff305c8a"
---
Nematerijalna imovina je nešto vrijedno što nema fizički oblik i traje dulje od godinu dana: kupljeni softver, licencija, patent, zaštitni znak, naknada za franšizu, goodwill nastao kupnjom poduzeća.

Kao i kod osnovnog sredstva, njezin se trošak nabave raspoređuje na vijek uporabe. To se raspoređivanje i kod nematerijalne imovine zove **amortizacija**, jednako kao kod osnovnih sredstava. I sve ostalo radi na isti način.

| Osnovna sredstva | Nematerijalna imovina |
|---|---|
| Kartica `Fixed Assets` | Kartica `Intangible Assets` |
| Kartica `Depreciation Entries` | Kartica `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Koraci

1. Kartice `Intangible Assets` i `Amortization Entries` uključite pomoću opcije `Customize`.
2. Izradite imovinu: `New Intangible Asset`, uz popunjena polja `Item name` i `Amortization rate`.
3. Kupnju evidentirajte isplatnicom ili ulaznim računom. Na retku odaberite `Intangible assets, at cost`, a zatim imovinu.
4. Na kraju svakog razdoblja evidentirajte amortizaciju pomoću `New Amortization Entry`, ili neka je izračuna `Reports` → `Amortization Calculation Worksheet`, a vi na izvještaju kliknite `New Amortization Entry`.
5. Kad se imovina proda ili više nema nikakvu vrijednost, uredite je, označite `Disposed intangible asset` i unesite datum. Ako ste je prodali, prvo evidentirajte uplatnicu na `Intangible assets, at cost` → imovina, jednako kao kod osnovnog sredstva.

Pojedinosti svakog koraka pročitajte u vodiču [Osnovna sredstva i amortizacija](/assets/fixed-assets/), a nazive zamijenite prema gornjoj tablici.

Ako ste imovinu imali i prije nego što ste počeli raditi s Managerom, njezin trošak nabave i dotadašnju amortizaciju unesite u `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Imovina koja nije nastala kupnjom
Ne kupuje se svaka nematerijalna imovina jednom transakcijom. Dio cijene poduzeća koje kupujete može biti goodwill ili popis kupaca. Troškove razvoja koje ste prvo knjižili kao rashod možda će poslije trebati iskazati kao imovinu, na primjer patent. U tim slučajevima iznos prenosi [temeljnica](/accountants/journal-entries/): duguje `Intangible assets, at cost` → imovina, potražuje konto na kojem se trošak sada nalazi. Vaši računovodstveni standardi određuju kada je to dopušteno.
:::

## Što se ubraja

| Obično nematerijalna imovina | Obično trošak |
|---|---|
| Softver kupljen u vlasništvo s višegodišnjom licencijom | Mjesečne pretplate na softver |
| Patent ili zaštitni znak čije ste stjecanje platili | Naknade za obnovu |
| Naknada za franšizu ili licenciju koja pokriva više godina | Godišnje naknade za licenciju |
| Goodwill plaćen pri kupnji poduzeća | Oglašavanje, obuka |

Računovodstvena i porezna pravila za nematerijalnu imovinu razlikuju se. Pitajte svog računovođu koji vaši troškovi ispunjavaju uvjete.
