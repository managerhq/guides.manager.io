---
title: "Nematerijalna imovina i amortizacija"
navTitle: "Nematerijalna imovina"
description: "Softver, licence, patenti i gudvil. Ista ideja kao kod stalne imovine, za ono što ne možete da dodirnete."
sourceHash: "d767ff305c8a"
---
Nematerijalna imovina je nešto vredno što nema fizički oblik i traje duže od godinu dana: kupljeni softver, licenca, patent, žig, naknada za franšizu, gudvil nastao kupovinom preduzeća.

Kao i kod stalne imovine, njena nabavna vrednost raspoređuje se na korisni vek. I kod nematerijalne imovine to raspoređivanje zove se **amortizacija**, isto kao kod stalne imovine. Sve ostalo radi na isti način. Zato neki parovi naziva u tabeli ispod na ovom jeziku glase isto (na primer oba taba sa unosima amortizacije, stopa i obračun amortizacije): levi se uvek odnosi na stalnu, a desni na nematerijalnu imovinu.

| Stalna imovina | Nematerijalna imovina |
|---|---|
| Tab `Fixed Assets` | Tab `Intangible Assets` |
| Tab `Depreciation Entries` | Tab `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Koraci

1. Uključite `Intangible Assets` i `Amortization Entries` pomoću opcije `Customize`.
2. Kreirajte sredstvo: `New Intangible Asset`, uz `Item name` i `Amortization rate`.
3. Evidentirajte nabavku isplatom ili ulaznom fakturom. U stavci izaberite `Intangible assets, at cost`, a zatim sredstvo.
4. Na kraju svakog perioda evidentirajte amortizaciju pomoću `New Amortization Entry`, ili prepustite da je izračuna `Reports` → `Amortization Calculation Worksheet` i kliknite na `New Amortization Entry` u izveštaju.
5. Kada se sredstvo proda ili više nema nikakvu vrednost, izmenite ga, označite `Disposed intangible asset` i unesite datum. Ako ste ga prodali, prvo evidentirajte uplatu na `Intangible assets, at cost` → sredstvo, potpuno isto kao kod stalne imovine.

Pojedinosti o svakom koraku pročitajte u vodiču [Stalna imovina i amortizacija](/assets/fixed-assets/) i zamenite nazive prema tabeli iznad.

Ako ste sredstvo imali i pre nego što ste počeli da koristite Manager, unesite njegovu nabavnu vrednost i dotadašnju amortizaciju u `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Sredstvo koje nije nastalo kupovinom
Ne kupuje se svaka nematerijalna imovina jednom transakcijom. Deo cene preduzeća koje kupujete može biti gudvil ili lista kupaca. Troškovi razvoja koje ste prvo proknjižili kao troškove možda će kasnije morati da se vode kao imovina, na primer kao patent. U tim slučajevima iznos se prenosi [nalogom za knjiženje](/accountants/journal-entries/): duguje `Intangible assets, at cost` → sredstvo, potražuje konto na kome se trošak sada nalazi. Vaši računovodstveni standardi određuju kada je to dozvoljeno.
:::

## Šta se računa

| Obično nematerijalna imovina | Obično trošak |
|---|---|
| Softver kupljen trajno, sa višegodišnjom licencom | Mesečne pretplate na softver |
| Patent ili žig čije ste sticanje platili | Naknade za obnavljanje |
| Naknada za franšizu ili licencu koja pokriva više godina | Godišnje naknade za licencu |
| Gudvil plaćen pri kupovini preduzeća | Reklama, obuka |

Računovodstvena i poreska pravila za nematerijalnu imovinu se razlikuju. Pitajte svog računovođu koji se vaši troškovi kvalifikuju.
