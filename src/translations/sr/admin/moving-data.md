---
title: "Premeštanje preduzeća i gde se nalaze vaši podaci"
navTitle: "Premeštanje preduzeća"
description: "Gde Manager čuva vaše podatke, kako da premestite preduzeće na drugi računar ili u drugo izdanje i kako da ga podelite sa svojim računovođom."
sourceHash: "5a6219c20207"
---
## Gde su vaši podaci

Svako preduzeće je jedna datoteka s ekstenzijom `.manager`, nazvana po preduzeću. Sva izdanja koriste isti format.

U desktop i serverskom izdanju datoteke se nalaze u **fascikli s podacima**. Podrazumevano je to fascikla `Manager.io` unutar vaše fascikle Dokumenti.

| U fascikli s podacima | Sadrži |
|---|---|
| ``Businesses`` | Po jednu datoteku `.manager` za svako preduzeće |
| ``Blobs``, ``Packs`` | Sadržaj priloga |
| ``Trash`` | Preduzeća koja ste uklonili |
| ``Users`` | Korisničke naloge (serversko izdanje) |

Ekran `Businesses` pri svakom otvaranju navodi datoteke `.manager` koje pronađe u fascikli ``Businesses``. Ništa od vaših poslovnih knjiga ne čuva se u samom programu.

Instalacije iz ranijih verzija možda čuvaju podatke u sistemskoj fascikli za podatke aplikacija. Manager nastavlja da koristi tu fasciklu ako u njoj pronađe vaša preduzeća.

### Promena fascikle s podacima (desktop)

Upotrebite meni: `File` → `Change Data Folder...`. Izaberite fasciklu i ponovo pokrenite Manager. Stavka `File` → `Reset Data Folder` vraća podrazumevanu fasciklu.

Promena fascikle ne premešta vaše datoteke. Sadržaj stare fascikle sami kopirajte u novu, dok je Manager zatvoren.

Razlozi za promenu: da podatke stavite na drugi disk ili u fasciklu koju sinhronizuje servis za skladištenje u oblaku.

::: warning Samo jedan računar istovremeno
Sinhronizacijom fascikle s podacima dobijate kopiju na drugom mestu. Manager time ne postaje višekorisnički. Nikada ne otvarajte isto preduzeće na dva računara istovremeno: dobićete kopije koje su u sukobu. Ako više ljudi treba da radi u isto vreme, koristite serversko ili cloud izdanje.
:::

## Premeštanje preduzeća na drugi računar

1. Na starom računaru: otvorite preduzeće, kliknite na dugme `Backup`, označite opciju `Attachments` ako koristite priloge i sačuvajte datoteku.
2. Prebacite datoteku na novi računar.
3. Na novom računaru: instalirajte Manager, zatim kliknite na `Add Business` → `Import Business` i izaberite datoteku.

Ovo radi između Windowsa, macOS-a i Linuxa.

Manager na novom računaru mora da bude iste ili novije verzije. Ako niste sigurni, prvo tamo instalirajte najnoviju verziju.

## Premeštanje između izdanja

Ista dva koraka premeštaju preduzeće između desktop, serverskog i cloud izdanja u bilo kom smeru:

1. `Backup` tamo gde je preduzeće sada.
2. `Add Business` → `Import Business` tamo gde treba da bude.

| Odakle → kuda | Napomene |
|---|---|
| Desktop → Cloud ili Server | Posle toga dodajte korisnike za svoj tim. Prestanite da koristite desktop kopiju ili je uklonite, da niko ne bi unosio podatke na pogrešnom mestu |
| Cloud ili Server → Desktop | Korisnički nalozi nisu deo datoteke preduzeća, a desktop izdanje nema prijavljivanje |
| Server → Cloud, ili s jednog servera → na drugi | Korisnički nalozi se ne prenose: kreirajte ih ponovo. Dozvole postavljene za svako korisničko ime čuvaju se u preduzeću, pa ponovo važe čim se preduzeće dodeli korisniku s istim korisničkim imenom |

## Rad s računovođom

| Dogovor | Kako |
|---|---|
| Oboje koristite desktop izdanje | Pošaljite rezervnu kopiju. Vaš računovođa je uvozi, radi i šalje vam rezervnu kopiju nazad, a vi je uvozite. **Za to vreme podatke sme da unosi samo jedno od vas**, jer se dve kopije ne mogu spojiti |
| Koristite cloud ili server | Dodajte svog računovođu kao korisnika. Oboje radite u istom preduzeću, ako želite i u isto vreme |
| Vaš računovođa treba samo da pogleda | Pošaljite rezervnu kopiju. On je uvozi radi pregleda i šalje vam spisak izmena koje treba da unesete |

Da biste pronašli računovođu koji poznaje Manager, pogledajte imenik na [www.manager.io](https://www.manager.io/accountants/).

## Kopiranje preduzeća

Da biste isprobali nešto rizično ili započeli novo preduzeće s istim podešavanjima kao postojeće:

1. Napravite rezervnu kopiju.
2. Uvezite je. Stiže kao drugo preduzeće s brojem iza naziva.
3. Preimenujte ga: otvorite ga i kliknite na dugme `Rename` pored naziva na vrhu.

U odeljku `Extensions` postoji i alat za kopiranje podešavanja, bez transakcija, iz jednog preduzeća u drugo.

## Preimenovanje preduzeća

Otvorite ga i kliknite na dugme `Rename` pored njegovog naziva. Preimenuje se i datoteka na disku.

Time se menja samo naziv na listi `Businesses`. Naziv koji se štampa na fakturama i izveštajima nalazi se u polju `Business Name`, u `Settings` → `Business Details`, i tamo ga menjate. Nijedna od tih izmena ne dira vaše računovodstvene podatke niti rezervne kopije koje ste ranije napravili.

## Datoteka koja neće da se otvori

| Poruka | Značenje | Šta da uradite |
|---|---|---|
| Potrebna je novija verzija | Datoteku je poslednji put sačuvao noviji Manager od onog koji koristite | Ažurirajte Manager |
| Baza podataka je oštećena | Datoteka je oštećena, obično zbog problema s diskom ili prekinute sinhronizacije | Vratite poslednju rezervnu kopiju. Poruka objašnjava i postupak oporavka za tehnički potkovane korisnike |
