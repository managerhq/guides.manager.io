---
title: "Facturi de achiziții"
description: "Introduceți facturile pe care vi le trimit furnizorii, pentru ca fiecare cheltuială să fie luată în calcul la data corectă și să știți cât datorați."
sourceHash: "508da6b0f6c5"
---
O factură de achiziții este o factură de la un furnizor, pe care o veți plăti mai târziu. Nu dumneavoastră o întocmiți, ci furnizorul. O introduceți în Manager pentru ca evidența dumneavoastră contabilă să arate cheltuiala și datoria.

::: note Plată pe loc? Nu aveți nevoie de o factură de achiziții
Dacă plătiți în momentul în care cumpărați, nu există nicio datorie de înregistrat. Introduceți în schimb o plată și alegeți pe linia ei contul de cheltuieli sau articolul: vedeți [Alegerea contului](/banking/receipts-and-payments/#choosing-the-account). Excepția este o achiziție cu impozit cu reținere la sursă, care trebuie să fie o factură chiar dacă este plătită imediat.
:::

Activați `Suppliers` și `Purchase Invoices` cu `Customize`.

## Introducerea unei facturi de achiziții

Deschideți `Purchase Invoices` și faceți clic pe `New Purchase Invoice`.

| Câmp | Ce introduceți |
|---|---|
| `Issue date` | Data tipărită pe factura furnizorului |
| `Due date` | `Immediate`, `Net` și un număr de zile, sau `By` și o dată |
| `Reference` | Numărul facturii furnizorului |
| `Supplier` | De la cine este |
| `Purchase Quote`, `Purchase Order` | Legături opționale |
| `Description` | Opțional |

Liniile:

| Coloană | Ce introduceți |
|---|---|
| `Item` | Un articol de stoc sau un articol din afara stocului, dacă le folosiți. Articolele din afara stocului sunt bune și pentru achiziții: dați unuia un cont de achiziție și un preț în `Settings` → `Non-inventory Items`, pentru ceva ce cumpărați regulat, iar alegerea lui completează linia |
| `Account` | Ce a fost achiziția: un cont de cheltuieli sau un activ, cum ar fi `Fixed assets, at cost` |
| `Description` | Detalii opționale |
| `Qty`, `Unit price` | Cantitatea și prețul pe bucată |
| `Discount` | Dacă este activată coloana de reducere |
| `Tax Code` | Taxa de pe linie, dacă o puteți deduce |
| `Project`, `Division` | Dacă le folosiți |

Opțiunile de sub linii:

| Opțiune | Ce face |
|---|---|
| `Amounts are tax inclusive` | Prețurile pe care le-ați introdus includ taxa |
| `Freight-in` | Adaugă transportul și alte costuri similare la costul articolelor de stoc de pe factură. Vedeți [Costul stocurilor](/inventory/costing/). Dacă transportul este facturat de altcineva decât furnizorul bunurilor, vedeți [Transport facturat de altcineva](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Dacă trebuie să rețineți impozit atunci când plătiți acest furnizor |
| `Also acts as goods receipt` | Pentru articolele de stoc: bunurile au sosit odată cu această factură. Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/) |
| `Closed invoice` | Ascunde factura din listele în care alegeți o factură |

Faceți clic pe `Create`.

::: warning Numerele furnizorului sau ale dumneavoastră, nu ambele
`Reference` poate conține numărul facturii furnizorului, sau puteți bifa `Automatic reference` și îl lăsați pe Manager să numeroteze facturile. Numerotarea automată ia cel mai mare număr deja folosit și adaugă unu, așa că un singur număr de factură de la furnizor, cum ar fi 884213, face ca următorul număr automat să fie 884214. Alegeți o metodă și păstrați-o.
:::

Pentru o factură asemănătoare cu una introdusă înainte, deschideți factura mai veche și faceți clic pe `Clone`. Dacă ați emis o comandă de achiziție, deschideți-o și folosiți `Copy to` → `New Purchase Invoice`. Vedeți [Oferte de achiziție, comenzi și recipise de bunuri](/purchases/purchase-orders/).

::: tip Atașați originalul
După salvare, atașați din ecranul de vizualizare o scanare sau o fotografie a facturii furnizorului. O veți putea găsi oricând, iar contabilul dumneavoastră o poate vedea fără să o ceară.
:::

## Ce face în conturile dumneavoastră

O factură de 500 pentru reparații, plus taxă de 10%:

| Cont | Debit | Credit |
|---|--:|--:|
| Reparații și întreținere | 500.00 | |
| TVA de plată | 50.00 | |
| Datorii furnizori (furnizorul) | | 550.00 |

Taxa pe care ați plătit-o reduce suma pe care o datorați autorității fiscale, de aceea este un debit în `Tax payable`.

Dacă o linie are un articol de stoc, suma merge în `Inventory on hand`, nu pe o cheltuială. Devine cheltuială atunci când bunurile sunt vândute.

## Ce cont să alegeți

| Factura este pentru | Cont |
|---|---|
| Un cost curent: chirie, energie, telefon, reparații | Contul de cheltuieli |
| Mărfuri pentru revânzare pe care le urmăriți ca stoc | Alegeți articolul de stoc pe linie |
| Echipamente, vehicule, mobilier | `Fixed assets, at cost`, apoi mijlocul fix. Creați mai întâi mijlocul fix în tabul `Fixed Assets` |
| Ceva ce veți refactura unui client | `Billable expenses`, apoi clientul. Vedeți [Timp și cheltuieli facturabile](/sales/billable-time/) |
| Un cost care acoperă lunile viitoare, cum ar fi asigurarea anuală | Un cont de activ „Cheltuieli în avans”, trecut pe cheltuieli lună de lună cu o [înregistrare în jurnal](/accountants/journal-entries/) |

## Stări

Aceleași ca pentru facturile de vânzare, văzute din partea dumneavoastră:

| Stare | Semnificație |
|---|---|
| `Coming due` | Neplătită, încă neajunsă la scadență |
| `Overdue` | Neplătită, cu scadența depășită |
| `Paid in full` | Nu mai este nimic de plătit |
| `Overpaid` | Ați plătit mai mult decât totalul facturii |

Plata este descrisă în [Plata furnizorilor](/purchases/paying-suppliers/).

### O factură care arată „Achitat suplimentar”

`Overpaid` pe o factură înseamnă că i s-a alocat mai mult decât totalul ei. Faceți clic pe `Balance due` al facturii ca să vedeți toate tranzacțiile aplicate ei. De obicei cauza este una dintre acestea:

| Cauză | Remediere |
|---|---|
| Plata a fost introdusă cu o sumă greșită | Editați plata |
| Plata a fost aplicată altei facturi decât trebuia | Editați plata și alegeți factura corectă |
| Chiar ați plătit prea mult | Editați plata și împărțiți-o în două linii: una pentru totalul facturii, cu factura aleasă, și una pentru surplus, cu `Invoice` lăsat pe `Automatic`. Surplusul merge la celelalte facturi neplătite ale furnizorului, începând cu scadența cea mai veche, sau așteaptă drept credit pentru următoarea factură |
| O notă de debit a sosit după ce factura a fost plătită | Fie obțineți o restituire și înregistrați chitanța pe factură, fie editați nota de debit și goliți câmpul `Purchase Invoice`, astfel încât creditul să fie păstrat pentru următoarea factură |

Spuneți-i furnizorului ce vreți: o restituire sau păstrarea creditului în contul dumneavoastră.

## Când totalul dumneavoastră diferă cu un cent de cel al furnizorului

Manager calculează reducerea și taxa linie cu linie și rotunjește fiecare linie. Unii furnizori adună mai întâi liniile și apoi aplică reducerea sau taxa o singură dată. Cele două metode pot diferi cu un cent sau doi.

::: example
Două linii de 11.55 și 24.59, cu o reducere de 3%.

- Linie cu linie: 11.20 + 23.85 = **35.05**
- Pe total: 36.14 × 0.97 = 35.0558, rotunjit la **35.06**
:::

Factura dumneavoastră trebuie să corespundă cu cea a furnizorului, altfel extrasul lui și `Accounts payable` din evidența dumneavoastră nu vor coincide niciodată. Nu folosiți o reducere procentuală în acest caz. Aveți două posibilități:

- introduceți în `Unit price` prețurile cu reducerea aplicată și adăugați centul lipsă la unul dintre ele, sau
- treceți coloana `Discount` pe `Exact amount` și introduceți reduceri care însumate dau cifra furnizorului.

Nu contează care linie primește centul.

Dacă diferența provine din taxă, bifați `Amounts are tax inclusive` și introduceți prețurile cu taxa inclusă de pe factura furnizorului.

## Facturi care se repetă

Chiria, abonamentele și ratele de leasing pot fi configurate ca facturi de achiziții recurente în `Settings` → `Recurring Transactions`. Vedeți [Tranzacții recurente](/customize/recurring-transactions/).

## Introducerea rapidă a multor facturi

`Batch Create` din tabul `Purchase Invoices` vă permite să lipiți rânduri dintr-o foaie de calcul. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).
