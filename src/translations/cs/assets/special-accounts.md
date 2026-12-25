---
title: "Speciální účty"
description: "Pružné místo pro půjčky, kauce, zádržné a cokoli dalšího, k čemu potřebujete mnoho samostatných zůstatků."
sourceHash: "d98f10bb54f2"
---
Někdy potřebujete mnoho účtů stejného druhu, každý s vlastním zůstatkem, které nejsou ani zákazníky, ani dodavateli, ani zaměstnanci, ani bankovními účty. Kdybyste pro každý z nich vytvářeli samostatný účet v rozvrhu účtů, rozvaha by byla nepřehledná. Řešením jsou speciální účty.

Speciální účet funguje jako zákazník nebo dodavatel: má vlastní zůstatek a všechny speciální účty jednoho druhu se sčítají do jednoho řádku rozvahy.

## K čemu se hodí

| Použití | Každý speciální účet je | Kontrolní účet patří do |
|---|---|---|
| Půjčky, které jste přijali | Jedna půjčka | Závazků |
| Půjčky, které jste poskytli | Jeden dlužník | Aktiv |
| Kauce, které držíte od zákazníků nebo nájemců | Jeden zákazník nebo nájemce | Závazků |
| Kauce, které jste zaplatili | Jeden pronajímatel nebo dodavatel | Aktiv |
| Zádržné ze smluv | Jedna smlouva | Aktiv nebo závazků |
| Peníze svěřené klienty do úschovy | Jeden klient | Závazků |
| Účty půjček jednatelů nebo společníků | Jedna osoba | Závazků nebo aktiv |
| Dárkové karty a kredit v obchodě | Jedna karta nebo zákazník | Závazků |

Speciální účty jsou pouze rozvahové účty. Nelze je použít pro výnosy ani náklady.

## Nastavení

1. Kartu `Special Accounts` zapněte přes `Customize`.
2. Rozhodněte, kam v rozvaze patří. Ve výchozím nastavení se každý speciální účet sčítá do jednoho řádku nazvaného `Special Accounts` v aktivech. Pro závazky, nebo chcete-li oddělit různé druhy, vytvořte vlastní kontrolní účty: `Settings` → `Control Accounts`, pro speciální účty, `New Control Account`, s názvem, například „Přijaté půjčky“, a se správnou skupinou rozvahy. Viz [Kontrolní účty](/accountants/control-accounts/).
3. Klikněte na `New Special Account`.

| Pole | Co zadat |
|---|---|
| `Name` | Například „Úvěr na vybavení, First Bank“ |
| `Code` | Nepovinné |
| `Currency` | Pokud je zůstatek veden v cizí měně |
| `Tax Code` | Výchozí daňový kód pro transakce na účtu, pokud nějaký je |
| `Division` | Pokud používáte divize |
| `Control account` | Kontrolní účet, do kterého se sčítá |

## Použití

Na řádku jakéhokoli příjmu, platby, faktury nebo účetního zápisu vyberte kontrolní účet (například „Přijaté půjčky“) a poté speciální účet.

::: example Úvěr
1. Kontrolní účet „Přijaté půjčky“ v závazcích. V něm speciální účet „Úvěr na vybavení, First Bank“.
2. Úvěr dorazí: příjem 30,000 na „Přijaté půjčky“ → „Úvěr na vybavení, First Bank“.
3. Každý měsíc splácíte 900, z toho 200 jsou úroky: platba se dvěma řádky, 700 na speciální účet a 200 na účet „Nákladové úroky“.

Karta `Special Accounts` zobrazuje zůstatek, který ještě dlužíte.
:::

::: example Kauce od zákazníka
1. Kontrolní účet „Přijaté kauce od zákazníků“ v závazcích. Jeden speciální účet pro každého zákazníka.
2. Kauce přijata: příjem na speciální účet.
3. Kauce vrácena: platba na speciální účet.
:::

::: example Peníze svěřené do správy
Správkyně nemovitostí vybírá nájemné pro majitele budov, o které se stará. Vytvoří kontrolní účet „Závazky ze svěřených prostředků“ v závazcích a jeden speciální účet pro každou nemovitost. Přijaté nájemné jde na speciální účet dané nemovitosti. Peníze vyplacené majiteli nebo vynaložené na nemovitost z něj odcházejí. Rozvaha ukazuje jeden řádek bez ohledu na to, kolik nemovitostí spravuje, a karta `Special Accounts` ukazuje, kolik drží pro každou z nich.
:::

::: example Kredit v obchodě
1. Kontrolní účet „Kredit v obchodě“ v závazcích. Jeden speciální účet pro každou dárkovou kartu nebo zákazníka.
2. Dárková karta se prodá za 400: příjem na speciální účet.
3. Zákazník koupí něco za 500 a použije kartu: příjem se dvěma řádky, 500 na váš účet tržeb a −400 na speciální účet. Zbývajících 100 zákazník doplatí.

Speciální účet je zpět na nule, takže stejný kredit nelze použít dvakrát. Zůstatek zákazníka můžete vyhledat na kartě `Special Accounts`, i když kartu zapomene.
:::

Když speciální účet doslouží, například po splacení úvěru, upravte jej a zaškrtněte `Inactive`. Nelze jej smazat, dokud na něj odkazují transakce.

## Speciální účet, nebo něco jiného?

| Potřebujete | Použijte |
|---|---|
| Jeden nebo dva úvěry | Stačí obyčejný účet závazků v rozvrhu účtů |
| Mnoho zůstatků stejného druhu | Speciální účty |
| Zůstatek za každého majitele | [Kapitálové účty](/assets/capital-accounts/) |
| Zůstatek za každého zákazníka za zboží a služby | [Zákazníci](/sales/customers/) |
| Zálohu od zákazníka na fakturu | Vlastní účet zákazníka: viz [Přijímání plateb](/sales/getting-paid/) |
