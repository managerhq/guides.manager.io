---
title: "Voer bankstate in"
description: "Laai 'n staatlêer van jou bank af, voer dit in, en verander die inskrywings in gekategoriseerde kwitansies en betalings."
sourceHash: "620e975c6a2b"
---
In plaas daarvan om elke kwitansie en betaling te tik, kan jy 'n lêer van jou bank aflaai en Manager hulle laat skep. Daarna sê jy vir Manager waarvoor elkeen was.

## 1. Laai 'n lêer van jou bank af

Soek in jou aanlyn bankdiens na “uitvoer” of “laai transaksies af”. Kies een van hierdie formate as dit aangebied word:

| Formaat | Lêeruitbreiding | Notas |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Betroubaar |
| QIF | `.qif` | Betroubaar |
| MT940 | `.sta`, `.swi`, `.940` | Betroubaar |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Betroubaar |
| IIF | `.iif` | Betroubaar |
| CSV | `.csv` | Werk as die lêer 'n opskrifry het. Sien hieronder |

PDF-state kan nie ingevoer word nie.

### As jy CSV gebruik

'n CSV-lêer is 'n eenvoudige tabel, en banke rangskik hulle s'n verskillend. Manager het die volgende nodig:

- 'n Eerste ry met kolomopskrifte.
- 'n Datumkolom, met byvoorbeeld die opskrif ``Date`` of ``Transaction Date``.
- 'n Bedragkolom, met byvoorbeeld die opskrif ``Amount``. Of twee kolomme, ``Debit`` en ``Credit``.
- Opsioneel ``Description``, ``Payee`` en ``Reference``.

As jou bank se lêer ander opskrifte het, maak dit in 'n sigblad oop, hernoem die opskrifte en stoor dit weer as CSV.

'n CSV-lêer sê nie of 03/04 3 April of 4 Maart is nie. Manager lei dit af uit al die datums in die lêer. 'n Lêer wat net die eerste twaalf dae van 'n maand dek, gee hom niks om mee te werk nie, dus moet jy die datums nagaan nadat jy so 'n lêer ingevoer het. Gebruik CSV net as jou bank geeneen van die ander formate aanbied nie.

## 2. Voer in

1. Maak `Bank and Cash Accounts` oop.
2. Klik `Import bank statement`.
3. Kies die bankrekening en die lêer. Klik `Next`.
4. Manager wys 'n opsomming: die saldo voor en na, hoeveel transaksies ingevoer gaan word, en hoeveel hy as reeds ingevoer herken het.
5. Klik `Import`.

Jy kan ook van binne 'n rekening begin: klik op die rekening se `Cleared balance` en dan op `Import bank statement`. Die rekening is dan reeds gekies.

Geld in word 'n kwitansie. Geld uit word 'n betaling. Elkeen word sonder 'n rekening geskep, dus is dit **ongekategoriseer**.

Elkeen dra die datum, beskrywing en verwysing van die bankstaat, en word op sy eie datum verreken. Wie betaal het, of wie betaal is, word leeg gelaat, want 'n bankstaat sê nie of 'n naam 'n kliënt, 'n verskaffer of nie een van die twee is nie. Stel `Paid by` of `Payee` met 'n bankreël, of deur die transaksie te wysig.

### Oorvleuelende state is veilig

As 'n inskrywing in die lêer dieselfde datum en bedrag het as 'n verrekende transaksie wat reeds in daardie bankrekening is, beskou Manager dit as reeds ingevoer en slaan dit oor. Jy kan dus elke week “die afgelope 30 dae” aflaai sonder om duplikate te skep.

Dieselfde toets kan, in seldsame gevalle, 'n inskrywing oorslaan wat nie 'n duplikaat is nie. As twee verskillende transaksies van dieselfde bedrag op dieselfde dag verreken is en jy een van hulle reeds met die hand ingevoer het, kan Manager nie weet watter een van die twee die lêer se inskrywings is nie. Gaan die aantal transaksies na wat as reeds ingevoer herken is voordat jy `Import` klik, en vergelyk `Cleared balance` daarna met die bankstaat.

### Sluitdatum

Inskrywings met 'n datum op of voor die [sluitdatum](/accountants/lock-date/) word oorgeslaan.

## 3. Kategoriseer

Na 'n invoer wys die oortjie `Bank and Cash Accounts` tellings onder `Uncategorized Receipts` en `Uncategorized Payments`. Totdat jy hulle hanteer, sit hul bedrae in die rekening `Suspense`.

Klik op 'n telling. Manager lys die ongekategoriseerde transaksies vir daardie rekening.

Vir elke inskrywing is daar drie moontlikhede:

| Situasie | Wat om te doen |
|---|---|
| 'n Bankreël pas | Manager wys die rekening wat die reël voorstel. Merk die ry |
| Geen reël pas nie en hierdie soort transaksie sal weer voorkom | Skep 'n reël vanuit die ry. Dit word vir jou met die inskrywing se beskrywing ingevul. Sien [Bankreëls](/banking/bank-rules/) |
| 'n Eenmalige transaksie | Maak die transaksie met `Edit` oop en kies die rekening |

Wanneer jy die rye gemerk het waarvan die voorstelle reg is, klik `Batch Update`. Manager pas die voorgestelde rekeninge op almal tegelyk toe.

Herhaal dit vir betalings.

## 4. Hanteer spesiale inskrywings

Sommige inskrywings is nie eenvoudige inkomste of uitgawes nie.

| Inskrywing op die bankstaat | Hoe om dit te kategoriseer |
|---|---|
| 'n Kliënt wat 'n faktuur betaal | `Accounts receivable` → die kliënt. Laat die faktuur op outomaties, of kies dit |
| Jy betaal 'n verskaffer se faktuur | `Accounts payable` → die verskaffer |
| 'n Oorplasing na of van 'n ander een van jou rekeninge | `Inter Account Transfers`. Sien [Oorplasings tussen rekeninge](/banking/transfers/) |
| Lone wat betaal is | `Employee clearing account` → die werknemer |
| Die eienaar se onttrekkings of bydraes | `Capital Accounts` → die eienaar |
| Een deposito wat verskeie fakture dek | Wysig die kwitansie en voeg 'n lyn per faktuur by |

::: warning Moenie dit twee keer aanteken nie
As jy reeds 'n kwitansie met die hand ingevoer het vir 'n kliënt se betaling, en dieselfde betaling kom dan met 'n ander datum in 'n invoer aan, sal jy dit twee keer hê. Voer vir 'n gegewe rekening óf betalings met die hand in, óf maak op invoere staat. As jy albei doen, maak seker dat die verrekeningsdatum en bedrag van die een wat met die hand ingevoer is, met die bankstaat ooreenstem, sodat Manager die inskrywing as reeds ingevoer herken.
:::

::: tip Invoer spaar tikwerk, nie nagaanwerk nie
Lees deur wat ingevoer is en hoe dit gekategoriseer is. 'n Reël kan by 'n transaksie pas wat jy nie in gedagte gehad het toe jy dit geskryf het nie.
:::

## 5. Gaan die saldo na

Nadat jy gekategoriseer het, vergelyk `Cleared balance` vir die rekening met die eindsaldo op jou bankstaat. Hulle behoort gelyk te wees. Teken dit dan formeel aan met 'n [bankrekonsiliasie](/banking/reconciliation/).

## Maak 'n invoer ongedaan

As jy die verkeerde lêer ingevoer het, of in die verkeerde rekening, maak `History` regs bo in die besigheid oop en maak die invoer van daar af ongedaan. Of gebruik `Batch Delete` op die oortjies `Receipts` en `Payments` om die transaksies wat dit geskep het, te verwyder.
