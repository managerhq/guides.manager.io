---
title: "API i pristupni tokeni"
navTitle: "API"
description: "Omogućite drugim programima da čitaju i upisuju vaše podatke u Manageru. Što API može, kako dobiti pristupni token i gdje se nalazi dokumentacija."
sourceHash: "c3dd9efe36f1"
---
Manager ima programsko sučelje, API, koje drugim programima omogućuje rad s vašim podacima: internetska trgovina izrađuje račune, skripta uvozi transakcije, alat za izvještavanje čita stanja.

API vam treba samo ako vi, ili programer koji radi za vas, povezujete Manager s nečim drugim. Najkorisniji je na poslužiteljskom izdanju i izdanju u oblaku, do kojih drugi programi mogu doći preko mreže.

## Što može

Gotovo sve što mogu i obrasci:

- **Čitati** popise i pojedinačne zapise: kupce, račune, uplatnice, artikle, postavke.
- **Izrađivati, mijenjati i brisati** ih.
- **Čitati izvještaje** i prikaze.
- **Učitavati priloge**.

API slijedi ista pravila kao i zasloni. Poštuje datum zaključavanja (na zaslonu „Datum izvršenja”) i dozvole korisnika, a zapis koji bi bio odbijen na zaslonu odbija se i preko API-ja.

## Pristupni tokeni

Program se predstavlja pristupnim tokenom: tajnim ključem koji zamjenjuje korisničko ime i lozinku.

1. Otvorite poslovanje i idite na `Settings` → `Access Tokens`.
2. Kliknite `New Access Token` i dajte mu naziv koji govori čemu služi, primjerice „Internetska trgovina”.
3. Otvorite token. Zaslon prikazuje adresu na koju se šalju zahtjevi i tajni ključ. Tajni ključ prikazuje se samo jednom: odmah ga kopirajte i spremite na sigurno mjesto.

Svakom programu dajte vlastiti token kako biste jedan mogli povući, a da to ne utječe na ostale. Pristup povlačite tako da izbrišete token.

::: warning S tokenom postupajte kao s lozinkom
Svatko tko ima tajni ključ može čitati i mijenjati vaše poslovne knjige. Ne šaljite ga e-poštom, ne stavljajte ga na web-stranicu i ne spremajte ga u repozitorij koda.
:::

## Dokumentacija

Na zaslonu `Access Tokens` gumb `API` otvara dokumentaciju za vašu instalaciju. U njoj su navedene sve operacije, s poljima svakog zapisa, u formatu OpenAPI koji čita većina razvojnih alata.

Specifikacije su objavljene i na [www.manager.io](https://www.manager.io/extend/).

## Kako izgledaju zahtjevi

Zahtjevi su obični HTTPS zahtjevi koji šalju i primaju JSON. Tajni ključ pristupnog tokena šalje se uz svaki zahtjev u zaglavlju `X-API-KEY`. Zapisi se prepoznaju po ključu, a polja koja upućuju na druge zapise, primjerice kupac na računu, sadrže ključ tog zapisa.

U osnovnim crtama:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Točne putanje i nazive polja za svoju verziju potražite u dokumentaciji: ona se generira iz samog programa i uvijek je ažurna.

Ako zahtjeve šaljete brže nego što ih poslužitelj prihvaća, on odgovara statusom 429 i traži da pokušate ponovno nakon jedne sekunde.

## Savjeti za programere

- **Razvijajte na kopiji.** Uvezite sigurnosnu kopiju kao drugo poslovanje i tijekom razvoja usmjerite svoj program na njega.
- **Najprije pogledajte stvarni zapis.** Izradite ga na zaslonu, pročitajte ga preko API-ja, a rezultat upotrijebite kao predložak za ono što šaljete.
- **Nazivi i šifre.** Kupcima, artiklima i kontima upišite `Code` ako vam treba vlastita stalna oznaka po kojoj ćete ih pronalaziti.
- **Ne knjižite stavke u glavnu knjigu.** Izrađujte dokumente: izlazni račun, uplatnicu. Manager iz njih sam izvodi knjiženja, jednako kao i za ručno unesene dokumente. Pogledajte [Što knjiži svaka transakcija](/reference/postings/).
- **Skupni uvoz bez programiranja.** Ako je riječ o jednokratnom uvozu, možda vam je dovoljna funkcija `Batch Create` iz proračunske tablice: pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).

## Ekstenzije se služe istim API-jem

[Ekstenzija](/customize/extensions/) je web-stranica prikazana unutar Managera koja poziva ovaj API kao prijavljeni korisnik. Ako želite alat za ljude koji rade u Manageru, a ne vezu s drugim sustavom, napišite ekstenziju.

## Ovi su vodiči dostupni i AI agentima

Svaki vodič na ovim stranicama objavljen je i kao običan Markdown, s kazalom na [/llms.txt](/llms.txt) i svime u jednoj datoteci na [/llms-full.txt](/llms-full.txt). AI asistent koji vam pomaže s Managerom ili piše integraciju može ih čitati.
