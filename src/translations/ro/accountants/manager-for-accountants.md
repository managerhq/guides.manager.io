---
title: "Manager pentru contabili"
description: "Ce este diferit în Manager dacă știți deja contabilitatea în partidă dublă și de ce este construit așa. Cartea mare, conturile de control, închiderea anului și altele."
sourceHash: "aa8c8382c328"
---
Dacă ați folosit alte programe de contabilitate, cea mai mare parte din Manager vi se va părea cunoscută. Câteva lucruri funcționează diferit, fiecare cu un motiv. Această pagină explică ce anume și ce câștigați de pe urma lor, spune deschis unde această concepție vă lasă dumneavoastră de lucru și trimite la detalii.

## Cartea mare este dedusă, nu stocată

Manager stochează documente: chitanțe, plăți, facturi, fluturași de salariu, înregistrări în jurnal. Nu stochează înregistrări în cartea mare. Cartea mare este generată din documente ori de câte ori este nevoie de o cifră, așa că între cartea mare și documente nu pot exista niciodată diferențe.

Ce câștigați:

- **Un document salvat se află în cartea mare.** Nu există pas de validare, nici loturi și nici stare „neînregistrat” de urmărit.
- **Corectați o greșeală acolo unde a fost făcută.** Corectați o factură veche, contul din spatele unui articol de stoc, contul de control al unui client sau cota unui cod de taxă, iar fiecare tranzacție afectată este corectă la data ei inițială. Nu există stornări și reînregistrări de explicat mai târziu.
- **Pista de audit este completă fără înregistrări de stornare.** Ecranul `History` consemnează fiecare creare, actualizare și ștergere cu valorile dinainte și de după.
- **Dumneavoastră hotărâți când o perioadă este definitivă.** Stabiliți [data de blocare](/accountants/lock-date/) după ce o perioadă a fost raportată și nimic de la acea dată sau dinaintea ei nu se mai poate schimba.

## Sfârșitul de an nu are nevoie de o înregistrare de închidere

Conturile de profit și pierdere nu se închid niciodată în capitalurile proprii, pentru că nu este nevoie. Fiecare înregistrare într-un cont de profit și pierdere este, în același moment, cuprinsă în `Retained earnings` din bilanț. Prin urmare, un bilanț la orice dată arată rezultatul reportat inclusiv rezultatul până la acea dată și este întotdeauna echilibrat.

Contul de profit și pierdere însumează conturile de venituri și de cheltuieli dintre oricare două date, așa că un an nou pornește de la zero pentru că alegeți alte date. Nu există o procedură de închidere de rulat și nimic de redeschis dacă o cifră din anul precedent trebuie corectată. Orice perioadă poate fi raportată în același fel: un exercițiu financiar, un an calendaristic sau ultimele douăsprezece luni. Vedeți [Închiderea anului](/accountants/year-end/).

## Evidențele analitice sunt conturi de control, în mod automat

Clienții, furnizorii, conturile bancare, angajații, articolele de stoc, mijloacele fixe, investițiile, conturile de capital și conturile speciale sunt evidențe analitice. Fiecare se totalizează într-un cont de control pe care Manager îl creează când se adaugă prima fișă: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` și așa mai departe.

- Nu puteți înregistra într-un cont de control fără să indicați contul analitic. O linie pe contul `Accounts receivable` cere clientul. Dacă lipsește contul analitic, suma ajunge în `Suspense`.
- Evidența analitică este întotdeauna în acord cu contul ei de control, pentru că sunt aceleași date.
- Puteți crea conturi de control suplimentare și le puteți atribui clienți, conturi bancare sau active individuale, de exemplu pentru a arăta un card de credit ca datorie. Vedeți [Conturi de control](/accountants/control-accounts/).

## Planul de conturi îl concepeți dumneavoastră

Planul de conturi nu are aproape nicio structură fixă. Structura contului de profit și pierdere o construiți singur, cu grupuri, grupuri imbricate și subtotaluri, așa că o situație în mai multe trepte, cu profit brut, profit din exploatare și orice alt subtotal pe care îl raportați, este o chestiune de aranjare. Nu există un câmp „tip” de cont: natura unui cont rezultă din locul în care îl așezați, în partea de bilanț, sub `Assets`, `Liabilities` sau `Equity`, ori în partea de profit și pierdere, într-un grup de venituri sau de cheltuieli. Prin urmare, tipul unui cont și locul lui în situații nu pot fi în dezacord.

Din același motiv nu există un plan de conturi șablon. O companie nouă pornește doar cu câteva conturi, iar conturile de control apar pe măsură ce sunt folosite funcțiile, așa că planul conține ce îi trebuie companiei, nu o listă implicită de curățat. Prețul este că prima configurare este o muncă pe care o faceți manual. Vedeți [Planul de conturi](/accountants/chart-of-accounts/).

Codurile de cont sunt opționale.

## Înregistrările incomplete sunt salvate și semnalate, nu refuzate

Manager salvează un document incomplet și îl semnalează, în loc să refuze salvarea. O linie fără cont, o înregistrare în jurnal neechilibrată sau un import bancar neîncadrat trimite suma neexplicată în `Suspense`. Munca nu se pierde niciodată pentru că lipsește un detaliu, evidența rămâne echilibrată și tot ce cere atenție se află într-un singur loc. `Suspense` apare în tabul `Summary` numai când are sold, așa că o evidență curată nu îl arată. Vedeți [Contul pentru sume tranzitorii](/accountants/suspense/).

## Contabilitate de angajamente, contabilitate de casă la cerere

Evidența se ține întotdeauna în contabilitate de angajamente. Contabilitatea de casă este o opțiune de raportare (`Accounting method`) a situațiilor financiare și a rapoartelor de taxe, calculată pe loc prin recunoașterea fiecărei facturi proporțional cu suma plătită. O singură evidență oferă ambele imagini. Vedeți [Profitul nu înseamnă bani în cont](/concepts/profit-vs-cash/).

## Plățile se alocă automat, dacă nu spuneți altfel

O chitanță înregistrată în `Accounts receivable` pentru un client, fără nicio factură selectată, se aplică facturilor acelui client, începând cu cea care are scadența cea mai veche. Același lucru este valabil pentru furnizori. Pentru a schimba alocarea, selectați o factură pe linie. Vedeți [Încasarea facturilor](/sales/getting-paid/).

## Valuta se reevaluează în rapoarte, niciodată prin înregistrare

Soldurile în valută (conturi bancare, clienți, furnizori, angajați, conturi speciale) sunt recalculate la cel mai recent curs de schimb de la data raportului sau dinaintea ei, de fiecare dată când se rulează un raport. Diferența merge în `Foreign exchange gains (losses)`. Prin urmare, un bilanț la orice dată este deja reevaluat: nu există nicio notă de reevaluare de înregistrat la sfârșitul lunii și niciuna de stornat în luna următoare.

Contul de profit și pierdere arată o singură cifră pentru diferențele de curs, realizate și nerealizate la un loc. Totalul se calculează repede. Defalcarea nu, pentru că presupune parcurgerea fiecărei tranzacții în valută din perioadă, așa că se calculează numai când o cereți, într-un raport separat. Astfel situațiile financiare rămân rapide, iar defalcarea rămâne o analiză a totalului, nu o înregistrare în evidența dumneavoastră. Vedeți [Câștiguri și pierderi valutare](/currencies/gains-and-losses/).

## Stocuri: inventar permanent, iar costurile se schimbă numai când hotărâți dumneavoastră

Stocurile se țin după metoda inventarului permanent. Achizițiile debitează `Inventory on hand`. Vânzările înregistrează costul vânzărilor la data facturii, folosind un cost unitar datat. Costurile unitare se actualizează când rulați `Inventory Cost Correction`, care calculează un cost mediu ponderat mobil din istoricul tranzacțiilor și vă arată ce propune să schimbe înainte de a se salva ceva.

Este un pas intenționat. Dacă costurile ar fi recalculate automat, o achiziție antedatată ar schimba pe nesimțite costul vânzărilor din lunile următoare, eventual în perioade pe care le-ați raportat deja. Multe sisteme evită acest lucru nerecalculând niciodată costurile după o înregistrare antedatată, ceea ce nu vă lasă nicio cale de a îndrepta o eroare reală. Manager vă permite să corectați retroactiv, dar numai când alegeți dumneavoastră și după ce ați văzut modificările. Deoarece costurile unitare sunt cifre stocate, evidența dumneavoastră nu se modifică nici doar pentru că o versiune nouă de Manager calculează costul altfel.

Ce vi se cere: rulați corecția regulat și înainte de raportare. Până atunci, vânzările unui articol fără cost unitar înregistrează un cost zero. Vedeți [Costul stocurilor](/inventory/costing/).

Cantitățile sunt urmărite în două dimensiuni, proprietatea și locul fizic, astfel încât bunurile facturate, dar nelivrate, să fie vizibile, la fel ca bunurile livrate, dar nefacturate.

Proprietatea urmează factura, nu mișcarea bunurilor. O factură de vânzare înregistrează vânzarea și costul vânzărilor. O notă de livrare nu înregistrează nimic. De aceea bunurile pe care le-ați livrat, dar nu le-ați facturat rămân în `Inventory on hand` și pentru ele nu se înregistrează încă niciun venit. Pe partea de achiziții, bunurile pe care le-ați recepționat, dar care nu v-au fost facturate nu se află în `Inventory on hand` și nu se înregistrează nicio datorie.

Este o simplificare deliberată. Un singur document hotărăște fiecare înregistrare, așa că o notă de livrare sau o recipisă de bunuri poate fi introdusă, modificată sau omisă fără a mișca soldul vreunui cont, iar o firmă care nu le folosește niciodată are totuși o contabilitate corectă.

Ce vi se cere: dacă o vânzare trebuie recunoscută atunci când pleacă bunurile, datați factura în acea zi. `Qty to invoice` (cantitatea de facturat) și `Qty awaiting invoice` arată ce s-a mișcat fără factură, astfel încât puteți verifica acest lucru înainte de raportare. Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

## Amortizarea se introduce, nu se planifică

Manager nu ține un plan de amortizare pentru fiecare activ și nu înregistrează amortizarea de la sine. Introduceți amortizarea fiecărei perioade, așa că în evidență nu ajunge nimic ce nu ați văzut. Un raport de tip foaie de lucru calculează sumele după metoda degresivă și poate crea înregistrarea în locul dumneavoastră; pentru orice altă metodă calculați suma și o introduceți. Cu multe active, este mai multă muncă decât o rulare planificată. Vedeți [Mijloace fixe și amortizare](/assets/fixed-assets/).

## Soldurile inițiale nu au dată

Soldurile inițiale se introduc în `Settings` → `Starting Balances`. Ele se află înaintea oricărei tranzacții datate și fiecare se echilibrează prin `Retained earnings`, așa că nu există o notă de deschidere care trebuie echilibrată și le puteți introduce secțiune cu secțiune, în orice ordine. Creanțele și datoriile se preiau ca facturi neplătite individuale. Vedeți [Solduri inițiale](/accountants/starting-balances/).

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
