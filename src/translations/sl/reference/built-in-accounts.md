---
title: "Vgrajeni konti"
description: "Pregled: vsi konti, ki jih Manager ustvari sam, kje so, kdaj se pojavijo in čemu služijo."
sourceHash: "1efad2ad0ded"
---
Manager dodaja konte v vaš [kontni načrt](/accountants/chart-of-accounts/) sproti, ko začnete uporabljati posamezne funkcije. Lahko jih preimenujete, jim določite šifro in jih premaknete v drugo skupino. Izbrisati jih ne morete, dokler je funkcija, ki jih potrebuje, v uporabi. Ko ni več, izginejo sami.

## Bilanca stanja: sredstva

| Konto | Pojavi se, ko | Vsebuje |
|---|---|---|
| `Cash & cash equivalents` | dodate bančni ali gotovinski račun | Skupni saldo vseh bančnih in gotovinskih računov |
| `Accounts receivable` | dodate stranko | Kar vam dolgujejo stranke |
| `Inventory on hand` | dodate artikel na zalogi | Nabavno vrednost zaloge, ki je v vaši lasti |
| `Negative inventory clearing` | dodate artikel na zalogi | Stroške, vezane na artikle, katerih količina v lasti je nič ali negativna. Običajno je prazen |
| `Fixed assets, at cost` | dodate opredmeteno sredstvo | Kar ste plačali za opredmetena sredstva |
| `Fixed assets, accumulated depreciation` | dodate opredmeteno sredstvo | Do zdaj obračunano amortizacijo (negativen znesek) |
| `Intangible assets, at cost` | dodate neopredmeteno sredstvo | Kar ste plačali za neopredmetena sredstva |
| `Intangible assets, accumulated amortization` | dodate neopredmeteno sredstvo | Do zdaj obračunano amortizacijo |
| `Investments` | dodate naložbo | Naložbe po tržni vrednosti |
| `Special Accounts` | dodate razčlenitveni konto | Skupni saldo razčlenitvenih kontov na privzetem nadzornem kontu |
| `Billable time` | zabeležite zaračunljiv delovni čas | Opravljeno delo, ki še ni zaračunano |
| `Billable expenses` | vklopite plačljive stroške | Stroške, ki jih boste prezaračunali strankam |
| `Withholding tax receivable` | ga vklopite v `Settings` → `Withholding tax` | Davek, ki so ga odtegnile stranke in zanj še čakate potrdila |
| `Withholding tax` | zabeležite potrdilo o davčnem odtegljaju | Potrjeni davčni odtegljaj, ki ga lahko uveljavljate |

## Bilanca stanja: obveznosti

| Konto | Pojavi se, ko | Vsebuje |
|---|---|---|
| `Accounts payable` | dodate dobavitelja | Kar dolgujete dobaviteljem |
| `Tax payable` | dodate davčno kodo s stopnjo, ki uporablja privzeti konto | Obračunani davek, zmanjšan za plačani davek: kar dolgujete davčnemu organu |
| `Employee clearing account` | dodate zaposlenega | Kar dolgujete zaposlenim ali oni vam |
| `Expense claims` | dodate plačnika izdatkov | Kar dolgujete osebam, ki so plačale stroške podjetja |
| `Withholding tax payable` | ga vklopite v `Settings` → `Withholding tax` | Davek, ki ste ga odtegnili dobaviteljem in ga dolgujete davčnemu organu |
| `Interdivisional loan` | dodate oddelek | Kar si oddelki dolgujejo med seboj. Za podjetje kot celoto je saldo nič |

## Bilanca stanja: kapital

| Konto | Pojavi se, ko | Vsebuje |
|---|---|---|
| `Retained earnings` | Vedno | Ves dosedanji dobiček in izgubo ter protiknjižbe otvoritvenih saldov in neposredne knjižbe |
| `Capital Accounts` | dodate kapitalski račun | Deleže lastnikov |
| `Inter Account Transfers` | dodate bančni ali gotovinski račun | Prehodni konto za prenose, zabeležene kot ločeno plačilo in prejem. Saldo bi moral biti nič |
| `Suspense` | Vedno, vendar je prikazan le, kadar ima saldo | Zneske, ki jih Manager ni mogel razvrstiti. Saldo bi moral biti nič |

## Izkaz poslovnega izida: prihodki

| Konto | Pojavi se, ko | Vsebuje |
|---|---|---|
| `Inventory - sales` | dodate artikel na zalogi | Prodajo artiklov na zalogi |
| `Billable time - invoiced` | zabeležite zaračunljiv delovni čas | Zaračunani čas |
| `Billable time - movement` | zabeležite zaračunljiv delovni čas | Zabeleženi čas, zmanjšan za zaračunani ali odpisani čas |
| `Billable expenses - invoiced` | vklopite plačljive stroške | Prezaračunane stroške |
| `Late payment fees` | zabeležite zamudne obresti | Zamudne obresti, zaračunane strankam |
| `Investment gains (losses)` | dodate naložbo | Spremembo tržne vrednosti naložb |

## Izkaz poslovnega izida: stroški

| Konto | Pojavi se, ko | Vsebuje |
|---|---|---|
| `Inventory - cost` | dodate artikel na zalogi | Nabavno vrednost prodanih artiklov na zalogi |
| Odpis blaga | zabeležite odpis blaga | Nabavno vrednost odpisane zaloge |
| `Billable expenses - cost` | vklopite plačljive stroške | Nabavno vrednost prezaračunanih stroškov |
| `Fixed assets - depreciation` | dodate opredmeteno sredstvo | Amortizacijo obdobja |
| `Fixed assets - loss on disposal` | odtujite opredmeteno sredstvo | Knjigovodsko vrednost odtujenih sredstev, zmanjšano za kupnino |
| `Intangible assets - amortization` | dodate neopredmeteno sredstvo | Amortizacijo obdobja |
| `Intangible assets - loss on disposal` | odtujite neopredmeteno sredstvo | Knjigovodsko vrednost odtujenih neopredmetenih sredstev, zmanjšano za kupnino |
| `Foreign exchange gains (losses)` | dodate tujo valuto | Tečajne dobičke in izgube, realizirane in nerealizirane |
| `Rounding expense` | na izdanem računu uporabite možnost `Rounding` | Razlike zaradi zaokroževanja |

## Nadzorni konti in njihove različice po meri

Številni zgoraj našteti konti bilance stanja so nadzorni konti: ena vrstica, ki sešteva analitično evidenco. V `Settings` → `Control Accounts` lahko ustvarite dodatne konte vsake vrste in jim dodelite zapise. Ko privzetega konta ne uporablja nič več, izgine. Glejte [Nadzorni konti](/accountants/control-accounts/).

## Konti, ki jih ustvarite sami

Vse ostalo: vaši konti prihodkov od prodaje storitev, vsi običajni stroški, posojila, osnovni kapital ter časovne razmejitve in predplačila. Glejte [Kontni načrt](/accountants/chart-of-accounts/).
