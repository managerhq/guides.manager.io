---
title: "Problémy se zásobami a jak je vyřešit"
navTitle: "Problémy se zásobami"
description: "Záporná množství, nulové náklady na prodané zboží, zůstatek na účtu Vyrovnání záporných zásob a množství, která nikdy neklesají."
sourceHash: "2d39c5898243"
---
Většina problémů se zásobami má jednu ze tří příčin: doklady zadané ve špatném pořadí, zaškrtávací políčko „slouží také jako“ nebo neaktuální jednotkové náklady. Tato stránka uvádí příznaky a ke každému řešení.

## Množství na skladě nikdy neklesá (nebo nikdy neroste)

**Příznak.** Prodáváte už měsíce a `Qty on hand` se nemění. `Qty to deliver` je vysoké.

**Příčina.** Vaše prodejní faktury nemají zaškrtnuto `Also acts as delivery note` a dodací listy nezadáváte. Obdoba na straně nákupu: `Qty to receive` je vysoké, protože nákupní faktury nemají zaškrtnuto `Also acts as goods receipt`.

**Řešení.**

1. Do budoucna zaškrtněte políčko v nastavení `Form Defaults` na kartách `Sales Invoices` a `Purchase Invoices`.
2. U stávajících faktur použijte na těchto kartách `Batch Update` a zaškrtněte políčko u všech najednou. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

Viz [Množství, která Manager sleduje](/inventory/quantities/).

## Náklady na prodané zboží jsou nulové nebo zisk vypadá příliš vysoký

**Příznak.** `Inventory - cost` je nulový nebo příliš nízký. `Inventory Profit Margin` ukazuje marži blízkou 100 %.

**Příčina.** Položky nemají žádné jednotkové náklady nebo jsou jednotkové náklady neaktuální.

**Řešení.** Spusťte `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction` a potom `Apply Changes`. Viz [Oceňování zásob](/inventory/costing/).

## Množství vlastněné nebo Množství na skladě je záporné

**Příznak.** Některé množství je pod nulou a zobrazuje se červeně.

**Příčina.** Podle vašich záznamů jste prodali nebo dodali víc, než jste kdy koupili nebo přijali. Manager to dovolí, protože v praxi se prodej často zadá dřív než nákup. Obvyklé důvody:

| Důvod | Řešení |
|---|---|
| Nákup ještě nebyl zadán | Zadejte ho |
| Nákup má pozdější datum než prodej | Opravte datum |
| Nákup byl zadán na jinou položku | Upravte nákup a vyberte správnou položku |
| Prodej byl zadán dvakrát | Smažte duplicitu |
| Zásoby existovaly už předtím, než jste začali Manager používat | Zadejte pro položku počáteční zůstatek |
| Jednotky nesouhlasí: nakoupeno v krabicích, prodáno po kusech | Používejte důsledně jednu jednotku nebo převádějte výrobním příkazem |

Kliknutím na množství zobrazíte transakce v pořadí podle data a zjistíte, kde poprvé kleslo do záporu.

::: note Prodej za hotové u zboží, které ještě nemáte
Příjem vždy odebere zboží z regálu okamžitě. Pokud přijmete platbu za něco, co není na skladě, položka se dostane do záporu a ve sloupci `Qty to deliver` se neobjeví nic, co by vám připomnělo, že zákazník stále čeká. Veďte si vlastní poznámky o tom, co dlužíte. Nebo prodej zaznamenejte jako prodejní fakturu bez volby `Also acts as delivery note` a příjem k této faktuře: zboží se pak zobrazuje ve sloupci `Qty to deliver`, dokud ho nepředáte.
:::

## Zůstatek na účtu Vyrovnání záporných zásob

**Příznak.** Účet s názvem `Negative inventory clearing` vykazuje na kartě `Summary` zůstatek.

**Co to je.** Když je vlastněné množství položky nulové nebo záporné, není v regálu nic, co by účet `Inventory on hand` mohl ocenit. Jakákoli částka nákladů, která u položky ještě zůstává, se místo toho zobrazí na účtu `Negative inventory clearing`, aby účet `Inventory on hand` vždy ukazoval jen hodnotu zásob, které skutečně vlastníte.

Zůstatek na tomto účtu znamená: tyto položky mají nulové nebo záporné množství a jejich náklady nejsou vyrovnané.

**Řešení.**

1. Klikněte na zůstatek. Manager vypíše položky, kterých se týká.
2. Vyřešte příčinu: obvykle chybějící nebo opožděný nákup, jako v tabulce výše.
3. Klikněte na `Recalculate`, čímž spustíte `Inventory Cost Correction`.

Jakmile je položka znovu na skladě a její náklady jsou přepočítány, zůstatek se sám vyrovná.

Pokud u položky, kterou už nevedete, zůstane malá částka, je na stejné obrazovce tlačítko `New Journal Entry`. Připraví zápis, který vybrané zůstatky přesune na účet `Inventory - cost`.

## Celkové náklady na kartě Skladové Položky nesouhlasí s rozvahou

**Zkontrolujte.**

- `Negative inventory clearing`: částky na tomto účtu nejsou součástí účtu `Inventory on hand`.
- Vlastní kontrolní účty: položky přiřazené k jinému kontrolnímu účtu jsou na jiném řádku rozvahy.
- Data: karta ukazuje dnešní stav; vaše rozvaha může být k jinému datu.

`Reports` → `Inventory Value Summary` odsouhlasí u každé položky počáteční hodnotu, pohyby a konečnou hodnotu.

## Průměrné náklady položky vypadají špatně

Kliknutím na `Total cost` nebo `Qty owned` u položky vypíšete všechny transakce s jejich částkami.

| Co vidíte | Význam |
|---|---|
| Nákup s množstvím a bez částky, nebo s částkou a bez množství | Chybně zadaný řádek. Upravte doklad |
| Nákup v cizí měně s podivnou hodnotou | Kurz na této faktuře je špatně |
| Nákupní faktura s cenami včetně daně a bez daňového kódu | Daň se zahrnula do nákladů |
| Prodeje oceněné velmi rozdílnými jednotkovými náklady v blízkých datech | Jednotkové náklady byly zadány ručně, nebo jste dlouho nespustili korekci. Spusťte `Inventory Cost Correction` |

## Změnil jsem starý nákup a s náklady na prodané zboží se nic nestalo

Jednotkové náklady se aktualizují jen tehdy, když spustíte `Inventory Cost Correction`. Spusťte ji.

Pokud je období uzamčené, jednotkové náklady v něm se nezmění. Viz [Datum uzamčení](/accountants/lock-date/).

## Nemohu smazat skladovou položku

Je použita alespoň na jednom dokladu. Manager je vypíše. Místo toho u položky zaškrtněte `Inactive`: zmizí ze seznamů a její historie zůstane.
