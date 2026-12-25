---
title: "Configurarea valutelor"
description: "Stabiliți valuta de referință, adăugați valutele străine și introduceți cursurile de schimb."
sourceHash: "679d68fe80f9"
---
Setările pentru valute se află la `Settings` → `Currencies`. Sunt trei părți: `Base Currency`, `Foreign Currencies` și `Exchange Rates`.

## Valuta de referință

Valuta în care sunt ținute contabilitatea și rapoartele dumneavoastră. De obicei, este valuta țării în care vă desfășurați activitatea și plătiți impozite.

Deschideți `Base Currency` și completați:

| Câmp | Exemplu |
|---|---|
| `Code` | USD |
| `Name` | Dolar american |
| Simbolul dinaintea sumei | $ |
| Simbolul de după sumă | (gol) |
| Zecimale | 2 |

::: warning Stabiliți-o o singură dată
Alegeți valuta de referință înainte de a introduce tranzacții și nu o mai schimbați după aceea. Schimbarea ulterioară a codului sau a numărului de zecimale nu convertește nicio sumă.
:::

## Valute străine

Deschideți `Foreign Currencies` și faceți clic pe `New Foreign Currency` pentru fiecare valută în care lucrați. Câmpurile sunt aceleași ca la valuta de referință.

Marcați o valută ca `Inactive` când nu o mai folosiți.

Adăugarea primei valute străine creează contul `Foreign exchange gains (losses)` și face să apară câmpurile de valută la conturile bancare, clienți, furnizori, angajați și conturile speciale.

## Cursuri de schimb

Deschideți `Exchange Rates` și faceți clic pe `New Exchange Rate`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Data de la care se aplică cursul |
| `Currency` | Valuta străină |
| `Exchange rate` | Câte unități din valuta de referință valorează o unitate din valuta străină |

Formularul arată, de exemplu, `1 EUR = [ ] USD`. Dacă aveți cursul invers, folosiți butonul de lângă câmp pentru a-l inversa, astfel încât să arate `1 USD = [ ] EUR`.

### Cum sunt folosite cursurile

- Un curs se aplică **de la data lui până la următorul curs** pe care îl introduceți pentru acea valută. Nu aveți nevoie de un curs pentru fiecare zi.
- Când un document are nevoie de un curs, Manager îl ia pe cel mai recent de la data documentului sau dinaintea ei.
- Când un raport evaluează un sold în valută, îl ia pe cel mai recent de la data raportului sau dinaintea ei.

### Cât de des introduceți cursurile

| Situația dumneavoastră | Introduceți cursuri |
|---|---|
| Câteva tranzacții în valută pe an | La data fiecărei tranzacții și la sfârșitul anului |
| Comerț regulat în valută | Cel puțin lunar, la sfârșitul lunii |
| Solduri bancare în valută care contează pentru rezultatele dumneavoastră | Ori de câte ori întocmiți rapoarte |

Introduceți întotdeauna un curs pentru **data de sfârșit a anului**, pentru ca bilanțul să evalueze soldurile în valută la cursul de închidere.

::: warning Un curs lipsă înseamnă 1
Dacă Manager nu găsește niciun curs pentru o valută, folosește 1: un euro este socotit drept un dolar. Nimic nu vă avertizează. Dacă un sold în valută pare complet greșit, verificați dacă valuta are cursuri de schimb.
:::

### Preluarea cursurilor

Mergeți la `Settings` → `Web Services` și activați serviciul pentru cursuri de schimb. Lângă câmpurile de curs de schimb apare atunci un buton de actualizare, care preia cursul pentru data respectivă.

### Verificarea cursurilor de pe documente

Fiecare document păstrează cursul cu care a fost salvat. Lista `Exchange Rates` are o coloană `Transactions`, care arată câte tranzacții cad în perioada fiecărui curs. Faceți clic pe ea pentru a compara cursul propriu al fiecărei tranzacții cu cel din tabel și pentru a le actualiza în bloc, dacă ați introdus cursurile târziu.

## Marcați cine și ce este în valută străină

La fiecare dintre acestea, alegeți valuta în câmpul `Currency`:

- [Conturi bancare și de numerar](/banking/bank-accounts/)
- [Clienți](/sales/customers/)
- [Furnizori](/purchases/suppliers/)
- [Angajați](/payroll/employees/)
- [Conturi speciale](/assets/special-accounts/)

Lăsați gol pentru valuta de referință.

::: warning Alegeți valuta înainte de prima tranzacție
Stabiliți valuta unui client, a unui furnizor sau a unui cont bancar atunci când îl creați. Dacă o schimbați ulterior, toate sumele existente ale acelei fișe sunt reinterpretate ca fiind în noua valută.
:::

Un client căruia i se facturează în două valute are nevoie de două fișe de client, câte una pentru fiecare valută.

## Solduri inițiale

Dacă porniți cu solduri în valută, introduceți cursul pentru fiecare valută la `Settings` → `Starting Balances` → `Exchange Rates`. El convertește soldurile inițiale în valută și este cursul folosit până când introduceți unul cu dată. Vedeți [Solduri inițiale](/accountants/starting-balances/).
