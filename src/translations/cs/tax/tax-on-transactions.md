---
title: "Daň v transakcích"
description: "Přiřazení daňového kódu řádku, částky včetně daně a bez daně a čím se zaškrtávací políčko na různých dokladech liší."
sourceHash: "faf4d62d41a2"
---
Jakmile máte alespoň jeden [daňový kód](/tax/tax-codes/), objeví se na řádcích vašich transakcí sloupec `Tax Code`. Vyberte na řádku kód a Manager pro tento řádek vypočítá daň.

## Včetně daně, nebo bez daně

Cena může být uvedena **před** zdaněním („100 plus daň“) nebo **včetně** daně („110 včetně daně“). Manageru sdělíte, jaký druh čísla zapisujete.

<div data-widget="tax"></div>

Výpočet pro částku 110 při sazbě 10 %:

| Zapíšete | Význam | Daň | Bez daně | Celkem |
|---|---|--:|--:|--:|
| 110, bez daně | 110 před zdaněním | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, včetně daně | 110 včetně daně | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Daň se počítá a zaokrouhluje na každém řádku.

## Zaškrtávací políčko se na různých dokladech liší

Na tom se lidé často nachytají.

| Doklad | Částky se berou jako | Chcete-li to změnit, zaškrtněte |
|---|---|---|
| Prodejní nabídky, objednávky a faktury; dobropisy | **Bez** daně | `Amounts are tax inclusive` |
| Nákupní nabídky, objednávky a faktury; vrubopisy (Manager je na obrazovce nazývá „Dluhopisy“) | **Bez** daně | `Amounts are tax inclusive` |
| Nároky na výdaje | **Bez** daně | `Amounts are tax inclusive` |
| Příjmy a platby | **Včetně** daně | `Amounts are tax exclusive` |
| Účetní zápisy | **Včetně** daně, vždy | – |

Důvod: faktura se obvykle sestavuje z cen bez daně. Příjem nebo platba vychází z částky, která se skutečně pohnula v bance, a ta daň obsahuje.

Pokud vždy pracujete jedním způsobem, nastavte políčko ve `Form Defaults` pro danou kartu.

::: warning Ceny položek se nepřepočítávají
Prodejní nebo nákupní cena uložená u skladové či neskladové položky se vyplní tak, jak je. Zaškrtnutím ani zrušením zaškrtnutí políčka se nepřepočítá. Rozhodněte se, zda ceny vašich položek obsahují daň, a políčko nastavte podle toho.
:::

## Co se zaúčtuje

Částka bez daně jde na účet uvedený na řádku. Daň jde na účet daňového kódu, obvykle `Tax payable`.

Prodej za 100 plus 10% daň:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky | 110.00 | |
| Prodej | | 100.00 |
| Splatná daň | | 10.00 |

Nákup za 100 plus 10% daň:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Opravy | 100.00 | |
| Splatná daň | 10.00 | |
| Závazky | | 110.00 |

Po obou transakcích je na účtu `Tax payable` nula: vybrali jste 10 a zaplatili 10.

## Řádky, na kterých daňový kód nepoužívejte

- **Úhrada faktury.** Řádek příjmu nebo platby na účet `Accounts receivable` nebo `Accounts payable` nemá daňový kód. Daň byla vyřešena na faktuře.
- **Peníze, které nejsou prodejem ani nákupem:** převody, půjčky, peníze vlastníka, mzdy.
- **Platba správci daně.** To je platba na účet `Tax payable` bez daňového kódu.
- **Nákupy, u nichž daň nemůžete uplatnit.** Zadejte celou částku bez daňového kódu, takže se daň stane součástí nákladu.

## Výdaje zčásti soukromé

Když je část nákupu určena pro soukromou potřebu vlastníka, daň z této části obvykle nelze uplatnit. Rozdělte nákup na dva řádky: firemní podíl s daňovým kódem a soukromý podíl včetně jeho daně bez daňového kódu, zaúčtovaný na vlastníka.

::: example Pohonné hmoty za 110 včetně 10% daně, z poloviny soukromé
Zadáno na platbě, kde částky obsahují daň:

| Řádek | Účet | Částka | Daňový kód |
|---|---|--:|---|
| Firemní podíl | Náklady na motorová vozidla | 55.00 | GST 10% |
| Soukromý podíl | Kapitálový účet vlastníka, jako výběry | 55.00 | Žádný |

| Účet | Má dáti | Dal |
|---|--:|--:|
| Náklady na motorová vozidla | 50.00 | |
| Splatná daň | 5.00 | |
| Kapitálové účty (vlastník) | 55.00 | |
| Hotovost a ekvivalenty hotovosti | | 110.00 |

Z daně 10 se uplatní jen 5 a daňové sestavy ukazují nákup za 50.
:::

Stejné rozdělení funguje i na nákupní faktuře nebo v nároku na výdaje. Zeptejte se svého účetního, jaký podíl je přípustný.

## Daň v účetních zápisech

Pokud se má řádek účetního zápisu objevit v daňových sestavách, přiřaďte mu daňový kód. Částka se bere jako částka včetně daně a Manager z ní daň oddělí. Volbou `For tax purposes, this is` určíte, zda se počítá jako prodej, nebo jako nákup.

## Různé sazby na jednom dokladu

Každý řádek má svůj vlastní daňový kód, takže na jedné faktuře mohou být řádky se základní, sníženou i nulovou sazbou.

## Sloupec daně na tištěných dokladech

Zaškrtnutím `Show tax amount column` na dokladu vytisknete daň u každého řádku. Součty za jednotlivé daňové kódy se tisknou dole.

## Daň na hotovostním základě

Pokud daň vykazujete až ve chvíli, kdy dostanete zaplaceno, a ne při fakturaci, zadáváte vše stále stejně. V daňových sestavách zvolte v poli `Accounting method` možnost `Cash basis`. Viz [Daňové sestavy](/tax/tax-reports/).
