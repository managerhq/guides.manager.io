---
title: "E-pošta"
description: "Šaljite račune, konto kartice kupaca i obračunske liste izravno iz Managera. Postavljanje poslužitelja e-pošte i pisanje predložaka."
sourceHash: "ade6c2793dca"
---
Kad je e-pošta postavljena, na dokumentima i izvještajima pojavljuje se gumb `Email`. Klikom na njega otvara se poruka kojoj je dokument priložen kao PDF, spremna za slanje.

## Postavljanje

Idite na `Settings` → `Email Settings` → `SMTP server`.

Odaberite `Protocol`:

### SMTP

Koristite poslužitelj odlazne pošte svog pružatelja usluge e-pošte. Poruke stižu s vaše vlastite adrese.

| Polje | Što unijeti |
|---|---|
| Poslužitelj | Poslužitelj odlazne pošte vašeg pružatelja, na primjer `smtp.gmail.com` |
| `Port` | 465, 587 ili 25, kako odredi vaš pružatelj |
| `Username` | Obično vaša puna adresa e-pošte |
| `Password` | Vaša lozinka za e-poštu ili lozinka za aplikaciju |
| `Email address` | Samo ako vaše korisničko ime nije adresa e-pošte |

Na stranicama pomoći vašeg pružatelja e-pošte ti su podaci navedeni pod „SMTP postavke”.

Mogućnosti:

- `Send a copy of every email to this address`: tako imate evidenciju u vlastitom sandučiću.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: samo za vlastiti poslužitelj e-pošte sa samopotpisanim certifikatom. Za Gmail, Outlook i druge pružatelje ostavite neoznačeno.

Vaš pružatelj može ograničiti broj poruka koje smijete poslati u jednom danu. Ako šaljete mnogo poruka ili želite račune držati odvojeno od osobne pošte, za Manager koristite zaseban sandučić ili uslugu za prosljeđivanje pošte.

::: warning Gmail, Yahoo, Outlook i prijava u dva koraka
Pružatelji koji koriste provjeru u dva koraka ovdje neće prihvatiti vašu uobičajenu lozinku. U sigurnosnim postavkama svog računa e-pošte kreirajte **lozinku za aplikaciju** i upotrijebite nju.
:::

### HTTP

Šalje putem usluge za prosljeđivanje preko weba umjesto putem vlastitog poslužitelja e-pošte. Unesite adresu usluge i adresu `Reply-to` kako bi odgovori stizali vama. Manager ima besplatnu javnu uslugu na adresi `email.manager.io`. Korisno je kad vaša mreža blokira SMTP ili kad ne želite postavljati sandučić.

### Provjera

Prije nego što kliknete `Update`, upotrijebite `Test email settings`. Ako provjera ne uspije, poruka obično kaže zašto: pogrešna lozinka, pogrešan port ili je pružatelj odbio prijavu.

## Slanje dokumenta

1. Otvorite dokument ili izvještaj gumbom `View`.
2. Kliknite `Email`.
3. Polje `To` popunjava se iz polja `Email` kupca, dobavljača ili zaposlenika. Za slanje na više adresa odvojite ih zarezom ili točkom sa zarezom.
4. Provjerite `Subject` i poruku. Oboje možete promijeniti samo za ovu poruku.
5. Kliknite `Send`.

Dokument je priložen kao PDF. Pretpregled PDF-a prikazan je pokraj poruke, pa vidite točno ono što primatelj dobiva.

Poruka se šalje kao oblikovani tekst. Prijelomi redaka ostaju, a radi i jednostavan Markdown: `**bold**` se šalje podebljano.

### Slanje popratnih datoteka

Datoteke priložene zapisu mogu ići u istoj poruci. Najprije ih priložite na zaslonu pregleda dokumenta: pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/). Zaslon e-pošte tada uz PDF navodi svaku datoteku s potvrdnim okvirom. Označite one koje želite poslati.

::: example
E-poštom šaljete ponudu za ugradnju rasvjete. Nacrt i uvjeti ugovora priloženi su ponudi, pa označite oboje i kupac dobiva tri datoteke: ponudu, nacrt i uvjete.
:::

## Predlošci

Da ne biste svaki put upisivali istu poruku, zadajte predmet i poruku za svaku vrstu dokumenta.

Idite na `Settings` → `Email Settings` → `Email Templates`. Postoji predložak za ponude, narudžbe kupaca i izlazne račune, odobrenja, otpremnice, konto kartice kupaca, ponude za kupnju, narudžbe dobavljačima i ulazne račune, knjižne note dobavljaču, uplatnice, isplatnice i obračunske liste. Svaki je naveden čim se uključi njegova kartica.

Svaki predložak ima `Subject` i `Message body`. Oboje i dalje možete promijeniti na svakoj poruci prije slanja.

Pri kreiranju poruke zamjenjuje se jedna zamjenska oznaka: `{{reference}}`, referentni broj dokumenta. Upišite je točno tako, bez razmaka unutar vitičastih zagrada. Radi i u predmetu i u poruci.

::: example Predložak za izlazni račun
**Predmet:** Račun {{reference}} tvrtke Northwind Traders

**Poruka:**
Poštovani,

u prilogu vam šaljemo račun. Podaci za plaćanje nalaze se na dnu računa.

Zahvaljujemo na suradnji.
:::

Ne postoje zamjenske oznake za ime kupca ni za iznos. Neka tekst bude općenit ili ime dodajte ručno prije slanja.

Sve što nema predložak, primjerice financijski izvještaj, počinje sa svojim naslovom kao predmetom i praznom porukom.

## Dnevnik poslane e-pošte

Svaka poslana poruka se bilježi. Otvorite `Emails` gore desno u poslovanju da vidite što je poslano, kome i kada. Ako e-poštu šalje više korisnika, popis se padajućim popisom filtrira po korisniku. `View` prikazuje poruku onakvu kakva je poslana. Poslane poruke ne mogu se uređivati.

Dnevnik pokazuje da je Manager predao poruku poslužitelju e-pošte. Ne govori vam je li je primatelj otvorio.

## Slanje mnogo poruka odjednom

Za račune ne postoji gumb za skupno slanje svima. Da biste konto kartice poslali svim kupcima, otvorite svaku i pošaljite je. Za skupni ispis `Batch View` prikazuje mnogo dokumenata na jednoj stranici: pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).

## Ako poruke ne stižu

| Simptom | Provjerite |
|---|---|
| Provjera ne uspijeva zbog pogreške pri prijavi | Korisničko ime, lozinku, lozinku za aplikaciju |
| Provjera ne uspijeva zbog pogreške pri povezivanju | Naziv poslužitelja i port. Vaša mreža ili pružatelj interneta možda blokira port: pokušajte s 587 |
| Poslano je, ali kupci ne primaju poruke | Njihovu mapu neželjene pošte. Najbolju isporuku daje slanje s adrese na vlastitoj domeni putem vlastitog pružatelja |
| Nema gumba `Email` | Postavke e-pošte još nisu spremljene |
