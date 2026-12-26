---
title: "Facturi de vânzare"
description: "Creați o factură, înțelegeți fiecare opțiune din formular și citiți stările facturilor."
sourceHash: "dc61139d94e2"
---
O factură de vânzare îi spune unui client cât vă datorează și până când. În evidențele dumneavoastră face două lucruri la data emiterii: înregistrează venitul și înregistrează faptul că clientul vă datorează.

::: note Plată pe loc? Nu aveți nevoie de o factură
O factură este pentru un client care plătește mai târziu. Dacă clientul plătește în momentul vânzării, înregistrați în schimb o chitanță și alegeți pe linia ei contul de vânzări sau articolul: vedeți [O vânzare cu plata pe loc](/banking/receipts-and-payments/#a-cash-sale). Excepția este o vânzare cu impozit cu reținere la sursă, care trebuie să fie o factură chiar dacă este plătită imediat.
:::

Activați `Customers` și `Sales Invoices` din `Customize`.

## Creați o factură

Deschideți `Sales Invoices` și faceți clic pe `New Sales Invoice`.

### Partea de sus a formularului

| Câmp | Ce introduceți |
|---|---|
| `Issue date` | Data facturii. Venitul se socotește de la această dată |
| `Due date` | `Immediate`, `Net` un număr de zile după data emiterii sau `By` o dată fixă |
| `Reference` | Numărul facturii. Bifați `Automatic reference`, iar Manager folosește numărul care urmează după cel mai mare număr deja folosit. Din referințele existente se citesc numai cifrele, așa că evitați prefixele de tipul INV- la numerotarea automată: vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Cui îi facturați. Termenele lui de plată și adresa de facturare se completează automat |
| `Sales Quote`, `Sales Order` | Legături opționale către oferta sau comanda din care provine această factură. Apar după ce alegeți un client |
| `Billing address` | Din fișa clientului. O puteți schimba pentru această factură |
| `Exchange rate` | Numai pentru clienții într-o valută străină |
| `Description` | Titlu opțional pentru întreaga factură |

### Liniile

| Coloană | Ce introduceți |
|---|---|
| `Item` | Un articol de stoc, un articol din afara stocului sau un pachet. Alegerea unuia completează descrierea, prețul, contul și codul de taxă |
| `Account` | Contul de venituri al liniei. Se completează dacă ați ales un articol |
| `Description` | Pentru ce taxați |
| `Qty` | Cantitatea |
| `Unit price` | Prețul pentru o unitate |
| `Discount` | Apare dacă activați coloana de reducere. Un procent sau o sumă |
| `Tax Code` | Apare după ce aveți coduri de taxă |
| `Project`, `Division` | Apar dacă le folosiți |

Totalul liniei = `Qty` × `Unit price` − `Discount`. Faceți clic pe `Add line` pentru mai multe linii.

O reducere introdusă în coloana `Discount` nu este înregistrată într-un cont al ei. Ea micșorează linia, deci se înregistrează un venit mai mic, exact ca și cum ați fi scris un preț mai mic. Dacă vreți să vedeți reducerile acordate ca o cifră în conturile dumneavoastră, adăugați în schimb o linie separată: alegeți un cont precum „Reduceri acordate”, descrieți reducerea și introduceți-o ca `Unit price` negativ.

Nu aveți nevoie de articole. Pentru o firmă simplă, scrieți o descriere, alegeți contul de vânzări și introduceți un preț. Articolele vă scutesc de tastat atunci când vindeți în mod repetat aceleași lucruri: vedeți [Articole din afara stocului](#non-inventory-items) mai jos.

### Opțiunile

Sub linii se află o listă de casete de bifat. Fiecare activează o funcție pentru această factură.

| Opțiune | Ce face |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Afișează aceste coloane |
| `Amounts are tax inclusive` | Prețurile pe care le-ați scris includ deja taxa. Dacă este debifată, taxa se adaugă peste ele |
| `Rounding` | Rotunjește totalul facturii. Diferența merge în `Rounding expense` |
| `Withholding tax` | Pentru clienții care trebuie să rețină impozit atunci când vă plătesc. Vedeți [Impozit cu reținere la sursă](/tax/withholding-tax/) |
| `Early payment discount` | Oferă o reducere dacă factura este plătită într-un anumit număr de zile |
| `Late payment fees` | Percepe un procent lunar dacă factura este plătită târziu. Vedeți [Penalități de întârziere și reduceri pentru plata anticipată](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Pentru facturile în valută străină, tipărește totalul și în moneda dumneavoastră |
| `Custom title` | Înlocuiește cuvântul „Factură” din partea de sus, de exemplu cu „Factură fiscală” |
| `Custom theme` | Folosește un alt aspect. Vedeți [Teme și subsoluri](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Le lasă deoparte de pe factura tipărită |
| `Show item images`, `Show tax amount column` | Le adaugă pe factura tipărită |
| `Also acts as delivery note` | Pentru facturile cu articole de stoc: bunurile ies din stoc odată cu această factură. Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/) |
| `Footers` | Text în partea de jos, cum ar fi datele bancare |
| `Closed invoice` | La facturile existente. Ascunde factura din listele în care alegeți o factură |

Faceți clic pe `Create`. Vedeți factura finalizată.

::: tip Setați o singură dată
Dacă bifați aceleași opțiuni pe fiecare factură, setați-le ca valori implicite. În lista `Sales Invoices` faceți clic pe `Form Defaults`, completați formularul așa cum ar trebui să pornească o factură nouă și faceți clic pe `Update`. De obicei se setează numerotarea automată, termenele de plată și subsolurile. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).
:::

## Porniți de la un document existent

Rareori trebuie să scrieți o factură de la zero.

| Punct de pornire | Cum |
|---|---|
| O factură anterioară pentru același lucru | Deschideți-o și faceți clic pe `Clone` |
| O ofertă, o comandă sau o notă de livrare | Deschideți-o, apoi `Copy to` → `New Sales Invoice`. Vedeți [Oferte și comenzi](/sales/quotes-and-orders/) |
| O factură de achiziții pentru bunuri pe care le revindeți | Deschideți-o, apoi `Copy to` → `New Sales Invoice`. Liniile sunt preluate la prețurile dumneavoastră de vânzare. Alegeți clientul |
| Timp și cheltuieli facturabile | Din coloana `Uninvoiced` a tabului `Customers`. Vedeți [Timp și cheltuieli facturabile](/sales/billable-time/) |

::: tip Aduceți la zi un preț vechi
O factură clonată sau copiată poartă prețurile documentului din care provine. Dacă între timp ați schimbat prețul unui articol, goliți câmpul `Item` de pe linie și alegeți din nou același articol. Manager completează prețul actual al articolului, împreună cu descrierea, cantitatea și codul de taxă obișnuite, așa că verificați-le după aceea. Metoda funcționează în orice formular care are articole.
:::

## Trimiteți factura

Din ecranul de vizualizare al facturii:

- `Print` o tipărește.
- `PDF` o descarcă.
- `Email` o trimite ca atașament PDF, după ce ați configurat [e-mailul](/customize/email/).

## Ce efect are factura asupra conturilor dumneavoastră

O factură de 1,000 plus taxă de 10%:

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe (clientul) | 1,100.00 | |
| Vânzări | | 1,000.00 |
| TVA de plată | | 100.00 |

Dacă liniile conțin articole de stoc, costul acelor bunuri trece din `Inventory on hand` în `Inventory - cost` la aceeași dată. Vedeți [Costul stocurilor](/inventory/costing/).

## Stări

Coloana `Status` vă spune în ce situație se află fiecare factură.

| Stare | Semnificație |
|---|---|
| `Coming due` | Neplătită, iar data scadentă nu a trecut |
| `Overdue` | Neplătită, iar data scadentă a trecut |
| `Paid in full` | Nu a mai rămas nimic de plată |
| `Overpaid` | Pentru factură s-a încasat mai mult decât totalul ei |

`Balance due` arată cât a rămas neplătit. Faceți clic pe el pentru a vedea plățile și creditele aplicate facturii. `Days to Due Date` și `Days overdue` vă ajută să sortați după urgență.

Înregistrarea plății este tratată în [Încasarea facturilor](/sales/getting-paid/).

## Modificarea sau anularea unei facturi

- **O greșeală, înainte ca clientul să fi acționat pe baza facturii:** folosiți `Edit` și corectați factura.
- **Clientul o are deja:** lăsați factura așa cum este și emiteți o [notă de credit](/sales/credit-notes/), pentru ca evidențele dumneavoastră și ale lui să arate aceleași documente.
- **Creată din greșeală:** `Edit`, apoi `Delete`. O factură pe care este înregistrată o plată nu poate fi ștearsă până când plata nu este modificată.

Dacă factura are data într-o perioadă blocată, vedeți [Data de blocare](/accountants/lock-date/).

## Articole din afara stocului

Dacă facturați în mod repetat aceleași servicii, creați-le o singură dată în `Settings` → `Non-inventory Items`. Fiecare are un nume, o descriere implicită, un preț de vânzare, un cont de venituri și un cod de taxă. Alegerea articolului pe o linie le completează pe toate.

Un articol din afara stocului nu are cantitate în stoc și nici cost. Pentru bunurile pe care le țineți în stoc, folosiți [articole de stoc](/inventory/basics/).

## Facturi care se repetă

Pentru un client căruia îi facturați aceeași sumă în fiecare lună, configurați o factură de vânzare recurentă în `Settings` → `Recurring Transactions` sau deschideți o factură existentă și folosiți `Copy to` → `New Recurring Sales Invoice`. Vedeți [Tranzacții recurente](/customize/recurring-transactions/).

## Rapoarte utile

| Raport | Ce arată |
|---|---|
| `Aged Receivables` | Facturile neplătite, după vechime |
| `Sales Invoice Totals by Customer` | Cui i-ați vândut cel mai mult într-o perioadă |
| `Sales Invoice Totals by Item` | Ce ați vândut cel mai mult |
| `Sales Invoice Totals by Custom Field` | Vânzările grupate după un câmp al dumneavoastră, de exemplu agentul de vânzări |

Cele trei rapoarte de totaluri iau în calcul numai facturile de vânzare. O vânzare înregistrată ca o chitanță fără factură nu apare în ele, așa că totalurile lor pot fi mai mici decât conturile dumneavoastră de vânzări.

`Sales Invoice Totals by Custom Field` poate grupa după un câmp personalizat de pe factură, de pe linia facturii, de pe client, de pe articolul de stoc sau de pe articolul din afara stocului. Asta acoperă majoritatea întrebărilor: vânzări pe agent de vânzări (un câmp pe factură), pe țară (un câmp pe client), pe marcă (un câmp pe articol). Vânzările la care câmpul este gol sunt lăsate în afara raportului. Vedeți [Câmpuri personalizate](/customize/custom-fields/).
