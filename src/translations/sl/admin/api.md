---
title: "API in dostopni žetoni"
navTitle: "API"
description: "Omogočite drugi programski opremi, da bere in zapisuje vaše podatke v Managerju. Kaj API zmore, kako pridobite dostopni žeton in kje je referenčna dokumentacija."
sourceHash: "c3dd9efe36f1"
---
Manager ima programski vmesnik (API), prek katerega lahko z vašimi podatki dela druga programska oprema: spletna trgovina, ki ustvarja račune, skripta, ki uvaža transakcije, ali orodje za poročanje, ki bere stanja.

API potrebujete samo, če vi ali razvijalec, ki dela za vas, povezujete Manager s čim drugim. Najbolj uporaben je v strežniški in oblačni izdaji, do katerih lahko druga programska oprema dostopa prek omrežja.

## Kaj zmore

Skoraj vse, kar zmorejo obrazci:

- **Bere** sezname in posamezne zapise: stranke, račune, prejeme, artikle na zalogi, nastavitve.
- **Ustvarja, posodablja in briše** jih.
- **Bere poročila** in poglede.
- **Nalaga priloge.**

Zanj veljajo ista pravila kot za zaslone. Upošteva datum zaklepanja in uporabniške pravice, zapis, ki bi bil zavrnjen na zaslonu, pa je zavrnjen tudi prek API-ja.

## Dostopni žetoni

Program se predstavi z dostopnim žetonom: skrivnim ključem, ki nadomešča uporabniško ime in geslo.

1. Odprite podjetje in pojdite na `Settings` → `Access Tokens`.
2. Kliknite `New Access Token` in žetonu dajte ime, ki pove, čemu je namenjen, na primer »Spletna trgovina«.
3. Odprite žeton. Zaslon pokaže naslov, na katerega se pošiljajo zahteve, in skrivni ključ. Skrivni ključ je prikazan samo enkrat: takoj ga kopirajte in varno shranite.

Vsakemu programu dajte svoj žeton, da lahko enega prekličete, ne da bi to vplivalo na druge. Dostop prekličete tako, da žeton izbrišete.

::: warning Z žetonom ravnajte kot z geslom
Kdor ima skrivni ključ, lahko bere in spreminja vaše poslovne knjige. Ne pošiljajte ga po elektronski pošti, ne vstavljajte ga v spletno stran in ne shranjujte ga v repozitorij kode.
:::

## Referenčna dokumentacija

Na zaslonu `Access Tokens` gumb `API` odpre referenčno dokumentacijo za vašo namestitev. V njej so naštete vse operacije in polja vsakega zapisa, in sicer v obliki OpenAPI, ki jo zna brati večina razvijalskih orodij.

Specifikacije so objavljene tudi na [www.manager.io](https://www.manager.io/extend/).

## Kako so videti zahteve

Zahteve so običajne zahteve HTTPS, ki pošiljajo in prejemajo JSON. Skrivni ključ dostopnega žetona se pošlje z vsako zahtevo v glavi `X-API-KEY`. Zapisi so označeni s ključem, polja, ki se sklicujejo na druge zapise, na primer stranka na računu, pa vsebujejo ključ tistega zapisa.

V grobem:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Natančne poti in imena polj za svojo različico poiščite v referenčni dokumentaciji: ustvarjena je iz same programske opreme in je vedno ažurna.

Če zahteve pošiljate hitreje, kot jih strežnik sprejema, ta odgovori s stanjem 429 in vas prosi, da poskusite znova čez sekundo.

## Nasveti za razvijalce

- **Razvijajte na kopiji.** Uvozite varnostno kopijo kot drugo podjetje in med razvojem svoj program usmerite vanj.
- **Najprej si oglejte pravi zapis.** Ustvarite ga na zaslonu, preberite ga prek API-ja in rezultat uporabite kot predlogo za to, kar pošiljate.
- **Imena in kode.** Strankam, artiklom in kontom vpišite polje `Code`, če potrebujete svoj stalni identifikator, po katerem jih boste iskali.
- **Ne knjižite neposredno v glavno knjigo.** Ustvarjajte dokumente: izdani račun, prejem. Manager iz njih izpelje knjižbe, natanko tako kot pri ročno vnesenih dokumentih. Glejte [Kaj knjiži posamezna transakcija](/reference/postings/).
- **Množični uvoz brez kode.** Če gre za enkraten uvoz, vam bo morda zadoščal ukaz `Batch Create` s podatki iz preglednice: glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).

## Razširitve uporabljajo isti API

[Razširitev](/customize/extensions/) je spletna stran, prikazana v Managerju, ki ta API kliče kot prijavljeni uporabnik. Če želite orodje za ljudi, ki uporabljajo Manager, in ne povezave z drugim sistemom, napišite razširitev.

## Ti vodniki so na voljo agentom umetne inteligence

Vsak vodnik na tem spletišču je objavljen tudi kot navaden Markdown, s kazalom na [/llms.txt](/llms.txt) in z vsem v eni datoteki na [/llms-full.txt](/llms-full.txt). Pomočnik z umetno inteligenco, ki vam pomaga pri Managerju ali piše integracijo, jih lahko prebere.
