---
title: "Šta knjiži svaka transakcija"
description: "Pregled: dugovna i potražna knjiženja koja Manager izvodi iz svake vrste dokumenta, uključujući učinke poreza, zaliha i stranih valuta."
sourceHash: "68c539744401"
---
Manager čuva dokumente i iz njih izvodi glavnu knjigu. Ova stranica navodi šta svaki dokument knjiži. Koristite je da predvidite učinak dokumenta, da objasnite neki iznos ili kada pišete softver koji izrađuje dokumente putem [API-ja](/admin/api/).

Konvencije:

- **D** znači duguje, **P** potražuje.
- Knjiženja nose datum dokumenta, osim ako je navedeno drugačije.
- „Konto reda“ znači konto odabran na redu ili konto koji proizlazi iz stavke na redu.
- Kontrolni računi se uvijek knjiže zajedno sa svojim podračunom: kupcem, dobavljačem, zaposlenikom, sredstvom i tako dalje.
- Iznosi se preračunavaju u osnovnu valutu po kursu dokumenta.

## Dokumenti koji ne knjiže ništa

Oni evidentiraju namjere ili fizička kretanja. Nikada ne utiču na saldo nekog konta.

| Dokument | Učinak |
|---|---|
| Prodajna ponuda, ponuda za kupovinu | Nikakav |
| Prodajna narudžba | `Qty reserved` |
| Narudžbenica dobavljaču | `Qty on order` |
| Dostavnica | `Qty on hand` se smanjuje. `Qty to deliver` se smanjuje, ili se `Qty to invoice` povećava ako roba još nije fakturisana |
| Primka | `Qty on hand` se povećava. `Qty to receive` se smanjuje, ili se `Qty awaiting invoice` povećava ako roba još nije fakturisana |
| Prijenos zaliha | `Qty on hand` se premješta između lokacija |

Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Banka i gotovina

### Priznanica

| | Konto |
|---|---|
| D | Bankovni ili gotovinski račun (unutar `Cash & cash equivalents`), za ukupan iznos |
| P | Konto reda, za neto iznos svakog reda |
| P | Konto šifre poreza (obično `Tax payable`), za porez na svakom redu |

Dodatni učinci:

- Red s artiklom zalihe je gotovinska prodaja: knjiži i par knjiženja troška prodaje prikazan pod naslovom Prodajna faktura te smanjuje `Qty on hand` i `Qty owned`.
- Red bez konta knjiži se na `Suspense` (prolazni konto).
- Uz `Fixed total`, svaka razlika između ukupnog iznosa i redova knjiži se na `Suspense`.

### Isplata

| | Konto |
|---|---|
| D | Konto reda, za neto iznos svakog reda |
| D | Konto šifre poreza, za porez na svakom redu |
| P | Bankovni ili gotovinski račun, za ukupan iznos |

Red s artiklom zalihe knjiži se na dugovnu stranu konta `Inventory on hand` i povećava `Qty on hand` i `Qty owned`.

### Prijenos između računa

| | Konto |
|---|---|
| D | Bankovni račun na koji je novac primljen |
| P | Bankovni račun s kojeg je novac isplaćen |

Oba bankovna računa knjiže se direktno. Konto `Inter Account Transfers` koristi se samo kada je prijenos evidentiran kao zasebna isplata i priznanica, obje proknjižene na njega: pogledajte [Prijenosi između računa](/banking/transfers/).

### Usaglašavanje bankovnog računa

Ne knjiži ništa. Upoređuje saldo na izvodu s transakcijama koje je banka obradila.

## Prodaja

### Prodajna faktura

| | Konto |
|---|---|
| D | `Accounts receivable` (kupac, ova faktura), za ukupan iznos |
| P | Konto reda, za neto iznos svakog reda. Za artikal zalihe: `Inventory - sales` ili prilagođeni konto prihoda tog artikla |
| P | Konto šifre poreza, za porez |

Za svaki red s artiklom zalihe još i:

| | Konto | Iznos |
|---|---|---|
| D | `Inventory - cost` ili prilagođeni konto rashoda tog artikla | Količina × cijena po jedinici artikla na datum fakture |
| P | `Inventory on hand` | Isti iznos |

Opcije:

| Opcija | Knjiženje |
|---|---|
| `Rounding` | Razlika od zaokruživanja na `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (kupac), P `Accounts receivable`, za odbijeni iznos |

Količine: `Qty owned` se smanjuje. `Qty to deliver` se povećava, ili se `Qty on hand` smanjuje ako je označeno `Also acts as delivery note`. Ako je roba isporučena prije fakture, `Qty to invoice` se smanjuje, a `Qty to deliver` se ne mijenja.

### Knjižno odobrenje

Suprotno od prodajne fakture.

| | Konto |
|---|---|
| D | Konto reda, neto |
| D | Konto šifre poreza, porez |
| P | `Accounts receivable` (kupac; odabrana faktura ili automatski uparena) |

Za artikle zaliha: D `Inventory on hand`, P `Inventory - cost`, po cijeni po jedinici na datum knjižnog odobrenja.

### Naknada za kašnjenje plaćanja

| | Konto |
|---|---|
| D | `Accounts receivable` (kupac, ta faktura) |
| P | `Late payment fees` |

### Naplativo vrijeme

| Kada | D | P |
|---|---|---|
| Uneseno | `Billable time` (kupac) | `Billable time - movement` |
| Fakturisano, na datum fakture | `Billable time - movement` | `Billable time` (kupac) |
| | (a red fakture knjiži se na potražnu stranu konta `Billable time - invoiced`) | |
| Otpisano, na datum otpisa | `Billable time - movement` | `Billable time` (kupac) |

### Potvrda o porezu po odbitku

| | Konto |
|---|---|
| D | `Withholding tax` |
| P | `Withholding tax receivable` (kupac) |

## Nabavka

### Račun nabavke

| | Konto |
|---|---|
| D | Konto reda, neto. Za artikal zalihe: `Inventory on hand` |
| D | Konto šifre poreza, porez |
| P | `Accounts payable` (dobavljač, ovaj račun), za ukupan iznos |

Opcije:

| Opcija | Knjiženje |
|---|---|
| `Freight-in` | Iznos prevoza dodaje se redovima sa zalihama srazmjerno njihovoj vrijednosti |
| `Withholding tax` | D `Accounts payable`, P `Withholding tax payable` (dobavljač) |

Količine: `Qty owned` se povećava. `Qty to receive` se povećava, ili se `Qty on hand` povećava ako je označeno `Also acts as goods receipt`. Ako je roba primljena prije računa, `Qty awaiting invoice` se smanjuje, a `Qty to receive` se ne mijenja.

### Knjižno terećenje

Suprotno od računa nabavke: D `Accounts payable`; P konto reda ili `Inventory on hand`; P porez.

### Zahtjev za nadoknadu troškova

| | Konto |
|---|---|
| D | Konto reda, neto |
| D | Konto šifre poreza, porez |
| P | Zavisi od polja `Paid by`: zaposlenik → `Employee clearing account`; konto kapitala → `Capital Accounts` (konta kapitala); platilac zahtjeva za nadoknadu troškova → `Expense claims` |

## Plate

### Platna lista

| | Konto | Iznos |
|---|---|---|
| D | Konto rashoda svake stavke zarade | Zarade |
| P | Konto svake stavke odbitka | Odbici |
| P | `Employee clearing account` (zaposlenik) | Neto plata = zarade − odbici |
| D | Konto rashoda svake stavke doprinosa | Doprinosi |
| P | Konto obaveza svake stavke doprinosa | Doprinosi |

## Imovina

### Unos amortizacije stalnih sredstava

| | Konto |
|---|---|
| D | `Fixed assets - depreciation` ili prilagođeni konto rashoda tog sredstva |
| P | `Fixed assets, accumulated depreciation` (sredstvo) |

### Unos amortizacije nematerijalne imovine

| | Konto |
|---|---|
| D | `Intangible assets - amortization` |
| P | `Intangible assets, accumulated amortization` (sredstvo) |

### Rashodovanje stalnog sredstva ili nematerijalne imovine

Nije dokument: proizlazi iz označavanja polja za rashodovanje na sredstvu. Na datum rashoda:

| | Konto | Iznos |
|---|---|---|
| D | Akumulirana amortizacija (sredstvo) | Akumulirana amortizacija |
| D | `Fixed assets - loss on disposal` ili odabrani konto | Knjigovodstvena vrijednost |
| P | `Fixed assets, at cost` (sredstvo) | Nabavna vrijednost |

Prihod od prodaje evidentiran na nabavnu vrijednost sredstva, s datumom na dan rashoda ili prije njega, smanjuje iznos koji ide na gubitak pri rashodu. Pogledajte [Stalna sredstva](/assets/fixed-assets/).

## Zalihe

### Otpis zaliha

| | Konto | Iznos |
|---|---|---|
| D | Odabrani konto otpisa (zadano: konto rashoda „Otpisi zaliha“) | Količina × cijena po jedinici na taj datum |
| P | `Inventory on hand` | Isti iznos |

### Nalog za proizvodnju

| | Konto | Iznos |
|---|---|---|
| P | `Inventory on hand`, za svaki materijal | Količina × cijena po jedinici |
| P | Svaki dodani konto troška koji nije zaliha | Uneseni iznos |
| D | `Inventory on hand`, za gotov proizvod | Zbir gore navedenog |

### Cijena po jedinici

Svaka gore spomenuta „cijena po jedinici“ je unos tog artikla u `Settings` → `Inventory Unit Costs` s najkasnijim datumom koji je na datum transakcije ili prije njega. Ako unosa nema, trošak je nula. Pogledajte [Obračun troška zaliha](/inventory/costing/).

## Unos u dnevnik

Tačno ona dugovna i potražna knjiženja koja su unesena, plus redovi poreza tamo gdje se koristi šifra poreza. Razlika zbog neravnoteže knjiži se na `Suspense`.

## Početna stanja

Svako početno stanje knjiži se na svoj konto, a protustavku uzima s konta `Retained earnings`. Početna stanja dolaze prije svih datiranih transakcija. Pogledajte [Početna stanja](/accountants/starting-balances/).

## Porez

| Na redu | Knjiženje |
|---|---|
| Iznos bez poreza | Neto na konto reda; porez se dodaje i knjiži na konto šifre poreza |
| Iznos s porezom | Porez = iznos ÷ (100 + stopa) × stopa, izdvaja se iz iznosa; ostatak ide na konto reda |
| Šifra s oznakom `Reverse charged` | Porez se knjiži dvaput, na dugovnu i na potražnu stranu, pa je zbir nula |
| Šifra s oznakom `Pass-through (100%)` | Cijeli iznos reda ide na konto šifre poreza |
| Šifra s više stopa | Svaka komponenta na svoj konto |

## Knjiženja koja Manager dodaje pri izvještavanju

Ona se ne čuvaju i nisu vezana za dokument. Izračunavaju se svaki put kada se izvještaj pokrene.

| Knjiženje | Šta radi | Pogledajte |
|---|---|---|
| Dobit u kapital | Svako knjiženje na konto prihoda ili rashoda računa se i u `Retained earnings` u bilansu stanja | [Kraj godine](/accountants/year-end/) |
| Revalorizacija strane valute | Ponovo iskazuje svaki saldo u stranoj valuti po posljednjem kursu na datum izvještaja ili prije njega; razlika ide na `Foreign exchange gains (losses)` | [Kursni dobici i gubici](/currencies/gains-and-losses/) |
| Revalorizacija investicija | Ponovo iskazuje svaku investiciju kao količina × posljednja tržišna cijena; razlika ide na `Investment gains (losses)` | [Investicije](/assets/investments/) |
| Negativne zalihe | Premješta vrijednost artikala čija je količina u vlasništvu nula ili negativna s konta `Inventory on hand` na `Negative inventory clearing` | [Problemi sa zalihama](/inventory/troubleshooting/) |
| Automatsko uparivanje faktura | Priznanice, isplate i odobrenja koji ne navode fakturu primjenjuje na fakture po redoslijedu datuma dospijeća | [Naplata](/sales/getting-paid/) |
| Gotovinska osnova | Kada izvještaj koristi `Cash basis`: uklanja neplaćeni dio prihoda, rashoda i poreza svake fakture | [Dobit nije novac](/concepts/profit-vs-cash/) |
| Interdivizionijski zajam | Uravnotežuje svaku diviziju kada transakcija obuhvata više divizija | [Divizije i projekti](/accountants/divisions-and-projects/) |
