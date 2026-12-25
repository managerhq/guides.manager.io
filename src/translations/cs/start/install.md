---
title: "Instalace Manageru a vytvoření firmy"
navTitle: "Instalace a vytvoření firmy"
description: "Stáhněte si desktopovou edici, nainstalujte ji, vytvořte svou první firmu a zadejte její údaje."
sourceHash: "33e4dbfb909d"
---
Tento návod používá bezplatnou desktopovou edici. Pokud používáte cloudovou nebo serverovou edici, přejděte rovnou na část [Vytvořte firmu](#create-a-business): odtud dál je vše stejné.

## Stáhněte a nainstalujte

1. Přejděte na [www.manager.io/download](https://www.manager.io/download/).
2. Stáhněte soubor pro svůj počítač a otevřete ho.

| Systém | Požadavky | Soubor |
|---|---|---|
| Windows | Windows 10 (64bitový) nebo novější | `Manager-x64.appx` |
| macOS | macOS 12 nebo novější | `Manager-arm64.dmg` pro Apple Silicon, `Manager-x64.dmg` pro Intel |
| Linux | Ubuntu 20.04, Fedora 38 nebo novější (64bitový) | `Manager-x86_64.AppImage` |

K používání není potřeba žádný účet, licenční klíč ani připojení k internetu.

## Vytvořte firmu

Po spuštění Manageru uvidíte obrazovku `Businesses`. Je na ní seznam všech firem, které v Manageru vedete. Napoprvé je prázdná.

1. Klikněte na `Add Business` a potom na `Create New Business`.
2. Do pole `Business Name` napište název.
3. Klikněte na `Create New Business`.

Manager novou firmu otevře. Po levé straně má čtyři karty: `Summary`, `Journal Entries`, `Reports` a `Settings`.

::: tip Jedna firma, nebo několik?
„Firma“ v Manageru znamená jedno účetnictví. Pokud provozujete dva samostatné právní subjekty, vytvořte dvě firmy. Pokud provozujete jeden subjekt s několika pobočkami nebo činnostmi, vytvořte jednu firmu a použijte [divize](/accountants/divisions-and-projects/).
:::

## Zadejte údaje o firmě

1. Přejděte na kartu `Settings`.
2. Klikněte na `Business Details`.
3. Zadejte název a adresu. Tisknou se v záhlaví vašich faktur a dalších dokladů.
4. Chcete-li přidat logo, použijte pole `Image`.
5. Klikněte na `Update`.

Pole `Address` je jedno okno a jeho obsah se vytiskne tak, jak ho napíšete. Uveďte v něm vše, co od vás zákazníci potřebují: poštovní adresu, telefonní číslo, e-mailovou adresu. Může tam být i daňové identifikační číslo nebo identifikační číslo firmy, případně je můžete uvést ve [vlastním poli](/customize/custom-fields/) umístěném na formuláři `Business Details`.

::: note Dva názvy
Firma má dva názvy. Název, který jste napsali při jejím vytvoření, je názvem jejího souboru a zobrazuje se na obrazovce `Businesses`. Pole `Business Name` v části `Business Details` obsahuje název, který se tiskne na faktury a sestavy. Mohou se lišit: v seznamu krátký název, na dokladech celý obchodní název. Pokud pole `Business Name` necháte prázdné, na dokladech se objeví první název.
:::

## Nastavte měnu a formáty

Stále na kartě `Settings`:

- `Currencies` → `Base Currency`: zadejte kód (například USD), název a symbol. Základní měna je měna, ve které jsou vaše sestavy. Nastavte ji dříve, než začnete zadávat transakce.
- `Date & Number Format`: zvolte, jak se zobrazují data, časy a čísla a kterým dnem začíná týden v kalendáři, ze kterého vybíráte data. Tyto formáty patří k této firmě. Jiná firma může používat jiné.

Pokud obchodujete ve více měnách, přečtěte si později návod [Jak funguje práce s více měnami](/currencies/how-it-works/). Zatím ho nepotřebujete.

## Data se ukládají průběžně

Pro firmu jako celek neexistuje žádné tlačítko Uložit. Pokaždé, když na formuláři kliknete na `Create` nebo `Update`, změna se zapíše na disk.

Každá firma je jeden soubor pojmenovaný podle firmy s příponou `.manager`. V desktopové edici jsou tyto soubory ve složce `Manager.io` uvnitř vaší složky Dokumenty. Abyste o ně nepřišli, zálohujte je: viz [Zálohování a obnova](/admin/backup/).

## Další kroky

- [Zorientujte se v programu](/start/tour/)
- [Vyberte si karty](/start/tabs/)
- [Vaše první transakce](/start/first-transactions/)
- [Cvičte ve zkušební firmě](/start/practice-business/)
