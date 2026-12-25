---
title: "Teme și subsoluri"
description: "Schimbați aspectul facturilor și al altor documente și adăugați în partea de jos texte precum datele bancare și condițiile."
sourceHash: "6bffc3093548"
---
Trei lucruri determină cum arată un document tipărit:

| Ce | Ce determină | Efort |
|---|---|---|
| Detaliile companiei | Numele, adresa și sigla dumneavoastră, în partea de sus | Un minut |
| Subsoluri | Textul din partea de jos: detalii de plată, condiții, note | Câteva minute |
| Teme | Întreaga machetă | Mai mult. Necesită HTML sau ajutor |

Majoritatea afacerilor au nevoie doar de primele două.

## Detaliile companiei

`Settings` → `Business Details`. Introduceți numele și adresa și adăugați sigla în `Image`. Acestea apar pe fiecare document.

## Subsoluri

Un subsol este un bloc de text tipărit în partea de jos a unui document. Subsoluri obișnuite:

- Datele contului bancar pentru plată
- Condițiile de plată și politica privind penalitățile de întârziere
- Un mesaj de mulțumire
- Textul legal pe care țara dumneavoastră îl cere pe facturi

### Crearea unui subsol

1. Mergeți la `Settings` → `Footers`.
2. Alegeți tipul de document: facturi de vânzare, oferte de preț, comenzi de achiziție, fluturași de salariu și așa mai departe. Fiecare tip are propria listă.
3. Faceți clic pe `New Footer`.
4. Completați câmpul `Name`, pentru propria orientare, și câmpul `Content`.

Câmpul `Content` poate conține text simplu sau HTML. Formularul afișează etichetele de îmbinare pe care le puteți insera: substituenți care sunt înlocuiți cu valori din document atunci când acesta este tipărit.

Textul simplu își păstrează sfârșiturile de rând. HTML vă dă control asupra aspectului:

| Ce doriți | Conținut |
|---|---|
| Condiții scrise mărunt, cu gri | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| O casetă goală pentru semnătură | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Folosiți un subsol pentru textul care este același pe fiecare document, cum ar fi datele bancare și condițiile. Folosiți un [câmp personalizat](/customize/custom-fields/) pentru ceva ce se schimbă de la un document la altul. Puneți textul formatat într-un subsol, nu într-o descriere sau într-un câmp personalizat de text: acestea sunt tipărite așa cum au fost scrise, deci codul HTML pus acolo apare ca atare.

### Folosirea unui subsol

Pe un document, alegeți-l în câmpul `Footers`. Puteți alege mai multe: sunt tipărite unul după altul.


Pentru a avea un subsol pe fiecare document nou de acel tip, stabiliți-l în `Form Defaults` din tab: deschideți `Sales Invoices`, faceți clic pe `Form Defaults`, alegeți subsolul, faceți clic pe `Update`.

### Imagini în subsoluri

Pentru a include o imagine, cum ar fi o semnătură sau un cod QR de plată, aceasta trebuie încorporată în codul HTML al subsolului ca etichetă `<img>` în format Base64.

## Titluri

Fiecare tip de document are o casetă de bifat `Custom title`. Bifați-o pentru a înlocui titlul implicit: „Factură fiscală” în loc de „Factură”, „Proformă” pentru o ofertă.

## Teme

O temă înlocuiește macheta standard a documentelor cu propriul dumneavoastră model grafic.

### Obținerea unei teme gata făcute

Deschideți `Extensions` în bara de sus și căutați extensia de teme. Aceasta oferă modele pe care le puteți instala fără să scrieți nimic. Vedeți [Extensii](/customize/extensions/).

### Crearea propriei teme

1. Mergeți la `Settings` → `Themes` și faceți clic pe `New Theme`.
2. Completați câmpul `Name`.
3. Câmpul `Template` conține modelul grafic. O temă nouă pornește de la un schelet funcțional.

O temă este o pagină HTML completă, cu propriile stiluri și propriul script. Când este afișat un document, pagina încarcă datele documentului și le așază în pagină. Comentariile din schelet descriu datele și sugerează să dați scheletul unui asistent AI, împreună cu o descriere a modelului dorit, ceea ce este o cale practică de a obține o temă fără a învăța HTML.

Temele din versiunile mai vechi, scrise în limbajul de șabloane Liquid (ușor de recunoscut după etichete precum `{{ business.name }}`), funcționează în continuare, dar temele noi ar trebui să folosească formatul actual.

### Aplicarea unei teme

- Pe un singur document: bifați `Custom theme` și alegeți tema.
- Pe fiecare document nou de un anumit tip: stabiliți-o în `Form Defaults` din tabul respectiv.

O temă nu are o previzualizare proprie. Țineți deschis, într-o a doua filă a browserului, un document care folosește tema și reîncărcați-l după fiecare modificare.

## Ce apare pe document

Multe elemente de pe un document tipărit sunt controlate de casete de bifat aflate chiar pe document, nu de temă:

| Casetă de bifat | Efect |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Afișează coloanele respective |
| `Show tax amount column` | Afișează taxa pe fiecare linie |
| `Show item images` | Afișează imaginea articolului pe fiecare linie |
| `Hide` → `Due date`, `Balance due` | Le omite pe acestea |
| `Total amount in base currency` | Adaugă un total în propria monedă pe facturile în valută |
| `Hide item name on printed documents` (la articol) | Tipărește numai codul articolului |

Stabiliți-le în `Form Defaults` pe cele pe care le doriți întotdeauna.

Formatele pentru date și numere provin din `Settings` → `Date & Number Format`.
