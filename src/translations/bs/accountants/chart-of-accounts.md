---
title: "Kontni plan"
description: "Kako izgraditi svoju listu konta. Grupe, međuzbirovi, konta koja Manager dodaje sam i kako raspored određuje vaše izvještaje."
sourceHash: "ec0c81c82ef0"
---
Kontni plan je lista konta na koja se razvrstavaju vaše transakcije. U Manageru je to ujedno i raspored vaše kartice `Summary`, bilansa stanja i bilansa uspjeha: redoslijed koji ovdje postavite je redoslijed kojim se oni prikazuju.

Otvorite ga pod `Settings` → `Chart of Accounts`.

## Dvije strane

Ekran ima dva dijela.

| Dio | Sadrži | Dugmad |
|---|---|---|
| `Balance Sheet` | Tri stalna naslova: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Vaše grupe i konta prihoda i rashoda | `New Group`, `New Account`, `New Total` |

Svaki red ima dugme `Edit` i strelice za pomjeranje gore ili dolje.

Nema „vrste konta“ koju treba odabrati. Konto je imovina zato što ste ga stavili pod `Assets`. Rashod je zato što ste ga stavili u grupu rashoda.

Naslovi `Assets` i `Liabilities` ne mogu se preimenovati. Naslov `Equity` može: kliknite `Edit` pored njega i nazovite ga, na primjer, „Fondovi članova“ za klub ili „Akumulirani fondovi“ za dobrotvornu organizaciju.

## Planirajte prije nego što počnete graditi

Kontni plan određuje šta vam izvještaji mogu reći, zato mu posvetite nekoliko minuta prije unosa transakcija.

- **Krenite od obrazaca koje morate predati.** Ako vaša porezna prijava posebno traži troškove vozila i putne troškove, napravite za njih posebna konta. Mnogo je lakše knjižiti na konta koja odgovaraju obrascu nego jedan konto razdvajati kada rok istekne.
- **Razmislite šta ćete htjeti porediti.** Napravite po jedan konto za svaki iznos koji želite pratiti iz mjeseca u mjesec ili iz godine u godinu. Ne prikupljajte detalje koje nikada nećete koristiti.
- **Pravite konta koja traju.** Konto koji ima transakcije ne može se izbrisati. „Događaji“ je dobar konto. „Dobrotvorna večera 2026“ nije: bit će u vašim izvještajima i godinama kasnije. Za jednokratne poslove koristite [projekat](/accountants/divisions-and-projects/) i nikada ne pravite konto za svakog kupca.
- **Zapišite šta gdje ide.** Jedan red po kontu, u kojem piše koje transakcije na njega spadaju, pomoći će onome ko bude vodio knjige poslije vas.

::: tip Isprobajte u testnom poslovanju
Kreirajte drugo poslovanje, u njemu izgradite kontni plan i unesite nekoliko tipičnih transakcija. Pogledajte karticu `Summary` i izvještaje. Lakše je odbaciti testno poslovanje nego preuređivati stvarne knjige.
:::

## Dodavanje konta prihoda ili rashoda

1. Na strani `Profit and Loss Statement` kliknite `New Account`.
2. Popunite obrazac i kliknite `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Kako se konto zove na ekranu i u izvještajima |
| `Code` | Nije obavezno. Ako koristite šifre, konto se u listama prikazuje kao „Šifra - Naziv“ |
| `Group` | U kojoj se grupi nalazi. Konto bez grupe prikazuje se pod `Uncategorized` |
| `Cash Flow Statement` | Da li se promjene računaju u poslovne, investicijske ili finansijske aktivnosti |
| `Autofill` → `Line description` | Tekst koji se upisuje u red kada se odabere ovaj konto |
| `Autofill` → `Tax Code` | Šifra poreza koja se upisuje u red kada se odabere ovaj konto. Prikazuje se kada imate bar jednu šifru poreza |
| `Inactive` | Sakriva konto iz lista, a ne dira njegovu historiju |

::: tip Počnite s malo konta
Konto kreirajte onda kada biste njegov zbir htjeli vidjeti u izvještaju. „Troškovi motornih vozila“ je koristan konto. Poseban konto za svako vozilo rijetko je koristan: za to koristite [projekte ili divizije](/accountants/divisions-and-projects/) ili dodatno polje.
:::

## Grupe i zbirovi na strani bilansa uspjeha

Grupe okupljaju konta pod jednim naslovom s međuzbirom. Kada kreirate grupu, određujete da li je to `Income group`, `Expense group` ili `Subgroup of` neke druge grupe.

`New Total` dodaje red s tekućim zbirom između grupa. Tako dobijate bilans uspjeha u više koraka:

| Red | Vrsta |
|---|---|
| Prodaja | Grupa prihoda |
| Trošak prodaje | Grupa troškova |
| **Bruto dobit** | Zbir |
| Poslovni rashodi | Grupa troškova |
| **Poslovna dobit** | Zbir |
| Ostali prihodi | Grupa prihoda |
| Finansijski rashodi | Grupa troškova |
| **Neto dobit (gubitak)** | Konačni zbir, uvijek prisutan. Možete ga preimenovati |

## Dodavanje konta bilansa stanja

Kliknite `New Account` na strani `Balance Sheet`. Polja su ista. Vlastita konta bilansa stanja koristite za ono za šta Manager nema posebnu funkciju, kao što su zajam, unaprijed plaćeni troškovi, obračunati troškovi ili plaćeni depozit.

Pomoću `New Group` napravite naslove kao što su „Tekuća imovina“ i „Stalna imovina“. Grupe se mogu nalaziti unutar grupa.

Prije nego što kreirate konto bilansa stanja, provjerite da Manager za to već nema funkciju:

| Za | Umjesto običnog konta koristite |
|---|---|
| Bankovne račune, gotovinu, kreditne kartice | Karticu `Bank and Cash Accounts` |
| Novac koji vam duguju kupci | `Customers` i `Sales Invoices` |
| Novac koji dugujete dobavljačima | `Suppliers` i `Purchase Invoices` |
| Opremu i vozila | `Fixed Assets` |
| Zalihe | `Inventory Items` |
| Uloge i povlačenja vlasnika | `Capital Accounts` (konta kapitala) |
| Više zajmova ili depozita iste vrste | `Special Accounts` |
| Plate koje dugujete zaposlenima | `Employees` i `Payslips` |

Svaka od njih vodi saldo po bankovnom računu, kupcu, sredstvu ili osobi, što običan konto ne može.

::: warning Ne pravite vlastiti konto „Potraživanja“
Ako kreirate običan konto s tim nazivom, Manager ne može povezati prodajne fakture s kupcima, prikazati starost dugovanja niti primijeniti avans ili preplatu na fakturu. Isto vrijedi za vlastoručno napravljen konto „Obaveze“. Dodajte kupca ili dobavljača i pojavit će se pravi konto.
:::

## Konta koja Manager dodaje umjesto vas

Kada počnete koristiti neku funkciju, konta koja su joj potrebna pojavljuju se u kontnom planu. Možete ih preimenovati, dati im šifru i premjestiti ih u drugu grupu. Ne možete ih izbrisati dok se funkcija koristi. Preimenovani ugrađeni konto na ovom ekranu i dalje prikazuje svoj izvorni naziv, precrtan, pored novog, tako da uvijek možete prepoznati o čemu se radi. Primjeri:

| Konto | Pojavljuje se kada |
|---|---|
| `Retained earnings` | Uvijek |
| `Cash & cash equivalents` | Dodate bankovni ili gotovinski račun |
| `Accounts receivable` | Dodate kupca |
| `Accounts payable` | Dodate dobavljača |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Dodate artikal zalihe |
| `Tax payable` | Dodate šifru poreza sa stopom |
| `Employee clearing account` | Dodate zaposlenika |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Dodate stalno sredstvo |
| `Capital Accounts` | Dodate konto kapitala |
| `Foreign exchange gains (losses)` | Dodate stranu valutu |

Potpuna lista nalazi se u vodiču [Ugrađena konta](/reference/built-in-accounts/).

::: tip Rasporedite ugrađena konta unaprijed
Ugrađeni konto pojavljuje se tek kada njegova funkcija dobije prvi zapis. Da biste ga smjestili, preimenovali i dali mu šifru prije nego što počnete, dodajte jedan zapis odmah: bankovni račun, kupca, stalno sredstvo. Konto se pojavi i možete ga rasporediti.
:::

## Sređivanje redoslijeda

Pomoću strelica u svakom redu pomjerajte konta i grupe. Redoslijed ovdje je redoslijed na kartici `Summary` i u finansijskim izvještajima. Uobičajeno je imovinu poredati od najlikvidnije do najmanje likvidne (banka, potraživanja, zalihe, stalna sredstva), a obaveze od onih koje dospijevaju najranije do onih koje dospijevaju najkasnije.

## Kasnije izmjene kontnog plana

- **Preimenovanje ili premještanje** konta bezbjedno je u svakom trenutku. Izvještaji za ranije periode koriste novi naziv i mjesto, jer se glavna knjiga svaki put izračunava iznova.
- **Spajanje** dva konta: nema dugmeta za spajanje. Koristite `Batch Recode` na karticama koje sadrže transakcije, ili pretragu s ponovnim kodiranjem, da transakcije premjestite s jednog konta na drugi, a zatim izbrišite prazan konto. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).
- **Brisanje** konta moguće je samo kada ga ništa ne koristi. U suprotnom ga označite kao `Inactive`.

## Gotovi kontni planovi

Ako ne želite početi od nule, pogledajte pod `Extensions` na gornjoj traci. Tamo se nalazi alat za izradu kontnog plana, a neki paketi za pojedine države sadrže kontni plan. Pogledajte [Ekstenzije](/customize/extensions/).
