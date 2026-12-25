---
title: "Presun firmy a miesto, kde sú uložené vaše údaje"
navTitle: "Presun firmy"
description: "Kde Manager ukladá vaše údaje, ako presunúť firmu na iný počítač alebo do inej verzie programu a ako ju zdieľať s účtovníkom."
sourceHash: "5a6219c20207"
---
## Kde sú vaše údaje

Každá firma je jeden súbor s príponou `.manager`, pomenovaný podľa firmy. Desktopová, serverová aj cloudová verzia používajú rovnaký formát.

V desktopovej a serverovej verzii sú súbory v **dátovom priečinku**. Predvolene je to priečinok s názvom `Manager.io` vo vašom priečinku Dokumenty.

| V dátovom priečinku | Obsahuje |
|---|---|
| ``Businesses`` | Jeden súbor `.manager` za každú firmu |
| ``Blobs``, ``Packs`` | Obsah príloh |
| ``Trash`` | Firmy, ktoré ste odstránili |
| ``Users`` | Používateľské účty (serverová verzia) |

Obrazovka `Businesses` pri každom otvorení zobrazí súbory `.manager`, ktoré nájde v priečinku ``Businesses``. V samotnom programe sa z vášho účtovníctva neukladá nič.

Inštalácie zo starších verzií môžu mať údaje uložené v priečinku údajov aplikácií vášho systému. Manager tento priečinok používa ďalej, ak v ňom nájde vaše firmy.

### Zmena dátového priečinka (desktop)

Použite ponuku: `File` → `Change Data Folder...`. Vyberte priečinok a reštartujte Manager. Voľba `File` → `Reset Data Folder` vráti predvolený priečinok.

Zmena priečinka vaše súbory nepresunie. Obsah starého priečinka skopírujte do nového sami, kým je Manager zatvorený.

Dôvody na zmenu: chcete mať údaje na inom disku alebo v priečinku synchronizovanom cloudovým úložiskom.

::: warning Vždy len jeden počítač
Synchronizáciou dátového priečinka získate kópiu na inom mieste. Manager sa tým nestane viacpoužívateľským. Nikdy neotvárajte tú istú firmu na dvoch počítačoch naraz: vzniknú konfliktné kópie. Ak má pracovať viac ľudí súčasne, použite serverovú alebo cloudovú verziu.
:::

## Presun firmy na iný počítač

1. Na starom počítači: otvorte firmu, kliknite na tlačidlo `Backup`, zaškrtnite možnosť `Attachments`, ak prílohy používate, a súbor uložte.
2. Preneste súbor na nový počítač.
3. Na novom počítači: nainštalujte Manager, potom kliknite na `Add Business` → `Import Business` a vyberte súbor.

Funguje to medzi systémami Windows, macOS a Linux.

Manager na novom počítači musí byť v rovnakej alebo novšej verzii. Ak si nie ste istí, nainštalujte tam najprv najnovšiu verziu.

## Presun medzi desktopovou, serverovou a cloudovou verziou

Tie isté dva kroky presunú firmu medzi desktopovou, serverovou a cloudovou verziou ktorýmkoľvek smerom:

1. `Backup` tam, kde firma je teraz.
2. `Add Business` → `Import Business` tam, kde má byť.

| Odkiaľ → kam | Poznámky |
|---|---|
| Desktop → cloud alebo server | Potom pridajte používateľov pre svoj tím. Desktopovú kópiu prestaňte používať alebo ju odstráňte, aby nikto nezadával údaje na nesprávnom mieste |
| Cloud alebo server → desktop | Používateľské účty nie sú súčasťou súboru firmy a desktopová verzia nemá prihlasovanie |
| Server → cloud alebo jeden server → druhý | Používateľské účty sa neprenášajú: vytvorte ich znova. Povolenia nastavené pre jednotlivé používateľské mená sú uložené vo firme, takže začnú znova platiť, len čo firmu dostane používateľ s rovnakým používateľským menom |

## Spolupráca s účtovníkom

| Usporiadanie | Ako |
|---|---|
| Obaja používate desktopovú verziu | Pošlite zálohu. Váš účtovník ju importuje, pracuje a pošle vám späť zálohu, ktorú importujete vy. **Počas tohto času smie údaje zadávať iba jeden z vás**, pretože dve kópie sa nedajú zlúčiť |
| Používate cloud alebo server | Pridajte svojho účtovníka ako používateľa. Obaja pracujete v tej istej firme, pokojne aj súčasne |
| Váš účtovník sa potrebuje iba pozrieť | Pošlite zálohu. Účtovník ju importuje, skontroluje a pošle vám zoznam zmien, ktoré treba urobiť |

Účtovníka, ktorý pozná Manager, nájdete v adresári na [www.manager.io](https://www.manager.io/accountants/).

## Kópia firmy

Ak chcete vyskúšať niečo riskantné alebo založiť novú firmu s rovnakým nastavením, aké má existujúca:

1. Urobte si zálohu.
2. Importujte ju. Pribudne ako druhá firma s číslom za názvom.
3. Premenujte ju: otvorte ju a kliknite na tlačidlo `Rename` vedľa názvu hore.

V časti `Extensions` je aj nástroj na kopírovanie nastavení, bez transakcií, z jednej firmy do druhej.

## Premenovanie firmy

Otvorte ju a kliknite na tlačidlo `Rename` vedľa jej názvu. Premenuje sa aj súbor na disku.

Zmení sa tým iba názov v zozname `Businesses`. Názov, ktorý sa tlačí na faktúrach a výkazoch, je pole `Business Name` v časti `Settings` → `Business Details` a meníte ho tam. Ani jedna z týchto zmien sa nedotkne vašich účtovných údajov ani záloh, ktoré ste vytvorili skôr.

## Súbor, ktorý sa nedá otvoriť

| Hlásenie | Význam | Čo robiť |
|---|---|---|
| Vyžaduje sa novšia verzia | Súbor naposledy uložil novší Manager než ten, ktorý používate | Aktualizujte Manager |
| Databáza je poškodená | Súbor je poškodený, zvyčajne pre problém s diskom alebo prerušenú synchronizáciu | Obnovte svoju poslednú zálohu. Hlásenie vysvetľuje aj postup obnovy pre technicky zdatných používateľov |
