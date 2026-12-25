---
title: "Účetnictví za deset minut"
navTitle: "Účetnictví za deset minut"
description: "Celá myšlenka účetnictví na jedné stránce pro lidi, kteří ho nikdy nestudovali. S malou pekárnou, kterou si můžete sami vést."
sourceHash: "d15c51860822"
---
K používání Manageru nemusíte být účetní. Potřebujete ale mít hrubou představu o tom, co čísla na obrazovce znamenají, protože Manager vám je ukazuje od prvního dne. Tato stránka vám tu představu dá.

## Na co účetnictví odpovídá

Vedení účetnictví odpovídá na dvě otázky:

1. **Jak na tom firma je právě teď?** Co má a kdo na to má nárok?
2. **Jak se jí dařilo za určité období?** Vydělala víc, než spotřebovala?

Každá otázka má svůj výkaz. První je **rozvaha**. Druhý je **výkaz zisku a ztráty**. V Manageru jsou oba vedle sebe na první obrazovce, kterou uvidíte, na kartě `Summary`.

## Pět druhů účtů

Vše, co zaznamenáte, se třídí na **účty**. Účet je prostě pojmenovaná hromádka, například „peníze v bance“ nebo „nájem“. Každý účet patří k jednomu z pěti druhů:

| Druh | Co obsahuje | Příklady | Výkaz |
|---|---|---|---|
| **Aktiva** | Co firma má | Peníze v bance, peníze, které vám dluží zákazníci, zásoby, vybavení | Rozvaha |
| **Závazky** | Co firma dluží jiným | Neuhrazené faktury od dodavatelů, úvěry, daň vybraná pro stát | Rozvaha |
| **Vlastní kapitál** | Co zbývá vlastníkům | Peníze, které vlastníci vložili, plus zisk ponechaný ve firmě | Rozvaha |
| **Výnosy** | Co firma vydělala | Prodej, přijaté úroky | Výkaz zisku a ztráty |
| **Náklady** | Co firma spotřebovala, aby to vydělala | Nájem, mzdy, pořizovací cena prodaného zboží | Výkaz zisku a ztráty |

## Jediné pravidlo

Všechno, co firma má, odněkud pochází. Buď to někdo půjčil, nebo to poskytli vlastníci, nebo to firma vydělala. Proto vždy platí:

**Aktiva = Závazky + Vlastní kapitál**

Této větě se říká účetní rovnice. Kvůli ní je rozvaha „vyrovnaná“. Není to něco, o co se musíte snažit: pokud je každá událost zaznamenána správně, nemůže rovnice neplatit.

Zisk patří vlastníkům, takže **zisk je součástí vlastního kapitálu**. Když firma vydělá 100, její aktiva vzrostou o 100 a stejně tak vlastní kapitál. To je pojítko mezi oběma výkazy.

## Každá událost se dotkne dvou účtů

Protože rovnice musí stále platit, nic se nemůže změnit jen na jednom místě. Když do banky přijdou peníze, vždy to má důvod: zaplatil zákazník, přišel úvěr, vlastník vložil prostředky. Zaznamenávání obou stran každé události se nazývá **podvojné účetnictví**.

Obě strany mají zvláštní názvy, **Má dáti** a **Dal**. Prozatím je berte jako „levou stranu“ a „pravou stranu“. Další návod, [Má dáti a Dal](/concepts/debits-and-credits/), je vysvětlí pořádně.

## Vyzkoušejte si to: veďte pekárnu

Klikejte na události níže v libovolném pořadí. Sledujte dvě věci: zápis, který se zaznamená, a dva pruhy, které zůstávají vždy stejně dlouhé.

Příklad začíná v malém, s pěti událostmi. Až vám to bude dávat smysl, přidejte tlačítkem „+ Přidat“ nad příkladem oba výkazy, potom prodej na fakturu a půjčky a nakonec zásoby.

<div data-widget="ledger"></div>

Co stojí za vyzkoušení:

V jednoduché verzi:

- Klikněte na `Owner puts in 10,000`. Peněz je 10,000 a nic se nevydělalo. **Přijaté peníze nejsou totéž co výnos.**
- Klikněte na `Buy an oven for 3,000`. Délka pruhů se nezmění. **Nákup něčeho, co vydrží, není náklad.** Jen vymění jedno aktivum za jiné.
- Klikněte na `Sell 400 of bread for cash` a potom na `Pay 600 rent`. Výnos stranu vlastníků zvětšuje, náklad ji zmenšuje.

Po přidání obou výkazů tato kliknutí zopakujte a sledujte, ve kterém výkazu se která událost projeví.

Po přidání prodeje na fakturu a úvěrů:

- Klikněte na `Borrow 5,000 from the bank`. Peníze vzrostou a zisk ne. Ani půjčka není výnos.
- Klikněte na `Invoice a café 1,200 for cakes`. Zisk vzroste, přestože žádné peníze nepřišly. **Výnos získáte, když prodáte, ne když dostanete zaplaceno.**
- Klikněte na `The café pays 1,200`. Peníze vzrostou. Zisk se nezmění.
- Klikněte na `Owner takes out 500`. Peníze klesnou. Zisk se nezmění. **Peníze, které si vlastník vybere, nejsou náklad.**

Po přidání zásob:

- Klikněte na `Buy 800 of flour on credit`. Zatím žádný náklad: mouka je aktivum na vaší polici.
- Klikněte na `Invoice a café 1,200 for cakes`. Tentokrát prodej také přesune suroviny za 500 z police do nákladů, takže zisk vzroste o 700, ne o 1,200.

::: manager Jak to vypadá v Manageru
Zápisy, jako jsou ty výše, nikdy nepíšete. Vyplníte příjem, platbu, prodejní fakturu nebo nákupní fakturu a Manager zápis vytvoří. Účty pekárny `Cash & cash equivalents`, `Accounts receivable` a `Accounts payable` jsou účty, které Manager vytváří za vás. Viz [Jak Manager vede účetnictví za vás](/concepts/documents-not-journals/).
:::

## Stejný příklad v tabulce

Pokud raději čtete, než klikáte, zde je jedna cesta měsícem v pekárně.

| Událost | Aktiva | Závazky | Vlastní kapitál | Dosavadní zisk |
|---|--:|--:|--:|--:|
| Vlastník vloží 10,000 | 10,000 | 0 | 10,000 | 0 |
| Půjčka 5,000 od banky | 15,000 | 5,000 | 10,000 | 0 |
| Nákup pece za 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Nákup mouky za 800 na fakturu | 15,800 | 5,800 | 10,000 | 0 |
| Faktura kavárně na 1,200 (dorty stály 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kavárna zaplatí 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Platba nájmu 600 | 15,900 | 5,800 | 10,100 | 100 |

V každém řádku se aktiva rovnají závazkům plus vlastnímu kapitálu.

## Co si zapamatovat

- **Rozvaha** je fotografie k jednomu datu. **Výkaz zisku a ztráty** je film o určitém období.
- Aktiva = Závazky + Vlastní kapitál, vždy.
- Zisk je přírůstek vlastního kapitálu, který si firma vydělala sama.
- Peníze a zisk jsou různé věci. Proč, vysvětluje návod [Zisk nejsou peníze](/concepts/profit-vs-cash/).
