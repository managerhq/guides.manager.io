---
title: "Účetní zápisy"
description: "Kdy použít účetní zápis a kdy ne, jak vyplnit formulář a běžné opravy s řešenými příklady."
sourceHash: "f523927e0799"
---
Účetní zápis je jediné místo v Manageru, kde sami zadáváte částky na stranu Má dáti a na stranu Dal (Manager je na obrazovce označuje „Dluh“ a „Kredit“). Slouží k úpravám, které nepokrývá žádný jiný doklad.

## Kdy ho použít a kdy ne

Kdykoli existuje karta určená přímo pro daný účel, použijte ji. Poskytne vám číslování, stavy, výpisy a sestavy, které účetní zápis nenabízí.

| Účetní zápis nepoužívejte pro | Použijte místo něj |
|---|---|
| Přijaté nebo zaplacené peníze | `Receipts`, `Payments` |
| Přesun peněz mezi vašimi účty | `Inter Account Transfers` |
| Prodeje a nákupy na fakturu | `Sales Invoices`, `Purchase Invoices` |
| Mzdy | `Payslips` |
| Odpisy | `Depreciation Entries` |
| Ztráty zásob | `Inventory Write-offs` |
| Počáteční zůstatky | `Settings` → `Starting Balances` |

Účetní zápis použijte pro:

- Časové rozlišení a dohadné položky na konci období
- Opravu částky, která byla zadána na nesprávný účet, pokud nemůžete upravit původní doklad
- Rozdělení zisku na kapitálové účty společníků
- Schválení dividendy
- Zaúčtování úroku připsaného k úvěru
- Odpis nedobytné pohledávky
- Přeúčtování mezi rozvahovými účty

## Vyplnění formuláře

Otevřete kartu `Journal Entries` a klikněte na `New Journal Entry`.

| Pole | Co zadat |
|---|---|
| `Date` | Datum, ke kterému se úprava vztahuje |
| `Reference` | Číslo. Zaškrtněte `Automatic reference`, aby Manager zápisy čísloval za vás |
| `Narration` | Proč se zápis provádí. Pište to pro člověka, který ho bude číst za dva roky |
| `Currency` | Jen pokud je zápis v cizí měně |

Každý řádek má:

| Sloupec | Co zadat |
|---|---|
| `Account` | Účet. Kontrolní účty se zeptají na zákazníka, dodavatele, zaměstnance, majetek a podobně |
| `Description` | Nepovinné upřesnění k řádku |
| `Debit` nebo `Credit` | Částka, jen na jedné straně |
| `Tax Code` | Jen pokud se má řádek objevit v daňových sestavách. Viz [Řádky s daňovým kódem](#lines-with-a-tax-code) |
| `Project`, `Division` | Pokud je používáte a účet je umožňuje |

Další řádky přidáte kliknutím na `Add line`. Zápis potřebuje alespoň dva.

**Strana Má dáti se musí rovnat straně Dal.** Během práce Manager zobrazuje rozdíl jako `Out of balance`. V seznamu ukazuje sloupec `Status` hodnotu `Balanced` nebo `Unbalanced`. Případný rozdíl v nevyrovnaném zápisu se zaúčtuje na účet `Suspense`, aby účetnictví jako celek zůstalo vyrovnané.

Volby pod řádky:

- `Column` → `Item`, `Description`, `Qty`: další sloupce pro zápisy, které pohybují skladovými položkami, například [zaevidování nalezených zásob](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: zda se řádky s daňovým kódem počítají v daňových sestavách jako prodeje, nebo jako nákupy.
- `Cash transaction for cash flow statement purposes`: zaškrtněte, pokud zápis představuje pohyb peněz.

### Řádky s daňovým kódem

V účetním zápisu je částka s daňovým kódem vždy částka **včetně** daně. Manager ji rozdělí: část bez daně jde na účet uvedený na řádku a daň jde na daňový účet, na stejnou stranu. Řádky bez daňového kódu se účtují v plné výši.

Když má kterýkoli řádek daňový kód, objeví se volba `For tax purposes, this is`. Zvolte `sale or sale adjustment` nebo `purchase or purchase adjustment`, aby se daň dostala na správnou stranu vašich daňových sestav.

::: example Přesun zdaněného nákladu do dlouhodobého majetku
Nosič na nový nákladní vůz stál 100.00 včetně 10% daně a byl zaúčtován jako náklad na motorová vozidla s uplatněním odpočtu daně. Váš účetní rozhodne, že celých 100.00 včetně daně patří do pořizovací ceny vozu a odpočet daně uplatnit nelze.

| Účet | Daňový Kód | Má dáti | Dal |
|---|---|--:|--:|
| Dlouhodobý majetek, pořizovací cena → nákladní vůz | | 100.00 | |
| Náklady na motorová vozidla | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Pořizovací cena vozu vzroste o 100.00. Náklad klesne o 90.91, což je částka, která na něj byla původně zaúčtována, a uplatněný odpočet daně 9.09 se stornuje.
:::

## Řešené příklady

Částky jsou jen příklady. Účty s jinými názvy než vestavěné účty Manageru jsou účty, které byste si vytvořili sami.

### Dohadná položka na náklad

Elektřina spotřebovaná v prosinci, 400, bude vyfakturována v lednu.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Elektřina | 400.00 | |
| Dohadné položky pasivní | | 400.00 |

S datem 31. prosince. Až faktura v lednu dorazí, zadejte nákupní fakturu na účet „Dohadné položky pasivní“ místo na účet `Electricity`.

### Náklady příštích období

Dne 1. října jste zaplatili 1,200 za roční pojištění a platbu jste zaúčtovali na účet „Náklady příštích období“. K 31. prosinci jsou vyčerpány tři měsíce.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pojištění | 300.00 | |
| Náklady příštích období | | 300.00 |

### Odpis nedobytné pohledávky

Zákazník nikdy nezaplatí fakturu 1042 na 950.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Nedobytné pohledávky | 950.00 | |
| Pohledávky → zákazník → faktura 1042 | | 950.00 |

Faktura se pak zobrazuje jako uhrazená. Výnos zůstává tam, kde byl původně zaúčtován, takže vaše údaje o tržbách prodej stále ukazují a náklad na účtu „Nedobytné pohledávky“ ho vyrovná.

Odpis je určen pro peníze, které nemůžete vymoci. Vrácené zboží, slevy z ceny a vrácení peněz v rámci záruky jsou [dobropisy](/sales/credit-notes/), ne nedobytné pohledávky.

**Pokud faktura obsahovala daň**, závisí zápis na vašich daňových předpisech. Zeptejte se svého účetního, co platí pro vás. Vezměme fakturu na 350.00 plus 10% daň, celkem 385.00.

*Daň je třeba odvést, přestože jste nikdy nedostali zaplaceno.* Odepište celých 385.00 bez daňového kódu. Daň 35.00 se stane součástí vaší ztráty.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Nedobytné pohledávky | 385.00 | |
| Pohledávky → zákazník → faktura | | 385.00 |

*Daň lze nárokovat zpět.* Zadejte stejné částky, na řádek „Nedobytné pohledávky“ dejte daňový kód faktury a volbu `For tax purposes, this is` nastavte na `sale or sale adjustment`. Manager zaúčtuje 350.00 na účet „Nedobytné pohledávky“ a sníží `Tax payable` o 35.00.

| Účet | Daňový Kód | Má dáti | Dal |
|---|---|--:|--:|
| Nedobytné pohledávky | 10% | 385.00 | |
| Pohledávky → zákazník → faktura | | | 385.00 |

**Pokud zákazník nakonec přece jen zaplatí**, odpis nemažte. V den, kdy se to dozvíte, proveďte opačný zápis: Má dáti `Accounts receivable` u daného zákazníka a faktury, Dal „Nedobytné pohledávky“, se stejným daňovým kódem, pokud jste ho použili. Faktura je opět neuhrazená a příjem k ní zaznamenáte obvyklým způsobem.

### Zápočet toho, co vám zákazník dluží, proti tomu, co dlužíte vy jemu

Jedna firma je zároveň vaším zákazníkem i dodavatelem. Dluží vám 1,000 z prodejní faktury a vy jí dlužíte 200 z nákupní faktury. Dohodnete se, že jedno započtete proti druhému.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Závazky → dodavatel → nákupní faktura | 200.00 | |
| Pohledávky → zákazník → prodejní faktura | | 200.00 |

Částka je menší z obou zůstatků. Nákupní faktura se zobrazuje jako uhrazená a u prodejní faktury zbývá vybrat 800.

Pokud jde o několik faktur, nechte na obou řádcích v poli `Invoice` hodnotu `Automatic`. Manager částku započte nejprve na faktury s nejstarším datem splatnosti.

Účetní zápis je interní záznam, ze kterého není co poslat druhé straně, proto si s ní zápočet dohodněte písemně. Pokud si raději vyměníte doklady, vystavte jí jako zákazníkovi [dobropis](/sales/credit-notes/) a zadejte od ní jako od dodavatele [vrubopis](/purchases/debit-notes/), každý na započítávanou částku.

### Připsání úroku k úvěru

Banka připsala k zůstatku vašeho úvěru úrok 85.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Nákladové úroky | 85.00 | |
| Bankovní úvěr | | 85.00 |

### Rozdělení zisku mezi společníky

Zisk 60,000 za rok se dělí rovným dílem mezi dva společníky.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Zadržený zisk | 60,000.00 | |
| Kapitálové účty → Společník A → Podíl zisku | | 30,000.00 |
| Kapitálové účty → Společník B → Podíl zisku | | 30,000.00 |

Viz [Kapitálové účty](/assets/capital-accounts/).

### Schválení dividendy

| Účet | Má dáti | Dal |
|---|--:|--:|
| Zadržený zisk | 10,000.00 | |
| Závazky z dividend | | 10,000.00 |

Její pozdější výplata je platba na účet „Závazky z dividend“.

## Opakující se účetní zápisy

Pro zápis, který provádíte každý měsíc, například rozpouštění nákladů příštích období, nastavte opakující se účetní zápis v nabídce `Settings` → `Recurring Transactions`. Viz [Opakující se transakce](/customize/recurring-transactions/).

## Stornování zápisu

Manager nemá žádné tlačítko „stornovat“. Chcete-li v příštím období stornovat dohadnou položku, otevřete zápis tlačítkem `View`, klikněte na `Clone`, změňte datum a prohoďte částky na stranách Má dáti a Dal.
