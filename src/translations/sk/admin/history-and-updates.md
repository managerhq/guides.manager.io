---
title: "História, aktualizácie a údržba"
navTitle: "História a aktualizácie"
description: "Zistite, kto čo zmenil a kedy, udržiavajte Manager aktuálny a porozumejte číslam verzií."
sourceHash: "0a3f02673854"
---
## História

Manager zaznamenáva každú zmenu vykonanú vo firme: každý vytvorený, zmenený alebo vymazaný záznam.

Otvorte firmu a kliknite vpravo hore na tlačidlo `History`. Potrebujete plný prístup k firme.

| Stĺpec | Ukazuje |
|---|---|
| `Timestamp` | Kedy |
| `User` | Kto. V desktopovej verzii je jeden používateľ |
| `Description` | Ktorý záznam |
| `Action` | Vytvorenie, aktualizácia alebo vymazanie |

Filtrujte podľa používateľa, typu záznamu alebo akcie. Kliknutím na tlačidlo `View` v riadku zobrazíte hodnoty záznamu pred zmenou a po nej, pričom staré hodnoty sú prečiarknuté.

Ak chcete vidieť históriu iba jedného záznamu, otvorte ho tlačidlom `View` a kliknite na malé tlačidlo `History` v dolnej časti obrazovky. Bez hľadania tak dostanete odpoveď na otázku „kedy bola táto faktúra vytvorená a kto ju odvtedy zmenil?“.

Odoslanie e-mailu nie je zmenou vo vašom účtovníctve, takže sa v zozname `History` nenachádza. Odoslané e-maily majú vlastný zoznam: pozrite nižšie.

Na čo sa hodí:

- **Niečo sa zmenilo a neviete prečo.** Nájdite záznam v zozname `History` a pozrite sa, kto ho zmenil a ako vyzeral predtým.
- **Niečo bolo vymazané.** Zoznam `History` ukazuje, čo záznam obsahoval, takže ho môžete zadať znova.
- **Zmenu treba vrátiť.** Tlačidlo `Undo` v dolnej časti stránky histórie vráti zmeny, ktoré sú na nej zobrazené, na predchádzajúce hodnoty. Ak jedna akcia zmenila viac záznamov, vrátia sa spoločne. Samotné vrátenie sa už vrátiť nedá, preto si najprv prečítajte, čo stránka uvádza.
- **Kontrola.** Majiteľ alebo účtovník si môže prejsť, čo bolo zadané od chvíle, keď sa pozeral naposledy.

::: warning Skôr než zmenu vrátite
- Tlačidlo `Undo` nie je obmedzené na poslednú zmenu. Vrátiť môžete ktorýkoľvek záznam v zozname v ľubovoľnom poradí.
- Funguje iba vtedy, ak je záznam stále v stave, v akom ho daná zmena zanechala. Ak bol záznam odvtedy zmenený znova, nestane sa nič: najprv vráťte neskoršiu zmenu alebo záznam upravte ručne.
- Položka, ktorú vrátite, zo zoznamu `History` zmizne.
- Záznamy na seba navzájom odkazujú. Ak napríklad vrátite vytvorenie dlhodobého majetku, ovplyvní to nákupnú faktúru, ktorou bol kúpený. Ak od záznamu, ktorý vraciate, závisia iné záznamy, urobte si najprv [zálohu](/admin/backup/).
:::

História je súčasťou súboru firmy, takže sa prenáša spolu so zálohami.

## E-maily a prílohy

Vedľa tlačidla `History`:

- `Emails` uvádza každý e-mail odoslaný z firmy spolu s jeho stavom.
- `Attachments` uvádza každý súbor priložený k akémukoľvek záznamu, len čo existuje aspoň jeden.

## Aktualizácia Managera

Manager sa neustále zlepšuje a nové verzie vychádzajú často. Nepotrebujete každú z nich. Aktualizujte vtedy, keď vydanie obsahuje niečo, čo chcete, alebo raz za mesiac či dva, aby ste zostali aktuálni.

### Čísla verzií

Číslo verzie tvorí dátum a číslo zostavenia: `26.5.15.3605` je verzia vydaná 15. mája 2026. Zoznam vydaní s tým, čo sa v každom zmenilo, je na [www.manager.io/releases](https://www.manager.io/releases/).

Verzia, ktorú používate, je zobrazená sivým písmom v dolnej časti každej obrazovky. V desktopovej verzii ju nájdete aj v ponuke `Help` → `About`. Uveďte ju, keď žiadate o pomoc.

### Desktopová verzia

1. Urobte si [zálohu](/admin/backup/) každej firmy.
2. Stiahnite si aktuálnu verziu z [www.manager.io/download](https://www.manager.io/download/).
3. Nainštalujte ju cez starú. Nič predtým neodinštalujte. V systéme macOS presuňte nový Manager do priečinka Applications a nechajte ho nahradiť starú kópiu.

Inštalácia sa vašich údajov nedotkne. Každá firma sa automaticky aktualizuje, keď ju prvý raz otvoríte.

### Serverová verzia

Pozrite si [Serverová verzia](/admin/server-edition/).

### Cloudová verzia

Vždy beží na najnovšej verzii. Netreba robiť nič.

::: warning Späť sa vrátiť nedá
Len čo firmu otvorí novšia verzia, staršia verzia ju už neotvorí. Je to dôležité, keď sú v hre dva počítače: ak váš účtovník aktualizuje a pošle vám firmu späť, musíte aktualizovať aj vy, skôr než ju budete môcť importovať. Cloudová verzia je vždy na najnovšej verzii, preto svoju desktopovú verziu aktualizujte predtým, než importujete zálohu vytvorenú v cloude.

Ak sa niekedy budete musieť vrátiť k staršej verzii, jediný spôsob je obnoviť zálohu vytvorenú pred aktualizáciou.
:::

## Jazyk a vzhľad

- Prepínač jazyka na hornej lište mení jazyk obrazoviek Managera pre vás. Nemení vaše údaje ani to, čo sa tlačí vašimi vlastnými slovami. Manager je dostupný približne v sedemdesiatich jazykoch.
- Prepínač tmavého režimu je hneď vedľa.

### Čo zmena jazyka preloží a čo nie

Manager prekladá svoje vlastné slová: názvy kariet, označenia polí, tlačidlá, názvy výkazov a názvy vstavaných účtov. Neprekladá nič, čo ste napísali vy: účty a skupiny, ktoré ste vytvorili, názvy položiek, popisy, názvy vlastných polí, päty.

Vstavané označenia na tlačených dokladoch sa riadia jazykom, v ktorom práve pracujete. Ak chcete pre jedného zákazníka vyhotoviť faktúru vo francúzštine, prepnite na francúzštinu, otvorte faktúru a vytlačte ju alebo odošlite e-mailom, potom prepnite späť.

Ak pracujete v dvoch jazykoch:

- Vlastné účty pomenujte v oboch, napríklad „Donaciones | Donations“. Vstavané účty sa preložia za vás.
- Popisy, platobné podmienky a päty píšte v jazyku človeka, ktorý bude doklad čítať.
- Prepínajte medzi jazykmi a pozrite si svoje doklady v každom z nich, skôr než niektorý odošlete.

Pri arabčine, divehi, hebrejčine, kurdčine, paštčine, perzštine alebo urdčine sa celá obrazovka aj vaše doklady zobrazujú sprava doľava.

## Uvoľnenie miesta na disku

Na obrazovke `Businesses` sa pri každej firme zobrazuje veľkosť jej súboru. Kliknutím na veľkosť sa dostanete k funkcii `Vacuum`, ktorá súbor nanovo zostaví a uvoľní miesto, ktoré zostalo po vymazaných záznamoch. Je potrebná len zriedka.

## Dátum uzamknutia

Ako zabrániť zmenám v uzavretých obdobiach, sa dozviete v návode [Dátum uzamknutia](/accountants/lock-date/).
