---
title: "API i pristupni tokeni"
navTitle: "API"
description: "Omogućite drugim programima da čitaju i upisuju vaše podatke u Manageru. Što API može, kako se program prijavljuje i gdje se nalazi dokumentacija."
sourceHash: "71ce3c43e84a"
---
Manager ima programsko sučelje, API, koje drugim programima omogućuje rad s vašim podacima: internetska trgovina izrađuje račune, skripta uvozi transakcije, alat za izvještavanje čita stanja.

API vam treba samo ako vi, ili programer koji radi za vas, povezujete Manager s nečim drugim. Najkorisniji je na poslužiteljskom izdanju i izdanju u oblaku, do kojih drugi programi mogu doći preko mreže.

## Što može

Gotovo sve što mogu i obrasci:

- **Čitati** popise i pojedinačne zapise: kupce, račune, uplatnice, artikle, postavke.
- **Izrađivati, mijenjati i brisati** ih.
- **Čitati izvještaje** i prikaze.
- **Učitavati priloge**.

Program prijavljen kao korisnik može raditi ono što je tom korisniku dopušteno: korisnik koji ne može brisati uplatnice na zaslonu ne može ih brisati ni preko API-ja.

S datumom zaključavanja (na zaslonu „Datum izvršenja”) drukčije je. Njega provjeravaju obrasci na zaslonu, a ne API, pa program ipak može upisivati u zaključano razdoblje. Ako vam je to važno, ugradite tu provjeru u svoj program.

## Kako izgledaju zahtjevi

Zahtjevi su obični HTTPS zahtjevi koji šalju i primaju JSON. Zapisi se prepoznaju po ključu, a polja koja upućuju na druge zapise, primjerice kupac na računu, sadrže ključ tog zapisa.

U osnovnim crtama:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Prijava.** Na poslužiteljskom izdanju i izdanju u oblaku uz svaki zahtjev pošaljite korisničko ime i lozinku korisnika Managera, putem provjere autentičnosti HTTP Basic. Izradite korisnika za program i dajte mu samo pristup koji mu treba. Izdanje za stolna računala nema korisnika i ne traži prijavu.
- **Odabir poslovanja.** Navedite naziv poslovanja u parametru upita ``business`` ili u zaglavlju ``Manager-Business``. ``GET /api4/businesses`` daje popis poslovanja i za njega ne treba navesti nijedno.

Ako zahtjeve šaljete brže nego što ih poslužitelj prihvaća, on odgovara statusom 429 i traži da pokušate ponovno nakon jedne sekunde.

## Dokumentacija

Svaka operacija ima vlastitu specifikaciju, u kojoj su navedena polja svakog zapisa, u formatu OpenAPI koji čita većina razvojnih alata. Specifikacije su objavljene na [www.manager.io](https://www.manager.io/extend/).

Vaša instalacija nudi iste specifikacije za verziju koju koristite, na adresi ``/openapi/<operation>.json``. U njima potražite točne putanje i nazive polja: generiraju se iz samog programa i uvijek su ažurne.

## Pristupni tokeni

Pristupni token stariji je način na koji se program prijavljuje: tajni ključ koji pripada jednom poslovanju i zamjenjuje korisničko ime i lozinku. Trenutačni API, na adresi ``/api4``, ne prihvaća pristupne tokene. Za nove programe koristite korisničko ime i lozinku.

Ako imate program koji već koristi token:

1. Otvorite poslovanje i idite na `Settings` → `Access Tokens`.
2. Kliknite `New Access Token` i dajte mu naziv koji govori čemu služi, primjerice „Internetska trgovina”.
3. Otvorite token. Zaslon prikazuje adresu na koju se šalju zahtjevi i tajni ključ. Tajni ključ prikazuje se samo jednom: odmah ga kopirajte i spremite na sigurno mjesto.

Svakom programu dajte vlastiti token kako biste jedan mogli povući, a da to ne utječe na ostale. Pristup povlačite tako da izbrišete token.

::: warning S tokenom postupajte kao s lozinkom
Svatko tko ima tajni ključ može čitati i mijenjati vaše poslovne knjige. Ne šaljite ga e-poštom, ne stavljajte ga na web-stranicu i ne spremajte ga u repozitorij koda. Isto vrijedi i za lozinku korisnika kojeg ste izradili za program.
:::

## Savjeti za programere

- **Razvijajte na kopiji.** Uvezite sigurnosnu kopiju kao drugo poslovanje i tijekom razvoja usmjerite svoj program na njega.
- **Najprije pogledajte stvarni zapis.** Izradite ga na zaslonu, pročitajte ga preko API-ja, a rezultat upotrijebite kao predložak za ono što šaljete.
- **Nazivi i šifre.** Kupcima, artiklima i kontima upišite `Code` ako vam treba vlastita stalna oznaka po kojoj ćete ih pronalaziti.
- **Ne knjižite stavke u glavnu knjigu.** Izrađujte dokumente: izlazni račun, uplatnicu. Manager iz njih sam izvodi knjiženja, jednako kao i za ručno unesene dokumente. Pogledajte [Što knjiži svaka transakcija](/reference/postings/).
- **Skupni uvoz bez programiranja.** Ako je riječ o jednokratnom uvozu, možda vam je dovoljna funkcija `Batch Create` iz proračunske tablice: pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).

## Ekstenzije se služe istim API-jem

[Ekstenzija](/customize/extensions/) je web-stranica prikazana unutar Managera koja poziva API ``/api4`` kao prijavljeni korisnik. Ako želite alat za ljude koji rade u Manageru, a ne vezu s drugim sustavom, napišite ekstenziju.

## Ovi su vodiči dostupni i AI agentima

Svaki vodič na ovim stranicama objavljen je i kao običan Markdown, s kazalom na [/llms.txt](/llms.txt) i svime u jednoj datoteci na [/llms-full.txt](/llms-full.txt). AI asistent koji vam pomaže s Managerom ili piše integraciju može ih čitati.
