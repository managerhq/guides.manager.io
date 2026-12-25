---
title: "Costul stocurilor"
description: "Cum stabilește Manager cât v-au costat bunurile vândute. Costul mediu, costurile unitare și „Corecția costului stocului”, pe care trebuie să o rulați."
sourceHash: "88594c6d35e8"
---
Când vindeți un articol, Manager trebuie să știe cât v-a costat acel articol, pentru a putea arăta profitul. Dacă ați cumpărat același articol la prețuri diferite de-a lungul timpului, care preț se aplică?

## Costul mediu

Manager folosește o **medie ponderată mobilă**. Toate bucățile unui articol sunt tratate ca un singur tot. Fiecare cumpărare își adaugă cantitatea și costul la acest tot. Costul unei bucăți este costul total împărțit la cantitate. Fiecare vânzare scoate bucăți la această medie.

::: example
Cumpărați 10 bucăți la 5.00 și apoi 10 la 7.00. Aveți 20 de bucăți care au costat 120.00, deci media este 6.00. Vindeți 8: costul lor este 48.00. Vă rămân 12 bucăți la 6.00, în valoare de 72.00.
:::

Încercați. Cumpărați la prețuri diferite, vindeți și urmăriți media.

<div data-widget="average-cost"></div>

De observat:

- O cumpărare la un preț nou modifică media pentru tot ce se află în stoc.
- O vânzare nu modifică media.
- Prețul de vânzare nu are nicio legătură cu costul.

## Unde păstrează Manager costul: costurile unitare

Manager păstrează costul pe bucată al fiecărui articol ca o listă cu date, în `Settings` → `Inventory Unit Costs`. Fiecare înregistrare are `Date`, `Inventory Item` și `Unit cost`, exprimat în valuta dumneavoastră de referință.

Când vindeți un articol, îl scoateți din gestiune sau îl folosiți în producție, Manager caută costul unitar al articolului **de la data tranzacției sau dinaintea ei** și îl folosește pe cel mai recent. O înregistrare rămâne valabilă până când o înlocuiește una cu dată ulterioară.

| Dacă | Atunci |
|---|---|
| Articolul are un cost unitar la data vânzării sau înainte de ea | Costul vânzării = cantitate × acel cost unitar |
| Articolul nu are niciun cost unitar | Costul vânzării = zero. Cantitățile se modifică totuși. Profitul este supraevaluat până când corectați situația |

## Corecția costului stocului

Costurile unitare **nu** se actualizează automat la fiecare cumpărare. Le actualizați rulând `Inventory Cost Correction`.

Aceasta parcurge, în ordinea datelor, fiecare cumpărare, vânzare, scoatere din gestiune și comandă de producție a fiecărui articol, calculează media mobilă în fiecare moment și compară rezultatul cu costurile unitare existente. Apoi vă arată ce propune să schimbe.

### Rularea

1. Mergeți la `Settings` → `Inventory Unit Costs` și faceți clic pe `Inventory Cost Correction`. Sau, în tabul `Inventory Items`, faceți clic pe `Recalculate` deasupra coloanei `Total cost`.
2. Manager afișează, articol cu articol, costurile unitare pe care le-ar crea, actualiza sau șterge.
3. Lăsați bifate cele pe care le acceptați și faceți clic pe `Apply Changes`.

Rapoartele se schimbă imediat: costul vânzărilor, profitul și valoarea stocului folosesc toate noile costuri unitare.

### Când o rulați

- Înainte de a vă uita la profitul unei perioade: cel puțin lunar.
- După ce ați introdus sau ați corectat cumpărări cu dată din trecut.
- După ce ați introdus comenzi de producție.
- La sfârșitul anului, înainte de a bloca perioada.

### De ce nu este automată

O modificare a unei singure cumpărări poate schimba costul fiecărei vânzări ulterioare a acelui articol și al tuturor produselor fabricate din el. Dacă acest lucru s-ar face pe nesimțite, la fiecare salvare a unui document, cifrele din trecut s-ar schimba fără avertisment. Rulând-o dumneavoastră, hotărâți singur când se schimbă cifrele.

Corecția respectă [data de blocare](/accountants/lock-date/): costurile unitare dintr-o perioadă blocată rămân neatinse.

### Puteți stabili costurile unitare și manual

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Este util pentru costul standard sau pentru a da unui articol primul său cost în ziua în care începeți.

## Același exemplu, cu date

| Data | Document | Cant. | Valoare | Cantitate proprie | Cost total | Medie |
|---|---|--:|--:|--:|--:|--:|
| 1 mar. | Factură de achiziții, 10 la 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mar. | Factură de achiziții, 10 la 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mar. | Factură de vânzare, 8 la 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` creează un singur cost unitar pentru articol: 15 martie, 6.00. Vânzarea din 15 martie se înregistrează atunci astfel:

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe | 96.00 | |
| Stoc - vânzări | | 96.00 |
| Stoc - cost | 48.00 | |
| Inventar pe mana | | 48.00 |

Până când o rulați, articolul nu are cost unitar, iar ultimele două linii sunt zero.

## Ce intră în cost

| Document | Efectul asupra costului |
|---|---|
| Factură de achiziții, plată sau decont de cheltuieli care conține articolul | Adaugă în `Inventory on hand` suma liniei, convertită în valuta de referință la cursul de schimb al documentului |
| `Freight-in` pe o factură de achiziții | Adaugă transportul, taxele vamale și costurile asemănătoare la articolele de stoc de pe acea factură, repartizate proporțional cu valoarea fiecărei linii |
| O linie de cumpărare cu articolul și cu `Qty` gol | Adaugă suma la valoarea articolului fără a schimba cantitatea. Vedeți [Transport facturat de altcineva](#freight-billed-by-someone-else) |
| Notă de debit | Scoate suma returnată |
| Comandă de producție | Costul produsului finit este costul materialelor folosite plus orice alte costuri pe care le adăugați. Vedeți [Pachete și comenzi de producție](/inventory/kits-and-production/) |
| Sold inițial | Cantitatea proprie × costul mediu pe care îl introduceți |

Taxa pe care o puteți recupera nu face parte din cost.

### Exemplu de transport inclus în cost

O factură de achiziții are două linii: articolul A pentru 600 și articolul B pentru 400. Transportul este 100. Bifați `Freight-in` și adăugați o linie de 100.

- Costul articolului A devine 600 + 60 = 660.
- Costul articolului B devine 400 + 40 = 440.

### Transport facturat de altcineva

`Freight-in` funcționează numai când transportul se află pe aceeași factură de achiziții ca bunurile. Adesea nu este așa: o firmă de transport, un comisionar vamal sau biroul vamal vă facturează separat ori îi plătiți pe loc.

Adăugați dumneavoastră aceste costuri la articole. Pe factura de achiziții sau pe plata pentru transport:

1. Adăugați o linie și alegeți articolul de stoc căruia îi aparține costul.
2. Ștergeți conținutul câmpului `Qty`, astfel încât să rămână gol.
3. Introduceți costul ca sumă și spuneți în descriere ce reprezintă.

Suma se adaugă la valoarea articolului din `Inventory on hand`. Cantitatea nu se schimbă, așa că costul mediu al articolului crește. Adăugați câte o linie pentru fiecare articol care suportă o parte din cost.

::: example
Cumpărați 100 de bucăți la 4.00 de la un furnizor. Un curier vă facturează 20.00 pentru livrarea lor. Pe factura curierului adăugați o linie cu articolul, fără cantitate și cu 20.00. Articolul are acum 100 de bucăți care au costat 420.00: o medie de 4.20.
:::

Același fel de linie se poate folosi și pe factura furnizorului, în locul `Freight-in`, atunci când costul nu trebuie repartizat proporțional cu valoarea. Un articol greu și ieftin poate merita o parte mai mare din transport decât unul ușor și scump. Dumneavoastră hotărâți împărțirea.

Cele două documente pot avea date diferite. Costul suplimentar contează de la data documentului de transport. Rulați apoi `Inventory Cost Correction`.

## Când se recunoaște costul

Costul vânzărilor se înregistrează la **data facturii** (sau la data chitanței, pentru o vânzare cu plata pe loc), nu la data livrării. Venitul și costul lui ajung în aceeași perioadă.

## Și un sold inițial are nevoie de un cost unitar

Un sold inițial stabilește cantitatea și valoarea cu care porniți. El nu creează un cost unitar. După ce ați introdus soldurile inițiale, fie rulați `Inventory Cost Correction` de îndată ce aveți câteva tranzacții, fie adăugați pentru fiecare articol un cost unitar cu data de început, egal cu costul lui mediu inițial.

## Câmpul „Metod de evaluare”

Fiecare articol are un câmp `Valuation method` cu opțiunile `First in, first out`, `Weighted average cost` și `Manual`. El arată ce metodă folosiți pentru articol și poate fi afișat ca o coloană. `Inventory Cost Correction` calculează o medie ponderată mobilă.

Raportul `Inventory Costing Calculation Worksheet` poate evalua stocul final la o anumită dată fie prin metoda primul intrat, primul ieșit, fie prin costul mediu ponderat. Este un instrument de calcul și nu vă modifică conturile.

## Pentru contabili

::: accountant
- Sistemul este de inventar permanent. Cumpărările sunt capitalizate în contul de control al stocurilor; costul vânzărilor este descărcat la data vânzării, la costul unitar valabil la acea dată.
- Costul unitar este o serie de timp la nivelul datelor de bază, nu un strat la nivel de tranzacție. Modificarea sau ștergerea unei înregistrări de cost unitar recalculează costul fiecărei ieșiri din intervalul ei.
- Corecția parcurge fiecare articol cronologic, ține evidența cantității și a valorii curente, stabilește costul unitar din fiecare zi cu ieșiri la valoare ÷ cantitate și comasează costurile egale consecutive. Ea iterează, astfel încât lanțurile de comenzi de producție să conveargă.
- Ieșirile care ar duce cantitatea sub zero primesc cost după ce intrările ulterioare readuc cantitatea la o valoare nenegativă.
- La momentul întocmirii rapoartelor, orice articol cu cantitate proprie zero sau negativă și cu o valoare reziduală are această valoare mutată în `Negative inventory clearing`. Vedeți [Probleme cu stocurile](/inventory/troubleshooting/).
- `Inventory Value Summary` trebuie să corespundă cu conturile de control ale stocurilor din bilanț.
:::
