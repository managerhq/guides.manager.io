---
title: "Vietos, pervedimai ir nurašymai"
description: "Sekite atsargas keliose vietose, perkelkite jas iš vienos vietos į kitą ir registruokite prarastas, sugadintas ar sunaudotas atsargas."
sourceHash: "83c1ffe0bb75"
---
## Atsargų vietos

Jei atsargas laikote daugiau nei vienoje vietoje, pavyzdžiui, sandėlyje ir parduotuvėje, dviejuose sandėliuose arba furgone, Manager gali sekti turimą kiekį kiekvienoje iš jų.

### Vietų nustatymas

Eikite į `Settings` → `Inventory Locations`. Visada yra viena integruota vieta, numatytoji, kurią galite pervadinti. Kitas vietas pridėkite spustelėję `New Inventory Location`. Kiekviena vieta turi lauką `Name` ir neprivalomą lauką `Code`.

Kai pridedate pirmąsias vietas, viskas, ką jau turite, yra numatytojoje vietoje. Suskaičiuokite, kas kur yra, ir perkelkite [atsargų pervedimais](#inventory-transfers).

Kai vietos nebenaudojate, atidarykite ją redaguoti ir pažymėkite `Inactive`. Ji dingsta iš sąrašų, o jos istorija išlieka.

### Vietų naudojimas

Kai turite daugiau nei vieną vietą, dokumentai, kuriais prekės fiziškai perkeliamos, klausia, kur:

| Dokumentas | Laukas |
|---|---|
| Prekių įplauka | `To` |
| Pristatymo aktas | `From` |
| Pardavimo sąskaita faktūra su `Also acts as delivery note` | `Inventory Location` |
| Pirkimo sąskaita faktūra su `Also acts as goods receipt` | `Inventory Location` |
| Įplauka, mokėjimas arba avanso apyskaita su atsargų preke | `Inventory Location` |
| Atsargų nurašymas, gamybos užsakymas | `Inventory Location` |

Jei lauką paliekate tuščią, naudojama numatytoji vieta.

### Kiekių pagal vietą peržiūra

- Skirtuke `Inventory Items` spustelėkite prekės `Qty on hand`.
- `Reports` → `Inventory Quantity by Location`.

Vietos taikomos tik kiekiui `Qty on hand`. Nuosavybė ir savikaina sekamos visai prekei: vidutinė savikaina yra ta pati, kad ir kur prekė būtų.

## Atsargų pervedimai

Pervedimas perkelia atsargas iš vienos vietos į kitą. Jis nekeičia nei to, kiek jums priklauso, nei to, kiek tai verta, ir nepaliečia jūsų sąskaitų.

Įjunkite skirtuką `Inventory Transfers` per `Customize`. Spustelėkite `New Inventory Transfer`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Kada prekės buvo perkeltos |
| `Reference` | Neprivaloma |
| `From` | Vieta, iš kurios jos išvežtos |
| `To` | Vieta, į kurią jos atvežtos |
| Eilutės | `Item`, `Qty` |

`Qty on hand` vienoje vietoje sumažėja, o kitoje padidėja. Bendra suma nesikeičia.

Pervedimas perkelia viską, kas fiziškai ten yra, nesvarbu, ar tai vis dar priklauso jums, ar jau išrašėte už tai sąskaitą faktūrą klientui.

## Atsargų nurašymai

Nurašymu pašalinamos atsargos, kurių nebeliko dėl kitos priežasties nei pardavimas:

- sugadintos, pasibaigusio galiojimo arba pavogtos prekės,
- trūkumas, nustatytas skaičiuojant atsargas,
- prekės, kurias sunaudojo pati įmonė arba kurios išdalytos kaip pavyzdžiai.

Įjunkite skirtuką `Inventory Write-offs`. Spustelėkite `New Write-off`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Kada nuostolis įvyko arba buvo nustatytas |
| `Reference` | Neprivaloma |
| `Inventory Location` | Kur atsargos buvo |
| `Description` | Kodėl |
| Eilutės | `Inventory Item`, `Qty` |
| `Account` | Išlaidų sąskaita, kuriai priskiriama savikaina. Įprastiems nuostoliams palikite numatytąją |
| `Tax Code` | Jei pagal jūsų mokesčių taisykles prekės, paimtos savo reikmėms, apmokestinamos |
| `Project`, `Division` | Jei juos naudojate |

### Ką jis daro

`Qty on hand` ir `Qty owned` sumažėja. Prekių savikaina, apskaičiuota pagal jų vieneto savikainą tą dieną, išimama iš sąskaitos `Inventory on hand`.

3 vienetų, kurių vieneto savikaina 6.00, nurašymas:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Inventoriaus nurašymai | 18.00 | |
| Atsargos | | 18.00 |

### Kitos sąskaitos pasirinkimas

| Situacija | Sąskaita |
|---|---|
| Išdalyti pavyzdžiai | Rinkodaros išlaidų sąskaita |
| Biure sunaudotos prekės | Atitinkama išlaidų sąskaita |
| Atsargos, tapusios įmonės įranga | `Fixed assets, at cost`, tada turto vienetas |
| Prekės, kurias pasiėmė savininkas | `Capital Accounts` → savininkas, kaip savininko išėmimas |

## Rastos atsargos: užpajamavimas

Kartais turite daugiau, nei rodo jūsų įrašai: skaičiuodami randate papildomų vienetų, tiekėjas pristatė daugiau, nei nurodė sąskaitoje faktūroje, arba vėl atsiranda prekės, kurias nurašėte. Užpajamavimo skirtuko nėra. Naudokite žurnalo įrašą.

1. `Journal Entries` → `New Journal Entry`.
2. Pažymėkite `Column` → `Item` ir `Column` → `Qty`.
3. Pirmoje eilutėje pasirinkite atsargų prekę. Sąskaita tampa `Inventory on hand`. Lauke `Qty` įveskite rastą kiekį, o lauke `Debit` įveskite tų vienetų vertę.
4. Antroje eilutėje tą pačią sumą įrašykite į sąskaitos, kurią naudojate atsargų koregavimams, kreditą. Paprastai pasirenkama sąskaita, į kurią registruojami jūsų nurašymai, kad inventorizacijos perteklius ir trūkumai būtų sudengiami vienoje vietoje.

Manager vertės už jus neapskaičiuoja. Ją pasirenkate jūs:

| Situacija | Kokią vertę naudoti |
|---|---|
| Skaičiuojant rasti papildomi vienetai | Kiekis × dabartinė prekės `Average cost`. Vidurkis nesikeičia |
| Atsirado anksčiau nurašytos prekės | Pradinio nurašymo suma, kad jis būtų tiksliai atstatytas |
| Prekė, kuri seniai nebuvo pirkta | Kiekis × dabartinė tiekėjo kaina, jei tai leidžia jūsų apskaitos taisyklės |

2 šviestuvų užpajamavimas, kai vidutinė savikaina 196.06:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Atsargos (stalinis šviestuvas, kiekis 2) | 392.12 | |
| Inventoriaus nurašymai | | 392.12 |

Vienu žurnalo įrašu galima užpajamuoti kelias prekes: kiekvienai pridėkite po debeto eilutę ir vieną kredito eilutę bendrai sumai.

## Atsargų skaičiavimas

Atsargas skaičiuokite reguliariai: bent jau metų pabaigoje.

1. Į sąrašą `Inventory Items` pridėkite stulpelį `Qty on hand` ir spustelėkite `Copy to clipboard`, kad įklijuotumėte jį į skaičiuoklę kaip skaičiavimo lapą.
2. Suskaičiuokite.
3. Kiekvienai prekei, kurios suskaičiuotas kiekis yra **mažesnis** už Manager rodomą skaičių, įveskite skirtumo nurašymą.
4. Kiekvienai prekei, kurios suskaičiuotas kiekis yra **didesnis**, pirmiausia išsiaiškinkite, kodėl. Paprastai būna neįvestas pirkimas ar prekių įplauka arba pardavimas įvestas du kartus. Ištaisykite tai. Jei priežasties nerandate, perteklių užpajamuokite. Žr. [Rastos atsargos: užpajamavimas](#stock-you-find-writing-on).
5. Paleiskite `Inventory Cost Correction`.

Norėdami vienu metu įvesti daug nurašymo eilučių, naudokite `Batch Create`. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).
