---
title: "Prilagođeni izvještaji i napredni upiti"
navTitle: "Prilagođeni izvještaji"
description: "Napravite vlastiti izvještaj iz glavne knjige ili vlastiti prikaz bilo koje liste, birajući kolone, filtere, sortiranje i grupisanje."
sourceHash: "1ab2f21e90d6"
---
Kada nijedan ugrađeni izvještaj ne odgovara na vaše pitanje, Manager ima dva alata pomoću kojih možete osmisliti vlastiti. Oba koriste ista četiri gradivna bloka:

| Blok | Određuje |
|---|---|
| `Select` | Koje kolone prikazati |
| `Where` | Koje redove uključiti |
| `Order by` | Kako sortirati |
| `Group by` | Po čemu zbrajati |

`Select` je uvijek prisutan. Ostala tri su polja za potvrdu: označite neko od njih da dodate njegove redove.

| | Prilagođeni izvještaji | Napredni upiti |
|---|---|---|
| Rade nad | Transakcijama glavne knjige: svakim knjiženjem u poslovanju | Redovima jedne kartice, na primjer prodajnim fakturama ili kupcima |
| Nalaze se | `Reports` → `Custom Reports` | U padajućem meniju pored `Search` na bilo kojoj listi |
| Dobri su za | „Rashodi po dobavljaču“, „prodaja po projektu i mjesecu“ | „Neplaćene fakture iznad 1,000“, „kupci u jednom gradu“ |

## Napredni upiti

Napredni upit je spremljeni prikaz liste.

### Izrada upita

1. Otvorite karticu, na primjer `Sales Invoices`.
2. Otvorite padajući meni pored polja `Search` i kliknite `New Advanced Query`.
3. Upišite naziv u polje `Name`.
4. U `Select` odaberite kolone.
5. Po želji dodajte uslove, sortiranje i grupisanje.
6. Kliknite `Create`.

Upit se sprema za tu karticu. Odaberite ga iz istog padajućeg menija kad god vam zatreba.

### Uslovi

Svaki uslov upoređuje kolonu s vrijednošću: jednako, sadrži, veće od, prazno i tako dalje. Da bi se red prikazao, svi uslovi moraju biti ispunjeni.

### Grupisanje

Grupišite po koloni da dobijete jedan red za svaku vrijednost. Brojčane kolone se zbrajaju.

### Primjeri

| Kartica | Upit | Podešavanje |
|---|---|---|
| `Sales Invoices` | Dospjelo, po kupcu | Uslov: `Status` je `Overdue`. Grupisanje po `Customer`. Kolone: `Customer`, `Balance due` |
| `Sales Invoices` | Fakture iz ovog mjeseca | Uslov: `Issue date` je unutar mjeseca. Sortiranje po `Issue date` |
| `Payments` (isplate) | Isplate jednom primaocu | Uslov: `Payee` sadrži ime |
| `Inventory Items` | Artikli koje treba naručiti | Uslov: `Qty to order` je veće od 0. Kolone: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kupci iznad svog limita | Uslov: `Available credit` je manje od 0 |

Dodatna polja se mogu koristiti kao kolone, uslovi i grupe. To je glavni razlog da ih dodate: pogledajte [Dodatna polja](/customize/custom-fields/).

Pomoću `Copy to clipboard` prenesite rezultat u tabelu.

## Prilagođeni izvještaji

Prilagođeni izvještaj postavlja upit glavnoj knjizi: svakom dugovnom i potražnom knjiženju koje Manager izvodi iz vaših dokumenata.

### Izrada izvještaja

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Unesite naziv u `Name` i period u `From` i `To` (do).
3. Odaberite opciju u polju `Accounting method`.
4. Sastavite upit pomoću `Select` i, po želji, uslova, sortiranja i grupisanja.
5. Kliknite `Create`.

Svaki red pod `Select` postaje kolona. Ako je naziv polja dug, upišite kraći naslov za nju u `Alias`. Kada je označeno `Group by`, možete označiti i `Groups to collapse`, čime se svaka grupa prikazuje kao jedan zbirni red.

### Šta možete pitati

Svako knjiženje u glavnoj knjizi zna svoj datum, konto, iznos, dokument iz kojeg potiče i, gdje je to relevantno, kupca, dobavljača, artikal zalihe, projekat, diviziju i šifru poreza. Zato možete postavljati pitanja kao što su:

| Pitanje | Grupiši po | Uslov |
|---|---|---|
| Rashodi po dobavljaču | Dobavljač | Konto je u vašim grupama rashoda |
| Prodaja po projektu | Projekat | Konto je vaš konto prodaje |
| Potrošnja po diviziji i kontu | Divizija, konto | – |

Počnite s malim izborom kolona i kratkim periodom, pogledajte rezultat, a zatim ga dotjerujte.

Dvije stvari često zbune ljude:

- **Redovi su knjiženja, a ne dokumenti.** Jedna prodajna faktura za artikal zalihe knjiži se na potraživanja, prodaju, porez, zalihe i trošak prodaje, pa se bez uslova pojavljuje nekoliko puta. Dodajte uslov `Where` na konto da zadržite knjiženja koja želite.
- **Uslovi su povezani s „i“.** Knjiženje mora zadovoljiti svaki od njih. „Ili“ ne postoji: da dobijete „ovo ili ono“, isključite sve ostalo.

Da napravite varijantu izvještaja, otvorite ga pomoću `View`, kliknite `Clone` i izmijenite kopiju.

## Kada koristiti šta

| Želite | Koristite |
|---|---|
| Drugačiji skup kolona na listi | `Edit columns`: pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/) |
| Filtriranu ili zbrojenu listu dokumenata | Napredni upit |
| Zbirove prometa po kontima prema nekoj dimenziji | Prilagođeni izvještaj |
| Standardne izvještaje | [Ugrađene izvještaje](/reports/all-reports/) |
