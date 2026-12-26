---
title: "Postavite uslužnu djelatnost jedne osobe"
navTitle: "Uslužna djelatnost jedne osobe"
description: "Postavka za freelancere, konsultante, zanatlije i druge samostalne djelatnike koji prodaju svoje vrijeme. Koje kartice uključiti, koja konta kreirati i šta izostaviti."
sourceHash: "dbb04d141310"
---
Ova postavka vam odgovara ako radite sami za sebe i prodajete usluge: računovođa, advokat, konsultant, vodoinstalater, stolar, serviser, dizajner, programer. Nemate zalihe, nemate zaposlenike, obično plaćate odmah pri kupovini i nemate ortake.

Želite davati ponude, izdavati fakture, evidentirati vrijeme i troškove po svakom poslu, obračunavati porez ako morate i vidjeti koliko ste zaradili. Za sve što slijedi treba oko pola sata.

## 1. Kreirajte poslovanje

Kreirajte ga i unesite svoje podatke i logo: pogledajte [Instalacija i kreiranje poslovanja](/start/install/).

## 2. Uključite kartice

Kliknite `Customize` i označite ove.

| Kartica | Zašto |
|---|---|
| `Bank and Cash Accounts` | Svakoj firmi treba barem jedno mjesto gdje se nalazi novac, makar to bio vaš vlastiti džep |
| `Receipts` (priznanice), `Payments` (isplate) | Novac koji ulazi i novac koji izlazi |
| `Customers`, `Sales Invoices` | Da fakturišete klijentima i vidite ko vam još duguje |
| `Capital Accounts` (konta kapitala) | Da evidentirate novac koji ulažete u firmu i koji iz nje uzimate |

Ove dodajte samo ako se odnose na vas.

| Kartica ili postavka | Dodajte je ako |
|---|---|
| `Sales Quotes` | Klijenti prije početka rada očekuju ponudu, procjenu ili prijedlog |
| `Billable Time` | Naplaćujete po satu. Pogledajte [Naplativo vrijeme i naplativi troškovi](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Plaćate materijal ili druge troškove u ime klijenta i prefakturišete ih |
| `Expense Claims` | Često plaćate poslovne troškove ličnim novcem. Pogledajte [Zahtjevi za nadoknadu troškova](/purchases/expense-claims/) |
| `Inter Account Transfers` | Imate više od jednog bankovnog ili gotovinskog računa i prebacujete novac između njih |
| `Fixed Assets` | Posjedujete opremu, alat ili vozilo koje amortizujete. Pogledajte [Stalna sredstva](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Kupujete na odgodu i račune dobavljača plaćate kasnije |

Ako u neku karticu niste sigurni, ostavite je isključenu. Možete je dodati onog dana kad vam zatreba.

## 3. Dodajte svoj bankovni račun

Dodajte svaki račun koji firma koristi: pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/). Poslovna kreditna kartica i blagajna za sitne izdatke dodaju se na isti način.

## 4. Kreirajte svoja konta

Idite na `Settings` → `Chart of Accounts` i kreirajte konta prihoda i rashoda koja su vam potrebna. Neka spisak bude kratak.

| Vrsta | Primjeri |
|---|---|
| Prihodi | „Honorari“, ili „Rad po satu“ i „Rad po fiksnoj cijeni“ ako ih želite vidjeti odvojeno. „Ostali prihodi“ za povremene stavke |
| Rashodi | „Zakup“, „Telefon i internet“, „Putovanja“, „Alat i oprema“, „Osiguranje“, „Stručne usluge“, „Bankarske naknade“ |

::: tip Uskladite s poreznom prijavom
Pogledajte kategorije rashoda na poreznoj prijavi koju podnosite kao samostalni djelatnik i nazovite svoja konta rashoda po njima. Na kraju godine brojke samo prepišete.
:::

Konta koja su potrebna karticama Manager dodaje kad karticu prvi put upotrijebite: `Accounts receivable` s vašom prvom fakturom, `Billable time` s prvim unosom vremena. Možete ih preimenovati, ali ih ne možete izbrisati dok su u upotrebi. Za jedinog vlasnika `Retained earnings` jednostavno znači dobit koju ste ostavili u firmi. Možete je preimenovati u nešto poput „Vlasnički kapital“. Pogledajte [Kontni plan](/accountants/chart-of-accounts/).

## 5. Dodajte sebe kao vlasnika

Otvorite karticu `Capital Accounts` i dodajte jedan konto kapitala na svoje ime. Novac koji uložite je priznanica na taj konto. Novac koji uzmete za sebe je isplata s njega. Ni jedno ni drugo nije prihod ni rashod. Pogledajte [Konta kapitala](/assets/capital-accounts/).

## 6. Porez, ako ga obračunavate

Ako na svoje usluge morate obračunavati porez na promet, PDV ili GST, kreirajte šifre poreza pod `Settings` → `Tax Codes` prije prve fakture: pogledajte [Šifre poreza](/tax/tax-codes/). Najprije provjerite `Extensions` na gornjoj traci, za slučaj da postoji postavka za vašu zemlju. Ako vaše usluge nisu oporezive, preskočite ovo i polja za porez neće vam smetati.

## 7. Uredite izgled faktura

- Postavite automatske brojeve faktura i svoje uobičajene uslove plaćanja pomoću dugmeta `Form Defaults` na kartici `Sales Invoices`.
- Podatke o banci i uputstva za plaćanje stavite u podnožje: pogledajte [Teme i podnožja](/customize/themes-and-footers/).
- Podesite [email](/customize/email/) da biste fakture mogli slati iz Managera.

## Iz dana u dan

| Šta se dešava | Šta evidentirate |
|---|---|
| Klijent traži cijenu | Prodajnu ponudu. Kad je prihvati, pomoću dugmeta `Copy to` napravite fakturu |
| Radite po satu | Naplativo vrijeme, kako radite. Fakturišite ga kad klijentu izdajete fakturu |
| Završite posao | Prodajnu fakturu |
| Klijent plati | Priznanicu povezanu s fakturom. Pogledajte [Naplata](/sales/getting-paid/) |
| Kupite nešto za firmu s poslovnog računa | Isplatu, na konto rashoda |
| Kupite nešto za firmu vlastitim novcem | Zahtjev za nadoknadu troškova u kojem ste u polju `Paid by` vi |
| Kupite materijal za posao jednog klijenta | Isplatu na konto `Billable expenses`, uz odabranog klijenta |
| Uzmete novac za sebe | Isplatu na svoj konto kapitala |

## Neka ostane jednostavno

- Ako svaki klijent plaća odmah i niko ne traži fakturu, možete izostaviti kartice `Customers` i `Sales Invoices` i svaku prodaju evidentirati kao priznanicu.
- Ako počinjete usred godine ili prelazite s drugog programa, unesite svoje početno stanje: pogledajte [Postavite stvarno poslovanje](/start/setup-checklist/).
- Niste sigurni kako će se nešto ponašati? Najprije to isprobajte u [testnom poslovanju](/start/practice-business/).
