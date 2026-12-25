---
title: "Manager pentru contabili"
description: "Ce este diferit în Manager dacă știți deja contabilitatea în partidă dublă. Cartea mare, conturile de control, închiderea anului și lucrurile care vă vor surprinde."
sourceHash: "4dc3ee6ed1d7"
---
Dacă ați folosit alte programe de contabilitate, cea mai mare parte din Manager vi se va părea cunoscută. Câteva decizii de proiectare sunt însă destul de diferite încât merită să le știți înainte de a începe. Această pagină le enumeră și trimite la detalii.

## Cartea mare este dedusă, nu stocată

Manager stochează documente: chitanțe, plăți, facturi, fluturași de salariu, înregistrări în jurnal. Nu stochează înregistrări în cartea mare. Cartea mare este generată din documente ori de câte ori este nevoie de o cifră.

Consecințe:

- **Nu există pas de validare, nici loturi, nici stare „neînregistrat”.** Un document salvat se află în cartea mare.
- **Modificările reînregistrează trecutul.** Dacă schimbați o factură veche, contul din spatele unui articol de stoc, contul de control al unui client sau cota unui cod de taxă, cartea mare se schimbă pentru fiecare tranzacție afectată, la datele inițiale.
- **Ștergerea nu lasă nicio înregistrare de stornare.** Pista de audit este ecranul `History`, care consemnează fiecare creare, actualizare și ștergere cu valorile dinainte și de după, nu un lanț de stornări.
- **Integritatea perioadelor este treaba dumneavoastră.** Folosiți [data de blocare](/accountants/lock-date/) după ce o perioadă a fost raportată.

## Nu există închidere de an

Conturile de profit și pierdere nu se închid niciodată în capitalurile proprii. Fiecare înregistrare într-un cont de profit și pierdere este, în același moment, cuprinsă în `Retained earnings` din bilanț. Prin urmare, un bilanț la orice dată arată rezultatul reportat inclusiv rezultatul până la acea dată și este întotdeauna echilibrat.

Contul de profit și pierdere doar însumează conturile de venituri și de cheltuieli dintre două date. Un an nou pornește de la zero pentru că alegeți alte date. Vedeți [Închiderea anului](/accountants/year-end/).

## Evidențele analitice sunt conturi de control, în mod automat

Clienții, furnizorii, conturile bancare, angajații, articolele de stoc, mijloacele fixe, investițiile, conturile de capital și conturile speciale sunt evidențe analitice. Fiecare se totalizează într-un cont de control pe care Manager îl creează când se adaugă prima fișă: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` și așa mai departe.

- Nu puteți înregistra într-un cont de control fără să indicați contul analitic. O linie pe contul `Accounts receivable` cere clientul. Dacă lipsește contul analitic, suma ajunge în `Suspense`.
- Evidența analitică este întotdeauna în acord cu contul ei de control, pentru că sunt aceleași date.
- Puteți crea conturi de control suplimentare și le puteți atribui clienți, conturi bancare sau active individuale, de exemplu pentru a arăta un card de credit ca datorie. Vedeți [Conturi de control](/accountants/control-accounts/).

## Planul de conturi pornește aproape gol

Nu există un plan de conturi șablon și nici un câmp „tip” de cont. Natura unui cont rezultă din locul în care îl așezați: în partea de bilanț, sub `Assets`, `Liabilities` sau `Equity`, ori în partea de profit și pierdere, într-un grup de venituri sau de cheltuieli. Structura contului de profit și pierdere o construiți singur, cu grupuri și subtotaluri. Vedeți [Planul de conturi](/accountants/chart-of-accounts/).

Codurile de cont sunt opționale.

## Sume tranzitorii în loc de erori de validare

Manager preferă să salveze un document incomplet și să îl semnaleze, în loc să refuze salvarea. O linie fără cont, o înregistrare în jurnal neechilibrată sau un import bancar neîncadrat trimite suma neexplicată în `Suspense`, care apare în tabul `Summary` numai când are sold. Vedeți [Contul pentru sume tranzitorii](/accountants/suspense/).

## Contabilitate de angajamente, contabilitate de casă la cerere

Evidența se ține întotdeauna în contabilitate de angajamente. Contabilitatea de casă este o opțiune de raportare (`Accounting method`) a situațiilor financiare și a rapoartelor de taxe, calculată pe loc prin recunoașterea fiecărei facturi proporțional cu suma plătită. O singură evidență oferă ambele imagini. Vedeți [Profitul nu înseamnă bani în cont](/concepts/profit-vs-cash/).

## Plățile se alocă automat, dacă nu spuneți altfel

O chitanță înregistrată în `Accounts receivable` pentru un client, fără nicio factură selectată, se aplică facturilor acelui client, începând cu cea care are scadența cea mai veche. Același lucru este valabil pentru furnizori. Pentru a schimba alocarea, selectați o factură pe linie. Vedeți [Încasarea facturilor](/sales/getting-paid/).

## Valuta se reevaluează în rapoarte, niciodată prin înregistrare

Soldurile în valută (conturi bancare, clienți, furnizori, angajați, conturi speciale) sunt recalculate la cel mai recent curs de schimb de la data raportului sau dinaintea ei, de fiecare dată când se rulează un raport. Diferența merge în `Foreign exchange gains (losses)`. Nu înregistrați niciodată o notă de reevaluare. Sumele realizate și cele nerealizate nu sunt separate în contul de profit și pierdere; un raport separat arată partea realizată. Vedeți [Câștiguri și pierderi valutare](/currencies/gains-and-losses/).

## Stocuri: inventar permanent, cu un pas de calcul al costului pe care îl rulați dumneavoastră

Stocurile se țin după metoda inventarului permanent. Achizițiile debitează `Inventory on hand`. Vânzările înregistrează costul vânzărilor la data facturii, folosind un cost unitar datat. Aceste costuri unitare nu sunt întreținute automat: rulați `Inventory Cost Correction`, care calculează un cost mediu ponderat mobil din istoricul tranzacțiilor și le actualizează. Până atunci, vânzările unui articol fără cost unitar înregistrează un cost zero. Vedeți [Costul stocurilor](/inventory/costing/).

Cantitățile sunt urmărite în două dimensiuni, proprietatea și locul fizic, astfel încât bunurile facturate, dar nelivrate, să fie vizibile. Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

## Amortizarea se introduce, nu se planifică

Nu există o rulare automată a amortizării. Un raport de tip foaie de lucru calculează sumele după metoda degresivă și poate crea înregistrarea în locul dumneavoastră; orice altceva introduceți ca sumă. Vedeți [Mijloace fixe și amortizare](/assets/fixed-assets/).

## Soldurile inițiale nu au dată

Soldurile inițiale se introduc în `Settings` → `Starting Balances`. Ele se află înaintea oricărei tranzacții datate și fiecare se echilibrează prin `Retained earnings`, așa că nu există o notă de deschidere care trebuie echilibrată. Creanțele și datoriile se preiau ca facturi neplătite individuale. Vedeți [Solduri inițiale](/accountants/starting-balances/).

## Lucrul cu clienții

- Un client care folosește ediția desktop vă poate trimite un fișier cu o copie de siguranță. Îl importați, lucrați și trimiteți înapoi o copie de siguranță. Doar unul dintre dumneavoastră ar trebui să introducă date la un moment dat.
- În ediția server sau cloud, clientul vă adaugă ca utilizator. Vedeți [Utilizatori și permisiuni](/admin/users-and-permissions/).
- Modificările în lot se fac copiind o listă într-o foaie de calcul, editând-o și lipind-o înapoi. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).

## Referință rapidă

| Doriți să | Mergeți la |
|---|---|
| Vedeți balanța de verificare | `Reports` → `Trial Balance` |
| Vedeți cartea mare pentru un cont | Faceți clic pe soldul lui în `Summary` sau mergeți la `Reports` → `General Ledger Transactions` |
| Înregistrați o ajustare | `Journal Entries` |
| Vedeți ce înregistrează un document | [Ce înregistrează fiecare tranzacție](/reference/postings/) |
| Blocați o perioadă | `Settings` → `Lock Date` |
| Vedeți cine ce a modificat | `History`, în dreapta sus, în interiorul companiei |
