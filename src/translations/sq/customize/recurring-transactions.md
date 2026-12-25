---
title: "Transaksionet e përsëritura"
description: "Konfiguroni fatura shitjeje dhe blerjeje, listëpagesa dhe regjistrime kontabël që përsëriten, dhe krijojini çdo periudhë me pak klikime."
sourceHash: "1a0ba54e5fab"
---
Disa transaksione janë të njëjta çdo muaj: qiraja, një faturë për shërbime me pagesë fikse mujore, një pagë, një këst kredie. Një transaksion i përsëritur është një shabllon me një orar. Kur i vjen afati, Manager ju kujton dhe e krijon dokumentin për ju.

## Çfarë mund të përsëritet

Ofertat e shitjes, porositë e shitjes, faturat e shitjeve, porositë e furnizimit, faturat e blerjeve, arkëtimet, pagesat, transfertat e brendshme të llogarive, listëpagesat dhe regjistrimet kontabël. Secila është e disponueshme pasi të jetë aktivizuar skeda e saj.

## Krijimi

**Nga një dokument ekzistues** (më e lehta): hapni dokumentin me `View`, klikoni `Copy to` dhe zgjidhni `New Recurring Sales Invoice` ose opsionin përkatës. Manager e kopjon përmbajtjen; ju shtoni orarin.

**Nga e para:** shkoni te `Settings` → `Recurring Transactions`, zgjidhni llojin dhe klikoni butonin `New Recurring …`.

### Orari

| Fusha | Kuptimi |
|---|---|
| Data e ardhshme e lëshimit | Çfarë date duhet të mbajë dokumenti i radhës |
| `Every` | Sa shpesh: një numër muajsh, javësh ose ditësh. Për përsëritje vjetore, përdorni 12 muaj |
| Dita e muajit | Për oraret mujore: e njëjta ditë çdo muaj, ose dita e fundit |
| Mbaron | `Until further notice`, ose në një datë |

Pjesa tjetër e formularit është e njëjtë si te dokumenti i zakonshëm: klienti ose furnitori, rreshtat, shumat, kodet tatimore. Faturat e përsëritura të shitjes kanë edhe afatin e pagesës në ditë.

## Si krijohen

Transaksionet e përsëritura **nuk krijohen në heshtje**. Manager pret që ju të konfirmoni, në mënyrë që asgjë të mos regjistrohet në librat tuaj ose t'i dërgohet një klienti pa dijeninë tuaj.

1. Kur vjen data e ardhshme e një shablloni, pranë skedës përkatëse shfaqet një numër dhe skeda tregon një njoftim se ka transaksione të përsëritura në pritje.
2. Klikoni njoftimin për të parë listën e atyre në pritje.
3. Shënoni ato që doni të krijohen dhe klikoni `Batch Create`.

Çdo dokument:

- merr datën e parashikuar në orar,
- merr numrin e radhës të referencës automatike dhe
- është që nga ai çast një dokument i zakonshëm. Ndryshimi i tij nuk e ndryshon shabllonin.

Data e ardhshme e shabllonit pastaj shtyhet përpara me një interval.

::: tip Si të arrini të prapambeturat
Nëse nuk e keni hapur Manager për tre muaj, një shabllon mujor është tri periudha prapa. Çdo `Batch Create` krijon një periudhë, prandaj përsëriteni derisa të mos ketë mbetur asgjë në pritje.
:::

## Ndryshimi ose ndalimi

Shkoni te `Settings` → `Recurring Transactions`, hapni shabllonin dhe ndryshojeni. Ndryshimet vlejnë për dokumentet që krijohen nga ai çast e tutje. Për ta ndalur, caktoni një datë mbarimi ose fshijeni shabllonin. Dokumentet e krijuara tashmë nuk preken.

Për të kapërcyer një periudhë, për shembull kur një klient e pezullon abonimin për një muaj, ndryshoni shabllonin dhe shtyjeni datën e ardhshme të lëshimit te data e radhës për të cilën doni vërtet një dokument.

Për të ndryshuar vetëm një dokument, krijojeni më parë dhe pastaj ndryshoni dokumentin.

## Gjëra që ndryshojnë pak

Nëse shuma ndryshon çdo herë, si te fatura e energjisë elektrike, një transaksion i përsëritur prapëseprapë ju kursen punë: krijojeni nga lista e atyre në pritje, pastaj ndryshoni shumën në dokument.

## Ide

| Përsëritet | Për |
|---|---|
| Faturë shitjeje | Qiranë që u faturohet qiramarrësve, shërbimet me pagesë fikse periodike, abonimet, kontratat e mirëmbajtjes |
| Faturë blerjeje | Qiranë, qiranë financiare, këstet e sigurimit, abonimet për programe kompjuterike |
| Pagesë | Këstet e kredisë, urdhërpagesat e përhershme |
| Listëpagesë | Punonjësit me pagë fikse |
| Regjistrim kontabël | Kalimin në shpenzime të një parapagimi muaj pas muaji, një shpenzim të përllogaritur mujor |
| Transfertë e brendshme e llogarive | Një transfertë të rregullt në një llogari kursimi ose në një llogari rezervë për tatimet |
