---
title: "Zisk nejsou peníze"
description: "Proč zisková firma může zůstat bez peněz, co znamená akruální a hotovostní metoda a jak vám Manager umožňuje vidět obojí."
sourceHash: "eaab2c916b02"
---
Začínající podnikatelé často posuzují, jak se firmě daří, podle zůstatku v bance. K tomu je to špatné číslo. Firma může být zisková a mít nedostatek peněz, nebo prodělávat a mít v bance pěkný zůstatek.

## Proč se obojí liší

Čtyři věci hýbou penězi, aniž se dotknou zisku, nebo ziskem, aniž se dotknou peněz:

| Událost | Peníze | Zisk |
|---|---|---|
| Vystavíte fakturu zákazníkovi, který zaplatí příští měsíc | Zatím beze změny | Roste hned |
| Dodavatel vám vystaví fakturu a vy zaplatíte příští měsíc | Zatím beze změny | Klesá hned |
| Koupíte vybavení nebo zásoby | Klesají hned | Zatím beze změny (nákladem se stanou později, jako odpisy nebo až se zásoby prodají) |
| Vezmete si úvěr, splatíte úvěr nebo vlastník peníze vloží či vybere | Mění se | Nikdy se nemění |

## Dva způsoby počítání

**Akruální metoda** počítá výnosy, když je vyděláte (datum faktury), a náklady, když vám vzniknou (datum přijaté faktury). Takto účetní měří výkonnost a takto Manager vede vaše účetnictví.

**Hotovostní metoda** počítá výnosy, když peníze přijdou, a náklady, když peníze odejdou. Některé finanční úřady dovolují malým firmám vykazovat tímto způsobem.

Příklad níže ukazuje tutéž firmu počítanou oběma způsoby. Začíná jednou fakturou: změňte měsíc, kdy je vystavena, a měsíc, kdy je uhrazena. Potom tlačítkem „+ Přidat“ nahoře přidejte částečné úhrady a poté fakturu od dodavatele a nájem.

<div data-widget="cash-accrual"></div>

## Stejný příklad v tabulce

Zákazníkovi je v lednu vyfakturováno 4,000, polovinu zaplatí v únoru a zbytek v březnu. Faktura od dodavatele na 1,500 má lednové datum a je uhrazena v únoru. Nájem činí 500 měsíčně.

| Měsíc | Akruální: výnosy | Akruální: náklady | Akruální: zisk | Hotovostní: výnosy | Hotovostní: náklady | Hotovostní: zisk |
|---|--:|--:|--:|--:|--:|--:|
| Leden | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Únor | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Březen | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Duben | 0 | 500 | (500) | 0 | 500 | (500) |
| **Celkem** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Součty se shodují. Liší se jen načasování.

## V Manageru volíte u každé sestavy zvlášť

Manageru nikdy neříkáte „tato firma používá hotovostní metodu“. Faktury vždy zadáváte k datu, kdy byly vystaveny, a příjmy k datu, kdy peníze přišly. Potom u každé sestavy zvolíte v poli `Accounting method` možnost `Accrual basis`, nebo `Cash basis`.

- Tuto možnost mají sestavy `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` a všechny daňové sestavy.
- Karta `Summary` má ve formuláři `Edit` zaškrtávací políčko `Show balances on cash basis`.

Při hotovostní metodě počítá Manager každou fakturu v poměru k tomu, jaká její část byla uhrazena. Faktura uhrazená z poloviny ukáže polovinu svého výnosu a polovinu své daně. Neuhrazené faktury z účtů `Accounts receivable` a `Accounts payable` vypadnou.

::: tip Kterou mám používat?
K řízení firmy používejte akruální metodu: řekne vám, zda skutečně vyděláváte. Hotovostní metodu používejte jen tam, kde to vyžadují vaše daňové předpisy. Pokud si nejste jisti, co pro vás platí, zeptejte se svého účetního nebo finančního úřadu.
:::

## Sledování peněz

Chcete-li vidět, kam peníze odešly, použijte toto:

- Karta `Bank and Cash Accounts` ukazuje zůstatek každého účtu.
- Sestava `Cash Flow Statement` vysvětluje změnu stavu peněz za období, rozdělenou na provozní, investiční a finanční činnost.
- Sestava `Aged Receivables` ukazuje, kdo vám dluží peníze a jak dlouho. Neuhrazené faktury jsou zisk, který zatím nemůžete utratit.

Více v návodu [Finanční výkazy](/reports/financial-statements/).
