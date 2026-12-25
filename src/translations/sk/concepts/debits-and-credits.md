---
title: "Debet a kredit"
description: "Čo tie dve slová znamenajú, jedno pravidlo, ktoré pokrýva každý prípad, a kvíz, aby vám to utkvelo v pamäti."
sourceHash: "a68ec4320b0d"
---
Debet a kredit sú dve strany každého zápisu. Ľudí mätú, pretože bežná reč používa tieto slová inak („pripísali sme vám kredit“ znie ako dobrá správa). V účtovníctve nemajú dobrý ani zlý význam. Sú to len **ľavá** a **pravá** strana.

## Pravidlo

Zápis vymenúva účty a pri každom uvádza sumu na strane debet alebo na strane kredit. Súčet debetov sa musí rovnať súčtu kreditov.

Ktorá strana účet zvyšuje, závisí od druhu účtu:

| Druh účtu | Zvyšuje sa zápisom na stranu | Znižuje sa zápisom na stranu |
|---|---|---|
| Aktíva | Debet | Kredit |
| Náklady | Debet | Kredit |
| Záväzky | Kredit | Debet |
| Vlastný kapitál | Kredit | Debet |
| Výnosy | Kredit | Debet |

Jeden spôsob, ako si to zapamätať: **aktíva a náklady hovoria, kam peniaze išli, preto sú na strane debet. Záväzky, vlastný kapitál a výnosy hovoria, odkiaľ peniaze prišli, preto sú na strane kredit.**

<div data-widget="dc-rule"></div>

## Odkiaľ sa pravidlo berie

Tabuľka nie je náhodná. Vyjdite z účtovnej rovnice:

Aktíva = Záväzky + Vlastný kapitál

Zisk patrí vlastníkom, takže kým sa nezapočíta do vlastného kapitálu, výnosy pravú stranu zväčšujú a náklady ju zmenšujú:

Aktíva = Záväzky + Vlastný kapitál + Výnosy − Náklady

Presuňte náklady na druhú stranu:

**Aktíva + Náklady = Záväzky + Vlastný kapitál + Výnosy**

Druhy účtov naľavo sa zvyšujú debetom, čo znamená „vľavo“. Druhy napravo sa zvyšujú kreditom, čo znamená „vpravo“. Keďže v každom zápise sa debety rovnajú kreditom, obe strany zostávajú po každej transakcii vyrovnané.

## Ako čítať zápis

Toto je predaj za 1,200 na faktúru zapísaný ako účtovný zápis:

| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky | 1,200.00 | |
| Predaj | | 1,200.00 |

Čítajte ho takto: „Zákazník nám dlhuje o 1,200 viac (aktívum vzrástlo, teda debet). Zarobili sme 1,200 (výnos vzrástol, teda kredit).“

A keď zákazník zaplatí:

| Účet | Debet | Kredit |
|---|--:|--:|
| Hotovosť a ekvivalenty hotovosti | 1,200.00 | |
| Pohľadávky | | 1,200.00 |

„Zostatok v banke vzrástol (debet na účte aktív). Zákazník nám už nedlhuje (kredit na účte aktív, aby sa znížil).“

## Prečo sa zdá, že bankový výpis je naopak

Váš bankový výpis ukazuje peniaze, ktoré vložíte, ako kredit. Vaše účtovníctvo ich ukazuje ako debet. Oboje je správne. Výpis je písaný z pohľadu banky: váš vklad sú peniaze, ktoré vám banka dlhuje, teda záväzok banky, a záväzky sa zvyšujú kreditom. Vo vašom účtovníctve sú tie isté peniaze aktívum.

## Precvičte si to

Desať každodenných udalostí. Pri každej vyberte účet, na ktorý sa účtuje debet, a účet, na ktorý sa účtuje kredit.

<div data-widget="dc-quiz"></div>

## Potrebujem to na používanie Managera?

Na každodennú prácu nie. Keď zaznamenáte platbu nájmu, Manager vie, že bankový účet klesne a náklad vzrastie. Vy vyberiete účet a strany určí program.

Potrebujete to na troch miestach:

- **Účtovné zápisy**, kde debety a kredity píšete sami. Pozrite si [Účtovné zápisy](/accountants/journal-entries/).
- **Počiatočné zostatky** niektorých účtov, pri ktorých sa Manager pýta, či je zostatok debetný alebo kreditný. Aktíva sú debetné. Záväzky a vlastný kapitál sú kreditné.
- **Čítanie hlavnej knihy.** Kliknite na ktorékoľvek číslo na karte `Summary` a Manager vypíše transakcie, ktoré sú za ním, so stĺpcami `Debit` a `Credit`.

::: tip Rýchla kontrola
Ak si nie ste istí, na ktorú stranu suma patrí, opýtajte sa, čo sa stalo s bankovým účtom, lebo to je ľahké: prijaté peniaze sú debet, vydané peniaze sú kredit. Druhý účet dostane opačnú stranu.
:::
