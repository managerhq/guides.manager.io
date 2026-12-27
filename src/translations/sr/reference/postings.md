---
title: "Šta knjiži svaka transakcija"
description: "Pregled: dugovne i potražne stavke koje Manager izvodi iz svake vrste dokumenta, uključujući uticaj poreza, zaliha i stranih valuta."
sourceHash: "68c539744401"
---
Manager čuva dokumente i iz njih izvodi glavnu knjigu. Na ovoj strani je navedeno šta knjiži svaki dokument. Koristite je da predvidite efekat dokumenta, da objasnite neki iznos ili kada pišete softver koji pravi dokumente preko [API-ja](/admin/api/).

Pravila zapisa:

- **D** znači duguje, **P** potražuje.
- Knjiženja nose datum dokumenta, osim ako je navedeno drugačije.
- „Konto reda“ znači konto izabran u redu ili konto koji proizlazi iz stavke u redu.
- Kontrolni računi se uvek knjiže zajedno sa svojim analitičkim kontom: kupcem, dobavljačem, zaposlenim, sredstvom i tako dalje.
- Iznosi se preračunavaju u osnovnu valutu po deviznom kursu dokumenta.

## Dokumenti koji ne knjiže ništa

Oni beleže namere ili fizička kretanja. Nikada ne utiču na saldo nekog konta.

| Dokument | Efekat |
|---|---|
| Ponuda kupcu, ponuda dobavljača | Nema |
| Porudžbina kupca (u Manageru „Predračun“) | `Qty reserved` |
| Narudžbenica | `Qty on order` |
| Otpremnica | `Qty on hand` se smanjuje. `Qty to deliver` se smanjuje, ili se `Qty to invoice` povećava ako roba još nije fakturisana |
| Prijemnica (u Manageru „Ulaz Zaliha“) | `Qty on hand` se povećava. `Qty to receive` (količina koja tek treba da se primi, iako je naziv na ekranu „primljena“) se smanjuje, ili se `Qty awaiting invoice` povećava ako roba još nije fakturisana |
| Prenos zaliha (u Manageru „Dislokacija Zaliha“) | `Qty on hand` prelazi sa jedne lokacije na drugu |

Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Banka i gotovina

### Uplata

| | Konto |
|---|---|
| D | Bankarski ili gotovinski račun (u okviru konta `Cash & cash equivalents`), za ukupan iznos |
| P | Konto reda, za neto iznos svakog reda |
| P | Konto poreske šifre (obično `Tax payable`), za porez u svakom redu |

Dodatni efekti:

- Red sa stavkom zaliha je gotovinska prodaja: on knjiži i par stavki za nabavnu vrednost prodate robe prikazan kod izlazne fakture i smanjuje `Qty on hand` (fizički kod vas) i `Qty owned` (u vašem vlasništvu).
- Red bez konta knjiži se na `Suspense`.
- Uz opciju `Fixed total`, svaka razlika između ukupnog iznosa i redova knjiži se na `Suspense`.

### Isplata

| | Konto |
|---|---|
| D | Konto reda, za neto iznos svakog reda |
| D | Konto poreske šifre, za porez u svakom redu |
| P | Bankarski ili gotovinski račun, za ukupan iznos |

Red sa stavkom zaliha zadužuje `Inventory on hand` i povećava `Qty on hand` i `Qty owned`.

### Interni transfer

| | Konto |
|---|---|
| D | Bankarski račun na koji je novac primljen |
| P | Bankarski račun sa kojeg je novac isplaćen |

Oba bankarska računa knjiže se direktno. Konto `Inter Account Transfers` koristi se samo kada se transfer evidentira kao zasebna isplata i uplata, obe knjižene na njega: pogledajte [Prenosi između računa](/banking/transfers/).

### Bankarsko usaglašavanje

Ne knjiži ništa. Upoređuje saldo sa izvoda sa transakcijama koje je banka obradila.

## Prodaja

### Izlazna faktura

| | Konto |
|---|---|
| D | `Accounts receivable` (kupac, ova faktura), za ukupan iznos |
| P | Konto reda, za neto iznos svakog reda. Za stavku zaliha: `Inventory - sales` ili prilagođeni konto prihoda te stavke |
| P | Konto poreske šifre, za porez |

Za svaki red sa stavkom zaliha još i:

| | Konto | Iznos |
|---|---|---|
| D | `Inventory - cost` ili prilagođeni konto troškova te stavke | Količina × jedinični trošak stavke na datum fakture |
| P | `Inventory on hand` | Isti iznos |

Opcije:

| Opcija | Knjiženje |
|---|---|
| `Rounding` | Razlika od zaokruživanja ide na `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (kupac), P `Accounts receivable`, za odbijeni iznos |

Količine: `Qty owned` se smanjuje. `Qty to deliver` se povećava, ili se `Qty on hand` smanjuje ako je označeno `Also acts as delivery note`. Ako je roba isporučena pre fakture, `Qty to invoice` se smanjuje, a `Qty to deliver` se ne menja.

### Knjižno odobrenje

Obrnuto od izlazne fakture.

| | Konto |
|---|---|
| D | Konto reda, neto |
| D | Konto poreske šifre, porez |
| P | `Accounts receivable` (kupac; izabrana faktura ili automatski povezana) |

Za stavke zaliha: D `Inventory on hand`, P `Inventory - cost`, po jediničnom trošku na datum knjižnog odobrenja.

### Naknada za kašnjenje uplate

| | Konto |
|---|---|
| D | `Accounts receivable` (kupac, faktura) |
| P | `Late payment fees` |

### Naplativo vreme

| Kada | D | P |
|---|---|---|
| Pri unosu | `Billable time` (kupac) | `Billable time - movement` |
| Pri fakturisanju, na datum fakture | `Billable time - movement` | `Billable time` (kupac) |
| | (a red fakture odobrava `Billable time - invoiced`) | |
| Pri otpisu, na datum otpisa | `Billable time - movement` | `Billable time` (kupac) |

### Potvrda o porezu po odbitku

| | Konto |
|---|---|
| D | `Withholding tax` |
| P | `Withholding tax receivable` (kupac) |

## Nabavka

### Ulazna faktura

| | Konto |
|---|---|
| D | Konto reda, neto. Za stavku zaliha: `Inventory on hand` |
| D | Konto poreske šifre, porez |
| P | `Accounts payable` (dobavljač, ova faktura), za ukupan iznos |

Opcije:

| Opcija | Knjiženje |
|---|---|
| `Freight-in` | Iznos prevoza dodaje se redovima sa zalihama srazmerno njihovoj vrednosti |
| `Withholding tax` | D `Accounts payable`, P `Withholding tax payable` (dobavljač) |

Količine: `Qty owned` se povećava. `Qty to receive` se povećava, ili se `Qty on hand` povećava ako je označeno `Also acts as goods receipt`. Ako je roba primljena pre fakture, `Qty awaiting invoice` se smanjuje, a `Qty to receive` se ne menja.

### Knjižno zaduženje

Obrnuto od ulazne fakture: D `Accounts payable`; P konto reda ili `Inventory on hand`; P porez.

### Potraživanje troškova

| | Konto |
|---|---|
| D | Konto reda, neto |
| D | Konto poreske šifre, porez |
| P | Zavisi od polja `Paid by`: zaposleni → `Employee clearing account`; račun kapitala → `Capital Accounts`; drugo lice koje plaća troškove → `Expense claims` |

## Zarade

### Platna lista

| | Konto | Iznos |
|---|---|---|
| D | Konto troškova svake stavke zarade | Zarada |
| P | Konto svake stavke odbitka | Odbici |
| P | `Employee clearing account` (zaposleni) | Neto zarada = zarada − odbici |
| D | Konto troškova svake stavke doprinosa | Doprinosi |
| P | Konto obaveza svake stavke doprinosa | Doprinosi |

## Imovina

### Unos amortizacije stalne imovine

| | Konto |
|---|---|
| D | `Fixed assets - depreciation` ili prilagođeni konto troškova tog sredstva |
| P | `Fixed assets, accumulated depreciation` (sredstvo) |

### Unos amortizacije nematerijalne imovine

| | Konto |
|---|---|
| D | `Intangible assets - amortization` |
| P | `Intangible assets, accumulated amortization` (sredstvo) |

### Otuđenje stalnog ili nematerijalnog sredstva

Nije dokument: nastaje kada na sredstvu označite polje za otuđenje. Na datum otuđenja:

| | Konto | Iznos |
|---|---|---|
| D | Akumulirana amortizacija (sredstvo) | Akumulirana amortizacija |
| D | `Fixed assets - loss on disposal` ili izabrani konto | Knjigovodstvena vrednost |
| P | `Fixed assets, at cost` (sredstvo) | Nabavna vrednost |

Prihod od prodaje knjižen na nabavnu vrednost sredstva, sa datumom na dan otuđenja ili pre njega, smanjuje iznos koji ide na gubitak od otuđenja. Pogledajte [Stalna imovina i amortizacija](/assets/fixed-assets/).

## Zalihe

### Otpis zaliha

| | Konto | Iznos |
|---|---|---|
| D | Izabrani konto otpisa (podrazumevano: konto troškova za otpis zaliha) | Količina × jedinični trošak na taj datum |
| P | `Inventory on hand` | Isti iznos |

### Nalog proizvodnji

| | Konto | Iznos |
|---|---|---|
| P | `Inventory on hand`, za svaki materijal | Količina × jedinični trošak |
| P | Svaki dodati konto troškova van zaliha | Uneti iznos |
| D | `Inventory on hand`, za gotov proizvod | Zbir gornjih iznosa |

### Jedinični trošak

Svaki „jedinični trošak“ naveden gore jeste unos za tu stavku u `Settings` → `Inventory Unit Costs` sa najkasnijim datumom koji je na dan transakcije ili pre njega. Ako unosa nema, trošak je nula. Pogledajte [Obračun troškova zaliha](/inventory/costing/).

## Nalog za knjiženje

Tačno one dugovne i potražne stavke koje ste uneli, uz poreske redove tamo gde je upotrebljena poreska šifra. Razlika zbog koje nalog nije u ravnoteži knjiži se na `Suspense`.

## Početna stanja

Svako početno stanje knjiži se na svoj konto, a protivstavka mu je `Retained earnings`. Početna stanja dolaze pre svih transakcija sa datumom. Pogledajte [Početna stanja](/accountants/starting-balances/).

## Porez

| U redu | Knjiženje |
|---|---|
| Iznos bez poreza | Neto na konto reda; porez se dodaje i knjiži na konto poreske šifre |
| Iznos sa porezom | Porez = iznos ÷ (100 + stopa) × stopa, izdvaja se iz iznosa; ostatak ide na konto reda |
| Šifra sa oznakom `Reverse charged` | Porez se knjiži dvaput, kao duguje i kao potražuje, pa je zbir nula |
| Šifra sa oznakom `Pass-through (100%)` | Ceo iznos reda ide na konto poreske šifre |
| Šifra sa više stopa | Svaka komponenta ide na svoj konto |

## Stavke koje Manager dodaje pri izveštavanju

One se ne čuvaju i nisu vezane za dokument. Izračunavaju se svaki put kada se izveštaj pokrene.

| Stavka | Šta radi | Pogledajte |
|---|---|---|
| Dobit u kapital | Svako knjiženje na konto prihoda ili troškova računa se i u `Retained earnings` u bilansu stanja | [Kraj godine](/accountants/year-end/) |
| Revalorizacija strane valute | Svaki saldo u stranoj valuti iskazuje ponovo po najnovijem kursu na datum izveštaja ili pre njega; razlika ide na `Foreign exchange gains (losses)` | [Kursni dobici i gubici](/currencies/gains-and-losses/) |
| Revalorizacija investicija | Svaku investiciju iskazuje ponovo kao količina × najnovija tržišna cena; razlika ide na `Investment gains (losses)` | [Investicije](/assets/investments/) |
| Negativne zalihe | Prenosi vrednost stavki čija je količina u vlasništvu nula ili negativna sa konta `Inventory on hand` na `Negative inventory clearing` | [Problemi sa zalihama](/inventory/troubleshooting/) |
| Automatsko povezivanje faktura | Uplate, isplate i odobrenja u kojima nije navedena faktura raspoređuje na fakture po redosledu datuma dospeća | [Naplata](/sales/getting-paid/) |
| Gotovinska osnova | Kada izveštaj koristi `Cash basis`: uklanja neplaćeni deo prihoda, troškova i poreza svake fakture | [Dobit nije novac](/concepts/profit-vs-cash/) |
| Interdivizijski zajam | Uravnotežuje svaki ogranak kada transakcija obuhvata više ogranaka | [Ogranci i projekti](/accountants/divisions-and-projects/) |
