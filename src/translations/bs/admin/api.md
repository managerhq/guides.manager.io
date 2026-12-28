---
title: "API i pristupni tokeni"
navTitle: "API"
description: "Omogućite drugim programima da čitaju i upisuju vaše podatke u Manageru. Šta API može, kako se program prijavljuje i gdje se nalazi referenca."
sourceHash: "71ce3c43e84a"
---
Manager ima programski interfejs, API, preko kojeg drugi programi mogu raditi s vašim podacima: internet prodavnica koja izrađuje fakture, skripta koja uvozi transakcije, alat za izvještavanje koji čita stanja.

API vam treba samo ako vi, ili programer koji radi za vas, povezujete Manager s nečim drugim. Najkorisniji je u serverskom i cloud izdanju, do kojih drugi programi mogu doći preko mreže.

## Šta može

Gotovo sve što mogu i obrasci:

- **Čitati** liste i pojedinačne zapise: kupce, fakture, priznanice, artikle zaliha, postavke.
- **Izrađivati, mijenjati i brisati** zapise.
- **Čitati izvještaje** i prikaze.
- **Otpremati priloge.**

Program prijavljen kao korisnik može raditi ono što je tom korisniku dozvoljeno: korisnik koji ne može brisati priznanice na ekranu ne može ih brisati ni preko API-ja.

S datumom zaključavanja je drugačije. Njega provjeravaju obrasci na ekranu, a ne API, pa program ipak može upisivati u zaključani period. Ako vam je to važno, ugradite tu provjeru u svoj program.

## Kako izgledaju zahtjevi

Zahtjevi su obični HTTPS zahtjevi koji šalju i primaju JSON. Zapisi se prepoznaju po ključu, a polja koja upućuju na druge zapise, kao što je kupac na fakturi, sadrže ključ tog zapisa.

U osnovnim crtama:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Prijava.** U serverskom i cloud izdanju uz svaki zahtjev pošaljite korisničko ime i lozinku korisnika Managera, putem HTTP Basic autentifikacije. Napravite korisnika za program i dajte mu samo pristup koji mu treba. Desktop izdanje nema korisnika i ne traži prijavu.
- **Izbor poslovanja.** Navedite naziv poslovanja u parametru upita ``business`` ili u zaglavlju ``Manager-Business``. ``GET /api4/businesses`` daje spisak poslovanja i za njega ne treba navesti nijedno.

Ako zahtjeve šaljete brže nego što ih server prihvata, on odgovara statusom 429 i traži da pokušate ponovo nakon jedne sekunde.

## Referenca

Svaka operacija ima vlastitu specifikaciju, u kojoj su navedena polja koja ima svaki zapis, u formatu OpenAPI koji čita većina razvojnih alata. Specifikacije su objavljene na [www.manager.io](https://www.manager.io/extend/).

Vaša instalacija nudi iste specifikacije za verziju koju koristite, na adresi ``/openapi/<operation>.json``. U njima potražite tačne putanje i nazive polja: generišu se iz samog programa i uvijek su ažurne.

## Pristupni tokeni

Pristupni token je stariji način da se program prijavi: tajni ključ koji pripada jednom poslovanju i zamjenjuje korisničko ime i lozinku. Trenutni API, na adresi ``/api4``, ne prihvata pristupne tokene. Za nove programe koristite korisničko ime i lozinku.

Ako imate program koji već koristi token:

1. Otvorite poslovanje i idite na `Settings` → `Access Tokens`.
2. Kliknite na `New Access Token` i dajte tokenu naziv iz kojeg se vidi čemu služi, na primjer „Web prodavnica“.
3. Otvorite token. Na ekranu se vide adresa na koju se šalju zahtjevi i tajni ključ. Tajni ključ se prikazuje samo jednom: odmah ga kopirajte i sačuvajte na sigurnom mjestu.

Svakom programu dajte vlastiti token, tako da jedan možete povući a da to ne utiče na ostale. Da biste ukinuli pristup, izbrišite token.

::: warning S tokenom postupajte kao s lozinkom
Svako ko ima tajni ključ može čitati i mijenjati vaše poslovne knjige. Ne šaljite ga emailom, ne stavljajte ga na web stranicu i ne upisujte ga u repozitorij koda. Isto važi i za lozinku korisnika kojeg ste napravili za program.
:::

## Savjeti za programere

- **Razvijajte na kopiji.** Uvezite sigurnosnu kopiju kao drugo poslovanje i tokom razvoja usmjerite svoj program na njega.
- **Prvo pogledajte stvarni zapis.** Izradite ga na ekranu, pročitajte ga preko API-ja i rezultat koristite kao predložak za ono što šaljete.
- **Nazivi i šifre.** Kupcima, artiklima i kontima upišite `Code` ako vam treba vlastiti stabilan identifikator po kojem ćete ih pronalaziti.
- **Ne knjižite stavke direktno u glavnu knjigu.** Izrađujte dokumente: prodajnu fakturu, priznanicu. Manager iz njih izvodi knjiženja, isto kao i za dokumente unesene ručno. Pogledajte [Šta knjiži svaka transakcija](/reference/postings/).
- **Skupni uvoz bez programiranja.** Ako je riječ o jednokratnom uvozu, možda vam je dovoljna funkcija `Batch Create` iz tabele: pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).

## Ekstenzije koriste isti API

[Ekstenzija](/customize/extensions/) je web stranica prikazana unutar Managera koja poziva API ``/api4`` kao prijavljeni korisnik. Ako želite alat za ljude koji rade u Manageru, a ne vezu s drugim sistemom, napišite ekstenziju.

## Ovi vodiči dostupni su AI agentima

Svaki vodič na ovoj stranici objavljen je i kao običan Markdown, s indeksom na [/llms.txt](/llms.txt) i svime u jednoj datoteci na [/llms-full.txt](/llms-full.txt). AI asistent koji vam pomaže s Managerom, ili piše integraciju, može ih čitati.
