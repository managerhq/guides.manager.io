---
title: "Česta pitanja i problemi"
navTitle: "Česta pitanja"
description: "Kratki odgovori na pitanja koja se najčešće postavljaju, svaki s linkom na cijeli vodič."
sourceHash: "2faf14128f93"
---
## Prvi koraci

**Je li desktop izdanje zaista besplatno?** Da. Ima sve funkcije, bez vremenskog ograničenja i bez registracije. Pogledajte [Šta je Manager?](/start/what-is-manager/).

**Gdje su moji podaci?** U datoteci za svako poslovanje, u mapi `Manager.io` unutar vaše mape Documents. Pogledajte [Premještanje poslovanja](/admin/moving-data/).

**Gdje je dugme za spremanje?** Za poslovanje ga nema. Svaki obrazac se sprema kada kliknete `Create` ili `Update`.

**Vidim samo četiri kartice.** Kliknite `Customize` ispod kartica i označite one koje vam trebaju. Pogledajte [Odaberite svoje kartice](/start/tabs/).

**Ne mogu pronaći polje koje se spominje u vodiču.** Polja se pojavljuju kada se mogu koristiti. Za `Tax Code` mora postojati šifra poreza; za `Currency` strana valuta; za `Division` divizija; za `Control account` prilagođeni kontrolni račun. Ostala se nalaze iza polja za potvrdu na obrascu.

**Mogu li dvije osobe istovremeno koristiti desktop izdanje?** Ne. Koristite serversko ili cloud izdanje. Pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).

## Kartica „Sažetak“

**Postoji konto s nazivom „Blokiraj nalog“.** Nešto je nepotpuno. Kliknite na saldo i ispravite svaku transakciju. Pogledajte [Prolazni konto](/accountants/suspense/).

**Dobit izgleda daleko previsoka.** Provjerite, ovim redom: obuhvata li period na kartici „Sažetak“ više od jedne godine ([Kartica „Sažetak“](/reports/summary/)); jesu li krediti ili novac vlasnika evidentirani kao prihod ([Ni prihod ni rashod](/concepts/not-income-not-expense/)); jesu li uplate kupaca evidentirane kao prodaja pored same fakture ([Naplata](/sales/getting-paid/)); postoje li artikli zaliha bez cijene po jedinici ([Obračun troška zaliha](/inventory/costing/)).

**Dobit izgleda daleko preniska.** Oprema ili zalihe evidentirani su kao rashod; plaćanja dobavljačima evidentirana su kao rashod pored samog računa nabavke; isplate plata evidentirane su kao rashod pored same platne liste.

**Saldo u banci je tačan, ali dobit nije ono što imam u banci.** To su različite stvari. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/).

**Kako da započnem novu poslovnu godinu?** Promijenite datum `From` na kartici `Summary`. Ništa drugo nije potrebno. Pogledajte [Kraj godine](/accountants/year-end/).

**Zadržana dobit se mijenja svaki dan.** Ona uključuje i dobit do današnjeg dana. Tako Manager radi. Pogledajte [Kraj godine](/accountants/year-end/).

**Na kontu „Transferi između računa“ postoji saldo.** Nedostaje jedna strana prijenosa. Pogledajte [Prijenosi između računa](/banking/transfers/).

## Banka

**Saldo u Manageru se ne slaže s mojom bankom.** S izvodom uporedite `Cleared balance`, a ne `Actual balance`, a zatim usaglasite račun. Pogledajte [Usaglašavanje bankovnog računa](/banking/reconciliation/).

**Dvaput sam uvezao izvod.** Stavke s istim datumom i iznosom kao postojeće transakcije koje je banka već obradila preskaču se, pa se obično ništa ne duplira. Pogledajte [Uvoz bankovnih izvoda](/banking/import-bank-statements/).

**Kako da evidentiram kreditnu karticu?** Kao bankovni račun na kontrolnom računu obaveza. Pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/).

**Kako da evidentiram kredit?** Primljeni novac ide na konto obaveza, a ne u prihod. Pogledajte [Posebni računi](/assets/special-accounts/).

## Prodaja i nabavka

**Faktura se i dalje prikazuje kao neplaćena iako sam evidentirao uplatu.** Priznanica je vjerovatno proknjižena na konto prihoda. Treba ići na `Accounts receivable` → kupac. Pogledajte [Naplata](/sales/getting-paid/).

**Kupac je platio unaprijed.** Priznanicu proknjižite na `Accounts receivable` → kupac. Primijenit će se na njegovu sljedeću fakturu. Pogledajte [Naplata](/sales/getting-paid/).

**Kako da kupcu vratim novac?** Za fakturisanu prodaju: knjižno odobrenje, a zatim isplata na `Accounts receivable`. Za gotovinsku prodaju evidentiranu kao priznanica: negativna priznanica. Pogledajte [Knjižna odobrenja i povrat novca](/sales/credit-notes/).

**Kako da dobijem automatske brojeve faktura?** Označite `Automatic reference` i postavite to u `Form Defaults` kako bi uvijek bilo uključeno. Pogledajte [Prodajne fakture](/sales/sales-invoices/).

**Automatski broj fakture skočio je na ogroman broj.** Neka ranija faktura ima referencu sa slovima ili interpunkcijom, na primjer „INV2018-45“. Manager čita samo cifre, pa je računa kao 201845. Promijenite tu referencu u običan broj. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).

**Kako da na fakture stavim podatke o svom bankovnom računu?** Pomoću podnožja. Pogledajte [Teme i podnožja](/customize/themes-and-footers/).

**Mogu li uz fakturu poslanu emailom poslati i druge datoteke?** Da. Prvo ih priložite fakturi, a zatim ih označite na ekranu za slanje emaila. Pogledajte [Email](/customize/email/).

**Mogu li vidjeti je li kupac otvorio moj email?** Ne. `Emails` prikazuje šta je poslano, kome i kada.

**Mogu li u predložak emaila staviti ime kupca?** Ne. Jedina zamjenska oznaka je `{{reference}}`, broj dokumenta. Pogledajte [Email](/customize/email/).

**Kako da otpišem nenaplativo potraživanje?** Pogledajte [Unosi u dnevnik](/accountants/journal-entries/).

**Kako da evidentiram popust?** Na fakturi uključite kolonu za popust. Nakon fakturisanja izdajte knjižno odobrenje.

## Zalihe

**Vrijednost „Dostupne količine“ se nikada ne mijenja.** Označite `Also acts as delivery note` na prodajnim fakturama i `Also acts as goods receipt` na računima nabavke, ili koristite dostavnice i primke. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

**Trošak prodaje je nula.** Pokrenite `Inventory Cost Correction`. Pogledajte [Obračun troška zaliha](/inventory/costing/).

**Na kontu „Negativno razduživanje zaliha“ postoji saldo.** Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).

**Koja je razlika između „Dostupne količine“ i „Količina u vlasništvu“?** Prvo je ono što se fizički nalazi kod vas. Drugo je ono što vam pripada. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Porez

**Porez se dodaje iako ga moje cijene već sadrže.** Na fakturi označite `Amounts are tax inclusive`. Pogledajte [Porez na transakcijama](/tax/tax-on-transactions/).

**Kako da evidentiram plaćanje svoje porezne obaveze?** Isplata na `Tax payable`, bez šifre poreza. Pogledajte [Porezni izvještaji](/tax/tax-reports/).

**Porezna stopa se promijenila.** Napravite novu šifru poreza. Staru ne mijenjajte. Pogledajte [Šifre poreza](/tax/tax-codes/).

**Dio rashoda je privatan.** Podijelite ga na dva reda: poslovni dio sa šifrom poreza, a privatni dio bez nje, proknjižen na vlasnika. Pogledajte [Porez na transakcijama](/tax/tax-on-transactions/).

**Kupujem iz inostranstva i porez moram obračunati sam.** Koristite šifru poreza na kojoj je označeno `Reverse charged`. Pogledajte [Šifre poreza](/tax/tax-codes/).

**Kupac je platio manje jer je odbio porez.** Porez po odbitku evidentirajte na prodajnoj fakturi, a ne na priznanici. Pogledajte [Porez po odbitku](/tax/withholding-tax/).

## Plate

**Prelazni račun zaposlenika stalno raste.** Isplate plata vjerovatno idu na konto rashoda. Trebaju ići na `Employee clearing account` → zaposlenik. Pogledajte [Platne liste](/payroll/payslips/).

**Obračunava li Manager poreze i doprinose na plate?** Ne. Iznose unosite vi. Pogledajte [Platne liste](/payroll/payslips/).

## Valute

**Saldo u stranoj valuti pokazuje ogroman dobitak ili gubitak.** Kurs nedostaje ili je unesen obrnuto. Pogledajte [Kursni dobici i gubici](/currencies/gains-and-losses/).

**Kako da fakturišem u drugoj valuti?** Postavite polje `Currency` kod kupca. Pogledajte [Podešavanje valuta](/currencies/setup/).

## Podaci

**Kako da napravim sigurnosnu kopiju?** `Backup`, gore desno u poslovanju. Pogledajte [Sigurnosna kopija i vraćanje podataka](/admin/backup/).

**Greškom sam nešto obrisao.** Pogledajte u `History`. Pogledajte [Historija i ažuriranja](/admin/history-and-updates/).

**Kako da pošaljem svoje knjige računovođi?** Datotekom sigurnosne kopije ili tako što ćete ga dodati kao korisnika. Pogledajte [Premještanje poslovanja](/admin/moving-data/).

**Mogu li uvesti podatke iz tabele?** Da, pomoću `Batch Create`. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).

**Mogu li izvesti podatke u tabelu?** Da: `Copy to clipboard` na bilo kojoj listi ili izvještaju.

**Mogu li u polje za iznos upisati računsku operaciju?** Da. Upišite `1200/12` ili `(40+25)*2` i Manager će koristiti rezultat. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).

**Pretraga ne nalazi ništa, a znam da zapis postoji.** Pretraga gleda samo u prikazane kolone. Dodajte kolonu pomoću `Edit columns`. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).


**Manager kaže da je potrebna novija verzija.** Datoteku je spremila novija verzija. Ažurirajte program. Pogledajte [Historija i ažuriranja](/admin/history-and-updates/).

## Još uvijek ne ide?

Pretražite ove vodiče pomoću polja na vrhu stranice ili pitajte na [forumu](https://forum.manager.io).
