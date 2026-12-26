---
title: "Temos ir poraštės"
description: "Pakeiskite sąskaitų faktūrų ir kitų dokumentų išvaizdą ir pridėkite apačioje tekstą, pavyzdžiui, banko rekvizitus ir sąlygas."
sourceHash: "6bffc3093548"
---
Spausdinto dokumento išvaizdą lemia trys dalykai:

| Kas | Ką lemia | Pastangos |
|---|---|---|
| Informacija apie įmonę | Jūsų pavadinimą, adresą ir logotipą viršuje | Minutė |
| Poraštės | Tekstą apačioje: mokėjimo duomenis, sąlygas, pastabas | Kelios minutės |
| Temos | Visą išdėstymą | Daugiau. Reikia mokėti HTML arba gauti pagalbos |

Daugumai įmonių pakanka pirmųjų dviejų.

## Informacija apie įmonę

`Settings` → `Business Details`. Įveskite pavadinimą ir adresą, o lauke `Image` pridėkite logotipą. Jie rodomi kiekviename dokumente.

## Poraštės

Poraštė yra teksto blokas, spausdinamas dokumento apačioje. Tipinės poraštės:

- Banko sąskaitos rekvizitai mokėjimui
- Mokėjimo sąlygos ir delspinigių tvarka
- Padėkos žodžiai
- Teisinis tekstas, kurio jūsų šalyje reikalaujama sąskaitose faktūrose

### Poraštės kūrimas

1. Eikite į `Settings` → `Footers`.
2. Pasirinkite dokumentų rūšį: pardavimo sąskaitos faktūros, pardavimo pasiūlymai, pirkimų užsakymai, algalapiai ir t. t. Kiekviena rūšis turi savo sąrašą.
3. Spustelėkite `New Footer`.
4. Lauke `Name` įrašykite pavadinimą, skirtą tik jums, o lauke `Content` – turinį.

Lauke `Content` gali būti paprastas tekstas arba HTML. Formoje išvardytos suliejimo žymės, kurias galite įterpti: tai vietos rezervavimo žymės, spausdinant pakeičiamos dokumento reikšmėmis.

Paprastame tekste eilučių lūžiai išlieka. HTML leidžia valdyti išvaizdą:

| Jūs norite | Turinys |
|---|---|
| Sąlygų smulkiu pilku šriftu | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Tuščio langelio parašui | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Poraštę naudokite tekstui, kuris visuose dokumentuose vienodas, pavyzdžiui, banko rekvizitams ir sąlygoms. Tam, kas keičiasi nuo dokumento iki dokumento, naudokite [pasirinktinį lauką](/customize/custom-fields/). Formatuotą tekstą dėkite į poraštę, o ne į aprašymą ar teksto pasirinktinį lauką: jie spausdinami taip, kaip įvesti, todėl HTML ten bus rodomas kaip kodas.

### Poraštės naudojimas

Dokumente pasirinkite ją lauke `Footers`. Galite pasirinkti daugiau nei vieną: jos spausdinamos viena po kitos.


Kad poraštė būtų kiekviename naujame tos rūšies dokumente, nustatykite ją skirtuko nustatymuose `Form Defaults`: atidarykite `Sales Invoices`, spustelėkite `Form Defaults`, pasirinkite poraštę ir spustelėkite `Update`.

### Paveikslėliai poraštėse

Kad įtrauktumėte paveikslėlį, pavyzdžiui, parašą arba mokėjimo QR kodą, jis turi būti įterptas į poraštės HTML kaip Base64 `<img>` žymė.

## Pavadinimai

Kiekviena dokumentų rūšis turi žymimąjį langelį `Custom title`. Pažymėkite jį, kad pakeistumėte numatytąją antraštę: „PVM sąskaita faktūra“ vietoj „Sąskaita-faktūra“, „Išankstinė sąskaita“ pasiūlymui.

## Temos

Tema pakeičia standartinį dokumentų išdėstymą jūsų pačių dizainu.

### Paruoštos temos gavimas

Viršutinėje juostoje atidarykite `Extensions` ir suraskite temų plėtinį. Jis siūlo dizainus, kuriuos galite įdiegti nieko nerašydami. Žr. [Plėtiniai](/customize/extensions/).

### Savo temos kūrimas

1. Eikite į `Settings` → `Themes` ir spustelėkite `New Theme`.
2. Lauke `Name` suteikite jai pavadinimą.
3. Lauke `Template` saugomas dizainas. Nauja tema prasideda veikiančiu karkasu.

Tema yra visas HTML puslapis su savo stiliais ir scenarijumi. Kai dokumentas rodomas, puslapis įkelia dokumento duomenis ir juos išdėsto. Karkaso komentaruose aprašyti duomenys ir siūloma perduoti karkasą dirbtinio intelekto asistentui kartu su norimo dizaino aprašymu. Tai praktiškas būdas gauti temą nesimokant HTML.

Senesnių versijų temos, parašytos Liquid šablonų kalba (jas galima atpažinti iš tokių žymių kaip `{{ business.name }}`), vis dar veikia, tačiau naujos temos turėtų naudoti dabartinį formatą.

### Temos taikymas

- Viename dokumente: pažymėkite `Custom theme` ir pasirinkite ją.
- Kiekviename naujame tam tikros rūšies dokumente: nustatykite ją to skirtuko nustatymuose `Form Defaults`.

Tema neturi savo peržiūros. Laikykite dokumentą, kuriame naudojama tema, atidarytą antrame naršyklės skirtuke ir po kiekvieno pakeitimo jį atnaujinkite.

## Kas rodoma dokumente

Daug ką spausdintame dokumente lemia ne tema, o paties dokumento žymimieji langeliai:

| Žymimasis langelis | Poveikis |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Rodo šiuos stulpelius |
| `Show tax amount column` | Rodo kiekvienos eilutės mokestį |
| `Show item images` | Kiekvienoje eilutėje rodo prekės paveikslėlį |
| `Hide` → `Due date`, `Balance due` | Šių duomenų nerodo |
| `Total amount in base currency` | Sąskaitose faktūrose užsienio valiuta prideda bendrą sumą jūsų valiuta |
| `Hide item name on printed documents` (prekės kortelėje) | Spausdina tik prekės kodą |

Tuos, kurių norite visada, nustatykite per `Form Defaults`.

Datos ir skaičių formatai imami iš `Settings` → `Date & Number Format`.
