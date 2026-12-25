---
title: "Manager pre účtovníkov"
description: "Čím sa Manager líši, ak už podvojné účtovníctvo ovládate. Hlavná kniha, kontrolné účty, koniec roka a veci, ktoré vás prekvapia."
sourceHash: "4dc3ee6ed1d7"
---
Ak ste už pracovali s inými účtovnými programami, väčšina Managera vám bude povedomá. Niekoľko návrhových rozhodnutí je však natoľko odlišných, že sa ich oplatí poznať skôr, než začnete. Táto stránka ich vymenúva a odkazuje na podrobnosti.

## Hlavná kniha sa odvodzuje, neukladá sa

Manager ukladá doklady: príjmy, platby, faktúry, výplatné pásky, účtovné zápisy. Zápisy v hlavnej knihe neukladá. Hlavná kniha sa z dokladov vytvára vždy, keď je potrebný nejaký údaj.

Dôsledky:

- **Žiadny krok zaúčtovania, žiadne dávky, žiadny nezaúčtovaný stav.** Uložený doklad je v hlavnej knihe.
- **Úpravy prepisujú minulé zaúčtovanie.** Zmena starej faktúry, účtu priradeného skladovej položke, kontrolného účtu zákazníka alebo sadzby daňového kódu zmení hlavnú knihu pri každej dotknutej transakcii, a to k pôvodným dátumom.
- **Po vymazaní nezostáva žiadny stornovací zápis.** Kontrolnou stopou je obrazovka `History`, ktorá zaznamenáva každé vytvorenie, úpravu a vymazanie s hodnotami pred zmenou a po nej, nie reťaz storien.
- **Za nemennosť období zodpovedáte vy.** Keď za obdobie odovzdáte výkazy, použite [dátum uzamknutia](/accountants/lock-date/).

## Ročná uzávierka neexistuje

Výsledkové účty sa nikdy neuzatvárajú do vlastného kapitálu. Každý zápis na výsledkovom účte sa v tom istom okamihu započíta do účtu `Retained earnings` v súvahe. Súvaha k ľubovoľnému dátumu preto ukazuje zadržané zisky vrátane výsledku do tohto dátumu a je vždy vyrovnaná.

Výkaz ziskov a strát jednoducho spočíta výnosové a nákladové účty medzi dvoma dátumami. Nový rok sa začína od nuly, pretože zvolíte nové dátumy. Pozrite si [Koniec roka](/accountants/year-end/).

## Analytická evidencia má kontrolné účty automaticky

Zákazníci, dodávatelia, bankové účty, zamestnanci, skladové položky, dlhodobý majetok, investície, kapitálové účty a špeciálne účty sú analytické evidencie. Každá z nich sa sčítava do kontrolného účtu, ktorý Manager vytvorí pri pridaní prvého záznamu: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` a podobne.

- Na kontrolný účet nemožno účtovať bez uvedenia analytického účtu. Riadok s účtom `Accounts receivable` si vyžiada zákazníka. Ak analytický účet chýba, suma sa zaúčtuje na účet `Suspense`.
- Analytická evidencia vždy súhlasí so svojím kontrolným účtom, pretože ide o tie isté údaje.
- Môžete vytvoriť ďalšie kontrolné účty a priradiť k nim jednotlivých zákazníkov, bankové účty alebo majetok, napríklad aby sa kreditná karta vykazovala ako záväzok. Pozrite si [Kontrolné účty](/accountants/control-accounts/).

## Rozvrh účtov je na začiatku takmer prázdny

Neexistuje žiadny vzorový rozvrh účtov ani pole „typ účtu“. Povaha účtu vyplýva z toho, kam ho umiestnite: na strane súvahy pod `Assets`, `Liabilities` alebo `Equity`, alebo na strane výkazu ziskov a strát do výnosovej alebo nákladovej skupiny. Usporiadanie výkazu ziskov a strát si zostavíte sami pomocou skupín a medzisúčtov. Pozrite si [Rozvrh účtov](/accountants/chart-of-accounts/).

Kódy účtov sú nepovinné.

## Dočasný účet namiesto chýb pri overovaní

Manager radšej uloží neúplný doklad a označí ho, než aby ho odmietol uložiť. Riadok bez účtu, nevyvážený účtovný zápis alebo nezaradený bankový import zaúčtuje nevysvetlenú sumu na účet `Suspense`, ktorý sa na karte `Summary` zobrazí len vtedy, keď má zostatok. Pozrite si [Dočasný účet](/accountants/suspense/).

## Účtovníctvo akruálnou metódou, hotovostná metóda na požiadanie

Účtovníctvo sa vždy vedie akruálnou metódou. Hotovostná metóda je voľba pri zostavovaní výkazov (`Accounting method`) vo finančných výkazoch a daňových výkazoch. Počíta sa priebežne tak, že sa každá faktúra vykáže v pomere k zaplatenej sume. Jedno účtovníctvo tak poskytuje oba pohľady. Pozrite si [Zisk nie sú peniaze](/concepts/profit-vs-cash/).

## Platby sa priraďujú automaticky, ak neurčíte inak

Príjem zaúčtovaný na účet `Accounts receivable` pre zákazníka, pri ktorom nie je vybraná žiadna faktúra, sa použije na faktúry tohto zákazníka počnúc tou s najskorším dátumom splatnosti. To isté platí pre dodávateľov. Ak to chcete zmeniť, vyberte na riadku faktúru. Pozrite si [Prijímanie platieb](/sales/getting-paid/).

## Cudzia mena sa preceňuje vo výkazoch, nikdy nie zápisom

Zostatky v cudzej mene (bankové účty, zákazníci, dodávatelia, zamestnanci, špeciálne účty) sa pri každom zostavení výkazu prepočítajú posledným výmenným kurzom platným k dátumu výkazu alebo pred ním. Rozdiel ide na účet `Foreign exchange gains (losses)`. Účtovný zápis o precenení nikdy nerobíte. Realizované a nerealizované sumy sa vo výkaze ziskov a strát neoddeľujú; realizovanú časť ukazuje samostatný výkaz. Pozrite si [Kurzové zisky a straty](/currencies/gains-and-losses/).

## Zásoby: priebežná evidencia s ocenením, ktoré spúšťate vy

Zásoby sa evidujú priebežne. Nákupy sa účtujú na stranu Debet účtu `Inventory on hand`. Predaje účtujú náklady na predaj k dátumu faktúry podľa jednotkovej obstarávacej ceny platnej k danému dátumu. Tieto jednotkové obstarávacie ceny sa neudržiavajú automaticky: spúšťate funkciu `Inventory Cost Correction`, ktorá z histórie transakcií vypočíta kĺzavý vážený priemer a aktualizuje ich. Kým to neurobíte, predaje položky bez jednotkovej obstarávacej ceny účtujú nulové náklady. Pozrite si [Oceňovanie zásob](/inventory/costing/).

Množstvá sa sledujú v dvoch rozmeroch, vo vlastníctve a vo fyzickom umiestnení, takže je vidieť tovar, ktorý bol vyfakturovaný, ale nebol dodaný. Pozrite si [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

## Odpisy sa zadávajú, neplánujú sa

Automatické odpisovanie neexistuje. Pomocný výkaz vypočíta sumy metódou zmenšujúceho sa zostatku a môže zápis vytvoriť za vás; všetko ostatné zadávate sumou. Pozrite si [Dlhodobý majetok a odpisy](/assets/fixed-assets/).

## Počiatočné zostatky nemajú dátum

Počiatočné zostatky sa zadávajú v časti `Settings` → `Starting Balances`. Nachádzajú sa pred každou datovanou transakciou a každý z nich má protizápis na účte `Retained earnings`, takže netreba vyrovnávať žiadny otvárací účtovný zápis. Pohľadávky a záväzky sa prenášajú ako jednotlivé nezaplatené faktúry. Pozrite si [Počiatočné zostatky](/accountants/starting-balances/).

## Spolupráca s klientmi

- Klient s desktopovou verziou vám môže poslať súbor so zálohou. Importujete ho, urobíte svoju prácu a zálohu pošlete späť. Údaje by mal v danom čase zadávať len jeden z vás.
- V serverovej alebo cloudovej verzii vás klient pridá ako používateľa. Pozrite si [Používatelia a povolenia](/admin/users-and-permissions/).
- Hromadné zmeny sa robia tak, že zoznam skopírujete do tabuľkového procesora, upravíte ho a vložíte späť. Pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Rýchly prehľad

| Chcete | Prejdite na |
|---|---|
| Zobraziť skúšobnú bilanciu | `Reports` → `Trial Balance` |
| Zobraziť hlavnú knihu jedného účtu | Kliknite na jeho zostatok na karte `Summary` alebo prejdite na `Reports` → `General Ledger Transactions` |
| Zaúčtovať opravu | `Journal Entries` |
| Zistiť, čo doklad účtuje | [Čo ktorá transakcia účtuje](/reference/postings/) |
| Uzamknúť obdobie | `Settings` → `Lock Date` |
| Zistiť, kto čo zmenil | `History`, vpravo hore vo vnútri firmy |
