---
title: "Nastavljiva polja"
description: "Dodajte obrazcem svoja polja: številko naročilnice na računih, davčno številko pri strankah, serijsko številko v vrsticah."
sourceHash: "5227818c96b7"
---
Obrazci v Managerju vsebujejo polja, ki jih potrebuje vsako podjetje. Z nastavljivimi polji dodate tista, ki jih potrebuje samo vaše.

Primeri:

- »Številka naročilnice« na izdanih računih
- »Davčna številka« pri strankah in dobaviteljih
- Spustni seznam »Prodajalec« na izdanih računih, da lahko poročate o prodaji po osebah
- »Serijska številka« v vsaki vrstici računa
- Datum »Iztek garancije« pri opredmetenih sredstvih
- Fotografija izdelka pri artiklih na zalogi

## Ustvarjanje nastavljivega polja

Odprite `Settings` → `Custom Fields`. Polja so razvrščena po vrstah:

| Vrsta | Vsebuje | Primer |
|---|---|---|
| `Text Custom Fields` | Eno vrstico, odstavek ali izbiro s spustnega seznama | Številka naročilnice, opombe, prodajalec |
| `Number Custom Fields` | Število | Teža, ure |
| `Date Custom Fields` | Datum | Iztek garancije |
| `Checkbox Custom Fields` | Da ali ne | »Podpisana pogodba prejeta« |
| `Multiple Value Custom Fields` | Več izbir s seznama | Oznake |
| `Image Custom Fields` | Sliko | Fotografija izdelka, podpis |

Odprite želeno vrsto in kliknite `New Custom Field`.

| Nastavitev | Kaj naredi |
|---|---|
| `Name` | Oznaka polja na obrazcu |
| `Placement` | Na katerih obrazcih se polje prikaže. Eno polje lahko postavite na več obrazcev: polje »Davčna številka« tako pri strankah kot pri dobaviteljih |
| `Position` | Število. Polja z nižjimi številkami so prikazana prej |
| `Description` | Pomoč, prikazana pod poljem |
| `Show custom field on printed documents` | Polje natisne na dokumentu |
| `Show at the top of printed documents` | Polje natisne pri vrhu dokumenta namesto na dnu |
| `Exclude from copying or cloning` | Vrednost se ne prenese, ko dokument podvojite ali ga kopirate v drugo vrsto dokumenta |
| `Inactive` | Skrije polje, ne da bi se izgubile že vnesene vrednosti |

Pri besedilnih poljih izberete še vrsto (ena vrstica, odstavek, spustni seznam), pri spustnem seznamu pa tudi možnosti, vsako v svoji vrstici.

## Kam lahko postavite polja

Na podatke o podjetju; na bančne račune, stranke, dobavitelje, zaposlene, artikle na zalogi, artikle izven zalog, opredmetena in neopredmetena sredstva, kapitalske račune in razčlenitvene konte, davčne kode in mape; ter na skoraj vsako vrsto dokumenta.

Pri prodajnih ponudbah, naročilih, računih, dobropisih, dostavnicah, bremepisih, dobavnicah in gibanju blaga lahko polje postavite na dokument kot celoto ali na **vsako vrstico**.

## Kaj lahko počnete z nastavljivim poljem

| Uporaba | Kako |
|---|---|
| Prikaz kot stolpec na seznamu | Gumb `Edit columns` na zavihku |
| Iskanje po njem | Iskalno polje `Search` išče tudi po njem |
| Filtriranje in seštevanje po njem | [Napredne poizvedbe](/reports/custom-reports/) |
| Tiskanje na dokumentih | Možnost `Show custom field on printed documents`, ali pa ga vstavite v [nogo ali temo](/customize/themes-and-footers/) |
| Privzeta vrednost | Gumb `Form Defaults` na zavihku |
| Poročanje o prodaji po njem | `Reports` → `Sales Invoice Totals by Custom Field` |
| Izpolnjevanje za veliko zapisov hkrati | `Batch Update`: glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/) |

## Nastavljiva polja pri strankah se prenesejo na njihove dokumente

Polje pri stranki, na primer njeno davčno številko, lahko prek noge ali teme natisnete na njenih računih, zato ga vnesete samo enkrat.

## Številska polja v vrsticah

Številsko nastavljivo polje, postavljeno na vrstice, na natisnjenem dokumentu prikaže vsoto na dnu stolpca. Če vsota nima smisla, na primer pri polju »Širina«, na polju označite `Hide total amount`.

## Nastavljivo polje, projekt, oddelek ali konto?

| Želite | Uporabite |
|---|---|
| Zabeležiti dodatne podatke in morda filtrirati po njih | Nastavljivo polje |
| Videti dobiček posameznega posla | [Projekt](/accountants/divisions-and-projects/) |
| Videti izkaz poslovnega izida in bilanco stanja za poslovalnico | [Oddelek](/accountants/divisions-and-projects/) |
| Videti vsoto v računovodskih izkazih | Konto |

## Starejša podjetja

Pri podjetjih, ustvarjenih pred davnim časom, so polja morda pod `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nova polja ustvarjajte pod `Custom Fields`.
