---
title: "Contul pentru sume tranzitorii"
description: "Ce este contul pentru sume tranzitorii, ce anume trimite sume în el și cum îl goliți."
sourceHash: "a7119c5a9774"
---
`Suspense` este locul în care Manager pune o sumă atunci când nu știe unde îi este locul. El vă permite să salvați lucrul neterminat fără ca evidența să se dezechilibreze.

Apare în tabul `Summary`, sub `Equity`, numai când are sold. **O evidență încheiată nu are nicio linie de sume tranzitorii.**

Nu puteți crea, redenumi, muta sau șterge `Suspense`, iar el nu figurează în planul de conturi. Oriunde un formular arată cu gri `Suspense` într-un câmp de cont gol, acolo va merge suma până când alegeți ceva.

## Ce trimite sume în contul pentru sume tranzitorii

| Cauză | Cum o remediați |
|---|---|
| O linie de pe o chitanță, o plată sau o factură nu are nici `Account`, nici `Item` | Deschideți documentul și alegeți contul |
| Tranzacții bancare importate care nu sunt încă încadrate | Încadrați-le: vedeți [Importul extraselor bancare](/banking/import-bank-statements/) |
| O linie folosește un cont de control, dar lipsește contul analitic, de exemplu `Accounts receivable` fără client sau `Fixed assets, at cost` fără activ | Alegeți clientul, furnizorul, activul, angajatul sau alt cont analitic |
| O înregistrare în jurnal ale cărei debite și credite diferă | Corectați înregistrarea |
| O chitanță sau o plată cu `Fixed total` bifat, la care liniile nu dau prin însumare totalul | Corectați liniile sau totalul |
| O chitanță sau o plată fără niciun cont bancar ales | Alegeți contul |
| Un articol din afara stocului care nu are cont stabilit | Stabiliți contul pe articol, în `Settings` → `Non-inventory Items` |
| Un element de fluturaș de salariu care nu are cont stabilit | Stabiliți contul în `Settings` → `Payslip Items` |
| Un decont de cheltuieli fără nimic ales în `Paid by` | Deschideți decontul și alegeți cine a plătit |

## Golirea lui

1. În tabul `Summary`, faceți clic pe soldul `Suspense`.
2. Manager afișează fiecare tranzacție care contribuie la el.
3. Deschideți-le pe fiecare cu `Edit` și completați-le.

Când este corectată și ultima, linia dispare.

::: warning Nu goliți contul pentru sume tranzitorii cu o înregistrare în jurnal
O înregistrare în jurnal care mută soldul în altă parte face ca linia să dispară și lasă fiecare tranzacție defectuoasă așa cum era. Atunci atât bilanțul, cât și contul de profit și pierdere sunt greșite, iar problemele sunt mult mai greu de găsit. Corectați tranzacțiile înseși.
:::

::: tip Multe deodată
Dacă zeci de tranzacții se află în contul pentru sume tranzitorii din același motiv, de exemplu sute de linii bancare importate, nu le corectați una câte una. Folosiți [reguli bancare](/banking/bank-rules/) pentru liniile importate sau `Batch Update` pentru orice altceva. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).
:::

## Ar trebui vreodată să înregistrez intenționat în contul pentru sume tranzitorii?

Uneori, pentru scurt timp. Dacă sosesc bani și nu știți încă pentru ce sunt, este mai bine să îi înregistrați fără cont decât să ghiciți: vor sta în `Suspense`, unde nu îi puteți uita. Reveniți și corectați după ce aflați.

Nu îl folosiți ca loc permanent pentru nimic și goliți-l înainte de a întocmi rapoarte pentru o declarație fiscală sau pentru contabilul dumneavoastră.
