---
title: "Kontni okvir"
description: "Kako da sastavite svoju listu konta. Grupe, međuzbirovi, konta koja Manager dodaje sam i kako raspored određuje izgled vaših izveštaja."
sourceHash: "ec0c81c82ef0"
---
Kontni okvir je lista konta na koja se razvrstavaju vaše transakcije. U Manageru je to ujedno i raspored vašeg taba `Summary`, vašeg bilansa stanja i vašeg bilansa uspeha: redosled koji ovde odredite jeste redosled kojim se oni prikazuju.

Otvorite ga preko `Settings` → `Chart of Accounts`.

## Dve strane

Ekran ima dva panela.

| Panel | Sadrži | Dugmad |
|---|---|---|
| `Balance Sheet` | Tri stalna naslova: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Vaše grupe i konta prihoda i troškova | `New Group`, `New Account`, `New Total` |

Svaki red ima dugme `Edit` i strelice za pomeranje nagore ili nadole.

Nema „vrste konta“ koju biste birali. Konto je imovina zato što ste ga stavili pod `Assets`. Trošak je zato što ste ga stavili u grupu troškova.

Naslovi `Assets` i `Liabilities` ne mogu se preimenovati. Naslov `Equity` može: kliknite na `Edit` pored njega i nazovite ga, na primer, „Sredstva članova“ za klub ili „Akumulirana sredstva“ za dobrotvornu organizaciju.

## Planirajte pre nego što počnete

Kontni okvir određuje šta vam izveštaji mogu reći, zato mu posvetite nekoliko minuta pre unosa transakcija.

- **Pođite od obrazaca koje morate da podnosite.** Ako vaša poreska prijava posebno traži troškove vozila, a posebno putne troškove, otvorite za njih odvojena konta. Mnogo je lakše knjižiti na konta koja odgovaraju obrascu nego deliti jedan konto kada rok istekne.
- **Razmislite šta ćete želeti da poredite.** Otvorite po jedan konto za svaki iznos koji želite da pratite iz meseca u mesec ili iz godine u godinu. Ne prikupljajte detalje koje nikada nećete koristiti.
- **Otvarajte konta koja traju.** Konto koji ima transakcije ne može se obrisati. „Događaji“ je dobar konto. „Dobrotvorna večera 2026“ nije: biće u vašim izveštajima i godinama kasnije. Za jednokratne poslove koristite [projekat](/accountants/divisions-and-projects/) i nikada ne otvarajte konto za svakog kupca.
- **Zapišite šta gde ide.** Jedan red po kontu, sa naznakom koje transakcije na njega spadaju, pomoći će onome ko bude vodio knjige posle vas.

::: tip Isprobajte u probnom preduzeću
Napravite drugo preduzeće, tamo sastavite kontni okvir i unesite nekoliko tipičnih transakcija. Pogledajte tab `Summary` i izveštaje. Lakše je odbaciti probno preduzeće nego preuređivati prave knjige.
:::

## Dodajte konto prihoda ili troškova

1. Na strani `Profit and Loss Statement` kliknite na `New Account`.
2. Popunite obrazac i kliknite na `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Naziv konta na ekranu i u izveštajima |
| `Code` | Nije obavezno. Ako koristite šifre, konto se u listama prikazuje kao „Šifra - Naziv“ |
| `Group` | Grupa u kojoj se konto nalazi. Konto bez grupe prikazuje se pod naslovom `Uncategorized` |
| `Cash Flow Statement` | Da li se promene računaju u poslovne, investicione ili finansijske aktivnosti |
| `Autofill` → `Line description` | Tekst koji se upisuje u stavku kada se izabere ovaj konto |
| `Autofill` → `Tax Code` | Poreska šifra koja se upisuje u stavku kada se izabere ovaj konto. Prikazuje se kada imate bar jednu poresku šifru |
| `Inactive` | Sakriva konto iz lista, a njegovu istoriju ne dira |

::: tip Počnite sa malo konta
Otvorite konto onda kada biste želeli da vidite njegov zbir u izveštaju. „Troškovi vozila“ su koristan konto. Poseban konto za svako vozilo retko je koristan: za to upotrebite [projekte ili ogranke](/accountants/divisions-and-projects/) ili prilagođeno polje.
:::

## Grupe i zbirovi na strani bilansa uspeha

Grupe okupljaju konta pod jednim naslovom sa međuzbirom. Kada pravite grupu, navodite da li je to `Income group`, `Expense group` ili `Subgroup of` neke druge grupe.

Dugme `New Total` dodaje red sa kumulativnim zbirom između grupa. Tako se dobija bilans uspeha u više koraka:

| Red | Vrsta |
|---|---|
| Prodaja | Grupa prihoda |
| Troškovi prodate robe | Grupa troškova |
| **Bruto dobit** | Zbir |
| Poslovni troškovi | Grupa troškova |
| **Poslovna dobit** | Zbir |
| Ostali prihodi | Grupa prihoda |
| Finansijski troškovi | Grupa troškova |
| **Neto Dobit (Gubitak)** | Završni zbir, uvek prisutan. Možete ga preimenovati |

## Dodajte konto bilansa stanja

Kliknite na `New Account` na strani `Balance Sheet`. Polja su ista. Sopstvena konta bilansa stanja koristite za ono za šta Manager nema posebnu funkciju, kao što su zajam, unapred plaćeni troškovi, obračunati troškovi ili dati depozit.

Dugmetom `New Group` napravite naslove kao što su „Obrtna imovina“ i „Dugoročna imovina“. Grupe mogu biti unutar grupa.

Pre nego što otvorite konto bilansa stanja, proverite da Manager za to već nema funkciju:

| Za | Koristite ovo umesto običnog konta |
|---|---|
| Bankarske račune, gotovinu, kreditne kartice | Tab `Bank and Cash Accounts` |
| Novac koji vam duguju kupci | `Customers` i `Sales Invoices` |
| Novac koji dugujete dobavljačima | `Suppliers` i `Purchase Invoices` |
| Opremu i vozila | `Fixed Assets` |
| Zalihe | `Inventory Items` |
| Uloge i podizanja vlasnika | `Capital Accounts` |
| Više zajmova ili depozita iste vrste | `Special Accounts` |
| Zarade koje dugujete zaposlenima | `Employees` i `Payslips` |

Svaka od tih funkcija vodi saldo po bankarskom računu, kupcu, sredstvu ili osobi, što običan konto ne može.

::: warning Ne otvarajte sami konto „Računi Potraživanja“
Ako otvorite običan konto sa tim nazivom, Manager ne može da poveže izlazne fakture sa kupcima, da prikaže starost potraživanja niti da avans ili preplatu rasporedi na fakturu. Isto važi i za konto „Računi Obaveza“ koji biste sami otvorili. Dodajte kupca ili dobavljača i pojaviće se pravi račun.
:::

## Konta koja Manager dodaje umesto vas

Kada počnete da koristite neku funkciju, konta koja su joj potrebna pojave se u kontnom okviru. Možete ih preimenovati, dodeliti im šifru i premestiti ih u drugu grupu. Ne možete ih obrisati dok se funkcija koristi. Preimenovani ugrađeni konto na ovom ekranu i dalje prikazuje svoj izvorni naziv, precrtan, pored novog, tako da uvek znate koji je to konto. Primeri:

| Konto | Pojavljuje se kada |
|---|---|
| `Retained earnings` | Uvek |
| `Cash & cash equivalents` | Dodate bankarski ili gotovinski račun |
| `Accounts receivable` | Dodate kupca |
| `Accounts payable` | Dodate dobavljača |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Dodate stavku zaliha |
| `Tax payable` | Dodate poresku šifru sa stopom |
| `Employee clearing account` | Dodate zaposlenog |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Dodate stalno sredstvo |
| `Capital Accounts` | Dodate račun kapitala |
| `Foreign exchange gains (losses)` | Dodate stranu valutu |

Potpuna lista nalazi se u vodiču [Ugrađena konta](/reference/built-in-accounts/).

::: tip Rasporedite ugrađena konta unapred
Ugrađeni konto se pojavljuje tek kada njegova funkcija dobije prvi zapis. Da biste ga smestili, preimenovali i dodelili mu šifru pre nego što počnete, dodajte jedan zapis odmah: bankarski račun, kupca, stalno sredstvo. Konto će se pojaviti i moći ćete da ga rasporedite.
:::

## Dovedite sve u red

Strelicama u svakom redu pomerajte konta i grupe. Redosled ovde jeste redosled na tabu `Summary` i u finansijskim izveštajima. Uobičajeno je da se imovina ređa od najlikvidnije ka najmanje likvidnoj (banka, potraživanja, zalihe, stalna imovina), a obaveze od onih koje dospevaju najranije ka onima koje dospevaju najkasnije.

## Izmene kontnog okvira kasnije

- **Preimenovanje ili premeštanje** konta bezbedno je u svakom trenutku. Izveštaji za ranije periode koriste novi naziv i mesto, jer se glavna knjiga svaki put izračunava iznova.
- **Spajanje** dva konta: nema dugmeta za spajanje. Upotrebite `Batch Recode` na tabovima koji sadrže transakcije, ili pretragu sa prekodiranjem, da transakcije prebacite sa jednog konta na drugi, a zatim obrišite prazan konto. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).
- **Brisanje** konta moguće je samo kada ga ništa ne koristi. U suprotnom ga označite sa `Inactive`.

## Gotovi kontni okviri

Ako ne želite da počinjete od nule, pogledajte pod `Extensions` na gornjoj traci. Tamo postoji alat za izradu kontnog okvira, a neki paketi za pojedine zemlje sadrže i kontni okvir. Pogledajte [Dodaci](/customize/extensions/).
