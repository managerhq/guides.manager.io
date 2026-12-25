---
title: "Data e mbylljes"
description: "Pengoni shtimin, ndryshimin ose fshirjen e transaksioneve në një periudhë të përfunduar."
sourceHash: "39a4e0c0ca23"
---
Meqenëse Manager i nxjerr raportet nga dokumentet tuaja, ndryshimi i një dokumenti të vjetër i ndryshon raportet e vjetra. Kjo është e dobishme sa kohë që një periudhë është e hapur dhe e rrezikshme pasi ajo të jetë raportuar. Data e mbylljes i mbron periudhat e përfunduara.

## Caktojeni

1. Shkoni te `Settings` → `Lock Date`.
2. Shënoni kutinë `Lock accounting periods`.
3. Te `Until` vendosni ditën e fundit të periudhës që dëshironi të mbroni.
4. Klikoni `Update`.

Sa kohë që është caktuar një datë mbylljeje, në krye të biznesit shfaqet një dry. Kaloni kursorin mbi të për të parë datën. Klikojeni për të shkuar drejt e te formulari `Lock Date`.

## Çfarë bllokon

Transaksionet me datë **të njëjtë me datën e mbylljes ose më të hershme** nuk mund të:

- krijohen,
- fshihen, ose
- ndryshohen në një mënyrë që do t'i ndryshonte llogaritë.

Në një transaksion të mbyllur mund të rregulloni ende gjërat që nuk ndikojnë në shifra, si për shembull një përshkrim.

Ajo bllokon gjithashtu:

- kurset e këmbimit dhe kostot për njësi të stokut me datë në periudhën e mbyllur,
- veprimin `Batch Delete` për transaksionet e mbyllura,
- rreshtat e importuar të pasqyrës bankare me datë të njëjtë me datën e mbylljes ose më të hershme, të cilët anashkalohen.

Funksioni `Inventory Cost Correction` rillogarit vetëm datat pas datës së mbylljes.

## Kur ta zhvendosni

| Kur | Caktojeni datën e mbylljes në |
|---|---|
| Keni dorëzuar një deklaratë tatimore për një periudhë | Ditën e fundit të asaj periudhe |
| Kontabilisti juaj i ka përfunduar llogaritë e vitit | Datën e fundit të vitit |
| Keni përfunduar dhe kontrolluar një muaj | Ditën e fundit të atij muaji, nëse dëshironi kontroll muaj pas muaji |

## Ndryshimi i një periudhe të mbyllur

Nëse duhet të korrigjoni diçka në një periudhë të mbyllur:

1. Shkoni te `Settings` → `Lock Date` dhe kthejeni datën mbrapa, ose hiqni shenjën nga kutia.
2. Bëni ndryshimin.
3. Caktojeni sërish datën e mbylljes.

Sa kohë që mbyllja është e çaktivizuar, dryni shfaqet i hapur, për t'ju kujtuar ta aktivizoni sërish.

Data e mbylljes është një mbrojtje kundër gabimeve aksidentale, jo një pengesë sigurie: kushdo që mund ta hapë konfigurimin `Lock Date` mund ta ndryshojë. Në edicionet server dhe cloud, jepuani këtë leje vetëm personave që duhet ta kenë. Shihni [Përdoruesit dhe qasjet](/admin/users-and-permissions/).

::: warning Mendohuni përpara se ta hapni
Nëse shifrat e periudhës i janë dërguar tashmë një administrate tatimore, një banke ose aksionarëve, një ndryshim do të thotë se librat nuk përputhen më me atë që është raportuar. Shpesh është më mirë ta bëni korrigjimin në periudhën aktuale dhe të shënoni arsyen.
:::
