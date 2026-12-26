---
title: "Instalējiet Manager un izveidojiet uzņēmumu"
navTitle: "Instalēšana un uzņēmuma izveide"
description: "Lejupielādējiet darbvirsmas izdevumu, instalējiet to, izveidojiet savu pirmo uzņēmumu un ievadiet tā datus."
sourceHash: "33e4dbfb909d"
---
Šajā ceļvedī izmantots bezmaksas darbvirsmas izdevums. Ja lietojat mākoņa vai servera izdevumu, pārejiet uzreiz uz sadaļu [Izveidojiet uzņēmumu](#create-a-business): no turienes viss ir vienādi.

## Lejupielāde un instalēšana

1. Atveriet [www.manager.io/download](https://www.manager.io/download/).
2. Lejupielādējiet savam datoram paredzēto failu un atveriet to.

| Sistēma | Prasības | Fails |
|---|---|---|
| Windows | Windows 10 (64 bitu) vai jaunāka | `Manager-x64.appx` |
| macOS | macOS 12 vai jaunāka | `Manager-arm64.dmg` datoriem ar Apple Silicon, `Manager-x64.dmg` datoriem ar Intel |
| Linux | Ubuntu 20.04, Fedora 38 vai jaunāka (64 bitu) | `Manager-x86_64.AppImage` |

Lai programmu lietotu, nav vajadzīgs ne konts, ne licences atslēga, ne interneta pieslēgums.

## Izveidojiet uzņēmumu

Kad Manager tiek atvērts, jūs redzat ekrānu `Businesses`. Tajā ir uzskaitīti visi uzņēmumi, kuru grāmatvedību kārtojat programmā Manager. Pirmajā reizē saraksts ir tukšs.

1. Noklikšķiniet uz `Add Business` un pēc tam uz `Create New Business`.
2. Laukā `Business Name` ierakstiet nosaukumu.
3. Noklikšķiniet uz `Create New Business`.

Manager atver jauno uzņēmumu. Kreisajā malā tam ir četras cilnes: `Summary`, `Journal Entries`, `Reports` un `Settings`.

::: tip Viens uzņēmums vai vairāki?
„Uzņēmums” programmā Manager ir viens grāmatvedības uzskaites kopums. Ja jūs vadāt divas atsevišķas juridiskās personas, izveidojiet divus uzņēmumus. Ja jūs vadāt vienu juridisko personu ar vairākām filiālēm vai darbības veidiem, izveidojiet vienu uzņēmumu un izmantojiet [nodaļas](/accountants/divisions-and-projects/).
:::

## Ievadiet uzņēmuma datus

1. Atveriet cilni `Settings`.
2. Noklikšķiniet uz `Business Details`.
3. Ievadiet nosaukumu un adresi. Tie tiek drukāti jūsu rēķinu un citu dokumentu augšdaļā.
4. Lai pievienotu logotipu, izmantojiet lauku `Image`.
5. Noklikšķiniet uz `Update`.

`Address` ir viens lauks, un tā saturs tiek drukāts tieši tā, kā jūs to ierakstāt. Ierakstiet tajā visu, kas klientiem par jums jāzina: pasta adresi, tālruņa numuru, e-pasta adresi. Tur var ierakstīt arī nodokļu maksātāja vai uzņēmuma reģistrācijas numuru, vai arī to var ievadīt [pielāgotā laukā](/customize/custom-fields/), kas pievienots formai `Business Details`.

::: note Divi nosaukumi
Uzņēmumam ir divi nosaukumi. Nosaukums, ko ierakstījāt, to izveidojot, ir uzņēmuma faila nosaukums, un to rāda ekrāns `Businesses`. Savukārt `Business Name` sadaļā `Business Details` ir tas, kas tiek drukāts uz rēķiniem un pārskatiem. Tie var atšķirties: sarakstā īss nosaukums, dokumentos pilns uzņēmuma nosaukums. Ja lauku `Business Name` atstājat tukšu, dokumentos tiek rādīts pirmais nosaukums.
:::

## Iestatiet valūtu un formātus

Joprojām cilnē `Settings`:

- `Currencies` → `Base Currency`: ievadiet kodu (piemēram, USD), nosaukumu un simbolu. Pamatvalūta ir valūta, kurā tiek sagatavoti jūsu pārskati. Iestatiet to, pirms ievadāt darījumus.
- `Date & Number Format`: izvēlieties, kā tiek rādīti datumi, laiks un skaitļi un ar kuru dienu sākas nedēļa kalendārā, kurā izvēlaties datumus. Šie formāti attiecas tikai uz šo uzņēmumu. Citam uzņēmumam var būt citi.

Ja strādājat ar vairāk nekā vienu valūtu, vēlāk izlasiet [Vairākas valūtas](/currencies/how-it-works/). Pagaidām tas nav vajadzīgs.

## Dati tiek saglabāti darba gaitā

Pogas „Saglabāt” visam uzņēmumam kopumā nav. Ikreiz, kad formā noklikšķināt uz `Create` vai `Update`, izmaiņas tiek ierakstītas diskā.

Katrs uzņēmums ir viens fails, kura nosaukums ir uzņēmuma nosaukums ar paplašinājumu `.manager`. Darbvirsmas izdevumā šie faili atrodas mapē `Manager.io`, kas ir jūsu dokumentu mapē. Lai tos pasargātu, veidojiet dublējumus: skatiet [Dublēšana un atjaunošana](/admin/backup/).

## Tālāk

- [Iepazīstieties ar programmu](/start/tour/)
- [Izvēlieties cilnes](/start/tabs/)
- [Jūsu pirmie darījumi](/start/first-transactions/)
- [Vingrinieties testa uzņēmumā](/start/practice-business/)
