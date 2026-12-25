---
title: "Vlastní pole"
description: "Přidejte si do formulářů vlastní pole: číslo objednávky na fakturách, daňové identifikační číslo u zákazníků, výrobní číslo na řádcích."
sourceHash: "5227818c96b7"
---
Formuláře Manageru obsahují pole, která potřebuje každá firma. Vlastní pole vám umožní přidat ta, která potřebuje jen ta vaše.

Příklady:

- „Číslo objednávky“ na prodejních fakturách
- „DIČ“ u zákazníků a dodavatelů
- rozbalovací seznam „Obchodník“ na prodejních fakturách, abyste mohli vykazovat prodeje podle osob
- „Výrobní číslo“ na každém řádku faktury
- datum „Konec záruky“ u dlouhodobého majetku
- fotografie výrobku u skladových položek

## Vytvoření vlastního pole

Přejděte do `Settings` → `Custom Fields`. Pole jsou uspořádána podle druhu:

| Druh | Obsahuje | Příklad |
|---|---|---|
| `Text Custom Fields` | Jeden řádek, odstavec nebo výběr z rozbalovacího seznamu | Číslo objednávky, poznámky, obchodník |
| `Number Custom Fields` | Číslo | Hmotnost, hodiny |
| `Date Custom Fields` | Datum | Konec záruky |
| `Checkbox Custom Fields` | Ano, nebo ne | „Podepsaná smlouva přijata“ |
| `Multiple Value Custom Fields` | Několik voleb ze seznamu | Štítky |
| `Image Custom Fields` | Obrázek | Fotografie výrobku, podpis |

Otevřete požadovaný druh a klikněte na `New Custom Field`.

| Nastavení | Co dělá |
|---|---|
| `Name` | Popisek pole ve formuláři |
| `Placement` | Na kterých formulářích se pole objeví. Jedno pole lze umístit na několik formulářů: pole „DIČ“ u zákazníků i u dodavatelů |
| `Position` | Číslo. Pole s nižším číslem jsou výš |
| `Description` | Nápověda zobrazená pod polem |
| `Show custom field on printed documents` | Vytiskne pole na dokladu |
| `Show at the top of printed documents` | Vytiskne je v horní části dokladu, a ne dole |
| `Exclude from copying or cloning` | Hodnota se nepřenese, když doklad klonujete nebo kopírujete do jiného typu |
| `Inactive` | Skryje pole, aniž byste přišli o již zadané hodnoty |

U textových polí můžete navíc zvolit typ (jeden řádek, odstavec, rozbalovací seznam) a u rozbalovacího seznamu také možnosti, každou na samostatném řádku.

## Kam lze pole umístit

Do podrobností o firmě; k bankovním účtům, zákazníkům, dodavatelům, zaměstnancům, skladovým a neskladovým položkám, dlouhodobému hmotnému i nehmotnému majetku, kapitálovým a speciálním účtům, daňovým kódům a složkám; a téměř na každý druh dokladu.

U prodejních nabídek, objednávek, faktur, dobropisů, dodacích listů, vrubopisů (Manager je na obrazovce nazývá „Dluhopisy“), příjemek a převodů zásob můžete pole umístit buď na doklad jako celek, nebo na **každý řádek**.

## Co všechno s vlastním polem můžete dělat

| Použití | Jak |
|---|---|
| Zobrazit je jako sloupec v seznamu | `Edit columns` na kartě |
| Vyhledávat podle něj | Pole `Search` hledá i v něm |
| Filtrovat a sčítat podle něj | [Rozšířený dotaz](/reports/custom-reports/) |
| Tisknout je na dokladech | `Show custom field on printed documents`, nebo je vložte do [patičky či tématu](/customize/themes-and-footers/) |
| Nastavit mu výchozí hodnotu | `Form Defaults` na kartě |
| Vykazovat podle něj prodeje | `Reports` → `Sales Invoice Totals by Custom Field` |
| Vyplnit je u mnoha záznamů najednou | `Batch Update`: viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/) |

## Vlastní pole u zákazníků se přenášejí na jejich doklady

Pole u zákazníka, například jeho DIČ, lze pomocí patičky nebo tématu tisknout na jeho fakturách, takže je zadáte jen jednou.

## Číselná pole na řádcích

Číselné vlastní pole umístěné na řádcích má na tištěném dokladu dole pod sloupcem součet. Pokud součet nedává smysl, například u pole „Šířka“, zaškrtněte u pole volbu `Hide total amount`.

## Vlastní pole, projekt, divize, nebo účet?

| Chcete | Použijte |
|---|---|
| Zaznamenat doplňující údaj a případně podle něj filtrovat | Vlastní pole |
| Vidět zisk ze zakázky | [Projekt](/accountants/divisions-and-projects/) |
| Vidět výkaz zisku a ztráty a rozvahu za pobočku | [Divizi](/accountants/divisions-and-projects/) |
| Vidět součet ve finančních výkazech | Účet |

## Starší firmy

Firmy založené před dlouhou dobou mohou mít svá pole v `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nová pole vytvářejte v části `Custom Fields`.
