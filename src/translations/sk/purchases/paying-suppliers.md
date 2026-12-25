---
title: "Platby dodávateľom"
description: "Zaevidujte úhradu dodávateľských faktúr, čiastočné úhrady, platby vopred a zápočty."
sourceHash: "f6985db32757"
---
Keď platíte faktúru dodávateľa, evidujete platbu na účet `Accounts payable`. Náklad sa započítal už vtedy, keď ste zadali nákupnú faktúru, takže platba nesmie ísť na nákladový účet znova.

## Rýchly spôsob

1. Otvorte nákupnú faktúru tlačidlom `View`.
2. Kliknite na `Copy to` → `New Payment`.
3. Manager vyplní dodávateľa, účet, faktúru a splatný zostatok. Nastavte pole `Date` a v poli `Paid from` vyberte účet.
4. Kliknite na `Create`.

## Dlhší spôsob

Na novej platbe:

1. `Payee`: `Supplier` a vyberte dodávateľa.
2. Na riadku v poli `Account`: `Accounts payable`. Potom v poli `Supplier` vyberte dodávateľa a v poli `Invoice` faktúru, alebo v ňom nechajte možnosť `Automatic`.
3. Zadajte sumu.

## Čo platba urobí

| Účet | Debet | Kredit |
|---|--:|--:|
| Záväzky (dodávateľ) | 550.00 | |
| Hotovosť a ekvivalenty hotovosti (bankový účet) | | 550.00 |

## Viac faktúr jednou platbou

Pridajte riadok za každú faktúru, alebo použite jeden riadok, kde v poli `Invoice` zostane možnosť `Automatic`. Automatické párovanie funguje rovnako ako pri zákazníkoch: peniaze idú na nezaplatené faktúry dodávateľa v poradí podľa dátumu splatnosti. Pravidlo a príklad, ktorý si môžete vyskúšať, nájdete v časti [Prijímanie platieb](/sales/getting-paid/).

Ak chcete jednému dodávateľovi zaplatiť všetko, čo mu dlhujete, a mať pritom uvedenú každú faktúru: otvorte `Reports` → `Supplier Statements (Unpaid Invoices)`, zobrazte výkaz dodávateľa a kliknite na `Copy to` → `New Payment`. Platba má jeden riadok za každú nezaplatenú faktúru. Odstráňte riadky, ktoré neplatíte, v poli `Paid from` vyberte účet a kliknite na `Create`.

## Čiastočné úhrady

Zadajte, koľko ste zaplatili. Pri faktúre zostane `Balance due` vo výške zvyšku.

## Platba vopred

Niektorí dodávatelia chcú pred dodaním zálohu.

1. Zaevidujte platbu na `Accounts payable` → dodávateľ, bez faktúry.
2. Stav dodávateľa sa zmení na `Overpaid`: dlhuje vám tovar alebo peniaze.
3. Keď príde jeho faktúra a zadáte ju, záloha sa na ňu použije automaticky.

Pri zálohe:

- Nevyberajte nič v poli `Item`, ani keď je záloha za zásoby. Zatiaľ sa nič nekúpilo. Tovar zaeviduje až nákupná faktúra.
- Pole `Tax Code` nechajte prázdne, pokiaľ sa podľa vašich daňových predpisov nezdaňuje už samotná záloha. Ak si nie ste istí, opýtajte sa svojho účtovníka.

Rovnaký postup sa hodí aj na zálohu za hotel, preddavok dodávateľovi energií alebo kauciu, ktorú nájomca platí prenajímateľovi, pokiaľ vám dodávateľ neskôr vystaví faktúru. Zálohu spotrebuje iba nákupná faktúra. Obyčajná platba na nákladový účet ju nechá ležať nevyužitú.

## Zľavy za skorú úhradu

Dodávateľ ponúka zľavu 5 %, ak zaplatíte do 10 dní. Využijete ju. Zľava je zníženie ceny a Manager sa o nej musí dozvedieť, inak faktúra zostane z 5 % nezaplatená.

Faktúra na 300.00 plus 10 % daň je 330.00. Zaplatíte 313.50. Zľava je 16.50.

**S ťarchopisom.** Zadajte pre dodávateľa [ťarchopis](/purchases/debit-notes/) a v poli `Purchase Invoice` vyberte faktúru:

- Riadok: ten istý nákladový účet ako na faktúre, alebo samostatný účet, napríklad „Prijaté zľavy“, ak chcete vidieť, koľko ušetríte. `Unit price` 16.50, ten istý `Tax Code` a zaškrtnuté pole `Amounts are tax inclusive`.

Zostatok faktúry klesne na 313.50. Túto sumu zaplaťte.

| Účet | Debet | Kredit |
|---|--:|--:|
| Záväzky (dodávateľ) | 16.50 | |
| Nákladový účet | | 15.00 |
| Splatná daň | | 1.50 |

**Bez ťarchopisu.** Zľavu uveďte priamo na platbe ako druhý riadok so zápornou sumou:

| Riadok | Účet | Daňový kód | Suma |
|---|---|---|--:|
| 1 | `Accounts payable` → dodávateľ → faktúra | | 330.00 |
| 2 | Nákladový účet | 10% | −16.50 |

Platba je spolu 313.50, faktúra je uhradená v plnej výške a zaúčtovanie je rovnaké.

Ak mala faktúra riadky s rôznymi sadzbami dane, použite jeden riadok zľavy za každú sadzbu.

::: warning Znižuje zľava daň?
Vo väčšine krajín zľava za skorú úhradu znižuje cenu, a teda aj daň, ktorú si môžete uplatniť, ako je to uvedené vyššie. V niektorých nie. Vtedy na riadku zľavy daňový kód neuvádzajte. Overte si pravidlo platné u vás.
:::

## Dodávateľ vám poskytne dobropis

Ak dodávateľ zníži sumu, ktorú mu dlhujete, zadajte [ťarchopis](/purchases/debit-notes/). Ak vám pošle peniaze späť, zaevidujte príjem od dodávateľa na účet `Accounts payable`.

## Zápočet so zostatkom zákazníka

Keď je tá istá strana zákazníkom aj dodávateľom a dohodnete sa, že oba zostatky navzájom započítate, použite účtovný zápis:

| Účet | Debet | Kredit |
|---|--:|--:|
| Záväzky → dodávateľ | 300.00 | |
| Pohľadávky → zákazník | | 300.00 |

## Plánovanie úhrad

`Reports` → `Aged Payables` zobrazuje nezaplatené faktúry podľa veku. Na karte `Purchase Invoices` zoraďte zoznam podľa stĺpca `Due date` alebo `Days overdue`.

## Platby, ktoré prídu v bankovom importe

Ak platíte cez internetbanking a výpis importujete, platba príde nekategorizovaná. Zaraďte ju na `Accounts payable` → dodávateľ. Pri dodávateľoch, ktorým platíte pravidelne, to môže robiť [bankové pravidlo](/banking/bank-rules/).
