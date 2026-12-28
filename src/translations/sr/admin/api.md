---
title: "API i pristupni tokeni"
navTitle: "API"
description: "Omogućite drugim programima da čitaju i upisuju vaše podatke u Manageru. Šta API može, kako se program prijavljuje i gde se nalazi referentna dokumentacija."
sourceHash: "71ce3c43e84a"
---
Manager ima programski interfejs, API, preko kojeg drugi programi mogu da rade s vašim podacima: internet prodavnica koja kreira fakture, skripta koja uvozi transakcije, alat za izveštavanje koji čita salda.

API vam je potreban samo ako vi, ili programer koji radi za vas, povezujete Manager s nečim drugim. Najkorisniji je u serverskom i cloud izdanju, do kojih drugi programi mogu da dođu preko mreže.

## Šta može

Gotovo sve što mogu i obrasci:

- **Čitanje** lista i pojedinačnih zapisa: kupaca, faktura, uplata, stavki zaliha, podešavanja.
- **Kreiranje, izmena i brisanje** tih zapisa.
- **Čitanje izveštaja** i prikaza.
- **Otpremanje priloga.**

Program prijavljen kao korisnik može da radi ono što je tom korisniku dozvoljeno: korisnik koji ne može da briše uplate na ekranu ne može da ih briše ni preko API-ja.

Sa datumom zatvaranja je drugačije. Njega proveravaju obrasci na ekranu, a ne API, pa program ipak može da upisuje u zatvoren period. Ako vam je to važno, ugradite tu proveru u svoj program.

## Kako izgledaju zahtevi

Zahtevi su obični HTTPS zahtevi koji šalju i primaju JSON. Zapisi se prepoznaju po ključu, a polja koja upućuju na druge zapise, kao što je kupac na fakturi, sadrže ključ tog zapisa.

U osnovnim crtama:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Prijavljivanje.** U serverskom i cloud izdanju uz svaki zahtev pošaljite korisničko ime i lozinku korisnika Managera, putem HTTP Basic autentifikacije. Napravite korisnika za program i dajte mu samo pristup koji mu je potreban. Desktop izdanje nema korisnike i ne traži prijavljivanje.
- **Izbor preduzeća.** Navedite naziv preduzeća u parametru upita ``business`` ili u zaglavlju ``Manager-Business``. ``GET /api4/businesses`` daje spisak preduzeća i za njega ne treba navesti nijedno.

Ako zahteve šaljete brže nego što server može da ih prihvati, on odgovara statusom 429 i traži da pokušate ponovo posle jedne sekunde.

## Referentna dokumentacija

Svaka operacija ima sopstvenu specifikaciju, u kojoj su navedena polja koja ima svaki zapis, u formatu OpenAPI koji može da pročita većina programerskih alata. Specifikacije su objavljene na [www.manager.io](https://www.manager.io/extend/).

Vaša instalacija nudi iste specifikacije za verziju koju koristite, na adresi ``/openapi/<operation>.json``. U njima potražite tačne putanje i nazive polja: generišu se iz samog programa i uvek su ažurne.

## Pristupni tokeni

Pristupni token je stariji način da se program prijavi: tajni ključ koji pripada jednom preduzeću i zamenjuje korisničko ime i lozinku. Trenutni API, na adresi ``/api4``, ne prihvata pristupne tokene. Za nove programe koristite korisničko ime i lozinku.

Ako imate program koji već koristi token:

1. Otvorite preduzeće i idite na `Settings` → `Access Tokens`.
2. Kliknite na dugme `New Access Token` i dajte tokenu naziv koji govori čemu služi, na primer „Internet prodavnica“.
3. Otvorite token. Ekran prikazuje adresu na koju se šalju zahtevi i tajni ključ. Tajni ključ se prikazuje samo jednom: odmah ga kopirajte i sačuvajte na sigurnom mestu.

Svakom programu dajte poseban token, da biste jedan mogli da povučete a da to ne utiče na ostale. Pristup ukidate tako što izbrišete token.

::: warning Čuvajte token kao lozinku
Svako ko ima tajni ključ može da čita i menja vaše poslovne knjige. Ne šaljite ga e-poštom, ne stavljajte ga na veb-stranicu i ne upisujte ga u repozitorijum koda. Isto važi i za lozinku korisnika kojeg ste napravili za program.
:::

## Saveti za programere

- **Razvijajte na kopiji.** Uvezite rezervnu kopiju kao drugo preduzeće i tokom razvoja usmerite svoj program na njega.
- **Prvo pogledajte stvaran zapis.** Kreirajte jedan na ekranu, pročitajte ga preko API-ja i rezultat upotrebite kao obrazac za ono što šaljete.
- **Nazivi i šifre.** Kupcima, stavkama i kontima upišite `Code` ako vam treba sopstvena stabilna oznaka po kojoj ćete ih pronalaziti.
- **Ne knjižite stavke u glavnu knjigu.** Kreirajte dokumente: izlaznu fakturu, uplatu. Manager iz njih izvodi knjiženja, isto kao i za dokumente unete ručno. Pogledajte [Šta knjiži svaka transakcija](/reference/postings/).
- **Grupni uvoz bez programiranja.** Ako je posao jednokratan uvoz, možda vam je dovoljna opcija `Batch Create` iz tabele: pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).

## Dodaci koriste isti API

[Dodatak](/customize/extensions/) je veb-stranica prikazana unutar Managera koja poziva API ``/api4`` u ime prijavljenog korisnika. Ako želite alat za ljude koji rade u Manageru, a ne vezu s drugim sistemom, napišite dodatak.

## Ovi vodiči su dostupni AI agentima

Svaki vodič na ovom sajtu objavljen je i kao običan Markdown, s indeksom na [/llms.txt](/llms.txt) i svime u jednoj datoteci na [/llms-full.txt](/llms-full.txt). AI asistent koji vam pomaže oko Managera ili piše integraciju može da ih pročita.
