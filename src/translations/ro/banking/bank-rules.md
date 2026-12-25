---
title: "Reguli bancare"
description: "Învățați-l pe Manager să categorizeze în locul dumneavoastră tranzacțiile bancare importate, după cuvintele din descrierea lor."
sourceHash: "aab639849be3"
---
O regulă bancară spune: „când o tranzacție importată arată așa, categorizeaz-o așa”. După câteva luni în care adunați reguli, cea mai mare parte a fiecărui import se categorizează singură.

Regulile se aplică numai tranzacțiilor importate și necategorizate. Ele nu modifică niciodată tranzacțiile pe care le-ați introdus de mână sau pe care le-ați categorizat deja.

## Creați o regulă

Cel mai simplu este din lista tranzacțiilor necategorizate: lângă o tranzacție căreia nu i se potrivește nicio regulă, folosiți butonul de creare a unei reguli. Manager completează descrierea în locul dumneavoastră.

Puteți merge și la `Settings` → `Bank Rules`. Acolo sunt două liste: `Receipt Rules` pentru banii care intră și `Payment Rules` pentru banii care ies. Faceți clic pe `New Receipt Rule` sau pe `New Payment Rule`.

### Condițiile

Pentru ca regula să se potrivească, toate condițiile trebuie să fie îndeplinite.

| Condiție | Semnificație |
|---|---|
| `If bank account is:` | Regula se aplică numai acestui cont. Lăsați gol pentru orice cont |
| `... and amount is` | `Any amount`, `Exactly`, `More than` sau `Less than` o anumită sumă |
| `... and description contains` | Unul sau mai multe cuvinte sau expresii. Descrierea tranzacției trebuie să le conțină pe toate. Literele mari și mici nu contează |

O regulă are nevoie de cel puțin un cuvânt din descriere. O regulă fără niciunul nu se potrivește niciodată.

### Rezultatul

| Câmp | Semnificație |
|---|---|
| `Paid by` sau `Payee` | Clientul, furnizorul sau alt nume care va fi trecut pe tranzacție |
| Linii | Una sau mai multe linii, fiecare cu un `Account` sau un `Item` și, opțional, cu `Description`, `Tax Code` și `Division` |

Pentru a împărți o tranzacție, adăugați mai multe linii. Fiecare linie primește fie o `Exact amount`, fie un `Percentage`. Procentele se aplică la ceea ce rămâne după scăderea sumelor exacte.

## Exemple

**Chiria către proprietar**

- Descrierea conține: `ACME PROPERTY`
- Linie: contul `Rent`

**Comisioane bancare, care sunt întotdeauna mici**

- Descrierea conține: `FEE`
- Suma este: `Less than` 50
- Linie: contul `Bank charges`

**O factură de telefon din care 30% este uz personal**

- Descrierea conține: `TELCO MOBILE`
- Linia 1: contul `Telephone`, `Percentage` 70
- Linia 2: contul `Capital Accounts` → proprietarul → retrageri, `Percentage` 30

**Un client obișnuit care plătește prin transfer**

- Descrierea conține: `BLUE HARBOUR CAFE`
- Plătit de: clientul Blue Harbour Café
- Linie: contul `Accounts receivable` → Blue Harbour Café

Manager alocă apoi banii celei mai vechi facturi neachitate a clientului. Vedeți [Încasarea facturilor](/sales/getting-paid/).

## Când se potrivesc mai multe reguli

Manager o folosește pe cea mai specifică: regula ale cărei cuvinte din descriere sunt, în total, cele mai lungi. Astfel, o regulă pentru `FUEL STATION MAIN ST` are întâietate față de o regulă pentru `FUEL`.

## Aplicați regulile

1. În `Bank and Cash Accounts`, faceți clic pe numărul de sub `Uncategorized Receipts` sau `Uncategorized Payments`.
2. Rândurile cărora li se potrivește o regulă arată contul propus.
3. Dacă o propunere este greșită pentru că regula este greșită, faceți clic pe `Edit Bank Rule` în dreptul rândului și corectați regula.
4. Bifați rândurile cu care sunteți de acord sau bifați-le pe toate.
5. Faceți clic pe `Batch Update`.

Tranzacțiile pe care le categorizați de mână cu `Edit` dispar imediat din listă, așa că, în mod normal, bifați numai ceea ce au potrivit regulile.

## Sfaturi pentru reguli bune

- **Folosiți cel mai scurt text care este unic.** Descrierile băncii conțin adesea date și numere de referință care se schimbă. Potriviți `NETFLIX`, nu `NETFLIX.COM 0412 REF 88213`.
- **Folosiți condiția de sumă pentru a deosebi** două lucruri de la același beneficiar, cum ar fi un abonament lunar și unul anual.
- **Treceți numele în regulă.** Tranzacțiile importate sosesc fără client sau furnizor. O regulă este cel mai simplu mod de a completa `Paid by` sau `Payee`.
- **Lăsați deoparte cazurile unice.** O tranzacție care nu se va repeta se categorizează mai repede cu `Edit` decât cu o regulă pe care nu o veți folosi niciodată a doua oară.
- **Verificați propunerile înainte de a le aplica.** O regulă care se potrivește cu `SHELL` se va potrivi și cu „SHELLEY CONSULTING”.
- **Faceți curățenie.** Marcați ca inactive regulile pentru furnizorii cu care nu mai lucrați.
