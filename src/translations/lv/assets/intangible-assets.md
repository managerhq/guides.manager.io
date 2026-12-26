---
title: "Nemateriālie aktīvi un amortizācija"
navTitle: "Nemateriālie aktīvi"
description: "Programmatūra, licences, patenti un nemateriālā vērtība. Tā pati doma, kas pamatlīdzekļiem, tikai lietām, kurām nevar pieskarties."
sourceHash: "d767ff305c8a"
---
Nemateriālais aktīvs ir kaut kas vērtīgs, kam nav fiziskas formas un kas kalpo ilgāk par gadu: nopirkta programmatūra, licence, patents, preču zīme, franšīzes maksa, nemateriālā vērtība, kas radusies, pērkot uzņēmumu.

Tāpat kā pamatlīdzeklim (ekrānā „Ilgtermiņa aktīvi”), tā izmaksas tiek sadalītas pa lietderīgās lietošanas laiku. Nemateriālajiem aktīviem šo sadalīšanu sauc par **amortizāciju**, nevis nolietojumu. Viss pārējais darbojas tāpat.

| Pamatlīdzekļi | Nemateriālie aktīvi |
|---|---|
| Cilne `Fixed Assets` | Cilne `Intangible Assets` |
| Cilne `Depreciation Entries` | Cilne `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Soļi

1. Ieslēdziet cilnes `Intangible Assets` un `Amortization Entries`, noklikšķinot uz `Customize`.
2. Izveidojiet aktīvu: `New Intangible Asset`, aizpildot laukus `Item name` un `Amortization rate`.
3. Reģistrējiet pirkumu ar maksājumu vai pirkuma rēķinu. Rindā izvēlieties `Intangible assets, at cost` un pēc tam aktīvu.
4. Katra perioda beigās reģistrējiet amortizāciju ar `New Amortization Entry` vai ļaujiet to aprēķināt pārskatam `Reports` → `Amortization Calculation Worksheet` un pārskatā noklikšķiniet uz `New Amortization Entry`.
5. Kad aktīvs ir pārdots vai tam vairs nav vērtības, labojiet to, atzīmējiet `Disposed intangible asset` un ievadiet datumu. Ja to pārdevāt, vispirms reģistrējiet kvīti (cilne „Ieņēmumi”) uz `Intangible assets, at cost` → aktīvs, tieši tāpat kā pamatlīdzeklim.

Katra soļa sīkāku aprakstu lasiet rakstā [Pamatlīdzekļi un nolietojums](/assets/fixed-assets/), nosaukumus aizstājot pēc iepriekš dotās tabulas.

Ja aktīvs jums piederēja jau pirms darba sākšanas ar programmu Manager, ievadiet tā iegādes izmaksas un līdzšinējo amortizāciju sadaļā `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Aktīvs, kas nav radies no pirkuma
Ne katrs nemateriālais aktīvs tiek nopirkts ar vienu darījumu. Daļa no cenas, ko maksājat par uzņēmumu, var būt nemateriālā vērtība vai klientu saraksts. Izstrādes izmaksas, ko sākumā iegrāmatojāt kā izdevumus, vēlāk var nākties uzrādīt kā aktīvu, piemēram, patentu. Šādos gadījumos summu pārnes ar [žurnāla ierakstu](/accountants/journal-entries/): debetējiet `Intangible assets, at cost` → aktīvs, kreditējiet kontu, kurā izmaksas atrodas pašlaik. Kad tas ir atļauts, nosaka jūsu grāmatvedības standarti.
:::

## Kas tiek uzskatīts par nemateriālo aktīvu

| Parasti nemateriālais aktīvs | Parasti izdevumi |
|---|---|
| Programmatūra, kas nopirkta īpašumā ar vairāku gadu licenci | Programmatūras mēneša abonementi |
| Patents vai preču zīme, par kuras iegūšanu samaksājāt | Atjaunošanas maksas |
| Franšīzes vai licences maksa, kas attiecas uz vairākiem gadiem | Gada licences maksas |
| Nemateriālā vērtība, kas samaksāta, pērkot uzņēmumu | Reklāma, apmācības |

Grāmatvedības un nodokļu noteikumi par nemateriālajiem aktīviem atšķiras. Jautājiet savam grāmatvedim, kuras no jūsu izmaksām atbilst.
