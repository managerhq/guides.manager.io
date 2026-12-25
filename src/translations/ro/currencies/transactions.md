---
title: "Tranzacții în valută"
description: "Facturi, chitanțe, plăți și transferuri în care apare o valută străină, inclusiv achitarea unei facturi în valută dintr-un cont bancar în valuta de referință."
sourceHash: "0b6732fe6993"
---
O tranzacție în valută se introduce la fel ca oricare alta, cu unul sau două câmpuri în plus. Câmpurile care apar depind de valutele elementelor implicate.

## Aceeași valută de ambele părți

Un client în euro plătește în contul dumneavoastră bancar în euro. Un furnizor în euro este plătit din el.

Documentul este în euro. În partea de sus apare un câmp `Exchange rate`.

- Lăsați-l gol, iar Manager completează cel mai recent curs din tabelul `Exchange Rates`, de la data documentului sau dinaintea ei.
- Sau introduceți cursul real.

Cursul este salvat pe document și rămâne al lui. Modificarea ulterioară a tabelului nu schimbă documentele salvate.

Același lucru este valabil pentru facturi: o factură de vânzare către un client în euro este în euro și are un `Exchange rate`.

## Valute diferite: câmpul pentru suma în valută

Adesea, cele două părți sunt în valute diferite. Un client în euro plătește, iar banii ajung în contul dumneavoastră bancar în dolari, ca dolari.

Când contul unei linii aparține cuiva a cărui valută diferă de valuta documentului, pe acea linie apare un câmp suplimentar, etichetat cu codul celeilalte valute. Să îl numim **suma în valută**.

Introduceți atunci ambele sume, adică exact informațiile de pe extrasul de cont și de pe factură:

| Câmp | Ce introduceți |
|---|---|
| Suma liniei | Cât s-a mișcat în contul bancar, în valuta contului bancar |
| Suma în valută | Cât se stinge astfel, în valuta clientului sau a furnizorului |

Cursul de schimb rezultă din cele două sume. Nu trebuie să îl calculați niciodată.

Câmpul apare pe liniile către `Accounts receivable`, `Accounts payable`, `Employee clearing account`, conturi speciale și conturi bancare.

### Exemplu: o factură în euro încasată într-un cont în dolari

Ați facturat unui client în euro 1,000 EUR. Banca vă creditează contul cu 1,150 USD.

Pe chitanță:

- `Received in`: contul bancar în USD.
- Linie: `Accounts receivable` → clientul → factura.
- Suma: 1,150.00.
- Suma în valută (EUR): 1,000.00.

Factura este achitată integral, în euro. Contul dumneavoastră bancar a crescut cu 1,150 de dolari.

### Exemplu: plata unui furnizor în euro dintr-un cont în dolari

Factura furnizorului este de 2,000 EUR. Banca vă debitează contul cu 2,240 USD.

Pe plată:

- `Paid from`: contul bancar în USD.
- Linie: `Accounts payable` → furnizorul → factura.
- Suma: 2,240.00.
- Suma în valută (EUR): 2,000.00.

### Exemplu: un client în valuta de referință plătește într-un cont în valută

Un client în dolari plătește 500 USD din factura lui în contul dumneavoastră în euro, care este creditat cu 455 EUR.

- `Received in`: contul bancar în EUR. Suma: 455.00.
- Suma în valută (USD): 500.00.

### Dacă lăsați goală suma în valută

Manager convertește folosind tabelul `Exchange Rates`, la data documentului. Rezultatul va corespunde rareori exact cu factura, așa că pe ea rămâne un sold mic. Introduceți suma în valută ori de câte ori o cunoașteți.

## Transferuri între propriile conturi

La un [transfer între conturi](/banking/transfers/) în valute diferite, lângă `Received in` apare un al doilea câmp `Amount`. Introduceți cât a ieșit dintr-un cont și cât a ajuns în celălalt.

| Conturi | Ce introduceți |
|---|---|
| Valuta de referință ↔ valută străină | Ambele sume. Cursul rezultă din ele |
| Valută străină ↔ altă valută străină | Ambele sume, plus un `Exchange rate` pentru valuta contului din care se plătește, pentru ca transferul să poată fi evaluat în valuta de referință |

## Comisioanele bancare și marja băncii

Cursul băncii este de obicei mai slab decât cursul pieței, iar banca poate percepe și un comision. Înregistrați ceea ce s-a întâmplat de fapt: suma care a intrat sau a ieșit efectiv din contul dumneavoastră. Marja băncii ajunge în `Foreign exchange gains (losses)` fără niciun efort suplimentar. Un comision separat care apare pe extras este o plată separată, sau o a doua linie pe aceeași plată, pe un cont de comisioane bancare.

## Înregistrări în jurnal și deconturi de cheltuieli

Acestea două au propriul câmp `Currency`. Alegeți o valută străină și toate sumele de pe document sunt în ea, convertite la valoarea din `Exchange rate` de pe document.

## Stocuri și mijloace fixe cumpărate în valută

Stocurile și mijloacele fixe sunt ținute întotdeauna în valuta de referință. O factură de achiziții în valută este convertită la propriul curs de schimb, iar acea valoare în valuta de referință devine costul articolului. Ea nu este reevaluată ulterior. Asigurați-vă că este corect cursul de schimb de pe o asemenea factură, pentru că el vă determină costul.

## Tipărirea unei facturi în valută cu totalul în valuta de referință

Pe o factură de vânzare către un client străin, bifați `Total amount in base currency` pentru a tipări totalul și în propria valută. Unele autorități fiscale cer acest lucru.
