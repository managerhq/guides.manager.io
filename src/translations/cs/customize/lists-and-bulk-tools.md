---
title: "Seznamy a hromadné nástroje"
description: "Vyberte si sloupce, nastavte výchozí hodnoty pro nové záznamy, exportujte do tabulky a vytvářejte, měňte nebo mažte mnoho záznamů najednou."
sourceHash: "38eaa623057d"
---
Čtyři malá tlačítka vpravo dole pod každým seznamem zastanou hodně práce: `Edit columns`, `Form Defaults`, `Batch Operations` a `Copy to clipboard`.

## Úprava sloupců

Každý seznam umí zobrazit mnohem více sloupců, než kolik jich ukazuje na začátku.

1. Klikněte na `Edit columns`.
2. Zaškrtněte sloupce, které se mají zobrazit. Přetažením změníte jejich pořadí.
3. Klikněte na `Update`.

Jako sloupce se nabízejí i vlastní pole. Stejně tak sloupec `Timestamp`, který ukazuje, kdy byl každý záznam naposledy změněn.

Výběr se uloží pro danou kartu.

## Hledání

Pole `Search` skryje řádky, které neobsahují to, co napíšete. Hledá v textu všech zobrazených sloupců: v názvech, referencích, popisech i částkách. Řádek pod seznamem vám sdělí, kolik řádků je skryto, a nabídne odkaz, kterým hledání zrušíte.

Jak se hledá shoda:

- Napište několik slov, abyste výsledek zúžili. Řádek musí obsahovat všechna, v libovolném pořadí: „bob ware“ i „ware bob“ najdou „Bob's Hardware“.
- Shodují se i části slov a na velikosti písmen nezáleží.
- Čísla a data se porovnávají jako text. „55“ najde fakturu 55 a také zůstatek 1,550.00.
- Uvozovky nemají žádný zvláštní význam. Vynechte je.
- Prohledává se celý seznam, nejen stránka, na které právě jste.
- Prohledávají se jen zobrazené sloupce. Chcete-li hledat podle něčeho jiného, přidejte nejprve příslušný sloupec pomocí `Edit columns`.
- Součty sloupců dole se změní na součet nalezených řádků.

::: example
Zákazník se ptá na něco, co koupil začátkem roku 2015. Na kartě `Sales Invoices` vyhledejte jeho jméno společně s „2015“ a uvidíte jen tyto faktury.
:::

## Řazení

Kliknutím na záhlaví sloupce seřadíte seznam podle tohoto sloupce. Dalším kliknutím pořadí obrátíte.

Řazení a hledání fungují společně: nejprve seřaďte a pak hledejte, nebo naopak, a obojí zůstane v platnosti. `Copy to clipboard` a dávkové operace pracují se seznamem tak, jak jste jej zúžili.

## Procházení záznamů

Když ze seznamu otevřete záznam tlačítkem `View`, šipky vpravo nahoře na obrazovce zobrazení vás přenesou na první, předchozí, následující a poslední záznam tohoto seznamu, aniž byste se do něj museli vracet. Mezi šipkami vidíte, kde právě jste, například 5 / 51.

Šipky se řídí seznamem v podobě, v jaké jste jej opustili, včetně hledání a řazení. Vyhledejte na kartě `Sales Invoices` zákazníka, otevřete první fakturu a procházejte jen faktury tohoto zákazníka.

Pro přesnější filtry použijte [rozšířený dotaz](/reports/custom-reports/).

## Přednastavení formuláře

`Form Defaults` určuje, s čím začíná nový záznam na dané kartě. Klikněte na ně, vyplňte formulář tak, jak má nový záznam vypadat, a klikněte na `Update`. Tlačítko `Reset` výchozí hodnoty vymaže.

Nejužitečnější výchozí hodnoty:

| Karta | Výchozí hodnota |
|---|---|
| `Sales Invoices` | Zaškrtnutá volba `Automatic reference`; vaše obvyklá splatnost v poli `Due date`; patička s platebními údaji; `Also acts as delivery note`, pokud nepoužíváte dodací listy |
| `Purchase Invoices` | `Also acts as goods receipt`, pokud nepoužíváte příjemky |
| `Sales Quotes` | `Automatic reference`; počet dnů v poli `Valid for` |
| `Receipts`, `Payments` | Váš hlavní bankovní účet |
| Jakýkoli doklad | `Custom theme`; hodnoty vlastních polí |

Výchozí hodnoty ovlivňují jen nové záznamy. Chcete-li změnit ty stávající, použijte `Batch Update`.

Co je dobré vědět:

- `Form Defaults` najdete nejen u dokladů, ale i u seznamů záznamů: `Customers`, `Suppliers`, `Inventory Items` a tak dále.
- Datum výchozí hodnotou být nemůže. Nové záznamy začínají dnešním datem.
- `Clone` a `Copy to` přenášejí obsah původního dokladu, který pak nahradí výchozí hodnoty.

### Referenční čísla

Do pole `Reference` na dokladu lze zapsat libovolný text: vaše vlastní číslo, číslo šeku, číslo faktury dodavatele. Když místo toho zaškrtnete `Automatic reference`, Manager číslo doplní ve chvíli, kdy kliknete na `Create`.

Automatické číslo je o jedna vyšší než nejvyšší číslo, které už bylo na daném druhu dokladu použito. Při hledání nejvyššího čísla si Manager v každé existující referenci všímá jen číslic a písmena a interpunkci ignoruje.

::: warning Předpony a automatická čísla nejdou dohromady
Pokud jste poslední fakturu ručně označili „INV2018-45“, Manager to přečte jako 201845 a další automatické číslo bude 201846. Na každém druhu dokladu, který číslujete automaticky, používejte jen čísla.
:::

Každý druh dokladu má svou vlastní číselnou řadu. Prodejní faktury můžete číslovat automaticky a na nákupní faktury přitom dál zapisovat vlastní čísla dodavatelů.

Chcete-li řadu začít od určitého čísla, zapište toto číslo na první doklad a od druhého dokladu zaškrtávejte `Automatic reference`.

## Kopírování do schránky

`Copy to clipboard` zkopíruje seznam tak, jak je zobrazen, s vašimi sloupci, hledáním a řazením, abyste jej mohli vložit do tabulkového procesoru. Takto se z Manageru exportuje. Funguje to u každého seznamu a každé sestavy.

## Dávkové operace

Rozbalovací nabídka `Batch Operations` obsahuje:

| Operace | Co dělá |
|---|---|
| `Batch Create` | Vytvoří mnoho záznamů z řádků tabulky |
| `Batch Update` | Změní mnoho stávajících záznamů podle řádků tabulky |
| `Batch Recode` | Změní jedno pole na stejnou hodnotu u mnoha záznamů. Přesun řádků příjmů a plateb na jiný účet popisuje `Find & recode` v návodu [Příjmy a platby](/banking/receipts-and-payments/) |
| `Batch Delete` | Smaže záznamy, které zaškrtnete |
| `Batch View` | Zobrazí mnoho dokladů na jedné stránce, pro tisk |

::: warning Nejprve zálohujte
Dávkové operace mění hodně věcí najednou a nelze je vrátit jedním krokem. Před velkou dávkou si vytvořte [zálohu](/admin/backup/).
:::

### Dávkové vytvoření

Použijte je k importu zákazníků, dodavatelů, skladových položek, počátečních faktur nebo čehokoli jiného, co máte v tabulce.

1. Na kartě zvolte `Batch Operations` → `Batch Create`.
2. Klikněte na `Copy to clipboard`. Tím zkopírujete **záhlaví sloupců**, která Manager očekává.
3. Vložte je do tabulkového procesoru. Získáte jedno záhlaví pro každé pole.
4. Pro každý záznam vyplňte jeden řádek. Sloupce, které nepotřebujete, nechte prázdné.
5. Označte záhlaví i své řádky, zkopírujte je a vložte do pole v Manageru.
6. Klikněte na `Next`. Manager ukáže, čemu porozuměl.
7. Zkontrolujte to a pak klikněte na `Batch Create`.

Tipy:

- Tam, kde sloupec odkazuje na jiný záznam, například na zákazníka na faktuře, můžete zapsat **název nebo kód** tohoto záznamu.
- Nejste si jisti, co sloupec očekává? Vytvořte ručně jeden záznam se vším vyplněným, pak otevřete `Batch Update` a zkopírujte jej ven. Tento řádek je váš vzor.
- Řádek se záhlavím ponechte přesně tak, jak vám jej Manager dal.
- Nejprve to zkuste se třemi řádky.
- Data a čísla mají být ve formátu nastaveném v `Settings` → `Date & Number Format`.

### Dávková aktualizace

Stejný postup tam a zpět, jen vycházíte ze stávajících dat.

1. Zvolte `Batch Update`. Pokud chcete jen některé záznamy, zužte nejprve seznam pomocí `Search` nebo rozšířeného dotazu.
2. `Copy to clipboard` zkopíruje záznamy se všemi jejich poli, včetně sloupce s klíčem, který každý záznam identifikuje.
3. Vložte je do tabulkového procesoru a změňte, co potřebujete. **Sloupec s klíčem neměňte ani nemažte** a ponechte i všechny ostatní sloupce, včetně těch, které neměníte. Řádky, které měnit nechcete, smazat můžete.
4. Zkopírujte vše zpět, klikněte na `Next`, zkontrolujte a klikněte na `Batch Update`.

Typická použití: nové prodejní ceny všech položek; kontrolní účet pro mnoho zákazníků; zaškrtnutí volby `Also acts as delivery note` na všech dřívějších fakturách.

`Batch Update` neumí přidávat záznamy, protože nový řádek nemá klíč. K tomu použijte `Batch Create`.

### Dávková změna zaúčtování

Nastaví jedno pole na jednu hodnotu u všech záznamů, které vyberete. Typické použití: přesun transakcí z jednoho účtu na druhý, když dva účty slučujete.

### Dávkové smazání

Zaškrtněte záznamy a potvrďte. Záznamy chráněné [datem uzamčení](/accountants/lock-date/) a záznamy, na kterých závisejí jiné záznamy, smazat nelze.

Typická použití: odstranění bankovního výpisu, který byl importován dvakrát nebo do nesprávného účtu, a vyčištění ukázkových záznamů. Nejprve použijte `Search`, aby v seznamu byly jen řádky, které opravdu chcete smazat.

### Dávkové zobrazení

Zobrazí vybrané doklady jeden za druhým na jediné stránce. Vytištěním stránky je vytisknete všechny: faktury za měsíc, výplatní pásky za výplatní období, dodací listy za den. Chcete-li je mít všechny v jednom PDF, dejte tisk a zvolte tiskárnu „Uložit jako PDF“ svého počítače.

::: example
Zákazník přestal platit. Na kartě `Sales Invoices` vyhledejte jeho jméno, zvolte `Batch View`, zaškrtněte faktury po splatnosti a vytiskněte jednu sadu kopií, kterou pošlete s upomínkou.
:::

## Klonování a kopírování

Na obrazovce zobrazení dokladu:

- `Clone` založí nový doklad stejného druhu se stejným obsahem.
- `Copy to` z něj založí doklad jiného druhu: z nabídky objednávku, z objednávky fakturu, z faktury dobropis, z faktury příjem, z jakéhokoli dokladu opakující se transakci.

Ani jedno nic neuloží, dokud nekliknete na `Create`, takže nový doklad můžete nejprve upravit.

Klon zkopíruje vše kromě reference. Reference je na začátku prázdná, nebo je nastavena volba `Automatic reference`, pokud ji máte v přednastavení formuláře, takže klon nikdy nezopakuje číslo originálu. Před uložením zkontrolujte datum.

`Copy to` nabízí jen ty druhy dokladů, jejichž karta je zapnutá. Když se položky kopírují z prodejního dokladu na nákupní nebo naopak, zkontrolujte na novém dokladu ceny a účty.

`Clone` mají i sestavy. Kopíruje nastavení sestavy, nikoli její čísla: naklonujte sestavu za minulé období a změňte data.

## Výpočty v číselných polích

Číselná pole ve formulářích, například `Qty`, `Unit price` a `Amount`, přijímají místo čísla i výpočet. Napište `3*12.5`, `1200/12` nebo `(40+25)*2` a Manager použije výsledek. Používejte `+`, `-`, `*`, `/` a závorky, bez rovnítka.

Součty ve formuláři se aktualizují během psaní. Pokud výpočet není úplný nebo platný, pole je označeno jako chybné, dokud je neopravíte. Ukládá se jen výsledek: když záznam později upravujete, vidíte číslo, nikoli výpočet.

## Přílohy

Na obrazovce zobrazení dokladu a záznamů, jako jsou zákazníci, dodavatelé a skladové položky, můžete přikládat soubory: naskenovanou fakturu, podepsanou smlouvu, fotografii účtenky.

- Chcete-li přílohu přidat, klikněte dole na obrazovce zobrazení na `New Attachment` a vyberte soubor, nebo soubor do této oblasti přetáhněte.
- Kliknutím na název přílohy ji otevřete. Když ji ze záznamu odeberete, původní soubor ve vašem počítači zůstane nedotčen.
- `Attachments` vpravo nahoře ve firmě uvádí všechny přiložené soubory spolu se záznamem, ke kterému patří. Tlačítkem `Edit` tam můžete přílohu přejmenovat.
- Když doklad [posíláte e-mailem](/customize/email/), můžete s ním poslat i jeho přílohy.

Přiložené soubory se ukládají odděleně od ostatních dat vaší firmy. Při vytváření [zálohy](/admin/backup/) zaškrtněte `Attachments`, jinak v ní budou chybět.

## Složky

Některé soubory nepatří k žádné konkrétní transakci: daňové přiznání za rok, nájemní smlouva, pojistná smlouva. Složka je místo, kam je můžete přiložit.

Zapněte kartu `Folders` pomocí `Customize`, klikněte na `New Folder` a vyplňte `Description`, například „Daňové doklady 2025“. Pak složku otevřete tlačítkem `View` a přikládejte soubory jako u kteréhokoli jiného záznamu.

Složka nemá žádný vliv na vaše účty. Chcete-li ke každé složce zaznamenat více údajů, přidejte [vlastní pole](/customize/custom-fields/) umístěné na složkách a zobrazte je jako sloupec.
