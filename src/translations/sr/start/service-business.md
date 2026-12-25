---
title: "Postavite uslužnu delatnost koju vodi jedna osoba"
navTitle: "Uslužna delatnost jedne osobe"
description: "Postavka za frilensere, konsultante, zanatlije i druge samozaposlene koji prodaju svoje vreme. Koje tabove uključiti, koja konta napraviti i šta izostaviti."
sourceHash: "dbb04d141310"
---
Ova postavka vam odgovara ako radite sami za sebe i prodajete usluge: računovođa, advokat, konsultant, vodoinstalater, stolar, serviser, dizajner, programer. Nemate zalihe, nemate zaposlene, uglavnom plaćate odmah pri kupovini i nemate ortake.

Želite da dajete ponude, fakturišete, evidentirate vreme i troškove za svaki posao, obračunavate porez ako morate i vidite koliko ste zaradili. Za sve što sledi treba oko pola sata.

## 1. Napravite preduzeće

Napravite ga i unesite svoje podatke i logo: pogledajte [Instalacija i novo preduzeće](/start/install/).

## 2. Uključite tabove

Kliknite na `Customize` i označite sledeće.

| Tab | Zašto |
|---|---|
| `Bank and Cash Accounts` | Svakom preduzeću treba bar jedno mesto na kom se nalazi novac, makar to bio vaš džep |
| `Receipts`, `Payments` | Novac koji stiže i novac koji odlazi |
| `Customers`, `Sales Invoices` | Da fakturišete klijentima i vidite ko vam još duguje |
| `Capital Accounts` | Da evidentirate novac koji ulažete u preduzeće i koji iz njega uzimate |

Ove dodajte samo ako se odnose na vas.

| Tab ili podešavanje | Dodajte ako |
|---|---|
| `Sales Quotes` | Klijenti očekuju ponudu, procenu ili predlog pre nego što počnete |
| `Billable Time` | Naplaćujete po satu. Pogledajte [Naplativo vreme i naplativi troškovi](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Plaćate materijal ili druge troškove u ime klijenta i prefakturišete ih |
| `Expense Claims` | Često plaćate poslovne troškove ličnim novcem. Pogledajte [Potraživanja troškova](/purchases/expense-claims/) |
| `Inter Account Transfers` | Imate više od jednog bankarskog ili gotovinskog računa i prebacujete novac između njih |
| `Fixed Assets` | Imate opremu, alat ili vozilo koje amortizujete. Pogledajte [Stalna imovina i amortizacija](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Kupujete na odloženo plaćanje i fakture dobavljača plaćate kasnije |

Ako u neki tab niste sigurni, ostavite ga isključenog. Možete ga dodati onog dana kada vam zatreba.

## 3. Dodajte svoj bankarski račun

Dodajte svaki račun koji preduzeće koristi: pogledajte [Bankarski i gotovinski računi](/banking/bank-accounts/). Poslovna kreditna kartica i kasica za sitne gotovinske izdatke dodaju se na isti način.

## 4. Napravite svoje račune

Idite na `Settings` → `Chart of Accounts` i napravite konta prihoda i troškova koja su vam potrebna. Neka lista bude kratka.

| Vrsta | Primeri |
|---|---|
| Prihodi | „Honorari“, ili „Rad po satu“ i „Rad po fiksnoj ceni“ ako želite da ih vidite odvojeno. „Ostali prihodi“ za povremene stavke |
| Troškovi | „Zakup“, „Telefon i internet“, „Putovanja“, „Alat i oprema“, „Osiguranje“, „Stručne usluge“, „Bankarski troškovi“ |

::: tip Uskladite s poreskom prijavom
Pogledajte kategorije troškova u poreskoj prijavi koju podnosite kao samozaposleno lice i po njima nazovite svoja konta troškova. Na kraju godine iznosi se samo prepišu.
:::

Konta koja su potrebna tabovima Manager dodaje kada tab prvi put upotrebite: `Accounts receivable` s prvom fakturom, `Billable time` s prvim unosom vremena. Možete ih preimenovati, ali ih ne možete izbrisati dok su u upotrebi. Za jedinog vlasnika `Retained earnings` jednostavno znači dobit koju ste ostavili u preduzeću. Možete ga preimenovati, na primer u „Kapital vlasnika“. Pogledajte [Kontni okvir](/accountants/chart-of-accounts/).

## 5. Dodajte sebe kao vlasnika

Otvorite `Capital Accounts` i dodajte jedan račun kapitala na svoje ime. Novac koji uložite je uplata na taj račun. Novac koji uzmete za sebe je isplata knjižena na taj isti račun. Ni jedno ni drugo nije prihod ni trošak. Pogledajte [Računi kapitala](/assets/capital-accounts/).

## 6. Porez, ako ga obračunavate

Ako na svoje usluge morate da obračunavate porez na promet, PDV ili GST, napravite poreske šifre u `Settings` → `Tax Codes` pre prve fakture: pogledajte [Poreske šifre](/tax/tax-codes/). Najpre proverite `Extensions` na gornjoj traci, za slučaj da postoji gotova postavka za vašu zemlju. Ako vaše usluge nisu oporezive, preskočite ovaj korak i poreska polja vam neće smetati.

## 7. Neka fakture izgledaju kako treba

- Podesite automatske brojeve faktura i svoje uobičajene uslove plaćanja pomoću `Form Defaults` na tabu `Sales Invoices`.
- Podatke o bankarskom računu i uputstva za plaćanje stavite u podnožje: pogledajte [Teme i podnožja](/customize/themes-and-footers/).
- Podesite [e-poštu](/customize/email/) da biste fakture slali iz Managera.

## Iz dana u dan

| Šta se dešava | Šta evidentirate |
|---|---|
| Klijent traži cenu | Ponudu kupcu. Kada je prihvati, pomoću `Copy to` napravite fakturu |
| Radite po satu | Naplativo vreme, kako radite. Fakturišite ga kada klijentu ispostavljate fakturu |
| Završite posao | Izlaznu fakturu |
| Klijent plati | Uplatu po fakturi. Pogledajte [Naplata](/sales/getting-paid/) |
| Kupite nešto za preduzeće s poslovnog računa | Isplatu, na konto troškova |
| Kupite nešto za preduzeće svojim novcem | Potraživanje troškova u kom ste vi u polju `Paid by` |
| Kupite materijal za posao jednog klijenta | Isplatu na konto `Billable expenses`, s izabranim klijentom |
| Uzmete novac za sebe | Isplatu na svoj račun kapitala |

## Da ostane jednostavno

- Ako svaki klijent plaća odmah i nikome ne treba faktura, možete izostaviti `Customers` i `Sales Invoices` i svaku prodaju evidentirati kao uplatu.
- Ako počinjete usred godine ili prelazite s drugog programa, unesite početno stanje: pogledajte [Postavite pravo preduzeće](/start/setup-checklist/).
- Niste sigurni kako će se nešto ponašati? Najpre to isprobajte u [probnom preduzeću](/start/practice-business/).
