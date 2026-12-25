---
title: "Časté otázky a potíže"
navTitle: "Časté otázky"
description: "Stručné odpovědi na otázky, které lidé kladou nejčastěji, každá s odkazem na podrobný návod."
sourceHash: "2faf14128f93"
---
## Začínáme

**Je desktopová edice opravdu zdarma?** Ano. Má všechny funkce, bez časového omezení a bez registrace. Viz [Co je Manager?](/start/what-is-manager/).

**Kde jsou moje data?** V jednom souboru pro každou firmu, ve složce `Manager.io` uvnitř vaší složky Dokumenty. Viz [Přesun firmy](/admin/moving-data/).

**Kde je tlačítko Uložit?** Pro firmu žádné není. Každý formulář se uloží, když kliknete na `Create` nebo `Update`.

**Vidím jen čtyři karty.** Klikněte pod kartami na `Customize` a zaškrtněte ty, které potřebujete. Viz [Vyberte si karty](/start/tabs/).

**Nemohu najít pole, o kterém se píše v návodu.** Pole se objeví, až když je lze použít. Pole `Tax Code` vyžaduje, aby existoval daňový kód; `Currency` vyžaduje cizí měnu; `Division` vyžaduje divizi; `Control account` vyžaduje vlastní kontrolní účet. Jiná se skrývají za zaškrtávacím políčkem ve formuláři.

**Mohou desktopovou edici používat dva lidé současně?** Ne. Použijte serverovou nebo cloudovou edici. Viz [Uživatelé a oprávnění](/admin/users-and-permissions/).

## Karta Souhrn

**Je tam účet s názvem Dočasný účet.** Něco není dokončeno. Klikněte na zůstatek a opravte každou transakci. Viz [Dočasný účet](/accountants/suspense/).

**Zisk vypadá příliš vysoký.** Zkontrolujte postupně: období Souhrnu pokrývá více než jeden rok ([Karta Souhrn](/reports/summary/)); úvěry nebo peníze vlastníka jsou zaúčtovány jako výnos ([Ani výnos, ani náklad](/concepts/not-income-not-expense/)); platby od zákazníků jsou zaúčtovány jako tržby navíc k faktuře ([Přijímání plateb](/sales/getting-paid/)); skladové položky nemají jednotkové náklady ([Oceňování zásob](/inventory/costing/)).

**Zisk vypadá příliš nízký.** Vybavení nebo zásoby jsou zaúčtovány jako náklad; platby dodavatelům jsou zaúčtovány jako náklad navíc k nákupní faktuře; výplaty mezd jsou zaúčtovány jako náklad navíc k výplatní pásce.

**Zůstatek v bance sedí, ale zisk neodpovídá tomu, co mám na účtu.** Jsou to dvě různé věci. Viz [Zisk nejsou peníze](/concepts/profit-vs-cash/).

**Jak začnu nový účetní rok?** Změňte datum `From` na kartě `Summary`. Nic dalšího není potřeba. Viz [Konec roku](/accountants/year-end/).

**Zadržený zisk se každý den mění.** Zahrnuje i dosavadní zisk běžného období. Tak Manager funguje. Viz [Konec roku](/accountants/year-end/).

**Na účtu Převody mezi účty je zůstatek.** Chybí jedna strana převodu. Viz [Převody mezi účty](/banking/transfers/).

## Banka

**Zůstatek v Manageru nesouhlasí s bankou.** S výpisem porovnávejte `Cleared balance`, nikoli `Actual balance`, a potom účet odsouhlaste. Viz [Odsouhlasení bankovního účtu](/banking/reconciliation/).

**Výpis se mi naimportoval dvakrát.** Řádky se stejným datem a částkou jako už existující vyřízené transakce se přeskočí, takže se obvykle nic nezdvojí. Viz [Import bankovních výpisů](/banking/import-bank-statements/).

**Jak zaznamenám kreditní kartu?** Jako bankovní účet na kontrolním účtu závazků. Viz [Bankovní a hotovostní účty](/banking/bank-accounts/).

**Jak zaznamenám úvěr?** Přijaté peníze patří na účet závazků, ne do výnosů. Viz [Speciální účty](/assets/special-accounts/).

## Prodej a nákup

**Faktura se stále zobrazuje jako neuhrazená, i po zaznamenání platby.** Příjem byl nejspíš zaúčtován na výnosový účet. Má jít na `Accounts receivable` → zákazník. Viz [Přijímání plateb](/sales/getting-paid/).

**Zákazník zaplatil předem.** Zaznamenejte příjem na `Accounts receivable` → zákazník. Započte se na jeho příští fakturu. Viz [Přijímání plateb](/sales/getting-paid/).

**Jak vrátím zákazníkovi peníze?** U fakturovaného prodeje: dobropis a potom platba na `Accounts receivable`. U prodeje za hotové zaznamenaného jako příjem: záporný příjem. Viz [Dobropisy a vracení peněz](/sales/credit-notes/).

**Jak získám automatická čísla faktur?** Zaškrtněte `Automatic reference` a nastavte tuto volbu ve `Form Defaults`, aby byla zapnutá vždy. Viz [Prodejní faktury](/sales/sales-invoices/).

**Automatické číslo faktury přeskočilo na obrovské číslo.** Některá dřívější faktura má v označení písmena nebo interpunkci, například „INV2018-45“. Manager čte jen číslice, takže ji počítá jako 201845. Změňte toto označení na obyčejné číslo. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

**Jak dostanu na faktury své bankovní spojení?** Pomocí patičky. Viz [Témata a patičky](/customize/themes-and-footers/).

**Mohu s fakturou posílanou e-mailem poslat i další soubory?** Ano. Nejprve je k faktuře přiložte a potom je zaškrtněte na obrazovce e-mailu. Viz [E-mail](/customize/email/).

**Mohu zjistit, zda zákazník můj e-mail otevřel?** Ne. `Emails` ukazuje, co bylo odesláno, komu a kdy.

**Mohu do šablony e-mailu vložit jméno zákazníka?** Ne. Jediný zástupný symbol je `{{reference}}`, číslo dokladu. Viz [E-mail](/customize/email/).

**Jak odepíšu nedobytnou pohledávku?** Viz [Účetní zápisy](/accountants/journal-entries/).

**Jak zaznamenám slevu?** Na faktuře zapněte sloupec slevy. Po vyfakturování vystavte dobropis.

## Zásoby

**Množství na skladě se nikdy nemění.** Zaškrtněte `Also acts as delivery note` na prodejních fakturách a `Also acts as goods receipt` na nákupních fakturách, nebo používejte dodací listy a příjemky. Viz [Množství, která Manager sleduje](/inventory/quantities/).

**Náklady na prodané zboží jsou nulové.** Spusťte `Inventory Cost Correction`. Viz [Oceňování zásob](/inventory/costing/).

**Na účtu Vyrovnání záporných zásob je zůstatek.** Viz [Problémy se zásobami](/inventory/troubleshooting/).

**Jaký je rozdíl mezi Množstvím na skladě a Množstvím vlastněným?** Na skladě je to, co máte fyzicky u sebe. Vlastněné je to, co vám patří. Viz [Množství, která Manager sleduje](/inventory/quantities/).

## Daně

**Daň se přičítá, i když ji moje ceny už obsahují.** Zaškrtněte na faktuře `Amounts are tax inclusive`. Viz [Daň v transakcích](/tax/tax-on-transactions/).

**Jak zaznamenám úhradu daně finančnímu úřadu?** Platbou na účet `Tax payable`, bez daňového kódu. Viz [Daňové sestavy](/tax/tax-reports/).

**Změnila se sazba daně.** Vytvořte nový daňový kód. Ten starý neupravujte. Viz [Daňové kódy](/tax/tax-codes/).

**Část výdaje je soukromá.** Rozdělte ho na dva řádky: firemní část s daňovým kódem, soukromou část bez něj, zaúčtovanou na vlastníka. Viz [Daň v transakcích](/tax/tax-on-transactions/).

**Nakupuji ze zahraničí a daň musím přiznat já.** Použijte daňový kód se zaškrtnutou volbou `Reverse charged`. Viz [Daňové kódy](/tax/tax-codes/).

**Zákazník zaplatil méně, protože srazil daň.** Srážku zaznamenejte na prodejní faktuře, ne na příjmu. Viz [Srážková daň](/tax/withholding-tax/).

## Mzdy

**Účet pro vyrovnání zaměstnanců stále roste.** Výplaty mezd nejspíš jdou na nákladový účet. Mají jít na `Employee clearing account` → zaměstnanec. Viz [Výplatní pásky](/payroll/payslips/).

**Počítá Manager daň ze mzdy?** Ne. Částky zadáváte sami. Viz [Výplatní pásky](/payroll/payslips/).

## Měny

**Zůstatek v cizí měně ukazuje obrovský zisk nebo ztrátu.** Chybí měnový kurz nebo je zadán obráceně. Viz [Kurzové zisky a ztráty](/currencies/gains-and-losses/).

**Jak vystavím fakturu v jiné měně?** Nastavte u zákazníka pole `Currency`. Viz [Nastavení měn](/currencies/setup/).

## Data

**Jak udělám zálohu?** Tlačítkem `Backup` vpravo nahoře ve firmě. Viz [Zálohování a obnova](/admin/backup/).

**Něco se omylem smazalo.** Podívejte se do `History`. Viz [Historie a aktualizace](/admin/history-and-updates/).

**Jak pošlu účetnictví svému účetnímu?** Jako soubor zálohy, nebo ho přidejte jako uživatele. Viz [Přesun firmy](/admin/moving-data/).

**Mohu importovat data z tabulky?** Ano, pomocí `Batch Create`. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

**Mohu exportovat do tabulky?** Ano: `Copy to clipboard` v každém seznamu a v každé sestavě.

**Mohu do pole pro částku napsat výpočet?** Ano. Napište `1200/12` nebo `(40+25)*2` a Manager použije výsledek. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

**Hledání nic nenajde, ale vím, že tam záznam je.** Hledá se jen ve zobrazených sloupcích. Přidejte sloupec pomocí `Edit columns`. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).


**Manager hlásí, že je potřeba novější verze.** Soubor byl uložen novější verzí. Aktualizujte program. Viz [Historie a aktualizace](/admin/history-and-updates/).

## Stále si nevíte rady?

Prohledejte tyto návody pomocí pole v horní části stránky nebo se zeptejte na [fóru](https://forum.manager.io).
