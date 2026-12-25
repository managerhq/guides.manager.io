---
title: "Koniec roka a zadržané zisky"
navTitle: "Koniec roka"
description: "Manager nemá uzávierkový zápis. Ako fungujú zadržané zisky, čo urobiť na konci účtovného roka a kontrolný zoznam."
---
V mnohých účtovných systémoch sa „uzatvára rok“: proces presunie zisk za rok do zadržaných ziskov a vynuluje príjmové a nákladové účty. Manager taký proces nemá, pretože ho nepotrebuje.

## Ako to funguje

Každá suma zaúčtovaná na príjmový alebo nákladový účet sa v tom istom okamihu započíta aj do účtu `Retained earnings` v súvahe.

Preto:

- **Súvaha vždy obsahuje zisk k danému dňu.** K ľubovoľnému dátumu je účet `Retained earnings` súhrnom všetkých ziskov a strát, ktoré boli do tohto dátumu kedy zaznamenané, a všetkého, čo bolo zaúčtované priamo na účet `Retained earnings`.
- **Výkaz ziskov a strát len sčíta rozsah dátumov.** Za obdobie od 1. januára do 31. decembra ukáže daný rok. Nový rok sa začína od nuly, pretože si vyžiadate iné dátumy.

::: owner
Predstavte si auto. Počítadlo kilometrov ukazuje každý kilometer, ktorý auto kedy prešlo: to sú zadržané zisky. Denné počítadlo ukazuje kilometre odvtedy, čo ste sa naposledy rozhodli začať počítať: to je výkaz ziskov a strát. Začať nový rok znamená stlačiť tlačidlo denného počítadla. S počítadlom kilometrov sa nič nestane.
:::

Na karte `Summary` je údaj `Net profit (loss)` vpravo už obsiahnutý v účte `Retained earnings` vľavo.

## Čo v Manageri znamená „prechod do nového roka“

Jedinú vec: zmeniť dátumy, na ktoré sa pozeráte.

1. Na karte `Summary` kliknite na `Edit`.
2. Zaškrtnite `Show balances for specified period`.
3. V poli `From` nastavte prvý deň nového účtovného roka.
4. Kliknite na `Update`.

Pri výkazoch vytvorte nový výkaz alebo naklonujte minuloročný a zmeňte jeho dátumy.

## Zisk za rok oddelene od predchádzajúcich rokov

Súvaha ukazuje jeden údaj `Retained earnings`. Ak chcete vidieť, z čoho sa skladá, použite `Reports` → `Statement of Changes in Equity`. Pri zadržaných ziskoch ukazuje zostatok na začiatku obdobia, zisk alebo stratu za obdobie, ostatné pohyby a zostatok na konci.

## Presun zisku vlastníkom

Čo sa stane so ziskom, závisí od druhu podniku. Nič z toho sa nedeje automaticky.

| Podnik | Čo sa zvyčajne deje | Ako |
|---|---|---|
| Živnostník | Zisk patrí vlastníkovi. Mnohí ho nechávajú na účte `Retained earnings`; niektorí ho presúvajú na kapitálový účet vlastníka | Účtovný zápis: na ťarchu účtu `Retained earnings`, v prospech účtu `Capital Accounts` → vlastník |
| Osobná spoločnosť | Zisk sa delí medzi spoločníkov podľa zmluvy | Účtovný zápis: na ťarchu účtu `Retained earnings`, v prospech kapitálového účtu každého spoločníka |
| Kapitálová spoločnosť | Zisk zostáva na účte `Retained earnings`, kým sa neschváli dividenda | Účtovný zápis: na ťarchu účtu `Retained earnings`, v prospech účtu „Záväzky z dividend“ |

Vzorové príklady sú v príručke [Účtovné zápisy](/accountants/journal-entries/).

## Jednoduchšie nastavenie pre živnostníkov

Ak ste jediným vlastníkom, celý zisk je váš a rovnako aj všetko na účte `Retained earnings`. Potom sa môžete úplne zaobísť bez kapitálových účtov a prevodov na konci roka.

1. Prejdite na `Settings` → `Chart of Accounts`, kliknite na `Edit` pri účte `Retained earnings` a premenujte ho, napríklad na „Kapitál vlastníka“.
2. Keď do firmy vložíte peniaze, zaznamenajte príjem oproti tomuto účtu. Keď peniaze vyberiete, zaznamenajte platbu oproti nemu.
3. Dajte týmto riadkom jednotný popis, napríklad „Výbery vlastníka“ a „Vklady vlastníka“.

Súvaha má potom jediný riadok vlastného kapitálu. Ak chcete vidieť, koľko ste tento rok vybrali, vytvorte za daný rok výkaz `Statement of Changes in Equity`: pohyby na účte sa sčítavajú podľa popisu, takže všetky riadky s popisom „Výbery vlastníka“ sa zobrazia ako jeden údaj vedľa zisku za rok.

Toto sa hodí len pre firmu s jedným vlastníkom. Pri spoločníkoch alebo akcionároch potrebujete poznať podiel každej osoby, a na to slúžia [kapitálové účty](/assets/capital-accounts/).

## Kontrolný zoznam na koniec roka

| Krok | Príručka |
|---|---|
| Odsúhlaste každý bankový účet s jeho výpisom k dátumu konca roka | [Odsúhlasenie bankových účtov](/banking/reconciliation/) |
| Vyčistite účet `Suspense` a nezaradené bankové transakcie | [Dočasný účet](/accountants/suspense/) |
| Skontrolujte výkaz `Aged Receivables`. Odpíšte pohľadávky, ktoré nebudú zaplatené | [Zákazníci](/sales/customers/) |
| Skontrolujte výkaz `Aged Payables`. Overte, či nechýbajú ešte nezadané dodávateľské faktúry | [Dodávatelia](/purchases/suppliers/) |
| Spočítajte zásoby. Odpíšte manká. Spustite funkciu `Inventory Cost Correction` | [Oceňovanie zásob](/inventory/costing/) |
| Zadajte odpisy za rok | [Dlhodobý majetok a odpisy](/assets/fixed-assets/) |
| Zadajte výdavky budúcich období a náklady budúcich období | [Účtovné zápisy](/accountants/journal-entries/) |
| Zadajte výmenné kurzy k dátumu konca roka, ak máte cudzie meny | [Nastavenie mien](/currencies/setup/) |
| Porovnajte účet `Tax payable` so svojimi daňovými priznaniami | [Daňové výkazy](/tax/tax-reports/) |
| Zostavte výkaz ziskov a strát, súvahu a skúšobnú bilanciu | [Finančné výkazy](/reports/financial-statements/) |
| Vytvorte zálohu a uschovajte ju | [Zálohovanie a obnova](/admin/backup/) |
| Nastavte dátum uzamknutia na dátum konca roka | [Dátum uzamknutia](/accountants/lock-date/) |
| Posuňte obdobie na karte `Summary` na nový rok | Vyššie |
