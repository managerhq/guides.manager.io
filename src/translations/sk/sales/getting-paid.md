---
title: "Prijímanie platieb"
description: "Zaznamenajte platbu zákazníka k faktúre. Čiastočné platby, jedna platba za viac faktúr, zálohy a to, ako Manager páruje platby sám."
sourceHash: "1d26f8855b38"
---
Keď zákazník zaplatí faktúru, zaznamenáte príjem. Príjem ide na účet `Accounts receivable`, nie na účet predaja: predaj sa započítal už vtedy, keď ste vystavili faktúru. Keby ste ho zaznamenali ako predaj znova, započítal by sa dvakrát.

## Rýchly spôsob

1. Otvorte faktúru cez `View`.
2. Kliknite na `Copy to` → `New Receipt`.
3. Manager vyplní zákazníka, účet, faktúru a splatný zostatok. Nastavte pole `Date`, v poli `Received in` vyberte účet a ak ide o čiastočnú platbu, zmeňte sumu.
4. Kliknite na `Create`.

## Dlhší spôsob

Na novom príjme:

1. `Paid by`: `Customer`, a vyberte zákazníka.
2. V riadku, `Account`: `Accounts receivable`.
3. Objavia sa dve ďalšie polia. `Customer`: vyberte zákazníka. `Invoice`: vyberte faktúru alebo nechajte hodnotu `Automatic`.
4. Zadajte sumu.

## Čo to robí s vašimi účtami

| Účet | Debet | Kredit |
|---|--:|--:|
| Hotovosť a ekvivalenty hotovosti (bankový účet) | 1,100.00 | |
| Pohľadávky (zákazník) | | 1,100.00 |

Na zisk to nemá vplyv.

## Čiastočné platby

Zadajte sumu, ktorú ste skutočne dostali. Faktúra zostane v stave `Coming due` alebo `Overdue` s nižšou hodnotou v stĺpci `Balance due`. Ďalšiu platbu zaznamenajte rovnako.

## Jedna platba za viac faktúr

Buď:

- pridajte riadok za každú faktúru, každý s účtom `Accounts receivable`, zákazníkom, faktúrou a sumou za danú faktúru; alebo
- použite jeden riadok, v poli `Invoice` nechajte hodnotu `Automatic` a nechajte Manager, aby peniaze rozdelil.

Z výkazu `Customer Statements (Unpaid Invoices)` vytvoríte cez `Copy to` → `New Receipt` príjem s jedným riadkom za každú nezaplatenú faktúru.

## Automatické párovanie

Keď sa peniaze pripíšu zákazníkovi bez uvedenia faktúry, Manager ich priradí za vás:

1. Vezme nezaplatené faktúry zákazníka v poradí podľa **dátumu splatnosti**, od najskoršieho. Faktúry splatné v ten istý deň idú v poradí podľa referencie.
2. Uhradí prvú a zvyšok prenesie na ďalšiu.
3. Čo zostane po uhradení všetkých faktúr, zostáva na účte zákazníka ako preplatok a použije sa na jeho ďalšiu faktúru.

Ak v riadku uvediete faktúru, pre danú sumu má prednosť vaša voľba.

Vyskúšajte si to. Zákazník nižšie má tri nezaplatené faktúry. Zadajte prijatú sumu a pozrite sa, kam pôjde. Potom tlačidlom „+ Pridať“ hore uveďte v riadku príjmu konkrétnu faktúru.

<div data-widget="allocation"></div>

Rovnaké párovanie platí pre dobropisy bez vybranej faktúry a na strane nákupov pre platby, ktoré posielate dodávateľom.

::: tip Kedy uviesť faktúru
Nechajte automatické párovanie, keď zákazník jednoducho platí, čo dlhuje, od najstaršieho dlhu. Faktúru uveďte, keď vám zákazník povie, ktorú platí, najmä ak niektorú staršiu rozporuje.
:::

## Zálohy a platby vopred

Zákazník zaplatí skôr, než ste fakturovali.

1. Zaznamenajte príjem na účet `Accounts receivable` → zákazník. Nie je tu žiadna faktúra, ktorú by ste vybrali.
2. Pole `Status` zákazníka sa zmení na `Overpaid` a jeho zostatok je záporný: dlhujete mu tovar alebo vrátenie peňazí.
3. Keď vystavíte faktúru, záloha sa na ňu započíta automaticky.

Dovtedy tieto peniaze nie sú výnosom. Sú na vašom bankovom účte, ale dlhujete za ne zákazníkovi.

Na čo si dať pozor:

- **V riadku zálohy nevyberajte nič v poli `Item`**, ani keď je záloha na tovar. Položka by zaznamenala predaj. Predaj sa zaznamená neskôr, faktúrou.
- **Daň.** Záloha zvyčajne nemá vyplnené pole `Tax Code`, pretože zatiaľ nebolo nič dodané. Niektoré daňové úrady však zálohy zdaňujú už pri prijatí. Overte si pravidlo, ktoré platí u vás.
- **Zálohu platí niekto iný.** V poli `Paid by` nastavte `Other` a napíšte meno platiteľa. V riadku s účtom `Accounts receivable` potom môžete vybrať ktoréhokoľvek zákazníka.
- **Zálohu spotrebuje len faktúra.** Ak predaj neskôr zaznamenáte ako obyčajný príjem na výnosový účet, záloha zostane na účte zákazníka nedotknutá. Na predaj vystavte faktúru a k nej zaznamenajte príjem na tú časť, ktorú záloha nepokryla.
- **Zákazník má staršie nezaplatené faktúry.** Takto zaznamenaná záloha sa započíta najprv na ne, od najskoršieho dátumu splatnosti, čo nemusí zodpovedať tomu, na čom ste sa dohodli. Ak tomu chcete zabrániť, držte zálohu mimo účtu `Accounts receivable` tak, ako je opísané ďalej.

### Oddelené vedenie zálohy

Ak zálohu nesmú pohltiť iné faktúry alebo ak chcete, aby sa zálohy v súvahe ukazovali ako samostatný údaj, veďte ju na [špeciálnom účte](/assets/special-accounts/).

1. Vytvorte špeciálny účet pre zálohu zákazníka v kontrolnom účte v rámci záväzkov, napríklad „Prijaté zálohy od zákazníkov“.
2. Príjem zaznamenajte na tento špeciálny účet namiesto účtu `Accounts receivable`. Faktúry zákazníka zostanú nezaplatené a špeciálny účet ukazuje, koľko držíte.
3. Keď zákazku fakturujete, pridajte na faktúru riadok s tým istým špeciálnym účtom a so zálohou ako zápornou sumou. Súčet faktúry je to, čo má zákazník ešte zaplatiť, a špeciálny účet sa vráti na nulu.

::: example
Zákazník s dvoma nezaplatenými faktúrami zaplatí 5,000 ako zálohu na novú objednávku. Keby sa týchto 5,000 zaznamenalo na účet `Accounts receivable`, uhradili by sa nimi dve staré faktúry. Pri zaznamenaní na špeciálny účet zostávajú staré faktúry splatné. Objednávka sa neskôr vyfakturuje na 12,000 s druhým riadkom −5,000 na špeciálny účet, takže faktúra žiada 7,000.
:::

Toto je nepovinné. Väčšine firiem stačí jednoduchý spôsob opísaný vyššie.

## Preplatky

Ak zákazník zaplatí viac, než dlhuje, zaznamenajte to, čo ste dostali. Suma navyše zostane ako preplatok na jeho účte. Buď ju nechajte na ďalšiu faktúru, alebo [ju vráťte](/sales/credit-notes/).

## Keď vás párovanie prekvapí

### Nová faktúra je už čiastočne zaplatená

Vytvoríte faktúru a hodnota v stĺpci `Balance due` je hneď nižšia než jej celková suma. Zákazník mal na účte preplatok a Manager ho použil. Zvyčajne je to správne: nemali by ste od zákazníka žiadať peniaze, ktoré už držíte.

Ak ste preplatok nečakali, zistite, odkiaľ pochádza:

1. Kliknite na sumu v stĺpci `Balance due` pri faktúre. Zoznam ukáže, ktorý príjem alebo dobropis sa započítal.
2. Ak chcete vidieť celý obraz, kliknite na sumu v stĺpci `Accounts receivable` pri zákazníkovi na karte `Customers`, alebo preňho vytvorte výkaz `Customer Statements (Transactions)`.

Obvyklé príčiny:

| Príčina | Riešenie |
|---|---|
| Zákazník naozaj zaplatil viac alebo vopred | Nič. Je to správne |
| Príjem bol zaznamenaný k nesprávnemu zákazníkovi | Upravte príjem a vyberte správneho zákazníka |
| Pri príjme alebo dobropise určenom pre jednu faktúru zostala hodnota `Automatic` a táto faktúra nebola najstaršia | Upravte ho a vyberte faktúru |

### Faktúra ukazuje stav `Overpaid`

Na faktúru sa započítalo viac, než je jej celková suma, takže hodnota v stĺpci `Balance due` je záporná. Kliknite na sumu v stĺpci `Balance due`, aby ste videli všetko, čo sa na faktúru započítalo, a potom upravte transakciu, ktorá je nesprávna.

| Príčina | Riešenie |
|---|---|
| Zákazník zaplatil viac, než je suma faktúry | Upravte príjem a rozdeľte ho na dva riadky: sumu faktúry s vybranou faktúrou a zvyšok, pri ktorom v poli `Invoice` necháte hodnotu `Automatic`. Zvyšok pôjde na jeho ostatné nezaplatené faktúry alebo zostane ako preplatok |
| Na príjme je uvedená nesprávna faktúra | Upravte príjem a vyberte správnu |
| Na dobropise je uvedená faktúra, ktorá už bola zaplatená | So zostatkom zákazníka je všetko v poriadku. Ak chcete, aby sa dobropis mohol presunúť na iné faktúry, upravte ho a vymažte pole `Sales Invoice` |
| Na jednom príjme ste uviedli jednu faktúru a zákazník myslel inú | Pozrite príklad |

::: example Uvedenie nesprávnej faktúry
Zákazník má dve nezaplatené faktúry: staršiu na 5,000 a novšiu na 150.

1. Zaplatí 150 bez toho, aby povedal, za čo. Zaznamenáte to k staršej faktúre, ktorá teraz ukazuje 4,850 na úhradu.
2. Zaplatí 5,000 a povie, že je to za staršiu faktúru. Tak to aj zaznamenáte.

Staršia faktúra je teraz v stave `Overpaid` o 150 a novšia stále ukazuje 150 na úhradu, hoci zákazník nedlhuje nič. Chybou bol prvý príjem. Upravte ho a vymažte pole `Invoice`. Manager presunie 150 na faktúru, ktorá ich ešte potrebuje, a obe ukážu stav `Paid in full`.
:::

Faktúra v stave `Overpaid` neznamená, že celková suma zákazníka je nesprávna. Zostatok zákazníka na účte `Accounts receivable` je v oboch prípadoch rovnaký. Znamená to, že peniaze sú priradené k nesprávnemu dokladu. Dajte to do poriadku skôr, než pošlete výpisy.

## Úhrada niečím iným než peniazmi

| Situácia | Ako to zaznamenať |
|---|---|
| Zákazník vrátil tovar alebo ste sa dohodli na znížení ceny | [Dobropis](/sales/credit-notes/) |
| Zákazník zrazil z platby daň | [Zrážková daň](/tax/withholding-tax/) |
| Tej istej strane dlhujete peniaze ako dodávateľovi a dohodnete sa na započítaní | Účtovný zápis: debet `Accounts payable` → dodávateľ, kredit `Accounts receivable` → zákazník |
| Dlh nikdy nebude zaplatený | Odpíšte ho: pozrite [Účtovné zápisy](/accountants/journal-entries/) |
| Banka si z platby strhla poplatok | Dva riadky na príjme: `Accounts receivable` na plnú sumu faktúry a záporný riadok na nákladový účet bankových poplatkov vo výške poplatku |

## Platby, ktoré prídu v bankovom importe

Keď importujete bankový výpis, platba zákazníka príde ako nezaradený príjem. Zaraďte ju na účet `Accounts receivable` → zákazník. Pri zákazníkoch, ktorí platia pravidelne, to môže urobiť [bankové pravidlo](/banking/bank-rules/).

## Kontrola, kto zaplatil

- Karta `Sales Invoices`: zoraďte podľa stĺpca `Status` alebo `Days overdue`.
- Karta `Customers`: stĺpec `Accounts receivable`.
- `Reports` → `Aged Receivables`.
