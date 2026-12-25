---
title: "Elektronska pošta"
description: "Pošiljajte račune, izpiske in plačilne liste neposredno iz Managerja. Nastavitev poštnega strežnika in pisanje predlog."
sourceHash: "ade6c2793dca"
---
Ko je elektronska pošta nastavljena, se na dokumentih in poročilih prikaže gumb `Email`. Klik nanj odpre sporočilo, ki mu je dokument priložen kot PDF in je pripravljeno za pošiljanje.

## Nastavitev

Odprite `Settings` → `Email Settings` → `SMTP server`.

V polju `Protocol` izberite protokol:

### SMTP

Uporabite strežnik za odhodno pošto svojega ponudnika elektronske pošte. Sporočila prihajajo z vašega naslova.

| Polje | Kaj vnesete |
|---|---|
| Strežnik | Strežnik za odhodno pošto vašega ponudnika, na primer `smtp.gmail.com` |
| `Port` | 465, 587 ali 25, kot določa vaš ponudnik |
| `Username` | Običajno vaš celotni elektronski naslov |
| `Password` | Geslo vaše elektronske pošte ali geslo za aplikacijo |
| `Email address` | Samo če vaše uporabniško ime ni elektronski naslov |

Na straneh s pomočjo vašega ponudnika so ti podatki navedeni pod »nastavitve SMTP«.

Možnosti:

- `Send a copy of every email to this address`: tako imate evidenco v svojem poštnem predalu.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: samo za lasten poštni strežnik s samopodpisanim potrdilom. Pri Gmailu, Outlooku in drugih ponudnikih naj ostane neoznačeno.

Ponudnik lahko omeji število sporočil, ki jih smete poslati na dan. Če pošiljate veliko ali želite račune ločiti od osebne pošte, za Manager uporabite ločen poštni predal ali storitev za posredovanje pošte.

::: warning Gmail, Yahoo, Outlook in prijava v dveh korakih
Ponudniki, ki uporabljajo preverjanje v dveh korakih, tukaj ne sprejmejo vašega običajnega gesla. V varnostnih nastavitvah svojega poštnega računa ustvarite **geslo za aplikacijo** in uporabite to.
:::

### HTTP

Pošilja prek posredniške storitve na spletu namesto prek vašega poštnega strežnika. Vnesite naslov storitve in naslov `Reply-to`, da odgovori pridejo do vas. Manager ponuja brezplačno javno storitev na naslovu `email.manager.io`. To je uporabno, kadar vaše omrežje blokira SMTP ali kadar ne želite nastavljati poštnega predala.

### Preizkus

Preden kliknete `Update`, uporabite gumb `Test email settings`. Če preizkus ne uspe, sporočilo običajno pove, zakaj: napačno geslo, napačna vrata ali pa ponudnik zavrača prijavo.

## Pošiljanje dokumenta

1. Odprite dokument ali poročilo z gumbom `View`.
2. Kliknite `Email`.
3. Polje `To` se izpolni iz polja `Email` pri stranki, dobavitelju ali zaposlenem. Če pošiljate več osebam, naslove ločite z vejicami ali podpičji.
4. Preverite polje `Subject` in sporočilo. Oboje lahko za to eno sporočilo spremenite.
5. Kliknite `Send`.

Dokument je priložen kot PDF. Predogled PDF-ja je prikazan ob sporočilu, tako da vidite natanko to, kar bo dobil prejemnik.

Sporočilo se pošlje kot oblikovano besedilo. Prelomi vrstic se ohranijo, deluje pa tudi preprost Markdown: `**bold**` se pošlje kot krepko besedilo.

### Pošiljanje dodatnih datotek

V istem sporočilu lahko pošljete tudi datoteke, priložene zapisu. Najprej jih priložite na zaslonu za ogled dokumenta: glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/). Na zaslonu za pošiljanje je nato poleg PDF-ja navedena vsaka datoteka s potrditvenim poljem. Označite tiste, ki jih želite poslati.

::: example
Po elektronski pošti pošiljate prodajno ponudbo za montažo razsvetljave. Ponudbi sta priložena načrt in pogodbeni pogoji, zato označite oba, stranka pa dobi tri datoteke: ponudbo, načrt in pogoje.
:::

## Predloge

Da vam ni treba vsakič pisati istega sporočila, nastavite privzeto zadevo in sporočilo za vsako vrsto dokumenta.

Odprite `Settings` → `Email Settings` → `Email Templates`. Predloge so na voljo za prodajne ponudbe, naročila in izdane račune, dobropise, dostavnice, izpiske strank, ponudbe za nakup, naročilnice in prejete račune, bremepise, prejeme, plačila in plačilne liste. Vsaka je navedena, ko je vklopljen njen zavihek.

Vsaka predloga ima polji `Subject` in `Message body`. Oboje lahko pri vsakem sporočilu pred pošiljanjem še spremenite.

Ob ustvarjanju sporočila se zamenja ena nadomestna oznaka: `{{reference}}`, to je številka dokumenta. Vpišite jo natanko tako, brez presledkov znotraj zavitih oklepajev. Deluje v zadevi in v sporočilu.

::: example Predloga za izdani račun
**Zadeva:** Račun {{reference}} podjetja Northwind Traders

**Sporočilo:**
Spoštovani,

v prilogi vam pošiljamo račun. Podatki za plačilo so na dnu računa.

Zahvaljujemo se vam za zaupanje.
:::

Nadomestnih oznak za ime stranke ali znesek ni. Besedilo naj bo splošno ali pa ime pred pošiljanjem dodajte ročno.

Vse, kar nima predloge, na primer računovodsko poročilo, se začne s svojim naslovom kot zadevo in s praznim sporočilom.

## Dnevnik poslane pošte

Vsako poslano sporočilo se zabeleži. Odprite `Emails` zgoraj desno v podjetju, da vidite, kaj je bilo poslano, komu in kdaj. Če pošto pošilja več uporabnikov, lahko seznam s spustnim seznamom filtrirate po uporabniku. Gumb `View` prikaže sporočilo, kakršno je bilo poslano. Poslanih sporočil ni mogoče urejati.

Dnevnik kaže, da je Manager sporočilo predal poštnemu strežniku. Ne pove pa, ali ga je prejemnik odprl.

## Pošiljanje več sporočil hkrati

Gumba za množično pošiljanje vseh računov po elektronski pošti ni. Če želite izpiske poslati vsem strankam, odprite vsak izpisek in ga pošljite. Za množično tiskanje `Batch View` prikaže veliko dokumentov na eni strani: glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).

## Če sporočila ne prispejo

| Težava | Preverite |
|---|---|
| Preizkus ne uspe zaradi napake pri prijavi | Uporabniško ime, geslo, geslo za aplikacijo |
| Preizkus ne uspe zaradi napake pri povezavi | Ime strežnika in vrata. Vaše omrežje ali ponudnik interneta morda blokira vrata: poskusite 587 |
| Poslano, vendar stranke sporočila ne prejmejo | Njihovo mapo z neželeno pošto. Najzanesljivejša dostava je pri pošiljanju z naslova na lastni domeni prek lastnega ponudnika |
| Ni gumba `Email` | Nastavitve elektronske pošte še niso shranjene |
