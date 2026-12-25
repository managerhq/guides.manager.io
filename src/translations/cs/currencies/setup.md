---
title: "Nastavení měn"
description: "Nastavte základní měnu, přidejte cizí měny a zadejte měnové kurzy."
sourceHash: "679d68fe80f9"
---
Nastavení měn najdete v nabídce `Settings` → `Currencies`. Má tři části: `Base Currency`, `Foreign Currencies` a `Exchange Rates`.

## Základní měna

Měna, ve které je vaše účetnictví a vaše sestavy. Obvykle je to měna země, ve které podnikáte a platíte daně.

Otevřete `Base Currency` a vyplňte:

| Pole | Příklad |
|---|---|
| `Code` | USD |
| `Name` | Americký dolar |
| Symbol před částkou | $ |
| Symbol za částkou | (prázdné) |
| Desetinná místa | 2 |

::: warning Nastavte ji jednou
Základní měnu zvolte dřív, než začnete zadávat transakce, a potom ji už neměňte. Pozdější změna kódu nebo počtu desetinných míst žádné částky nepřepočítá.
:::

## Cizí měny

Otevřete `Foreign Currencies` a pro každou měnu, se kterou pracujete, klikněte na `New Foreign Currency`. Pole jsou stejná jako u základní měny.

Když měnu přestanete používat, označte ji volbou `Inactive`.

Přidáním první cizí měny vznikne účet `Foreign exchange gains (losses)` a u bankovních účtů, zákazníků, dodavatelů, zaměstnanců a speciálních účtů se objeví pole pro měnu.

## Měnové kurzy

Otevřete `Exchange Rates` a klikněte na `New Exchange Rate`.

| Pole | Co zadat |
|---|---|
| `Date` | Datum, od kterého kurz platí |
| `Currency` | Cizí měna |
| `Exchange rate` | Kolik jednotek základní měny má hodnotu jedna jednotka cizí měny |

Formulář zní například `1 EUR = [ ] USD`. Pokud máte kurz obráceně, otočte ho tlačítkem vedle pole, aby zněl `1 USD = [ ] EUR`.

### Jak se kurzy používají

- Kurz platí **od svého data až do dalšího kurzu**, který pro danou měnu zadáte. Nepotřebujete kurz pro každý den.
- Když doklad potřebuje kurz, Manager vezme poslední kurz s datem shodným s datem dokladu nebo dřívějším.
- Když sestava oceňuje zůstatek v cizí měně, vezme poslední kurz s datem shodným s datem sestavy nebo dřívějším.

### Jak často kurzy zadávat

| Vaše situace | Kurzy zadávejte |
|---|---|
| Několik transakcí v cizí měně za rok | K datu každé transakce a ke konci roku |
| Pravidelný zahraniční obchod | Nejméně jednou měsíčně, ke konci měsíce |
| Zůstatky na účtech v cizí měně, které jsou pro vaše výsledky významné | Pokaždé, když vytváříte sestavy |

Vždy zadejte kurz k **datu konce roku**, aby rozvaha ocenila zůstatky v cizí měně závěrkovým kurzem.

::: warning Chybějící kurz znamená 1
Pokud Manager pro měnu nenajde vůbec žádný kurz, použije 1: jedno euro se počítá jako jeden dolar. Nic vás na to neupozorní. Vypadá-li zůstatek v cizí měně naprosto nesmyslně, zkontrolujte, zda má měna zadané kurzy.
:::

### Načítání kurzů

Přejděte do nabídky `Settings` → `Web Services` a zapněte službu měnových kurzů. Vedle polí pro kurz se pak objeví obnovovací tlačítko, které načte kurz k danému datu.

### Kontrola kurzů na dokladech

Každý doklad si uchovává kurz, se kterým byl uložen. Seznam `Exchange Rates` má sloupec `Transactions`, který ukazuje, kolik transakcí spadá do období každého kurzu. Kliknutím na něj porovnáte vlastní kurz každé transakce s kurzem v tabulce a můžete je hromadně aktualizovat, pokud jste kurzy zadali se zpožděním.

## Vyznačení, kdo a co je v cizí měně

U každé z těchto položek vyberte měnu v poli `Currency`:

- [Bankovní a hotovostní účty](/banking/bank-accounts/)
- [Zákazníci](/sales/customers/)
- [Dodavatelé](/purchases/suppliers/)
- [Zaměstnanci](/payroll/employees/)
- [Speciální účty](/assets/special-accounts/)

U základní měny nechte pole prázdné.

::: warning Měnu zvolte před první transakcí
Měnu zákazníka, dodavatele nebo bankovního účtu nastavte při jeho vytvoření. Pozdější změna způsobí, že se každá existující částka tohoto záznamu bude nově chápat jako částka v nové měně.
:::

Zákazník, kterému fakturujete ve dvou měnách, potřebuje dva záznamy zákazníka, jeden pro každou měnu.

## Počáteční zůstatky

Pokud začínáte se zůstatky v cizí měně, zadejte kurz pro každou měnu v nabídce `Settings` → `Starting Balances` → `Exchange Rates`. Přepočítává počáteční zůstatky v cizí měně a používá se, dokud nezadáte kurz s datem. Viz [Počáteční zůstatky](/accountants/starting-balances/).
