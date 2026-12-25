---
title: "Neopredmetena sredstva in amortizacija"
description: "Programska oprema, licence, patenti in dobro ime. Enaka zamisel kot pri opredmetenih sredstvih, le za stvari, ki se jih ne morete dotakniti."
navTitle: "Neopredmetena sredstva"
sourceHash: "d767ff305c8a"
---
Neopredmeteno sredstvo je nekaj vrednega, kar nima fizične oblike in traja več kot eno leto: kupljena programska oprema, licenca, patent, blagovna znamka, franšizna pristojbina, dobro ime, pridobljeno z nakupom podjetja.

Tako kot pri opredmetenem sredstvu se njegova nabavna vrednost razporedi na dobo koristnosti. Tudi pri neopredmetenih sredstvih se to razporejanje imenuje **amortizacija**, enako kot pri opredmetenih. Vse drugo deluje na enak način. Zato Manager stopnjo amortizacije in razpredelnico za izračun amortizacije pri obeh vrstah sredstev imenuje enako.

| Opredmetena sredstva | Neopredmetena sredstva |
|---|---|
| Zavihek `Fixed Assets` | Zavihek `Intangible Assets` |
| Zavihek `Depreciation Entries` | Zavihek `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Koraki

1. Zavihka `Intangible Assets` in `Amortization Entries` vključite z gumbom `Customize`.
2. Ustvarite sredstvo: `New Intangible Asset`, z izpolnjenima poljema `Item name` in `Amortization rate`.
3. Nakup zabeležite s plačilom ali prejetim računom. V vrstici izberite `Intangible assets, at cost` in nato sredstvo.
4. Ob koncu vsakega obdobja zabeležite amortizacijo z gumbom `New Amortization Entry` ali pa naj jo izračuna `Reports` → `Amortization Calculation Worksheet`, nato na poročilu kliknite `New Amortization Entry`.
5. Ko je sredstvo prodano ali nima več nobene vrednosti, ga uredite, označite `Disposed intangible asset` in vnesite datum. Če ste ga prodali, najprej zabeležite prejem na `Intangible assets, at cost` → sredstvo, povsem enako kot pri opredmetenem sredstvu.

Podrobnosti posameznega koraka preberite v vodniku [Opredmetena sredstva in amortizacija](/assets/fixed-assets/), imena pa zamenjajte po zgornji preglednici.

Če ste sredstvo imeli že pred začetkom dela z Managerjem, njegovo nabavno vrednost in dotedanjo amortizacijo vnesite pod `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Sredstvo, ki ni nastalo z nakupom
Vsako neopredmeteno sredstvo ni kupljeno z eno transakcijo. Del cene podjetja, ki ga kupite, je lahko dobro ime ali seznam strank. Stroške razvoja, ki ste jih najprej knjižili med stroške, bo morda pozneje treba izkazati kot sredstvo, na primer patent. V teh primerih znesek prenesete s [temeljnico](/accountants/journal-entries/): v breme `Intangible assets, at cost` → sredstvo, v dobro konta, na katerem je strošek zdaj. Kdaj je to dovoljeno, določajo vaši računovodski standardi.
:::

## Kaj šteje

| Običajno neopredmeteno sredstvo | Običajno strošek |
|---|---|
| Programska oprema, kupljena v celoti, z večletno licenco | Mesečne naročnine na programsko opremo |
| Patent ali blagovna znamka, za pridobitev katere ste plačali | Pristojbine za podaljšanje |
| Franšizna ali licenčna pristojbina, ki pokriva več let | Letne licenčnine |
| Dobro ime, plačano ob nakupu podjetja | Oglaševanje, usposabljanje |

Računovodska in davčna pravila za neopredmetena sredstva se razlikujejo. Vprašajte svojega računovodjo, kateri vaši stroški izpolnjujejo pogoje.
