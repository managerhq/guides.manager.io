---
title: "Nastavenie mien"
description: "Nastavte domácu menu, pridajte cudzie meny a zadajte výmenné kurzy."
sourceHash: "679d68fe80f9"
---
Nastavenia mien nájdete v `Settings` → `Currencies`. Majú tri časti: `Base Currency`, `Foreign Currencies` a `Exchange Rates`.

## Domáca mena

Mena, v ktorej sú vaše účtovníctvo a výkazy. Zvyčajne je to mena krajiny, v ktorej podnikáte a platíte dane.

Otvorte `Base Currency` a vyplňte:

| Pole | Príklad |
|---|---|
| `Code` | USD |
| `Name` | Americký dolár |
| Symbol pred sumou | $ |
| Symbol za sumou | (prázdne) |
| Desatinné miesta | 2 |

::: warning Nastavte ju raz
Domácu menu vyberte skôr, než začnete zadávať transakcie, a potom ju už nemeňte. Neskoršou zmenou kódu alebo počtu desatinných miest sa žiadne sumy neprepočítajú.
:::

## Cudzie meny

Otvorte `Foreign Currencies` a pre každú menu, s ktorou pracujete, kliknite na `New Foreign Currency`. Polia sú rovnaké ako pri domácej mene.

Keď menu prestanete používať, označte ju ako `Inactive`.

Pridaním prvej cudzej meny sa vytvorí účet `Foreign exchange gains (losses)` a pri bankových účtoch, zákazníkoch, dodávateľoch, zamestnancoch a špeciálnych účtoch sa objavia polia pre menu.

## Výmenné kurzy

Otvorte `Exchange Rates` a kliknite na `New Exchange Rate`.

| Pole | Čo zadať |
|---|---|
| `Date` | Dátum, od ktorého kurz platí |
| `Currency` | Cudzia mena |
| `Exchange rate` | Koľko jednotiek domácej meny má hodnotu jedna jednotka cudzej meny |

Formulár znie napríklad `1 EUR = [ ] USD`. Ak máte kurz opačne, tlačidlom vedľa poľa ho obráťte, aby znel `1 USD = [ ] EUR`.

### Ako sa kurzy používajú

- Kurz platí **od svojho dátumu až po ďalší kurz**, ktorý pre danú menu zadáte. Nepotrebujete kurz na každý deň.
- Keď doklad potrebuje kurz, Manager vezme najnovší kurz platný k dátumu dokladu alebo skôr.
- Keď výkaz oceňuje zostatok v cudzej mene, vezme najnovší kurz platný k dátumu výkazu alebo skôr.

### Ako často zadávať kurzy

| Vaša situácia | Kurzy zadávajte |
|---|---|
| Niekoľko zahraničných transakcií ročne | K dátumu každej transakcie a ku koncu roka |
| Pravidelný zahraničný obchod | Aspoň raz mesačne, ku koncu mesiaca |
| Zostatky na bankových účtoch v cudzej mene, ktoré sú pre vaše výsledky významné | Vždy, keď zostavujete výkazy |

Vždy zadajte kurz k **poslednému dňu roka**, aby súvaha ocenila zostatky v cudzej mene záverečným kurzom.

::: warning Chýbajúci kurz znamená 1
Ak Manager pre menu nenájde vôbec žiadny kurz, použije 1: jedno euro sa počíta ako jeden dolár. Nič vás na to neupozorní. Ak zostatok v cudzej mene vyzerá úplne nesprávne, skontrolujte, či má mena výmenné kurzy.
:::

### Načítanie kurzov

Prejdite do `Settings` → `Web Services` a zapnite službu výmenných kurzov. Pri poliach výmenného kurzu sa potom objaví tlačidlo na obnovenie, ktoré načíta kurz k danému dátumu.

### Kontrola kurzov na dokladoch

Každý doklad si ponecháva kurz, s ktorým bol uložený. Zoznam `Exchange Rates` má stĺpec `Transactions`, ktorý ukazuje, koľko transakcií spadá do obdobia každého kurzu. Kliknutím naň porovnáte vlastný kurz každej transakcie s kurzom v tabuľke a môžete ich hromadne aktualizovať, ak ste kurzy zadali neskoro.

## Označte, kto a čo je v cudzej mene

Pri každom z nasledujúcich záznamov vyberte menu v poli `Currency`:

- [Bankové a hotovostné účty](/banking/bank-accounts/)
- [Zákazníci](/sales/customers/)
- [Dodávatelia](/purchases/suppliers/)
- [Zamestnanci](/payroll/employees/)
- [Špeciálne účty](/assets/special-accounts/)

Pri domácej mene ho nechajte prázdne.

::: warning Menu vyberte pred prvou transakciou
Menu zákazníka, dodávateľa alebo bankového účtu nastavte pri jeho vytvorení. Neskoršou zmenou sa každá existujúca suma tohto záznamu začne chápať ako suma v novej mene.
:::

Zákazník, ktorému fakturujete v dvoch menách, potrebuje dva záznamy zákazníka, pre každú menu jeden.

## Počiatočné zostatky

Ak začínate so zostatkami v cudzej mene, zadajte kurz každej meny v `Settings` → `Starting Balances` → `Exchange Rates`. Prepočítavajú sa ním počiatočné zostatky v cudzej mene a používa sa dovtedy, kým nezadáte kurz s dátumom. Pozrite [Počiatočné zostatky](/accountants/starting-balances/).
