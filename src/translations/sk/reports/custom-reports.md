---
title: "Vlastné výkazy a rozšírené dopyty"
navTitle: "Vlastné výkazy"
description: "Zostavte si vlastný výkaz z hlavnej knihy alebo vlastné zobrazenie ktoréhokoľvek zoznamu výberom stĺpcov, filtrov, zoradenia a zoskupenia."
sourceHash: "1ab2f21e90d6"
---
Keď na vašu otázku neodpovie žiadny vstavaný výkaz, Manager ponúka dva nástroje, ktorými si navrhnete vlastný. Oba používajú tie isté štyri stavebné prvky:

| Prvok | Určuje |
|---|---|
| `Select` | Ktoré stĺpce sa zobrazia |
| `Where` | Ktoré riadky sa zahrnú |
| `Order by` | Ako sa zoradia |
| `Group by` | Podľa čoho sa sčítavajú |

Prvok `Select` je tam vždy. Ostatné tri sú zaškrtávacie políčka: označením políčka pridáte jeho riadky.

| | Vlastné výkazy | Rozšírené dopyty |
|---|---|---|
| Pracujú s | Transakciami hlavnej knihy: so všetkými zápismi vo firme | Riadkami jednej karty, napríklad predajnými faktúrami alebo zákazníkmi |
| Nájdete ich | `Reports` → `Custom Reports` | V rozbaľovacej ponuke vedľa poľa `Search` v ktoromkoľvek zozname |
| Hodia sa na | „Náklady podľa dodávateľov“, „predaj podľa projektov a mesiacov“ | „Nezaplatené faktúry nad 1,000“, „zákazníci z jedného mesta“ |

## Rozšírené dopyty

Rozšírený dopyt je uložené zobrazenie zoznamu.

### Vytvorenie

1. Otvorte kartu, napríklad `Sales Invoices`.
2. Otvorte rozbaľovaciu ponuku vedľa poľa `Search` a kliknite na `New Advanced Query`.
3. Vyplňte pole `Name`.
4. V časti `Select` vyberte stĺpce.
5. Voliteľne pridajte podmienky, zoradenie a zoskupenie.
6. Kliknite na `Create`.

Dopyt sa uloží pre danú kartu. Kedykoľvek ho budete potrebovať, vyberiete ho z tej istej rozbaľovacej ponuky.

### Podmienky

Každá podmienka porovnáva stĺpec s hodnotou: rovná sa, obsahuje, je väčší ako, je prázdny a podobne. Riadok sa zobrazí iba vtedy, keď sú splnené všetky podmienky.

### Zoskupenie

Zoskupením podľa stĺpca získate jeden riadok za každú hodnotu. Číselné stĺpce sa sčítajú.

### Príklady

| Karta | Dopyt | Nastavenie |
|---|---|---|
| `Sales Invoices` | Po splatnosti podľa zákazníkov | Podmienka: `Status` je `Overdue`. Zoskupenie podľa stĺpca `Customer`. Vybrané stĺpce: `Customer`, `Balance due` |
| `Sales Invoices` | Faktúry tohto mesiaca | Podmienka: `Issue date` je v danom mesiaci. Zoradenie podľa stĺpca `Issue date` |
| `Payments` | Platby jednému príjemcovi | Podmienka: `Payee` obsahuje dané meno |
| `Inventory Items` | Položky na doobjednanie | Podmienka: `Qty to order` je väčšie ako 0. Vybrané stĺpce: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Zákazníci nad svojím limitom | Podmienka: `Available credit` je menší ako 0 |

Vlastné polia sa dajú použiť ako stĺpce, podmienky aj skupiny. To je hlavný dôvod, prečo ich pridávať: pozrite si [Vlastné polia](/customize/custom-fields/).

Pomocou `Copy to clipboard` prenesiete výsledok do tabuľkového procesora.

## Vlastné výkazy

Vlastný výkaz sa dopytuje do hlavnej knihy: do všetkých debetov a kreditov, ktoré Manager odvodzuje z vašich dokladov.

### Vytvorenie

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Vyplňte pole `Name` a obdobie v poliach `From` a `To`.
3. Vyberte, čo má byť v poli `Accounting method`.
4. Zostavte dopyt pomocou `Select` a voliteľne pridajte podmienky, zoradenie a zoskupenie.
5. Kliknite na `Create`.

Z každého riadka v časti `Select` vznikne stĺpec. Ak je názov poľa dlhý, napíšte preň kratší nadpis do poľa `Alias`. Keď je označené `Group by`, môžete označiť aj `Groups to collapse`, čím sa každá skupina zobrazí ako jediný riadok so súčtom.

### Na čo sa môžete pýtať

Každý zápis v hlavnej knihe pozná svoj dátum, účet, sumu, doklad, z ktorého pochádza, a tam, kde to má význam, aj zákazníka, dodávateľa, skladovú položku, projekt, divíziu a daňový kód. Môžete sa teda pýtať napríklad takto:

| Otázka | Zoskupiť podľa | Podmienka |
|---|---|---|
| Náklady podľa dodávateľov | Dodávateľ | Účet patrí do vašich nákladových skupín |
| Predaj podľa projektov | Projekt | Účet je váš účet predaja |
| Náklady podľa divízií a účtov | Divízia, účet | – |

Začnite s malým výberom a krátkym obdobím, pozrite sa na výsledok a potom ho spresňujte.

Dve veci, na ktorých sa ľudia často pomýlia:

- **Riadky sú zápisy, nie doklady.** Jedna predajná faktúra so skladovou položkou sa zaúčtuje do pohľadávok, predaja, dane, zásob a nákladov na predaj, takže bez podmienky sa objaví niekoľkokrát. Pridajte podmienku `Where` na účet, aby zostali iba zápisy, ktoré chcete.
- **Podmienky sa spájajú spojkou „a“.** Zápis musí splniť každú z nich. Spojka „alebo“ neexistuje: ak chcete „toto alebo tamto“, vylúčte namiesto toho všetko ostatné.

Ak chcete vytvoriť obmenu výkazu, otvorte ho tlačidlom `View`, kliknite na `Clone` a upravte kópiu.

## Kedy použiť čo

| Chcete | Použite |
|---|---|
| Inú zostavu stĺpcov v zozname | `Edit columns`: pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/) |
| Filtrovaný alebo sčítaný zoznam dokladov | Rozšírený dopyt |
| Súčty pohybov na účtoch podľa nejakého hľadiska | Vlastný výkaz |
| Štandardné výkazy | [Všetky výkazy](/reports/all-reports/) |
