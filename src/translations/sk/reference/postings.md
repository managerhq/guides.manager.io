---
title: "Čo ktorá transakcia účtuje"
description: "Referenčný prehľad: debety a kredity, ktoré Manager odvodzuje z každého druhu dokladu, vrátane vplyvu dane, zásob a cudzej meny."
sourceHash: "68c539744401"
---
Manager ukladá doklady a hlavnú knihu odvodzuje z nich. Na tejto stránke je uvedené, čo ktorý doklad účtuje. Použite ju, keď chcete predvídať účinok dokladu, vysvetliť nejaké číslo alebo keď píšete softvér, ktorý vytvára doklady cez [API](/admin/api/).

Dohodnuté označenia:

- **Dr** je debet, **Cr** je kredit.
- Zápisy majú dátum dokladu, ak nie je uvedené inak.
- „Účet riadka“ znamená účet vybraný na riadku alebo účet, ktorý vyplýva z položky na riadku.
- Na kontrolné účty sa vždy účtuje spolu s ich podúčtom: zákazníkom, dodávateľom, zamestnancom, majetkom a podobne.
- Sumy sa prepočítavajú na domácu menu výmenným kurzom dokladu.

## Doklady, ktoré neúčtujú nič

Zaznamenávajú zámery alebo fyzické pohyby. Zostatok účtu nikdy neovplyvnia.

| Doklad | Účinok |
|---|---|
| Predajná ponuka, nákupná ponuka | Žiadny |
| Predajná objednávka | `Qty reserved` |
| Nákupná objednávka | `Qty on order` |
| Dodací list | `Qty on hand` klesne. `Qty to deliver` klesne, alebo stúpne `Qty to invoice`, ak tovar ešte nie je vyfakturovaný |
| Príjemka | `Qty on hand` stúpne. `Qty to receive` klesne, alebo stúpne `Qty awaiting invoice`, ak tovar ešte nie je vyfakturovaný |
| Prenos skladových položiek | `Qty on hand` sa presúva medzi skladmi |

Pozrite si [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

## Banka a hotovosť

### Príjem

| | Účet |
|---|---|
| Dr | Bankový alebo hotovostný účet (v rámci účtu `Cash & cash equivalents`), celková suma |
| Cr | Účet riadka, čistá suma každého riadka |
| Cr | Účet daňového kódu (zvyčajne `Tax payable`), daň z každého riadka |

Ďalšie účinky:

- Riadok so skladovou položkou je predaj v hotovosti: zaúčtuje aj dvojicu zápisov nákladov na predaj uvedenú pri predajnej faktúre a zníži `Qty on hand` aj `Qty owned`.
- Riadok bez účtu sa zaúčtuje na účet `Suspense`.
- Pri možnosti `Fixed total` sa akýkoľvek rozdiel medzi celkovou sumou a riadkami zaúčtuje na účet `Suspense`.

### Platba

| | Účet |
|---|---|
| Dr | Účet riadka, čistá suma každého riadka |
| Dr | Účet daňového kódu, daň z každého riadka |
| Cr | Bankový alebo hotovostný účet, celková suma |

Riadok so skladovou položkou sa zaúčtuje na debet účtu `Inventory on hand` a zvýši `Qty on hand` aj `Qty owned`.

### Prevod medzi účtami

| | Účet |
|---|---|
| Dr | Bankový účet, na ktorý peniaze prišli |
| Cr | Bankový účet, z ktorého sa platilo |

Na oba bankové účty sa účtuje priamo. Účet `Inter Account Transfers` sa použije iba vtedy, keď je prevod zaznamenaný ako samostatná platba a samostatný príjem a oba sú zaúčtované naň: pozrite si [Prevody medzi účtami](/banking/transfers/).

### Odsúhlasenie bankového účtu

Neúčtuje nič. Porovnáva zostatok na výpise so zúčtovanými transakciami.

## Predaj

### Predajná faktúra

| | Účet |
|---|---|
| Dr | `Accounts receivable` (zákazník, táto faktúra), celková suma |
| Cr | Účet riadka, čistá suma každého riadka. Pri skladovej položke: `Inventory - sales` alebo vlastný výnosový účet položky |
| Cr | Účet daňového kódu, daň |

Pri každom riadku so skladovou položkou navyše:

| | Účet | Suma |
|---|---|---|
| Dr | `Inventory - cost` alebo vlastný nákladový účet položky | Množstvo × jednotková obstarávacia cena položky k dátumu faktúry |
| Cr | `Inventory on hand` | To isté |

Voliteľné možnosti:

| Možnosť | Zápis |
|---|---|
| `Rounding` | Rozdiel zo zaokrúhlenia na účet `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (zákazník), Cr `Accounts receivable`, zrazená suma |

Množstvá: `Qty owned` klesne. `Qty to deliver` stúpne, alebo klesne `Qty on hand`, ak je označená možnosť `Also acts as delivery note`. Ak bol tovar dodaný pred faktúrou, `Qty to invoice` klesne a `Qty to deliver` sa nemení.

### Dobropis

Opak predajnej faktúry.

| | Účet |
|---|---|
| Dr | Účet riadka, čistá suma |
| Dr | Účet daňového kódu, daň |
| Cr | `Accounts receivable` (zákazník; vybraná faktúra alebo faktúra priradená automaticky) |

Pri skladových položkách: Dr `Inventory on hand`, Cr `Inventory - cost`, v jednotkovej obstarávacej cene k dátumu dobropisu.

### Poplatok za oneskorenú platbu

| | Účet |
|---|---|
| Dr | `Accounts receivable` (zákazník, daná faktúra) |
| Cr | `Late payment fees` |

### Fakturovateľný čas

| Kedy | Dr | Cr |
|---|---|---|
| Pri zadaní | `Billable time` (zákazník) | `Billable time - movement` |
| Pri vyfakturovaní, k dátumu faktúry | `Billable time - movement` | `Billable time` (zákazník) |
| | (a riadok faktúry sa zaúčtuje na kredit účtu `Billable time - invoiced`) | |
| Pri odpísaní, k dátumu odpisu | `Billable time - movement` | `Billable time` (zákazník) |

### Prijímací doklad o zrážkovej dani

| | Účet |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (zákazník) |

## Nákup

### Nákupná faktúra

| | Účet |
|---|---|
| Dr | Účet riadka, čistá suma. Pri skladovej položke: `Inventory on hand` |
| Dr | Účet daňového kódu, daň |
| Cr | `Accounts payable` (dodávateľ, táto faktúra), celková suma |

Voliteľné možnosti:

| Možnosť | Zápis |
|---|---|
| `Freight-in` | Suma prepravného sa pripočíta k riadkom so skladovými položkami v pomere ich hodnoty |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (dodávateľ) |

Množstvá: `Qty owned` stúpne. `Qty to receive` stúpne, alebo stúpne `Qty on hand`, ak je označená možnosť `Also acts as goods receipt`. Ak bol tovar prijatý pred faktúrou, `Qty awaiting invoice` klesne a `Qty to receive` sa nemení.

### Ťarchopis

Opak nákupnej faktúry: Dr `Accounts payable`; Cr účet riadka alebo `Inventory on hand`; Cr daň.

### Nárok na výdavok

| | Účet |
|---|---|
| Dr | Účet riadka, čistá suma |
| Dr | Účet daňového kódu, daň |
| Cr | Závisí od poľa `Paid by`: zamestnanec → `Employee clearing account`; kapitálový účet → `Capital Accounts`; platiteľ nákladov → `Expense claims` |

## Mzdy

### Výplatná páska

| | Účet | Suma |
|---|---|---|
| Dr | Nákladový účet každej príjmovej položky | Príjmy |
| Cr | Účet každej odpočtovej položky | Odpočty |
| Cr | `Employee clearing account` (zamestnanec) | Čistá mzda = príjmy − odpočty |
| Dr | Nákladový účet každej príspevkovej položky | Príspevky |
| Cr | Účet záväzkov každej príspevkovej položky | Príspevky |

## Majetok

### Odpis dlhodobého majetku

| | Účet |
|---|---|
| Dr | `Fixed assets - depreciation` alebo vlastný nákladový účet majetku |
| Cr | `Fixed assets, accumulated depreciation` (majetok) |

### Odpis nehmotného majetku

| | Účet |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (majetok) |

### Vyradenie dlhodobého alebo nehmotného majetku

Nie je to doklad: vyplýva z označenia políčka vyradenia pri majetku. K dátumu vyradenia:

| | Účet | Suma |
|---|---|---|
| Dr | Oprávky (majetok) | Oprávky |
| Dr | `Fixed assets - loss on disposal` alebo vybraný účet | Účtovná hodnota |
| Cr | `Fixed assets, at cost` (majetok) | Obstarávacia cena |

Tržba z predaja zaúčtovaná na majetok v obstarávacej cene, s dátumom najneskôr v deň vyradenia, znižuje sumu, ktorá ide do straty pri vyradení. Pozrite si [Dlhodobý majetok](/assets/fixed-assets/).

## Sklad

### Odpis skladových položiek

| | Účet | Suma |
|---|---|---|
| Dr | Vybraný účet odpisu (predvolene: nákladový účet odpisov skladových položiek) | Množstvo × jednotková obstarávacia cena k danému dátumu |
| Cr | `Inventory on hand` | To isté |

### Výrobný príkaz

| | Účet | Suma |
|---|---|---|
| Cr | `Inventory on hand`, za každý materiál | Množstvo × jednotková obstarávacia cena |
| Cr | Každý pridaný účet neskladových nákladov | Zadaná suma |
| Dr | `Inventory on hand`, za hotový výrobok | Súčet vyššie uvedeného |

### Jednotková obstarávacia cena

Každá „jednotková obstarávacia cena“ uvedená vyššie je záznam položky v časti `Settings` → `Inventory Unit Costs` s najneskorším dátumom, ktorý nie je neskorší ako dátum transakcie. Ak žiadny záznam neexistuje, cena je nulová. Pozrite si [Oceňovanie zásob](/inventory/costing/).

## Účtovný zápis

Presne tie debety a kredity, ktoré zadáte, a k nim riadky dane tam, kde je použitý daňový kód. Rozdiel pri nevyrovnanom zápise sa zaúčtuje na účet `Suspense`.

## Počiatočné zostatky

Každý počiatočný zostatok sa zaúčtuje na svoj vlastný účet a jeho druhá strana ide na účet `Retained earnings`. Počiatočné zostatky predchádzajú všetkým datovaným transakciám. Pozrite si [Počiatočné zostatky](/accountants/starting-balances/).

## Daň

| Na riadku | Zápis |
|---|---|
| Suma bez dane | Čistá suma na účet riadka; daň sa pripočíta a zaúčtuje na účet daňového kódu |
| Suma vrátane dane | Daň = suma ÷ (100 + sadzba) × sadzba, vyčlení sa zo sumy; zvyšok ide na účet riadka |
| Kód s možnosťou `Reverse charged` | Daň sa zaúčtuje dvakrát, na debet aj na kredit, takže výsledok je nulový |
| Kód s možnosťou `Pass-through (100%)` | Celá suma riadka ide na účet daňového kódu |
| Kód s viacerými sadzbami | Každá zložka ide na svoj vlastný účet |

## Zápisy, ktoré Manager pridáva pri zostavovaní výkazov

Neukladajú sa a nie sú viazané na žiadny doklad. Vypočítajú sa pri každom spustení výkazu.

| Zápis | Čo robí | Pozrite si |
|---|---|---|
| Zisk do vlastného kapitálu | Každý zápis na výnosový alebo nákladový účet sa v súvahe započíta aj do účtu `Retained earnings` | [Koniec roka](/accountants/year-end/) |
| Precenenie cudzej meny | Prepočíta každý zostatok v cudzej mene posledným kurzom, ktorý nie je neskorší ako dátum výkazu; rozdiel ide na účet `Foreign exchange gains (losses)` | [Kurzové zisky a straty](/currencies/gains-and-losses/) |
| Precenenie investícií | Prepočíta každú investíciu ako množstvo × posledná trhová cena; rozdiel ide na účet `Investment gains (losses)` | [Investície](/assets/investments/) |
| Záporný sklad | Presunie hodnotu položiek s nulovým alebo záporným množstvom vo vlastníctve z účtu `Inventory on hand` na účet `Negative inventory clearing` | [Problémy so zásobami](/inventory/troubleshooting/) |
| Automatické priraďovanie k faktúram | Započíta príjmy, platby a dobropisy, ktoré neuvádzajú žiadnu faktúru, na faktúry v poradí podľa dátumu splatnosti | [Prijímanie platieb](/sales/getting-paid/) |
| Hotovostná metóda | Keď výkaz používa možnosť `Cash basis`: odstráni nezaplatenú časť výnosov, nákladov a dane každej faktúry | [Zisk nie sú peniaze](/concepts/profit-vs-cash/) |
| Medzidivízna pôžička | Vyrovná každú divíziu, keď transakcia zasahuje do viacerých divízií | [Divízie a projekty](/accountants/divisions-and-projects/) |
