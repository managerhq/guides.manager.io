---
title: "Inštalácia Managera a vytvorenie firmy"
navTitle: "Inštalácia a vytvorenie firmy"
description: "Stiahnite si desktopovú verziu, nainštalujte ju, vytvorte svoju prvú firmu a zadajte jej údaje."
sourceHash: "33e4dbfb909d"
---
Tento návod používa bezplatnú desktopovú verziu. Ak používate cloudovú alebo serverovú verziu, prejdite na časť [Vytvorenie firmy](#create-a-business): od nej je všetko rovnaké.

## Stiahnutie a inštalácia

1. Otvorte stránku [www.manager.io/download](https://www.manager.io/download/).
2. Stiahnite si súbor pre svoj počítač a otvorte ho.

| Systém | Požiadavky | Súbor |
|---|---|---|
| Windows | Windows 10 (64-bitový) alebo novší | `Manager-x64.appx` |
| macOS | macOS 12 alebo novší | `Manager-arm64.dmg` pre Apple Silicon, `Manager-x64.dmg` pre Intel |
| Linux | Ubuntu 20.04, Fedora 38 alebo novšie (64-bitové) | `Manager-x86_64.AppImage` |

Na používanie nepotrebujete účet, licenčný kľúč ani pripojenie na internet.

## Vytvorenie firmy

Po spustení Managera uvidíte obrazovku `Businesses`. Je na nej zoznam všetkých firiem, ktoré v Manageri vediete. Pri prvom spustení je prázdna.

1. Kliknite na `Add Business` a potom na `Create New Business`.
2. Do poľa `Business Name` napíšte názov.
3. Kliknite na `Create New Business`.

Manager novú firmu otvorí. Na ľavej strane má pod sebou štyri karty: `Summary`, `Journal Entries`, `Reports` a `Settings`.

::: tip Jedna firma alebo viac?
„Firma“ v Manageri znamená jedno účtovníctvo. Ak vediete dva samostatné právne subjekty, vytvorte dve firmy. Ak vediete jeden subjekt s viacerými pobočkami alebo činnosťami, vytvorte jednu firmu a použite [divízie](/accountants/divisions-and-projects/).
:::

## Zadanie údajov o firme

1. Prejdite na kartu `Settings`.
2. Kliknite na `Business Details`.
3. Zadajte názov a adresu. Tlačia sa v hornej časti vašich faktúr a ďalších dokladov.
4. Ak chcete pridať logo, použite pole `Image`.
5. Kliknite na `Update`.

Pole `Address` je jedno okno, ktoré sa vytlačí tak, ako ho vyplníte. Napíšte doň všetko, čo od vás zákazníci potrebujú: poštovú adresu, telefónne číslo, e-mailovú adresu. Môže tam byť aj daňové alebo registračné číslo firmy, prípadne ho dajte do [vlastného poľa](/customize/custom-fields/) umiestneného na formulári `Business Details`.

::: note Dva názvy
Firma má dva názvy. Názov, ktorý ste napísali pri jej vytvorení, je názvom jej súboru a zobrazuje sa na obrazovke `Businesses`. Pole `Business Name` vo formulári `Business Details` určuje, čo sa tlačí na faktúrach a výkazoch. Môžu sa líšiť: krátky názov v zozname, úplné obchodné meno na dokladoch. Ak pole `Business Name` necháte prázdne, na dokladoch sa zobrazí prvý názov.
:::

## Nastavenie meny a formátov

Stále na karte `Settings`:

- `Currencies` → `Base Currency`: zadajte kód (napríklad USD), názov a symbol. Domáca mena je mena, v ktorej sú vaše výkazy. Nastavte ju skôr, než začnete zadávať transakcie.
- `Date & Number Format`: vyberte, ako sa majú zobrazovať dátumy, časy a čísla a ktorým dňom sa začína týždeň v kalendári, z ktorého vyberáte dátumy. Tieto formáty patria k tejto firme. Iná firma môže používať iné.

Ak obchodujete vo viacerých menách, prečítajte si neskôr návod [Ako funguje práca s viacerými menami](/currencies/how-it-works/). Zatiaľ ho nepotrebujete.

## Údaje sa ukladajú priebežne

Pre firmu ako celok neexistuje tlačidlo Uložiť. Vždy, keď vo formulári kliknete na `Create` alebo `Update`, zmena sa zapíše na disk.

Každá firma je jeden súbor pomenovaný podľa firmy, s príponou `.manager`. V desktopovej verzii sú tieto súbory v priečinku `Manager.io` vo vašom priečinku Dokumenty. Aby boli v bezpečí, robte si zálohy: pozrite si [Zálohovanie a obnova](/admin/backup/).

## Ďalej

- [Zorientujte sa v programe](/start/tour/)
- [Vyberte si karty](/start/tabs/)
- [Vaše prvé transakcie](/start/first-transactions/)
- [Cvičte v skúšobnej firme](/start/practice-business/)
