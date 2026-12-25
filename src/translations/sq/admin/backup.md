---
title: "Kopja rezervë dhe rikthimi"
description: "Bëni një kopje të biznesit që mund ta riktheni pas një gabimi, një kompjuteri të prishur ose një vjedhjeje. Sa shpesh, ku ta mbani dhe si ta ktheni."
sourceHash: "2274e2bbb696"
---
Kopja rezervë është një kopje e një biznesi në një skedar të vetëm. Me të mund t'i riktheni librat tuaj kontabël pas prishjes së diskut, vjedhjes së laptopit ose një gabimi që nuk e zhbëni dot. Pa të mund të humbni gjithçka.

Në edicionin desktop dhe në edicionin server, **kopjet rezervë janë përgjegjësia juaj**. Askush nuk i bën për ju.

## Bëni një kopje rezervë

1. Hapni biznesin.
2. Klikoni `Backup` lart djathtas.
3. Zgjidhni opsionet:

| Opsioni | Çfarë bën |
|---|---|
| `Timestamp` | I shton emrit të skedarit datën e sotme, për shembull `Northwind (2026-03-31).manager`. Shënojeni, që kopjet rezervë të mos e mbishkruajnë njëra-tjetrën |
| `Attachments` | Përfshin skedarët që u keni bashkëngjitur regjistrimeve. Kopja rezervë është atëherë një skedar `.tar` që përmban biznesin dhe bashkëngjitjet e tij |

4. Ruani skedarin.

Një kopje rezervë mban një biznes. Nëse keni disa biznese, bëni kopje rezervë për secilin.

::: warning Bashkëngjitjet janë më vete
Skedari `.manager` mban të gjitha të dhënat tuaja kontabël: transaksionet, konfigurimet, historikun dhe regjistrin e emaileve të dërguara. Ai **nuk** i mban skedarët e bashkëngjitur, si faturat e skanuara. Nëse përdorni bashkëngjitje, shënoni `Attachments`, përndryshe ato nuk janë në kopjen tuaj rezervë.
:::

## Ku t'i mbani kopjet rezervë

Një kopje rezervë në të njëjtin disk me origjinalin ju mbron nga gabimet, por jo nga humbja e kompjuterit. Mbani kopje diku tjetër:

- në një disk të jashtëm që e shkëputni pas kopjimit,
- në një shërbim ruajtjeje në cloud,
- në një kompjuter tjetër.

Mbani më shumë se një. Nëse diçka ka shkuar keq tri javë më parë dhe e vutë re vetëm sot, kopja rezervë e djeshme e ka të njëjtin problem.

## Sa shpesh

Prova është e thjeshtë: bëni kopje rezervë aq shpesh, sa të ishit të gatshëm, dhe në gjendje, të fusnit sërish gjithçka që është regjistruar që nga kopja e fundit.

| Veprimtaria | Kopja rezervë |
|---|---|
| Përdorim i përditshëm | Çdo ditë që futni të dhëna, ose të paktën çdo javë |
| Para një veprimi në grup ose një importimi bankar | Çdo herë |
| Para përditësimit të Manager | Çdo herë |
| Pas mbylljes së një muaji ose një viti | Mbajeni atë kopje rezervë përgjithmonë |

Një rutinë e thjeshtë: shënoni `Timestamp` dhe në fund të çdo dite pune bëni një kopje rezervë në një dosje që shërbimi juaj i ruajtjes në cloud e sinkronizon.

## Riktheni një kopje rezervë

Rikthimi do të thotë ta importoni kopjen rezervë si biznes.

1. Shkoni tek ekrani `Businesses`.
2. Klikoni `Add Business` → `Import Business`.
3. Zgjidhni skedarin e kopjes rezervë: një skedar `.manager`, ose një skedar `.tar` nëse përfshin bashkëngjitje.
4. Klikoni `Import Business`.

Importimi **nuk e mbishkruan kurrë** një biznes ekzistues. Nëse ekziston një biznes me të njëjtin emër, ai i importuari shtohet me një numër pas emrit, si „Northwind(1)“. Kontrolloni që është ai që doni, pastaj hiqni të vjetrin dhe riemëroni të riun.

Biznesi i importuar merr emrin e skedarit. Prandaj një kopje rezervë e bërë me `Timestamp` vjen me datën në emër, si „Northwind (2026-03-31)“, gjë që ju tregon se cilën kopje keni përpara. Për ta hequr datën, riemëroni skedarin para se ta importoni, ose përdorni `Rename` më pas. Emri i shtypur në dokumentet tuaja nuk preket: ai është `Business Name` te `Settings` → `Business Details`.

Hapni biznesin e importuar dhe shikoni `Summary` para se të mbështeteni tek ai. Pastaj sigurohuni që në përdorim të jetë vetëm një kopje. Dy biznese me emër pothuajse të njëjtë ju shtyjnë të bëni regjistrime te biznesi i gabuar.

Provojeni një herë rikthimin, para se t'ju duhet.

Një kopje rezervë e bërë nga një version më i ri i Manager nuk mund të hapet nga një version më i vjetër. Përditësoni më parë Manager.

## Zhbërja pa kopje rezervë

Për një gabim të vetëm mund të mos ju duhet fare kopja rezervë:

- **Ndryshoni ose fshini** transaksionin e gabuar. Raportet korrigjohen vetë.
- **Historiku i veprimeve**, lart djathtas në biznes, rendit çdo ndryshim, bashkë me kush e ka bërë dhe kur, dhe tregon si dukej një regjistrim më parë. Shihni [Historiku, përditësimet dhe mirëmbajtja](/admin/history-and-updates/).
- **Një biznes i hequr** nuk fshihet. Ai shkon në një kosh, nga i cili mund ta riktheni.

## Heqja e një biznesi

Në ekranin `Businesses` klikoni `Remove Business`, zgjidhni biznesin dhe konfirmoni. Ai kalon në kosh.

Klikoni ikonën e koshit për të parë bizneset e hequra. Prej aty mund të përdorni `Restore Business`. Fshirja përfundimtare është e mundur vetëm pasi biznesi të ketë qëndruar në kosh më shumë se 30 ditë.

## Edicioni cloud

Në edicionin cloud kopjet rezervë i mban shërbimi për ju. Megjithatë mund ta shkarkoni kopjen tuaj me `Backup`, dhe është e mençur ta bëni këtë në çdo fundvit.

## Desktop: një kopje automatike jashtë kompjuterit

Edicioni desktop i mban të gjitha bizneset në një dosje të dhënash. Nëse e zhvendosni atë dosje brenda një dosjeje që sinkronizohet nga një shërbim ruajtjeje në cloud, çdo ndryshim kopjohet automatikisht jashtë kompjuterit tuaj: shihni [Zhvendosja e një biznesi](/admin/moving-data/). Kjo është një shtesë e dobishme, jo një zëvendësim i kopjeve rezervë me datë, sepse sinkronizohet edhe gabimi.
