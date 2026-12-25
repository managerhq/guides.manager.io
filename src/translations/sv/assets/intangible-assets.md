---
title: "Immateriella tillgångar och avskrivningar"
navTitle: "Immateriella tillgångar"
description: "Programvara, licenser, patent och goodwill. Samma tanke som för anläggningstillgångar, men för sådant du inte kan ta på."
sourceHash: "d767ff305c8a"
---
En immateriell tillgång är något värdefullt som saknar fysisk form och varar längre än ett år: köpt programvara, en licens, ett patent, ett varumärke, en franchiseavgift, goodwill från ett företagsförvärv.

Precis som för en anläggningstillgång fördelas anskaffningsvärdet över nyttjandeperioden. Även den fördelningen heter **avskrivning** på svenska, men Manager håller den åtskild från avskrivningen på anläggningstillgångar, med egna flikar och konton. Allt annat fungerar på samma sätt.

| Anläggningstillgångar | Immateriella tillgångar |
|---|---|
| Fliken `Fixed Assets` | Fliken `Intangible Assets` |
| Fliken `Depreciation Entries` | Fliken `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Stegen

1. Aktivera `Intangible Assets` och `Amortization Entries` med `Customize`.
2. Skapa tillgången: `New Intangible Asset`, med ett `Item name` och en `Amortization rate`.
3. Registrera köpet med en betalning eller inköpsfaktura. Välj `Intangible assets, at cost` på raden och därefter tillgången.
4. I slutet av varje period registrerar du avskrivningen med `New Amortization Entry`, eller låter `Reports` → `Amortization Calculation Worksheet` räkna ut den och klickar på `New Amortization Entry` i rapporten.
5. När tillgången säljs eller inte längre har något värde redigerar du den, markerar `Disposed intangible asset` och anger datumet. Om du sålde den registrerar du först inbetalningen mot `Intangible assets, at cost` → tillgången, precis som för en anläggningstillgång.

Detaljerna i varje steg hittar du i [Anläggningstillgångar och avskrivningar](/assets/fixed-assets/). Byt bara ut namnen med hjälp av tabellen ovan.

Om du innehade tillgången redan innan du började med Manager anger du dess anskaffningsvärde och avskrivningarna hittills under `Settings` → `Starting Balances` → `Intangible Assets`.

::: note En tillgång som inte kom från ett köp
Alla immateriella tillgångar köps inte i en enda transaktion. En del av priset för ett företag du köper kan vara goodwill eller ett kundregister. Utvecklingsutgifter som du först har kostnadsfört kan senare behöva tas upp som en tillgång, till exempel ett patent. I de fallen flyttar du beloppet med en [journalpost](/accountants/journal-entries/): debitera `Intangible assets, at cost` → tillgången, kreditera det konto där kostnaden ligger nu. Dina redovisningsregler avgör när detta är tillåtet.
:::

## Vad som räknas

| Oftast en immateriell tillgång | Oftast en kostnad |
|---|---|
| Programvara som köps en gång för alla, med flerårig licens | Månadsabonnemang på programvara |
| Ett patent eller varumärke som du har betalat för att förvärva | Förnyelseavgifter |
| En franchise- eller licensavgift som gäller flera år | Årliga licensavgifter |
| Goodwill som betalas vid ett företagsförvärv | Reklam, utbildning |

Redovisnings- och skattereglerna för immateriella tillgångar varierar. Fråga din redovisningskonsult vilka av dina kostnader som uppfyller kraven.
