---
title: "Opakující se transakce"
description: "Nastavte faktury, přijaté faktury, výplatní pásky a účetní zápisy, které se opakují, a vytvářejte je v každém období několika kliknutími."
sourceHash: "1a0ba54e5fab"
---
Některé transakce jsou každý měsíc stejné: nájemné, faktura za paušál, mzda, splátka úvěru. Opakující se transakce je šablona s harmonogramem. Když nastane její termín, Manager vás upozorní a doklad za vás vytvoří.

## Co se může opakovat

Prodejní nabídky, prodejní objednávky, prodejní faktury, nákupní objednávky, nákupní faktury, příjmy, platby, převody mezi účty, výplatní pásky a účetní zápisy. Každý druh je k dispozici, jakmile je zapnuta jeho karta.

## Vytvoření

**Z existujícího dokladu** (nejsnazší): otevřete doklad tlačítkem `View`, klikněte na `Copy to` a zvolte `New Recurring Sales Invoice` nebo obdobnou možnost. Manager zkopíruje obsah; vy doplníte harmonogram.

**Od začátku:** přejděte do `Settings` → `Recurring Transactions`, zvolte druh a klikněte na tlačítko `New Recurring …`.

### Harmonogram

| Pole | Význam |
|---|---|
| Datum příštího vystavení | Jaké datum má mít příští doklad |
| `Every` | Jak často: počet měsíců, týdnů nebo dnů. Pro roční opakování použijte 12 měsíců |
| Den v měsíci | U měsíčních harmonogramů: stejný den každý měsíc, nebo poslední den |
| Konec | `Until further notice`, nebo k určitému datu |

Zbytek formuláře je stejný jako u běžného dokladu: zákazník nebo dodavatel, řádky, částky, daňové kódy. Opakující se prodejní faktury mají navíc splatnost ve dnech.

## Jak se vytvářejí

Opakující se transakce se **nevytvářejí potichu**. Manager čeká na vaše potvrzení, aby se nic nezaúčtovalo do vašich knih ani neodeslalo zákazníkovi bez vašeho vědomí.

1. Když nastane příští datum šablony, objeví se vedle příslušné karty počet a na kartě se zobrazí upozornění, že čekají opakující se transakce.
2. Kliknutím na upozornění zobrazíte seznam čekajících transakcí.
3. Zaškrtněte ty, které chcete vytvořit, a klikněte na `Batch Create`.

Každý doklad:

- má datum podle harmonogramu,
- dostane další automatické referenční číslo a
- je od té chvíle běžným dokladem. Jeho úprava šablonu nezmění.

Příští datum šablony se pak posune o jeden interval dopředu.

::: tip Dohánění
Pokud jste Manager tři měsíce neotevřeli, je měsíční šablona tři období pozadu. Každé `Batch Create` vytvoří jedno období, takže je opakujte, dokud nic nečeká.
:::

## Změna nebo ukončení

Přejděte do `Settings` → `Recurring Transactions`, otevřete šablonu a upravte ji. Změny platí pro doklady vytvořené od té chvíle. Chcete-li ji ukončit, nastavte datum ukončení nebo šablonu smažte. Již vytvořených dokladů se to netýká.

Chcete-li jedno období přeskočit, například když si zákazník na měsíc pozastaví předplatné, upravte šablonu a posuňte datum příštího vystavení na nejbližší datum, ke kterému doklad opravdu chcete.

Chcete-li změnit jen jeden doklad, nejprve jej vytvořte a pak upravte přímo tento doklad.

## Co se pokaždé trochu liší

Pokud se částka pokaždé mění, například u faktury za elektřinu, opakující se transakce přesto ušetří práci: vytvořte ji ze seznamu čekajících a pak na dokladu upravte částku.

## Náměty

| Opakující se | K čemu |
|---|---|
| Prodejní faktura | Nájemné účtované nájemcům, paušály, předplatné, servisní smlouvy |
| Nákupní faktura | Nájemné, leasing, splátky pojistného, předplatné softwaru |
| Platba | Splátky úvěrů, trvalé příkazy |
| Výplatní páska | Zaměstnanci s pevnou mzdou |
| Účetní zápis | Postupné měsíční rozpouštění nákladů příštích období, měsíční dohadná položka |
| Převod mezi účty | Pravidelný převod na spořicí účet nebo na účet s rezervou na daně |
