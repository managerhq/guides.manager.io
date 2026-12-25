---
title: "Rozšíření"
description: "Doplňky, které nastaví daně vaší země, sestaví rozvrh účtů, dodají témata dokladů a další."
sourceHash: "388f8d754fd8"
---
Rozšíření přidávají do Manageru věci, které nejsou vestavěné pro všechny: nastavení daní a daňová přiznání pro jednotlivé země, hotové účtové rozvrhy, vzhledy dokladů a nástroje pro konkrétní úkoly.

## Vyhledání a otevření rozšíření

Klikněte na `Extensions` v horní liště. Adresář uvádí dostupná rozšíření seskupená podle regionů a odpovídající vašemu jazyku.

Najdete tu mimo jiné:

| Druh | Příklady |
|---|---|
| Nástroje pro nastavení | Nástroj pro sestavení rozvrhu účtů; nástroj, který zkopíruje nastavení z jedné firmy do druhé |
| Vzhled | Témata dokladů |
| Balíčky pro země | Daňové kódy, daňová přiznání a pomůcky pro mzdy pro jednotlivé země, mezi nimi Austrálii, Spojené království, Irsko, Nový Zéland, Nizozemsko, Jihoafrickou republiku, Spojené arabské emiráty, Saúdskou Arábii, Bahrajn, Omán a Ghanu |
| Komunita | Rozšíření napsaná jinými uživateli |

Kliknutím rozšíření otevřete. Otevře se v panelu vedle vaší práce.

::: tip Při nastavování začněte zde
Pokud pro vaši zemi existuje balíček, spusťte jej dříve, než začnete vytvářet daňové kódy ručně. Ušetříte čas a kategorie pro sestavy budou nastaveny správně.
:::

## Co rozšíření může dělat

Rozšíření je malá webová stránka, která pracuje s daty vaší firmy přes programové rozhraní Manageru. Jedná **vaším jménem**: vidí a může měnit jen to, k čemu má oprávnění váš vlastní uživatel. Samo si přístup rozšířit nemůže.

Znamená to také, že rozšíření může měnit vaše data. Než spustíte rozšíření, které provádí změny, vytvořte si [zálohu](/admin/backup/).

## Vlastní tlačítka

Vlastní tlačítko umístí rozšíření na určitou obrazovku, takže je máte na jedno kliknutí tam, kde je potřebujete.

Přejděte do `Settings` → `Custom Buttons` a klikněte na `New Custom Button`.

| Pole | Co zadat |
|---|---|
| `Name` | Popisek na tlačítku |
| Zdroj | Buď externí webová adresa začínající na https, nebo přímo HTML kód stránky |
| `Placement` | Obrazovka, na které se tlačítko objeví, například zobrazení prodejní faktury |

## Napište si vlastní

Pokud umíte napsat webovou stránku, umíte napsat i rozšíření. S Managerem komunikuje přes stejné rozhraní, jaké popisuje návod [API](/admin/api/). Dokumentace pro vývojáře je na [www.manager.io](https://www.manager.io/extend/).

## Starší skriptová rozšíření

Firmy, které používaly dřívější druh rozšíření, je najdou v `Settings` → `Obsolete Features`. Jsou zachována, aby staré soubory dál fungovaly, a neměla by se používat k ničemu novému.
