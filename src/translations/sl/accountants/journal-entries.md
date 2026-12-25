---
title: "Temeljnice"
description: "Kdaj uporabiti temeljnico in kdaj ne, kako izpolniti obrazec ter pogosti popravki s primeri."
sourceHash: "f523927e0799"
---
Temeljnica je edino mesto v Managerju, kjer zneske v breme in v dobro vpisujete sami. Namenjena je popravkom, ki jih ne pokriva noben drug dokument.

## Kdaj jo uporabiti in kdaj ne

Kadar obstaja namenski zavihek, uporabite tega. Daje vam številčenje, statuse, izpiske in poročila, ki jih temeljnica ne daje.

| Temeljnice ne uporabljajte za | Namesto nje uporabite |
|---|---|
| Prejeti ali plačani denar | `Receipts`, `Payments` |
| Prenos denarja med vašimi računi | `Inter Account Transfers` |
| Prodaje in nabave z odloženim plačilom | `Sales Invoices`, `Purchase Invoices` |
| Plače | `Payslips` |
| Amortizacijo | `Depreciation Entries` |
| Izgube zalog | `Inventory Write-offs` |
| Otvoritvene salde | `Settings` → `Starting Balances` |

Temeljnico uporabite za:

- vnaprej vračunane stroške in predplačila ob koncu obdobja,
- popravek zneska, ki je bil knjižen na napačen konto, kadar izvirnika ne morete urediti,
- razporeditev dobička na kapitalske račune družbenikov,
- razglasitev dividende,
- evidentiranje obresti, pripisanih posojilu,
- odpis neizterljive terjatve,
- prerazvrstitev med konti bilance stanja.

## Izpolnjevanje obrazca

Odprite `Journal Entries` in kliknite `New Journal Entry`.

| Polje | Kaj vnesete |
|---|---|
| `Date` | Datum, na katerega se popravek nanaša |
| `Reference` | Številko. Označite `Automatic reference`, da Manager temeljnice oštevilči namesto vas |
| `Narration` | Zakaj se temeljnica knjiži. Napišite ga za človeka, ki ga bo bral čez dve leti |
| `Currency` | Samo, če je temeljnica v tuji valuti |

Vsaka vrstica ima:

| Stolpec | Kaj vnesete |
|---|---|
| `Account` | Konto. Nadzorni konti zahtevajo stranko, dobavitelja, zaposlenega, sredstvo in tako naprej |
| `Description` | Neobvezna podrobnost za vrstico |
| `Debit` ali `Credit` | Znesek, samo na eni strani |
| `Tax Code` | Samo, če naj bo vrstica prikazana v davčnih poročilih. Glejte [Vrstice z davčno kodo](#lines-with-a-tax-code) |
| `Project`, `Division` | Če ju uporabljate in ju konto dopušča |

Za več vrstic kliknite `Add line`. Temeljnica potrebuje vsaj dve.

**Zneski v breme morajo biti enaki zneskom v dobro.** Manager med delom razliko prikazuje z oznako `Out of balance`. Na seznamu stolpec `Status` kaže vrednost `Balanced` ali `Unbalanced`. Morebitna razlika v neuravnoteženi temeljnici se knjiži na konto `Suspense`, tako da so knjige kot celota še vedno uravnotežene.

Možnosti pod vrsticami:

- `Column` → `Item`, `Description`, `Qty`: dodatni stolpci za temeljnice, ki premikajo artikle na zalogi, na primer za [vnos najdenega blaga v zalogo](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: ali se vrstice z davčno kodo v davčnih poročilih štejejo kot prodaja ali kot nabava.
- `Cash transaction for cash flow statement purposes`: označite, če temeljnica predstavlja denarno gibanje.

### Vrstice z davčno kodo

Na temeljnici je znesek z davčno kodo (na zaslonu »Davek«) vedno znesek **z vključenim** davkom. Manager ga razdeli: neto del gre na konto v vrstici, davčni del pa na konto davka, na isto stran. Vrstice brez davčne kode se knjižijo v celoti.

Kadar ima katera koli vrstica davčno kodo, se pojavi polje `For tax purposes, this is`. Izberite `sale or sale adjustment` ali `purchase or purchase adjustment`, da davek pristane na pravi strani vaših davčnih poročil.

::: example Prenos obdavčenega stroška na opredmeteno sredstvo
Nosilec za nov tovornjak je stal 100.00 z vključenim 10-odstotnim davkom in je bil evidentiran kot strošek motornih vozil z uveljavljenim odbitkom davka. Vaš računovodja odloči, da celotnih 100.00 skupaj z davkom sodi v nabavno vrednost tovornjaka in da davka ni mogoče odbiti.

| Konto | Davčna koda | V breme | V dobro |
|---|---|--:|--:|
| Nabavna vrednost opred. sred. → tovornjak | | 100.00 | |
| Stroški motornih vozil | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Nabavna vrednost tovornjaka se poveča za 100.00. Strošek se zmanjša za 90.91, kolikor je bilo nanj prvotno knjiženo, uveljavljeni odbitek davka v znesku 9.09 pa se stornira.
:::

## Primeri

Zneski so zgledi. Imena kontov, ki niso Managerjevi vgrajeni konti, so konti, ki bi jih ustvarili sami.

### Vnaprej vračunan strošek

Elektrika, porabljena decembra, 400, bo zaračunana januarja.

| Konto | V breme | V dobro |
|---|--:|--:|
| Elektrika | 400.00 | |
| Vnaprej vračunani stroški | | 400.00 |

Datum: 31. december. Ko januarja prispe račun, prejeti račun vnesite na konto »Vnaprej vračunani stroški« namesto na konto `Electricity`.

### Evidentiranje predplačila

Dne 1. oktobra ste plačali 1,200 za enoletno zavarovanje in plačilo evidentirali na kontu »Vnaprej plačani stroški«. Na dan 31. decembra so porabljeni trije meseci.

| Konto | V breme | V dobro |
|---|--:|--:|
| Zavarovanje | 300.00 | |
| Vnaprej plačani stroški | | 300.00 |

### Odpis neizterljive terjatve

Stranka računa 1042 za 950 ne bo nikoli plačala.

| Konto | V breme | V dobro |
|---|--:|--:|
| Odpisi terjatev | 950.00 | |
| Konti prejemov → stranka → račun 1042 | | 950.00 |

Račun je nato prikazan kot plačan. Prihodek ostane tam, kjer je bil prvotno evidentiran, zato vaši podatki o prodaji prodajo še vedno kažejo, strošek na kontu »Odpisi terjatev« pa jo izniči.

Odpis je namenjen denarju, ki ga ne morete izterjati. Vrnjeno blago, znižanja cen in vračila na podlagi garancije so [dobropisi](/sales/credit-notes/), ne neizterljive terjatve.

**Če je račun vključeval davek**, je temeljnica odvisna od vaših davčnih pravil. Vprašajte svojega računovodjo, katero velja. Vzemimo račun za 350.00 in 10 % davka, skupaj 385.00.

*Davek je še vedno treba plačati, čeprav plačila niste nikoli prejeli.* Odpišite celotnih 385.00 brez davčne kode v vrstici. Davek v znesku 35.00 postane del vaše izgube.

| Konto | V breme | V dobro |
|---|--:|--:|
| Odpisi terjatev | 385.00 | |
| Konti prejemov → stranka → račun | | 385.00 |

*Davek je mogoče zahtevati nazaj.* Vnesite enake zneske, v vrstico »Odpisi terjatev« vpišite davčno kodo z računa in polje `For tax purposes, this is` nastavite na `sale or sale adjustment`. Manager knjiži 350.00 na konto »Odpisi terjatev« in zmanjša konto `Tax payable` za 35.00.

| Konto | Davčna koda | V breme | V dobro |
|---|---|--:|--:|
| Odpisi terjatev | 10% | 385.00 | |
| Konti prejemov → stranka → račun | | | 385.00 |

**Če stranka na koncu vendarle plača**, odpisa ne brišite. Na dan, ko to izveste, knjižite nasprotno temeljnico: v breme konta `Accounts receivable` za stranko in račun, v dobro konta »Odpisi terjatev«, z enako davčno kodo, če ste jo uporabili. Račun je spet neplačan in prejem nanj evidentirate na običajen način.

### Pobot tega, kar vam dolguje stranka, s tem, kar dolgujete vi njej

Neko podjetje je hkrati vaša stranka in vaš dobavitelj. Vam dolguje 1,000 po izdanem računu, vi pa njemu 200 po prejetem računu. Dogovorite se, da eno pobotate z drugim.

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti plačil → dobavitelj → prejeti račun | 200.00 | |
| Konti prejemov → stranka → izdani račun | | 200.00 |

Znesek je manjši od obeh saldov. Prejeti račun je prikazan kot plačan, na izdanem računu pa ostane 800 za izterjavo.

Če gre za več računov, v obeh vrsticah pustite polje `Invoice` na vrednosti `Automatic`. Manager znesek najprej uporabi za račune z najzgodnejšimi roki zapadlosti.

Temeljnica je interni zapis in drugi strani ni treba poslati ničesar, zato se o pobotu z njo dogovorite pisno. Če bi raje izmenjali dokumente, ji kot stranki izdajte [dobropis](/sales/credit-notes/), zanjo kot dobavitelja pa vnesite [bremepis](/purchases/debit-notes/), vsakega za znesek, ki se pobota.

### Pripis obresti posojilu

Banka je saldu vašega posojila pripisala 85 obresti.

| Konto | V breme | V dobro |
|---|--:|--:|
| Stroški obresti | 85.00 | |
| Bančno posojilo | | 85.00 |

### Delitev dobička med družbenike

Dobiček leta v znesku 60,000 se enakovredno razdeli med dva družbenika.

| Konto | V breme | V dobro |
|---|--:|--:|
| Prehodni konto kapitala | 60,000.00 | |
| Kapitalski računi → Družbenik A → Delež dobička | | 30,000.00 |
| Kapitalski računi → Družbenik B → Delež dobička | | 30,000.00 |

Glejte [Kapitalski računi](/assets/capital-accounts/).

### Razglasitev dividende

| Konto | V breme | V dobro |
|---|--:|--:|
| Prehodni konto kapitala | 10,000.00 | |
| Obveznosti za dividende | | 10,000.00 |

Poznejše izplačilo je plačilo na konto »Obveznosti za dividende«.

## Ponavljajoče se temeljnice

Za temeljnico, ki jo knjižite vsak mesec, na primer za postopni prenos predplačila v stroške, nastavite ponavljajočo se temeljnico pod `Settings` → `Recurring Transactions`. Glejte [Ponavljajoče se transakcije](/customize/recurring-transactions/).

## Storniranje temeljnice

Manager nima gumba za storno. Če želite v naslednjem obdobju stornirati vnaprej vračunan strošek, odprite temeljnico z gumbom `View`, kliknite `Clone`, spremenite datum in zamenjajte zneska v breme in v dobro.
