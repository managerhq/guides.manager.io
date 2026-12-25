---
title: "Převody mezi účty"
description: "Přesouvejte peníze mezi vlastními bankovními a hotovostními účty tak, aby to nevypadalo jako výnos nebo náklad."
sourceHash: "5e8de1d3eefe"
---
Přesunem peněz z jednoho vašeho účtu na jiný firma nezbohatne ani nezchudne. Nesmí se to projevit jako výnos na jednom účtu a náklad na druhém. Manager na to má doklad: převod mezi účty.

Typické převody:

- Odvod hotovosti z pokladny do banky
- Doplnění příruční pokladny
- Přesun peněz na spořicí účet
- Splacení kreditní karty
- Přesun prostředků mezi účtem v cizí měně a vaším hlavním účtem

## Záznam převodu

Zapněte kartu `Inter Account Transfers` pomocí tlačítka `Customize`. Otevřete ji a klikněte na `New Inter Account Transfer`.

| Pole | Co zadat |
|---|---|
| `Date` | Den, kdy se peníze přesunuly |
| `Reference` | Nepovinné |
| `Description` | Nepovinné |
| `Paid from` | Účet, ze kterého peníze odešly |
| `Amount` | Kolik |
| `Received in` | Účet, na který peníze přišly |

Může-li některý z účtů mít čekající transakce, má každá strana vlastní pole `Cleared`, protože peníze mohou z jedné banky odejít v pondělí a do druhé dorazit ve středu.

Klikněte na `Create`. Jeden účet se o danou částku sníží a druhý se o stejnou částku zvýší.

Převod se neobjeví na kartě `Receipts` ani `Payments`. Uvidíte ho na kartě `Inter Account Transfers` a v transakcích obou účtů.

Záznamem převodu se žádné peníze nepřesunou. Převod musíte ještě provést v bance, nebo hotovost přenést.

## Převody mezi měnami

Jsou-li oba účty v různých měnách, objeví se vedle pole `Received in` druhé pole `Amount`. Zadejte, co z prvního účtu odešlo a co na druhý přišlo. Kurz, který vám banka dala, vyplývá z těchto dvou částek.

Jsou-li oba účty v cizích měnách, které se navzájem liší, objeví se také pole `Exchange rate`, aby Manager mohl převod ocenit ve vaší základní měně. Viz [Transakce v cizí měně](/currencies/transactions/).

## Převody a importované bankovní výpisy

Když importujete výpisy obou účtů, objeví se převod dvakrát: jako platba ve výpisu jednoho účtu a jako příjem ve výpisu druhého. Kdybyste jednu transakci zařadili jako náklad a druhou jako výnos, obojí by bylo špatně.

Obě zařaďte na účet `Inter Account Transfers` a u každé vyberte ten druhý bankovní účet:

| Importovaný řádek | Účet | Pak vyberte |
|---|---|---|
| Platba 2,000 z hlavního účtu | `Inter Account Transfers` | Spořicí účet |
| Příjem 2,000 na spořicí účet | `Inter Account Transfers` | Hlavní účet |

Obě transakce se navzájem vyruší. `Inter Account Transfers` je zúčtovací účet: peníze jím jen procházejí a jeho zůstatek má skončit na nule.

Pokud importujete výpisy jen jednoho z obou účtů, zaznamenejte převod raději ručně jako převod mezi účty a importovaný řádek přeskočte, jinak druhý účet svou stranu nikdy nedostane.

::: warning Zůstatek na účtu Převody mezi účty
Pokud účet `Inter Account Transfers` vykazuje na kartě `Summary` zůstatek, chybí jedna strana některého převodu: platba na něj byla zařazena a odpovídající příjem ne, nebo se částky liší. Kliknutím na zůstatek zobrazíte transakce a najdete tu nespárovanou.
:::

Může to za vás udělat [bankovní pravidlo](/banking/bank-rules/). Například: popis obsahuje `TRANSFER TO SAVINGS`, účet `Inter Account Transfers`.
