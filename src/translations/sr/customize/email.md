---
title: "E-pošta"
description: "Šaljite fakture, izvode i platne liste direktno iz Managera. Podešavanje servera za poštu i pisanje šablona."
sourceHash: "ade6c2793dca"
---
Kada podesite e-poštu, na dokumentima i izveštajima pojavljuje se dugme `Email`. Klikom na njega otvara se poruka kojoj je dokument priložen kao PDF, spremna za slanje.

## Podešavanje

Idite na `Settings` → `Email Settings` → `SMTP server`.

Izaberite `Protocol`:

### SMTP

Koristite server za odlaznu poštu svog pružaoca usluge e-pošte. Poruke stižu sa vaše adrese.

| Polje | Šta se unosi |
|---|---|
| Server | Server za odlaznu poštu vašeg pružaoca usluge, na primer `smtp.gmail.com` |
| `Port` | 465, 587 ili 25, kako navodi vaš pružalac usluge |
| `Username` | Obično vaša puna adresa e-pošte |
| `Password` | Lozinka vaše e-pošte ili lozinka za aplikaciju (polje se na ekranu zove „Šifra“) |
| `Email address` | Samo ako vaše korisničko ime nije adresa e-pošte |

Na stranicama pomoći vašeg pružaoca usluge ovi podaci se nalaze pod „SMTP podešavanja“.

Opcije:

- `Send a copy of every email to this address`: tako imate evidenciju u sopstvenom sandučetu.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: samo za sopstveni server za poštu sa samopotpisanim sertifikatom. Za Gmail, Outlook i druge pružaoce usluge ostavite ovu opciju neoznačenu.

Pružalac usluge može da ograniči broj poruka koje dnevno možete poslati. Ako šaljete mnogo poruka ili želite da fakture držite odvojeno od lične pošte, koristite za Manager posebno sanduče ili servis za prosleđivanje pošte.

::: warning Gmail, Yahoo, Outlook i prijava u dva koraka
Pružaoci usluge koji koriste verifikaciju u dva koraka ovde neće prihvatiti vašu uobičajenu lozinku. U bezbednosnim podešavanjima svog naloga e-pošte napravite **lozinku za aplikaciju** i upotrebite nju.
:::

### HTTP

Poruke se šalju preko servisa za prosleđivanje na vebu, a ne preko vašeg servera za poštu. Unesite adresu servisa i adresu `Reply-to`, da bi odgovori stizali vama. Manager ima besplatan javni servis na adresi `email.manager.io`. Ovo je korisno kada vaša mreža blokira SMTP ili kada ne želite da podešavate sanduče.

### Testiranje

Pre nego što kliknete na `Update`, upotrebite `Test email settings`. Ako test ne uspe, poruka obično kaže zašto: pogrešna lozinka, pogrešan port ili je pružalac usluge odbio prijavu.

## Slanje dokumenta

1. Otvorite dokument ili izveštaj pomoću `View`.
2. Kliknite na `Email`.
3. Polje `To` popunjava se iz polja `Email` kupca, dobavljača ili zaposlenog. Da biste poslali poruku većem broju ljudi, razdvojite adrese zarezima ili tačkom i zarezom.
4. Proverite `Subject` i poruku. Oboje možete izmeniti samo za ovu poruku.
5. Kliknite na `Send`.

Dokument se prilaže kao PDF. Pored poruke prikazuje se pregled PDF-a, tako da tačno vidite šta primalac dobija.

Poruka se šalje kao formatiran tekst. Prelomi redova se čuvaju, a jednostavan Markdown radi: `**bold**` se šalje kao podebljan tekst.

### Slanje pratećih datoteka uz dokument

Datoteke priložene zapisu mogu se poslati u istoj poruci. Najpre ih priložite na ekranu za pregled dokumenta: pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/). Ekran za slanje poruke tada pored PDF-a navodi svaku datoteku sa poljem za potvrdu. Označite one koje želite da pošaljete.

::: example
Šaljete e-poštom ponudu kupcu za ugradnju rasvete. Crtež i uslovi ugovora priloženi su ponudi, pa označite oba, i kupac dobija tri datoteke: ponudu, crtež i uslove.
:::

## Šabloni

Da ne biste svaki put kucali istu poruku, zadajte podrazumevani naslov i poruku za svaku vrstu dokumenta.

Idite na `Settings` → `Email Settings` → `Email Templates`. Postoji šablon za ponude kupcima, porudžbine kupaca i izlazne fakture, knjižna odobrenja, otpremnice, kartice kupaca, ponude dobavljača, narudžbenice i ulazne fakture, knjižna zaduženja, uplate, isplate i platne liste. Svaki se pojavljuje na listi čim se uključi njegov tab.

Svaki šablon ima `Subject` i `Message body`. Oboje i dalje možete izmeniti u svakoj poruci pre nego što je pošaljete.

Pri kreiranju poruke zamenjuje se jedan čuvar mesta: `{{reference}}`, referentni broj dokumenta. Otkucajte ga tačno tako, bez razmaka unutar zagrada. Radi i u naslovu i u poruci.

::: example Šablon za izlaznu fakturu
**Naslov:** Faktura {{reference}} od Northwind Traders

**Poruka:**
Poštovani,

u prilogu vam šaljemo fakturu. Podaci za plaćanje nalaze se na dnu fakture.

Hvala vam na saradnji.
:::

Za ime kupca i za iznos ne postoje čuvari mesta. Neka tekst bude uopšten ili dodajte ime ručno pre slanja.

Sve što nema šablon, na primer finansijski izveštaj, počinje sa svojim nazivom kao naslovom i praznom porukom.

## Evidencija poslate e-pošte

Svaka poslata poruka se beleži. Otvorite `Emails` u gornjem desnom uglu preduzeća da biste videli šta je poslato, kome i kada. Ako e-poštu šalje više korisnika, padajuća lista filtrira spisak po korisniku. `View` prikazuje poruku onako kako je poslata. Poslate poruke se ne mogu menjati.

Evidencija pokazuje da je Manager predao poruku serveru za poštu. Ne govori vam da li ju je primalac otvorio.

## Slanje mnogo poruka odjednom

Za fakture ne postoji dugme za grupno slanje svima. Da biste izvode poslali svim kupcima, otvorite svaki izvod i pošaljite ga. Za grupno štampanje, `Batch View` prikazuje mnogo dokumenata na jednoj stranici: pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).

## Ako poruke ne stižu

| Simptom | Proverite |
|---|---|
| Test ne uspeva zbog greške pri prijavi | Korisničko ime, lozinku, lozinku za aplikaciju |
| Test ne uspeva zbog greške u povezivanju | Naziv servera i port. Vaša mreža ili internet provajder možda blokira port: probajte 587 |
| Poslato je, ali kupci ne dobijaju poruke | Njihovu fasciklu sa neželjenom poštom. Najbolju isporuku daje slanje sa adrese na sopstvenom domenu preko sopstvenog pružaoca usluge |
| Nema dugmeta `Email` | Podešavanja e-pošte još nisu sačuvana |
