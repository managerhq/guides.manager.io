---
title: "Má dáti a Dal"
description: "Co tato dvě slova znamenají, jedno pravidlo, které pokryje každý případ, a kvíz, aby vám to utkvělo v paměti."
sourceHash: "a68ec4320b0d"
---
Má dáti a Dal (též debet a kredit) jsou dvě strany každého zápisu. Lidem se pletou, protože běžná řeč používá tato slova jinak („připsali jsme vám kredit“ zní jako dobrá zpráva). V účetnictví nemají žádný dobrý ani špatný význam. Znamenají pouze **vlevo** a **vpravo**.

## Pravidlo

Zápis uvádí účty a u každého zapisuje částku na stranu Má dáti, nebo na stranu Dal. Součet částek na straně Má dáti se musí rovnat součtu částek na straně Dal.

Která strana účet zvyšuje, záleží na druhu účtu:

| Druh účtu | Roste zápisem na straně | Klesá zápisem na straně |
|---|---|---|
| Aktivum | Má dáti | Dal |
| Náklad | Má dáti | Dal |
| Závazek | Dal | Má dáti |
| Vlastní kapitál | Dal | Má dáti |
| Výnos | Dal | Má dáti |

Jak si to zapamatovat: **aktiva a náklady říkají, kam peníze šly, proto jsou na straně Má dáti. Závazky, vlastní kapitál a výnosy říkají, odkud peníze přišly, proto jsou na straně Dal.**

<div data-widget="dc-rule"></div>

## Odkud se pravidlo bere

Tabulka není nahodilá. Vyjděte z účetní rovnice:

Aktiva = Závazky + Vlastní kapitál

Zisk patří vlastníkům, takže dokud není započten do vlastního kapitálu, výnosy pravou stranu zvětšují a náklady ji zmenšují:

Aktiva = Závazky + Vlastní kapitál + Výnosy − Náklady

Přesuňte náklady na druhou stranu:

**Aktiva + Náklady = Závazky + Vlastní kapitál + Výnosy**

Druhy účtů na levé straně rostou zápisem na stranu Má dáti, což znamená „vlevo“. Druhy na pravé straně rostou zápisem na stranu Dal, což znamená „vpravo“. Protože každý zápis má na obou stranách stejné částky, zůstávají obě strany rovnice po každé transakci vyrovnané.

## Jak číst zápis

Toto je prodej za 1,200 na fakturu, zapsaný jako účetní zápis:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky | 1,200.00 | |
| Prodej | | 1,200.00 |

Čtěte ho takto: „Zákazník nám dluží o 1,200 více (aktivum vzrostlo, tedy Má dáti). Vydělali jsme 1,200 (výnos vzrostl, tedy Dal).“

A když zákazník zaplatí:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Hotovost a ekvivalenty hotovosti | 1,200.00 | |
| Pohledávky | | 1,200.00 |

„Zůstatek v bance vzrostl (aktivum na straně Má dáti). Zákazník nám už nedluží (aktivum na straně Dal, aby se snížilo).“

## Proč se bankovní výpis zdá obrácený

Váš bankovní výpis ukazuje peníze, které vložíte, na straně Dal. Vaše účetnictví je ukazuje na straně Má dáti. Obojí je správně. Výpis je psán z pohledu banky: váš vklad jsou peníze, které vám banka dluží, tedy závazek banky, a závazky rostou zápisem na stranu Dal. Ve vašem účetnictví jsou tytéž peníze aktivem.

## Procvičte si to

Deset každodenních událostí. U každé vyberte účet, na který se účtuje na straně Má dáti, a účet, na který se účtuje na straně Dal.

<div data-widget="dc-quiz"></div>

## Potřebuji to k používání Manageru?

Pro každodenní práci ne. Když zaznamenáte platbu nájmu, Manager ví, že bankovní účet klesá a náklad roste. Vy vyberete účet a strany určí on.

Potřebujete to na třech místech:

- **Účetní zápisy**, kde částky na stranu Má dáti a Dal zadáváte sami. Viz [Účetní zápisy](/accountants/journal-entries/).
- **Počáteční zůstatky** některých účtů, kde se Manager ptá, zda je zůstatek na straně Má dáti, nebo Dal. Aktiva jsou na straně Má dáti. Závazky a vlastní kapitál jsou na straně Dal.
- **Čtení hlavní knihy.** Klikněte na kteroukoli částku na kartě `Summary` a Manager vypíše transakce, ze kterých se skládá, se sloupci `Debit` a `Credit`, tedy Má dáti a Dal.

::: tip Rychlá kontrola
Pokud si nejste jisti, na kterou stranu částka patří, zeptejte se, co se stalo s bankovním účtem, protože to je snadné: přijaté peníze jsou na straně Má dáti, vydané peníze na straně Dal. Druhý účet dostane opačnou stranu.
:::
