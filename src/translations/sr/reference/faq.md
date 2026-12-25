---
title: "Česta pitanja i problemi"
navTitle: "Česta pitanja"
description: "Kratki odgovori na pitanja koja se najčešće postavljaju, svaki sa vezom ka celom vodiču."
sourceHash: "2faf14128f93"
---
## Prvi koraci

**Da li je desktop izdanje zaista besplatno?** Da. Ima sve funkcije, bez vremenskog ograničenja i bez registracije. Pogledajte [Šta je Manager?](/start/what-is-manager/).

**Gde su moji podaci?** U jednoj datoteci za svako preduzeće, u fascikli `Manager.io` unutar vaše fascikle Dokumenti. Pogledajte [Premeštanje preduzeća](/admin/moving-data/).

**Gde je dugme za čuvanje?** Za preduzeće ono ne postoji. Svaki obrazac se čuva kada kliknete na `Create` ili `Update`.

**Vidim samo četiri taba.** Kliknite na `Customize` ispod tabova i označite one koji su vam potrebni. Pogledajte [Izaberite tabove](/start/tabs/).

**Ne mogu da nađem polje koje se pominje u vodiču.** Polja se pojavljuju kada mogu da se koriste. Za polje `Tax Code` mora da postoji poreska šifra; za `Currency` strana valuta; za `Division` ogranak; za `Control account` prilagođeni kontrolni račun. Druga se nalaze iza polja za potvrdu na obrascu.

**Mogu li dve osobe istovremeno da koriste desktop izdanje?** Ne. Koristite server ili cloud izdanje. Pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).

## Tab Kratak Pregled

**Postoji konto pod nazivom Privremeni račun.** Nešto je nepotpuno. Kliknite na saldo i ispravite svaku transakciju. Pogledajte [Privremeni račun](/accountants/suspense/).

**Dobit izgleda previsoko.** Proverite redom: da li period na tabu Kratak Pregled obuhvata više od jedne godine ([Tab Kratak Pregled](/reports/summary/)); da li su krediti ili novac vlasnika evidentirani kao prihod ([Ni prihod ni trošak](/concepts/not-income-not-expense/)); da li su uplate kupaca evidentirane kao prodaja iako postoji i faktura ([Naplata](/sales/getting-paid/)); da li ima stavki zaliha bez jediničnog troška ([Obračun troškova zaliha](/inventory/costing/)).

**Dobit izgleda prenisko.** Oprema ili zalihe evidentirani su kao trošak; plaćanja dobavljačima evidentirana su kao trošak iako postoji i ulazna faktura; isplate zarada evidentirane su kao trošak iako postoji i platna lista.

**Stanje u banci je tačno, ali dobit nije ono što imam u banci.** To su dve različite stvari. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/).

**Kako da započnem novu poslovnu godinu?** Promenite datum `From` na tabu `Summary`. Ništa drugo nije potrebno. Pogledajte [Kraj godine](/accountants/year-end/).

**Zadržana Dobit se menja svakog dana.** Ona uključuje dobit do današnjeg dana. Tako Manager radi. Pogledajte [Kraj godine](/accountants/year-end/).

**Postoji saldo na kontu Interni Transferi Gotovine.** Nedostaje jedna strana transfera. Pogledajte [Prenosi između računa](/banking/transfers/).

## Banka

**Stanje u Manageru se ne slaže sa stanjem u banci.** Sa izvodom uporedite `Cleared balance`, a ne `Actual balance`, pa zatim uradite usaglašavanje. Pogledajte [Bankarsko usaglašavanje](/banking/reconciliation/).

**Isti izvod je uvezen dvaput.** Redovi sa istim datumom i iznosom kao kod postojećih transakcija koje je banka već obradila preskaču se, pa se obično ništa ne duplira. Pogledajte [Uvoz bankarskih izvoda](/banking/import-bank-statements/).

**Kako da evidentiram kreditnu karticu?** Kao bankarski račun na kontrolnom računu obaveza. Pogledajte [Bankarski i gotovinski računi](/banking/bank-accounts/).

**Kako da evidentiram kredit?** Primljeni novac ide na konto obaveza, a ne u prihod. Pogledajte [Posebni računi](/assets/special-accounts/).

## Prodaja i nabavka

**Faktura se i dalje prikazuje kao neplaćena iako je uplata evidentirana.** Uplata je verovatno knjižena na konto prihoda. Treba da ide na `Accounts receivable` → kupac. Pogledajte [Naplata](/sales/getting-paid/).

**Kupac je platio unapred.** Evidentirajte uplatu na `Accounts receivable` → kupac. Ona se raspoređuje na njegovu sledeću fakturu. Pogledajte [Naplata](/sales/getting-paid/).

**Kako da vratim novac kupcu?** Za fakturisanu prodaju: knjižno odobrenje, a zatim isplata na `Accounts receivable`. Za gotovinsku prodaju evidentiranu kao uplata: negativna uplata. Pogledajte [Knjižna odobrenja i povraćaj novca](/sales/credit-notes/).

**Kako da dobijem automatske brojeve faktura?** Označite `Automatic reference` i podesite to u `Form Defaults` da bi uvek bilo uključeno. Pogledajte [Izlazne fakture](/sales/sales-invoices/).

**Automatski broj fakture skočio je na ogroman broj.** Neka ranija faktura ima referencu sa slovima ili znakovima interpunkcije, na primer „INV2018-45“. Manager čita samo cifre, pa je računa kao 201845. Promenite tu referencu u običan broj. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).

**Kako da na fakture stavim podatke o svom računu u banci?** Pomoću podnožja. Pogledajte [Teme i podnožja](/customize/themes-and-footers/).

**Mogu li uz fakturu poslatu e-poštom da pošaljem i druge datoteke?** Da. Najpre ih priložite uz fakturu, a zatim ih označite na ekranu za slanje e-pošte. Pogledajte [E-pošta](/customize/email/).

**Mogu li da vidim da li je kupac otvorio moju poruku?** Ne. `Emails` prikazuje šta je poslato, kome i kada.

**Mogu li u šablon e-poruke da stavim ime kupca?** Ne. Jedina promenljiva je `{{reference}}`, broj dokumenta. Pogledajte [E-pošta](/customize/email/).

**Kako da otpišem nenaplativo potraživanje?** Pogledajte [Nalozi za knjiženje](/accountants/journal-entries/).

**Kako da evidentiram popust?** Na fakturi uključite kolonu za popust. Posle fakturisanja izdajte knjižno odobrenje.

## Zalihe

**Ukupna količina se nikada ne menja.** Označite `Also acts as delivery note` na izlaznim fakturama i `Also acts as goods receipt` na ulaznim fakturama, ili koristite otpremnice i prijemnice. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

**Nabavna vrednost prodate robe je nula.** Pokrenite `Inventory Cost Correction`. Pogledajte [Obračun troškova zaliha](/inventory/costing/).

**Postoji saldo na kontu Negativno raščišćavanje zaliha.** Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).

**Koja je razlika između količina Ukupna količina i Količina na stanju?** Ukupna količina je ono što se fizički nalazi kod vas. Količina na stanju je ono što vam pripada. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Porez

**Porez se dodaje iako ga moje cene već sadrže.** Označite `Amounts are tax inclusive` na fakturi. Pogledajte [Porez na transakcijama](/tax/tax-on-transactions/).

**Kako da evidentiram plaćanje poreske obaveze?** Isplata na `Tax payable`, bez poreske šifre. Pogledajte [Poreski izveštaji](/tax/tax-reports/).

**Poreska stopa se promenila.** Napravite novu poresku šifru. Staru ne menjajte. Pogledajte [Poreske šifre](/tax/tax-codes/).

**Deo troška je privatan.** Podelite ga na dva reda: poslovni deo sa poreskom šifrom, privatni deo bez nje, knjižen na vlasnika. Pogledajte [Porez na transakcijama](/tax/tax-on-transactions/).

**Kupujem iz inostranstva i porez moram da obračunam u svoje ime.** Koristite poresku šifru kod koje je označeno `Reverse charged`. Pogledajte [Poreske šifre](/tax/tax-codes/).

**Kupac je platio manje jer je odbio porez.** Porez po odbitku evidentirajte na izlaznoj fakturi, a ne na uplati. Pogledajte [Porez po odbitku](/tax/withholding-tax/).

## Zarade

**Konto Zarada zaposlenog stalno raste.** Isplate zarada verovatno idu na konto troškova. Treba da idu na `Employee clearing account` → zaposleni. Pogledajte [Platne liste](/payroll/payslips/).

**Da li Manager obračunava poreze i doprinose na zarade?** Ne. Iznose unosite sami. Pogledajte [Platne liste](/payroll/payslips/).

## Valute

**Saldo u stranoj valuti prikazuje ogroman dobitak ili gubitak.** Devizni kurs nedostaje ili je unet obrnuto. Pogledajte [Kursni dobici i gubici](/currencies/gains-and-losses/).

**Kako da fakturišem u drugoj valuti?** Podesite polje `Currency` kod kupca. Pogledajte [Podešavanje valuta](/currencies/setup/).

## Podaci

**Kako da napravim rezervnu kopiju?** `Backup`, gore desno u preduzeću. Pogledajte [Rezervna kopija i vraćanje podataka](/admin/backup/).

**Nešto je greškom obrisano.** Pogledajte u `History`. Pogledajte [Istorija i ažuriranja](/admin/history-and-updates/).

**Kako da pošaljem knjige svom računovođi?** Kao datoteku rezervne kopije, ili dodajte računovođu kao korisnika. Pogledajte [Premeštanje preduzeća](/admin/moving-data/).

**Mogu li da uvezem podatke iz tabele?** Da, pomoću `Batch Create`. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).

**Mogu li da izvezem podatke u tabelu?** Da: `Copy to clipboard` na bilo kojoj listi ili izveštaju.

**Mogu li u polje za iznos da ukucam računsku operaciju?** Da. Ukucajte `1200/12` ili `(40+25)*2` i Manager će upotrebiti rezultat. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).

**Pretraga ne nalazi ništa, a znam da zapis postoji.** Pretraga gleda samo u prikazane kolone. Dodajte kolonu pomoću `Edit columns`. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).


**Manager kaže da je potrebna novija verzija.** Datoteka je sačuvana u novijoj verziji. Ažurirajte program. Pogledajte [Istorija i ažuriranja](/admin/history-and-updates/).

## I dalje ne ide?

Pretražite ove vodiče pomoću polja na vrhu strane ili pitajte na [forumu](https://forum.manager.io).
