---
title: "Oddelki in projekti"
description: "Dva načina, kako videti dobiček dela podjetja. Oddelki za trajne dele, kot so poslovalnice, projekti za posle z začetkom in koncem."
sourceHash: "bb71ad9292a0"
---
Tudi ene same knjige lahko odgovorijo na vprašanji »kako posluje poslovalnica v Sydneyju?« ali »smo pri prenovi za Smithove kaj zaslužili?«. Manager ima za to dve orodji.

| | Oddelki | Projekti |
|---|---|---|
| Za | Trajne dele podjetja: poslovalnice, oddelke, sklade, linije izdelkov | Posle z začetkom in koncem: gradbeno pogodbo, dogodek, delo za naročnika |
| Spremlja | Prihodke, stroške ter tudi sredstva in obveznosti | Samo prihodke in stroške |
| Nastavi se v | `Settings` → `Divisions` | Zavihek `Projects` |
| Daje vam | Izkaz poslovnega izida in bilanco stanja za vsak oddelek, drugega ob drugem | Znesek dobička za vsak projekt |

Uporabljate lahko oboje hkrati.

## Oddelki

### Ustvarjanje

`Settings` → `Divisions` → `New Division`. V polje `Name` vnesite naziv in po želji izpolnite polje `Code`.

Ko se oddelek zapre, ga uredite in označite možnost `Inactive`. Pri novih transakcijah ni več na izbiro, v poročilih za prejšnja obdobja pa ostane.

### Označevanje transakcij

Ko obstaja vsaj en oddelek, se polje `Division` pojavi na dveh vrstah mest.

**V vrsticah transakcij**, kadar je konto v vrstici prihodkovni ali stroškovni konto, konto bilance stanja, ki ste ga ustvarili sami, ali konto `Retained earnings`. Oddelek izberete za to vrstico.

**Na zapisih**, pri stvareh, ki v celoti pripadajo enemu oddelku. Oddelek nastavite enkrat na zapisu in vsaka njegova transakcija mu sledi:

- bančni in gotovinski računi
- stranke in dobavitelji
- zaposleni
- opredmetena in neopredmetena sredstva
- artikli na zalogi
- kapitalski računi in razčlenitveni konti
- plačniki izdatkov

Zapis brez oddelka pripada podjetju kot celoti. Njegov saldo je prikazan v izkazih za celotno podjetje in ne v stolpcu nobenega oddelka.

Če želite en strošek razdeliti med oddelke, ga vnesite v več vrsticah, po eno za vsak oddelek, vsako z njegovim delom zneska.

::: tip Dodajanje oddelkov obstoječemu podjetju
Ni vam treba začeti znova. Ustvarite oddelke, nato uredite vsak bančni račun, stranko, dobavitelja, sredstvo in drug zapis ter izberite njegov oddelek. Njihove prejšnje transakcije sledijo.
:::

### Ko oddelki poslujejo med seboj

Če bančni račun enega oddelka plača strošek drugega oddelka, je prvi oddelek drugemu posodil denar. Manager vsak oddelek ohranja uravnotežen tako, da razliko knjiži na konto z imenom `Interdivisional loan`. Prikazan je v bilanci stanja oddelka, na ravni celotnega podjetja pa se izniči.

### Poročanje po oddelkih

V poročilih `Profit and Loss Statement`, `Balance Sheet` in `Trial Balance` je mogoče vsak stolpec nastaviti na oddelek. Dodajte stolpec za vsak oddelek, da jih primerjate drugega ob drugem, in v še enem stolpcu pustite polje `Division` prazno, da prikažete celotno podjetje. Glejte [Računovodski izkazi](/reports/financial-statements/).

Stolpec oddelka vsebuje samo tisto, kar je označeno s tem oddelkom. Neoznačeni prihodki in stroški so prikazani samo v stolpcu celotnega podjetja, zato se seštevek stolpcev oddelkov morda ne ujema z njim.

`Reports` → `Division Exception Report` poišče, kar ste pozabili označiti. Za izbrano obdobje našteje prihodkovne in stroškovne konte, ki imajo zneske brez oddelka. Kliknite znesek, da vidite transakcije, in vsako odprite z gumbom `Edit`, da dodate oddelek. Poročilo vam lahko pove samo to, da oddelek manjka, ne pa tega, ali je izbrani pravi.

## Projekti

### Ustvarjanje

Zavihek `Projects` vklopite z gumbom `Customize`. Kliknite `New Project` in v polje `Name` vnesite naziv.

### Označevanje transakcij

Polje `Project` se pojavi v vrsticah prejemov, plačil, izdanih in prejetih računov, dobropisov in bremepisov, temeljnic, zahtevkov za povračilo stroškov (v Managerju »plačani izdatki«), plačilnih list, odpisov blaga in naročilnic. Na voljo je, kadar je vrstica prihodek ali strošek. Vrstice, ki samo prenašajo denar med konti bilance stanja, na primer plačilo računa, se ne označujejo. Prihodek ali strošek je bil označen že na računu in če bi označili še plačilo, bi bil štet dvakrat.

Za projekt ne dodajajte kontov v kontni načrt. Projekti se končajo, konti pa ostanejo v vaših izkazih za vedno.

### Branje zavihka Projekti

| Stolpec | Pomen |
|---|---|
| `Income` | Prihodki, označeni s projektom |
| `Expenses` | Stroški, označeni s projektom |
| `Profit` | Prihodki, zmanjšani za stroške. Kliknite ga za izkaz dobička projekta |
| `Purchase Orders` | Naročilnice za projekt, ki še niso bile zaračunane: stroški, h katerim ste se zavezali |
| `Revised profit` | Dobiček, zmanjšan za te zaveze |

Ko je projekt končan, na njem označite možnost `Inactive`. Izgine s seznamov, zgodovino pa ohrani.

## Kaj naj uporabim?

- Če bi zanj kdaj želeli **bilanco stanja** ali če bo obstajal, dokler obstaja podjetje: oddelek.
- Če se konča in želite vedeti samo, ali je prinesel dobiček: projekt.
- Če želite stvari samo označiti, na primer kateri prodajalec je opravil prodajo, raje uporabite [nastavljivo polje](/customize/custom-fields/).
