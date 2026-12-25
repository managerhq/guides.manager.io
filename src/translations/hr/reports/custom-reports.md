---
title: "Prilagođeni izvještaji i napredni upiti"
navTitle: "Prilagođeni izvještaji"
description: "Izradite vlastiti izvještaj iz glavne knjige ili vlastiti prikaz bilo kojeg popisa odabirom stupaca, filtara, sortiranja i grupiranja."
sourceHash: "1ab2f21e90d6"
---
Kada nijedan ugrađeni izvještaj ne odgovara na vaše pitanje, Manager ima dva alata kojima možete oblikovati vlastiti. Oba se služe ista četiri sastavna dijela:

| Dio | Određuje |
|---|---|
| `Select` | Koji se stupci prikazuju |
| `Where` | Koji se retci uključuju |
| `Order by` | Kako se sortira |
| `Group by` | Po čemu se zbraja |

`Select` je uvijek prisutan. Ostala tri su potvrdni okviri: označite neki od njih da biste dodali njegove retke.

| | Prilagođeni izvještaji | Napredni upiti |
|---|---|---|
| Rade nad | Transakcijama glavne knjige: svakim knjiženjem u tvrtki | Retcima jedne kartice, primjerice izlaznim računima ili kupcima |
| Nalaze se | `Reports` → `Custom Reports` | Na padajućem popisu pokraj `Search` na svakom popisu |
| Dobri su za | „Rashodi po dobavljaču”, „prodaja po projektu i mjesecu” | „Neplaćeni računi iznad 1,000”, „kupci u jednom gradu” |

## Napredni upiti

Napredni upit je spremljeni prikaz popisa.

### Kreiranje upita

1. Otvorite karticu, primjerice `Sales Invoices`.
2. Otvorite padajući popis pokraj okvira `Search` i kliknite `New Advanced Query`.
3. Upišite naziv u polje `Name`.
4. U dijelu `Select` odaberite stupce.
5. Po želji dodajte uvjete, sortiranje i grupiranje.
6. Kliknite `Create`.

Upit se sprema za tu karticu. Odaberite ga s istog padajućeg popisa kad god vam zatreba.

### Uvjeti

Svaki uvjet uspoređuje stupac s vrijednošću: jednako, sadrži, veće od, prazno je i tako dalje. Da bi se redak prikazao, moraju biti ispunjeni svi uvjeti.

### Grupiranje

Grupirajte po stupcu da biste dobili jedan redak po vrijednosti. Brojčani se stupci zbrajaju.

### Primjeri

| Kartica | Upit | Postavke |
|---|---|---|
| `Sales Invoices` | Dospjelo po kupcima | Uvjet: `Status` je `Overdue`. Grupiranje: `Customer`. Stupci: `Customer`, `Balance due` |
| `Sales Invoices` | Računi ovog mjeseca | Uvjet: `Issue date` je unutar mjeseca. Sortiranje: `Issue date` |
| `Payments` | Isplate jednom primatelju | Uvjet: `Payee` sadrži ime |
| `Inventory Items` | Artikli koje treba naručiti | Uvjet: `Qty to order` je veće od 0. Stupci: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kupci iznad svojeg limita | Uvjet: `Available credit` je manje od 0 |

Prilagođena polja mogu se koristiti kao stupci, uvjeti i grupe. To je glavni razlog da ih dodate: pogledajte [Prilagođena polja](/customize/custom-fields/).

Pomoću `Copy to clipboard` prenesite rezultat u proračunsku tablicu.

## Prilagođeni izvještaji

Prilagođeni izvještaj postavlja upit nad glavnom knjigom: nad svakom dugovnom i potražnom stavkom koju Manager izvodi iz vaših dokumenata.

### Kreiranje izvještaja

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Unesite naziv u polje `Name` te početni i završni datum razdoblja u polja `From` i `To`.
3. Odaberite opciju u polju `Accounting method`.
4. Sastavite upit pomoću `Select`, a po želji dodajte uvjete, sortiranje i grupiranje.
5. Kliknite `Create`.

Svaki redak u dijelu `Select` postaje stupac. Ako je naziv polja dug, upišite mu kraći naslov u `Alias`. Kada je označeno `Group by`, možete označiti i `Groups to collapse`, čime se svaka grupa prikazuje kao jedan zbirni redak.

### Što možete pitati

Svako knjiženje u glavnoj knjizi zna svoj datum, konto, iznos, dokument iz kojeg potječe te, gdje je to primjenjivo, kupca, dobavljača, artikl, projekt, odjel i poreznu stopu. Zato možete pitati primjerice ovo:

| Pitanje | Grupiranje po | Uvjet |
|---|---|---|
| Rashodi po dobavljaču | Dobavljač | Konto je u vašim grupama rashoda |
| Prodaja po projektu | Projekt | Konto je vaš konto prodaje |
| Potrošnja po odjelu i kontu | Odjel, konto | – |

Počnite s malim odabirom i kratkim razdobljem, pogledajte rezultat, a zatim ga dotjerujte.

Dvije stvari često zbune korisnike:

- **Retci su knjiženja, a ne dokumenti.** Jedan izlazni račun za artikl knjiži se na potraživanja, prodaju, porez, zalihe i trošak prodaje, pa se bez uvjeta pojavljuje više puta. Dodajte uvjet `Where` za konto kako biste zadržali knjiženja koja želite.
- **Uvjeti se povezuju veznikom „i”.** Knjiženje mora zadovoljiti svaki od njih. Veznika „ili” nema: da biste dobili „ovo ili ono”, isključite sve ostalo.

Da biste napravili inačicu izvještaja, otvorite ga pomoću `View`, kliknite `Clone` i izmijenite kopiju.

## Kada koristiti koji alat

| Želite | Koristite |
|---|---|
| Drukčiji skup stupaca na popisu | `Edit columns`: pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/) |
| Filtriran ili zbrojen popis dokumenata | Napredni upit |
| Zbrojeve prometa po kontima prema nekoj dimenziji | Prilagođeni izvještaj |
| Standardne izvještaje | [Ugrađene izvještaje](/reports/all-reports/) |
