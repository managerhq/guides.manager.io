---
title: "Historie, aktualizace a údržba"
navTitle: "Historie a aktualizace"
description: "Zjistěte, kdo co změnil a kdy, udržujte Manager aktuální a porozumějte číslům verzí."
sourceHash: "0a3f02673854"
---
## Historie

Manager zaznamenává každou změnu provedenou ve firmě: každý vytvořený, změněný nebo smazaný záznam.

Otevřete firmu a klikněte vpravo nahoře na `History`. Potřebujete k firmě plný přístup.

| Sloupec | Ukazuje |
|---|---|
| `Timestamp` | Kdy |
| `User` | Kdo. V desktopové edici je jen jeden uživatel |
| `Description` | Který záznam |
| `Action` | Vytvoření, aktualizace nebo smazání |

Filtrovat můžete podle uživatele, typu záznamu nebo akce. Kliknutím na `View` na řádku zobrazíte hodnoty záznamu před změnou a po ní, staré hodnoty jsou přeškrtnuté.

Chcete-li vidět historii jen jednoho záznamu, otevřete ho tlačítkem `View` a klikněte na malé tlačítko `History` v dolní části obrazovky. Na otázku „kdy byla tato faktura vytvořena a kdo ji od té doby měnil?“ tak dostanete odpověď bez hledání.

Odeslání e-mailu není změnou vašeho účetnictví, takže v seznamu `History` není. Odeslané e-maily mají vlastní seznam: viz níže.

K čemu se hodí:

- **Něco se změnilo a vy nevíte proč.** Najděte záznam v seznamu `History` a zjistěte, kdo ho změnil a jak vypadal předtím.
- **Něco bylo smazáno.** `History` ukáže, co záznam obsahoval, takže ho můžete zadat znovu.
- **Změnu je třeba vrátit.** Tlačítko `Undo` v dolní části stránky historie vrátí změny, které stránka ukazuje, na předchozí hodnoty. Pokud jedna akce změnila několik záznamů, vrátí se společně. Vrácení samotné už vrátit nejde, proto si nejdřív přečtěte, co stránka uvádí.
- **Kontrola.** Majitel nebo účetní může projít, co bylo zadáno od chvíle, kdy se díval naposledy.

::: warning Než změnu vrátíte
- `Undo` se neomezuje na poslední změnu. Vrátit můžete kteroukoli položku seznamu, v libovolném pořadí.
- Funguje jen tehdy, je-li záznam stále ve stavu, v jakém ho tato změna zanechala. Pokud byl záznam od té doby změněn znovu, nestane se nic: nejdřív vraťte pozdější změnu, nebo záznam upravte ručně.
- Položka, kterou vrátíte, ze seznamu `History` zmizí.
- Záznamy na sebe navzájem odkazují. Vrátíte-li například vytvoření dlouhodobého majetku, dotkne se to nákupní faktury, kterou byl pořízen. Pokud na záznamu, který vracíte, závisejí jiné záznamy, udělejte si nejdřív [zálohu](/admin/backup/).
:::

Historie je součástí souboru firmy, takže se přenáší spolu se zálohami.

## E-maily a přílohy

Vedle tlačítka `History`:

- `Emails` uvádí každý e-mail odeslaný z firmy včetně jeho stavu.
- `Attachments` uvádí každý soubor připojený k jakémukoli záznamu, jakmile existuje aspoň jeden.

## Aktualizace Manageru

Manager se neustále vylepšuje a nové verze vycházejí často. Nepotřebujete každou z nich. Aktualizujte, když vydání obsahuje něco, co chcete, nebo jednou za měsíc či dva, abyste zůstali v obraze.

### Čísla verzí

Číslo verze tvoří datum a číslo sestavení: `26.5.15.3605` je verze vydaná 15. května 2026. Seznam vydání s popisem změn v každém z nich je na [www.manager.io/releases](https://www.manager.io/releases/).

Verze, kterou používáte, je uvedena šedě v dolní části každé obrazovky. V desktopové edici ji najdete také v nabídce `Help` → `About`. Uveďte ji, když žádáte o pomoc.

### Desktopová edice

1. Udělejte [zálohu](/admin/backup/) každé firmy.
2. Stáhněte si aktuální verzi z [www.manager.io/download](https://www.manager.io/download/).
3. Nainstalujte ji přes starou. Nic předtím neodinstalovávejte. V systému macOS přetáhněte nový Manager do složky Aplikace a nechte ho nahradit starou kopii.

Instalace se vašich dat nedotkne. Každá firma se automaticky převede na aktuální verzi, když ji poprvé otevřete.

### Serverová edice

Viz [Serverová edice](/admin/server-edition/).

### Cloudová edice

Vždy běží v nejnovější verzi. Nemusíte dělat nic.

::: warning Zpět se vrátit nedá
Jakmile firmu otevře novější verze, starší verze ji už neotevře. Záleží na tom, když jsou ve hře dva počítače: pokud váš účetní aktualizuje a pošle vám firmu zpět, musíte aktualizovat i vy, než ji budete moci importovat. Cloudová edice má vždy nejnovější verzi, proto svou desktopovou edici aktualizujte dřív, než importujete zálohu pořízenou z cloudu.

Pokud se někdy musíte vrátit ke starší verzi, jediná cesta je obnovit zálohu vytvořenou před aktualizací.
:::

## Jazyk a vzhled

- Přepínač jazyka na horní liště mění jazyk obrazovek Manageru pro vás. Nemění vaše data ani to, co se tiskne vašimi vlastními slovy. Manager je k dispozici asi v sedmdesáti jazycích.
- Přepínač tmavého režimu je hned vedle.

### Co změna jazyka přeloží a co ne

Manager překládá svá vlastní slova: názvy karet, popisky polí, tlačítka, názvy sestav a názvy vestavěných účtů. Nepřekládá nic z toho, co jste napsali vy: účty a skupiny, které jste vytvořili, názvy položek, popisy, názvy vlastních polí, patičky.

Vestavěné popisky na tištěných dokladech se řídí jazykem, ve kterém v tu chvíli pracujete. Chcete-li pro jednoho zákazníka vystavit fakturu ve francouzštině, přepněte na francouzštinu, otevřete fakturu, vytiskněte ji nebo odešlete e-mailem a pak přepněte zpět.

Pokud pracujete ve dvou jazycích:

- Své vlastní účty pojmenujte v obou, například „Donaciones | Donations“. Vestavěné účty se přeloží za vás.
- Popisy, platební podmínky a patičky pište v jazyce člověka, který bude doklad číst.
- Přepínejte tam a zpět a prohlédněte si své doklady v každém jazyce, než nějaký odešlete.

V arabštině, divehi, hebrejštině, kurdštině, paštštině, perštině a urdštině se celá obrazovka i vaše doklady zobrazují zprava doleva.

## Uvolnění místa na disku

Na obrazovce `Businesses` je u každé firmy uvedena velikost jejího souboru. Kliknutím na velikost se dostanete k funkci `Vacuum`, která soubor znovu sestaví a uvolní místo, jež zůstalo po smazaných záznamech. Je potřeba jen zřídka.

## Datum uzamčení

Jak zabránit změnám v uzavřených obdobích, viz [Datum uzamčení](/accountants/lock-date/).
