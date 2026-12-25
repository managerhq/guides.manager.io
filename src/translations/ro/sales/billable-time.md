---
title: "Timp facturabil și cheltuieli facturabile"
navTitle: "Timp și cheltuieli facturabile"
description: "Înregistrați pe parcurs orele lucrate și costurile plătite în numele unui client și facturați-le mai târziu dintr-un singur pas."
sourceHash: "ae06c467bf8b"
---
Dacă taxați la oră sau plătiți costuri pentru un client și i le refacturați, aveți nevoie de un loc în care să strângeți aceste sume până la facturare. Manager are câte unul pentru fiecare.

## Timp facturabil

### Configurați-l

Activați `Billable Time` (așa numește Manager pe ecran timpul facturabil) din `Customize`. Dacă un client are un tarif orar obișnuit, introduceți-l în fișa clientului, la `Autofill` → `Billable Time` → `Hourly rate`.

### Înregistrați timpul

Deschideți `Billable Time` și faceți clic pe `New Billable Time`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Ziua în care s-a efectuat lucrarea |
| `Customer` | Pentru cine a fost |
| `Description` | Ce s-a făcut. Acesta devine textul de pe linia facturii |
| `Hourly rate` | Se completează din fișa clientului |
| `Hours`, `Minutes` | Timpul petrecut |
| `Status` | Pornește ca `Uninvoiced`. Nu îl modificați: facturarea îl schimbă în locul dumneavoastră |

Timpul facturabil este o evidență a muncii care urmează să fie taxată. Nu este un sistem de pontaj: nu are ore de început și de sfârșit și nu alimentează fluturașii de salariu.

Pentru a consemna cine a efectuat lucrarea sau ce fel de lucrare a fost, adăugați [câmpuri personalizate](/customize/custom-fields/) la timpul facturabil, de exemplu numele unui angajat sau o listă cu tipuri de servicii. Ele pot apărea drept coloane în tab, unde puteți căuta și sorta după ele.

### Facturați-l

1. Deschideți tabul `Customers`. Coloana `Uninvoiced` arată, pentru fiecare client, valoarea timpului nefacturat încă.
2. Faceți clic pe sumă. Manager afișează înregistrările.
3. Bifați-le pe cele de facturat și faceți clic pe `New Sales Invoice`.

Manager creează o factură cu câte o linie pentru fiecare înregistrare și trece acele înregistrări în starea `Invoiced`. Fiecare înregistrare arată acum factura pe care a ajuns.

Factura este o factură obișnuită. Folosiți `Edit` pentru a adăuga alte linii, a schimba un preț sau a acorda o reducere înainte de a o trimite. Porniți de la lista `Uninvoiced` și adăugați celelalte linii după aceea: pe factură nu există niciun buton care să aducă timpul în ea.

### Când taxați mai puțin decât ați înregistrat

| Când | Ce faceți |
|---|---|
| Înainte de facturare, nu îl veți factura niciodată | Editați înregistrarea și setați `Status` la `Written-off` |
| Înainte de facturare, veți factura o parte din el | Editați înregistrarea și reduceți timpul sau tariful |
| În timpul facturării | Editați factura nouă și micșorați prețul sau introduceți un `Discount` pe linie |
| După facturare | O [notă de credit](/sales/credit-notes/) cu o linie către `Billable time - invoiced`, cu factura aleasă. Dacă pur și simplu clientul nu poate plăti, scoateți în schimb creanța din evidență: vedeți [Înregistrări în jurnal](/accountants/journal-entries/) |

### Stări

| Stare | Semnificație |
|---|---|
| `Uninvoiced` | Înregistrat și în așteptarea facturării |
| `Invoiced` | Se află pe o factură de vânzare |
| `Written-off` | Nu va fi facturat. Editați înregistrarea, setați starea și data la care ați renunțat la el |

### Ce efect are asupra conturilor dumneavoastră

::: accountant
Timpul facturabil este recunoscut ca venit atunci când se efectuează lucrarea, nu atunci când se facturează.

Când se introduce o înregistrare de 300:

| Cont | Debit | Credit |
|---|--:|--:|
| Perioada facturare (activ) | 300.00 | |
| Perioada facturare - rulaj (venituri) | | 300.00 |

Când se facturează, această înregistrare se stornează la data facturii, iar linia facturii creditează `Billable time - invoiced`:

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe | 300.00 | |
| Perioadă de facturare - facturat (venituri) | | 300.00 |
| Perioada facturare - rulaj (venituri) | 300.00 | |
| Perioada facturare (activ) | | 300.00 |

Venitul net pe cei doi pași este 300, recunoscut atunci când s-a efectuat lucrarea. `Billable time` din bilanț reprezintă lucrările dumneavoastră în curs, nefacturate. O scoatere din evidență stornează prima înregistrare la data scoaterii din evidență.

Dacă modificați prețul pe factură, se schimbă doar linia `Billable time - invoiced`. Stornarea este întotdeauna pentru cei 300 înregistrați. Facturați timpul la 250 și venitul ajunge la 250: cei 300 recunoscuți anterior, minus 300 stornați, plus 250 facturați.
:::

Pe scurt: timpul nefacturat apare ca activ în tabul `Summary` și contează deja ca venit.

`Reports` → `Billable Time Summary` prezintă totalurile pe clienți.

## Cheltuieli facturabile

O cheltuială facturabilă este un cost pe care îl plătiți pentru un client și pe care i-l veți refactura: un curier, o taxă de înregistrare, materiale pentru lucrarea lui.

### Configurați-le

Mergeți la `Settings` → `Billable Expenses` și bifați `Enabled`. Manager adaugă contul `Billable expenses`.

### Înregistrați o cheltuială

Când înregistrați plata, factura de achiziții sau decontul de cheltuieli pentru acel cost, alegeți pe linie contul `Billable expenses`, apoi alegeți `Customer`.

În acest moment costul nu este o cheltuială a dumneavoastră. Stă în bilanț ca o sumă de recuperat.

Puteți face același lucru pe o linie de înregistrare în jurnal. O [notă de debit](/purchases/debit-notes/) de la furnizor pentru un cost pe care l-ați făcut facturabil merge tot la `Billable expenses` și la același client. Apare ca o sumă negativă de transmis mai departe.

::: note Taxa aferentă costului
- **Taxă pe care o puteți recupera** (TVA sau GST la achizițiile dumneavoastră): folosiți codul de taxă pe linia de achiziție, ca de obicei. Taxa merge în contul dumneavoastră de taxe și numai costul net devine facturabil.
- **Taxă pe care nu o puteți recupera**: nu folosiți niciun cod de taxă și introduceți prețul întreg. Taxa face parte din costul pe care îl transmiteți mai departe.
:::

### Facturați-le

Cheltuiala apare în aceeași coloană `Uninvoiced` din tabul `Customers`, alături de timpul facturabil. Faceți clic pe sumă, bifați cheltuielile și faceți clic pe `New Sales Invoice`.

::: accountant
La facturare, linia facturii creditează `Billable expenses - invoiced` (venituri), iar costul inițial este trecut din activul `Billable expenses` în `Billable expenses - cost` (cheltuieli). Contul de profit și pierdere arată atunci refacturarea și costul ei pe rânduri separate.
:::

Dacă lista conține o sumă negativă provenită dintr-o notă de debit, bifați-o împreună cu costul la care se referă. Altfel îi facturați clientului costul întreg și păstrați creditul primit de la furnizor.

### Adaos și reducere

Linia facturii pornește de la cost. Modificați prețul pe factură dacă adăugați o marjă sau hotărâți să suportați o parte din cost. Se schimbă doar suma care merge la `Billable expenses - invoiced`. Suma trecută în `Billable expenses - cost` este întotdeauna cea pe care ați plătit-o, astfel încât diferența dintre cele două conturi este profitul sau pierderea dumneavoastră din refacturări.

::: example
Ați plătit 350 pentru materialele unui client și i le facturați la 400. `Billable expenses - invoiced` arată 400, `Billable expenses - cost` arată 350, iar profitul este 50.
:::

### Un cost pe care nu îl veți recupera

| Când | Ce faceți |
|---|---|
| Înainte de facturare | Editați plata sau factura de achiziții și schimbați contul de pe linie din `Billable expenses` într-un cont obișnuit de cheltuieli. Devine propria dumneavoastră cheltuială |
| În timpul facturării | Micșorați prețul sau introduceți un `Discount` pe linia facturii. O reducere de 100% înseamnă că suportați tot costul |
| După facturare | O [notă de credit](/sales/credit-notes/) cu o linie către `Billable expenses - invoiced`. Aceasta reduce ceea ce datorează clientul și lasă costul așa cum era. Pe o notă de credit nu puteți alege chiar contul `Billable expenses` |

### Trecerea manuală a unui cost pe o factură

Lista `Uninvoiced` este calea sigură. Dacă scrieți singur refacturarea pe o factură, alegeți pe linie contul `Billable expenses - invoiced`. Apoi spuneți-i lui Manager cărui cost îi corespunde:

- **Costul era deja înregistrat.** Editați plata sau factura de achiziții. Pe linia `Billable expenses`, schimbați `Invoice` din `Uninvoiced` în acea factură de vânzare.
- **Costul vine mai târziu.** Când îl înregistrați, alegeți `Billable expenses`, clientul și acea factură de vânzare la `Invoice`.

::: warning
Dacă săriți peste acest pas, costul rămâne în `Billable expenses` ca și cum ar mai fi de facturat. Atât activele, cât și profitul dumneavoastră sunt supraevaluate până când faceți legătura.
:::
