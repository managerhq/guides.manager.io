---
title: "Davčna poročila in plačilo davka"
navTitle: "Davčna poročila"
description: "Pridobite številke za davčni obračun, jih preverite in evidentirajte plačilo davčnemu organu."
sourceHash: "b35b156167b0"
---
Ob koncu vsakega davčnega obdobja potrebujete dvoje: številke, ki jih vpišete v obračun, in zapis o plačilu ali vračilu.

## Poročila

Ko imate davčno kodo, so na zavihku `Reports` pod naslovom `Tax Codes`.

| Poročilo | Prikazuje | Uporabite ga za |
|---|---|---|
| `Tax Summary` | Za vsako davčno kodo: davek, pobran pri prodaji, davek, plačan pri nabavah, in neto znesek | Glavne številke za obračun |
| `Tax Audit` | Za vsako davčno kodo: neto prodajo in nabave ter davek, z možnostjo vpogleda v vsako transakcijo | Preverjanje številk in odgovarjanje na vprašanja o njih |
| `Tax Totals` | Za vsako davčno kodo in sestavino: skupni znesek pred davkom, davek, skupni znesek z davkom | Obračune, ki zahtevajo obdavčljivi promet |
| `Tax Transactions` | Vsako obdavčeno vrstico v obdobju | Popoln izpis, za pregled ali izvoz |
| `Tax Reconciliation` | Konte za davek: otvoritveni saldo, davek, ki izhaja iz davčnih kod, plačila in vračila, zaključni saldo | Dokazovanje, da se bilanca stanja ujema z vašimi obračuni |
| `Taxable Sales per Customer` | Obdavčljivo prodajo, razvrščeno po strankah | Obračune, v katerih se navajajo stranke |
| `Taxable Purchases per Supplier` | Obdavčljive nabave, razvrščene po dobaviteljih | Obračune, v katerih se navajajo dobavitelji |

## Ustvarjanje poročila

1. Kliknite ime poročila in nato `New Report`.
2. Obdobje vnesite v polji `From` in `To`.
3. V polju `Accounting method` izberite računovodsko metodo:
   - `Accrual basis`: davek šteje na datum računa.
   - `Cash basis`: davek šteje, ko je račun plačan, sorazmerno s plačanim zneskom.
4. Kliknite `Create`.

Poročila se shranijo. V naslednjem obdobju odprite poročilo prejšnjega obdobja, kliknite `Clone` in spremenite datuma.

## Preverite pred oddajo

1. **Izpraznite konto `Suspense`** in razvrstite vse uvožene bančne transakcije. Kar ni razvrščeno, nima davčne kode.
2. **Odprite poročilo `Tax Audit`** in preletite transakcije vsake kode. Bodite pozorni na nabave s kodo, namenjeno prodaji, ter na velike ali neznane zneske.
3. **Poiščite manjkajoče kode.** Na zavihku `Summary` kliknite saldo konta prihodkov in preverite, ali ima davčno kodo vsaka vrstica, ki bi jo morala imeti.
4. **Uskladite.** V poročilu `Tax Reconciliation` mora biti zaključni saldo konta `Tax payable` enak znesku, ki ga nameravate plačati, povečanemu za vse, kar je ostalo neplačano iz prejšnjih obdobij.

## Evidentiranje plačila

Ko plačate davčnemu organu:

1. `Payments` → `New Payment`.
2. `Paid from`: vaš bančni račun. `Payee`: `Other`, davčni organ.
3. Vrstica: `Account` `Tax payable`. Znesek: kolikor ste plačali. **Brez davčne kode.**

| Konto | V breme | V dobro |
|---|--:|--:|
| Obveznosti za plačilo davka | 1,850.00 | |
| Denarna sredstva | | 1,850.00 |

Vračilo davčnega organa je na enak način prejem na konto `Tax payable`.

Po plačilu mora konto `Tax payable` kazati samo davek, nastal po koncu obdobja, za katero ste plačali.

## Zaokroževanje in popravki

Obračuni se pogosto zaokrožijo na cele enote. Če plačate 1,850, v knjigah pa je 1,850.37, ostane 0.37 na kontu `Tax payable`. Počistite ga z majhno temeljnico na konto stroškov ali prihodkov.

Kazni in obresti, ki jih zaračuna davčni organ, niso davek: knjižite jih na konto stroškov, ne na konto `Tax payable`.

## Zaklepanje obdobja

Po oddaji nastavite [datum zaklepanja](/accountants/lock-date/) na zadnji dan obdobja, da se številke, ki ste jih poročali, ne morejo več spremeniti.

## Obračuni za posamezne države

Obračuni nekaterih držav imajo polja, ki se z davčnimi kodami ne ujemajo ena proti ena. Preverite, ali je pod `Extensions` (tako Manager na zaslonu imenuje razširitve) v zgornji vrstici kaj za vašo državo: več razširitev ponuja delovni list ali obračun v uradni obliki. Glejte [Razširitve](/customize/extensions/).
