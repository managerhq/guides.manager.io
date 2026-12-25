---
title: "Nastavitev valut"
description: "Nastavite valuto poslovanja, dodajte tuje valute in vnesite menjalne tečaje."
sourceHash: "679d68fe80f9"
---
Nastavitve valut so v `Settings` → `Currencies`. Sestavljajo jih trije deli: `Base Currency`, `Foreign Currencies` in `Exchange Rates`.

## Valuta poslovanja

Valuta, v kateri so vaše poslovne knjige in poročila. Običajno je to valuta države, v kateri poslujete in plačujete davke.

Odprite `Base Currency` in izpolnite:

| Polje | Primer |
|---|---|
| `Code` | USD |
| `Name` | Ameriški dolar |
| Simbol pred zneskom | $ |
| Simbol za zneskom | (prazno) |
| Decimalna mesta | 2 |

::: warning Nastavite jo enkrat
Valuto poslovanja izberite, preden začnete vnašati transakcije, in je pozneje ne spreminjajte. Če pozneje spremenite kodo ali število decimalnih mest, se zneski ne preračunajo.
:::

## Tuje valute

Odprite `Foreign Currencies` in za vsako valuto, v kateri poslujete, kliknite `New Foreign Currency`. Polja so enaka kot pri valuti poslovanja.

Ko valute ne uporabljate več, jo označite z `Inactive`.

Ko dodate prvo tujo valuto, nastane konto `Foreign exchange gains (losses)`, pri bančnih računih, strankah, dobaviteljih, zaposlenih in razčlenitvenih kontih pa se pojavijo polja za valuto.

## Menjalni tečaji

Odprite `Exchange Rates` in kliknite `New Exchange Rate`.

| Polje | Kaj vnesete |
|---|---|
| `Date` | Datum, od katerega tečaj velja |
| `Currency` | Tuja valuta |
| `Exchange rate` | Koliko enot valute poslovanja je vredna ena enota tuje valute |

Na obrazcu piše na primer `1 EUR = [ ] USD`. Če imate tečaj izražen obratno, ga z gumbom ob polju obrnite, da bo pisalo `1 USD = [ ] EUR`.

### Kako se tečaji uporabljajo

- Tečaj velja **od svojega datuma do naslednjega tečaja**, ki ga vnesete za to valuto. Ni vam treba vnašati tečaja za vsak dan.
- Ko dokument potrebuje tečaj, Manager vzame zadnjega na datum dokumenta ali pred njim.
- Ko poročilo vrednoti saldo v tuji valuti, vzame zadnjega na datum poročila ali pred njim.

### Kako pogosto vnašati tečaje

| Vaš položaj | Tečaje vnesite |
|---|---|
| Peščica transakcij v tuji valuti na leto | Na datum vsake transakcije in ob koncu leta |
| Redno poslovanje s tujino | Vsaj mesečno, ob koncu meseca |
| Saldi na tujih bančnih računih, ki so pomembni za vaš poslovni izid | Vsakič, ko pripravljate poročila |

Vedno vnesite tečaj za **zadnji dan poslovnega leta**, da bilanca stanja salde v tuji valuti ovrednoti po zaključnem tečaju.

::: warning Manjkajoči tečaj pomeni 1
Če Manager za valuto ne najde nobenega tečaja, uporabi 1: en evro se šteje kot en dolar. Na to vas nič ne opozori. Če je saldo v tuji valuti videti povsem napačen, preverite, ali ima valuta vnesene menjalne tečaje.
:::

### Pridobivanje tečajev

Pojdite v `Settings` → `Web Services` in omogočite storitev za menjalne tečaje. Ob poljih za menjalni tečaj se nato pojavi gumb za osvežitev, ki pridobi tečaj za ta datum.

### Preverjanje tečajev na dokumentih

Vsak dokument ohrani tečaj, s katerim je bil shranjen. Seznam `Exchange Rates` ima stolpec `Transactions`, ki pokaže, koliko transakcij spada v obdobje posameznega tečaja. Kliknite ga, da tečaj vsake transakcije primerjate s tečajem v tečajnici in tečaje posodobite vse hkrati, če ste jih vnesli pozno.

## Označite, kdo in kaj je v tuji valuti

Pri vsakem od naslednjih v polju `Currency` izberite valuto:

- [Bančni in gotovinski računi](/banking/bank-accounts/)
- [Stranke](/sales/customers/)
- [Dobavitelji](/purchases/suppliers/)
- [Zaposleni](/payroll/employees/)
- [Razčlenitveni konti](/assets/special-accounts/)

Za valuto poslovanja pustite polje prazno.

::: warning Valuto izberite pred prvo transakcijo
Valuto stranke, dobavitelja ali bančnega računa nastavite, ko ga ustvarite. Če jo spremenite pozneje, se vsi obstoječi zneski tega zapisa obravnavajo, kot da so v novi valuti.
:::

Stranka, ki ji račune izdajate v dveh valutah, potrebuje dva zapisa stranke, po enega za vsako valuto.

## Otvoritveni saldi

Če začenjate s saldi v tuji valuti, tečaj za vsako valuto vnesite v `Settings` → `Starting Balances` → `Exchange Rates`. Z njim se preračunajo otvoritveni saldi v tuji valuti in uporablja se, dokler ne vnesete tečaja z datumom. Glejte [Otvoritveni saldi](/accountants/starting-balances/).
