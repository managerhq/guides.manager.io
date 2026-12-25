---
title: "Configurați o afacere de servicii cu o singură persoană"
navTitle: "O afacere de servicii cu o singură persoană"
description: "O configurare pentru liber-profesioniști, consultanți, meseriași și alte persoane care lucrează pe cont propriu și își vând timpul. Ce taburi să activați, ce conturi să creați și ce să lăsați deoparte."
sourceHash: "dbb04d141310"
---
Această configurare vi se potrivește dacă lucrați pe cont propriu și vindeți servicii: contabil, avocat, consultant, instalator, tâmplar, tehnician de reparații, designer, programator. Nu țineți stocuri, nu aveți angajați, de obicei plătiți lucrurile atunci când le cumpărați și nu aveți asociați.

Vreți să faceți oferte, să facturați, să înregistrați timpul și costurile fiecărei lucrări, să aplicați taxe dacă trebuie și să vedeți cât ați câștigat. Tot ce urmează durează cam o jumătate de oră.

## 1. Creați compania

Creați-o și introduceți datele și sigla dumneavoastră: vedeți [Instalarea și crearea unei companii](/start/install/).

## 2. Activați taburile

Faceți clic pe `Customize` și bifați-le pe acestea.

| Tab | De ce |
|---|---|
| `Bank and Cash Accounts` | Orice afacere are nevoie de cel puțin un loc în care stau banii, chiar dacă acela este propriul buzunar |
| `Receipts`, `Payments` | Banii care intră și banii care ies |
| `Customers`, `Sales Invoices` | Ca să facturați clienții și să vedeți cine vă mai datorează bani |
| `Capital Accounts` | Ca să înregistrați banii pe care îi aduceți în afacere și pe cei pe care îi scoateți din ea |

Pe acestea adăugați-le numai dacă este cazul.

| Tab sau setare | Adăugați-l dacă |
|---|---|
| `Sales Quotes` | Clienții așteaptă o ofertă, un deviz sau o propunere înainte să începeți |
| `Billable Time` | Facturați la oră. Vedeți [Timp facturabil și cheltuieli facturabile](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Plătiți materiale sau alte costuri în numele unui client și i le refacturați |
| `Expense Claims` | Plătiți des costuri ale afacerii din bani personali. Vedeți [Deconturi de cheltuieli](/purchases/expense-claims/) |
| `Inter Account Transfers` | Aveți mai multe conturi bancare sau de numerar și mutați bani între ele |
| `Fixed Assets` | Dețineți echipamente, scule sau un vehicul pe care le amortizați. Vedeți [Mijloace fixe](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Cumpărați pe credit și plătiți mai târziu facturile furnizorilor |

Dacă nu sunteți sigur de un tab, lăsați-l dezactivat. Îl puteți adăuga în ziua în care aveți nevoie de el.

## 3. Adăugați contul bancar

Adăugați fiecare cont pe care îl folosește afacerea: vedeți [Conturi bancare și de numerar](/banking/bank-accounts/). Un card de credit al firmei și o casetă cu bani mărunți se adaugă în același fel.

## 4. Creați conturile

Mergeți la `Settings` → `Chart of Accounts` și creați conturile de venituri și cheltuieli de care aveți nevoie. Păstrați lista scurtă.

| Fel | Exemple |
|---|---|
| Venituri | „Onorarii” sau „Lucrări la oră” și „Lucrări la preț fix”, dacă vreți să le vedeți separat. „Alte venituri” pentru câte o sumă ocazională |
| Cheltuieli | „Chirie”, „Telefon și internet”, „Deplasări”, „Scule și echipamente”, „Asigurări”, „Onorarii profesionale”, „Comisioane bancare” |

::: tip Potriviți conturile cu declarația fiscală
Uitați-vă la categoriile de cheltuieli din declarația fiscală pe care o depuneți ca persoană care lucrează pe cont propriu și denumiți conturile de cheltuieli după ele. La sfârșitul anului, cifrele se trec direct în declarație.
:::

Conturile de care au nevoie taburile sunt adăugate de Manager când folosiți tabul prima dată: `Accounts receivable` la prima factură, `Billable time` la prima înregistrare de timp. Le puteți redenumi, dar nu le puteți șterge cât timp sunt folosite. Pentru un proprietar unic, `Retained earnings` înseamnă pur și simplu profitul pe care l-ați lăsat în afacere. Îl puteți redenumi, de exemplu, „Capitalul proprietarului”. Vedeți [Planul de conturi](/accountants/chart-of-accounts/).

## 5. Adăugați-vă ca proprietar

Deschideți `Capital Accounts` și adăugați un cont de capital pe numele dumneavoastră. Banii pe care îi aduceți sunt o chitanță în acest cont. Banii pe care îi scoateți pentru dumneavoastră sunt o plată din el. Niciuna nu este venit sau cheltuială. Vedeți [Conturi de capital](/assets/capital-accounts/).

## 6. Taxele, dacă le aplicați

Dacă trebuie să aplicați taxă pe vânzări, TVA sau GST la serviciile dumneavoastră, creați codurile de taxă în `Settings` → `Tax Codes` înainte de prima factură: vedeți [Coduri de taxă](/tax/tax-codes/). Verificați mai întâi `Extensions` din bara de sus, în caz că există o configurare pentru țara dumneavoastră. Dacă serviciile dumneavoastră nu sunt taxate, săriți peste acest pas, iar câmpurile de taxe nu vă vor sta în cale.

## 7. Faceți ca facturile să arate bine

- Stabiliți numerotarea automată a facturilor și termenele de plată obișnuite cu `Form Defaults` din tabul `Sales Invoices`.
- Puneți datele bancare și instrucțiunile de plată într-un subsol: vedeți [Teme și subsoluri](/customize/themes-and-footers/).
- Configurați [e-mailul](/customize/email/) ca să puteți trimite facturi din Manager.

## Zi de zi

| Ce se întâmplă | Ce înregistrați |
|---|---|
| Un client cere un preț | O ofertă de preț. Când o acceptă, folosiți `Copy to` ca să faceți factura |
| Lucrați la oră | Timp facturabil, pe măsură ce lucrați. Îl treceți pe factură când facturați clientul |
| Terminați o lucrare | O factură de vânzare |
| Clientul plătește | O chitanță pentru factura respectivă. Vedeți [Încasarea facturilor](/sales/getting-paid/) |
| Cumpărați ceva pentru afacere din contul afacerii | O plată, în contul de cheltuieli |
| Cumpărați ceva pentru afacere din banii dumneavoastră | Un decont de cheltuieli, cu dumneavoastră în câmpul `Paid by` |
| Cumpărați materiale pentru lucrarea unui client | O plată în contul `Billable expenses`, cu clientul ales |
| Luați bani pentru dumneavoastră | O plată în contul dumneavoastră de capital |

## Păstrați lucrurile simple

- Dacă toți clienții plătesc pe loc și nimeni nu are nevoie de factură, puteți renunța la `Customers` și `Sales Invoices` și puteți înregistra fiecare vânzare ca o chitanță.
- Dacă începeți la mijlocul anului sau treceți de la alt program, introduceți situația de deschidere: vedeți [Configurarea pentru lucrul real](/start/setup-checklist/).
- Nu sunteți sigur cum se va comporta ceva? Încercați mai întâi într-o [companie de test](/start/practice-business/).
