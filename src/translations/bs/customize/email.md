---
title: "Email"
description: "Šaljite fakture, izvode kupaca i platne liste direktno iz Managera. Podešavanje email servera i pisanje predložaka."
sourceHash: "ade6c2793dca"
---
Kada je email podešen, na dokumentima i izvještajima pojavljuje se dugme `Email`. Klikom na njega otvara se poruka s dokumentom u prilogu kao PDF, spremna za slanje.

## Podešavanje

Idite na `Settings` → `Email Settings` → `SMTP server`.

Odaberite `Protocol`:

### SMTP

Koristite server odlazne pošte svog pružaoca email usluge. Poruke stižu s vaše vlastite adrese.

| Polje | Šta unijeti |
|---|---|
| Server | Server odlazne pošte vašeg pružaoca usluge, na primjer `smtp.gmail.com` |
| `Port` | 465, 587 ili 25, kako odredi vaš pružalac usluge |
| `Username` | Obično vaša puna email adresa |
| `Password` | Vaša lozinka za email ili lozinka za aplikaciju |
| `Email address` | Samo ako vaše korisničko ime nije email adresa |

Na stranicama pomoći vašeg pružaoca usluge ovi se podaci nalaze pod „SMTP postavke“.

Opcije:

- `Send a copy of every email to this address`: tako imate evidenciju u vlastitom sandučiću.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: samo za vlastiti email server sa samopotpisanim certifikatom. Za Gmail, Outlook i druge pružaoce usluga ostavite neoznačeno.

Vaš pružalac usluge može ograničiti broj poruka koje možete poslati dnevno. Ako šaljete mnogo poruka ili želite fakture držati odvojeno od lične pošte, za Manager koristite poseban sandučić ili servis za prosljeđivanje pošte.

::: warning Gmail, Yahoo, Outlook i prijava u dva koraka
Pružaoci usluga koji koriste potvrdu u dva koraka ovdje neće prihvatiti vašu uobičajenu lozinku. U sigurnosnim postavkama svog email naloga kreirajte **lozinku za aplikaciju** i upotrijebite nju.
:::

### HTTP

Šalje preko servisa za prosljeđivanje putem weba umjesto preko vašeg email servera. Unesite adresu servisa i adresu `Reply-to`, kako bi odgovori stizali vama. Manager ima besplatan javni servis na adresi `email.manager.io`. Korisno je kada vaša mreža blokira SMTP ili kada ne želite podešavati sandučić.

### Testiranje

Prije nego što kliknete na `Update`, upotrijebite `Test email settings`. Ako test ne uspije, poruka obično kaže zašto: pogrešna lozinka, pogrešan port ili pružalac usluge odbija prijavu.

## Slanje dokumenta

1. Otvorite dokument ili izvještaj pomoću `View`.
2. Kliknite na `Email`.
3. Polje `To` popunjava se iz polja `Email` kupca, dobavljača ili zaposlenika. Da biste poslali na više adresa, odvojite ih zarezima ili tačka-zarezima.
4. Provjerite `Subject` i poruku. Oboje možete promijeniti samo za ovu jednu poruku.
5. Kliknite na `Send`.

Dokument se prilaže kao PDF. Pregled PDF-a prikazan je pored poruke, pa vidite tačno ono što primalac dobija.

Poruka se šalje kao formatirani tekst. Prijelomi redova se zadržavaju, a radi i jednostavan Markdown: `**bold**` se šalje podebljano.

### Slanje pratećih datoteka uz dokument

Datoteke priložene uz zapis mogu se poslati u istoj poruci. Prvo ih priložite na ekranu za pregled dokumenta: pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/). Ekran za slanje poruke tada pored PDF-a navodi svaku datoteku s poljem za potvrdu. Označite one koje želite poslati.

::: example
Šaljete emailom prodajnu ponudu za ugradnju rasvjete. Nacrt i uslovi ugovora priloženi su uz ponudu, pa označite oboje, a kupac dobija tri datoteke: ponudu, nacrt i uslove.
:::

## Predlošci

Da ne biste svaki put kucali istu poruku, zadajte podrazumijevani naslov i tekst poruke za svaku vrstu dokumenta.

Idite na `Settings` → `Email Settings` → `Email Templates`. Postoji predložak za prodajne ponude, narudžbe i fakture, knjižna odobrenja, dostavnice, izvode kupaca, ponude za kupovinu, narudžbenice i račune nabavke, knjižna terećenja, priznanice, isplate i platne liste. Svaki se pojavljuje na listi kada je njegova kartica uključena.

Svaki predložak ima `Subject` i `Message body`. Oboje i dalje možete promijeniti u svakoj poruci prije slanja.

Jedna zamjenska oznaka zamjenjuje se pri kreiranju poruke: `{{reference}}`, referentni broj dokumenta. Ukucajte je tačno tako, bez razmaka unutar vitičastih zagrada. Radi i u naslovu i u tekstu poruke.

::: example Predložak za prodajnu fakturu
**Naslov poruke:** Faktura {{reference}} od Northwind Traders

**Poruka:**
Poštovani,

u prilogu vam šaljemo fakturu. Podaci za plaćanje nalaze se na dnu fakture.

Hvala vam na saradnji.
:::

Ne postoje zamjenske oznake za ime kupca ni za iznos. Neka tekst bude uopšten, ili prije slanja ručno dodajte ime.

Sve što nema predložak, na primjer finansijski izvještaj, počinje sa svojim nazivom kao naslovom i praznom porukom.

## Evidencija poslanih emailova

Svaka poslana poruka se evidentira. Otvorite `Emails` gore desno u poslovanju da vidite šta je poslano, kome i kada. Ako poruke šalje više korisnika, padajuća lista filtrira popis po korisniku. `View` prikazuje poruku onako kako je poslana. Poslane poruke ne mogu se uređivati.

Evidencija pokazuje da je Manager predao poruku email serveru. Ne govori vam da li ju je primalac otvorio.

## Slanje više poruka odjednom

Ne postoji dugme za skupno slanje svih faktura emailom. Da biste poslali izvode svim kupcima, otvorite svaki izvod i pošaljite ga. Za skupno štampanje `Batch View` prikazuje više dokumenata na jednoj stranici: pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).

## Ako poruke ne stižu

| Simptom | Provjerite |
|---|---|
| Test ne uspijeva zbog greške pri prijavi | Korisničko ime, lozinku, lozinku za aplikaciju |
| Test ne uspijeva zbog greške u povezivanju | Naziv servera i port. Vaša mreža ili internet provajder možda blokira port: probajte 587 |
| Poslano, ali kupci ne primaju poruke | Njihovu mapu neželjene pošte. Najbolju isporuku daje slanje s adrese na vlastitoj domeni preko vlastitog pružaoca usluge |
| Nema dugmeta `Email` | Postavke emaila još nisu sačuvane |
