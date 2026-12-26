---
title: "Rinkiniai ir gamybos užsakymai"
description: "Parduokite kelias prekes kaip vieną komplektą ir paverskite medžiagas gatava produkcija."
sourceHash: "874ed90b192b"
---
Prekėms, sudarytoms iš kitų prekių, skirtos dvi funkcijos. Jos skiriasi vienu dalyku: paties **rinkinio** atsargose niekada nebūna, o **gamybos užsakymas** sukuria naują prekę, kuri atsargose yra.

| | Atsargų rinkinys | Gamybos užsakymas |
|---|---|---|
| Kas tai | Komplektas, parduodamas viena eilute | Įrašas apie tai, kad kažkas pagaminta |
| Ar turi savo atsargų kiekį | Ne | Taip: gatavas gaminys |
| Kada sudedamosios dalys išimamos iš atsargų | Pardavimo momentu | Gamybos momentu |
| Kam tinka | Dovanų rinkiniams, pradedančiųjų komplektams, komplektams, surenkamiems parduodant | Gamybai, surinkimui į sandėlį, perpakavimui |

## Atsargų rinkiniai

### Rinkinio kūrimas

Eikite į `Settings` → `Inventory Kits`, spustelėkite `New Inventory Kit`.

| Laukas | Ką įvesti |
|---|---|
| `Item code`, `Item name` | Kaip rinkinys rodomas dokumentuose |
| `Unit Name` | Neprivaloma |
| `Bill of materials` | Vieną rinkinį sudarančios atsargų prekės ir kiekvienos jų kiekis |
| `Autofill` laukai | Numatytasis aprašymas, pardavimo kaina ir mokesčio kodas |
| `Custom income account` | Jei rinkinių pardavimai turi būti registruojami kitur nei sąskaitoje `Inventory - sales` |

### Rinkinio pardavimas

Pasirinkite rinkinį pardavimo sąskaitos faktūros, užsakymo arba pasiūlymo lauke `Item`. Klientas mato vieną eilutę su viena kaina.

Užkulisiuose kiekvienos sudedamosios dalies kiekis sumažėja tiek, kiek jos yra viename rinkinyje, padauginus iš parduotų rinkinių skaičiaus, o kiekvienos sudedamosios dalies savikaina perkeliama į pardavimo savikainą.

::: example
„Kavos pradedančiojo rinkinį“ sudaro 1 malūnėlis ir 2 pakeliai pupelių, jis parduodamas už 90. Parduodate 3 rinkinius.

- Pajamos: 270.
- Atsargos: malūnėlių sumažėja 3, pupelių pakelių sumažėja 6.
- Pardavimo savikaina: 3 × malūnėlio vieneto savikaina + 6 × pupelių vieneto savikaina.
:::

Surinkimo veiksmo nėra, o paties rinkinio skaičiuoti nereikia.

## Gamybos užsakymai

Gamybos užsakymas sako: „šią dieną sunaudojome šias medžiagas ir pagaminome tiek tos prekės vienetų“.

### Paruošimas

1. Sukurkite atsargų prekes medžiagoms ir gatavam gaminiui.
2. Įjunkite skirtuką `Production Orders` per `Customize`.

### Gamybos registravimas

Spustelėkite `New Production Order`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Kada gamyba buvo baigta |
| `Reference` | Neprivaloma |
| `Inventory Location` | Kur tai vyko. Iš šios vietos paimamos medžiagos ir į ją padedama gatava produkcija |
| `Description` | Neprivaloma |
| `Finished item`, `Qty` | Ką pagaminote ir kiek |
| `Bill of materials` | Kiekviena medžiaga ir **bendras** kiekis, sunaudotas visai partijai, o ne vienam vienetui |
| `Add non-inventory cost into production` | Pažymėkite, kad pridėtumėte išlaidas, kurios nėra medžiagos. Kiekvienoje eilutėje yra laukai `Account` ir `Amount` |

### Ką jis daro

- Kiekvienos medžiagos kiekis sumažėja.
- Gatavo gaminio kiekis padidėja.
- Medžiagų savikaina, apskaičiuota pagal jų vieneto savikainas tą dieną, ir visos jūsų pridėtos išlaidos tampa gatavos produkcijos savikaina.

::: example
Iš 40 kg vaisių (vieneto savikaina 2.00), 30 kg cukraus (vieneto savikaina 1.00) ir 100 stiklainių (vieneto savikaina 0.50) pagaminate 100 stiklainių uogienės. Pridedate 60 darbo išlaidų.

| | Kiekis | Vieneto savikaina | Savikaina |
|---|--:|--:|--:|
| Vaisiai | 40 | 2.00 | 80.00 |
| Cukrus | 30 | 1.00 | 30.00 |
| Stiklainiai | 100 | 0.50 | 50.00 |
| Darbas (pridėtos išlaidos) | | | 60.00 |
| **100 stiklainių uogienės** | | | **220.00** |

Vieno uogienės stiklainio savikaina yra 2.20.
:::

### Darbo ir pridėtinių išlaidų pridėjimas

`Add non-inventory cost into production` perkelia sumą iš kitos sąskaitos į gatavos produkcijos savikainą. Pavyzdyje 60 įrašoma į jūsų pasirinktos sąskaitos, paprastai darbo užmokesčio išlaidų sąskaitos, kreditą ir tampa sąskaitos `Inventory on hand` dalimi. Šios darbo užmokesčio išlaidos pelno (nuostolių) ataskaitą pasiekia kaip pardavimo savikaina tada, kai uogienė parduodama, o ne kaip darbo užmokestis tada, kai jis buvo išmokėtas.

### Po to paleiskite „Inventoriaus sąnaudų koregavimas“

Gatavo gaminio savikaina priklauso nuo jo medžiagų vieneto savikainų, o paties gatavo gaminio vieneto savikainą nustato `Inventory Cost Correction`. Paleiskite šią funkciją įvedę gamybos užsakymus. Ji susidoroja ir su grandinėmis, kai vieno gamybos užsakymo produkcija yra kito užsakymo medžiaga. Žr. [Atsargų savikainos skaičiavimas](/inventory/costing/).

### Atsargose esančios prekės remontas ir pagerinimas

Gamybos užsakymu taip pat galima padidinti jau turimos prekės savikainą, nepagaminant daugiau jos vienetų. Prekę įveskite lauke `Finished item`, o lauke `Qty` nurodykite 0. Panaudotas dalis išvardykite lauke `Bill of materials`, o darbą pridėkite pažymėję `Add non-inventory cost into production`.

Dalys išimamos iš atsargų. Jų savikaina ir darbo išlaidos pridedamos prie gatavo gaminio vertės. Jo kiekis lieka toks pat, todėl vidutinė savikaina padidėja.

::: example
Automobilių pardavėjas kiekvieną parduodamą automobilį apskaito kaip atsargų prekę, atsargines dalis taip pat. Prieš parduodamos naudotą automobilį, dirbtuvės uždeda dvi naujas padangas iš atsargų ir išleidžia 80 darbui. Gamybos užsakyme automobilis nurodytas kaip gatavas gaminys, kurio kiekis 0, medžiagų sąraše yra dvi padangos, o pridėtos išlaidos yra 80. Padangos išimamos iš atsargų, o automobilio savikaina padidėja padangų savikaina ir dar 80. Kai automobilis parduodamas, visa ši savikaina tampa pardavimo savikaina.
:::

### Ką verta žinoti

- Gamyba registruojama vienu veiksmu. Atskiro „nebaigtos gamybos“ etapo nėra: gamybos užsakymą įveskite tada, kai produkcija pagaminta.
- Jei faktiškai sunaudotos medžiagos skiriasi nuo receptūros, įveskite tai, kas buvo sunaudota iš tikrųjų.
- Norėdami perpakuoti, pavyzdžiui, 25 kg maišą išskirstyti į 1 kg maišelius, naudokite gamybos užsakymą: medžiaga yra 1 maišas, o gatavas gaminys yra 25 maišeliai.

## Kurį pasirinkti?

- Gatavą produkciją laikote lentynoje ir norite žinoti, kiek jos yra: gamybos užsakymas.
- Komplektą surenkate tik tada, kai jis užsakomas: rinkinys.
