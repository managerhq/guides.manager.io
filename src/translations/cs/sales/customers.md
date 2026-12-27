---
title: "Zákazníci"
description: "Přidejte osoby a firmy, kterým prodáváte na fakturu, zjistěte, kolik vám kdo dluží, a posílejte výpisy."
sourceHash: "810b109ce1fd"
---
Zákazník je v Manageru někdo, komu posíláte faktury a kdo platí později. Pro toho, kdo platí hned na místě, záznam zákazníka nepotřebujete: zaznamenejte [příjem](/banking/receipts-and-payments/) a jeho jméno napište ručně.

Kartu `Customers` zapněte pomocí volby `Customize`.

## Přidání zákazníka

Otevřete kartu `Customers`, klikněte na `New Customer`, vyplňte formulář a klikněte na `Create`.

| Pole | K čemu slouží |
|---|---|
| `Name` | Jméno zákazníka, které se tiskne na doklady |
| `Code` | Nepovinné. Při výběru zákazníka můžete místo jména napsat kód |
| `Credit limit` | Nejvyšší částka, kterou jste ochotni nechat zákazníka dlužit. Manager ukazuje, kolik z limitu ještě zbývá. Fakturovat nad limit vám nebrání |
| `Currency` | Zobrazí se, pokud používáte cizí měny. Každá nabídka, objednávka, faktura a dobropis pro tohoto zákazníka pak budou v této měně |
| `Billing address` | Vyplňuje se automaticky na nabídkách, objednávkách, fakturách a dobropisech |
| `Delivery address` | Vyplňuje se na dodacích listech. Zobrazí se, pokud používáte kartu `Delivery Notes` |
| `Email` | Použije se, když zákazníkovi posíláte doklad e-mailem |
| `Division` | Zobrazí se, pokud používáte divize |
| `Control account` | Zobrazí se, pokud jste pro zákazníky vytvořili vlastní kontrolní účty |
| `Autofill` → `Sales Invoice` → `Due date` | Vaše platební podmínky pro tohoto zákazníka, například `Net` 30 `Days`. Nové faktury pro zákazníka začínají s těmito podmínkami |
| `Autofill` → `Billable Time` → `Hourly rate` | Zobrazí se, pokud používáte fakturovatelný čas |
| `Inactive` | Skryje zákazníka ze seznamů. Historie zůstane zachována |

::: tip K čemu jsou kódy dobré
Pole `Code` rozliší dva zákazníky se stejným jménem. Díky němu také můžete každé oddělení nebo pobočku jednoho velkého zákazníka založit jako samostatného zákazníka s vlastními fakturami a vlastním zůstatkem.
:::

Pro cokoli dalšího, co si chcete o zákazníkovi vést, například rozvozovou trasu nebo obchodní region, přidejte [vlastní pole](/customize/custom-fields/).

Nový zákazník nic nedluží. Pokud vám zákazník dlužil už ve chvíli, kdy jste začali Manager používat, zadejte jeho neuhrazené faktury: viz [Počáteční zůstatky](/accountants/starting-balances/).

## Odstranění zákazníka

Zákazníka můžete smazat jen do té doby, dokud na něj nic neodkazuje: `Edit` a potom `Delete`. Jakmile má zákazník faktury nebo jiné transakce, Manager smazání odmítne a vypíše, co na zákazníka odkazuje. Zaškrtněte místo toho `Inactive`. Pokud se zákazník vrátí, zaškrtnutí zrušte.

## Jak číst seznam

Sloupce vyberete pomocí `Edit columns`. Nejužitečnější jsou:

| Sloupec | Význam |
|---|---|
| `Accounts receivable` | Kolik vám zákazník právě dluží, v jeho měně. Kliknutím zobrazíte transakce, ze kterých se částka skládá |
| `Status` | `Paid`, když je zůstatek nulový, `Unpaid`, když dluží zákazník vám, `Overpaid`, když dlužíte vy jemu |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Prázdné, pokud limit není nastaven |
| `Uninvoiced` | Fakturovatelný čas a fakturovatelné náklady zákazníka, které jste ještě nevyfakturovali. Kliknutím je vyfakturujete |
| `Qty to deliver` | Zboží, které jste zákazníkovi vyfakturovali, ale ještě nedodali |
| `Qty to invoice` | Zboží, které jste zákazníkovi dodali, ale ještě nevyfakturovali |
| `Withholding tax receivable` | Daň, kterou zákazník srazil z plateb a ke které čekáte na potvrzení |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Kolik dokladů každého druhu zákazník má. Kliknutím na číslo je zobrazíte |

Součet sloupce `Accounts receivable` je řádek `Accounts receivable` ve vaší rozvaze.

## Zákazník s přeplatkem

Stav `Overpaid` a záporná hodnota ve sloupci `Accounts receivable` znamenají, že zákazníkovi dlužíte vy. K tomu dojde, když:

- zaplatil zálohu dříve, než jste fakturovali,
- zaplatil dvakrát nebo zaplatil příliš mnoho, nebo
- jste vystavili dobropis až poté, co zaplatil.

Přeplatek se automaticky spotřebuje na jeho další fakturu. Pokud chcete peníze raději vrátit, viz [Dobropisy a vracení peněz](/sales/credit-notes/).

## Výpisy

Výpis je přehled, který posíláte zákazníkovi, abyste mu připomněli, kolik dluží. Existují dva druhy, oba najdete pod `Reports`:

| Sestava | Co ukazuje | Kdy ji použít |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Každou neuhrazenou fakturu s datem splatnosti a zůstatkem | Při vymáhání plateb |
| `Customer Statements (Transactions)` | Každou fakturu, dobropis a platbu za období, s průběžným zůstatkem | Když si zákazník chce porovnat své záznamy s vašimi |

Klikněte na sestavu, potom na `New Report`, vyberte zákazníka a data a klikněte na `Create`. Výpis pak můžete vytisknout tlačítkem `Print`, uložit jako `PDF` nebo odeslat tlačítkem `Email`.

Výpis nemá na vaše účty žádný vliv. Na výpisu transakcí jsou faktury na straně Má dáti (zákazník dluží více) a platby na straně Dal (zákazník dluží méně).

::: note Prodeje za hotové na výpisech nejsou
Výpis ukazuje to, co prošlo zákazníkovým zůstatkem `Accounts receivable`. Prodej zaznamenaný jen jako příjem na výnosový účet se tohoto zůstatku nikdy nedotkl, takže se na výpisu neobjeví, ani když jste zákazníka vybrali v poli `Paid by`.
:::

## Kdo vám dluží a jak dlouho

`Reports` → `Aged Receivables` vypíše neuhrazené faktury podle toho, jak dlouho jsou po splatnosti. Dívejte se na tuto sestavu každý týden. Viz [Všechny sestavy](/reports/all-reports/).

## Portál pro zákazníky

V serverové a cloudové edici můžete zákazníkovi umožnit, aby si své doklady prohlížel online.

### Založení portálu

Přejděte do `Settings` → `Customer Portals`, klikněte na `New Customer Portal`, vyberte zákazníka a zaškrtněte, co smí vidět: prodejní nabídky, prodejní objednávky, prodejní faktury, dobropisy, dodací listy.

### Zpřístupnění zákazníkovi

Žádné uživatelské jméno ani heslo neexistuje. Portál je webová adresa, která obsahuje dlouhý náhodný identifikátor, a otevře ho každý, kdo adresu má.

1. V `Settings` → `Customer Portals` klikněte u portálu na `View`.
2. V poli `Customer Portal` je odkaz `Go to Customer Portal`. Zkopírujte adresu tohoto odkazu.
3. Adresu pošlete zákazníkovi.

### Co zákazník vidí

- Stránku `Summary` se svým jménem, fakturační adresou, dodací adresou a e-mailem, jak je máte v evidenci.
- Seznam pro každý druh dokladu, který jste zaškrtli. Seznam faktur ukazuje u každé faktury celkovou částku, zůstatek k úhradě a to, zda je zaplacena.
- Každý doklad lze otevřít a vytisknout.

Portál je jen pro čtení. Zákazník nemůže nic měnit a nevidí příjmy, výpisy ani sestavy. Portál čte vaše aktuální data, takže nová nebo upravená faktura se objeví, jakmile se zákazník příště podívá.

### Co je dobré vědět

- Prohlížeč zákazníka se musí dostat k vašemu Manageru. V cloudové edici to platí vždy. V serverové edici musí být váš server dostupný z internetu. V desktopové edici se odkaz otevře jen na vašem vlastním počítači.
- Chcete-li změnit, co zákazník vidí, upravte portál a zaškrtněte druhy dokladů nebo jejich zaškrtnutí zrušte.
- Chcete-li portál zavřít, upravte ho a klikněte na `Delete`. Adresa okamžitě přestane fungovat.

::: warning Zacházejte s odkazem jako s klíčem
Každý, kdo adresu získá, uvidí tytéž doklady i s vašimi cenami. Adresu nelze uhodnout, ale lze ji přeposlat. Zaškrtněte jen ty druhy dokladů, které zákazník potřebuje, a pokud se adresa dostane do nesprávných rukou, portál smažte.
:::

## Dodavatel, který je zároveň zákazníkem

Založte ho jednou na každé kartě. Na obrazovce `View` zákazníka zkopíruje volba `Copy to` → `New Supplier` jeho údaje k dodavateli. Oba zůstatky se vedou odděleně. Jak je vzájemně započíst, viz [Placení dodavatelům](/purchases/paying-suppliers/).
