---
title: "Přijímání plateb"
description: "Zaznamenejte platbu zákazníka k faktuře. Částečné platby, jedna platba na několik faktur, zálohy a jak Manager přiřazuje platby sám."
sourceHash: "1d26f8855b38"
---
Když zákazník zaplatí fakturu, zaznamenáte příjem. Příjem jde na účet `Accounts receivable`, ne na účet prodeje: prodej byl započítán už při vystavení faktury. Kdybyste ho zaznamenali jako prodej znovu, započítal by se dvakrát.

## Rychlý způsob

1. Otevřete fakturu pomocí `View`.
2. Klikněte na `Copy to` → `New Receipt`.
3. Manager vyplní zákazníka, účet, fakturu a zůstatek k úhradě. Nastavte `Date`, vyberte účet v poli `Received in` a změňte částku, pokud jde o částečnou platbu.
4. Klikněte na `Create`.

## Delší způsob

Na novém příjmu:

1. `Paid by`: `Customer` a vyberte zákazníka.
2. Na řádku `Account`: `Accounts receivable`.
3. Objeví se dvě další pole. `Customer`: vyberte zákazníka. `Invoice`: vyberte fakturu, nebo v poli nechte `Automatic`.
4. Zadejte částku.

## Co to udělá s vašimi účty

| Účet | Má dáti | Dal |
|---|--:|--:|
| Hotovost a ekvivalenty hotovosti (bankovní účet) | 1,100.00 | |
| Pohledávky (zákazník) | | 1,100.00 |

Zisk se nemění.

## Částečné platby

Zadejte skutečně přijatou částku. Faktura zůstane ve stavu `Coming due` nebo `Overdue` s nižší hodnotou `Balance due`. Další platbu zaznamenejte stejně.

## Jedna platba na několik faktur

Buď:

- přidejte řádek pro každou fakturu, vždy s účtem `Accounts receivable`, zákazníkem, fakturou a částkou pro tuto fakturu; nebo
- použijte jeden řádek, v poli `Invoice` nechte `Automatic` a nechte Manager, aby peníze rozdělil.

Ze sestavy `Customer Statements (Unpaid Invoices)` vytvoří volba `Copy to` → `New Receipt` příjem s jedním řádkem pro každou neuhrazenou fakturu.

## Automatické přiřazování

Když jsou peníze připsány zákazníkovi bez uvedení faktury, Manager je přiřadí za vás:

1. Bere neuhrazené faktury zákazníka v pořadí podle **data splatnosti**, od nejstaršího. Faktury splatné ve stejný den jdou v pořadí podle čísla.
2. Uhradí první fakturu a zbytek přenese na další.
3. Vše, co zbude po uhrazení všech faktur, zůstane na účtu zákazníka jako přeplatek a použije se na jeho další fakturu.

Uvedení faktury na řádku toto pravidlo pro danou částku přebije.

Vyzkoušejte si to. Zákazník níže má tři neuhrazené faktury. Zadejte přijatou částku a podívejte se, kam půjde. Potom použijte tlačítko „+ Přidat“ nahoře a uveďte fakturu na řádku příjmu.

<div data-widget="allocation"></div>

Stejné přiřazování platí pro dobropisy bez vybrané faktury a na straně nákupů pro platby, které posíláte dodavatelům.

::: tip Kdy fakturu uvést
Nechte přiřazení automatické, když zákazník prostě platí, co dluží, od nejstaršího. Fakturu uveďte, když vám zákazník řekne, kterou platí, zvlášť pokud některou starší rozporuje.
:::

## Zálohy a platby předem

Zákazník zaplatí dříve, než jste fakturovali.

1. Zaznamenejte příjem na `Accounts receivable` → zákazník. Žádnou fakturu vybrat nelze.
2. Údaj `Status` zákazníka se změní na `Overpaid` a jeho zůstatek je záporný: dlužíte mu zboží, nebo vrácení peněz.
3. Když vystavíte fakturu, záloha se na ni automaticky započte.

Do té doby peníze nejsou výnosem. Máte je na bankovním účtu, ale zákazníkovi je dlužíte.

Na co si dát pozor:

- **Na řádku zálohy nevybírejte `Item`**, ani když je záloha na zboží. Položka by zaznamenala prodej. Prodej zaznamená až později faktura.
- **Daň.** Záloha obvykle nemá žádný `Tax Code`, protože zatím nebylo nic dodáno. Některé finanční úřady ale zálohy zdaňují už při přijetí. Ověřte si pravidlo, které platí u vás.
- **Zálohu platí někdo jiný.** Nastavte `Paid by` na `Other` a napište jméno plátce. Na řádku s účtem `Accounts receivable` pak můžete vybrat kteréhokoli zákazníka.
- **Zálohu spotřebuje jen faktura.** Pokud prodej později zaznamenáte jako prostý příjem na výnosový účet, zůstane záloha na účtu zákazníka nedotčená. Vystavte na prodej fakturu a k ní zaznamenejte příjem na tu část, kterou záloha nepokryla.
- **Zákazník má starší neuhrazené faktury.** Takto zaznamenaná záloha se nejprve započte na ně, od nejstaršího data splatnosti, což nemusí odpovídat tomu, na čem jste se dohodli. Abyste tomu předešli, veďte zálohu mimo účet `Accounts receivable`, jak je popsáno dále.

### Vedení zálohy odděleně

Pokud zálohu nesmějí pohltit jiné faktury nebo pokud chcete, aby se zálohy v rozvaze ukazovaly jako samostatné číslo, veďte ji na [speciálním účtu](/assets/special-accounts/).

1. Vytvořte speciální účet pro zálohu zákazníka v kontrolním účtu mezi závazky, například „Přijaté zálohy od zákazníků“.
2. Příjem zaznamenejte na tento speciální účet místo na `Accounts receivable`. Faktury zákazníka zůstanou neuhrazené a speciální účet ukazuje, kolik držíte.
3. Až budete zakázku fakturovat, přidejte na fakturu řádek se stejným speciálním účtem a se zálohou jako zápornou částkou. Celková částka faktury je to, co zákazník ještě musí zaplatit, a speciální účet se vrátí na nulu.

::: example
Zákazník se dvěma neuhrazenými fakturami zaplatí 5,000 jako zálohu na novou objednávku. Kdyby se záloha zaznamenala na `Accounts receivable`, těch 5,000 by uhradilo obě staré faktury. Při záznamu na speciální účet zůstanou staré faktury splatné. Objednávka se později vyfakturuje na 12,000 s druhým řádkem −5,000 na speciální účet, takže faktura požaduje 7,000.
:::

Tento postup je nepovinný. Většině firem stačí jednoduchý způsob popsaný výše.

## Přeplatky

Pokud zákazník zaplatí více, než dluží, zaznamenejte, co jste dostali. Částka navíc zůstane na jeho účtu jako přeplatek. Buď ji nechte na další fakturu, nebo [ji vraťte](/sales/credit-notes/).

## Když vás přiřazení překvapí

### Nová faktura je už částečně uhrazená

Vytvoříte fakturu a její `Balance due` je hned nižší než její celková částka. Zákazník měl na účtu přeplatek a Manager ho použil. Obvykle je to správně: neměli byste po zákazníkovi chtít peníze, které už máte.

Pokud jste přeplatek nečekali, zjistěte, odkud se vzal:

1. Klikněte na `Balance due` faktury. Seznam ukáže, který příjem nebo dobropis byl započten.
2. Pro celkový obraz klikněte na kartě `Customers` na číslo ve sloupci `Accounts receivable` u zákazníka, nebo pro něj vytvořte sestavu `Customer Statements (Transactions)`.

Obvyklé příčiny:

| Příčina | Náprava |
|---|---|
| Zákazník opravdu přeplatil nebo zaplatil předem | Nic. Je to správně |
| Příjem byl zaznamenán k nesprávnému zákazníkovi | Upravte příjem a vyberte správného zákazníka |
| Příjem nebo dobropis určený pro jednu fakturu zůstal na `Automatic` a tato faktura nebyla nejstarší | Upravte ho a vyberte fakturu |

### Faktura ukazuje `Overpaid`

Na fakturu bylo započteno více, než činí její celková částka, takže její `Balance due` je záporný. Klikněte na `Balance due`, abyste viděli vše, co na ni bylo započteno, a potom upravte transakci, která je špatně.

| Příčina | Náprava |
|---|---|
| Zákazník zaplatil více, než činí faktura | Upravte příjem a rozdělte ho na dva řádky: částku faktury s vybranou fakturou a zbytek s polem `Invoice` ponechaným na `Automatic`. Zbytek půjde na jeho další neuhrazené faktury, nebo zůstane jako přeplatek |
| Příjem uvádí nesprávnou fakturu | Upravte příjem a vyberte správnou |
| Dobropis uvádí fakturu, která už byla uhrazena | Se zůstatkem zákazníka není nic špatně. Aby se dobropis mohl přesunout na jiné faktury, upravte ho a vymažte pole `Sales Invoice` |
| Na jednom příjmu jste uvedli jednu fakturu a zákazník myslel jinou | Viz příklad |

::: example Uvedení nesprávné faktury
Zákazník má dvě neuhrazené faktury: starší na 5,000 a novější na 150.

1. Zaplatí 150 a neřekne, za co. Zaznamenáte platbu ke starší faktuře, na které teď zbývá uhradit 4,850.
2. Zaplatí 5,000 a řekne, že je to za starší fakturu. Zaznamenáte to tak.

Starší faktura má teď stav `Overpaid` o 150 a na novější stále zbývá uhradit 150, přestože zákazník nic nedluží. Chybou byl první příjem. Upravte ho a vymažte pole `Invoice`. Manager přesune těch 150 na fakturu, která je ještě potřebuje, a obě ukážou `Paid in full`.
:::

Faktura ve stavu `Overpaid` neznamená, že je celkový zůstatek zákazníka špatně. Hodnota `Accounts receivable` zákazníka je v obou případech stejná. Znamená to, že peníze jsou přiřazeny k nesprávnému dokladu. Dejte to do pořádku, než budete posílat výpisy.

## Úhrada něčím jiným než penězi

| Situace | Jak ji zaznamenat |
|---|---|
| Zákazník vrátil zboží nebo jste se dohodli na slevě | [Dobropis](/sales/credit-notes/) |
| Zákazník z platby srazil daň | [Srážková daň](/tax/withholding-tax/) |
| Téže straně dlužíte peníze jako dodavateli a dohodnete se na zápočtu | Účetní zápis: Má dáti `Accounts payable` → dodavatel, Dal `Accounts receivable` → zákazník |
| Dluh nebude nikdy zaplacen | Odepište ho: viz [Účetní zápisy](/accountants/journal-entries/) |
| Banka si z platby strhla poplatek | Dva řádky na příjmu: `Accounts receivable` na plnou částku faktury a záporný řádek na nákladový účet bankovních poplatků ve výši poplatku |

## Platby, které přijdou v bankovním importu

Když importujete bankovní výpis, přijde platba zákazníka jako nezařazený příjem. Zařaďte ho na `Accounts receivable` → zákazník. U zákazníků, kteří platí pravidelně, to může dělat [bankovní pravidlo](/banking/bank-rules/).

## Kontrola, kdo zaplatil

- Karta `Sales Invoices`: seřaďte podle sloupce `Status` nebo `Days overdue`.
- Karta `Customers`: sloupec `Accounts receivable`.
- `Reports` → `Aged Receivables`.
