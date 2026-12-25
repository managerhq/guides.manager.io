---
title: "Conturi bancare și de numerar"
description: "Adăugați conturile bancare, casele de numerar și cardurile de credit și înțelegeți soldurile pe care Manager le afișează pentru fiecare."
sourceHash: "cf1b30d7cb99"
---
Un cont bancar sau de numerar în Manager este orice loc în care firma își ține banii: un cont curent, un cont de economii, o casă de numerar, casa pentru cheltuieli mărunte, un serviciu de plăți precum PayPal sau un card de credit. Manager le tratează pe toate la fel.

Activați tabul `Bank and Cash Accounts` cu `Customize`, dacă nu ați făcut-o deja.

## Adăugați un cont

1. Deschideți `Bank and Cash Accounts` și faceți clic pe `New Bank or Cash Account`.
2. Completați formularul și faceți clic pe `Create`.

| Câmp | Ce introduceți |
|---|---|
| `Name` | Cum numiți contul, de exemplu „Cont firmă ANZ” sau „Casa magazinului” |
| `Code` | Un cod scurt, opțional |
| `Currency` | Apare numai dacă aveți valute străine. Lăsați gol pentru valuta de referință |
| `Division` | Apare numai dacă folosiți divizii |
| `Control account` | Apare numai dacă ați creat conturi de control personalizate pentru conturile bancare. Folosiți-l pentru a arăta un card de credit ca datorie: vedeți [Conturi de control](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Bifați pentru a înregistra codul IBAN |
| `Can have pending transactions` | Bifați pentru conturile în care o plată poate fi înregistrată înainte ca banca să o proceseze. Este explicat mai jos |
| `Credit limit` | Bifați pentru a înregistra limita descoperitului de cont sau a cardului |
| `Inactive` | Ascunde din liste un cont închis |

Un cont nou are soldul zero. Pentru a introduce banii care se află deja în el, mergeți la `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Vedeți [Solduri inițiale](/accountants/starting-balances/).

::: note Adăugați numai conturile care aparțin firmei
Nu adăugați un cont bancar personal sau un card personal care este folosit doar din când în când pentru firmă. Înregistrați în schimb ceea ce s-a cumpărat cu el ca [decont de cheltuieli](/purchases/expense-claims/).
:::

Când adăugați primul cont, în planul de conturi apar două conturi: `Cash & cash equivalents`, care însumează în bilanț toate conturile bancare și de numerar, și `Inter Account Transfers`, explicat în [Transferuri între conturi](/banking/transfers/).

## Bani care intră, bani care ies

Trei taburi înregistrează mișcările dintr-un cont bancar sau de numerar:

| Tab | Ce înregistrează |
|---|---|
| `Receipts` | Banii încasați |
| `Payments` | Banii plătiți |
| `Inter Account Transfers` | Banii mutați dintr-un cont al dumneavoastră în altul |

Vedeți [Chitanțe și plăți](/banking/receipts-and-payments/).

## Coloanele

| Coloană | Semnificație |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Tranzacții importate care încă nu au un cont. Faceți clic pe număr pentru a le rezolva |
| `Cleared balance` | Totalul tranzacțiilor pe care banca le-a procesat. Trebuie să corespundă cu extrasul de cont |
| `Pending deposits` | Bani pe care i-ați înregistrat ca încasați, dar pe care banca nu i-a procesat încă |
| `Pending withdrawals` | Plăți pe care le-ați înregistrat, dar pe care banca nu le-a procesat încă |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Cât va fi în cont după ce se procesează totul. Acesta este soldul din contabilitatea dumneavoastră |
| `Last Bank Reconciliation` | Data celei mai recente reconcilieri a contului |

Folosiți `Edit columns` pentru a alege care dintre ele sunt afișate.

## În așteptare și decontat

Unele tranzacții durează. Scrieți un cec pe 28, iar furnizorul îl depune la bancă pe 4. Încasați plăți cu cardul vineri, iar banii ajung în cont luni.

Dacă pe cont este bifată opțiunea `Can have pending transactions`, fiecare chitanță, plată și transfer al contului are un câmp `Cleared`, care arată când a decontat banca tranzacția:

| Opțiune | Semnificație |
|---|---|
| `On the same date` | Banca a procesat-o la data tranzacției |
| `On a later date` | Introduceți data la care a apărut pe extrasul de cont. Lăsați data goală cât timp încă așteptați: tranzacția este atunci `Pending` |

În contabilitatea dumneavoastră, tranzacția contează de la data ei. Pentru potrivirea cu extrasul de cont, contează de la data decontării. Datorită acestei diferențe funcționează [reconcilierea bancară](/banking/reconciliation/).

Pentru o casă de numerar, lăsați nebifată opțiunea `Can have pending transactions`. Numerarul nu este niciodată în așteptare. O puteți lăsa nebifată și pentru un cont bancar pe care îl completați numai prin importul extraselor: tranzacțiile importate sunt întotdeauna decontate la data lor.

### Când o tranzacție în așteptare este decontată

În tabul `Bank and Cash Accounts`, faceți clic pe suma de sub `Pending deposits` sau `Pending withdrawals` din dreptul contului. Manager afișează tranzacțiile care încă așteaptă. Faceți clic pe `Edit` la cea care a ajuns la bancă și introduceți data de pe extras.

## Conturi de numerar

Creați un cont de numerar pentru fiecare loc în care țineți numerar: „Casa magazinului”, „Casa mică”. Înregistrați vânzările cu plata pe loc ca chitanțe în casă, iar depunerea încasărilor la bancă ca transfer între conturi, din casă în contul bancar.

Numărați banii cu regularitate și comparați-i cu soldul din Manager. Dacă diferă, înregistrați o plată (lipsă în casă) sau o chitanță (plus în casă) pe un cont precum „Plusuri și lipsuri de casă”.

## Carduri de credit

Un card de credit care aparține firmei este un cont bancar cu sold negativ. Cumpărăturile sunt plăți de pe card, deci soldul scade. Rambursările și achitarea facturii cardului îl aduc înapoi în sus.

1. Adăugați cardul ca un cont bancar. Bifați `Credit limit` pentru a înregistra limita cardului.
2. Înregistrați fiecare cumpărătură ca plată de pe card.
3. Înregistrați achitarea facturii cardului ca transfer între conturi, din contul bancar către card.

Dacă aveați deja o datorie pe card când ați început să folosiți Manager, introduceți soldul inițial al cardului ca sumă negativă.

Puteți arăta cardul în bilanț în două feluri. Ambele sunt corecte.

| Unde apare cardul | Cum | Bun pentru |
|---|---|---|
| În `Cash & cash equivalents`, micșorându-l | Nu faceți nimic. Aceasta este varianta implicită | A vedea dintr-o privire câți bani vă rămân după ce achitați cardul |
| Ca datorie | Creați la datorii un cont de control personalizat pentru conturile bancare, numit de exemplu „Carduri de credit”, și alegeți-l în `Control account` pe card. Vedeți [Conturi de control](/accountants/control-accounts/) | A vedea separat ce aveți și ce datorați. Mai potrivit dacă nu achitați integral cardul în fiecare lună |

În tabul `Bank and Cash Accounts`, soldul cardului este negativ în ambele cazuri. La datorii, în tabul `Summary`, același sold apare ca sumă datorată, pozitivă.

## Importați extrasele în loc să le tastați

Dacă banca vă permite să descărcați extrasele, le puteți importa și puteți categoriza rândurile, în loc să introduceți de mână fiecare chitanță și plată. Vedeți [Importul extraselor bancare](/banking/import-bank-statements/).
