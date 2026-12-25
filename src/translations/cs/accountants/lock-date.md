---
title: "Datum uzamčení"
description: "Zabraňte tomu, aby se transakce v ukončeném období přidávaly, měnily nebo mazaly."
sourceHash: "39a4e0c0ca23"
---
Protože Manager vytváří sestavy z vašich dokladů, změna starého dokladu změní i staré sestavy. To je užitečné, dokud je období otevřené, a nebezpečné, jakmile za něj byly výkazy odevzdány. Datum uzamčení chrání ukončená období.

## Nastavení

1. Přejděte na `Settings` → `Lock Date`.
2. Zaškrtněte `Lock accounting periods`.
3. Do pole `Until` zadejte poslední den období, které chcete chránit.
4. Klikněte na `Update`.

Dokud je datum uzamčení nastaveno, zobrazuje se v horní části firmy visací zámek. Najeďte na něj myší a uvidíte datum. Kliknutím přejdete rovnou do formuláře `Lock Date`.

## Co blokuje

Transakce s datem **shodným s datem uzamčení nebo dřívějším** nelze:

- vytvořit,
- smazat ani
- upravit způsobem, který by změnil účty.

U uzamčené transakce můžete i nadále opravit věci, které nemají vliv na čísla, například popis.

Blokuje také:

- měnové kurzy a jednotkové náklady zásob s datem v uzamčeném období,
- funkci `Batch Delete` u uzamčených transakcí,
- importované řádky bankovního výpisu s datem shodným s datem uzamčení nebo dřívějším, které se přeskočí.

Funkce `Inventory Cost Correction` přepočítává jen data po datu uzamčení.

## Kdy ho posunout

| Kdy | Datum uzamčení nastavte na |
|---|---|
| Podali jste daňové přiznání za určité období | Poslední den tohoto období |
| Váš účetní dokončil roční účetní závěrku | Datum konce roku |
| Dokončili a zkontrolovali jste měsíc | Poslední den tohoto měsíce, pokud chcete kontrolu měsíc po měsíci |

## Změna v uzamčeném období

Pokud musíte v uzamčeném období něco opravit:

1. Přejděte na `Settings` → `Lock Date` a posuňte datum zpět, nebo zrušte zaškrtnutí políčka.
2. Proveďte změnu.
3. Datum uzamčení znovu nastavte.

Dokud je uzamčení vypnuté, zobrazuje se zámek otevřený, aby vám připomínal, že ho máte znovu zapnout.

Datum uzamčení je pojistka proti nehodám, ne bezpečnostní zábrana: změnit ho může každý, kdo může otevřít nastavení `Lock Date`. V serverové a cloudové edici dejte toto oprávnění jen lidem, kteří ho mít mají. Viz [Uživatelé a oprávnění](/admin/users-and-permissions/).

::: warning Než odemknete, rozmyslete si to
Pokud už čísla za dané období odešla finančnímu úřadu, bance nebo akcionářům, znamená změna, že účetnictví přestane odpovídat tomu, co bylo vykázáno. Často je lepší provést opravu v běžném období a poznamenat si důvod.
:::
