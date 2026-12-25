---
title: "Kompleti in proizvodnice"
description: "Prodajte več artiklov kot en komplet in spremenite material v končne proizvode."
sourceHash: "874ed90b192b"
---
Za artikle, sestavljene iz drugih artiklov, sta na voljo dve funkciji. Razlikujeta se v enem: **kompleta** samega nikoli ni na zalogi, **proizvodnica** pa ustvari nov artikel, ki na zalogi je.

| | Sestavljen komplet | Proizvodnica |
|---|---|---|
| Kaj je | Sveženj, ki se proda kot ena vrstica | Zapis o tem, da ste nekaj izdelali |
| Ima lastno količino na zalogi | Ne | Da: končni proizvod |
| Kdaj sestavni deli zapustijo zalogo | Ob prodaji | Ob proizvodnji |
| Primerno za | Darilne komplete, začetne pakete, svežnje, ki se sestavijo ob prodaji | Proizvodnjo, sestavljanje na zalogo, prepakiranje |

## Sestavljeni kompleti

### Ustvarite komplet

Pojdite na `Settings` → `Inventory Kits` in kliknite `New Inventory Kit`.

| Polje | Kaj vnesti |
|---|---|
| `Item code`, `Item name` | Kako je komplet prikazan na dokumentih |
| `Unit Name` | Neobvezno |
| `Bill of materials` | Artikli na zalogi v enem kompletu in količina vsakega |
| Polja `Autofill` | Privzeti opis, prodajna cena in davčna koda |
| `Custom income account` | Če naj se prodaja kompletov knjiži drugam kot na konto `Inventory - sales` |

### Prodajte komplet

Komplet izberite v polju `Item` na izdanem računu, naročilu ali ponudbi. Stranka vidi eno vrstico z eno ceno.

V ozadju se količina vsakega sestavnega dela zmanjša za njegovo količino v kompletu, pomnoženo s številom prodanih kompletov, strošek vsakega sestavnega dela pa se prenese v nabavno vrednost prodanega blaga.

::: example
»Začetni komplet za kavo« vsebuje 1 mlinček in 2 vrečki kavnih zrn ter se prodaja za 90. Prodate 3 komplete.

- Prihodek: 270.
- Zaloga: mlinčkov je 3 manj, vrečk kavnih zrn pa 6 manj.
- Nabavna vrednost prodanega blaga: 3 × strošek na enoto mlinčka + 6 × strošek na enoto kavnih zrn.
:::

Koraka sestavljanja ni in pri samem kompletu ni česa šteti.

## Proizvodnice

Proizvodnica pove: »na ta dan smo porabili ta material in izdelali toliko enot tega artikla«.

### Nastavitev

1. Ustvarite artikle na zalogi za material in za končni proizvod.
2. Zavihek `Production Orders` vklopite z gumbom `Customize`.

### Zabeležite proizvodnjo

Kliknite `New Production Order`.

| Polje | Kaj vnesti |
|---|---|
| `Date` | Kdaj je bila proizvodnja končana |
| `Reference` | Neobvezno |
| `Inventory Location` | Kje je potekala. Material se vzame iz tega skladišča, končni proizvodi pa se vanj shranijo |
| `Description` | Neobvezno |
| `Finished item`, `Qty` | Kaj ste izdelali in koliko |
| `Bill of materials` | Vsak material in **skupna** količina, porabljena za celotno serijo, ne na enoto |
| `Add non-inventory cost into production` | Označite, da dodate stroške, ki niso material. Vsaka vrstica ima polji `Account` in `Amount` |

### Kaj naredi

- Količina vsakega materiala se zmanjša.
- Količina končnega proizvoda se poveča.
- Strošek materiala po stroških na enoto na ta dan in morebitni stroški, ki ste jih dodali, postanejo strošek končnih proizvodov.

::: example
Iz 40 kg sadja (strošek na enoto 2.00), 30 kg sladkorja (strošek na enoto 1.00) in 100 kozarcev (strošek na enoto 0.50) izdelate 100 kozarcev marmelade. Dodate 60 za delo.

| | Kol. | Strošek na enoto | Strošek |
|---|--:|--:|--:|
| Sadje | 40 | 2.00 | 80.00 |
| Sladkor | 30 | 1.00 | 30.00 |
| Kozarci | 100 | 0.50 | 50.00 |
| Delo (dodani strošek) | | | 60.00 |
| **100 kozarcev marmelade** | | | **220.00** |

Vsak kozarec marmelade stane 2.20.
:::

### Dodajanje dela in splošnih stroškov

Možnost `Add non-inventory cost into production` prenese znesek z drugega konta v strošek končnih proizvodov. V primeru se znesek 60 knjiži v dobro konta, ki ga izberete, običajno je to vaš stroškovni konto plač, in postane del konta `Inventory on hand`. Ta strošek plač nato pride v izkaz poslovnega izida kot nabavna vrednost prodanega blaga, ko se marmelada proda, in ne kot plače, ko so bile izplačane.

### Nato zaženite popravo stroškov zalog

Strošek končnega proizvoda je odvisen od stroškov na enoto njegovega materiala, strošek na enoto samega končnega proizvoda pa določi postopek `Inventory Cost Correction`. Zaženite ga po vnosu proizvodnic. Obvlada tudi verige, pri katerih je izdelek ene proizvodnice material druge. Glejte [Vrednotenje zalog](/inventory/costing/).

### Popravila in izboljšave artikla na zalogi

Proizvodnica lahko tudi doda strošek artiklu, ki ga že imate, ne da bi ga izdelali več. Artikel vnesite v polje `Finished item`, v polje `Qty` pa 0. Porabljene dele navedite v razdelku `Bill of materials`, delo pa dodajte z možnostjo `Add non-inventory cost into production`.

Deli zapustijo zalogo. Njihov strošek in delo se dodata vrednosti končnega proizvoda. Njegova količina ostane enaka, zato se njegov povprečni strošek poveča.

::: example
Prodajalec avtomobilov vsak avtomobil, ki je naprodaj, vodi kot artikel na zalogi, enako tudi rezervne dele. Pred prodajo rabljenega avtomobila delavnica namesti dve novi pnevmatiki iz zaloge in porabi 80 za delo. Proizvodnica ima avtomobil kot končni proizvod s količino 0, dve pnevmatiki med uporabljenimi artikli iz zaloge in 80 dodanega stroška. Pnevmatiki zapustita zalogo, strošek avtomobila pa se poveča za strošek pnevmatik in še 80. Ko se avtomobil proda, ta celotni strošek postane nabavna vrednost prodanega blaga.
:::

### Dobro je vedeti

- Proizvodnja se zabeleži v enem koraku. Ločene faze »nedokončane proizvodnje« ni: proizvodnico vnesite, ko je blago končano.
- Če se dejansko porabljeni material razlikuje od recepture, vnesite, kar je bilo dejansko porabljeno.
- Za prepakiranje, na primer da 25-kilogramsko vrečo razdelite v vrečke po 1 kg, uporabite proizvodnico: material je 1 vreča, končni proizvod pa 25 vrečk.

## Kaj naj uporabim?

- Končne proizvode imate na polici in želite vedeti, koliko jih je: proizvodnica.
- Sveženj sestavite šele, ko je naročen: komplet.
