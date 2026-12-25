---
title: "Zhvendosja e një biznesi dhe vendi ku ruhen të dhënat tuaja"
navTitle: "Zhvendosja e një biznesi"
description: "Ku i ruan Manager të dhënat tuaja, si zhvendoset një biznes në një kompjuter tjetër ose në një edicion tjetër dhe si ndahet me kontabilistin tuaj."
sourceHash: "5a6219c20207"
---
## Ku janë të dhënat tuaja

Çdo biznes është një skedar me prapashtesën `.manager`, që mban emrin e biznesit. Të gjitha edicionet përdorin të njëjtin format.

Në edicionin desktop dhe në edicionin server skedarët gjenden në një **dosje të dhënash**. Si parazgjedhje, ajo është një dosje me emrin `Manager.io` brenda dosjes suaj Documents.

| Brenda dosjes së të dhënave | Përmban |
|---|---|
| ``Businesses`` | Një skedar `.manager` për çdo biznes |
| ``Blobs``, ``Packs`` | Përmbajtjen e bashkëngjitjeve |
| ``Trash`` | Bizneset që keni hequr |
| ``Users`` | Llogaritë e përdoruesve (edicioni server) |

Ekrani `Businesses` rendit skedarët `.manager` që gjen në dosjen ``Businesses`` sa herë që hapet. Asgjë nga librat tuaj kontabël nuk ruhet në vetë programin.

Instalimet nga versione më të hershme mund t'i mbajnë të dhënat në dosjen e të dhënave të aplikacioneve të sistemit tuaj. Manager vazhdon ta përdorë atë dosje, nëse i gjen aty bizneset tuaja.

### Ndryshoni dosjen e të dhënave (desktop)

Përdorni menynë: `File` → `Change Data Folder...`. Zgjidhni dosjen dhe rinisni Manager. `File` → `Reset Data Folder` kthen dosjen e parazgjedhur.

Ndryshimi i dosjes nuk i zhvendos skedarët tuaj. Kopjojeni vetë përmbajtjen e dosjes së vjetër te e reja, me Manager të mbyllur.

Arsye për ta ndryshuar: për t'i vendosur të dhënat në një disk tjetër, ose brenda një dosjeje që sinkronizohet nga një shërbim ruajtjeje në cloud.

::: warning Një kompjuter në një kohë
Sinkronizimi i dosjes së të dhënave ju jep një kopje diku tjetër. Ai nuk e bën Manager program për shumë përdorues. Mos e hapni kurrë të njëjtin biznes në dy kompjuterë njëkohësisht: do të përfundoni me kopje që bien ndesh me njëra-tjetrën. Që disa njerëz të punojnë në të njëjtën kohë, përdorni edicionin server ose cloud.
:::

## Zhvendosni një biznes në një kompjuter tjetër

1. Në kompjuterin e vjetër: hapni biznesin, klikoni `Backup`, shënoni `Attachments` nëse i përdorni, dhe ruani skedarin.
2. Çojeni skedarin në kompjuterin e ri.
3. Në kompjuterin e ri: instaloni Manager, pastaj `Add Business` → `Import Business`, dhe zgjidhni skedarin.

Kjo funksionon midis Windows, macOS dhe Linux.

Manager në kompjuterin e ri duhet të jetë i të njëjtit version ose më i ri. Nëse nuk jeni të sigurt, instaloni aty më parë versionin më të fundit.

## Zhvendosja midis edicioneve

Të njëjtat dy hapa e zhvendosin një biznes midis edicioneve desktop, server dhe cloud, në çdo drejtim:

1. `Backup` atje ku është biznesi tani.
2. `Add Business` → `Import Business` atje ku duhet të shkojë.

| Nga → në | Shënime |
|---|---|
| Desktop → Cloud ose Server | Më pas shtoni përdorues për ekipin tuaj. Mos e përdorni më kopjen në desktop, ose hiqeni, që askush të mos futë të dhëna në vendin e gabuar |
| Cloud ose Server → Desktop | Llogaritë e përdoruesve nuk janë pjesë e skedarit të biznesit, dhe edicioni desktop nuk ka kyçje |
| Server → Cloud, ose nga një server → në një tjetër | Llogaritë e përdoruesve nuk barten: krijojini sërish. Qasjet e vendosura për çdo emër përdoruesi ruhen në biznes, prandaj vlejnë sërish sapo biznesi t'i jepet një përdoruesi me të njëjtin emër përdoruesi |

## Puna me kontabilistin tuaj

| Mënyra | Si |
|---|---|
| Të dy përdorni edicionin desktop | Dërgoni një kopje rezervë. Kontabilisti juaj e importon, punon dhe ju kthen një kopje rezervë, të cilën e importoni ju. **Gjatë asaj kohe vetëm njëri prej jush mund të futë të dhëna**, sepse dy kopjet nuk mund të bashkohen |
| Ju përdorni cloud ose server | Shtojeni kontabilistin tuaj si përdorues. Të dy punoni në të njëjtin biznes, edhe në të njëjtën kohë nëse doni |
| Kontabilistit tuaj i duhet vetëm të shikojë | Dërgoni një kopje rezervë. Ai e importon për ta rishikuar dhe ju dërgon një listë me ndryshimet që duhen bërë |

Për të gjetur një kontabilist që e njeh Manager, shihni regjistrin në [www.manager.io](https://www.manager.io/accountants/).

## Kopjoni një biznes

Për të provuar diçka me rrezik, ose për të nisur një biznes të ri me të njëjtin konfigurim si një ekzistues:

1. Bëni një kopje rezervë.
2. Importojeni. Ajo vjen si biznes i dytë, me një numër pas emrit.
3. Riemërojeni: hapeni dhe klikoni `Rename` pranë emrit në krye.

Te `Extensions` ka edhe një mjet për të kopjuar konfigurimin, pa transaksionet, nga një biznes në një tjetër.

## Riemëroni një biznes

Hapeni dhe klikoni `Rename` pranë emrit të tij. Riemërohet edhe skedari në disk.

Kjo e ndryshon emrin vetëm në listën `Businesses`. Emri i shtypur në fatura dhe raporte është `Business Name` te `Settings` → `Business Details`, dhe e ndryshoni atje. Asnjëri nga këto ndryshime nuk i prek të dhënat tuaja kontabël dhe as kopjet rezervë që keni bërë më parë.

## Një skedar që nuk hapet

| Mesazhi | Kuptimi | Çfarë të bëni |
|---|---|---|
| Kërkohet versioni më i ri | Skedari është ruajtur për herë të fundit nga një Manager më i ri se ai që po përdorni | Përditësoni Manager |
| Baza e të dhënave e korruptuar | Skedari është dëmtuar, zakonisht nga një problem i diskut ose nga një sinkronizim i ndërprerë | Riktheni kopjen tuaj rezervë më të fundit. Mesazhi shpjegon edhe një procedurë rikuperimi për përdoruesit teknikë |
