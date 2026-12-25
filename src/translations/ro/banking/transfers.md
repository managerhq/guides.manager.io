---
title: "Transferuri între conturi"
description: "Mutați bani între propriile conturi bancare și de numerar fără ca mișcarea să arate ca un venit sau ca o cheltuială."
sourceHash: "5e8de1d3eefe"
---
Când mutați bani dintr-un cont al dumneavoastră în altul, firma nu devine nici mai bogată, nici mai săracă. Mișcarea nu trebuie să apară ca venit într-un cont și ca cheltuială în celălalt. Manager are un document pentru aceasta: transferul între conturi.

Transferuri obișnuite:

- Depunerea la bancă a numerarului din casă
- Alimentarea casei pentru cheltuieli mărunte
- Mutarea banilor într-un cont de economii
- Achitarea unui card de credit
- Mutarea fondurilor între un cont în valută și contul principal

## Înregistrați un transfer

Activați `Inter Account Transfers` cu `Customize`. Deschideți tabul și faceți clic pe `New Inter Account Transfer`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Ziua în care s-au mișcat banii |
| `Reference` | Opțional |
| `Description` | Opțional |
| `Paid from` | Contul din care au ieșit banii |
| `Amount` | Cât |
| `Received in` | Contul în care au intrat banii |

Dacă oricare dintre conturi poate avea tranzacții în așteptare, fiecare parte are propriul câmp `Cleared`, pentru că banii pot ieși dintr-o bancă luni și pot ajunge în cealaltă miercuri.

Faceți clic pe `Create`. Un cont scade, iar celălalt crește cu aceeași sumă.

Un transfer nu apare în taburile `Receipts` sau `Payments`. Îl vedeți în tabul `Inter Account Transfers` și în tranzacțiile fiecăruia dintre cele două conturi.

Înregistrarea unui transfer nu mută niciun ban. Tot trebuie să faceți transferul la bancă sau să duceți numerarul.

## Transferuri între valute

Dacă cele două conturi sunt în valute diferite, lângă `Received in` apare un al doilea câmp `Amount`. Introduceți cât a ieșit din primul cont și cât a ajuns în al doilea. Cursul de schimb pe care vi l-a dat banca rezultă din cele două sume.

Dacă ambele conturi sunt în valute străine, diferite una de alta, apare și un câmp `Exchange rate`, pentru ca Manager să poată evalua transferul în valuta dumneavoastră de referință. Vedeți [Tranzacții în valută](/currencies/transactions/).

## Transferurile și extrasele bancare importate

Când importați extrase pentru ambele conturi, un transfer apare de două ori: ca plată pe extrasul unui cont și ca chitanță pe al celuilalt. Dacă ați categoriza una drept cheltuială și cealaltă drept venit, amândouă ar fi greșite.

Categorizați-le pe amândouă pe contul `Inter Account Transfers` și, la fiecare, alegeți celălalt cont bancar:

| Rândul importat | Cont | Apoi alegeți |
|---|---|---|
| Plată de 2,000 din contul principal | `Inter Account Transfers` | Contul de economii |
| Chitanță de 2,000 în contul de economii | `Inter Account Transfers` | Contul principal |

Cele două se anulează reciproc. `Inter Account Transfers` este un cont de decontare: banii trec prin el, iar la final soldul lui trebuie să fie zero.

Dacă importați extrase numai pentru unul dintre cele două conturi, înregistrați în schimb transferul de mână, ca transfer între conturi, și săriți peste rândul importat; altfel celălalt cont nu își va primi niciodată partea.

::: warning Un sold pe Transfer între conturi
Dacă `Inter Account Transfers` arată un sold în tabul `Summary`, lipsește o parte a unui transfer: o plată a fost categorizată acolo, iar chitanța corespunzătoare nu, sau sumele diferă. Faceți clic pe sold pentru a vedea tranzacțiile și a o găsi pe cea fără pereche.
:::

O [regulă bancară](/banking/bank-rules/) poate face acest lucru în locul dumneavoastră. De exemplu: descrierea conține `TRANSFER TO SAVINGS`, contul `Inter Account Transfers`.
