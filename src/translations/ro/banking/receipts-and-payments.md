---
title: "Chitanțe și plăți"
description: "Înregistrați banii care intră și banii care ies. Fiecare câmp al formularelor, cu cele mai frecvente cazuri explicate pas cu pas."
sourceHash: "1afc8d0c0824"
---
O **chitanță** înregistrează o încasare: bani care intră într-un cont bancar sau de numerar. O **plată** înregistrează bani care ies dintr-un asemenea cont. Împreună, ele acoperă cea mai mare parte din ceea ce înregistrează o firmă mică.

Cele două formulare sunt unul oglinda celuilalt, așa că acest ghid descrie chitanța și arată unde diferă plata.

## Înregistrați o chitanță

Deschideți `Receipts` și faceți clic pe `New Receipt`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Ziua în care au fost încasați banii |
| `Reference` | Opțional: un număr de chitanță sau referința de pe extrasul de cont |
| `Paid by` | Cine a plătit: `Customer`, `Supplier` sau `Other`. Cu `Other` puteți scrie orice nume |
| `Received in` | Contul bancar sau de numerar în care au intrat banii |
| `Cleared` | Numai pentru conturile care pot avea tranzacții în așteptare. Vedeți [Conturi bancare și de numerar](/banking/bank-accounts/) |
| `Description` | Opțional, un rezumat al întregii chitanțe |

Urmează liniile. Fiecare linie spune pentru ce a fost o parte din bani.

| Coloană | Ce introduceți |
|---|---|
| `Item` | Opțional. Un articol de stoc sau un articol din afara stocului. Completează restul liniei |
| `Account` | Pentru ce au fost banii |
| `Description` | Detalii, opțional |
| `Qty`, `Unit price` | Apar dacă activați aceste coloane. Altfel există o singură coloană `Amount` |
| `Tax Code` | Apare după ce aveți coduri de taxă |
| `Project`, `Division` | Apar dacă le folosiți și dacă contul le permite |

Faceți clic pe `Add line` pentru a împărți o chitanță pe mai multe conturi. La final, faceți clic pe `Create`.

La o **plată**, `Paid by` devine `Payee`, iar `Received in` devine `Paid from`. Restul este la fel.

## Alegerea contului

Contul răspunde la întrebarea „pentru ce au fost acești bani?”.

| Situație | Contul de ales |
|---|---|
| O vânzare cu plata pe loc | Contul dumneavoastră de venituri din vânzări sau alegeți articolul de stoc |
| Un client care achită o factură | `Accounts receivable`, apoi clientul, apoi factura |
| Achitarea facturii unui furnizor | `Accounts payable`, apoi furnizorul, apoi factura |
| Achitarea unei cheltuieli pe care nu ați introdus-o niciodată ca factură | Contul de cheltuieli: chirie, electricitate, combustibil |
| Proprietarul aduce bani în firmă sau scoate bani din ea | `Capital Accounts`, apoi proprietarul |
| Plata salariului unui angajat | `Employee clearing account`, apoi angajatul |
| Cumpărarea unui echipament | `Fixed assets, at cost`, apoi mijlocul fix |
| Plata taxelor către stat | `Tax payable` |
| Un împrumut primit sau rambursat | Contul împrumutului |
| Dobândă bancară încasată, comisioane bancare plătite | Un cont de venituri, respectiv un cont de cheltuieli |

Dacă nu sunteți sigur că ceva este de fapt venit sau cheltuială, citiți [Nici venit, nici cheltuială](/concepts/not-income-not-expense/).

Dacă lăsați gol câmpul `Account`, suma ajunge în `Suspense` până când reveniți și alegeți un cont.

## Taxele pe chitanțe și plăți

Sumele de pe chitanțe și plăți sunt considerate ca **incluzând** taxa, dacă nu indicați altfel. Dacă ați încasat 110, iar codul de taxă este de 10%, introduceți 110, iar Manager calculează că 100 este venit și 10 este taxă.

Bifați `Amounts are tax exclusive` dacă sumele pe care le introduceți sunt fără taxă.

Este invers decât la facturi, unde sumele nu includ taxa decât dacă bifați `Amounts are tax inclusive`. Vedeți [Taxa pe tranzacții](/tax/tax-on-transactions/).

## Opțiunile de sub linii

| Opțiune | Ce face |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Adaugă aceste coloane la linii |
| `Amounts are tax exclusive` | Taxa se adaugă peste sume |
| `Fixed total` | Introduceți totalul care s-a mișcat efectiv în bancă. Dacă liniile dau alt total, diferența ajunge în `Suspense`. Util când știți totalul, dar nu ați stabilit încă împărțirea |
| `Custom title` | Schimbă titlul de pe documentul tipărit |
| `Footers` | Adaugă text în partea de jos a documentului tipărit |

## Exemple practice

### O vânzare cu plata pe loc

Un client cumpără marfă de 55.00, cu taxa de 10% inclusă, și plătește în numerar.

- `Received in`: Casa magazinului. `Paid by`: `Other`.
- Linie: `Account` Vânzări, `Tax Code` 10%, suma 55.00.

Manager înregistrează vânzări de 50.00 și o taxă datorată de 5.00.

O vânzare cu plata pe loc nu trebuie neapărat plătită cu bancnote și monede. Este orice vânzare la care clientul plătește pe loc, deci nu este nevoie de factură. Un magazin cu multe vânzări mici poate introduce o singură chitanță pentru încasările întregii zile, în loc de una pentru fiecare vânzare.

::: note Ce lasă pe dinafară o vânzare cu plata pe loc
O chitanță care merge direct pe un cont de venituri sau pe un articol nu trece niciodată prin `Accounts receivable`. Prin urmare, nu consumă un credit pe care clientul îl are la dumneavoastră și nu apare pe extrasul clientului, chiar dacă alegeți clientul în `Paid by`. Dacă aveți nevoie de oricare dintre acestea, emiteți o factură de vânzare și înregistrați chitanța în contul ei. Același lucru este valabil când cumpărați de la un furnizor printr-o simplă plată.
:::

### Un client achită o factură

Calea rapidă: deschideți factura, faceți clic pe `Copy to` → `New Receipt`, alegeți contul bancar și faceți clic pe `Create`. Vedeți [Încasarea facturilor](/sales/getting-paid/).

### O singură plată pentru mai multe lucruri

Plătiți 1,340 unui magazin de bricolaj: 900 materiale pentru o lucrare, 240 unelte și 200 produse de curățenie.

- Trei linii, fiecare cu contul și suma ei.

Extrasul de cont arată o singură retragere de 1,340, la fel și Manager, iar cheltuielile dumneavoastră sunt împărțite corect.

### O rambursare de la un furnizor

- `Paid by`: `Supplier`, apoi alegeți furnizorul.
- Linie: același cont de cheltuieli pe care a fost înregistrată cumpărarea inițială. Rambursarea micșorează acea cheltuială.

Dacă achiziția inițială a fost o factură de achiziții cu o notă de debit, folosiți în schimb `Accounts payable` și furnizorul. Vedeți [Note de debit](/purchases/debit-notes/).

### O plată refuzată

Cecul unui client este returnat neplătit sau banca retrage o depunere. Vedeți [Plăți refuzate și stornate](/banking/bounced-payments/).

## Listele

Listele `Receipts` și `Payments` arată data, data la care a fost decontată tranzacția, referința, cine a plătit sau a fost plătit, contul bancar, descrierea, conturile folosite și suma. Folosiți `Search` pentru a găsi o tranzacție după sumă, nume sau referință.

Transferurile între conturi nu apar în aceste liste. Ele au propriul tab. Toate cele trei feluri de tranzacții apar împreună când faceți clic pe soldul unui cont în tabul `Bank and Cash Accounts`.

## Mutați mai multe linii pe alt cont

`Find & recode`, din partea de jos a taburilor `Receipts` și `Payments`, schimbă contul sau codul de taxă pe mai multe linii deodată.

1. Faceți clic pe `Find & recode`. Manager afișează liniile chitanțelor (sau ale plăților), câte un rând pentru fiecare linie, astfel încât o linie a unei tranzacții împărțite poate fi schimbată fără celelalte.
2. Scrieți în caseta de căutare pentru a restrânge lista. Căutarea se face în dată, contul bancar, descriere, cont și codul de taxă.
3. Bifați liniile de schimbat.
4. Jos, alegeți noul `Account`, noul cod de taxă sau pe amândouă. Ce lăsați gol rămâne neschimbat.
5. Faceți clic pe `Bulk Update`.

Liniile cu un articol nu sunt afișate, pentru că articolul le stabilește contul.

::: example Împărțirea unui cont de venituri în trei
O firmă de catering a înregistrat fiecare vânzare pe un singur cont, „Vânzări”. Proprietara vrea acum să vadă separat nunțile și evenimentele private. Redenumește „Vânzări” în „Catering pentru firme”, adaugă două conturi de venituri, găsește chitanțele de la nunți în `Find & recode`, le bifează și le mută pe „Nunți”. Apoi face același lucru pentru evenimentele private.
:::

Este și soluția rapidă atunci când o [regulă bancară](/banking/bank-rules/) a trimis liniile importate pe un cont greșit sau când contabilul dumneavoastră hotărăște, la sfârșitul anului, că un întreg grup de plăți își are locul pe alt cont de cheltuieli.

## Chitanțe și plăți pe care nu le tastați

- **Extrasele bancare importate** creează chitanțe și plăți în locul dumneavoastră. Vedeți [Importul extraselor bancare](/banking/import-bank-statements/).
- Chitanțele și plățile **recurente**, cum ar fi chiria, pot fi configurate o singură dată. Vedeți [Tranzacții recurente](/customize/recurring-transactions/).
- **Copiere în**, pornind de la o factură, completează o chitanță sau o plată pentru ea.
