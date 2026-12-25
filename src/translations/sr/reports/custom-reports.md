---
title: "Prilagođeni izveštaji i napredni upiti"
navTitle: "Prilagođeni izveštaji"
description: "Napravite sopstveni izveštaj iz glavne knjige ili sopstveni prikaz bilo koje liste tako što ćete izabrati kolone, filtere, sortiranje i grupisanje."
sourceHash: "1ab2f21e90d6"
---
Kada nijedan ugrađeni izveštaj ne odgovara na vaše pitanje, Manager ima dva alata pomoću kojih možete da oblikujete sopstveni. Oba koriste ista četiri gradivna bloka:

| Blok | Određuje |
|---|---|
| `Select` | Koje se kolone prikazuju |
| `Where` | Koji se redovi uključuju |
| `Order by` | Kako se sortira |
| `Group by` | Po čemu se sabira |

Blok `Select` je uvek prisutan. Ostala tri su polja za potvrdu: označite neko od njih da biste dodali njegove redove.

| | Prilagođeni izveštaji | Napredni upiti |
|---|---|---|
| Rade nad | Transakcijama glavne knjige: svakim knjiženjem u preduzeću | Redovima jednog taba, na primer izlaznim fakturama ili kupcima |
| Nalaze se u | `Reports` → `Custom Reports` | Padajućem meniju pored polja `Search` na bilo kojoj listi |
| Dobri su za | „Troškovi po dobavljaču“, „prodaja po projektu i mesecu“ | „Neplaćene fakture preko 1,000“, „kupci u jednom gradu“ |

## Napredni upiti

Napredni upit je sačuvan prikaz liste.

### Kako se pravi

1. Otvorite tab, na primer `Sales Invoices`.
2. Otvorite padajući meni pored polja `Search` i kliknite na `New Advanced Query`.
3. Unesite naziv u polje `Name`.
4. U bloku `Select` izaberite kolone.
5. Po želji dodajte uslove, sortiranje i grupisanje.
6. Kliknite na `Create`.

Upit se čuva za taj tab. Izaberite ga iz istog padajućeg menija kad god vam zatreba.

### Uslovi

Svaki uslov poredi kolonu sa nekom vrednošću: jednako, sadrži, veće od, prazno i tako dalje. Red se prikazuje samo ako su svi uslovi ispunjeni.

### Grupisanje

Grupišite po koloni da biste dobili po jedan red za svaku vrednost. Numeričke kolone se sabiraju.

### Primeri

| Tab | Upit | Podešavanje |
|---|---|---|
| `Sales Invoices` | Dospelo, a neplaćeno, po kupcu | Uslov: `Status` je `Overdue`. Grupisanje po koloni `Customer`. Kolone: `Customer`, `Balance due` |
| `Sales Invoices` | Fakture iz ovog meseca | Uslov: `Issue date` je u okviru meseca. Sortiranje po koloni `Issue date` |
| `Payments` | Isplate jednom primaocu | Uslov: `Payee` sadrži ime |
| `Inventory Items` | Stavke koje treba ponovo naručiti | Uslov: `Qty to order` je veće od 0. Kolone: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kupci koji su prekoračili limit | Uslov: `Available credit` je manje od 0 |

Prilagođena polja mogu da se koriste kao kolone, uslovi i grupe. To je glavni razlog da ih dodate: pogledajte [Prilagođena polja](/customize/custom-fields/).

Pomoću `Copy to clipboard` prenesite rezultat u program za tabele.

## Prilagođeni izveštaji

Prilagođeni izveštaj (na ekranu „Dodatni izveštaji“) postavlja upit nad glavnom knjigom: nad svakom dugovnom i potražnom stavkom koju Manager izvodi iz vaših dokumenata.

### Kako se pravi

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Unesite naziv u polje `Name` i period u polja `From` i `To` (početni i krajnji datum; krajnji je na ekranu označen sa „Za“).
3. Izaberite `Accounting method`.
4. Sastavite upit pomoću bloka `Select` i, po želji, uslova, redosleda i grupisanja.
5. Kliknite na `Create`.

Svaki red u bloku `Select` postaje jedna kolona. Ako je naziv polja dugačak, u polje `Alias` ukucajte kraći naslov kolone. Kada je označeno `Group by`, možete da označite i `Groups to collapse`, pa se svaka grupa prikazuje kao jedan zbirni red.

### Šta možete da pitate

Svako knjiženje u glavnoj knjizi zna svoj datum, konto, iznos, dokument iz kojeg potiče i, tamo gde je to bitno, kupca, dobavljača, stavku zaliha, projekat, ogranak i poresku šifru. Zato možete da postavite pitanja kao što su:

| Pitanje | Grupisanje po | Uslov |
|---|---|---|
| Troškovi po dobavljaču | Dobavljač | Konto je u vašim grupama troškova |
| Prodaja po projektu | Projekat | Konto je vaš konto prodaje |
| Potrošnja po ogranku i kontu | Ogranak, konto | – |

Počnite sa malim izborom kolona i kratkim periodom, pogledajte rezultat, pa onda doterujte.

Dve stvari često zbunjuju:

- **Redovi su knjiženja, a ne dokumenti.** Jedna izlazna faktura za stavku zaliha knjiži se na potraživanja, prodaju, porez, zalihe i nabavnu vrednost prodate robe, pa se bez uslova pojavljuje više puta. Dodajte uslov `Where` za konto da biste zadržali knjiženja koja želite.
- **Uslovi su povezani veznikom „i“.** Knjiženje mora da ispuni svaki od njih. Veznik „ili“ ne postoji: da biste dobili „ovo ili ono“, isključite sve ostalo.

Da biste napravili varijantu izveštaja, otvorite ga pomoću `View`, kliknite na `Clone` i izmenite kopiju.

## Kada šta koristiti

| Želite | Koristite |
|---|---|
| Drugačiji skup kolona na listi | `Edit columns`: pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/) |
| Filtriranu ili sabranu listu dokumenata | Napredni upit |
| Zbirove prometa na kontima po nekoj dimenziji | Prilagođeni izveštaj |
| Standardne izveštaje | [Ugrađene izveštaje](/reports/all-reports/) |
