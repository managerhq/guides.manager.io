---
title: "Što knjiži svaka transakcija"
description: "Pregled: dugovna i potražna knjiženja koja Manager izvodi iz svake vrste dokumenta, uključujući učinke poreza, zaliha i stranih valuta."
sourceHash: "68c539744401"
---
Manager pohranjuje dokumente i iz njih izvodi glavnu knjigu. Na ovoj je stranici navedeno što svaki dokument knjiži. Poslužite se njome da predvidite učinak dokumenta, da objasnite neki iznos ili kada pišete softver koji kreira dokumente putem [API-ja](/admin/api/).

Dogovorene oznake:

- **D** je dugovna strana (duguje), **P** potražna (potražuje).
- Knjiženja nose datum dokumenta, osim ako je navedeno drukčije.
- „Konto retka” znači konto odabran u retku ili konto koji proizlazi iz artikla u retku.
- Sintetička konta uvijek se knjiže zajedno sa svojim analitičkim kontom: kupcem, dobavljačem, zaposlenikom, sredstvom i tako dalje.
- Iznosi se preračunavaju u domaću valutu po tečaju dokumenta.

## Dokumenti koji ne knjiže ništa

Njima se evidentiraju namjere ili fizička kretanja. Nikad ne utječu na saldo konta.

| Dokument | Učinak |
|---|---|
| Ponuda, ponuda za kupnju | Nema |
| Narudžba kupca | `Qty reserved` |
| Narudžba dobavljaču | `Qty on order` |
| Otpremnica | `Qty on hand` se smanjuje. `Qty to deliver` se smanjuje ili se `Qty to invoice` povećava ako roba još nije fakturirana |
| Primka | `Qty on hand` se povećava. `Qty to receive` se smanjuje ili se `Qty awaiting invoice` povećava ako roba još nije fakturirana |
| Međuskladišnica | `Qty on hand` se premješta između lokacija |

Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Banka i gotovina

### Uplatnica

| | Konto |
|---|---|
| D | Bankovni ili gotovinski račun (unutar konta `Cash & cash equivalents`), za ukupan iznos |
| P | Konto retka, za neto iznos svakog retka |
| P | Konto porezne stope (obično `Tax payable`), za porez na svakoj stavci |

Dodatni učinci:

- Redak s artiklom je gotovinska prodaja: knjiži i par knjiženja troška prodaje prikazan pod Izlazni račun te smanjuje `Qty on hand` i `Qty owned`.
- Redak bez konta knjiži se na `Suspense`.
- Uz `Fixed total` svaka razlika između ukupnog iznosa i redaka knjiži se na `Suspense`.

### Isplatnica

| | Konto |
|---|---|
| D | Konto retka, za neto iznos svakog retka |
| D | Konto porezne stope, za porez na svakoj stavci |
| P | Bankovni ili gotovinski račun, za ukupan iznos |

Redak s artiklom knjiži se na dugovnu stranu konta `Inventory on hand` i povećava `Qty on hand` i `Qty owned`.

### Prebacivanje novčanih sredstava

| | Konto |
|---|---|
| D | Bankovni račun na koji je novac stigao |
| P | Bankovni račun s kojeg je novac isplaćen |

Oba se bankovna računa knjiže izravno. Konto `Inter Account Transfers` koristi se samo kada je prijenos evidentiran kao zasebna isplatnica i uplatnica, obje knjižene na njega: pogledajte [Prijenosi između računa](/banking/transfers/).

### Bankovna usklada

Ne knjiži ništa. Uspoređuje saldo izvoda s transakcijama provedenima u banci.

## Prodaja

### Izlazni račun

| | Konto |
|---|---|
| D | `Accounts receivable` (kupac, ovaj račun), za ukupan iznos |
| P | Konto retka, za neto iznos svakog retka. Za artikl: `Inventory - sales` ili prilagođeni konto prihoda tog artikla |
| P | Konto porezne stope, za porez |

Za svaki redak s artiklom još i:

| | Konto | Iznos |
|---|---|---|
| D | `Inventory - cost` ili prilagođeni konto rashoda tog artikla | Količina × jedinični trošak artikla na datum računa |
| P | `Inventory on hand` | Isti iznos |

Opcije:

| Opcija | Knjiženje |
|---|---|
| `Rounding` | Razlika zbog zaokruživanja na `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (kupac), P `Accounts receivable`, za odbijeni iznos |

Količine: `Qty owned` se smanjuje. `Qty to deliver` se povećava ili se `Qty on hand` smanjuje ako je označeno `Also acts as delivery note`. Ako je roba isporučena prije računa, `Qty to invoice` se smanjuje, a `Qty to deliver` se ne mijenja.

### Odobrenje

Obrnuto od izlaznog računa.

| | Konto |
|---|---|
| D | Konto retka, neto |
| D | Konto porezne stope, porez |
| P | `Accounts receivable` (kupac; odabrani račun ili automatski povezan) |

Za artikle: D `Inventory on hand`, P `Inventory - cost`, po jediničnom trošku na datum odobrenja.

### Naknada za zakašnjelo plaćanje

| | Konto |
|---|---|
| D | `Accounts receivable` (kupac, račun) |
| P | `Late payment fees` |

### Vrijeme naplate

| Kada | D | P |
|---|---|---|
| Uneseno | `Billable time` (kupac) | `Billable time - movement` |
| Fakturirano, na datum računa | `Billable time - movement` | `Billable time` (kupac) |
| | (a redak računa knjiži se na potražnu stranu konta `Billable time - invoiced`) | |
| Otpisano, na datum otpisa | `Billable time - movement` | `Billable time` (kupac) |

### Potvrda o zadržavanju poreza

| | Konto |
|---|---|
| D | `Withholding tax` |
| P | `Withholding tax receivable` (kupac) |

## Nabava

### Ulazni račun

| | Konto |
|---|---|
| D | Konto retka, neto. Za artikl: `Inventory on hand` |
| D | Konto porezne stope, porez |
| P | `Accounts payable` (dobavljač, ovaj račun), za ukupan iznos |

Opcije:

| Opcija | Knjiženje |
|---|---|
| `Freight-in` | Iznos prijevoza raspoređuje se na retke sa zalihama razmjerno njihovoj vrijednosti |
| `Withholding tax` | D `Accounts payable`, P `Withholding tax payable` (dobavljač) |

Količine: `Qty owned` se povećava. `Qty to receive` se povećava ili se `Qty on hand` povećava ako je označeno `Also acts as goods receipt`. Ako je roba primljena prije računa, `Qty awaiting invoice` se smanjuje, a `Qty to receive` se ne mijenja.

### Knjižna nota - Financijsko zaduženje dobavljača

Obrnuto od ulaznog računa: D `Accounts payable`; P konto retka ili `Inventory on hand`; P porez.

### Potraživanja za troškove

| | Konto |
|---|---|
| D | Konto retka, neto |
| D | Konto porezne stope, porez |
| P | Ovisi o polju `Paid by`: zaposlenik → `Employee clearing account`; kapitalni račun → `Capital Accounts`; platitelj troškova → `Expense claims` |

## Plaće

### Obračunska lista

| | Konto | Iznos |
|---|---|---|
| D | Konto rashoda svake stavke zarade | Zarada |
| P | Konto svake stavke odbitaka | Odbitci |
| P | `Employee clearing account` (zaposlenik) | Neto plaća = zarada − odbitci |
| D | Konto rashoda svake stavke doprinosa | Doprinosi |
| P | Konto obveza svake stavke doprinosa | Doprinosi |

## Imovina

### Unos amortizacije osnovnih sredstava

| | Konto |
|---|---|
| D | `Fixed assets - depreciation` ili prilagođeni konto rashoda tog sredstva |
| P | `Fixed assets, accumulated depreciation` (sredstvo) |

### Unos amortizacije nematerijalne imovine

| | Konto |
|---|---|
| D | `Intangible assets - amortization` |
| P | `Intangible assets, accumulated amortization` (sredstvo) |

### Otuđenje osnovnog sredstva ili nematerijalne imovine

Nije dokument: proizlazi iz označavanja potvrdnog okvira za otuđenje na samom sredstvu. Na datum otuđenja:

| | Konto | Iznos |
|---|---|---|
| D | Akumulirana amortizacija (sredstvo) | Akumulirana amortizacija |
| D | `Fixed assets - loss on disposal` ili odabrani konto | Knjigovodstvena vrijednost |
| P | `Fixed assets, at cost` (sredstvo) | Trošak nabave |

Primici od prodaje evidentirani na kontu troška nabave tog sredstva, s datumom na dan otuđenja ili prije njega, smanjuju iznos koji ide na gubitak od otuđenja. Pogledajte [Osnovna sredstva](/assets/fixed-assets/).

## Zalihe

### Otpis trgovačke robe

| | Konto | Iznos |
|---|---|---|
| D | Odabrani konto otpisa (zadano: konto rashoda za otpis zaliha) | Količina × jedinični trošak na taj datum |
| P | `Inventory on hand` | Isti iznos |

### Radni nalog

| | Konto | Iznos |
|---|---|---|
| P | `Inventory on hand`, za svaki materijal | Količina × jedinični trošak |
| P | Svaki dodani konto troška koji nije trošak zaliha | Uneseni iznos |
| D | `Inventory on hand`, za gotov proizvod | Zbroj gornjih iznosa |

### Jedinični trošak

Svaki gore spomenuti „jedinični trošak” jest unos tog artikla u `Settings` → `Inventory Unit Costs` s najkasnijim datumom koji nije nakon datuma transakcije. Ako unosa nema, trošak je nula. Pogledajte [Obračun troška zaliha](/inventory/costing/).

## Temeljnica

Točno oni dugovni i potražni retci koji su uneseni te porezna knjiženja ondje gdje se koristi porezna stopa. Razlika zbog koje temeljnica nije u ravnoteži knjiži se na `Suspense`.

## Početna stanja

Svako početno stanje knjiži se na svoj konto, a protustavku uzima s konta `Retained earnings`. Početna stanja dolaze prije svih datiranih transakcija. Pogledajte [Početna stanja](/accountants/starting-balances/).

## Porez

| Na stavci | Knjiženje |
|---|---|
| Iznos bez poreza | Neto na konto retka; porez se dodaje i knjiži na konto porezne stope |
| Iznos s uključenim porezom | Porez = iznos ÷ (100 + stopa) × stopa, izdvaja se iz iznosa; ostatak ide na konto retka |
| Porezna stopa s oznakom `Reverse charged` | Porez se knjiži dvaput, dugovno i potražno, pa je neto učinak nula |
| Porezna stopa `Pass-through (100%)` | Cijeli iznos retka na konto porezne stope |
| Porezna stopa sastavljena od više stopa | Svaka sastavnica na svoj konto |

## Knjiženja koja Manager dodaje pri izvještavanju

Ona se ne pohranjuju i nisu vezana uz dokument. Izračunavaju se svaki put kada se izvještaj pokrene.

| Knjiženje | Što radi | Pogledajte |
|---|---|---|
| Dobit u kapital | Svako knjiženje na konto prihoda ili rashoda ubraja se i u `Retained earnings` u bilanci | [Kraj godine](/accountants/year-end/) |
| Revalorizacija stranih valuta | Svaki saldo u stranoj valuti iznova se iskazuje po najnovijem tečaju koji nije nakon datuma izvještaja; razlika ide na `Foreign exchange gains (losses)` | [Tečajni dobici i gubici](/currencies/gains-and-losses/) |
| Revalorizacija investicija | Svaka investicija iznova se iskazuje kao količina × najnovija tržišna cijena; razlika ide na `Investment gains (losses)` | [Investicije](/assets/investments/) |
| Negativne zalihe | Vrijednost artikala čija je količina u vlasništvu nula ili negativna premješta s konta `Inventory on hand` na `Negative inventory clearing` | [Problemi sa zalihama](/inventory/troubleshooting/) |
| Automatsko povezivanje računa | Uplatnice, isplatnice i odobrenja u kojima nije naveden račun primjenjuje na račune redoslijedom datuma dospijeća | [Naplata](/sales/getting-paid/) |
| Novčana osnova | Kada izvještaj koristi `Cash basis`: uklanja neplaćeni dio prihoda, rashoda i poreza svakog računa | [Dobit nije novac](/concepts/profit-vs-cash/) |
| Međuodjelni zajam | Uravnotežuje svaki odjel kada transakcija obuhvaća više odjela | [Odjeli i projekti](/accountants/divisions-and-projects/) |
