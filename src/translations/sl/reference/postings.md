---
title: "Kaj knjiži posamezna transakcija"
description: "Pregled: knjižbe v breme in v dobro, ki jih Manager izpelje iz vsake vrste dokumenta, vključno z učinki davka, zalog in tujih valut."
sourceHash: "68c539744401"
---
Manager shranjuje dokumente in iz njih izpelje glavno knjigo. Na tej strani je navedeno, kaj knjiži posamezen dokument. Uporabite jo, da predvidite učinek dokumenta, razložite znesek ali ko pišete programsko opremo, ki ustvarja dokumente prek [API-ja](/admin/api/).

Dogovori:

- **V breme** pomeni knjižbo v breme (debet), **V dobro** knjižbo v dobro (kredit).
- Knjižbe imajo datum dokumenta, razen če je navedeno drugače.
- »Konto vrstice« pomeni konto, izbran na vrstici, ali konto, ki izhaja iz artikla na vrstici.
- Nadzorni konti se vedno knjižijo skupaj s svojim podkontom: stranko, dobaviteljem, zaposlenim, sredstvom in tako naprej.
- Zneski se preračunajo v valuto poslovanja po menjalnem tečaju dokumenta.

## Dokumenti, ki ne knjižijo ničesar

Ti beležijo namere ali fizične premike. Nikoli ne vplivajo na saldo konta.

| Dokument | Učinek |
|---|---|
| Prodajna ponudba, ponudba za nakup | Brez |
| Naročilo (stranke) | `Qty reserved` |
| Naročilnica | `Qty on order` |
| Dostavnica | `Qty on hand` se zmanjša. `Qty to deliver` se zmanjša ali pa se `Qty to invoice` poveča, če blago še ni zaračunano |
| Dobavnica | `Qty on hand` se poveča. `Qty to receive` se zmanjša ali pa se `Qty awaiting invoice` poveča, če blago še ni zaračunano |
| Premestitev blaga | `Qty on hand` se premakne med skladišči |

Glejte [Količine, ki jih spremlja Manager](/inventory/quantities/).

## Banka in gotovina

### Prejem

| | Konto |
|---|---|
| V breme | Bančni ali gotovinski račun (znotraj konta `Cash & cash equivalents`), za skupni znesek |
| V dobro | Konto vrstice, za neto znesek vsake vrstice |
| V dobro | Konto davčne kode (običajno `Tax payable`), za davek na vsaki vrstici |

Dodatni učinki:

- Vrstica z artiklom na zalogi je gotovinska prodaja: knjiži tudi par knjižb nabavne vrednosti prodanega blaga, prikazan pri izdanem računu, ter zmanjša `Qty on hand` in `Qty owned`.
- Vrstica brez konta se knjiži na `Suspense`.
- Pri možnosti `Fixed total` se morebitna razlika med skupnim zneskom in vrsticami knjiži na `Suspense`.

### Plačilo

| | Konto |
|---|---|
| V breme | Konto vrstice, za neto znesek vsake vrstice |
| V breme | Konto davčne kode, za davek na vsaki vrstici |
| V dobro | Bančni ali gotovinski račun, za skupni znesek |

Vrstica z artiklom na zalogi se knjiži v breme konta `Inventory on hand` ter poveča `Qty on hand` in `Qty owned`.

### Prenos sredstev med računi

| | Konto |
|---|---|
| V breme | Bančni račun, ki je denar prejel |
| V dobro | Bančni račun, s katerega je bilo plačano |

Oba bančna računa se knjižita neposredno. Konto `Inter Account Transfers` se uporabi le, kadar je prenos zabeležen kot ločeno plačilo in prejem, oba razvrščena nanj: glejte [Prenosi med računi](/banking/transfers/).

### Uskladitev bančnega računa

Ne knjiži ničesar. Primerja saldo izpiska z obdelanimi transakcijami.

## Prodaja

### Izdani račun

| | Konto |
|---|---|
| V breme | `Accounts receivable` (stranka, ta račun), za skupni znesek |
| V dobro | Konto vrstice, za neto znesek vsake vrstice. Za artikel na zalogi: `Inventory - sales` ali konto prihodkov po meri, določen pri artiklu |
| V dobro | Konto davčne kode, za davek |

Za vsako vrstico z artiklom na zalogi dodatno:

| | Konto | Znesek |
|---|---|---|
| V breme | `Inventory - cost` ali konto stroškov po meri, določen pri artiklu | Količina × strošek na enoto artikla na datum računa |
| V dobro | `Inventory on hand` | Enako |

Možnosti:

| Možnost | Knjižba |
|---|---|
| `Rounding` | Razlika zaradi zaokroževanja na `Rounding expense` |
| `Withholding tax` | V breme `Withholding tax receivable` (stranka), v dobro `Accounts receivable`, za odtegnjeni znesek |

Količine: `Qty owned` se zmanjša. `Qty to deliver` se poveča ali pa se `Qty on hand` zmanjša, če je označeno `Also acts as delivery note`. Če je bilo blago dostavljeno pred računom, se `Qty to invoice` zmanjša, `Qty to deliver` pa se ne spremeni.

### Dobropis

Obratno od izdanega računa.

| | Konto |
|---|---|
| V breme | Konto vrstice, neto |
| V breme | Konto davčne kode, davek |
| V dobro | `Accounts receivable` (stranka; izbrani račun ali samodejno povezan) |

Za artikle na zalogi: v breme `Inventory on hand`, v dobro `Inventory - cost`, po strošku na enoto na datum dobropisa.

### Zamudne obresti

| | Konto |
|---|---|
| V breme | `Accounts receivable` (stranka, račun) |
| V dobro | `Late payment fees` |

### Zaračunljiv delovni čas

| Kdaj | V breme | V dobro |
|---|---|---|
| Ob vnosu | `Billable time` (stranka) | `Billable time - movement` |
| Ob zaračunanju, na datum računa | `Billable time - movement` | `Billable time` (stranka) |
| | (vrstica računa pa se knjiži v dobro konta `Billable time - invoiced`) | |
| Ob odpisu, na datum odpisa | `Billable time - movement` | `Billable time` (stranka) |

### Potrdilo o davčnem odtegljaju

| | Konto |
|---|---|
| V breme | `Withholding tax` |
| V dobro | `Withholding tax receivable` (stranka) |

## Nabava

### Prejeti račun

| | Konto |
|---|---|
| V breme | Konto vrstice, neto. Za artikel na zalogi: `Inventory on hand` |
| V breme | Konto davčne kode, davek |
| V dobro | `Accounts payable` (dobavitelj, ta račun), za skupni znesek |

Možnosti:

| Možnost | Knjižba |
|---|---|
| `Freight-in` | Znesek prevoznih stroškov se prišteje vrsticam z artikli na zalogi sorazmerno z njihovo vrednostjo |
| `Withholding tax` | V breme `Accounts payable`, v dobro `Withholding tax payable` (dobavitelj) |

Količine: `Qty owned` se poveča. `Qty to receive` se poveča ali pa se `Qty on hand` poveča, če je označeno `Also acts as goods receipt`. Če je bilo blago prejeto pred računom, se `Qty awaiting invoice` zmanjša, `Qty to receive` pa se ne spremeni.

### Bremepis

Obratno od prejetega računa: v breme `Accounts payable`; v dobro konta vrstice ali `Inventory on hand`; v dobro davka.

### Zahtevek za povračilo stroškov (»plačani izdatek«)

| | Konto |
|---|---|
| V breme | Konto vrstice, neto |
| V breme | Konto davčne kode, davek |
| V dobro | Odvisno od polja `Paid by`: zaposleni → `Employee clearing account`; kapitalski račun → `Capital Accounts`; plačnik izdatkov → `Expense claims` |

## Plače

### Plačilna lista

| | Konto | Znesek |
|---|---|---|
| V breme | Konto stroškov vsake postavke prejemkov | Prejemki |
| V dobro | Konto vsake postavke odtegljajev | Odtegljaji |
| V dobro | `Employee clearing account` (zaposleni) | Neto plača = prejemki − odtegljaji |
| V breme | Konto stroškov vsake postavke prispevkov delodajalca | Prispevki delodajalca |
| V dobro | Konto obveznosti vsake postavke prispevkov delodajalca | Prispevki delodajalca |

## Sredstva

### Amortizacija opredmetenih sredstev

| | Konto |
|---|---|
| V breme | `Fixed assets - depreciation` ali konto stroškov po meri, določen pri sredstvu |
| V dobro | `Fixed assets, accumulated depreciation` (sredstvo) |

### Amortizacija neopredmetenih sredstev

| | Konto |
|---|---|
| V breme | `Intangible assets - amortization` |
| V dobro | `Intangible assets, accumulated amortization` (sredstvo) |

### Odtujitev opredmetenega ali neopredmetenega sredstva

To ni dokument: izhaja iz tega, da pri sredstvu označite potrditveno polje za odtujitev, ki jo Manager na zaslonu imenuje »odpis«. Na datum odtujitve:

| | Konto | Znesek |
|---|---|---|
| V breme | Nabrana amortizacija (sredstvo) | Nabrana amortizacija |
| V breme | `Fixed assets - loss on disposal` ali izbrani konto | Knjigovodska vrednost |
| V dobro | `Fixed assets, at cost` (sredstvo) | Nabavna vrednost |

Kupnina od prodaje, zabeležena na nabavno vrednost sredstva z datumom, ki ni poznejši od datuma odtujitve, zmanjša znesek, ki gre v izgubo pri odtujitvi. Glejte [Opredmetena sredstva](/assets/fixed-assets/).

## Zaloge

### Odpis blaga

| | Konto | Znesek |
|---|---|---|
| V breme | Izbrani konto odpisa (privzeto: konto stroškov za odpis blaga) | Količina × strošek na enoto na ta datum |
| V dobro | `Inventory on hand` | Enako |

### Proizvodnica

| | Konto | Znesek |
|---|---|---|
| V dobro | `Inventory on hand`, za vsak material | Količina × strošek na enoto |
| V dobro | Vsak dodani konto stroškov, ki niso zaloge | Vneseni znesek |
| V breme | `Inventory on hand`, za končni izdelek | Vsota zgornjega |

### Strošek na enoto

Vsak zgoraj omenjeni »strošek na enoto« je vnos za artikel v `Settings` → `Inventory Unit Costs` z najpoznejšim datumom, ki ni poznejši od datuma transakcije. Če vnosa ni, je strošek nič. Glejte [Vrednotenje zalog](/inventory/costing/).

## Temeljnica

Natanko tiste knjižbe v breme in v dobro, ki ste jih vnesli, ter davčne vrstice, kjer je uporabljena davčna koda. Neizravnana razlika se knjiži na `Suspense`.

## Otvoritveni saldi

Vsak otvoritveni saldo se knjiži na svoj konto, nasprotno stran pa dobi s konta `Retained earnings`. Otvoritveni saldi so pred vsemi transakcijami z datumom. Glejte [Otvoritveni saldi](/accountants/starting-balances/).

## Davek

| Na vrstici | Knjižba |
|---|---|
| Znesek brez davka | Neto na konto vrstice; davek se prišteje in knjiži na konto davčne kode |
| Znesek z davkom | Davek = znesek ÷ (100 + stopnja) × stopnja, izloči se iz zneska; preostanek na konto vrstice |
| Koda z možnostjo `Reverse charged` | Davek se knjiži dvakrat, v breme in v dobro, tako da je skupni učinek nič |
| Koda z možnostjo `Pass-through (100%)` | Celoten znesek vrstice na konto davčne kode |
| Koda z več stopnjami | Vsak sestavni del na svoj konto |

## Knjižbe, ki jih Manager doda pri poročanju

Te se ne shranjujejo in niso vezane na dokument. Izračunajo se vsakič, ko se poročilo pripravi.

| Knjižba | Kaj naredi | Glejte |
|---|---|---|
| Dobiček v kapital | Vsaka knjižba na konto prihodkov ali stroškov se v bilanci stanja šteje tudi v `Retained earnings` | [Zaključek leta](/accountants/year-end/) |
| Prevrednotenje tujih valut | Vsak saldo v tuji valuti preračuna po zadnjem tečaju, ki ni poznejši od datuma poročila; razlika gre na `Foreign exchange gains (losses)` | [Tečajni dobički in izgube](/currencies/gains-and-losses/) |
| Prevrednotenje naložb | Vsako naložbo preračuna na količino × zadnja tržna cena; razlika gre na `Investment gains (losses)` | [Naložbe](/assets/investments/) |
| Negativna zaloga | Vrednost artiklov, katerih količina v lasti je nič ali negativna, prenese s konta `Inventory on hand` na `Negative inventory clearing` | [Težave z zalogami](/inventory/troubleshooting/) |
| Samodejno povezovanje računov | Prejeme, plačila in dobropise, pri katerih račun ni naveden, pripiše računom po vrstnem redu datumov zapadlosti | [Prejemanje plačil](/sales/getting-paid/) |
| Plačana realizacija | Kadar poročilo uporablja `Cash basis`: odstrani neplačani delež prihodkov, stroškov in davka vsakega računa | [Dobiček ni denar](/concepts/profit-vs-cash/) |
| Medoddelčno posojilo | Izravna vsak oddelek, kadar transakcija sega čez več oddelkov | [Oddelki in projekti](/accountants/divisions-and-projects/) |
