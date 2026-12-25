---
title: "Bankovní pravidla"
description: "Naučte Manager, aby importované bankovní transakce zařazoval za vás podle slov v jejich popisu."
sourceHash: "aab639849be3"
---
Bankovní pravidlo říká: „když importovaná transakce vypadá takto, zařaď ji takto“. Po několika měsících vytváření pravidel se většina každého importu zařadí sama.

Pravidla se používají jen na importované, nezařazené transakce. Nikdy nemění transakce, které jste zadali ručně nebo které jste už zařadili.

## Vytvoření pravidla

Nejsnazší je to ze seznamu nezařazených transakcí: u transakce, které neodpovídá žádné pravidlo, vytvořte pravidlo tlačítkem vedle ní. Manager za vás vyplní popis.

Můžete také přejít do nabídky `Settings` → `Bank Rules`. Jsou tam dva seznamy: `Receipt Rules` pro přijaté peníze a `Payment Rules` pro odeslané peníze. Klikněte na `New Receipt Rule` nebo `New Payment Rule`.

### Podmínky

Aby pravidlo transakci odpovídalo, musí být splněny všechny podmínky.

| Podmínka | Význam |
|---|---|
| `If bank account is:` | Pravidlo platí jen pro tento účet. Má-li platit pro jakýkoli účet, nechte prázdné |
| `... and amount is` | `Any amount`, `Exactly`, `More than` nebo `Less than` určitá částka |
| `... and description contains` | Jedno nebo více slov či slovních spojení. Popis transakce musí obsahovat všechna. Na velkých a malých písmenech nezáleží |

Pravidlo potřebuje aspoň jedno slovo z popisu. Pravidlo bez něj neodpovídá nikdy ničemu.

### Výsledek

| Pole | Význam |
|---|---|
| `Paid by` nebo `Payee` | Zákazník, dodavatel nebo jiné jméno, které se má u transakce uvést |
| Řádky | Jeden nebo více řádků, každý s polem `Account` nebo `Item` a volitelně s poli `Description`, `Tax Code` a `Division` |

Chcete-li transakci rozdělit, přidejte víc než jeden řádek. Každý řádek má buď volbu `Exact amount`, nebo `Percentage`. Procenta se počítají z toho, co zbude po odečtení přesných částek.

## Příklady

**Nájemné pronajímateli**

- Popis obsahuje: `ACME PROPERTY`
- Řádek: účet `Rent`

**Bankovní poplatky, které jsou vždy malé**

- Popis obsahuje: `FEE`
- Částka je: `Less than` 50
- Řádek: účet `Bank charges`

**Účet za telefon, který je z 30 % soukromý**

- Popis obsahuje: `TELCO MOBILE`
- Řádek 1: účet `Telephone`, `Percentage` 70
- Řádek 2: účet `Capital Accounts` → vlastník → výběry, `Percentage` 30

**Stálý zákazník, který platí převodem**

- Popis obsahuje: `BLUE HARBOUR CAFE`
- Zaplaceno od: zákazník Blue Harbour Café
- Řádek: účet `Accounts receivable` → Blue Harbour Café

Manager pak peníze přiřadí k nejstarší neuhrazené faktuře tohoto zákazníka. Viz [Přijímání plateb](/sales/getting-paid/).

## Když odpovídá více pravidel

Manager použije to nejkonkrétnější: pravidlo, jehož slova z popisu jsou dohromady nejdelší. Pravidlo pro `FUEL STATION MAIN ST` tedy vyhraje nad pravidlem pro `FUEL`.

## Použití pravidel

1. Na kartě `Bank and Cash Accounts` klikněte na číslo ve sloupci `Uncategorized Receipts` nebo `Uncategorized Payments`.
2. U řádků, kterým odpovídá nějaké pravidlo, se zobrazí navržený účet.
3. Je-li návrh špatný, protože je špatné pravidlo, klikněte na řádku na `Edit Bank Rule` a pravidlo opravte.
4. Zaškrtněte řádky, se kterými souhlasíte, nebo zaškrtněte všechny.
5. Klikněte na `Batch Update`.

Transakce, které zařadíte ručně tlačítkem `Edit`, ze seznamu hned zmizí, takže zaškrtáváte obvykle jen to, čemu odpovídala pravidla.

## Tipy pro dobrá pravidla

- **Použijte nejkratší text, který je jednoznačný.** Bankovní popisy často obsahují data a referenční čísla, která se mění. Hledejte `NETFLIX`, ne `NETFLIX.COM 0412 REF 88213`.
- **Podmínkou na částku rozlišíte** dvě věci od stejného příjemce, například měsíční a roční předplatné.
- **Uveďte v pravidle jméno.** Importované transakce přicházejí bez zákazníka nebo dodavatele. Pravidlo je nejsnazší způsob, jak vyplnit pole `Paid by` nebo `Payee`.
- **Na jednorázové transakce pravidla nedělejte.** Transakci, která se už nezopakuje, zařadíte rychleji tlačítkem `Edit` než pravidlem, které podruhé nepoužijete.
- **Než návrhy použijete, zkontrolujte je.** Pravidlo, které hledá `SHELL`, bude odpovídat i transakci „SHELLEY CONSULTING“.
- **Ukliďte si.** Pravidla pro dodavatele, které už nevyužíváte, označte jako neaktivní.
