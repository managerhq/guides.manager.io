---
title: "Namestite Manager in ustvarite podjetje"
navTitle: "Namestitev in novo podjetje"
description: "Prenesite namizno izdajo, jo namestite, ustvarite svoje prvo podjetje in vnesite njegove podatke."
sourceHash: "33e4dbfb909d"
---
Ta vodnik uporablja brezplačno namizno izdajo. Če uporabljate oblačno ali strežniško izdajo, preskočite na [Ustvarite podjetje](#create-a-business): od tam naprej je vse enako.

## Prenos in namestitev

1. Pojdite na [www.manager.io/download](https://www.manager.io/download/).
2. Prenesite datoteko za svoj računalnik in jo odprite.

| Sistem | Zahteve | Datoteka |
|---|---|---|
| Windows | Windows 10 (64-bitni) ali novejši | `Manager-x64.appx` |
| macOS | macOS 12 ali novejši | `Manager-arm64.dmg` za Apple Silicon, `Manager-x64.dmg` za Intel |
| Linux | Ubuntu 20.04, Fedora 38 ali novejši (64-bitni) | `Manager-x86_64.AppImage` |

Za uporabo ne potrebujete ne računa, ne licenčnega ključa, ne internetne povezave.

## Ustvarite podjetje

Ko se Manager odpre, vidite zaslon `Businesses`. Na njem so našteta vsa podjetja, ki jih vodite v Managerju. Prvič je prazen.

1. Kliknite `Add Business`, nato `Create New Business`.
2. V polje `Business Name` vpišite ime.
3. Kliknite `Create New Business`.

Manager odpre novo podjetje. Ob levem robu ima štiri zavihke: `Summary`, `Journal Entries`, `Reports` in `Settings`.

::: tip Eno podjetje ali več?
»Podjetje« (na zaslonu piše »podjem«) v Managerju pomeni ene poslovne knjige. Če vodite dve ločeni pravni osebi, ustvarite dve podjetji. Če vodite eno pravno osebo z več poslovalnicami ali dejavnostmi, ustvarite eno podjetje in uporabite [oddelke](/accountants/divisions-and-projects/).
:::

## Vnesite podatke o podjetju

1. Pojdite na zavihek `Settings`.
2. Kliknite `Business Details`.
3. Vnesite ime in naslov. Natisnjena sta na vrhu vaših računov in drugih dokumentov.
4. Logotip dodate v polju `Image`.
5. Kliknite `Update`.

`Address` je eno samo polje in natisne se točno tako, kot ga izpolnite. Vanj vpišite vse, kar stranke potrebujejo od vas: poštni naslov, telefonsko številko, elektronski naslov. Tja lahko vpišete tudi davčno ali matično številko, lahko pa zanjo uporabite [nastavljivo polje](/customize/custom-fields/), ki ga postavite na `Business Details`.

::: note Dve imeni
Podjetje ima dve imeni. Ime, ki ste ga vpisali, ko ste podjetje ustvarili, je ime njegove datoteke in tisto, kar kaže zaslon `Businesses`. `Business Name` v razdelku `Business Details` pa je ime, ki se natisne na računih in poročilih. Imeni se lahko razlikujeta: kratko ime na seznamu, polna firma na dokumentih. Če pustite polje `Business Name` prazno, je na dokumentih prvo ime.
:::

## Nastavite valuto in zapise

Še vedno v zavihku `Settings`:

- `Currencies` → `Base Currency`: vnesite kodo (na primer USD), ime in simbol. Valuta poslovanja je valuta, v kateri so vaša poročila. Nastavite jo, preden začnete vnašati transakcije.
- `Date & Number Format`: izberite, kako se prikazujejo datumi, ure in števila ter s katerim dnem se začne teden v koledarju, v katerem izbirate datume. Ti zapisi veljajo za to podjetje. Drugo podjetje ima lahko drugačne.

Če poslujete v več valutah, pozneje preberite [Kako deluje večvalutno poslovanje](/currencies/how-it-works/). Zdaj tega še ne potrebujete.

## Podatki se shranjujejo sproti

Gumba »Shrani« za celotno podjetje ni. Vsakič, ko na obrazcu kliknete `Create` ali `Update`, se sprememba zapiše na disk.

Vsako podjetje je ena datoteka z imenom podjetja in končnico `.manager`. V namizni izdaji so te datoteke v mapi `Manager.io` v vaši mapi Dokumenti. Da bodo na varnem, delajte varnostne kopije: glejte [Varnostno kopiranje in obnovitev](/admin/backup/).

## Naprej

- [Spoznajte program](/start/tour/)
- [Izberite svoje zavihke](/start/tabs/)
- [Vaše prve transakcije](/start/first-transactions/)
- [Vadite v poskusnem podjetju](/start/practice-business/)
