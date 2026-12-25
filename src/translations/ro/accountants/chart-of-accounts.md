---
title: "Planul de conturi"
description: "Cum vă construiți lista de conturi. Grupuri, subtotaluri, conturile pe care Manager le adaugă singur și felul în care structura determină rapoartele."
sourceHash: "ec0c81c82ef0"
---
Planul de conturi este lista conturilor în care sunt sortate tranzacțiile. În Manager el este și structura tabului `Summary`, a bilanțului și a contului de profit și pierdere: ordinea stabilită aici este ordinea în care sunt afișate.

Îl deschideți din `Settings` → `Chart of Accounts`.

## Două părți

Ecranul are două panouri.

| Panou | Conține | Butoane |
|---|---|---|
| `Balance Sheet` | Trei titluri fixe: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Grupurile și conturile dumneavoastră de venituri și de cheltuieli | `New Group`, `New Account`, `New Total` |

Fiecare rând are un buton `Edit` și săgeți pentru mutarea lui în sus sau în jos.

Nu există un „tip de cont” de ales. Un cont este un activ pentru că l-ați pus sub `Assets`. Este o cheltuială pentru că l-ați pus într-un grup de cheltuieli.

`Assets` și `Liabilities` nu pot fi redenumite. `Equity` poate fi: faceți clic pe `Edit` de lângă el pentru a-l numi, de exemplu, „Fondurile membrilor” pentru un club sau „Fonduri acumulate” pentru o organizație caritabilă.

## Planificați înainte de a construi

Planul de conturi hotărăște ce vă pot spune rapoartele, așa că acordați-i câteva minute înainte de a introduce tranzacții.

- **Porniți de la formularele pe care trebuie să le depuneți.** Dacă declarația fiscală cere separat cheltuielile cu autovehiculele și cele de deplasare, faceți conturi separate pentru ele. Este mult mai ușor să înregistrați în conturi care corespund formularului decât să împărțiți un cont la termenul-limită.
- **Gândiți-vă la ce veți dori să comparați.** Faceți câte un cont pentru fiecare cifră pe care vreți să o vedeți lună de lună sau an de an. Nu adunați detalii pe care nu le veți folosi niciodată.
- **Faceți conturi care durează.** Un cont care are tranzacții nu poate fi șters. „Evenimente” este un cont bun. „Cina caritabilă 2026” nu este: va apărea în situațiile dumneavoastră și peste ani. Folosiți un [proiect](/accountants/divisions-and-projects/) pentru lucrări punctuale și nu faceți niciodată câte un cont pentru fiecare client.
- **Notați ce unde se înregistrează.** Un rând pentru fiecare cont, care spune ce tranzacții îi aparțin, îl ajută pe cel care va ține evidența după dumneavoastră.

::: tip Încercați într-o companie de test
Creați o a doua companie, construiți acolo planul de conturi și introduceți câteva tranzacții tipice. Uitați-vă la `Summary` și la rapoarte. Este mai ușor să aruncați o companie de test decât să reorganizați o evidență reală.
:::

## Adăugați un cont de venituri sau de cheltuieli

1. În partea `Profit and Loss Statement` faceți clic pe `New Account`.
2. Completați formularul și faceți clic pe `Create`.

| Câmp | Ce face |
|---|---|
| `Name` | Cum se numește contul pe ecran și în rapoarte |
| `Code` | Opțional. Dacă folosiți coduri, contul apare în liste ca „Cod - Nume” |
| `Group` | Grupul în care se află. Un cont fără grup este afișat sub `Uncategorized` |
| `Cash Flow Statement` | Dacă mișcările se consideră activități de exploatare, de investiții sau de finanțare |
| `Autofill` → `Line description` | Textul pus pe o linie atunci când este ales acest cont |
| `Autofill` → `Tax Code` | Codul de taxă pus pe o linie atunci când este ales acest cont. Apare după ce aveți un cod de taxă |
| `Inactive` | Ascunde contul din liste fără să îi atingă istoricul |

::: tip Începeți cu puține conturi
Creați un cont atunci când ați vrea să îi vedeți totalul într-un raport. „Cheltuieli pentru automobile” este util. Un cont separat pentru fiecare vehicul rareori este: folosiți pentru asta [proiecte sau divizii](/accountants/divisions-and-projects/) ori un câmp personalizat.
:::

## Grupuri și totaluri în partea de profit și pierdere

Grupurile adună conturile sub un titlu cu subtotal. Când creați un grup, spuneți dacă este `Income group`, `Expense group` sau `Subgroup of` pentru un alt grup.

`New Total` adaugă între grupuri o linie de total cumulat. Așa obțineți o situație în mai multe trepte:

| Linie | Fel |
|---|---|
| Vânzări | Grup de venituri |
| Costul vânzărilor | Grup de cheltuieli |
| **Profit brut** | Total |
| Cheltuieli de exploatare | Grup de cheltuieli |
| **Profit din exploatare** | Total |
| Alte venituri | Grup de venituri |
| Cheltuieli financiare | Grup de cheltuieli |
| **Profit (pierdere) net (ă)** | Totalul final, prezent întotdeauna. Îl puteți redenumi |

## Adăugați un cont de bilanț

Faceți clic pe `New Account` în partea `Balance Sheet`. Câmpurile sunt aceleași. Folosiți conturi de bilanț proprii pentru lucrurile pentru care Manager nu are o funcție dedicată, cum ar fi un împrumut, cheltuieli în avans, cheltuieli angajate sau o garanție plătită.

Folosiți `New Group` pentru a face titluri precum „Active circulante” și „Active imobilizate”. Grupurile pot sta în interiorul altor grupuri.

Înainte de a crea un cont de bilanț, verificați dacă Manager nu are deja o funcție pentru el:

| Pentru | Folosiți aceasta în locul unui cont simplu |
|---|---|
| Conturi bancare, numerar, carduri de credit | Tabul `Bank and Cash Accounts` |
| Banii pe care vi-i datorează clienții | `Customers` și `Sales Invoices` |
| Banii pe care îi datorați furnizorilor | `Suppliers` și `Purchase Invoices` |
| Echipamente și vehicule | `Fixed Assets` |
| Marfă | `Inventory Items` |
| Aporturile și retragerile proprietarilor | `Capital Accounts` |
| Multe împrumuturi sau garanții de același fel | `Special Accounts` |
| Salarii datorate personalului | `Employees` și `Payslips` |

Fiecare dintre acestea ține un sold pentru fiecare cont bancar, client, activ sau persoană, ceea ce un cont simplu nu poate face.

::: warning Nu vă faceți propriul cont de creanțe
Dacă creați un cont simplu cu numele „Creanțe”, Manager nu poate lega facturile de vânzare de clienți, nu poate arăta vechimea sumelor datorate și nu poate aplica un avans sau o plată în plus unei facturi. Același lucru este valabil pentru un cont „Datorii furnizori” făcut de dumneavoastră. Adăugați un client sau un furnizor și apare contul adevărat.
:::

## Conturile pe care Manager le adaugă pentru dumneavoastră

Când începeți să folosiți o funcție, conturile de care are nevoie apar în planul de conturi. Le puteți redenumi, le puteți da un cod și le puteți muta în alt grup. Nu le puteți șterge cât timp funcția este folosită. Un cont predefinit redenumit își arată în continuare pe acest ecran numele inițial, tăiat, lângă cel nou, așa că puteți ști oricând ce este. Exemple:

| Cont | Apare când |
|---|---|
| `Retained earnings` | Întotdeauna |
| `Cash & cash equivalents` | Adăugați un cont bancar sau de numerar |
| `Accounts receivable` | Adăugați un client |
| `Accounts payable` | Adăugați un furnizor |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Adăugați un articol de stoc |
| `Tax payable` | Adăugați un cod de taxă cu o cotă |
| `Employee clearing account` | Adăugați un angajat |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Adăugați un mijloc fix |
| `Capital Accounts` | Adăugați un cont de capital |
| `Foreign exchange gains (losses)` | Adăugați o valută străină |

Lista completă se află în [Conturi predefinite](/reference/built-in-accounts/).

::: tip Aranjați din timp conturile predefinite
Un cont predefinit apare numai după ce funcția lui are o fișă. Pentru a-l așeza, redenumi și codifica înainte de a începe, adăugați acum o fișă: un cont bancar, un client, un mijloc fix. Contul apare și îl puteți aranja.
:::

## Puneți lucrurile în ordine

Folosiți săgețile de pe fiecare rând pentru a muta conturile și grupurile. Ordinea de aici este ordinea din `Summary` și din situațiile financiare. Practica obișnuită este ca activele să fie așezate de la cele mai lichide la cele mai puțin lichide (bancă, creanțe, stocuri, mijloace fixe), iar datoriile de la cea mai apropiată la cea mai îndepărtată scadență.

## Modificarea ulterioară a planului de conturi

- **Redenumirea sau mutarea** unui cont este sigură oricând. Rapoartele pentru perioadele anterioare folosesc noul nume și noul loc, deoarece cartea mare este recalculată de fiecare dată.
- **Comasarea** a două conturi: nu există un buton de comasare. Folosiți `Batch Recode` în taburile care conțin tranzacții, sau o căutare cu recodificare, pentru a muta tranzacțiile dintr-un cont în celălalt, apoi ștergeți contul rămas gol. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).
- **Ștergerea** unui cont funcționează numai când nimic nu îl folosește. Altfel, marcați-l `Inactive`.

## Planuri de conturi gata făcute

Dacă preferați să nu porniți de la zero, uitați-vă la `Extensions` din bara de sus. Există un constructor de planuri de conturi, iar unele pachete de țară includ un plan de conturi. Vedeți [Extensii](/customize/extensions/).
