---
title: "Česta pitanja i problemi"
navTitle: "Česta pitanja"
description: "Kratki odgovori na pitanja koja se najčešće postavljaju, svaki s poveznicom na cijeli vodič."
sourceHash: "2faf14128f93"
---
## Prvi koraci

**Je li izdanje za stolna računala doista besplatno?** Da. Ima sve mogućnosti, bez vremenskog ograničenja i bez registracije. Pogledajte [Što je Manager?](/start/what-is-manager/).

**Gdje su moji podaci?** U jednoj datoteci po poslovanju, u mapi `Manager.io` unutar vaše mape Dokumenti. Pogledajte [Premještanje poslovanja](/admin/moving-data/).

**Gdje je gumb Spremi?** Za poslovanje kao cjelinu ga nema. Svaki se obrazac sprema kada kliknete `Create` ili `Update`.

**Vidim samo četiri kartice.** Kliknite `Customize` ispod kartica i označite one koje trebate. Pogledajte [Odaberite svoje kartice](/start/tabs/).

**Ne mogu pronaći polje koje se spominje u vodiču.** Polja se pojavljuju kada ih je moguće koristiti. Za polje `Tax Code` mora postojati porezna stopa; za `Currency` strana valuta; za `Division` odjel; za `Control account` prilagođeni sintetički konto. Druga se polja kriju iza potvrdnog okvira na obrascu.

**Mogu li dvije osobe istodobno koristiti izdanje za stolna računala?** Ne. Koristite poslužiteljsko izdanje ili izdanje u oblaku. Pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).

## Kartica Sažetak

**Postoji konto pod nazivom Prijelazni konto.** Nešto je nepotpuno. Kliknite saldo i ispravite svaku transakciju. Pogledajte [Prijelazni konto](/accountants/suspense/).

**Dobit izgleda previsoka.** Provjerite redom: obuhvaća li razdoblje na kartici Sažetak više od jedne godine ([Kartica Sažetak](/reports/summary/)); jesu li zajmovi ili vlasnikov novac evidentirani kao prihod ([Ni prihod ni rashod](/concepts/not-income-not-expense/)); jesu li uplate kupaca evidentirane kao prodaja uz već izdani račun ([Naplata](/sales/getting-paid/)); postoje li artikli bez jediničnog troška ([Obračun troška zaliha](/inventory/costing/)).

**Dobit izgleda preniska.** Oprema ili zalihe evidentirani su kao rashod; plaćanja dobavljačima evidentirana su kao rashod uz već uneseni ulazni račun; isplate plaća evidentirane su kao rashod uz već unesenu obračunsku listu.

**Saldo banke je točan, ali dobit nije jednaka onome što imam na računu.** To su dvije različite stvari. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/).

**Kako započeti novu poslovnu godinu?** Promijenite početni datum razdoblja, polje `From`, na kartici `Summary`. Ništa drugo nije potrebno. Pogledajte [Kraj godine](/accountants/year-end/).

**Zadržana dobit mijenja se svaki dan.** Ona uključuje dobit do današnjeg dana. Manager tako radi. Pogledajte [Kraj godine](/accountants/year-end/).

**Na kontu Prebacivanje novčanih sredstava postoji saldo.** Nedostaje jedna strana prijenosa. Pogledajte [Prijenosi između računa](/banking/transfers/).

## Banka

**Saldo u Manageru ne slaže se s mojom bankom.** S izvodom usporedite `Cleared balance`, a ne `Actual balance`, zatim provedite bankovnu uskladu. Pogledajte [Bankovna usklada](/banking/reconciliation/).

**Isti je izvod uvezen dvaput.** Stavke s istim datumom i iznosom kao već postojeće transakcije provedene u banci preskaču se, pa se obično ništa ne udvostruči. Pogledajte [Uvoz bankovnih izvoda](/banking/import-bank-statements/).

**Kako evidentirati kreditnu karticu?** Kao bankovni račun na sintetičkom kontu obveza. Pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/).

**Kako evidentirati zajam?** Primljeni novac ide na konto obveza, a ne u prihode. Pogledajte [Analitička konta](/assets/special-accounts/).

## Prodaja i nabava

**Račun se i dalje prikazuje kao neplaćen iako je uplata evidentirana.** Uplatnica je vjerojatno proknjižena na konto prihoda. Treba ići na `Accounts receivable` → kupac. Pogledajte [Naplata](/sales/getting-paid/).

**Kupac je platio unaprijed.** Uplatnicu proknjižite na `Accounts receivable` → kupac. Primijenit će se na njegov sljedeći račun. Pogledajte [Naplata](/sales/getting-paid/).

**Kako vratiti novac kupcu?** Za fakturiranu prodaju: odobrenje, zatim isplatnica na `Accounts receivable`. Za gotovinsku prodaju evidentiranu uplatnicom: negativna uplatnica. Pogledajte [Odobrenja i povrati novca](/sales/credit-notes/).

**Kako dobiti automatske brojeve računa?** Označite `Automatic reference` i postavite to u `Form Defaults` kako bi uvijek bilo uključeno. Pogledajte [Izlazni računi](/sales/sales-invoices/).

**Automatski broj računa skočio je na golem broj.** Neki raniji račun ima referencu sa slovima ili interpunkcijom, primjerice „INV2018-45”. Manager čita samo znamenke, pa je to za njega 201845. Promijenite tu referencu u običan broj. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).

**Kako na račune staviti podatke o svojem bankovnom računu?** Pomoću podnožja. Pogledajte [Teme i podnožja](/customize/themes-and-footers/).

**Mogu li uz račun poslan e-poštom poslati i druge datoteke?** Da. Najprije ih priložite računu, a zatim ih označite na zaslonu za slanje e-pošte. Pogledajte [E-pošta](/customize/email/).

**Mogu li vidjeti je li kupac otvorio moju poruku?** Ne. `Emails` prikazuje što je poslano, kome i kada.

**Mogu li u predložak e-pošte staviti ime kupca?** Ne. Jedino zamjensko polje je `{{reference}}`, broj dokumenta. Pogledajte [E-pošta](/customize/email/).

**Kako otpisati nenaplativo potraživanje?** Pogledajte [Temeljnice](/accountants/journal-entries/).

**Kako evidentirati popust?** Na računu uključite stupac za popust. Nakon što je račun izdan, izdajte odobrenje.

## Zalihe

**Količina na raspolaganju nikad se ne mijenja.** Označite `Also acts as delivery note` na izlaznim računima i `Also acts as goods receipt` na ulaznim računima ili koristite otpremnice i primke. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

**Trošak prodaje je nula.** Pokrenite `Inventory Cost Correction`. Pogledajte [Obračun troška zaliha](/inventory/costing/).

**Na kontu Negativno čišćenje zaliha postoji saldo.** Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).

**Koja je razlika između polja Količina na raspolaganju i Količina na zalihama?** Količina na raspolaganju je ono što se fizički nalazi kod vas. Količina na zalihama je ono što je u vašem vlasništvu. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Porez

**Porez se dodaje iako ga moje cijene već sadrže.** Označite `Amounts are tax inclusive` na računu. Pogledajte [Porez na transakcijama](/tax/tax-on-transactions/).

**Kako evidentirati plaćanje porezne obveze?** Isplatnicom na `Tax payable`, bez porezne stope. Pogledajte [Porezni izvještaji](/tax/tax-reports/).

**Stopa poreza se promijenila.** Kreirajte novu poreznu stopu. Staru nemojte mijenjati. Pogledajte [Porezne stope](/tax/tax-codes/).

**Dio troška je privatan.** Podijelite ga u dva retka: poslovni dio s poreznom stopom, privatni dio bez nje, proknjižen na vlasnika. Pogledajte [Porez na transakcijama](/tax/tax-on-transactions/).

**Kupujem iz inozemstva i obveza obračuna poreza prelazi na mene.** Koristite poreznu stopu kojoj je označeno `Reverse charged`. Pogledajte [Porezne stope](/tax/tax-codes/).

**Kupac je platio manje jer je odbio porez.** Porez po odbitku evidentirajte na izlaznom računu, a ne na uplatnici. Pogledajte [Porez po odbitku](/tax/withholding-tax/).

## Plaće

**Račun zaposlenika stalno raste.** Isplate plaća vjerojatno se knjiže na konto rashoda. Trebaju ići na `Employee clearing account` → zaposlenik. Pogledajte [Obračunske liste](/payroll/payslips/).

**Obračunava li Manager poreze i doprinose na plaću?** Ne. Iznose unosite sami. Pogledajte [Obračunske liste](/payroll/payslips/).

## Valute

**Saldo u stranoj valuti prikazuje golemu pozitivnu ili negativnu tečajnu razliku.** Tečaj nedostaje ili je unesen obrnuto. Pogledajte [Tečajni dobici i gubici](/currencies/gains-and-losses/).

**Kako izdati račun u drugoj valuti?** Postavite kupcu polje `Currency`. Pogledajte [Postavljanje valuta](/currencies/setup/).

## Podaci

**Kako napraviti sigurnosnu kopiju?** `Backup`, gore desno u poslovanju. Pogledajte [Sigurnosna kopija i vraćanje podataka](/admin/backup/).

**Nešto je izbrisano greškom.** Pogledajte u `History`. Pogledajte [Povijest i ažuriranja](/admin/history-and-updates/).

**Kako poslati poslovne knjige svojem računovođi?** Kao datoteku sigurnosne kopije ili ga dodajte kao korisnika. Pogledajte [Premještanje poslovanja](/admin/moving-data/).

**Mogu li uvesti podatke iz proračunske tablice?** Da, pomoću `Batch Create`. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).

**Mogu li izvesti podatke u proračunsku tablicu?** Da: `Copy to clipboard` na bilo kojem popisu ili izvještaju.

**Mogu li u polje za iznos upisati računsku operaciju?** Da. Upišite `1200/12` ili `(40+25)*2` i Manager će upotrijebiti rezultat. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).

**Pretraga ne nalazi ništa, a znam da zapis postoji.** Pretraga gleda samo prikazane stupce. Dodajte stupac pomoću `Edit columns`. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).


**Manager javlja da je potrebna novija verzija.** Datoteku je spremila novija verzija. Ažurirajte program. Pogledajte [Povijest i ažuriranja](/admin/history-and-updates/).

## I dalje ne ide?

Pretražite ove vodiče pomoću okvira na vrhu stranice ili pitajte na [forumu](https://forum.manager.io).
