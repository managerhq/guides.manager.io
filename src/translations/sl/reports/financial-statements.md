---
title: "Računovodski izkazi"
description: "Ustvarite izkaz poslovnega izida, bilanco stanja, izkaz denarnih tokov in izkaz gibanja kapitala, s primerjalnimi stolpci."
sourceHash: "3a6493047119"
---
Računovodski izkazi so poročila, ki jih izročite lastnikom, bankam in davčnim organom. Najdete jih na zavihku `Reports` pod naslovom `Financial Statements`.

## Kako delujejo poročila v Managerju

Poročila se shranjujejo, tako kot dokumenti.

1. Kliknite ime poročila. Prikažejo se poročila te vrste, ki ste jih že ustvarili.
2. Kliknite `New Report`.
3. Izpolnite obrazec in kliknite `Create`.

Poročilo se izračuna na novo vsakič, ko ga odprete, zato vedno odraža vaše trenutne podatke. Za letošnjo različico odprite lansko, kliknite `Clone` in spremenite datume.

Manager shrani definicijo poročila: datume, naslov, stolpce in možnosti. Zneskov ne shrani. Iz tega sledi dvoje:

- Z brisanjem shranjenega poročila ne izgubite ničesar. Lahko ga ustvarite znova in dobite enake zneske, ker transakcije ostanejo nedotaknjene.
- Poročilo za vse leto lahko nastavite že prvi dan leta. Vsakič, ko ga odprete, prikaže leto do tega dne.

Vsak znesek v poročilu lahko kliknete, da vidite transakcije, ki stojijo za njim. Poročilo lahko natisnete z gumbom `Print`, ga shranite kot `PDF`, pošljete z gumbom `Email` ali z gumbom `Copy to clipboard` prilepite v preglednico.

## Možnosti, ki so skupne večini poročil

| Možnost | Kaj naredi |
|---|---|
| `Title`, `Description` | Naslov poročila |
| Stolpci | Eno ali več obdobij. Glejte spodaj |
| `Accounting method` | `Accrual basis` ali `Cash basis`. Glejte [Dobiček ni denar](/concepts/profit-vs-cash/) |
| `Rounding` | Zaokroži zneske, na primer na cele enote ali tisočice |
| `Groups to collapse` | Skupino kontov prikaže kot eno samo vrstico |
| `Show account codes` | Ob nazivih kontov prikaže šifre |
| `Exclude zero balances` | Izpusti prazne konte |
| `Footer` | Besedilo na dnu |

## Primerjalni stolpci

Poročilo ima lahko več stolpcev. Vsak stolpec ima svoje datume in pri nekaterih poročilih svoj oddelek.

Stolpec dodate s klikom na `Add comparative column`. Primeri uporabe:

| Želite | Stolpci |
|---|---|
| Letošnje leto v primerjavi z lanskim | Dva stolpca z datumi vsakega leta |
| Mesec za mesecem | Dvanajst stolpcev, po eden za vsak mesec |
| Poslovalnico za poslovalnico | En stolpec za vsak [oddelek](/accountants/divisions-and-projects/), enaki datumi |
| Tekoče in kumulativno | En stolpec za mesec, eden za leto do tega dne |

## Izkaz poslovnega izida

Prihodki, zmanjšani za stroške, v obdobju. Vsak stolpec ima datuma `From` in `To`, neobvezen naziv in neobvezen oddelek.

Njegova zgradba, vključno z vmesnimi seštevki, kot je kosmati dobiček, izhaja iz dela vašega [kontnega načrta](/accountants/chart-of-accounts/), ki se nanaša na izkaz poslovnega izida.

Kako ga brati:

| Vrstica | Na katero vprašanje odgovori |
|---|---|
| Prodaja, zmanjšana za nabavno vrednost prodanega blaga = kosmati dobiček | Ali prodajate po višji ceni, kot vas blago stane? |
| Kosmati dobiček, zmanjšan za stroške poslovanja | Ali ta razlika pokrije stroške vodenja podjetja? |
| `Net profit (loss)` | Kaj ostane |

Poročilo `Profit and Loss Statement by Group` prikazuje podrobnosti ene skupine, kar je uporabno, kadar je ta skupina v glavnem poročilu strnjena.

## Bilanca stanja

Sredstva, obveznosti in kapital na določen datum. Vsak stolpec ima en sam datum v polju `Date`.

Polje `Layout` določa razporeditev:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` vključuje ves dobiček do datuma poročila. Ločene vrstice »poslovni izid tekočega leta« ni: za takšno razčlenitev uporabite poročilo Gibanje kapitala.

Poročilo `Balance Sheet by Group` prikazuje podrobnosti ene skupine.

## Izkaz denarnih tokov

Pojasni, zakaj se je stanje na banki v obdobju spremenilo, v treh delih:

| Del | Običajna vsebina |
|---|---|
| Poslovanje | Denar od strank, denar dobaviteljem in zaposlenim, davek |
| Naložbenje | Nakup in prodaja opreme in naložb |
| Financiranje | Prejeta in vrnjena posojila, vplačila in dvigi lastnikov |

Na voljo je v dveh oblikah: `Direct method`, ki navaja prejeti in plačani denar, in `Indirect method`, ki izhaja iz dobička in ga prilagodi za postavke, ki niso denar.

V kateri del sodijo gibanja na kontu, je določeno pri kontu, v polju `Cash Flow Statement`. Skupine za izkaz ustvarite v `Settings` → `Cash Flow Statement Groups`.

## Gibanje kapitala

Za vsak konto kapitala v obdobju: saldo na začetku, gibanja, saldo na koncu. Za `Retained earnings` prikaže dobiček ali izgubo obdobja v posebni vrstici. Tu vidite dobiček leta ločeno od dobička prejšnjih let.

## Bruto bilanca in glavna knjiga

Pod naslovom `General Ledger`:

| Poročilo | Prikazuje |
|---|---|
| `Trial Balance` | Vsak konto s saldom v breme ali v dobro. Vsota saldov v breme je enaka vsoti saldov v dobro |
| `General Ledger Summary` | Za vsak konto: otvoritveni saldo, promet v breme, promet v dobro, zaključni saldo |
| `General Ledger Transactions` | Vsako knjižbo, za vse konte ali za enega |

To so poročila, ki jih bo zahteval računovodja ali revizor.

## Izkazi iz zneskov, ki jih že imate

Včasih potrebujete izkaz za obdobje, ki ni bilo nikoli vneseno v Manager: banka zahteva lanski izkaz poslovnega izida ali pa želite prejšnja leta prikazati kot primerjalne stolpce. Če poznate skupne zneske, na primer iz preglednice, vam ni treba vnašati vsake transakcije.

1. Ustvarite eno temeljnico z datumom zadnjega dne obdobja.
2. Vsak konto prihodkov knjižite v dobro za njegov skupni znesek v obdobju, vsak konto stroškov pa v breme za njegov skupni znesek.
3. Temeljnico izravnajte s kontom `Retained earnings`: v breme, če je obdobje prineslo dobiček.
4. Ustvarite poročilo `Profit and Loss Statement` za to obdobje. Postopek ponovite za vsako prejšnje obdobje in jih dodajte kot primerjalne stolpce.

Na bilanco stanja to ne vpliva, saj je dobiček tako ali tako del konta `Retained earnings`. Glejte [Temeljnice](/accountants/journal-entries/).

## Načrti in napovedi

Pod naslovom `Forecasts` na zavihku `Reports` sta dve poročili. Delujeta različno.

### Načrt

Načrt je plan za eno obdobje, ki ga primerjate s tem, kar se je res zgodilo. Vpišete ga v samo poročilo. Manager na zaslonu tudi načrt imenuje »napoved«.

1. Kliknite `Profit and Loss Statement (Actual vs Budget)`, nato `New Report`.
2. Vnesite datuma `From` in `To`, izberite možnost v polju `Accounting method` in v polju `Division` oddelek, če je načrt namenjen enemu oddelku.
3. Za vsak konto prihodkov in stroškov, ki ga načrtujete, dodajte vrstico in v polje `Amount` vnesite znesek za obdobje. Prihodke vnesite kot pozitivno število, stroške pa kot negativna števila.
4. Po želji označite `Exclude zero balances` in `Round decimals`. Kliknite `Create`.

Poročilo prikaže dejanske in načrtovane zneske drugega ob drugem za to obdobje. Eno poročilo vsebuje en načrt. Za načrt po mesecih ustvarite prvega, nato ga z gumbom `Clone` podvojite za vsak naslednji mesec ter spremenite datume in zneske.

Najprej sestavite [kontni načrt](/accountants/chart-of-accounts/): načrtujete lahko samo za konte, ki obstajajo.

### Napoved

Napoved projicira prihodke in stroške v prihodnost na podlagi začetnega zneska in stopnje rasti.

1. Pojdite v `Settings` → `Forecasts` in kliknite `New Forecast`.
2. V polje `Date` vnesite datum prvega napovedanega zneska in v polju `Repeat` izberite, kako pogosto se ponavlja, od `Every day` do `Every year`, ali `Never` za enkraten znesek.
3. Če se ponavlja, vnesite `Growth`: odstotek, za katerega je vsak znesek večji od prejšnjega. Za upad uporabite negativno število.
4. Za vsak konto dodajte vrstico in v polje `Amount` vnesite začetni znesek. Prihodki so pozitivni, stroški negativni.
5. Pojdite v `Reports` → `Forecast Profit & Loss Statement` → `New Report` in dodajte stolpec za vsako obdobje, ki ga želite videti. To poročilo se pojavi, ko imate vsaj eno napoved.

::: example
Napoved z datumom 1. april, `Every month`, `Growth` 5 %, s prodajo 10,000, da 10,000 v aprilu, 10,500 v maju in 11,025 v juniju.
:::

Dobro je vedeti:

- **Vsaka napoved se upošteva v vsakem poročilu o napovedih.** Ne morete izbrati, katere naj poročilo uporabi. Pri napovedi označite `Inactive`, da jo izpustite.
- To lahko izkoristite. Naredite eno napoved za prihodke, ki rastejo po 5 %, in drugo za stroške, ki rastejo po 2 %, in poročilo ju združi.
- Polje `Repeat` uskladite s stolpci, ki jih nameravate prikazati v poročilu. Za mesečne stolpce vnesite mesečne zneske, ki se ponavljajo `Every month`.

Ko ste z napovedjo zadovoljni, njene zneske vpišite v poročilo z načrtom, da boste dejanske rezultate spremljali v primerjavi z njo.

## Posredovanje izkazov

Poročilom dajte jasne naslove in vanje vključite obdobje. Če vsak mesec pošiljate enak sveženj, imejte po eno shranjeno poročilo vsake vrste in ga vsak mesec podvojite.
