---
title: "Nematerijalna imovina i amortizacija"
navTitle: "Nematerijalna imovina"
description: "Softver, licence, patenti i goodwill. Ista ideja kao kod stalnih sredstava, za ono što se ne može dotaknuti."
sourceHash: "d767ff305c8a"
---
Nematerijalna imovina je nešto vrijedno što nema fizički oblik i traje duže od godinu dana: kupljeni softver, licenca, patent, zaštitni znak, naknada za franšizu, goodwill nastao kupovinom firme.

Kao i kod stalnog sredstva, njen trošak se raspoređuje na vijek upotrebe. To se raspoređivanje i kod nematerijalne imovine zove **amortizacija**, samo što Manager za nju ima zasebne kartice i konta. Sve ostalo radi na isti način.

| Stalna sredstva | Nematerijalna imovina |
|---|---|
| Kartica `Fixed Assets` | Kartica `Intangible Assets` |
| Kartica `Depreciation Entries` (za stalna sredstva) | Kartica `Amortization Entries` (za nematerijalnu imovinu; Manager obje zove isto) |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Koraci

1. Uključite `Intangible Assets` i `Amortization Entries` preko opcije `Customize`.
2. Izradite imovinu: `New Intangible Asset`, i unesite `Item name` i `Amortization rate`.
3. Evidentirajte kupovinu isplatom ili računom nabavke. U redu izaberite `Intangible assets, at cost`, a zatim imovinu.
4. Na kraju svakog perioda evidentirajte amortizaciju pomoću `New Amortization Entry`, ili pustite da je izračuna `Reports` → `Amortization Calculation Worksheet`, pa na izvještaju kliknite `New Amortization Entry`.
5. Kada se imovina proda ili više nema nikakvu vrijednost, uredite je, označite `Disposed intangible asset` i unesite datum. Ako ste je prodali, prvo evidentirajte priznanicu na `Intangible assets, at cost` → imovina, isto kao kod stalnog sredstva.

Za pojedinosti svakog koraka pročitajte [Stalna sredstva i amortizacija](/assets/fixed-assets/) i zamijenite nazive prema tabeli iznad.

Ako ste imovinu posjedovali i prije nego što ste počeli koristiti Manager, unesite njenu nabavnu vrijednost i dotadašnju amortizaciju pod `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Imovina koja nije nastala kupovinom
Ne kupuje se svaka nematerijalna imovina jednom transakcijom. Dio cijene firme koju kupite može biti goodwill ili lista kupaca. Troškove razvoja koje ste prvo knjižili kao rashode možda ćete kasnije morati voditi kao imovinu, na primjer kao patent. U tim slučajevima iznos se prenosi [unosom u dnevnik](/accountants/journal-entries/): duguje `Intangible assets, at cost` → imovina, potražuje konto na kojem se trošak sada nalazi. Vaši računovodstveni standardi određuju kada je to dopušteno.
:::

## Šta se ubraja

| Obično nematerijalna imovina | Obično trošak |
|---|---|
| Softver kupljen u cijelosti, s višegodišnjom licencom | Mjesečne pretplate na softver |
| Patent ili zaštitni znak čije ste sticanje platili | Naknade za obnavljanje |
| Naknada za franšizu ili licencu koja pokriva više godina | Godišnje naknade za licencu |
| Goodwill plaćen pri kupovini firme | Reklama, obuka |

Računovodstveni i porezni propisi za nematerijalnu imovinu se razlikuju. Pitajte svog računovođu koji od vaših troškova ispunjavaju uslove.
