---
title: "Apmokamas laikas ir klientui perrašomos išlaidos"
navTitle: "Apmokamas laikas ir išlaidos"
description: "Dirbtas valandas ir kliento vardu apmokėtas išlaidas registruokite iš karto, o sąskaitą faktūrą už jas vėliau išrašykite vienu veiksmu."
sourceHash: "ae06c467bf8b"
---
Jei už darbą imate valandinį mokestį arba apmokate išlaidas už klientą ir vėliau jas perrašote jam, reikia vietos, kur šios sumos kauptųsi, kol išrašysite sąskaitą faktūrą. Manager turi po vieną tokią vietą kiekvienam atvejui.

## Apmokamas laikas

### Nustatymas

Skirtuką `Billable Time` įjunkite spustelėję `Customize`. Jei klientui taikomas įprastas valandinis įkainis, įveskite jį kliento kortelėje: `Autofill` → `Billable Time` → `Hourly rate`.

### Laiko registravimas

Atidarykite skirtuką `Billable Time` ir spustelėkite `New Billable Time`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Diena, kai darbas atliktas |
| `Customer` | Kam jis atliktas |
| `Description` | Kas padaryta. Šis tekstas taps sąskaitos faktūros eilutės tekstu |
| `Hourly rate` | Užpildomas iš kliento kortelės |
| `Hours`, `Minutes` | Sugaištas laikas |
| `Status` | Iš pradžių `Uninvoiced`. Nekeiskite: išrašant sąskaitą faktūrą būsena pasikeičia pati |

Apmokamas laikas yra įrašas apie darbą, už kurį imsite mokestį. Tai nėra darbo laiko apskaitos priemonė: jame nėra pradžios ir pabaigos laiko, ir jis neperduodamas į algalapius.

Norėdami užregistruoti, kas atliko darbą arba koks tai buvo darbas, apmokamam laikui pridėkite [pasirinktinių laukų](/customize/custom-fields/), pavyzdžiui, darbuotojo vardą arba paslaugų rūšių sąrašą. Juos galima rodyti kaip skirtuko stulpelius, pagal kuriuos galite ieškoti ir rikiuoti.

### Sąskaitos faktūros išrašymas

1. Atidarykite skirtuką `Customers`. Stulpelyje `Uninvoiced` rodoma kiekvieno kliento laiko, už kurį sąskaita faktūra dar neišrašyta, vertė.
2. Spustelėkite sumą. Manager pateikia įrašų sąrašą.
3. Pažymėkite tuos, už kuriuos išrašote sąskaitą faktūrą, ir spustelėkite `New Sales Invoice`.

Manager sukuria sąskaitą faktūrą su eilute kiekvienam įrašui ir pakeičia tų įrašų būseną į `Invoiced`. Dabar prie kiekvieno įrašo rodoma sąskaita faktūra, į kurią jis įtrauktas.

Tai įprasta sąskaita faktūra. Prieš siųsdami spustelėkite `Edit`, jei norite pridėti kitų eilučių, pakeisti kainą ar suteikti nuolaidą. Pradėkite nuo sąrašo `Uninvoiced`, o kitas eilutes pridėkite vėliau: sąskaitoje faktūroje nėra mygtuko laikui įtraukti.

### Kai imate mažiau, nei užregistravote

| Kada | Ką daryti |
|---|---|
| Prieš išrašant sąskaitą faktūrą, kai už laiką niekada neimsite mokesčio | Redaguokite įrašą ir lauke `Status` nustatykite `Written-off` |
| Prieš išrašant sąskaitą faktūrą, kai mokestį imsite tik už dalį | Redaguokite įrašą ir sumažinkite laiką arba įkainį |
| Išrašant sąskaitą faktūrą | Redaguokite naują sąskaitą faktūrą ir sumažinkite kainą arba eilutėje įveskite `Discount` |
| Išrašius sąskaitą faktūrą | [Kreditinė sąskaita](/sales/credit-notes/) su eilute į sąskaitą `Billable time - invoiced`, pasirinkus sąskaitą faktūrą. Jei klientas tiesiog negali sumokėti, skolą nurašykite: žr. [Žurnalo įrašai](/accountants/journal-entries/) |

### Būsenos

| Būsena | Reikšmė |
|---|---|
| `Uninvoiced` | Užregistruota ir laukia sąskaitos faktūros |
| `Invoiced` | Įtraukta į pardavimo sąskaitą faktūrą |
| `Written-off` | Mokestis nebus imamas. Redaguokite įrašą, nustatykite būseną ir datą, kada nusprendėte jo neimti |

### Kaip tai veikia jūsų apskaitą

::: accountant
Apmokamas laikas pripažįstamas pajamomis tada, kai darbas atliktas, o ne tada, kai išrašoma sąskaita faktūra.

Kai užregistruojamas 300 sumos įrašas:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Apmokėtinas laikas (turtas) | 300.00 | |
| Apmokėtino laiko apyvarta (pajamos) | | 300.00 |

Kai išrašoma sąskaita faktūra, šis įrašas sąskaitos faktūros data atstatomas, o sąskaitos faktūros eilutė kredituoja sąskaitą `Billable time - invoiced`:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos | 300.00 | |
| Apmokestinamo laiko sąskaita faktūra (pajamos) | | 300.00 |
| Apmokėtino laiko apyvarta (pajamos) | 300.00 | |
| Apmokėtinas laikas (turtas) | | 300.00 |

Grynosios pajamos per abu žingsnius yra 300, ir jos pripažintos tada, kai darbas buvo atliktas. Balanso eilutė `Billable time` yra jūsų atliktas darbas, už kurį sąskaita faktūra dar neišrašyta. Nurašymas atstato pirmąjį įrašą nurašymo data.

Jei sąskaitoje faktūroje pakeičiate kainą, pasikeičia tik eilutė `Billable time - invoiced`. Atstatoma visada užregistruota 300 suma. Jei už laiką išrašote 250 sumos sąskaitą faktūrą, pajamos galiausiai yra 250: anksčiau pripažinti 300, minus atstatyti 300, plius 250 pagal sąskaitą faktūrą.
:::

Paprastai tariant: laikas, už kurį sąskaita faktūra dar neišrašyta, skirtuke `Summary` rodomas kaip turtas ir jau įskaičiuojamas į pajamas.

`Reports` → `Billable Time Summary` pateikia sumas pagal klientus.

## Klientui perrašomos išlaidos

Klientui perrašomos išlaidos yra išlaidos, kurias apmokate už klientą ir vėliau įtrauksite į jam išrašomą sąskaitą faktūrą: kurjeris, dokumentų pateikimo mokestis, medžiagos jo užsakymui. Programoje Manager jos vadinamos „Apmokestinamos išlaidos“.

### Nustatymas

Eikite į `Settings` → `Billable Expenses` ir pažymėkite `Enabled`. Manager prideda sąskaitą `Billable expenses`.

### Išlaidų registravimas

Registruodami mokėjimą, pirkimo sąskaitą faktūrą arba avanso apyskaitą už šias išlaidas, eilutėje kaip sąskaitą pasirinkite `Billable expenses`, o tada pasirinkite `Customer`.

Šiuo metu tai dar nėra jūsų išlaidos. Suma lieka balanse kaip atgautina.

Tą patį galite padaryti ir žurnalo įrašo eilutėje. Tiekėjo [debetinis dokumentas](/purchases/debit-notes/) už išlaidas, kurias buvote pažymėję kaip perrašomas klientui, taip pat registruojamas į `Billable expenses` ir tam pačiam klientui. Jis rodomas kaip neigiama perrašytina suma.

::: note Mokestis nuo išlaidų
- **Mokestis, kurį galite susigrąžinti** (PVM arba GST nuo jūsų pirkimų): pirkimo eilutėje kaip įprasta naudokite mokesčio kodą. Mokestis patenka į jūsų mokesčio sąskaitą, o klientui perrašoma tik išlaidų suma be mokesčio.
- **Mokestis, kurio susigrąžinti negalite**: mokesčio kodo nenaudokite ir įveskite visą kainą. Mokestis yra klientui perrašomų išlaidų dalis.
:::

### Sąskaitos faktūros išrašymas

Išlaidos rodomos tame pačiame skirtuko `Customers` stulpelyje `Uninvoiced` kartu su apmokamu laiku. Spustelėkite sumą, pažymėkite išlaidas ir spustelėkite `New Sales Invoice`.

::: accountant
Išrašant sąskaitą faktūrą, jos eilutė kredituoja sąskaitą `Billable expenses - invoiced` (pajamos), o pradinės išlaidos iš turto sąskaitos `Billable expenses` perkeliamos į sąskaitą `Billable expenses - cost` (išlaidos). Tada pelno (nuostolių) ataskaitoje perrašyta suma ir jos savikaina rodomos atskirose eilutėse.
:::

Jei sąraše yra neigiama suma iš debetinio dokumento, pažymėkite ją kartu su išlaidomis, su kuriomis ji susijusi. Kitaip klientui perrašysite visas išlaidas, o tiekėjo kreditas liks jums.

### Antkainis ir nuolaida

Sąskaitos faktūros eilutėje iš pradžių įrašoma išlaidų suma. Pakeiskite kainą sąskaitoje faktūroje, jei pridedate maržą arba nusprendžiate dalį išlaidų padengti patys. Keičiasi tik suma, patenkanti į sąskaitą `Billable expenses - invoiced`. Suma, perkeliama į sąskaitą `Billable expenses - cost`, visada yra tai, ką sumokėjote, todėl šių dviejų sąskaitų skirtumas yra jūsų pelnas arba nuostolis iš perrašomų išlaidų.

::: example
Už medžiagas klientui sumokėjote 350, o sąskaitą faktūrą jam išrašote 400 sumai. `Billable expenses - invoiced` rodo 400, `Billable expenses - cost` rodo 350, o pelnas yra 50.
:::

### Išlaidos, kurių neatgausite

| Kada | Ką daryti |
|---|---|
| Prieš išrašant sąskaitą faktūrą | Redaguokite mokėjimą arba pirkimo sąskaitą faktūrą ir eilutėje pakeiskite sąskaitą iš `Billable expenses` į įprastą išlaidų sąskaitą. Išlaidos tampa jūsų pačių sąnaudomis |
| Išrašant sąskaitą faktūrą | Sumažinkite kainą arba sąskaitos faktūros eilutėje įveskite `Discount`. 100% nuolaida reiškia, kad išlaidas padengiate patys |
| Išrašius sąskaitą faktūrą | [Kreditinė sąskaita](/sales/credit-notes/) su eilute į sąskaitą `Billable expenses - invoiced`. Ji sumažina kliento skolą, o išlaidos lieka kaip buvusios. Pačios sąskaitos `Billable expenses` kreditinėje sąskaitoje pasirinkti negalima |

### Išlaidų įtraukimas į sąskaitą faktūrą ranka

Saugiausia naudoti sąrašą `Uninvoiced`. Jei perrašomą sumą į sąskaitą faktūrą įvedate patys, eilutėje kaip sąskaitą pasirinkite `Billable expenses - invoiced`. Tada nurodykite programai Manager, kurioms išlaidoms ji priklauso:

- **Išlaidos jau užregistruotos.** Redaguokite mokėjimą arba pirkimo sąskaitą faktūrą. Eilutėje `Billable expenses` pakeiskite lauko `Invoice` reikšmę iš `Uninvoiced` į tą pardavimo sąskaitą faktūrą.
- **Išlaidos atsiras vėliau.** Jas registruodami pasirinkite `Billable expenses`, klientą, o lauke `Invoice` nurodykite tą pardavimo sąskaitą faktūrą.

::: warning
Jei šį žingsnį praleisite, išlaidos liks sąskaitoje `Billable expenses`, lyg už jas sąskaita faktūra dar nebūtų išrašyta. Ir jūsų turtas, ir pelnas bus padidinti, kol išlaidų nesusiesite.
:::
