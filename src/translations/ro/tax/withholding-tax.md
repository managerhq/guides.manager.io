---
title: "Impozit cu reținere la sursă"
description: "Când clienții trebuie să rețină o parte din ceea ce vă datorează și să o plătească statului sau când dumneavoastră trebuie să faceți același lucru cu furnizorii."
sourceHash: "342a3184fd9f"
---
În unele țări, cel care plătește o factură trebuie să rețină un procent și să îl plătească autorității fiscale în numele furnizorului. Furnizorul încasează mai puțini bani și primește un certificat cu care își poate deduce impozitul din propriile obligații fiscale.

Este altceva decât taxa pe vânzări, TVA sau GST, care se tratează cu [coduri de taxă](/tax/tax-codes/). Dacă impozitul cu reținere la sursă nu există acolo unde vă aflați, săriți peste această pagină.

Este altceva și decât impozitul reținut din salariile angajaților, care este o reținere pe [fluturașul de salariu](/payroll/payslips/).

Manager tratează ambele sensuri.

| Sens | Cine reține | Setare |
|---|---|---|
| De încasat | Clienții dumneavoastră rețin din ceea ce vă plătesc | `Withholding tax receivable` |
| De plată | Dumneavoastră rețineți din ceea ce plătiți furnizorilor | `Withholding tax payable` |

## Activare

Mergeți la `Settings` → `Withholding tax` și bifați una dintre opțiuni sau pe amândouă. Fiecare adaugă contul său de bilanț și o casetă de bifat `Withholding tax` pe facturi.

Impozitul cu reținere la sursă se înregistrează numai pe facturi. O chitanță sau o plată nu are o astfel de casetă, așa că o vânzare cu reținere trebuie introdusă ca factură de vânzare, chiar dacă este plătită pe loc.

## Când clienții vă rețin impozit

### Pe factură

Pe o factură de vânzare bifați `Withholding tax` și completați câmpul `Rate` cu un procent sau câmpul `Amount` cu o sumă.

Procentul din câmpul `Rate` se aplică la totalul facturii, inclusiv la orice taxă pe vânzări, TVA sau GST de pe ea. Dacă regula dumneavoastră este alta, de exemplu un procent din suma fără taxă sau cote diferite pentru linii diferite, calculați singur cifra și introduceți-o în câmpul `Amount`.

Totalul facturii rămâne neschimbat. Partea reținută este scoasă din ceea ce vă datorează clientul și mutată într-un sold separat, ținut tot pe fiecare client: `Withholding tax receivable`.

::: example
Factură de 1,000. Clientul trebuie să rețină 10%.

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe (client) | 900.00 | |
| Impozit cu reținere la sursă de încasat (client) | 100.00 | |
| Vânzări | | 1,000.00 |

Clientul vă plătește 900, iar factura este achitată integral.
:::

Tabul `Customers` are o coloană `Withholding tax receivable`, care arată cât a reținut fiecare client fără să fi adus încă certificatul.

O [notă de credit](/sales/credit-notes/) are aceeași casetă de bifat `Withholding tax`. Folosiți-o atunci când stornați printr-o notă de credit o factură la care s-a reținut impozit, pentru ca și suma reținută să fie redusă.

### Când sosește certificatul

Clientul vă dă un certificat care dovedește că a plătit cei 100 autorității fiscale.

Cea mai rapidă cale este din tabul `Customers`: faceți clic pe cifra clientului din coloana `Withholding tax receivable`, apoi pe `New Receipt`. Clientul este deja completat. Completați câmpurile `Date`, `Amount` și `Description`, în acesta din urmă trecând, de exemplu, numărul certificatului.

Sau activați tabul `Withholding Tax Receipts` cu `Customize` și faceți clic pe `New Withholding Tax Receipt`. Tabul afișează toate certificatele pe care le-ați înregistrat.

| Cont | Debit | Credit |
|---|--:|--:|
| Impozit cu reținere la sursă | 100.00 | |
| Impozit cu reținere la sursă de încasat (client) | | 100.00 |

`Withholding tax` este un activ: impozit deja plătit în numele dumneavoastră, pe care îl puteți scădea din propria obligație fiscală. Contul apare după ce ați înregistrat prima chitanță de reținere la sursă.

### Când folosiți creditul fiscal în declarația fiscală

Creditul fiscal se solicită prin declarația fiscală, nu în Manager. După aceea, închideți suma pe care ați solicitat-o printr-o [înregistrare în jurnal](/accountants/journal-entries/) care creditează `Withholding tax`. Ce debitați depinde de impozitul cui a fost plătit:

| Impozitul este | Debitați |
|---|---|
| Un impozit al afacerii, cum ar fi impozitul pe profit al societății | Contul de cheltuieli cu impozitul sau contul de datorii fiscale pe care îl reduce |
| Impozitul pe venit personal al proprietarului, ca la o persoană fizică autorizată sau la o asociere | Contul de capital al proprietarului, ca retrageri |

| Cont | Debit | Credit |
|---|--:|--:|
| Cheltuieli cu impozitul pe profit | 100.00 | |
| Impozit cu reținere la sursă | | 100.00 |

Contabilul dumneavoastră vă va spune care variantă se aplică.

## Când rețineți impozit furnizorilor

### Pe factura de achiziții

Introduceți factura de achiziții la costul ei întreg, cu conturile și codurile de taxă obișnuite. Apoi bifați `Withholding tax` și introduceți procentul sau suma. Reținerea nu este o cheltuială a dumneavoastră: cheltuiala rămâne la suma întreagă și scade numai ceea ce îi datorați furnizorului.

::: example
Factura unui furnizor, de 2,000. Trebuie să rețineți 5%.

| Cont | Debit | Credit |
|---|--:|--:|
| Onorarii de consultanță | 2,000.00 | |
| Datorii furnizori (furnizor) | | 1,900.00 |
| Taxă reținută de plată (furnizor) | | 100.00 |

Îi plătiți furnizorului 1,900.
:::

Tabul `Suppliers` are o coloană `Withholding tax payable`.

### Plata către autoritatea fiscală

În tabul `Suppliers`, faceți clic pe cifra furnizorului din coloana `Withholding tax payable`, apoi pe `New Payment`. Plata se deschide cu o linie pentru `Withholding tax payable`, având furnizorul și suma datorată deja completate. Alegeți contul bancar și salvați.

Puteți porni și din `Payments`: pe linie alegeți contul `Withholding tax payable`, apoi furnizorul.

| Cont | Debit | Credit |
|---|--:|--:|
| Taxă reținută de plată (furnizor) | 100.00 | |
| Numerar și asimilate | | 100.00 |

Aceasta nu schimbă ceea ce îi datorați furnizorului. Plătiți-i restul de 1,900 ca de obicei.

Dacă trebuie să le dați furnizorilor un certificat sau să îi enumerați într-o declarație, ecranul din spatele fiecărei cifre din coloana `Withholding tax payable` afișează toate sumele reținute și plătite pentru acel furnizor.

## Ce trebuie verificat pe plan local

Cotele, plățile care intră sub incidența reținerii, aplicarea procentului înainte sau după taxa pe vânzări și felul în care arată certificatele depind, toate, de țara dumneavoastră. Întrebați-vă contabilul sau autoritatea fiscală și completați câmpul `Amount` în locul câmpului `Rate` atunci când calculul nu este un simplu procent din factură.
