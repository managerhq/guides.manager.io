---
title: "Kontni plan"
description: "Kako složiti popis konta. Grupe, međuzbrojevi, konta koja Manager dodaje sam i kako raspored određuje vaše izvještaje."
sourceHash: "ec0c81c82ef0"
---
Kontni plan je popis konta na koja se razvrstavaju vaše transakcije. U Manageru je on ujedno raspored vaše kartice `Summary`, vaše bilance i vašeg računa dobiti i gubitka: redoslijed koji ovdje postavite redoslijed je kojim se oni prikazuju.

Otvorite ga pod `Settings` → `Chart of Accounts`.

## Dvije strane

Zaslon ima dva dijela.

| Dio | Sadrži | Gumbi |
|---|---|---|
| `Balance Sheet` | Tri stalna naslova: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Vaše grupe i konta prihoda i troškova | `New Group`, `New Account`, `New Total` |

Svaki redak ima gumb `Edit` i strelice kojima ga pomičete gore ili dolje.

Nema „vrste konta” koju biste birali. Konto je imovina zato što ste ga stavili pod naslov `Assets`. Trošak je zato što ste ga stavili u grupu troškova.

Naslovi `Assets` i `Liabilities` ne mogu se preimenovati. Naslov `Equity` može: kliknite `Edit` pokraj njega i nazovite ga, na primjer, „Članski fondovi” za klub ili „Akumulirana sredstva” za dobrotvornu udrugu.

## Planirajte prije nego što počnete slagati

Kontni plan određuje što vam izvještaji mogu reći, pa mu posvetite nekoliko minuta prije unosa transakcija.

- **Krenite od obrazaca koje morate predati.** Ako porezna prijava posebno traži troškove vozila i putne troškove, otvorite za njih zasebna konta. Mnogo je lakše knjižiti na konta koja odgovaraju obrascu nego uoči roka dijeliti jedan konto.
- **Razmislite što ćete htjeti uspoređivati.** Otvorite po jedan konto za svaki iznos koji želite pratiti iz mjeseca u mjesec ili iz godine u godinu. Ne prikupljajte pojedinosti koje nikad nećete koristiti.
- **Otvarajte konta koja traju.** Konto koji ima transakcije ne može se izbrisati. „Događanja” je dobar konto. „Dobrotvorna večera 2026.” nije: bit će u vašim izvještajima i godinama poslije. Za jednokratne poslove koristite [projekt](/accountants/divisions-and-projects/) i nikad ne otvarajte konto za svakog kupca.
- **Zapišite što kamo ide.** Jedan redak po kontu, s naznakom koje transakcije u njega spadaju, pomaže onome tko će voditi knjige nakon vas.

::: tip Isprobajte u probnoj tvrtki
Dodajte drugu tvrtku (Manager je naziva „poslovanje”), složite kontni plan u njoj i unesite nekoliko tipičnih transakcija. Pogledajte karticu `Summary` i izvještaje. Probnu tvrtku lakše je baciti nego preslagivati stvarne knjige.
:::

## Dodavanje konta prihoda ili troškova

1. Na strani `Profit and Loss Statement` kliknite `New Account`.
2. Ispunite obrazac i kliknite `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Kako se konto zove na zaslonu i u izvještajima |
| `Code` | Nije obavezno. Ako koristite šifre, konto se u popisima prikazuje kao „Šifra - Naziv” |
| `Group` | U kojoj se grupi nalazi. Konto bez grupe prikazuje se pod `Uncategorized` |
| `Cash Flow Statement` | Ubrajaju li se promjene u poslovne, investicijske ili financijske aktivnosti |
| `Autofill` → `Line description` | Tekst koji se upisuje u redak kad se odabere ovaj konto |
| `Autofill` → `Tax Code` | Porezna stopa koja se upisuje u redak kad se odabere ovaj konto. Prikazuje se kad imate barem jednu poreznu stopu |
| `Inactive` | Skriva konto iz popisa, a njegovu povijest ne dira |

::: tip Počnite s malo konta
Otvorite konto onda kad biste njegov zbroj htjeli vidjeti u izvještaju. „Troškovi motornog vozila” je koristan. Zaseban konto za svako vozilo rijetko je kad koristan: za to koristite [projekte ili odjele](/accountants/divisions-and-projects/) ili prilagođeno polje.
:::

## Grupe i zbrojevi na strani računa dobiti i gubitka

Grupe okupljaju konta pod jednim naslovom s međuzbrojem. Kad kreirate grupu, određujete je li to `Income group`, `Expense group` ili `Subgroup of` neke druge grupe.

`New Total` dodaje između grupa redak s kumulativnim zbrojem. Tako dobivate račun dobiti i gubitka u više koraka:

| Redak | Vrsta |
|---|---|
| Prodaja | Grupa prihoda |
| Trošak prodaje | Grupa troškova |
| **Bruto dobit** | Zbroj |
| Troškovi poslovanja | Grupa troškova |
| **Dobit iz poslovanja** | Zbroj |
| Ostali prihodi | Grupa prihoda |
| Financijski rashodi | Grupa troškova |
| **Neto dobit (gubitak)** | Konačni zbroj, uvijek prisutan. Možete ga preimenovati |

## Dodavanje konta bilance

Kliknite `New Account` na strani `Balance Sheet`. Polja su ista. Vlastita konta bilance koristite za ono za što Manager nema posebnu funkciju, kao što su kredit, unaprijed plaćeni troškovi, obračunati troškovi ili dani polog.

Gumbom `New Group` kreirajte naslove kao što su „Kratkotrajna imovina” i „Dugotrajna imovina”. Grupe se mogu nalaziti unutar grupa.

Prije nego što otvorite konto bilance, provjerite nema li Manager za to već posebnu funkciju:

| Za | Umjesto običnog konta koristite |
|---|---|
| Bankovne račune, gotovinu, kreditne kartice | Karticu `Bank and Cash Accounts` |
| Novac koji vam duguju kupci | `Customers` i `Sales Invoices` |
| Novac koji dugujete dobavljačima | `Suppliers` i `Purchase Invoices` |
| Opremu i vozila | `Fixed Assets` |
| Zalihe | `Inventory Items` |
| Uloge i isplate vlasnicima | `Capital Accounts` |
| Više kredita ili pologa iste vrste | `Special Accounts` |
| Plaće koje dugujete zaposlenicima | `Employees` i `Payslips` |

Svaka od njih vodi saldo po bankovnom računu, kupcu, sredstvu ili osobi, što običan konto ne može.

::: warning Ne otvarajte vlastiti konto „Potraživanja od kupaca”
Ako otvorite običan konto s tim nazivom, Manager ne može povezati izlazne račune s kupcima, razvrstati dugovanja po starosti ni rasporediti predujam ili preplatu na račun. Isto vrijedi za vlastoručno otvoren konto „Obveze prema dobavljačima”. Dodajte kupca ili dobavljača i pojavit će se pravi konto.
:::

## Konta koja Manager dodaje za vas

Kad počnete koristiti neku funkciju, konta koja su joj potrebna pojave se u kontnom planu. Možete ih preimenovati, dodijeliti im šifru i premjestiti ih u drugu grupu. Dok se funkcija koristi, ne možete ih izbrisati. Preimenovani ugrađeni konto na ovom zaslonu i dalje pokraj novog naziva prikazuje izvorni, precrtan, tako da uvijek znate o kojem je kontu riječ. Primjeri:

| Konto | Pojavljuje se kad |
|---|---|
| `Retained earnings` | Uvijek |
| `Cash & cash equivalents` | Dodate bankovni ili gotovinski račun |
| `Accounts receivable` | Dodate kupca |
| `Accounts payable` | Dodate dobavljača |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Dodate artikl |
| `Tax payable` | Dodate poreznu stopu s postotkom |
| `Employee clearing account` | Dodate zaposlenika |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Dodate osnovno sredstvo |
| `Capital Accounts` | Dodate kapitalni račun |
| `Foreign exchange gains (losses)` | Dodate stranu valutu |

Potpuni popis nalazi se u vodiču [Ugrađena konta](/reference/built-in-accounts/).

::: tip Rasporedite ugrađena konta unaprijed
Ugrađeni konto pojavi se tek kad njegova funkcija dobije prvi zapis. Da biste ga smjestili, preimenovali i dodijelili mu šifru prije početka rada, odmah dodajte jedan zapis: bankovni račun, kupca, osnovno sredstvo. Konto se pojavi i možete ga rasporediti.
:::

## Posložite redoslijed

Konta i grupe pomičite strelicama u svakom retku. Redoslijed ovdje jednak je redoslijedu na kartici `Summary` i u financijskim izvještajima. Uobičajeno je imovinu redati od najlikvidnije prema najmanje likvidnoj (banka, potraživanja, zalihe, osnovna sredstva), a obveze od onih koje dospijevaju najprije prema onima koje dospijevaju najkasnije.

## Naknadne izmjene kontnog plana

- **Preimenovanje ili premještanje** konta sigurno je u svakom trenutku. Izvještaji za ranija razdoblja koriste novi naziv i mjesto jer se glavna knjiga svaki put iznova izračunava.
- **Spajanje** dvaju konta: gumb za spajanje ne postoji. Koristite `Batch Recode` na karticama koje sadrže transakcije, ili pretraživanje s prekodiranjem, da transakcije prebacite s jednog konta na drugi, a zatim izbrišite prazni. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).
- **Brisanje** konta moguće je samo kad ga ništa ne koristi. U suprotnom ga označite kao `Inactive`.

## Gotovi kontni planovi

Ako ne želite krenuti od nule, pogledajte pod `Extensions` na gornjoj traci. Ondje je alat za izradu kontnog plana, a neki paketi za pojedine zemlje sadrže i kontni plan. Pogledajte [Ekstenzije](/customize/extensions/).
