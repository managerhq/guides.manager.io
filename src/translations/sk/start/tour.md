---
title: "Zorientujte sa v programe"
description: "Časti obrazovky a tlačidlá, ktoré fungujú na každej karte rovnako."
sourceHash: "026399421cb0"
---
Manager vyzerá na každej obrazovke rovnako. Keď viete, ako funguje jedna karta, poznáte všetky.

## Obrazovka Firmy

Toto je prvá obrazovka. Je na nej zoznam vašich firiem. Kliknutím na názov firmu otvoríte.

V hornej časti:

| Položka | Na čo slúži |
|---|---|
| `Businesses` | Späť na zoznam firiem |
| `Users` | Ľudia, ktorí sa môžu prihlásiť (serverová a cloudová verzia) |
| `Extensions` | Doplnky vrátane daňových nastavení pre jednotlivé krajiny |
| `Support` | Kde získate pomoc |

Na hornej lište je aj prepínač jazyka a prepínač tmavého režimu. V serverovej a cloudovej verzii je na nej vaše meno a `Logout`.

## Vnútri firmy

| Časť obrazovky | Čo obsahuje |
|---|---|
| Vľavo hore | Názov firmy s tlačidlom `Rename` |
| Vpravo hore | `Backup`, `History`, `Emails` a `Attachments`, keď nejaké máte |
| Ľavá strana | Karty. Číslo vedľa karty hovorí, koľko záznamov obsahuje |
| Pod kartami | `Customize`, ktorým sa karty zapínajú a vypínajú |
| Pravá strana | Karta, na ktorej práve pracujete |
| Spodok každej obrazovky | Číslo verzie Managera, ktorú používate, sivým písmom |

Na riadku nad kartou, na ktorej pracujete, sú dve malé ikony:

| Ikona | Čo robí |
|---|---|
| Tri čiarky | Zmenší karty vľavo na ikony, aby na malej obrazovke zostalo viac miesta. Keď na ikonu ukážete myšou, zobrazí sa názov karty. Ďalším kliknutím na čiarky názvy vrátite |
| Maska | Rozmaže čísla na karte `Summary` a v zoznamoch pre prípad, že vám niekto vidí na obrazovku: zákazník pri pulte, návšteva pri stole. Pás s upozornením oznamuje `Obscure mode is on. Financial figures are concealed.` Keď na číslo ukážete myšou, prečítate si len to jedno. Formuláre, zobrazenia dokladov a výkazy sa nerozmazávajú |

Obe voľby si pamätá váš prehliadač, neukladajú sa do firmy.

## Karta je zoznam

Kliknite na niektorú kartu, napríklad `Customers`, a zobrazí sa zoznam. Každý zoznam funguje rovnako.

| Ovládací prvok | Kde | Čo robí |
|---|---|---|
| `New Customer`, `New Receipt`, … | Vpravo hore, modré | Otvorí prázdny formulár na pridanie záznamu |
| `Search` | Vpravo hore | Skryje riadky, ktoré neobsahujú to, čo napíšete |
| `Edit` | Na začiatku každého riadka | Otvorí formulár na zmenu záznamu |
| `View` | Na začiatku každého riadka | Zobrazí hotový doklad pripravený na tlač alebo odoslanie e-mailom |
| Hlavičky stĺpcov | Vrch zoznamu | Kliknutím zoznam zoradíte |
| Čísla modrou farbou | V zozname | Kliknutím zistíte, z čoho sa skladajú |
| `Edit columns` | Vpravo dole | Vyberiete, ktoré stĺpce zoznam zobrazuje a v akom poradí |
| `Form Defaults` | Vpravo dole | Nastavíte hodnoty, s ktorými majú nové záznamy začínať |
| `Batch Operations` | Vpravo dole | Vytvoríte, zmeníte alebo vymažete mnoho záznamov naraz |
| `Copy to clipboard` | Vpravo dole | Skopírujete zoznam, aby ste ho mohli vložiť do tabuľkového procesora |

Posledné štyri opisuje návod [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Formulár vytvára alebo mení záznam

Formuláre majú polia zhora nadol a tlačidlá naspodku.

| Tlačidlo | Čo robí |
|---|---|
| `Create` | Uloží nový záznam |
| `Create & add another` | Uloží ho a otvorí prázdny formulár pre ďalší |
| `Update` | Uloží zmeny v existujúcom zázname |
| `Delete` | Odstráni záznam. Manager sa najprv opýta `Are you sure?` |

Čo je dobré o formulároch vedieť:

- **Zaškrtávacie políčka odkrývajú ďalšie polia.** Mnohé voliteľné funkcie sú zaškrtávacie políčko. Zaškrtnite ho a zobrazia sa polia danej funkcie. Ak neviete nájsť pole opísané v návode, hľadajte zaškrtávacie políčko s týmto názvom.
- **Polia sa zobrazujú, len keď sa dajú použiť.** Pole `Tax Code` sa zobrazí až po tom, čo vytvoríte daňový kód. Pole `Currency` sa zobrazí až po tom, čo pridáte cudziu menu. Pole `Division` sa zobrazí až po tom, čo vytvoríte divíziu.
- **Riadky.** Doklady, ako sú faktúry, majú riadky. Ďalší pridáte kliknutím na `Add line`.
- **Nemožno vymazať nič, čo sa používa.** Ak sa pokúsite vymazať zákazníka, ktorý má faktúry, Manager to odmietne a faktúry vypíše.

## Zobrazenie ukazuje hotový doklad

Kliknutím na `View` v riadku uvidíte doklad tak, ako ho uvidí váš zákazník. Tlačidlá v hornej časti:

| Tlačidlo | Čo robí |
|---|---|
| `Edit` | Späť do formulára |
| `Clone` | Začne nový doklad rovnakého druhu s rovnakým obsahom |
| `Copy to` | Začne z tohto dokladu doklad iného druhu. Napríklad z predajnej ponuky sa stane predajná objednávka a potom predajná faktúra |
| `Print` | Vytlačí ho |
| `PDF` | Stiahne ho ako súbor PDF |
| `Email` | Odošle ho e-mailom ako PDF. Zobrazuje sa po nastavení [e-mailu](/customize/email/) |

Manager necháva doklad taký jednoduchý, aké sú údaje, ktoré ste zadali. Stĺpec, ktorý nepoužíva žiadny riadok, sa vynechá: faktúra, ktorej riadky nemajú vyplnené pole `Qty`, sa vytlačí bez stĺpcov množstva a jednotkovej ceny.

K ľubovoľnému záznamu môžete z obrazovky jeho zobrazenia priložiť súbory, napríklad sken faktúry od dodávateľa. Malé tlačidlo `History` naspodku zobrazenia vypíše všetky zmeny vykonané v danom zázname. Pozrite si [História](/admin/history-and-updates/).

## Modré čísla sú odkazy

Takmer na každý súčet v Manageri sa dá kliknúť. Na karte `Summary` kliknite na zostatok a uvidíte transakcie, ktoré ho tvoria. Na karte `Customers` kliknite pri zákazníkovi na číslo v stĺpci `Accounts receivable` a uvidíte jeho faktúry a platby. Hovorí sa tomu rozkliknutie do detailu a je to najrýchlejší spôsob, ako odpovedať na otázku „odkiaľ sa toto číslo vzalo?“.

## Nastavenia

Karta `Settings` je sada dlaždíc v abecednom poradí. Tie, ktoré už používate, sú hore. Tie, ktoré ste ešte nepoužili, sú stlmené a pod čiarou. Niektoré dlaždice sa objavia až po zapnutí karty, ku ktorej patria: napríklad `Inventory Kits` potrebujú kartu `Inventory Items`. Celý zoznam je v návode [Všetky nastavenia](/reference/settings/).

## Kde hľadať pomoc

- Prehľadajte tieto návody pomocou poľa v hornej časti tejto stránky.
- Opýtajte sa na [fóre](https://forum.manager.io).
