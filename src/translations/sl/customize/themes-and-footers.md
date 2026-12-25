---
title: "Teme in noge"
description: "Spremenite videz računov in drugih dokumentov ter na dno dodajte besedilo, kot so bančni podatki in pogoji."
sourceHash: "6bffc3093548"
---
Videz natisnjenega dokumenta določajo tri stvari:

| Kaj | Določa | Trud |
|---|---|---|
| Podatki o podjetju | Vaš naziv, naslov in logotip na vrhu | Minuta |
| Noge | Besedilo na dnu: podatki za plačilo, pogoji, opombe | Nekaj minut |
| Teme | Celotno postavitev | Več. Potrebujete HTML ali pomoč |

Večina podjetij potrebuje samo prvi dve.

## Podatki o podjetju

`Settings` → `Business Details`. Vnesite naziv in naslov ter v polje `Image` dodajte logotip. Prikažejo se na vsakem dokumentu.

## Noge

Noga je blok besedila, natisnjen na dnu dokumenta. Značilne noge:

- Podatki o bančnem računu za plačilo
- Plačilni pogoji in pravila o zamudnih stroških
- Zahvala
- Pravno besedilo, ki ga vaša država zahteva na računih

### Ustvarjanje noge

1. Odprite `Settings` → `Footers`.
2. Izberite vrsto dokumenta: izdani računi, prodajne ponudbe, naročilnice, plačilne liste in tako naprej. Vsaka vrsta ima svoj seznam.
3. Kliknite `New Footer`.
4. V polje `Name` vnesite naziv za lastno orientacijo, v polje `Content` pa vsebino.

Polje `Content` lahko vsebuje navadno besedilo ali HTML. Obrazec navaja spojne oznake, ki jih lahko vstavite: to so nadomestne oznake, ki se ob tiskanju zamenjajo z vrednostmi iz dokumenta.

Navadno besedilo ohrani prelome vrstic. HTML vam omogoča nadzor nad videzom:

| Želite | Vsebina |
|---|---|
| Pogoje v drobnem sivem tisku | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Prazen okvir za podpis | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Nogo uporabite za besedilo, ki je na vsakem dokumentu enako, na primer bančne podatke in pogoje. Za nekaj, kar se od dokumenta do dokumenta spreminja, uporabite [nastavljivo polje](/customize/custom-fields/). Oblikovano besedilo vstavite v nogo, ne v opis ali besedilno nastavljivo polje: ta se natisneta tako, kot sta vpisana, zato se HTML tam pokaže kot koda.

### Uporaba noge

Na dokumentu jo izberite v polju `Footers`. Izberete lahko več kot eno: natisnejo se ena za drugo.


Če želite nogo na vsakem novem dokumentu te vrste, jo nastavite z gumbom `Form Defaults` na zavihku: odprite `Sales Invoices`, kliknite `Form Defaults`, izberite nogo in kliknite `Update`.

### Slike v nogah

Če želite vključiti sliko, na primer podpis ali plačilno kodo QR, mora biti vdelana v HTML noge kot oznaka `<img>` v zapisu Base64.

## Naslovi

Vsaka vrsta dokumenta ima potrditveno polje `Custom title`. Označite ga, da zamenjate privzeti naslov: »Davčni račun« namesto »Račun«, »Predračun« za ponudbo.

## Teme

Tema standardno postavitev dokumentov zamenja z vašo lastno obliko.

### Pripravljena tema

Odprite `Extensions` (tako Manager na zaslonu imenuje razširitve) v zgornji vrstici in poiščite razširitev s temami. Ponuja oblike, ki jih lahko namestite, ne da bi karkoli pisali. Glejte [Razširitve](/customize/extensions/).

### Lastna tema

1. Odprite `Settings` → `Themes` in kliknite `New Theme`.
2. V polje `Name` vnesite naziv.
3. Polje `Template` vsebuje obliko. Nova tema se začne z delujočim ogrodjem.

Tema je popolna stran HTML z lastnimi slogi in skriptom. Ko se dokument prikaže, stran naloži podatke dokumenta in jih razporedi. Komentarji v ogrodju opisujejo podatke in predlagajo, da ogrodje skupaj z opisom želene oblike predate pomočniku z umetno inteligenco, kar je praktična pot do teme brez učenja HTML-ja.

Teme iz starejših različic, napisane v jeziku za predloge Liquid (prepoznate jih po oznakah, kot je `{{ business.name }}`), še vedno delujejo, vendar naj nove teme uporabljajo sedanji zapis.

### Uporaba teme

- Na enem dokumentu: označite `Custom theme` in jo izberite.
- Na vsakem novem dokumentu določene vrste: nastavite jo z gumbom `Form Defaults` na tistem zavihku.

Tema nima lastnega predogleda. Dokument, ki uporablja temo, imejte odprt v drugem zavihku brskalnika in ga po vsaki spremembi osvežite.

## Kaj se prikaže na dokumentu

Marsikaj na natisnjenem dokumentu določajo potrditvena polja na samem dokumentu, ne tema:

| Potrditveno polje | Učinek |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Prikaže te stolpce |
| `Show tax amount column` | Prikaže davek po vrsticah |
| `Show item images` | V vsaki vrstici prikaže sliko artikla |
| `Hide` → `Due date`, `Balance due` | Ta podatka izpusti |
| `Total amount in base currency` | Na računih v tuji valuti doda skupni znesek v vaši valuti |
| `Hide item name on printed documents` (pri artiklu) | Natisne samo kodo artikla |

Tista, ki jih želite vedno, nastavite z gumbom `Form Defaults`.

Zapis datumov in števil določite pod `Settings` → `Date & Number Format`.
