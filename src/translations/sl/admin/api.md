---
title: "API in dostopni žetoni"
navTitle: "API"
description: "Omogočite drugi programski opremi, da bere in zapisuje vaše podatke v Managerju. Kaj API zmore, kako se program prijavi in kje je referenčna dokumentacija."
sourceHash: "71ce3c43e84a"
---
Manager ima programski vmesnik (API), prek katerega lahko z vašimi podatki dela druga programska oprema: spletna trgovina, ki ustvarja račune, skripta, ki uvaža transakcije, ali orodje za poročanje, ki bere stanja.

API potrebujete samo, če vi ali razvijalec, ki dela za vas, povezujete Manager s čim drugim. Najbolj uporaben je v strežniški in oblačni izdaji, do katerih lahko druga programska oprema dostopa prek omrežja.

## Kaj zmore

Skoraj vse, kar zmorejo obrazci:

- **Bere** sezname in posamezne zapise: stranke, račune, prejeme, artikle na zalogi, nastavitve.
- **Ustvarja, posodablja in briše** jih.
- **Bere poročila** in poglede.
- **Nalaga priloge.**

Program, ki je prijavljen kot uporabnik, lahko počne to, kar je temu uporabniku dovoljeno: uporabnik, ki na zaslonu ne more izbrisati prejemov, jih ne more izbrisati niti prek API-ja.

Z datumom zaklepanja je drugače. Preverjajo ga obrazci na zaslonu, ne API, zato lahko program kljub temu zapisuje v zaklenjeno obdobje. Če je to za vas pomembno, vgradite to preverjanje v svoj program.

## Kako so videti zahteve

Zahteve so običajne zahteve HTTPS, ki pošiljajo in prejemajo JSON. Zapisi so označeni s ključem, polja, ki se sklicujejo na druge zapise, na primer stranka na računu, pa vsebujejo ključ tistega zapisa.

V grobem:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Prijava.** V strežniški in oblačni izdaji z vsako zahtevo pošljite uporabniško ime in geslo uporabnika Managerja s preverjanjem pristnosti HTTP Basic. Za program ustvarite uporabnika in mu dajte samo dostop, ki ga potrebuje. Namizna izdaja nima uporabnikov in ne zahteva prijave.
- **Izbira podjetja.** Ime podjetja navedite v parametru poizvedbe ``business`` ali v glavi ``Manager-Business``. ``GET /api4/businesses`` našteje podjetja in ne potrebuje imena podjetja.

Če zahteve pošiljate hitreje, kot jih strežnik sprejema, ta odgovori s stanjem 429 in vas prosi, da poskusite znova čez sekundo.

## Referenčna dokumentacija

Vsaka operacija ima svojo specifikacijo, v kateri so našteta polja vsakega zapisa, in sicer v obliki OpenAPI, ki jo zna brati večina razvijalskih orodij. Specifikacije so objavljene na [www.manager.io](https://www.manager.io/extend/).

Vaša namestitev ponuja iste specifikacije za različico, ki jo uporabljate, na naslovu ``/openapi/<operation>.json``. Natančne poti in imena polj poiščite v njih: ustvarjene so iz same programske opreme in so vedno ažurne.

## Dostopni žetoni

Dostopni žeton je starejši način, kako se program prijavi: skrivni ključ, ki pripada enemu podjetju in nadomešča uporabniško ime in geslo. Trenutni API na naslovu ``/api4`` dostopnih žetonov ne sprejema. Za nove rešitve uporabite uporabniško ime in geslo.

Če imate program, ki že uporablja žeton:

1. Odprite podjetje in pojdite na `Settings` → `Access Tokens`.
2. Kliknite `New Access Token` in žetonu dajte ime, ki pove, čemu je namenjen, na primer »Spletna trgovina«.
3. Odprite žeton. Zaslon pokaže naslov, na katerega se pošiljajo zahteve, in skrivni ključ. Skrivni ključ je prikazan samo enkrat: takoj ga kopirajte in varno shranite.

Vsakemu programu dajte svoj žeton, da lahko enega prekličete, ne da bi to vplivalo na druge. Dostop prekličete tako, da žeton izbrišete.

::: warning Z žetonom ravnajte kot z geslom
Kdor ima skrivni ključ, lahko bere in spreminja vaše poslovne knjige. Ne pošiljajte ga po elektronski pošti, ne vstavljajte ga v spletno stran in ne shranjujte ga v repozitorij kode. Enako velja za geslo uporabnika, ki ste ga ustvarili za program.
:::

## Nasveti za razvijalce

- **Razvijajte na kopiji.** Uvozite varnostno kopijo kot drugo podjetje in med razvojem svoj program usmerite vanj.
- **Najprej si oglejte pravi zapis.** Ustvarite ga na zaslonu, preberite ga prek API-ja in rezultat uporabite kot predlogo za to, kar pošiljate.
- **Imena in kode.** Strankam, artiklom in kontom vpišite polje `Code`, če potrebujete svoj stalni identifikator, po katerem jih boste iskali.
- **Ne knjižite neposredno v glavno knjigo.** Ustvarjajte dokumente: izdani račun, prejem. Manager iz njih izpelje knjižbe, natanko tako kot pri ročno vnesenih dokumentih. Glejte [Kaj knjiži posamezna transakcija](/reference/postings/).
- **Množični uvoz brez kode.** Če gre za enkraten uvoz, vam bo morda zadoščal ukaz `Batch Create` s podatki iz preglednice: glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).

## Razširitve uporabljajo isti API

[Razširitev](/customize/extensions/) je spletna stran, prikazana v Managerju, ki kliče API ``/api4`` kot prijavljeni uporabnik. Če želite orodje za ljudi, ki uporabljajo Manager, in ne povezave z drugim sistemom, napišite razširitev.

## Ti vodniki so na voljo agentom umetne inteligence

Vsak vodnik na tem spletišču je objavljen tudi kot navaden Markdown, s kazalom na [/llms.txt](/llms.txt) in z vsem v eni datoteki na [/llms-full.txt](/llms-full.txt). Pomočnik z umetno inteligenco, ki vam pomaga pri Managerju ali piše integracijo, jih lahko prebere.
