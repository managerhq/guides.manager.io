---
title: "Cantitățile pe care le urmărește Manager"
navTitle: "Tipuri de cantități"
description: "„Stoc disponibil”, „Cantitate proprie”, „Cantitate livrare”, „Cantitate” (de facturat), „Cantitate de recepționat”, „Cantitate rezervată” și celelalte. Ce înseamnă fiecare, ce o modifică și un simulator în care le puteți încerca."
sourceHash: "41f0388ef16c"
---
Cele mai multe sisteme de gestiune a stocurilor țin un singur număr pentru fiecare articol: câte bucăți există. Manager ține mai multe, pentru că întrebarea „câte avem?” are mai mult de un răspuns corect.

Să presupunem că ieri i-ați facturat unui client 10 scaune, iar scaunele sunt încă în depozitul dumneavoastră, în așteptarea curierului. Câte scaune aveți? Zece stau acolo. Niciunul nu mai este al dumneavoastră. Manager arată ambele lucruri.

## Două întrebări

**Al cui este?** Proprietatea se schimbă prin **facturi**. O factură de achiziții face ca bunurile să fie ale dumneavoastră. O factură de vânzare face ca ele să fie ale clientului. Proprietatea este cea care contează pentru conturile dumneavoastră: valoarea stocului din bilanț este valoarea a ceea ce dețineți.

**Unde se află?** Locul se schimbă prin **recipise de bunuri și note de livrare**. O recipisă de bunuri pune bunurile pe raftul dumneavoastră. O notă de livrare le ia de pe raft. Aceste documente nu conțin sume de bani și nu vă ating niciodată conturile.

Decalajul dintre cele două întrebări dă încă două numere: bunuri pe care le dețineți, dar care nu au sosit, și bunuri aflate pe raftul dumneavoastră, dar care nu mai sunt ale dumneavoastră.

Decalajul poate apărea și în sens invers, atunci când bunurile se mișcă înaintea facturii: bunuri aflate pe raftul dumneavoastră, dar care nu sunt încă ale dumneavoastră, și bunuri care au plecat, dar sunt încă ale dumneavoastră. De aici rezultă încă două numere.

## Coloanele de cantități

În tabul `Inventory Items`, faceți clic pe `Edit columns` pentru a le afișa.

| Coloană | Semnificație | Cum se calculează |
|---|---|---|
| `Qty on hand` | Ce se află fizic în posesia dumneavoastră | Bunurile primite minus bunurile livrate |
| `Qty to receive` | Vi s-a facturat, dar bunurile nu au sosit | Facturile de achiziții minus recipisele de bunuri |
| `Qty awaiting invoice` | Bunurile au sosit, dar furnizorul nu vi le-a facturat | Recipisele de bunuri minus facturile de achiziții |
| `Qty to deliver` | Ați facturat, dar nu ați predat bunurile | Facturile de vânzare minus notele de livrare |
| `Qty to invoice` | Ați predat bunurile, dar nu le-ați facturat | Notele de livrare minus facturile de vânzare |
| `Qty owned` | Ce vă aparține | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Promisă în comenzi de vânzare încă nefacturate și nelivrate | Din comenzile de vânzare |
| `Qty available` | Ce ați mai putea promite unui client nou | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Aflată în comenzi de achiziție încă nefacturate și nerecepționate | Din comenzile de achiziție |
| `Qty to be available` | Ce veți putea vinde după ce sosește tot ce este pe drum | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Nivelul de stoc pe care doriți să îl mențineți | Punctul de reordonare stabilit pe articol |
| `Qty to order` | Câte bucăți să cumpărați pentru a reveni la nivelul dorit | `Qty desired` − `Qty to be available`, când rezultatul este mai mare decât zero |

`Qty to deliver` și `Qty to invoice` sunt două fețe ale aceluiași sold, ținut pentru fiecare client: facturile de vânzare minus notele de livrare. Când unui client i s-a facturat mai mult decât ați livrat, diferența este `Qty to deliver`. Când ați livrat mai mult decât ați facturat, diferența este `Qty to invoice`. Un client nu le are niciodată pe amândouă pentru același articol.

`Qty to receive` și `Qty awaiting invoice` funcționează la fel pentru fiecare furnizor.

Deoarece soldul este ținut pentru fiecare client și pentru fiecare furnizor, unul nu îl anulează pe altul. Dacă îi datorați unui client 10 scaune și ați livrat altuia 4 scaune fără să facturați, articolul arată `Qty to deliver` 10 și `Qty to invoice` 4.

Cea de ținut minte, atunci când factura vine întotdeauna prima:

**Cantitate proprie = Stoc disponibil + Cantitate de recepționat − Cantitate livrare**

Versiunea completă, pentru situațiile în care bunurile se mișcă și înaintea facturii:

**Cantitate proprie = Stoc disponibil + Cantitate de recepționat − Qty awaiting invoice − Cantitate livrare + Cantitate**

## Încercați

Înregistrați documente pentru un articol și urmăriți numerele.

Exemplul pornește cu cele patru documente și cele patru cantități care contează cel mai mult. Faceți clic pe o factură de achiziții, o recipisă de bunuri, o factură de vânzare și o notă de livrare, apoi încercați-le în altă ordine: livrați înainte de a factura sau recepționați bunurile înainte ca furnizorul să vi le factureze. `Qty to invoice` și `Qty awaiting invoice` apar în exemplu prima dată când aveți nevoie de ele.

Când acest lucru este limpede, folosiți butonul „+ Adaugă” din partea de sus a exemplului pentru a aduce facturile care mută marfa într-un singur pas, apoi comenzile, apoi reaprovizionarea.

<div data-widget="inventory-qty"></div>

## Ce modifică fiecare document

`q` este cantitatea de pe linie. O liniuță înseamnă că nu se schimbă nimic.

| Document | Proprie | Stoc disponibil | De recepționat | De livrat | Rezervată | La comandă |
|---|---|---|---|---|---|---|
| Comandă de achiziție | – | – | – | – | – | +q |
| Factură de achiziții | +q | – | +q | – | – | −q dacă este legată de comandă |
| Factură de achiziții cu `Also acts as goods receipt` | +q | +q | – | – | – | −q dacă este legată |
| Recipisă de bunuri | – | +q | −q | – | – | −q dacă este legată și încă nefacturată |
| Notă de debit (retur către furnizor) | −q | – | −q | – | – | – |
| Notă de debit cu `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Comandă de vânzare | – | – | – | – | +q | – |
| Factură de vânzare | −q | – | – | +q | −q dacă este legată de comandă | – |
| Factură de vânzare cu `Also acts as delivery note` | −q | −q | – | – | −q dacă este legată | – |
| Notă de livrare | – | −q | – | −q | −q dacă este legată și încă nefacturată | – |
| Notă de credit (retur de la client) | +q | – | – | −q | – | – |
| Notă de credit cu `Also acts as delivery note` | +q | +q | – | – | – | – |
| Chitanță cu articolul pe o linie (vânzare cu plata pe loc) | −q | −q | – | – | – | – |
| Plată sau decont de cheltuieli cu articolul (cumpărare cu plata pe loc) | +q | +q | – | – | – | – |
| Scoatere din gestiune | −q | −q | – | – | – | – |
| Transfer de inventar | – | −q într-o locație, +q în alta | – | – | – | – |
| Comandă de producție | Produsul finit +, materialele − | La fel | – | – | – | – |

Vânzările și cumpărările cu plata pe loc mută bunurile imediat: nu există o etapă „de livrat” atunci când clientul pleacă cu bunurile.

### Când bunurile se mișcă înaintea facturii

Tabelul de mai sus presupune că factura vine prima. Când bunurile se mișcă primele, se modifică cealaltă cantitate din pereche:

| Document | Ce se modifică |
|---|---|
| Notă de livrare pentru bunuri încă nefacturate | `Qty to invoice` +q, iar `Qty to deliver` nu se schimbă |
| Factură de vânzare pentru bunuri deja livrate | `Qty to invoice` −q, iar `Qty to deliver` nu se schimbă |
| Recipisă de bunuri pentru bunuri încă nefacturate | `Qty awaiting invoice` +q, iar `Qty to receive` nu se schimbă |
| Factură de achiziții pentru bunuri deja recepționate | `Qty awaiting invoice` −q, iar `Qty to receive` nu se schimbă |

Cantitatea proprie și stocul disponibil se modifică la fel ca în tabelul de mai sus.

Manager potrivește facturile și mișcările după client și articol sau după furnizor și articol, nu document cu document. Factura de vânzare nu trebuie să indice nota de livrare și niciuna dintre ele nu trebuie să fie legată de o comandă de vânzare.

Un document poate face câte puțin din fiecare. Dacă unui client i s-au facturat 6 scaune care sunt încă la dumneavoastră și livrați 10, `Qty to deliver` scade cu 6, iar `Qty to invoice` crește cu 4.

### Cum se eliberează comenzile

O linie de comandă încetează să mai fie socotită rezervată sau la comandă de îndată ce este **fie** facturată, **fie** livrată, oricare dintre ele are loc mai întâi. Din acel moment cantitatea este urmărită pentru client sau furnizor, nu pentru comandă, ori pur și simplu nu mai există:

| Ce a avut loc mai întâi | Unde ajunge cantitatea |
|---|---|
| Factura de vânzare | `Qty to deliver`, până când livrați |
| Nota de livrare | `Qty to invoice`, până când facturați |
| Factura de achiziții | `Qty to receive`, până când sosesc bunurile |
| Recipisa de bunuri | `Qty awaiting invoice`, până când furnizorul vă facturează |

De aceea oricare dintre ele este de ajuns pentru a încheia cu comanda. Oricare jumătate ar mai urma, există o cantitate care vă amintește mereu de ea.

Pentru ca acest lucru să funcționeze, factura sau nota de livrare trebuie să fie legată de comandă. Este legată atunci când o creați cu `Copy to` din comandă sau când alegeți comanda în formularul ei.

## Caseta de bifat care hotărăște totul

Pe o factură de vânzare: `Also acts as delivery note`.
Pe o factură de achiziții: `Also acts as goods receipt`.

| | Casetă bifată | Casetă nebifată |
|---|---|---|
| Factură de vânzare | Bunurile ies acum din `Qty on hand` | Bunurile rămân în stoc și apar în `Qty to deliver` până când introduceți o notă de livrare |
| Factură de achiziții | Bunurile se adaugă acum la `Qty on hand` | Bunurile apar în `Qty to receive` până când introduceți o recipisă de bunuri |

Este o alegere făcută pe fiecare document, nu o setare a companiei sau a articolului. Manager nu ține seama dacă taburile `Delivery Notes` sau `Goods Receipts` sunt activate.

::: warning Cea mai frecventă greșeală la stocuri
Dacă nu bifați niciodată caseta și nu introduceți niciodată note de livrare sau recipise de bunuri, `Qty on hand` rămâne la valoarea de la început, în timp ce `Qty to deliver` și `Qty to receive` cresc la nesfârșit. `Qty owned` este totuși corectă.

Hotărâți cum lucrați, apoi stabiliți acest lucru în `Form Defaults`:

- **Bunurile se mișcă odată cu factura:** bifați ambele casete în `Form Defaults` pentru facturile de vânzare și pentru facturile de achiziții.
- **Bunurile se mișcă separat:** lăsați casetele nebifate și folosiți taburile `Delivery Notes` și `Goods Receipts`.
:::

## Exemplu practic

Vindeți scaune. Nu aveți nimic în stoc.

| Pas | Document | Stoc disponibil | De recepționat | De livrat | Proprie | Rezervată | La comandă |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Comandă de achiziție pentru 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Factură de achiziții pentru 20, legată de comandă | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Recipisă de bunuri pentru 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Comandă de vânzare pentru 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Factură de vânzare pentru 8, legată de comandă | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Notă de livrare pentru 8 | 12 | 0 | 0 | 12 | 0 | 0 |

După pasul 4, `Qty available` este 12: douăzeci pe raft, opt promise. După pasul 5 este tot 12: douăzeci pe raft, opt aparținând unui client.

Aceeași vânzare, cu bunurile plecând mai întâi. Pașii de la 1 la 4 sunt ca mai sus.

| Pas | Document | Stoc disponibil | De livrat | De facturat | Proprie | Rezervată |
|---|---|--:|--:|--:|--:|--:|
| 4 | Comandă de vânzare pentru 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Notă de livrare pentru 8, legată de comandă | 12 | 0 | 8 | 20 | 0 |
| 6 | Factură de vânzare pentru 8 | 12 | 0 | 0 | 12 | 0 |

După pasul 5 scaunele au plecat, comanda nu mai rezervă nimic, iar dumneavoastră dețineți în continuare 20: cele opt din `Qty to invoice` sunt ale dumneavoastră până când le facturați.

## Detalierea cifrelor

Fiecare cantitate este un link.

| Faceți clic pe | Pentru a vedea |
|---|---|
| `Qty on hand` | Cantitatea din fiecare locație de inventar, apoi tranzacțiile |
| `Qty owned` | Fiecare tranzacție a articolului, cu un total cumulat |
| `Qty to deliver` | Care clienți așteaptă |
| `Qty to invoice` | Care clienți au bunuri pe care nu le-ați facturat |
| `Qty to receive` | Care furnizori mai au de livrat |
| `Qty awaiting invoice` | Care furnizori mai au să vă factureze |
| `Qty reserved` | Comenzile de vânzare |
| `Qty on order` | Comenzile de achiziție |

## Reaprovizionarea

Bifați `Reorder point` pe un articol și completați `Qty desired`. Adăugați în listă coloana `Qty to order`. Sortați după ea și aveți o listă de cumpărături care ține deja seama de marfa aflată pe drum și de marfa deja promisă.

## De ce funcționează așa

Trei alegeri din felul în care numără Manager merită cunoscute împreună cu motivele lor.

### O comandă are nevoie doar de una dintre cele două

Ar putea părea că o comandă ar trebui să rămână deschisă până când este și facturată, și livrată. Manager renunță la ea după prima dintre cele două, din următoarele motive:

- **Nu toată lumea folosește ambele documente.** Dacă bifați `Also acts as delivery note` sau nu urmăriți deloc livrările, o regulă care le-ar aștepta pe amândouă ar lăsa fiecare comandă deschisă pentru totdeauna.
- **Doar un singur document trebuie să fie legat de comandă.** A doua jumătate este găsită după client și articol, așa că este socotită chiar dacă nimeni nu a ales comanda pe ea.
- **Nu se pierde nimic.** Jumătatea care mai urmează nu este uitată, ci mutată: în `Qty to deliver` sau `Qty to invoice` pentru o vânzare, în `Qty to receive` sau `Qty awaiting invoice` pentru o cumpărare. Aceste cifre rămân până când se introduce al doilea document.

Așadar, o comandă răspunde la o singură întrebare: mai există pe ea ceva asupra căruia nu a acționat încă nimeni? Ce îi mai datorați unui client sau ce vă mai datorează un client este o întrebare despre client, iar Manager răspunde la ea acolo.

### Facturile și livrările se potrivesc pe articol, nu una câte una

Zece scaune de același fel sunt interschimbabile. Dacă i-ați livrat unui client 10 în trei drumuri și i le facturați o singură dată la sfârșitul lunii, nu contează care linie de factură acoperă care drum: 10 livrate și 10 facturate nu lasă nimic restant.

De aceea o factură de vânzare nu trebuie să își indice notele de livrare și de aceea facturarea în bloc a multor livrări mici funcționează fără pași suplimentari.

### Fiecare client și fiecare furnizor se numără separat

Bunurile pe care le datorați unui client nu sunt acoperite de bunurile pe care le-ați livrat altcuiva. Dacă cele două ar fi adunate, 10 scaune încă datorate unui client și 10 livrate altuia fără factură ar apărea ca nimic de făcut, când de fapt sunt două lucruri de făcut. Același lucru este valabil pentru furnizori.

## „Stoc disponibil” cu valoare negativă

Manager permite ca `Qty on hand` să coboare sub zero și o afișează cu roșu. Aceasta înseamnă că, potrivit celor introduse de dumneavoastră, a ieșit mai mult decât a intrat. Cauze obișnuite: o recipisă de bunuri care nu a fost introdusă, o cumpărare introdusă după vânzare sau o factură de achiziții fără `Also acts as goods receipt`. Vedeți [Probleme cu stocurile](/inventory/troubleshooting/).
