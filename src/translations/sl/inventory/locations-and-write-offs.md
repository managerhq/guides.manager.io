---
title: "Skladišča, premestitve in odpisi"
description: "Spremljajte zalogo na več mestih, premeščajte jo med njimi in zabeležite zalogo, ki je izgubljena, poškodovana ali porabljena."
sourceHash: "83c1ffe0bb75"
---
## Skladišča

Če imate zalogo na več mestih, na primer v skladišču in trgovini, v dveh skladiščih ali v kombiju, lahko Manager spremlja količino na zalogi na vsakem od njih. Vsako tako mesto Manager imenuje skladišče.

### Nastavite skladišča

Pojdite na `Settings` → `Inventory Locations`. Vedno obstaja eno vgrajeno skladišče, privzeto, ki ga lahko preimenujete. Kliknite `New Inventory Location`, da dodate druga. Vsako ima polje `Name` in neobvezno polje `Code`.

Ko dodate prva skladišča, je vse, kar že imate, v privzetem skladišču. Preštejte, kaj je kje, nato pa blago premaknite s [premestitvami blaga](#inventory-transfers).

Ko skladišča ne uporabljate več, ga uredite in označite `Inactive`. S seznamov izgine, njegova zgodovina pa ostane.

### Uporabite jih

Ko imate več kot eno skladišče, dokumenti, ki blago fizično premikajo, vprašajo, kje:

| Dokument | Polje |
|---|---|
| Dobavnica | `To` |
| Dostavnica | `From` |
| Izdani račun z možnostjo `Also acts as delivery note` | `Inventory Location` |
| Prejeti račun z možnostjo `Also acts as goods receipt` | `Inventory Location` |
| Prejem, plačilo ali zahtevek za povračilo stroškov (v Managerju »plačani izdatek«) z artiklom na zalogi | `Inventory Location` |
| Odpis blaga, proizvodnica | `Inventory Location` |

Če polje pustite prazno, se uporabi privzeto skladišče.

### Oglejte si količine po skladiščih

- Na zavihku `Inventory Items` kliknite vrednost v stolpcu `Qty on hand` pri artiklu.
- `Reports` → `Inventory Quantity by Location`.

Skladišča veljajo samo za stolpec `Qty on hand`. Lastništvo in strošek se spremljata za artikel kot celoto: povprečni strošek je enak, kjerkoli je artikel.

## Premestitve blaga

Premestitev prestavi zalogo iz enega skladišča v drugo. Ne spremeni tega, koliko je v vaši lasti ali koliko je vredno, in ne vpliva na vaše konte.

Zavihek `Inventory Transfers` vklopite z gumbom `Customize`. Kliknite `New Inventory Transfer`.

| Polje | Kaj vnesti |
|---|---|
| `Date` | Kdaj je bilo blago premaknjeno |
| `Reference` | Neobvezno |
| `From` | Skladišče, ki ga je blago zapustilo |
| `To` | Skladišče, v katero je blago prišlo |
| Vrstice | `Item`, `Qty` |

Vrednost `Qty on hand` se v enem skladišču zmanjša in v drugem poveča. Skupna količina ostane nespremenjena.

Premestitev prestavi vse, kar je fizično tam, ne glede na to, ali je še v vaši lasti ali ste to stranki že zaračunali.

## Odpisi blaga

Odpis odstrani zalogo, ki je ni več iz drugega razloga kot zaradi prodaje:

- poškodovano, pretečeno ali ukradeno blago,
- primanjkljaj, ugotovljen pri popisu zalog,
- blago, ki ga je podjetje porabilo samo ali ga je razdalo kot vzorce.

Vklopite zavihek `Inventory Write-offs`. Kliknite `New Write-off`.

| Polje | Kaj vnesti |
|---|---|
| `Date` | Kdaj je izguba nastala ali je bila ugotovljena |
| `Reference` | Neobvezno |
| `Inventory Location` | Kje je bila zaloga |
| `Description` | Zakaj |
| Vrstice | `Inventory Item`, `Qty` |
| `Account` | Stroškovni konto, na katerega gre strošek. Za običajne izgube pustite privzetega |
| `Tax Code` | Če vaši davčni predpisi zahtevajo obračun davka od blaga, vzetega za lastno rabo |
| `Project`, `Division` | Če ju uporabljate |

### Kaj naredi

Vrednosti `Qty on hand` in `Qty owned` se zmanjšata. Strošek artiklov po njihovem strošku na enoto na ta dan se odstrani s konta `Inventory on hand`.

Odpis 3 enot s stroškom na enoto 6.00:

| Konto | V breme | V dobro |
|---|--:|--:|
| Odpis blaga | 18.00 | |
| Blago na zalogi | | 18.00 |

### Izbira drugega konta

| Primer | Konto |
|---|---|
| Razdani vzorci | Stroškovni konto za trženje |
| Blago, porabljeno v pisarni | Ustrezni stroškovni konto |
| Zaloga, ki je postala oprema podjetja | `Fixed assets, at cost`, nato sredstvo |
| Blago, ki ga je vzel lastnik | `Capital Accounts` → lastnik, kot umik kapitala |

## Zaloga, ki jo najdete: vknjižba presežka

Včasih imate več, kot kažejo vaše evidence: popis odkrije dodatne enote, dobavitelj je dobavil več, kot je zaračunal, ali pa se blago, ki ste ga odpisali, spet pojavi. Zavihka za vknjižbo presežkov ni. Uporabite temeljnico.

1. `Journal Entries` → `New Journal Entry`.
2. Označite `Column` → `Item` in `Column` → `Qty`.
3. V prvi vrstici izberite artikel na zalogi. Konto postane `Inventory on hand`. V polje `Qty` vnesite najdeno količino, v polje `Debit` pa vrednost teh enot.
4. V drugi vrstici isti znesek knjižite v dobro konta, ki ga uporabljate za popravke zalog. Običajno je to konto, na katerega gredo vaši odpisi, tako da se presežki in primanjkljaji iz popisov pobotajo na enem mestu.

Manager vrednosti ne izračuna namesto vas. Izberete jo sami:

| Primer | Vrednost, ki jo uporabite |
|---|---|
| Dodatne enote, najdene pri popisu | Količina × trenutna vrednost `Average cost` artikla. Povprečje ostane enako |
| Prej odpisano blago, ki se je spet pojavilo | Znesek prvotnega odpisa, tako da se ta natančno stornira |
| Artikel, ki ga že dolgo niste kupili | Količina × trenutna cena dobavitelja, če vaša računovodska pravila to dopuščajo |

Vknjižba presežka 2 svetilk po povprečnem strošku 196.06:

| Konto | V breme | V dobro |
|---|--:|--:|
| Blago na zalogi (Namizna svetilka, Kol 2) | 392.12 | |
| Odpis blaga | | 392.12 |

Z eno temeljnico lahko vknjižite presežek več artiklov: za vsakega dodajte vrstico v breme in eno vrstico v dobro za skupni znesek.

## Popis zalog

Zalogo redno preštejte: vsaj ob koncu leta.

1. Na seznam `Inventory Items` dodajte stolpec `Qty on hand` in kliknite `Copy to clipboard`, da ga prilepite v preglednico kot popisni list.
2. Preštejte.
3. Za vsak artikel, pri katerem je prešteta količina **nižja** od Managerjeve, vnesite odpis za razliko.
4. Za vsak artikel, pri katerem je prešteta količina **višja**, najprej ugotovite, zakaj. Običajno ni bil vnesen nakup ali dobavnica ali pa je bila prodaja vnesena dvakrat. To popravite. Če vzroka ne najdete, presežek vknjižite. Glejte [Zaloga, ki jo najdete: vknjižba presežka](#stock-you-find-writing-on).
5. Zaženite `Inventory Cost Correction`.

Če želite vnesti veliko vrstic odpisov hkrati, uporabite `Batch Create`. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).
