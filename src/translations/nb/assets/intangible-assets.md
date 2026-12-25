---
title: "Immaterielle eiendeler og amortisering"
navTitle: "Immaterielle eiendeler"
description: "Programvare, lisenser, patenter og goodwill. Samme tankegang som for anleggsmidler, for ting du ikke kan ta på."
sourceHash: "d767ff305c8a"
---
En immateriell eiendel er noe verdifullt som ikke har fysisk form, og som varer i mer enn ett år: innkjøpt programvare, en lisens, et patent, et varemerke, en franchiseavgift, goodwill fra kjøp av en bedrift.

I likhet med et anleggsmiddel fordeles kostnaden over den økonomiske levetiden. For immaterielle eiendeler kalles denne fordelingen **amortisering** i stedet for avskrivning. Alt annet fungerer på samme måte.

| Anleggsmidler | Immaterielle eiendeler |
|---|---|
| Fanen `Fixed Assets` | Fanen `Intangible Assets` |
| Fanen `Depreciation Entries` | Fanen `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Fremgangsmåten

1. Slå på `Intangible Assets` og `Amortization Entries` med `Customize`.
2. Opprett eiendelen: `New Intangible Asset`, med `Item name` og `Amortization rate`.
3. Registrer kjøpet med en betaling eller en kjøpsfaktura. Velg `Intangible assets, at cost` på linjen og deretter eiendelen.
4. Ved slutten av hver periode registrerer du amortisering med `New Amortization Entry`, eller du lar `Reports` → `Amortization Calculation Worksheet` beregne den og klikker på `New Amortization Entry` i rapporten.
5. Når eiendelen selges eller ikke lenger har noen verdi, redigerer du den, krysser av for `Disposed intangible asset` og legger inn datoen. Hvis du solgte den, registrerer du først innbetalingen (i Manager kalt «Kvittering») mot `Intangible assets, at cost` → eiendelen, akkurat som for et anleggsmiddel.

For detaljene i hvert trinn kan du lese [Anleggsmidler og avskrivning](/assets/fixed-assets/) og bytte ut navnene ved hjelp av tabellen ovenfor.

Hvis du allerede hadde eiendelen før du begynte med Manager, legger du inn kostprisen og amortiseringen til nå under `Settings` → `Starting Balances` → `Intangible Assets`.

::: note En eiendel som ikke stammer fra et kjøp
Ikke alle immaterielle eiendeler kjøpes i én transaksjon. En del av prisen for en bedrift du kjøper, kan være goodwill eller en kundeliste. Utviklingskostnader som du først bokførte som utgifter, må kanskje senere balanseføres som en eiendel, for eksempel et patent. I slike tilfeller flytter du beløpet med en [postering](/accountants/journal-entries/): debiter `Intangible assets, at cost` → eiendelen, krediter kontoen der kostnaden står nå. Regnskapsstandardene dine avgjør når dette er tillatt.
:::

## Hva som regnes med

| Vanligvis en immateriell eiendel | Vanligvis en utgift |
|---|---|
| Programvare kjøpt som engangskjøp med flerårig lisens | Månedlige programvareabonnementer |
| Et patent eller varemerke du har betalt for å erverve | Fornyelsesavgifter |
| En franchise- eller lisensavgift som dekker flere år | Årlige lisensavgifter |
| Goodwill betalt ved kjøp av en bedrift | Reklame, opplæring |

Regnskaps- og skattereglene for immaterielle eiendeler varierer. Spør regnskapsføreren din om hvilke av kostnadene dine som kvalifiserer.
