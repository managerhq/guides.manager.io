---
title: "Postavite uslužnu tvrtku jedne osobe"
navTitle: "Uslužna tvrtka jedne osobe"
description: "Postavke za slobodnjake, konzultante, obrtnike i druge samozaposlene osobe koje prodaju svoje vrijeme. Koje kartice uključiti, koja konta otvoriti i što izostaviti."
sourceHash: "dbb04d141310"
---
Ove postavke odgovaraju vam ako radite sami za sebe i prodajete usluge: računovođa, odvjetnik, konzultant, vodoinstalater, stolar, serviser, dizajner, programer. Nemate zaliha, nemate zaposlenika, obično plaćate odmah pri kupnji i nemate partnera.

Želite izdavati ponude i račune, bilježiti vrijeme i troškove za svaki posao, obračunavati porez ako morate i vidjeti koliko ste zaradili. Za sve što slijedi treba vam oko pola sata.

## 1. Otvorite tvrtku

Otvorite je i unesite svoje podatke i logotip: pogledajte [Instalacija i otvaranje tvrtke](/start/install/).

## 2. Uključite kartice

Kliknite `Customize` i označite ove kartice.

| Kartica | Zašto |
|---|---|
| `Bank and Cash Accounts` | Svaka tvrtka treba barem jedno mjesto na kojem se nalazi novac, pa bio to i vaš džep |
| `Receipts`, `Payments` | Primljeni i isplaćeni novac |
| `Customers`, `Sales Invoices` | Da biste klijentima izdavali račune i vidjeli tko vam još duguje |
| `Capital Accounts` | Da biste bilježili novac koji ulažete u tvrtku i koji iz nje podižete |

Ove dodajte samo ako se odnose na vas.

| Kartica ili postavka | Dodajte je ako |
|---|---|
| `Sales Quotes` | Klijenti prije početka posla očekuju ponudu, procjenu ili prijedlog |
| `Billable Time` | Naplaćujete po satu. Pogledajte [Naplativo vrijeme i naplativi troškovi](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Materijal ili druge troškove plaćate u ime klijenta i prefakturirate mu ih |
| `Expense Claims` | Poslovne troškove često plaćate osobnim novcem. Pogledajte [Potraživanja za troškove](/purchases/expense-claims/) |
| `Inter Account Transfers` | Imate više od jednog bankovnog ili gotovinskog računa i prebacujete novac između njih |
| `Fixed Assets` | Posjedujete opremu, alat ili vozilo koje amortizirate. Pogledajte [Osnovna sredstva](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Kupujete uz odgodu plaćanja i račune dobavljača plaćate poslije |

Ako niste sigurni treba li vam neka kartica, ostavite je isključenom. Možete je dodati onog dana kad vam zatreba.

## 3. Dodajte svoj bankovni račun

Dodajte svaki račun koji tvrtka koristi: pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/). Poslovna kreditna kartica i kutija sa sitnim novcem dodaju se na isti način.

## 4. Otvorite svoja konta

Otvorite `Settings` → `Chart of Accounts` i otvorite konta prihoda i rashoda koja vam trebaju. Neka popis bude kratak.

| Vrsta | Primjeri |
|---|---|
| Prihodi | „Honorari” ili „Rad po satu” i „Rad po fiksnoj cijeni” ako ih želite vidjeti odvojeno. „Ostali prihodi” za povremene stavke |
| Rashodi | „Najam”, „Telefon i internet”, „Putni troškovi”, „Alat i oprema”, „Osiguranje”, „Stručne usluge”, „Bankovne naknade” |

::: tip Uskladite se s poreznom prijavom
Pogledajte kategorije rashoda u poreznoj prijavi koju podnosite kao samozaposlena osoba i nazovite svoja konta rashoda po njima. Na kraju godine brojke samo prepišete.
:::

Konta koja trebaju karticama Manager dodaje kad karticu prvi put upotrijebite: `Accounts receivable` s vašim prvim računom, `Billable time` s prvim unosom vremena. Možete ih preimenovati, ali ih ne možete izbrisati dok se koriste. Za jedinog vlasnika `Retained earnings` jednostavno znači dobit koju ste ostavili u tvrtki. Možete je preimenovati, na primjer u „Vlasnički kapital”. Pogledajte [Kontni plan](/accountants/chart-of-accounts/).

## 5. Dodajte sebe kao vlasnika

Otvorite `Capital Accounts` i dodajte jedan kapitalni račun na svoje ime. Novac koji uložite uplatnica je knjižena na taj račun. Novac koji podignete za sebe isplatnica je knjižena na njega. Ni jedno ni drugo nije ni prihod ni rashod. Pogledajte [Kapitalni računi](/assets/capital-accounts/).

## 6. Porez, ako ga obračunavate

Ako na svoje usluge morate obračunavati porez na promet, PDV ili GST, prije prvog računa izradite porezne stope pod `Settings` → `Tax Codes`: pogledajte [Porezne stope](/tax/tax-codes/). Najprije provjerite `Extensions` na gornjoj traci, za slučaj da postoje gotove postavke za vašu zemlju. Ako vaše usluge nisu oporezive, preskočite ovaj korak i polja za porez neće vam smetati.

## 7. Uredite izgled računa

- Postavite automatsko numeriranje računa i svoje uobičajene uvjete plaćanja pomoću `Form Defaults` na kartici `Sales Invoices`.
- Podatke o bankovnom računu i upute za plaćanje stavite u podnožje: pogledajte [Teme i podnožja](/customize/themes-and-footers/).
- Postavite [e-poštu](/customize/email/) da biste račune mogli slati iz Managera.

## Iz dana u dan

| Što se dogodi | Što bilježite |
|---|---|
| Klijent traži cijenu | Ponudu. Kad je prihvati, pomoću `Copy to` izradite račun |
| Radite po satu | Naplativo vrijeme, usput. Fakturirajte ga kad klijentu izdajete račun |
| Završite posao | Izlazni račun |
| Klijent plati | Uplatnicu povezanu s računom. Pogledajte [Naplata](/sales/getting-paid/) |
| Kupite nešto za tvrtku s poslovnog računa | Isplatnicu, na konto rashoda |
| Kupite nešto za tvrtku vlastitim novcem | Potraživanje za troškove u kojem ste u polju `Paid by` vi |
| Kupite materijal za posao jednog klijenta | Isplatnicu na `Billable expenses`, uz odabranog klijenta |
| Uzmete novac za sebe | Isplatnicu na svoj kapitalni račun |

## Neka ostane jednostavno

- Ako svaki klijent plaća odmah i nitko ne treba račun, možete izostaviti `Customers` i `Sales Invoices` te svaku prodaju bilježiti kao uplatnicu.
- Ako počinjete usred godine ili prelazite s drugog programa, unesite početno stanje: pogledajte [Postavite pravu tvrtku](/start/setup-checklist/).
- Niste sigurni kako će se nešto ponašati? Najprije to isprobajte u [probnoj tvrtki](/start/practice-business/).
