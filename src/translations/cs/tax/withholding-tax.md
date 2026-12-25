---
title: "Srážková daň"
description: "Když zákazníci musí část toho, co vám dluží, zadržet a odvést státu, nebo když totéž musíte dělat vy vůči dodavatelům."
sourceHash: "342a3184fd9f"
---
V některých zemích musí plátce faktury určité procento srazit a odvést je správci daně jménem dodavatele. Dodavatel dostane méně peněz a obdrží potvrzení, na jehož základě si daň započte.

Je to něco jiného než daň z prodeje, DPH nebo GST, které se řeší pomocí [daňových kódů](/tax/tax-codes/). Pokud u vás srážková daň neexistuje, tuto stránku přeskočte.

Je to také něco jiného než daň sražená zaměstnancům ze mzdy, která je srážkou na [výplatní pásce](/payroll/payslips/).

Manager zvládá oba směry.

| Směr | Kdo sráží | Nastavení |
|---|---|---|
| Pohledávka | Vaši zákazníci srážejí z toho, co vám platí | `Withholding tax receivable` |
| Závazek | Vy srážíte z toho, co platíte dodavatelům | `Withholding tax payable` |

## Zapnutí

Přejděte do `Settings` → `Withholding tax` a zaškrtněte jednu nebo obě volby. Každá přidá svůj rozvahový účet a zaškrtávací políčko `Withholding tax` na fakturách.

Srážková daň se zaznamenává jen na fakturách. Příjem ani platba takové políčko nemají, takže prodej se srážkou je nutné zadat jako prodejní fakturu, i když je zaplacen na místě.

## Když zákazníci srážejí vám

### Na faktuře

Na prodejní faktuře zaškrtněte `Withholding tax` a zadejte údaj `Rate` v procentech, nebo údaj `Amount`.

`Rate` se uplatní na celkovou částku faktury včetně případné daně z prodeje, DPH nebo GST. Pokud u vás platí jiné pravidlo, například procento z částky bez daně nebo různé sazby pro různé řádky, vypočítejte částku sami a zadejte ji do pole `Amount`.

Celková částka faktury se nemění. Sražená část se odečte z toho, co vám zákazník dluží, a přesune se na samostatný zůstatek, rovněž vedený po zákaznících: `Withholding tax receivable`.

::: example
Faktura na 1,000. Zákazník musí srazit 10 %.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky (zákazník) | 900.00 | |
| Pohledávka zrážkové daně (zákazník) | 100.00 | |
| Prodej | | 1,000.00 |

Zákazník vám zaplatí 900 a faktura je plně uhrazena.
:::

Karta `Customers` má sloupec `Withholding tax receivable`, který ukazuje, kolik každý zákazník srazil a dosud nedoložil potvrzením.

[Dobropis](/sales/credit-notes/) má stejné zaškrtávací políčko `Withholding tax`. Použijte je, když dobropisujete fakturu, ze které byla sražena daň, aby se snížila i sražená částka.

### Když přijde potvrzení

Zákazník vám předá potvrzení, které dokládá, že částku 100 odvedl správci daně.

Nejrychlejší cesta vede přes kartu `Customers`: klikněte na částku zákazníka ve sloupci `Withholding tax receivable` a potom na `New Receipt`. Zákazník je už vyplněn. Zadejte `Date`, `Amount` a `Description`, například číslo potvrzení.

Nebo zapněte kartu `Withholding Tax Receipts` pomocí `Customize` a klikněte na `New Withholding Tax Receipt`. Karta uvádí všechna potvrzení, která jste zaznamenali.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Srážková daň | 100.00 | |
| Pohledávka zrážkové daně (zákazník) | | 100.00 |

`Withholding tax` je aktivum: daň už zaplacená vaším jménem, kterou můžete započíst proti své vlastní daňové povinnosti. Účet se objeví, jakmile zaznamenáte první doklad o srážkové dani.

### Když zápočet uplatníte v daňovém přiznání

Zápočet se uplatňuje v daňovém přiznání, ne v Manageru. Poté uplatněnou částku vyrovnejte [účetním zápisem](/accountants/journal-entries/), který zaúčtuje `Withholding tax` na stranu Dal. Co zaúčtovat na stranu Má dáti, závisí na tom, čí daň byla uhrazena:

| O jakou daň jde | Má dáti |
|---|---|
| Daň firmy, například daň z příjmů právnických osob | Účet daňového nákladu nebo daňového závazku, který se tím snižuje |
| Osobní daň z příjmů vlastníka, například u podnikající fyzické osoby nebo společnosti osob | Kapitálový účet vlastníka, jako výběry |

| Účet | Má dáti | Dal |
|---|--:|--:|
| Náklad na daň z příjmů | 100.00 | |
| Srážková daň | | 100.00 |

Která možnost platí, vám řekne váš účetní.

## Když srážíte dodavatelům vy

### Na nákupní faktuře

Zadejte nákupní fakturu v plné výši, s obvyklými účty a daňovými kódy. Pak zaškrtněte `Withholding tax` a zadejte sazbu nebo částku. Srážka není vaším nákladem: náklad zůstává v plné výši a sníží se jen to, co dlužíte dodavateli.

::: example
Faktura od dodavatele na 2,000. Musíte srazit 5 %.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Poradenské služby | 2,000.00 | |
| Závazky (dodavatel) | | 1,900.00 |
| Splatná srážková daň (dodavatel) | | 100.00 |

Dodavateli zaplatíte 1,900.
:::

Karta `Suppliers` má sloupec `Withholding tax payable`.

### Odvod správci daně

Na kartě `Suppliers` klikněte na částku dodavatele ve sloupci `Withholding tax payable` a potom na `New Payment`. Platba se otevře s řádkem, na kterém je už vyplněn účet `Withholding tax payable`, dodavatel a dlužná částka. Vyberte bankovní účet a uložte.

Začít můžete i z karty `Payments`: na řádku vyberte účet `Withholding tax payable` a potom dodavatele.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Splatná srážková daň (dodavatel) | 100.00 | |
| Hotovost a ekvivalenty hotovosti | | 100.00 |

Tím se nemění, co dlužíte dodavateli. Zbývajících 1,900 mu zaplaťte jako obvykle.

Pokud musíte dodavatelům vystavit potvrzení nebo je uvádět v přiznání, obrazovka, která se skrývá za každou částkou ve sloupci `Withholding tax payable`, uvádí všechny sražené a odvedené částky pro daného dodavatele.

## Co si ověřit podle místních předpisů

Sazby, okruh plateb, na které se srážka vztahuje, to, zda se procento počítá před daní z prodeje, nebo po ní, i podoba potvrzení závisejí na vaší zemi. Zeptejte se svého účetního nebo správce daně a tam, kde výpočet není prostým procentem z faktury, zadejte místo údaje `Rate` údaj `Amount`.
