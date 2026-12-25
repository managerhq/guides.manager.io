---
title: "Conturi predefinite"
description: "Referință: fiecare cont pe care Manager îl creează singur, unde se află, ce îl face să apară și la ce servește."
sourceHash: "1efad2ad0ded"
---
Manager adaugă conturi în [planul de conturi](/accountants/chart-of-accounts/) pe măsură ce începeți să folosiți funcții. Le puteți redenumi, le puteți da un cod și le puteți muta în alt grup. Nu le puteți șterge cât timp funcția care are nevoie de ele este folosită. Ele dispar când funcția nu mai este folosită.

## Bilanț: active

| Cont | Apare când | Conține |
|---|---|---|
| `Cash & cash equivalents` | Adăugați un cont bancar sau de numerar | Totalul tuturor conturilor bancare și de numerar |
| `Accounts receivable` | Adăugați un client | Ce vă datorează clienții |
| `Inventory on hand` | Adăugați un articol de stoc | Costul stocului pe care îl dețineți |
| `Negative inventory clearing` | Adăugați un articol de stoc | Costul aferent articolelor a căror cantitate deținută este zero sau negativă. În mod normal este gol |
| `Fixed assets, at cost` | Adăugați un mijloc fix | Cât ați plătit pentru mijloacele fixe |
| `Fixed assets, accumulated depreciation` | Adăugați un mijloc fix | Amortizarea înregistrată până la zi (o sumă negativă) |
| `Intangible assets, at cost` | Adăugați un activ intangibil | Cât ați plătit pentru activele intangibile |
| `Intangible assets, accumulated amortization` | Adăugați un activ intangibil | Amortizarea înregistrată până la zi |
| `Investments` | Adăugați o investiție | Investițiile la valoarea de piață |
| `Special Accounts` | Adăugați un cont special | Totalul conturilor speciale aflate pe contul de control implicit |
| `Billable time` | Înregistrați timp facturabil | Munca prestată și încă nefacturată |
| `Billable expenses` | Activați cheltuielile facturabile | Costurile care urmează să fie refacturate clienților |
| `Withholding tax receivable` | Îl activați din `Settings` → `Withholding tax` | Impozitul reținut de clienți, pentru care așteptați certificatele |
| `Withholding tax` | Înregistrați o chitanță de reținere la sursă | Impozitul reținut la sursă și certificat, pe care îl puteți recupera |

## Bilanț: datorii

| Cont | Apare când | Conține |
|---|---|---|
| `Accounts payable` | Adăugați un furnizor | Ce le datorați furnizorilor |
| `Tax payable` | Adăugați un cod de taxă cu o cotă, pe contul implicit | Taxa colectată minus taxa plătită: ce datorați autorității fiscale |
| `Employee clearing account` | Adăugați un angajat | Ce le datorați angajaților sau ce vă datorează ei |
| `Expense claims` | Adăugați un plătitor de cheltuieli | Ce le datorați persoanelor care au plătit cheltuieli ale companiei |
| `Withholding tax payable` | Îl activați din `Settings` → `Withholding tax` | Impozitul pe care l-ați reținut de la furnizori și îl datorați autorității fiscale |
| `Interdivisional loan` | Adăugați o divizie | Ce își datorează diviziile între ele. La nivelul companiei, soldul este zero |

## Bilanț: capitaluri proprii

| Cont | Apare când | Conține |
|---|---|---|
| `Retained earnings` | Întotdeauna | Tot profitul și toată pierderea până la zi, plus contrapartidele soldurilor inițiale și înregistrările directe |
| `Capital Accounts` | Adăugați un cont de capital | Participațiile proprietarilor |
| `Inter Account Transfers` | Adăugați un cont bancar sau de numerar | Un cont de decontare pentru transferurile înregistrate ca plăți și chitanțe separate. Ar trebui să fie zero |
| `Suspense` | Întotdeauna, dar este afișat numai când are sold | Sumele pe care Manager nu le-a putut încadra. Ar trebui să fie zero |

## Profit și pierdere: venituri

| Cont | Apare când | Conține |
|---|---|---|
| `Inventory - sales` | Adăugați un articol de stoc | Vânzările de articole de stoc |
| `Billable time - invoiced` | Înregistrați timp facturabil | Timpul facturat |
| `Billable time - movement` | Înregistrați timp facturabil | Timpul înregistrat minus timpul facturat sau anulat |
| `Billable expenses - invoiced` | Activați cheltuielile facturabile | Cheltuielile refacturate |
| `Late payment fees` | Înregistrați o penalitate de întârziere la plată | Penalitățile percepute clienților |
| `Investment gains (losses)` | Adăugați o investiție | Variația valorii de piață a investițiilor |

## Profit și pierdere: cheltuieli

| Cont | Apare când | Conține |
|---|---|---|
| `Inventory - cost` | Adăugați un articol de stoc | Costul articolelor de stoc vândute |
| Vânzări stocuri | Înregistrați o scoatere din gestiune a stocului | Costul stocului scos din gestiune |
| `Billable expenses - cost` | Activați cheltuielile facturabile | Costul cheltuielilor refacturate |
| `Fixed assets - depreciation` | Adăugați un mijloc fix | Amortizarea perioadei |
| `Fixed assets - loss on disposal` | Scoateți din evidență un mijloc fix | Valoarea contabilă a mijloacelor fixe scoase din evidență, minus încasările din vânzare |
| `Intangible assets - amortization` | Adăugați un activ intangibil | Amortizarea perioadei |
| `Intangible assets - loss on disposal` | Scoateți din evidență un activ intangibil | Valoarea contabilă a activelor intangibile scoase din evidență, minus încasările din vânzare |
| `Foreign exchange gains (losses)` | Adăugați o valută străină | Câștigurile și pierderile din diferențe de curs, realizate și nerealizate |
| `Rounding expense` | Folosiți `Rounding` pe o factură de vânzare | Diferențele din rotunjire |

## Conturile de control și versiunile lor personalizate

Multe dintre conturile de bilanț de mai sus sunt conturi de control: un singur rând care totalizează o evidență analitică. Puteți crea mai multe din fiecare fel din `Settings` → `Control Accounts` și le puteți atribui înregistrări. Când nimic nu mai folosește contul implicit, acesta dispare. Vedeți [Conturi de control](/accountants/control-accounts/).

## Conturile pe care le creați dumneavoastră

Toate celelalte: conturile de vânzări pentru servicii, fiecare cheltuială obișnuită, împrumuturile, capitalul social, angajamentele și cheltuielile în avans. Vedeți [Planul de conturi](/accountants/chart-of-accounts/).
