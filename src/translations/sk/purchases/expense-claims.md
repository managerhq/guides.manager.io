---
title: "Nároky na výdavky"
description: "Zaevidujte firemné náklady, ktoré niekto zaplatil z vlastných peňazí, a vráťte mu ich."
sourceHash: "c3de8b983313"
---
Zamestnanec kúpi papier do tlačiarne vlastnou kartou. Majiteľ zaplatí pracovný obed v hotovosti z vlastnej peňaženky. Firma neplatila, takže nie je čo zaevidovať ako platbu, ale náklad vznikol a firma teraz tejto osobe dlhuje.

Nárok na výdavok zaznamená oboje.

Použite ho aj pri firemnom náklade zaplatenom súkromnou kreditnou kartou. Súkromnú kartu nenastavujte ako bankový účet.

Nároky na výdavky sa hodia aj na paušálne náhrady: sadzbu za kilometer pri použití súkromného auta alebo denné stravné. Žiadnemu obchodu sa neplatilo, ale firme vznikol náklad a danej osobe dlhuje. Náhradu opíšte v poli `Payee` alebo `Description`, napríklad „Náhrada za použitie vozidla“, a na riadku zadajte množstvo a sadzbu.

Zapnite `Expense Claims` cez `Customize`.

## Kto môže byť platiteľom

| Platiteľ | Kde sa nastavuje | Účet, cez ktorý mu firma potom dlhuje |
|---|---|---|
| Zamestnanec | Karta `Employees` | `Employee clearing account` |
| Majiteľ | Karta `Capital Accounts` | Jeho kapitálový účet |
| Ktokoľvek iný | `Settings` → `Expense Claim Payers` | `Expense claims` |

Tá istá osoba môže byť nastavená na viacerých z týchto miest. Spoločníka môžete pridať aj ako platiteľa nákladov, aby sa bežné nároky nemiešali s jeho kapitálovým účtom. V zozname `Paid by` sa potom objaví dvakrát, preto oba záznamy pomenujte tak, aby ste ich rozlíšili.

## Zadajte nárok

Otvorte `Expense Claims` a kliknite na `New Expense Claim`.

| Pole | Čo zadať |
|---|---|
| `Date` | Dátum na pokladničnom doklade |
| `Reference` | Nepovinné |
| `Paid by` | Osoba, ktorá zaplatila |
| `Payee` | Obchod alebo dodávateľ, ktorému peniaze išli |
| `Description` | Nepovinné |
| Riadky | `Account` (nákladový účet), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Zaškrtnite, ak sumy na doklade obsahujú daň, čo býva zvyčajne |

Po uložení priložte fotografiu dokladu.

Ak náklad budete ďalej fakturovať zákazníkovi, vyberte ako účet `Billable expenses` a potom zákazníka. Pozrite si [Fakturovateľný čas a výdavky](/sales/billable-time/).

## Čo nárok urobí

Nárok zamestnanca na kancelárske potreby za 66.00 vrátane 10 % dane:

| Účet | Debet | Kredit |
|---|--:|--:|
| Kancelárske potreby | 60.00 | |
| Splatná daň | 6.00 | |
| Účet na vyrovnanie zamestnancov (zamestnanec) | | 66.00 |

## Vráťte osobe peniaze

Zaevidujte platbu na ten istý účet, na ktorý bol nárok zaúčtovaný na strane Kredit:

| Platiteľom bol | Riadok platby |
|---|---|
| Zamestnanec | `Employee clearing account` → zamestnanec. Alebo sumu pripočítajte k jeho najbližšej výplate mzdy: nárok je už v jeho zostatku |
| Majiteľ | Často nič. Nárok zvýšil sumu, ktorú firma dlhuje majiteľovi, podobne ako vklad. Ak ho predsa vyplatíte: `Capital Accounts` → majiteľ |
| Platiteľ nákladov | `Expense claims` → platiteľ |

Konateľ alebo živnostník nastavený ako platiteľ nákladov možno peniaze späť nechce. Vtedy nárok vyrovnajte [účtovným zápisom](/accountants/journal-entries/): debet `Expense claims` → platiteľ, kredit účet pôžičky konateľa alebo účet vlastného kapitálu majiteľa.

## Nárok na výdavok alebo platba?

| Kto platil | Použite |
|---|---|
| Firma, zo svojho bankového účtu, kartou alebo z pokladne | Platbu |
| Osoba, z vlastných peňazí | Nárok na výdavok |
| Dodávateľ dodal na faktúru so splatnosťou | Nákupnú faktúru |

`Reports` → `Expense Claims Summary` zobrazuje nároky, vrátené sumy a dlžný zostatok za každého platiteľa nákladov. Neobsahuje nároky zamestnancov, ktoré sú v zostatku každého zamestnanca na karte `Employees`, ani nároky majiteľov, ktoré sú na ich kapitálových účtoch. Ak chcete mať nároky všetkých v jednom výkaze, nastavte každého ako platiteľa nákladov.
