---
title: "Instaloni Manager dhe krijoni një biznes"
navTitle: "Instalimi dhe krijimi i një biznesi"
description: "Shkarkoni edicionin desktop, instalojeni, krijoni biznesin tuaj të parë dhe vendosni të dhënat e tij."
sourceHash: "33e4dbfb909d"
---
Ky udhëzues përdor edicionin desktop, i cili është falas. Nëse përdorni edicionin cloud ose server, kaloni te [Krijoni një biznes](#create-a-business): gjithçka prej aty e tutje është e njëjtë.

## Shkarkimi dhe instalimi

1. Shkoni te [www.manager.io/download](https://www.manager.io/download/).
2. Shkarkoni skedarin për kompjuterin tuaj dhe hapeni.

| Sistemi | Kërkon | Skedari |
|---|---|---|
| Windows | Windows 10 (64-bit) ose më të ri | `Manager-x64.appx` |
| macOS | macOS 12 ose më të ri | `Manager-arm64.dmg` për Apple Silicon, `Manager-x64.dmg` për Intel |
| Linux | Ubuntu 20.04, Fedora 38 ose më të ri (64-bit) | `Manager-x86_64.AppImage` |

Për ta përdorur nuk nevojitet as llogari, as çelës licence, as lidhje me internetin.

## Krijoni një biznes

Kur hapet Manager, shihni ekranin `Businesses`. Aty renditen të gjitha bizneset që mbani në Manager. Herën e parë është bosh.

1. Klikoni `Add Business`, pastaj `Create New Business`.
2. Shkruani emrin në fushën `Business Name`.
3. Klikoni `Create New Business`.

Manager hap biznesin e ri. Ai ka katër skeda në anën e majtë: `Summary`, `Journal Entries`, `Reports` dhe `Settings`.

::: tip Një biznes apo disa?
Një „biznes“ në Manager është një komplet librash kontabël. Nëse drejtoni dy subjekte juridike të ndara, krijoni dy biznese. Nëse drejtoni një subjekt me disa degë ose veprimtari, krijoni një biznes dhe përdorni [sektorët](/accountants/divisions-and-projects/).
:::

## Vendosni të dhënat e biznesit

1. Shkoni te skeda `Settings`.
2. Klikoni `Business Details`.
3. Vendosni emrin dhe adresën. Ato shtypen në krye të faturave dhe të dokumenteve të tjera.
4. Për të shtuar një logo, përdorni fushën `Image`.
5. Klikoni `Update`.

`Address` është një kuti e vetme dhe shtypet ashtu siç e shkruani. Vendosni në të gjithçka që u duhet klientëve nga ju: adresën postare, numrin e telefonit, adresën e emailit. Aty mund të vendoset edhe numri tatimor ose numri i regjistrimit të shoqërisë, ose mund ta vendosni në një [fushë të përshtatur](/customize/custom-fields/) të vendosur te `Business Details`.

::: note Dy emra
Një biznes ka dy emra. Emri që shkruat kur e krijuat është emri i skedarit të tij dhe ai që shfaqet në ekranin `Businesses`. Fusha `Business Name` te `Business Details` është ajo që shtypet në fatura dhe raporte. Ata mund të ndryshojnë: një emër i shkurtër në listë, emri i plotë tregtar në dokumente. Nëse fushën `Business Name` e lini bosh, dokumentet shfaqin emrin e parë.
:::

## Caktoni valutën dhe formatet

Ende te `Settings`:

- `Currencies` → `Base Currency`: vendosni kodin (për shembull USD), emrin dhe simbolin. Valuta bazë është valuta në të cilën janë raportet tuaja. Caktojeni përpara se të regjistroni transaksione.
- `Date & Number Format`: zgjidhni si shfaqen datat, orët dhe numrat, si dhe me cilën ditë fillon java në kalendarin nga i cili zgjidhni datat. Këto formate i përkasin këtij biznesi. Një biznes tjetër mund të përdorë të tjera.

Nëse punoni me më shumë se një valutë, lexoni më vonë [Shumë valuta](/currencies/how-it-works/). Tani për tani nuk ju duhet.

## Të dhënat ruhen ndërsa punoni

Nuk ka buton „Ruaj“ për biznesin si të tërë. Sa herë që klikoni `Create` ose `Update` në një formular, ndryshimi shkruhet në disk.

Çdo biznes është një skedar, me emrin e biznesit dhe me prapashtesën `.manager`. Në edicionin desktop këta skedarë gjenden në një dosje me emrin `Manager.io` brenda dosjes suaj Documents. Për t'i mbajtur të sigurt, bëni kopje rezervë: shihni [Kopja rezervë dhe rikthimi](/admin/backup/).

## Më tej

- [Orientohuni në program](/start/tour/)
- [Zgjidhni skedat tuaja](/start/tabs/)
- [Transaksionet tuaja të para](/start/first-transactions/)
- [Ushtrohuni në një biznes prove](/start/practice-business/)
