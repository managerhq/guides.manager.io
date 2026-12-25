---
title: "Selitev podjetja in kje so vaši podatki"
navTitle: "Selitev podjetja"
description: "Kje Manager hrani vaše podatke, kako podjetje preselite na drug računalnik ali v drugo izdajo in kako ga delite s svojim računovodjo."
sourceHash: "5a6219c20207"
---
## Kje so vaši podatki

Vsako podjetje (Manager ga na zaslonu imenuje »podjem«) je ena datoteka s končnico `.manager`, poimenovana po podjetju. Vse izdaje uporabljajo isti format.

V namizni in strežniški izdaji so datoteke v **podatkovni mapi**. Privzeto je to mapa z imenom `Manager.io` v vaši mapi Dokumenti.

| V podatkovni mapi | Vsebuje |
|---|---|
| ``Businesses`` | Po eno datoteko `.manager` za vsako podjetje |
| ``Blobs``, ``Packs`` | Vsebino prilog |
| ``Trash`` | Podjetja, ki ste jih odstranili |
| ``Users`` | Uporabniške račune (strežniška izdaja) |

Zaslon `Businesses` ob vsakem odpiranju našteje datoteke `.manager`, ki jih najde v mapi ``Businesses``. V samem programu ni shranjeno nič, kar bi se nanašalo na vaše poslovne knjige.

Namestitve iz starejših različic imajo lahko podatke namesto tega v sistemski mapi za podatke aplikacij. Manager to mapo uporablja še naprej, če v njej najde vaša podjetja.

### Sprememba podatkovne mape (namizna izdaja)

Uporabite meni: `File` → `Change Data Folder...`. Izberite mapo in znova zaženite Manager. Ukaz `File` → `Reset Data Folder` povrne privzeto mapo.

Sprememba mape vaših datotek ne premakne. Vsebino stare mape sami kopirajte v novo, ko je Manager zaprt.

Razlogi za spremembo: da podatke shranite na drug disk ali v mapo, ki jo sinhronizira storitev za shranjevanje v oblaku.

::: warning En računalnik naenkrat
S sinhronizacijo podatkovne mape dobite kopijo drugje. Manager zaradi tega ne postane večuporabniški. Istega podjetja nikoli ne odpirajte na dveh računalnikih hkrati: dobili boste kopije, ki so v sporu. Če želi več ljudi delati hkrati, uporabite strežniško ali oblačno izdajo.
:::

## Selitev podjetja na drug računalnik

1. Na starem računalniku: odprite podjetje, kliknite `Backup`, označite možnost `Attachments`, če priloge uporabljate, in shranite datoteko.
2. Datoteko prenesite na novi računalnik.
3. Na novem računalniku: namestite Manager, nato kliknite `Add Business` → `Import Business` in izberite datoteko.

Deluje med sistemi Windows, macOS in Linux.

Manager na novem računalniku mora biti iste ali novejše različice. Če niste prepričani, tam najprej namestite najnovejšo različico.

## Selitev med izdajami

Z istima korakoma podjetje preselite med namizno, strežniško in oblačno izdajo v katero koli smer:

1. `Backup` tam, kjer je podjetje zdaj.
2. `Add Business` → `Import Business` tam, kamor naj gre.

| Od → do | Opombe |
|---|---|
| Namizna → oblačna ali strežniška | Nato dodajte uporabnike za svojo ekipo. Namizne kopije ne uporabljajte več ali jo odstranite, da nihče ne vnaša podatkov na napačno mesto |
| Oblačna ali strežniška → namizna | Uporabniški računi niso del datoteke podjetja, namizna izdaja pa nima prijav |
| Strežniška → oblačna ali z enega strežnika → na drugega | Uporabniški računi se ne prenesejo: ustvarite jih znova. Pravice, nastavljene za posamezno uporabniško ime, so shranjene v podjetju, zato znova veljajo, ko uporabnik z istim uporabniškim imenom dobi podjetje |

## Delo z računovodjo

| Ureditev | Kako |
|---|---|
| Oba uporabljata namizno izdajo | Pošljite varnostno kopijo. Vaš računovodja jo uvozi, opravi delo in pošlje varnostno kopijo nazaj, vi pa jo uvozite. **V tem času sme podatke vnašati samo eden od vaju**, ker obeh kopij ni mogoče združiti |
| Uporabljate oblačno ali strežniško izdajo | Dodajte svojega računovodjo kot uporabnika. Oba delata v istem podjetju, če želita, tudi hkrati |
| Vaš računovodja mora samo pogledati | Pošljite varnostno kopijo. Uvozi jo, da jo pregleda, in vam pošlje seznam sprememb, ki jih je treba narediti |

Računovodjo, ki pozna Manager, poiščite v imeniku na [www.manager.io](https://www.manager.io/accountants/).

## Kopiranje podjetja

Če želite preizkusiti kaj tveganega ali začeti novo podjetje z enakimi nastavitvami kot obstoječe:

1. Naredite varnostno kopijo.
2. Uvozite jo. Prispe kot drugo podjetje s številko za imenom.
3. Preimenujte ga: odprite ga in kliknite `Rename` poleg imena na vrhu.

Pod `Extensions` (tako Manager na zaslonu imenuje razširitve) je tudi orodje za kopiranje nastavitev, brez transakcij, iz enega podjetja v drugo.

## Preimenovanje podjetja

Odprite ga in kliknite `Rename` ob njegovem imenu. Preimenuje se tudi datoteka na disku.

To spremeni samo ime na seznamu `Businesses`. Ime, natisnjeno na računih in poročilih, je polje `Business Name` pod `Settings` → `Business Details` in spremenite ga tam. Nobena od teh sprememb ne vpliva na vaše računovodske podatke ali varnostne kopije, ki ste jih naredili prej.

## Datoteka, ki se ne odpre

| Sporočilo | Pomen | Kaj storiti |
|---|---|---|
| Potrebna je novejša različica | Datoteko je nazadnje shranil novejši Manager od tistega, ki ga uporabljate | Posodobite Manager |
| Podatkovna baza je poškodovana | Datoteka je poškodovana, običajno zaradi težave z diskom ali prekinjene sinhronizacije | Obnovite svojo zadnjo varnostno kopijo. Sporočilo razloži tudi postopek obnovitve za tehnično podkovane uporabnike |
