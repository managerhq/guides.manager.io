---
title: "Liste și instrumente pentru operațiuni în lot"
description: "Alegeți coloanele, stabiliți valori implicite pentru înregistrările noi, exportați într-o foaie de calcul și creați, modificați sau ștergeți multe înregistrări deodată."
sourceHash: "38eaa623057d"
---
Patru butoane mici din dreapta jos a fiecărei liste fac multă treabă: `Edit columns`, `Form Defaults`, `Batch Operations` și `Copy to clipboard`.

## Editează coloanele

Fiecare listă poate afișa mult mai multe coloane decât arată la început.

1. Faceți clic pe `Edit columns`.
2. Bifați coloanele pe care doriți să le afișați. Trageți-le pentru a le schimba ordinea.
3. Faceți clic pe `Update`.

Câmpurile personalizate sunt oferite drept coloane. La fel și o coloană `Timestamp`, care arată când a fost modificată ultima dată fiecare înregistrare.

Alegerea este salvată pentru tabul respectiv.

## Căutare

Caseta `Search` ascunde rândurile care nu conțin ceea ce tastați. Caută în textul fiecărei coloane afișate: nume, referințe, descrieri, sume. Un rând de sub listă vă spune câte rânduri sunt ascunse și conține un link pentru anularea căutării.

Cum se face potrivirea:

- Tastați mai multe cuvinte pentru a restrânge rezultatul. Un rând trebuie să le conțină pe toate, în orice ordine: „bob ware” și „ware bob” găsesc amândouă „Bob's Hardware”.
- Se potrivesc și părți de cuvinte, iar majusculele și minusculele nu contează.
- Numerele și datele sunt potrivite ca text. „55” găsește factura 55, dar și un sold de 1,550.00.
- Ghilimelele nu au niciun rol special. Nu le folosiți.
- Se caută în toată lista, nu doar în pagina pe care vă aflați.
- Se caută numai în coloanele afișate. Pentru a căuta după altceva, adăugați mai întâi coloana respectivă cu `Edit columns`.
- Totalurile coloanelor, din partea de jos, se schimbă în totalul rândurilor găsite.

::: example
Un client întreabă despre ceva ce a cumpărat la începutul lui 2015. În `Sales Invoices`, căutați numele lui împreună cu „2015” pentru a vedea numai acele facturi.
:::

## Sortare

Faceți clic pe un cap de coloană pentru a sorta lista după acea coloană. Faceți clic din nou pentru a inversa ordinea.

Sortarea și căutarea funcționează împreună: sortați mai întâi și apoi căutați, sau invers, și amândouă rămân active. `Copy to clipboard` și operațiunile în lot folosesc lista așa cum ați restrâns-o.

## Parcurgerea înregistrărilor

Când deschideți o înregistrare cu `View` dintr-o listă, săgețile din dreapta sus a ecranului de vizualizare vă duc la prima, la precedenta, la următoarea și la ultima înregistrare din acea listă, fără să vă întoarceți la ea. Între săgeți vedeți unde vă aflați, de exemplu 5 / 51.

Săgețile urmează lista așa cum era când ați părăsit-o, inclusiv căutarea și ordinea de sortare. Căutați un client în `Sales Invoices`, deschideți prima factură și parcurgeți numai facturile acelui client.

Pentru filtre mai precise, folosiți o [interogare avansată](/reports/custom-reports/).

## Formularul implicit

`Form Defaults` stabilește cu ce pornește o înregistrare nouă din acel tab. Faceți clic pe el, completați formularul așa cum ar trebui să arate o înregistrare nouă și faceți clic pe `Update`. `Reset` șterge valorile implicite.

Cele mai utile valori implicite:

| Tab | Valoare implicită |
|---|---|
| `Sales Invoices` | `Automatic reference` bifată; termenul dumneavoastră obișnuit la `Due date`; un subsol cu detaliile de plată; `Also acts as delivery note`, dacă nu folosiți note de livrare |
| `Purchase Invoices` | `Also acts as goods receipt`, dacă nu folosiți recipise de bunuri |
| `Sales Quotes` | `Automatic reference`; numărul de zile la `Valid for` |
| `Receipts`, `Payments` | Contul dumneavoastră bancar principal |
| Orice document | O `Custom theme`; valori pentru câmpurile personalizate |

Valorile implicite afectează numai înregistrările noi. Pentru a le modifica pe cele existente, folosiți `Batch Update`.

De reținut:

- `Form Defaults` există atât la listele de înregistrări, cât și la documente: `Customers`, `Suppliers`, `Inventory Items` și așa mai departe.
- O dată calendaristică nu poate fi valoare implicită. Înregistrările noi pornesc cu data de astăzi.
- `Clone` și `Copy to` preiau conținutul documentului original, care ia astfel locul valorilor implicite.

### Numere de referință

Câmpul `Reference` de pe un document acceptă orice text: propriul număr, un număr de cec, numărul facturii furnizorului. Dacă bifați în schimb `Automatic reference`, Manager completează numărul atunci când faceți clic pe `Create`.

Numărul automat este cu unu mai mare decât cel mai mare număr deja folosit la acel tip de document. Pentru a-l găsi pe cel mai mare, Manager se uită numai la cifrele din fiecare referință existentă și ignoră literele și semnele de punctuație.

::: warning Prefixele și numerele automate nu se împacă
Dacă ultima dumneavoastră factură a fost tastată ca „INV2018-45”, Manager o citește drept 201845, iar următorul număr automat este 201846. Folosiți numere simple la orice tip de document pe care îl numerotați automat.
:::

Fiecare tip de document are propria serie. Puteți numerota automat facturile de vânzare și puteți tasta în continuare numerele furnizorilor pe facturile de achiziții.

Pentru a începe o serie de la un anumit număr, tastați acel număr pe primul document și bifați `Automatic reference` începând cu al doilea.

## Copiat in clipboard

`Copy to clipboard` copiază lista așa cum este afișată, cu coloanele, căutarea și sortarea dumneavoastră, pentru a o putea lipi într-o foaie de calcul. Așa se exportă din Manager. Funcționează la orice listă și la orice raport.

## Operațiuni în lot

Lista derulantă `Batch Operations` oferă:

| Operațiune | Ce face |
|---|---|
| `Batch Create` | Creează multe înregistrări din rândurile unei foi de calcul |
| `Batch Update` | Modifică multe înregistrări existente din rândurile unei foi de calcul |
| `Batch Recode` | Schimbă un câmp la aceeași valoare pe multe înregistrări. Pentru mutarea liniilor de chitanțe și plăți într-un alt cont, vedeți `Find & recode` în [Chitanțe și plăți](/banking/receipts-and-payments/) |
| `Batch Delete` | Șterge înregistrările pe care le bifați |
| `Batch View` | Afișează multe documente pe o singură pagină, pentru tipărire |

::: warning Faceți mai întâi o copie de siguranță
Operațiunile în lot modifică multe lucruri deodată și nu există o anulare dintr-un singur pas. Faceți o [copie de siguranță](/admin/backup/) înaintea unui lot mare.
:::

### Creare lot

Folosiți-o pentru a importa clienți, furnizori, articole de stoc, facturi inițiale sau orice altceva aveți într-o foaie de calcul.

1. În tab, alegeți `Batch Operations` → `Batch Create`.
2. Faceți clic pe `Copy to clipboard`. Astfel se copiază **capetele de coloană** pe care le așteaptă Manager.
3. Lipiți într-o foaie de calcul. Obțineți câte un cap de coloană pentru fiecare câmp.
4. Completați câte un rând pentru fiecare înregistrare. Lăsați goale coloanele de care nu aveți nevoie.
5. Selectați capetele de coloană și rândurile dumneavoastră, copiați-le și lipiți-le în caseta din Manager.
6. Faceți clic pe `Next`. Manager arată ce a înțeles.
7. Verificați, apoi faceți clic pe `Batch Create`.

Sfaturi:

- Acolo unde o coloană se referă la o altă înregistrare, cum ar fi clientul de pe o factură, puteți tasta **numele sau codul** înregistrării.
- Nu sunteți sigur ce așteaptă o coloană? Creați manual o înregistrare cu totul completat, apoi deschideți `Batch Update` și copiați-o de acolo. Acel rând este modelul dumneavoastră.
- Păstrați rândul cu capetele de coloană exact așa cum l-a dat Manager.
- Încercați mai întâi cu trei rânduri.
- Datele și numerele trebuie să fie în formatul stabilit în `Settings` → `Date & Number Format`.

### Actualizare lot

Același drum dus-întors, pornind de la datele existente.

1. Alegeți `Batch Update`. Restrângeți mai întâi lista cu `Search` sau cu o interogare avansată, dacă doriți numai anumite înregistrări.
2. `Copy to clipboard` copiază înregistrările cu toate câmpurile lor, inclusiv o coloană-cheie care identifică fiecare înregistrare.
3. Lipiți într-o foaie de calcul și modificați ce aveți nevoie. **Nu modificați și nu ștergeți coloana-cheie** și păstrați toate celelalte coloane, chiar și pe cele pe care nu le modificați. Puteți șterge rândurile pe care nu doriți să le modificați.
4. Copiați totul înapoi, `Next`, verificați, `Batch Update`.

Utilizări tipice: prețuri de vânzare noi pentru toate articolele; un cont de control pentru mulți clienți; bifarea opțiunii `Also acts as delivery note` pe toate facturile din trecut.

`Batch Update` nu poate adăuga înregistrări, deoarece un rând nou nu are cheie. Pentru acestea folosiți `Batch Create`.

### Recode în loturi

Stabilește un câmp la o singură valoare pe toate înregistrările pe care le selectați. Utilizare tipică: mutarea tranzacțiilor dintr-un cont în altul atunci când comasați două conturi.

### Ștergere lot

Bifați înregistrările și confirmați. Înregistrările protejate de [data de blocare](/accountants/lock-date/) și înregistrările de care depind alte înregistrări nu pot fi șterse.

Utilizări tipice: eliminarea unui extras bancar importat de două ori sau în contul greșit și curățarea înregistrărilor de probă. Folosiți mai întâi `Search`, astfel încât să fie afișate numai rândurile pe care intenționați să le ștergeți.

### Vizualizare lot

Afișează documentele selectate unul după altul pe o singură pagină. Tipăriți pagina pentru a le tipări pe toate: facturile unei luni, fluturașii de salariu ai unei perioade de plată, notele de livrare ale zilei. Pentru a obține un singur PDF cu toate, tipăriți și alegeți imprimanta „Salvare ca PDF” a calculatorului dumneavoastră.

::: example
Un client a încetat să plătească. În `Sales Invoices`, căutați numele lui, alegeți `Batch View`, bifați facturile restante și tipăriți un set de copii pe care să îl trimiteți împreună cu somația.
:::

## Clonare și Copiere în

În ecranul de vizualizare a unui document:

- `Clone` pornește un document nou de același tip, cu același conținut.
- `Copy to` pornește din el un document de alt tip: din ofertă în comandă, din comandă în factură, din factură în notă de credit, din factură în chitanță, din orice document într-o tranzacție recurentă.

Niciuna dintre ele nu salvează nimic până când nu faceți clic pe `Create`, așa că puteți modifica mai întâi noul document.

O clonă copiază totul, mai puțin referința. Referința pornește goală sau cu `Automatic reference`, dacă aceasta este valoarea implicită din formular, așa că o clonă nu repetă niciodată numărul originalului. Verificați data înainte de a salva.

`Copy to` afișează numai tipurile de documente al căror tab este activat. Când articolele sunt copiate dintr-un document de vânzare într-unul de achiziție sau invers, verificați prețurile și conturile de pe noul document.

Și rapoartele au `Clone`. Aceasta copiază setările raportului, nu cifrele lui: clonați raportul din perioada trecută și schimbați datele.

## Calcule în câmpurile numerice

Câmpurile numerice din formulare, cum ar fi `Qty`, `Unit price` și `Amount`, acceptă un calcul în locul unui număr. Tastați `3*12.5`, `1200/12` sau `(40+25)*2`, iar Manager folosește rezultatul. Folosiți `+`, `-`, `*`, `/` și paranteze, fără semnul egal.

Totalurile din formular se actualizează pe măsură ce tastați. Dacă un calcul nu este complet sau nu este valid, câmpul este marcat ca eroare până când îl corectați. Se salvează numai rezultatul: când editați mai târziu înregistrarea, vedeți numărul, nu calculul.

## Atașamente

În ecranul de vizualizare a unui document și a unor înregistrări precum clienții, furnizorii și articolele de stoc puteți atașa fișiere: o factură scanată, un contract semnat, fotografia unui bon.

- Pentru a adăuga unul, faceți clic pe `New Attachment` în partea de jos a ecranului de vizualizare și alegeți fișierul sau trageți fișierul peste acea zonă.
- Faceți clic pe numele unui atașament pentru a-l deschide. Eliminarea lui din înregistrare nu afectează fișierul original de pe calculatorul dumneavoastră.
- `Attachments`, în dreapta sus în cadrul companiei, afișează fiecare fișier atașat împreună cu înregistrarea de care aparține. Folosiți acolo `Edit` pentru a redenumi unul.
- Când trimiteți un document [prin e-mail](/customize/email/), îi puteți trimite și atașamentele.

Fișierele atașate sunt stocate separat de restul datelor companiei. Bifați `Attachments` când faceți o [copie de siguranță](/admin/backup/), altfel sunt lăsate pe dinafară.

## Dosare

Unele fișiere nu țin de o anumită tranzacție: declarația fiscală a anului, un contract de închiriere, o poliță de asigurare. Un dosar este un loc în care le puteți atașa.

Activați tabul `Folders` cu `Customize`, faceți clic pe `New Folder` și completați câmpul `Description`, de exemplu cu „Documente fiscale 2025”. Apoi deschideți dosarul cu `View` și atașați fișiere ca la orice altă înregistrare.

Un dosar nu are niciun efect asupra conturilor dumneavoastră. Pentru a consemna mai multe despre fiecare dosar, adăugați un [câmp personalizat](/customize/custom-fields/) amplasat la dosare și afișați-l ca o coloană.
