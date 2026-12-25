---
title: "Immaterielle aktiver og amortisering"
navTitle: "Immaterielle aktiver"
description: "Software, licenser, patenter og goodwill. Samme princip som for anlægsaktiver, bare for ting, du ikke kan røre ved."
sourceHash: "d767ff305c8a"
---
Et immaterielt aktiv er noget værdifuldt, som ikke har nogen fysisk form og holder i mere end et år: købt software, en licens, et patent, et varemærke, et franchisegebyr, goodwill fra køb af en virksomhed.

Ligesom for et anlægsaktiv fordeles kostprisen over brugstiden. For immaterielle aktiver kaldes denne fordeling **amortisering** i stedet for afskrivning. Alt andet fungerer på samme måde.

| Anlægsaktiver | Immaterielle aktiver |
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

## Fremgangsmåden

1. Slå `Intangible Assets` og `Amortization Entries` til under `Customize`.
2. Opret aktivet: `New Intangible Asset`, med `Item name` og `Amortization rate`.
3. Registrér købet med en betaling eller en købsfaktura. Vælg `Intangible assets, at cost` på linjen og derefter aktivet.
4. Ved udgangen af hver periode registrerer du amortiseringen med `New Amortization Entry`, eller du lader `Reports` → `Amortization Calculation Worksheet` beregne den og klikker på `New Amortization Entry` i rapporten.
5. Når aktivet bliver solgt eller ikke længere har nogen værdi, så redigér det, sæt flueben i `Disposed intangible asset`, og indtast datoen. Hvis du har solgt det, så registrér først indbetalingen (i Manager: »Kvittering«) på `Intangible assets, at cost` → aktivet, præcis som for et anlægsaktiv.

Vil du se detaljerne i hvert trin, så læs [Anlægsaktiver og afskrivninger](/assets/fixed-assets/), og udskift navnene ved hjælp af tabellen ovenfor.

Hvis du allerede havde aktivet, før du begyndte at bruge Manager, så indtast dets kostpris og amortiseringen indtil da under `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Et aktiv, der ikke stammer fra et køb
Ikke alle immaterielle aktiver købes i én transaktion. En del af prisen for en virksomhed, du køber, kan være goodwill eller en kundeliste. Udviklingsomkostninger, som du først har bogført som udgifter, skal måske senere indregnes som et aktiv, for eksempel et patent. I de tilfælde flytter en [postering](/accountants/journal-entries/) beløbet: Debitér `Intangible assets, at cost` → aktivet, og kreditér den konto, omkostningen står på nu. Dine regnskabsstandarder afgør, hvornår det er tilladt.
:::

## Hvad tæller med

| Som regel et immaterielt aktiv | Som regel en udgift |
|---|---|
| Software, der er købt én gang for alle med en flerårig licens | Månedlige softwareabonnementer |
| Et patent eller varemærke, du har betalt for at erhverve | Fornyelsesgebyrer |
| Et franchise- eller licensgebyr, der dækker flere år | Årlige licensgebyrer |
| Goodwill betalt ved køb af en virksomhed | Reklame, uddannelse |

Regnskabs- og skattereglerne for immaterielle aktiver varierer. Spørg din revisor, hvilke af dine omkostninger der kan indregnes.
