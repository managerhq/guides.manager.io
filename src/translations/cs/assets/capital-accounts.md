---
title: "Kapitálové účty"
description: "Sledujte, co každý majitel do firmy vložil, co si z ní vybral a kolik vydělal."
sourceHash: "7187821dab87"
---
Kapitálový účet eviduje podíl jednoho majitele na firmě. Používejte jej pro podnikatele (fyzické osoby), společníky a členy podobných firem řízených vlastníky.

::: owner
Firma a její majitel jsou v účetnictví odděleni, i když je zákon považuje za jeden subjekt. Když převedete vlastní peníze na firemní bankovní účet, firma si je nevydělala: dluží vám je. Když si peníze vyberete pro sebe, firma je neutratila: vrátila vám část vašeho podílu. Obojí se zaznamenává na kapitálovém účtu.
:::

## Nastavení

1. Kartu `Capital Accounts` zapněte přes `Customize`.
2. Klikněte na `New Capital Account` a zadejte jméno majitele. Přidejte jeden účet pro každého majitele.

Všechny kapitálové účty se sčítají do řádku `Capital Accounts` ve vlastním kapitálu v rozvaze. Zůstatek každého z nich je na kartě `Capital Accounts`.

Kolik jich potřebujete, záleží na firmě: jeden pro podnikatele (fyzickou osobu), jeden pro každého společníka ve společnosti osob, jeden pro každého obmyšleného svěřenského fondu, jeden pro každého člena fondu.

Řádek rozvahy můžete přejmenovat, například na „Vlastní kapitál majitele“ u podnikatele (fyzické osoby). Účet upravte v `Settings` → `Chart of Accounts`.

Když majitel odejde, jeho kapitálový účet nelze smazat, protože na něj odkazují transakce. Upravte jej a zaškrtněte `Inactive`.

## Zaznamenání transakcí majitele

| Co se stalo | Zaznamenejte | Řádek |
|---|---|---|
| Majitel vloží peníze do firmy | Příjem | `Capital Accounts` → majitel |
| Majitel si peníze vybere | Platba | `Capital Accounts` → majitel |
| Firma zaplatí za majitele soukromý účet | Platba | `Capital Accounts` → majitel |
| Majitel zaplatí firemní náklad z vlastní kapsy | [Nárok na výdaje](/purchases/expense-claims/) s majitelem v poli `Paid by` | Nákladový účet |
| Majitel si vezme zboží ze skladu pro sebe | [Odpis zásob](/inventory/locations-and-write-offs/) | Účet: `Capital Accounts` → majitel |
| Platba je zčásti soukromá, například účet za telefon | Platba se dvěma řádky | Nákladový účet pro firemní část, `Capital Accounts` → majitel pro zbytek |

Nic z toho není výnos ani náklad, takže nic z toho nemění zisk.

## Podúčty: z čeho se zůstatek skládá

Zůstatek kapitálového účtu je jediné číslo. Chcete-li vidět, z čeho se skládá, použijte podúčty. Přejděte do `Settings` → `Capital subaccounts` a vytvořte například:

- Vložené prostředky
- Výběry
- Podíl na zisku

Stejné podúčty platí pro všechny kapitálové účty. Při účtování na `Capital Accounts` pak vyberete majitele a podúčet.

`Reports` → `Capital Accounts Summary` zobrazuje u každého majitele počáteční zůstatek, pohyby podle podúčtů a konečný zůstatek.

## Zisk

Zisk se ke kapitálovým účtům nepřičítá automaticky. Hromadí se na účtu `Retained earnings`.

- **Podnikatel (fyzická osoba):** můžete jej tam ponechat. Vlastní kapitál tvoří `Capital Accounts` plus `Retained earnings` a obojí patří vám.
- **Společnost osob:** na konci roku rozdělte zisk mezi společníky účetním zápisem. Zisk se tak nehromadí rok co rok na účtu `Retained earnings` a je vidět, kolik z něj nyní patří kterému společníkovi.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Zadržený zisk | 60,000.00 | |
| Kapitálové účty → Společník A → Podíl na zisku | | 36,000.00 |
| Kapitálové účty → Společník B → Podíl na zisku | | 24,000.00 |

Viz [Konec roku](/accountants/year-end/).

## Mzda majitele

V mnoha zemích nemůže být podnikatel (fyzická osoba) ani společník zaměstnancem vlastní firmy a peníze, které si bere, jsou výběry, nikoli mzda. Zaznamenejte je na jeho kapitálový účet. Jednatel společnosti, který je veden ve mzdové evidenci, je [zaměstnanec](/payroll/employees/). Zeptejte se svého účetního, co platí ve vašem případě.

## Kapitálové společnosti

Vlastní kapitál kapitálové společnosti tvoří obvykle základní kapitál a nerozdělený zisk (v Manageru „Zadržený zisk“), nikoli kapitálové účty. V rozvrhu účtů vytvořte ve skupině `Equity` účet „Základní kapitál“. Pro účet půjčky od jednatele nebo společníka použijte [speciální účet](/assets/special-accounts/) nebo účet závazků.
