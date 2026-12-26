---
title: "Óefnislegar eignir og afskriftir þeirra"
navTitle: "Óefnislegar eignir"
description: "Hugbúnaður, leyfi, einkaleyfi og viðskiptavild. Sama hugmynd og með rekstrarfjármuni, fyrir það sem ekki er hægt að snerta."
sourceHash: "d767ff305c8a"
---
Óefnisleg eign er eitthvað verðmætt sem hefur ekkert efnislegt form og endist lengur en eitt ár: keyptur hugbúnaður, leyfi, einkaleyfi, vörumerki, sérleyfisgjald, viðskiptavild við kaup á rekstri.

Líkt og með rekstrarfjármuni er kostnaðarverði hennar dreift á nýtingartímann. Fyrir óefnislegar eignir er sú dreifing á ensku kölluð **amortization** í stað „depreciation“; á íslensku heitir hvort tveggja afskrift. Allt annað virkar eins.

| Rekstrarfjármunir | Óefnislegar eignir |
|---|---|
| Flipinn `Fixed Assets` | Flipinn `Intangible Assets` |
| Flipinn `Depreciation Entries` (fyrir rekstrarfjármuni) | Flipinn `Amortization Entries` (fyrir óefnislegar eignir; Manager sýnir sama heiti á báðum) |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Skrefin

1. Kveiktu á flipunum `Intangible Assets` og `Amortization Entries` með `Customize`.
2. Stofnaðu eignina: `New Intangible Asset`, með gildi í `Item name` og `Amortization rate`.
3. Skráðu kaupin með greiðslu eða innkaupareikningi. Veldu `Intangible assets, at cost` á línunni og síðan eignina.
4. Í lok hvers tímabils skráir þú afskrift með `New Amortization Entry`, eða lætur `Reports` → `Amortization Calculation Worksheet` reikna hana og smellir á `New Amortization Entry` í skýrslunni.
5. Þegar eignin er seld eða hefur ekki lengur neitt verðgildi breytir þú henni, hakar við `Disposed intangible asset` og skráir dagsetninguna. Ef þú seldir hana skráir þú fyrst innborgunina á `Intangible assets, at cost` → eignin, nákvæmlega eins og með rekstrarfjármun.

Um hvert skref í smáatriðum getur þú lesið í [Rekstrarfjármunir og afskriftir](/assets/fixed-assets/) og skipt heitunum út samkvæmt töflunni hér að ofan.

Ef þú áttir eignina þegar áður en þú byrjaðir að nota Manager skráir þú kostnaðarverð hennar og afskriftir til þessa undir `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Eign sem varð ekki til við kaup
Ekki eru allar óefnislegar eignir keyptar í einni færslu. Hluti af verði rekstrar sem þú kaupir getur verið viðskiptavild eða viðskiptamannaskrá. Þróunarkostnað sem þú gjaldfærðir í fyrstu gæti síðar þurft að eignfæra, til dæmis sem einkaleyfi. Í þeim tilvikum flytur [dagbókarfærsla](/accountants/journal-entries/) fjárhæðina: debet á `Intangible assets, at cost` → eignin, kredit á lykilinn þar sem kostnaðurinn er núna. Reikningsskilareglurnar sem þú fylgir ráða því hvenær þetta er heimilt.
:::

## Hvað telst með

| Yfirleitt óefnisleg eign | Yfirleitt kostnaður |
|---|---|
| Hugbúnaður sem keyptur er til eignar með leyfi til margra ára | Mánaðarlegar hugbúnaðaráskriftir |
| Einkaleyfi eða vörumerki sem þú greiddir fyrir að eignast | Endurnýjunargjöld |
| Sérleyfis- eða leyfisgjald sem nær til nokkurra ára | Árleg leyfisgjöld |
| Viðskiptavild sem greidd er við kaup á rekstri | Auglýsingar, þjálfun |

Reikningsskila- og skattareglur um óefnislegar eignir eru mismunandi. Spurðu bókarann þinn hvaða kostnaður hjá þér telst með.
