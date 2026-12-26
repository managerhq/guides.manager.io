---
title: "API i pristupni tokeni"
navTitle: "API"
description: "Omogućite drugim programima da čitaju i upisuju vaše podatke u Manageru. Šta API može, kako dobiti pristupni token i gdje se nalazi referenca."
sourceHash: "c3dd9efe36f1"
---
Manager ima programski interfejs, API, preko kojeg drugi programi mogu raditi s vašim podacima: internet prodavnica koja izrađuje fakture, skripta koja uvozi transakcije, alat za izvještavanje koji čita stanja.

API vam treba samo ako vi, ili programer koji radi za vas, povezujete Manager s nečim drugim. Najkorisniji je u serverskom i cloud izdanju, do kojih drugi programi mogu doći preko mreže.

## Šta može

Gotovo sve što mogu i obrasci:

- **Čitati** liste i pojedinačne zapise: kupce, fakture, priznanice, artikle zaliha, postavke.
- **Izrađivati, mijenjati i brisati** zapise.
- **Čitati izvještaje** i prikaze.
- **Otpremati priloge.**

API slijedi ista pravila kao i ekrani. Poštuje datum zaključavanja i dozvole korisnika, a zapis koji bi bio odbijen na ekranu odbija se i preko API-ja.

## Pristupni tokeni

Program se predstavlja pristupnim tokenom: to je tajni ključ koji zamjenjuje korisničko ime i lozinku.

1. Otvorite poslovanje i idite na `Settings` → `Access Tokens`.
2. Kliknite na `New Access Token` i dajte tokenu naziv iz kojeg se vidi čemu služi, na primjer „Web prodavnica“.
3. Otvorite token. Na ekranu se vide adresa na koju se šalju zahtjevi i tajni ključ. Tajni ključ se prikazuje samo jednom: odmah ga kopirajte i sačuvajte na sigurnom mjestu.

Svakom programu dajte vlastiti token, tako da jedan možete povući a da to ne utiče na ostale. Da biste ukinuli pristup, izbrišite token.

::: warning S tokenom postupajte kao s lozinkom
Svako ko ima tajni ključ može čitati i mijenjati vaše poslovne knjige. Ne šaljite ga emailom, ne stavljajte ga na web stranicu i ne upisujte ga u repozitorij koda.
:::

## Referenca

Na ekranu `Access Tokens` dugme `API` otvara referencu za vašu instalaciju. U njoj su navedene sve operacije, s poljima koja ima svaki zapis, u formatu OpenAPI koji čita većina razvojnih alata.

Specifikacije su objavljene i na [www.manager.io](https://www.manager.io/extend/).

## Kako izgledaju zahtjevi

Zahtjevi su obični HTTPS zahtjevi koji šalju i primaju JSON. Tajni ključ pristupnog tokena šalje se uz svaki zahtjev u zaglavlju `X-API-KEY`. Zapisi se prepoznaju po ključu, a polja koja upućuju na druge zapise, kao što je kupac na fakturi, sadrže ključ tog zapisa.

U osnovnim crtama:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Tačne putanje i nazive polja za svoju verziju potražite u referenci: ona se generiše iz samog programa i uvijek je ažurna.

Ako zahtjeve šaljete brže nego što ih server prihvata, on odgovara statusom 429 i traži da pokušate ponovo nakon jedne sekunde.

## Savjeti za programere

- **Razvijajte na kopiji.** Uvezite sigurnosnu kopiju kao drugo poslovanje i tokom razvoja usmjerite svoj program na njega.
- **Prvo pogledajte stvarni zapis.** Izradite ga na ekranu, pročitajte ga preko API-ja i rezultat koristite kao predložak za ono što šaljete.
- **Nazivi i šifre.** Kupcima, artiklima i kontima upišite `Code` ako vam treba vlastiti stabilan identifikator po kojem ćete ih pronalaziti.
- **Ne knjižite stavke direktno u glavnu knjigu.** Izrađujte dokumente: prodajnu fakturu, priznanicu. Manager iz njih izvodi knjiženja, isto kao i za dokumente unesene ručno. Pogledajte [Šta knjiži svaka transakcija](/reference/postings/).
- **Skupni uvoz bez programiranja.** Ako je riječ o jednokratnom uvozu, možda vam je dovoljna funkcija `Batch Create` iz tabele: pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).

## Ekstenzije koriste isti API

[Ekstenzija](/customize/extensions/) je web stranica prikazana unutar Managera koja poziva ovaj API kao prijavljeni korisnik. Ako želite alat za ljude koji rade u Manageru, a ne vezu s drugim sistemom, napišite ekstenziju.

## Ovi vodiči dostupni su AI agentima

Svaki vodič na ovoj stranici objavljen je i kao običan Markdown, s indeksom na [/llms.txt](/llms.txt) i svime u jednoj datoteci na [/llms-full.txt](/llms-full.txt). AI asistent koji vam pomaže s Managerom, ili piše integraciju, može ih čitati.
