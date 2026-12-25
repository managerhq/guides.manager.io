---
title: "API i pristupni tokeni"
navTitle: "API"
description: "Omogućite drugim programima da čitaju i upisuju vaše podatke u Manageru. Šta API može, kako se dobija pristupni token i gde se nalazi referentna dokumentacija."
sourceHash: "c3dd9efe36f1"
---
Manager ima programski interfejs, API, preko kojeg drugi programi mogu da rade s vašim podacima: internet prodavnica koja kreira fakture, skripta koja uvozi transakcije, alat za izveštavanje koji čita salda.

API vam je potreban samo ako vi, ili programer koji radi za vas, povezujete Manager s nečim drugim. Najkorisniji je u serverskom i cloud izdanju, do kojih drugi programi mogu da dođu preko mreže.

## Šta može

Gotovo sve što mogu i obrasci:

- **Čitanje** lista i pojedinačnih zapisa: kupaca, faktura, uplata, stavki zaliha, podešavanja.
- **Kreiranje, izmena i brisanje** tih zapisa.
- **Čitanje izveštaja** i prikaza.
- **Otpremanje priloga.**

API se drži istih pravila kao i ekrani. Poštuje datum zatvaranja i korisničke dozvole, a zapis koji bi bio odbijen na ekranu biće odbijen i preko API-ja.

## Pristupni tokeni

Program se predstavlja pristupnim tokenom: tajnim ključem koji zamenjuje korisničko ime i lozinku.

1. Otvorite preduzeće i idite na `Settings` → `Access Tokens`.
2. Kliknite na dugme `New Access Token` i dajte tokenu naziv koji govori čemu služi, na primer „Internet prodavnica“.
3. Otvorite token. Ekran prikazuje adresu na koju se šalju zahtevi i tajni ključ. Tajni ključ se prikazuje samo jednom: odmah ga kopirajte i sačuvajte na sigurnom mestu.

Svakom programu dajte poseban token, da biste jedan mogli da povučete a da to ne utiče na ostale. Pristup ukidate tako što izbrišete token.

::: warning Čuvajte token kao lozinku
Svako ko ima tajni ključ može da čita i menja vaše poslovne knjige. Ne šaljite ga e-poštom, ne stavljajte ga na veb-stranicu i ne upisujte ga u repozitorijum koda.
:::

## Referentna dokumentacija

Na ekranu `Access Tokens` dugme `API` otvara referentnu dokumentaciju za vašu instalaciju. U njoj su navedene sve operacije, s poljima koja ima svaki zapis, u formatu OpenAPI koji može da pročita većina programerskih alata.

Specifikacije su objavljene i na [www.manager.io](https://www.manager.io/extend/).

## Kako izgledaju zahtevi

Zahtevi su obični HTTPS zahtevi koji šalju i primaju JSON. Tajni ključ pristupnog tokena šalje se uz svaki zahtev u zaglavlju `X-API-KEY`. Zapisi se prepoznaju po ključu, a polja koja upućuju na druge zapise, kao što je kupac na fakturi, sadrže ključ tog zapisa.

U osnovnim crtama:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Tačne putanje i nazive polja za svoju verziju potražite u referentnoj dokumentaciji: ona se generiše iz samog programa i uvek je ažurna.

Ako zahteve šaljete brže nego što server može da ih prihvati, on odgovara statusom 429 i traži da pokušate ponovo posle jedne sekunde.

## Saveti za programere

- **Razvijajte na kopiji.** Uvezite rezervnu kopiju kao drugo preduzeće i tokom razvoja usmerite svoj program na njega.
- **Prvo pogledajte stvaran zapis.** Kreirajte jedan na ekranu, pročitajte ga preko API-ja i rezultat upotrebite kao obrazac za ono što šaljete.
- **Nazivi i šifre.** Kupcima, stavkama i kontima upišite `Code` ako vam treba sopstvena stabilna oznaka po kojoj ćete ih pronalaziti.
- **Ne knjižite stavke u glavnu knjigu.** Kreirajte dokumente: izlaznu fakturu, uplatu. Manager iz njih izvodi knjiženja, isto kao i za dokumente unete ručno. Pogledajte [Šta knjiži svaka transakcija](/reference/postings/).
- **Grupni uvoz bez programiranja.** Ako je posao jednokratan uvoz, možda vam je dovoljna opcija `Batch Create` iz tabele: pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).

## Dodaci koriste isti API

[Dodatak](/customize/extensions/) je veb-stranica prikazana unutar Managera koja poziva ovaj API u ime prijavljenog korisnika. Ako želite alat za ljude koji rade u Manageru, a ne vezu s drugim sistemom, napišite dodatak.

## Ovi vodiči su dostupni AI agentima

Svaki vodič na ovom sajtu objavljen je i kao običan Markdown, s indeksom na [/llms.txt](/llms.txt) i svime u jednoj datoteci na [/llms-full.txt](/llms-full.txt). AI asistent koji vam pomaže oko Managera ili piše integraciju može da ih pročita.
