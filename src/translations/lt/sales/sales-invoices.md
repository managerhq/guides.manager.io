---
title: "Pardavimo sąskaitos faktūros"
description: "Sukurkite sąskaitą faktūrą, supraskite kiekvieną formos parinktį ir išmokite skaityti sąskaitų faktūrų būsenas."
sourceHash: "dc61139d94e2"
---
Pardavimo sąskaita faktūra nurodo klientui, kiek jis jums skolingas ir iki kada turi sumokėti. Jūsų apskaitoje išrašymo dieną ji padaro du dalykus: užregistruoja pajamas ir užregistruoja, kad klientas jums skolingas.

::: note Sumokėta iš karto? Sąskaitos faktūros nereikia
Sąskaita faktūra skirta klientui, kuris moka vėliau. Jei klientas sumoka pardavimo metu, vietoj jos užregistruokite įplauką ir jos eilutėje pasirinkite pardavimų sąskaitą arba prekę: žr. [Pardavimas už grynuosius](/banking/receipts-and-payments/#a-cash-sale). Išimtis – pardavimas su išskaičiuojamuoju mokesčiu: jam sąskaita faktūra būtina, net jei sumokama iš karto.
:::

Skirtukus `Customers` ir `Sales Invoices` įjunkite spustelėję `Customize`.

## Sąskaitos faktūros sukūrimas

Atidarykite skirtuką `Sales Invoices` ir spustelėkite `New Sales Invoice`.

### Formos viršus

| Laukas | Ką įvesti |
|---|---|
| `Issue date` | Sąskaitos faktūros data. Pajamos skaičiuojamos nuo šios datos |
| `Due date` | `Immediate`, `Net` nurodytą dienų skaičių nuo išrašymo datos arba `By` konkrečios datos |
| `Reference` | Sąskaitos faktūros numeris. Pažymėkite `Automatic reference`, ir Manager naudos numerį, einantį po didžiausio jau panaudoto. Iš esamų numerių skaitomi tik skaitmenys, todėl naudodami automatinį numeravimą venkite priešdėlių, tokių kaip INV-: žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Kam išrašote sąskaitą faktūrą. Užpildomos jo mokėjimo sąlygos ir sąskaitos faktūros pateikimo adresas |
| `Sales Quote`, `Sales Order` | Neprivalomos sąsajos su pasiūlymu ar užsakymu, iš kurio ši sąskaita faktūra atsirado. Rodomi pasirinkus klientą |
| `Billing address` | Iš kliento kortelės. Šiai sąskaitai faktūrai jį galite pakeisti |
| `Exchange rate` | Tik klientams, kurių valiuta užsienio |
| `Description` | Neprivaloma visos sąskaitos faktūros antraštė |

### Eilutės

| Stulpelis | Ką įvesti |
|---|---|
| `Item` | Atsargų prekė, ne atsargų prekė arba rinkinys. Pasirinkus prekę ar rinkinį, užpildomas aprašymas, kaina, sąskaita ir mokesčio kodas |
| `Account` | Eilutės pajamų sąskaita. Užpildoma, jei pasirinkote prekę |
| `Description` | Už ką imate mokestį |
| `Qty` | Kiekis |
| `Unit price` | Vieno vieneto kaina |
| `Discount` | Rodomas, jei įjungiate nuolaidos stulpelį. Procentas arba suma |
| `Tax Code` | Rodomas, kai turite mokesčių kodų |
| `Project`, `Division` | Rodomi, jei juos naudojate |

Eilutės suma = `Qty` × `Unit price` − `Discount`. Daugiau eilučių pridėsite spustelėję `Add line`.

Stulpelyje `Discount` įvesta nuolaida į atskirą sąskaitą neregistruojama. Ji sumažina eilutės sumą, todėl užregistruojama mažiau pajamų, lygiai taip pat, lyg būtumėte įvedę mažesnę kainą. Jei suteiktas nuolaidas norite matyti apskaitoje kaip atskirą skaičių, vietoj to pridėkite atskirą eilutę: pasirinkite sąskaitą, pavyzdžiui, „Suteiktos nuolaidos“, aprašykite nuolaidą ir įveskite ją kaip neigiamą `Unit price`.

Prekės nėra būtinos. Paprastame versle užtenka įvesti aprašymą, pasirinkti pardavimų sąskaitą ir įvesti kainą. Prekės sutaupo rašymo, kai nuolat parduodate tuos pačius dalykus: žr. [Ne atsargų prekės](#non-inventory-items) toliau.

### Parinktys

Po eilutėmis yra žymimųjų langelių sąrašas. Kiekvienas įjungia kurią nors funkciją šiai sąskaitai faktūrai.

| Parinktis | Ką ji daro |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Rodo šiuos stulpelius |
| `Amounts are tax inclusive` | Jūsų įvestos kainos jau su mokesčiu. Jei nepažymėta, mokestis pridedamas papildomai |
| `Rounding` | Suapvalina bendrą sąskaitos faktūros sumą. Skirtumas patenka į sąskaitą `Rounding expense` |
| `Withholding tax` | Klientams, kurie mokėdami jums privalo išskaičiuoti mokestį. Žr. [Išskaičiuojamasis mokestis](/tax/withholding-tax/) |
| `Early payment discount` | Siūlo nuolaidą, jei sumokama per nurodytą dienų skaičių |
| `Late payment fees` | Skaičiuoja mėnesio procentą, jei sumokama pavėluotai. Žr. [Delspinigiai ir ankstyvo mokėjimo nuolaidos](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Sąskaitose faktūrose užsienio valiuta bendrą sumą papildomai išspausdina ir jūsų valiuta |
| `Custom title` | Pakeičia viršuje esantį žodį „Sąskaita-faktūra“, pavyzdžiui, į „PVM sąskaita faktūra“ |
| `Custom theme` | Naudoja kitą išdėstymą. Žr. [Temos ir poraštės](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Šių laukų išspausdintoje sąskaitoje faktūroje nerodo |
| `Show item images`, `Show tax amount column` | Prideda juos prie išspausdintos sąskaitos faktūros |
| `Also acts as delivery note` | Sąskaitoms faktūroms su atsargų prekėmis: su šia sąskaita faktūra prekės išeina iš jūsų sandėlio. Žr. [Kiekiai, kuriuos seka Manager](/inventory/quantities/) |
| `Footers` | Tekstas apačioje, pavyzdžiui, banko rekvizitai |
| `Closed invoice` | Esamose sąskaitose faktūrose. Paslepia sąskaitą faktūrą sąrašuose, kuriuose pasirenkama sąskaita faktūra |

Spustelėkite `Create`. Pamatysite paruoštą sąskaitą faktūrą.

::: tip Nustatykite vieną kartą
Jei kiekvienoje sąskaitoje faktūroje žymite tas pačias parinktis, nustatykite jas kaip numatytąsias. Sąraše `Sales Invoices` spustelėkite `Form Defaults`, užpildykite formą taip, kaip turi atrodyti nauja sąskaita faktūra, ir spustelėkite `Update`. Dažniausiai taip nustatomas automatinis numeravimas, mokėjimo sąlygos ir poraštės. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).
:::

## Kūrimas iš esamo dokumento

Sąskaitą faktūrą retai tenka įvesti nuo pradžių.

| Nuo ko pradedate | Kaip |
|---|---|
| Ankstesnė sąskaita faktūra už tą patį | Atidarykite ją ir spustelėkite `Clone` |
| Pasiūlymas, užsakymas arba pristatymo aktas | Atidarykite jį, `Copy to` → `New Sales Invoice`. Žr. [Pasiūlymai ir užsakymai](/sales/quotes-and-orders/) |
| Pirkimo sąskaita faktūra už prekes, kurias perparduodate | Atidarykite ją, `Copy to` → `New Sales Invoice`. Eilutės perkeliamos su jūsų pardavimo kainomis. Pasirinkite klientą |
| Apmokamas laikas ir išlaidos | Iš skirtuko `Customers` stulpelio `Uninvoiced`. Žr. [Apmokamas laikas ir išlaidos](/sales/billable-time/) |

::: tip Kaip atnaujinti seną kainą
Klonuotoje arba nukopijuotoje sąskaitoje faktūroje lieka dokumento, iš kurio ji sukurta, kainos. Jei nuo to laiko pakeitėte prekės kainą, eilutėje išvalykite lauką `Item` ir vėl pasirinkite tą pačią prekę. Manager įrašo dabartinę prekės kainą, taip pat jos įprastą aprašymą, kiekį ir mokesčio kodą, todėl paskui juos patikrinkite. Tai veikia visose formose, kuriose yra prekių.
:::

## Sąskaitos faktūros išsiuntimas

Sąskaitos faktūros peržiūros lange:

- `Print` ją išspausdina.
- `PDF` ją atsisiunčia.
- `Email` išsiunčia ją kaip PDF priedą, kai nustatytas [el. paštas](/customize/email/).

## Kaip sąskaita faktūra veikia jūsų apskaitą

Sąskaita faktūra 1,000 sumai plius 10% mokesčio:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos (klientas) | 1,100.00 | |
| Pardavimai | | 1,000.00 |
| Mokėtinas mokestis | | 100.00 |

Jei eilutėse yra atsargų prekių, tų prekių savikaina tą pačią dieną perkeliama iš sąskaitos `Inventory on hand` į sąskaitą `Inventory - cost`. Žr. [Atsargų savikainos skaičiavimas](/inventory/costing/).

## Būsenos

Stulpelis `Status` parodo kiekvienos sąskaitos faktūros padėtį.

| Būsena | Reikšmė |
|---|---|
| `Coming due` | Neapmokėta, o apmokėjimo terminas dar nepraėjo |
| `Overdue` | Neapmokėta, o apmokėjimo terminas jau praėjo |
| `Paid in full` | Nebeliko ko mokėti |
| `Overpaid` | Pagal sąskaitą faktūrą gauta daugiau nei jos bendra suma |

`Balance due` rodo, kiek dar neapmokėta. Spustelėję pamatysite sąskaitai faktūrai pritaikytus mokėjimus ir kreditus. Stulpeliai `Days to Due Date` ir `Days overdue` padeda rikiuoti pagal skubumą.

Apmokėjimo registravimas aprašytas vadove [Klientų apmokėjimai](/sales/getting-paid/).

## Sąskaitos faktūros keitimas arba anuliavimas

- **Klaida, kol klientas dar nieko nepadarė pagal sąskaitą faktūrą:** spustelėkite `Edit` ir ją ištaisykite.
- **Klientas ją jau turi:** sąskaitos faktūros nekeiskite ir išrašykite [kreditinę sąskaitą](/sales/credit-notes/), kad jūsų ir kliento įrašuose būtų tie patys dokumentai.
- **Sukurta per klaidą:** `Edit`, tada `Delete`. Sąskaitos faktūros, kuriai priskirtas mokėjimas, ištrinti negalima, kol mokėjimas nepakeistas.

Jei sąskaitos faktūros data patenka į užrakintą laikotarpį, žr. [Užrakinimo data](/accountants/lock-date/).

## Ne atsargų prekės

Jei sąskaitas faktūras nuolat išrašote už tas pačias paslaugas, sukurkite jas vieną kartą lange `Settings` → `Non-inventory Items`. Kiekviena tokia prekė (Manager ekrane – „Neinventorizuotas elementas“) turi pavadinimą, numatytąjį aprašymą, pardavimo kainą, pajamų sąskaitą ir mokesčio kodą. Pasirinkus prekę eilutėje, visa tai užpildoma.

Ne atsargų prekė neturi nei atsargų kiekio, nei savikainos. Prekėms, kurias laikote sandėlyje, naudokite [atsargų prekes](/inventory/basics/).

## Pasikartojančios sąskaitos faktūros

Klientui, kuriam kiekvieną mėnesį išrašote tos pačios sumos sąskaitą faktūrą, sukurkite pasikartojančią pardavimo sąskaitą faktūrą lange `Settings` → `Recurring Transactions` arba atidarykite esamą sąskaitą faktūrą ir pasirinkite `Copy to` → `New Recurring Sales Invoice`. Žr. [Pasikartojančios operacijos](/customize/recurring-transactions/).

## Naudingos ataskaitos

| Ataskaita | Ką rodo |
|---|---|
| `Aged Receivables` | Neapmokėtas sąskaitas faktūras pagal senumą |
| `Sales Invoice Totals by Customer` | Kam per laikotarpį pardavėte daugiausia |
| `Sales Invoice Totals by Item` | Ko pardavėte daugiausia |
| `Sales Invoice Totals by Custom Field` | Pardavimus, sugrupuotus pagal jūsų pačių sukurtą lauką, pavyzdžiui, pardavėją |

Trys sumų ataskaitos skaičiuoja tik pardavimo sąskaitas faktūras. Pardavimo, užregistruoto įplauka be sąskaitos faktūros, jose nėra, todėl jų sumos gali būti mažesnės nei jūsų pardavimų sąskaitų likučiai.

Ataskaita `Sales Invoice Totals by Custom Field` gali grupuoti pagal naudotojo sukurtą lauką, esantį sąskaitoje faktūroje, sąskaitos faktūros eilutėje, kliento kortelėje, atsargų prekėje arba ne atsargų prekėje. To pakanka daugumai klausimų: pardavimai pagal pardavėją (sąskaitos faktūros laukas), pagal šalį (kliento laukas), pagal prekės ženklą (prekės laukas). Pardavimai, kurių laukas tuščias, į ataskaitą neįtraukiami. Žr. [Pasirinktiniai laukai](/customize/custom-fields/).
