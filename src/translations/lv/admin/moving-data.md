---
title: "Uzņēmuma pārvietošana un jūsu datu atrašanās vieta"
navTitle: "Uzņēmuma pārvietošana"
description: "Kur Manager glabā jūsu datus, kā pārvietot uzņēmumu uz citu datoru vai citu izdevumu un kā to nodot savam grāmatvedim."
sourceHash: "5a6219c20207"
---
## Kur atrodas jūsu dati

Katrs uzņēmums ir viens fails ar paplašinājumu `.manager`, un tā nosaukums ir uzņēmuma nosaukums. Visi izdevumi izmanto vienu un to pašu formātu.

Darbvirsmas un servera izdevumā faili atrodas **datu mapē**. Pēc noklusējuma tā ir mape `Manager.io` jūsu mapē Documents.

| Datu mapē | Satur |
|---|---|
| ``Businesses`` | Pa vienam `.manager` failam katram uzņēmumam |
| ``Blobs``, ``Packs`` | Pielikumu saturu |
| ``Trash`` | Uzņēmumus, ko esat noņēmis |
| ``Users`` | Lietotāju kontus (servera izdevumā) |

Ekrāns `Businesses` katru reizi, kad tiek atvērts, uzskaita `.manager` failus, ko tas atrod mapē ``Businesses``. Pašā programmā nekas no jūsu grāmatvedības netiek glabāts.

Instalācijas, kas saglabājušās no agrākām versijām, datus var glabāt jūsu sistēmas lietotņu datu mapē. Manager turpina izmantot šo mapi, ja atrod tajā jūsu uzņēmumus.

### Datu mapes maiņa (darbvirsmas izdevums)

Izmantojiet izvēlni: `File` → `Change Data Folder...`. Izvēlieties mapi un restartējiet Manager. Komanda `File` → `Reset Data Folder` atjauno noklusējuma mapi.

Mapes maiņa jūsu failus nepārvieto. Vecās mapes saturu uz jauno pārkopējiet pats, kad Manager ir aizvērts.

Iemesli to mainīt: lai datus glabātu citā diskā vai mapē, ko sinhronizē mākoņkrātuves pakalpojums.

::: warning Vienlaikus tikai viens dators
Datu mapes sinhronizēšana dod jums kopiju citā vietā. Tā nepadara Manager par daudzlietotāju programmu. Nekad neatveriet vienu un to pašu uzņēmumu divos datoros vienlaikus: radīsies konfliktējošas kopijas. Ja vienlaikus jāstrādā vairākiem cilvēkiem, izmantojiet servera vai mākoņa izdevumu.
:::

## Uzņēmuma pārvietošana uz citu datoru

1. Vecajā datorā: atveriet uzņēmumu, noklikšķiniet uz pogas `Backup`, atzīmējiet `Attachments`, ja tos izmantojat, un saglabājiet failu.
2. Nogādājiet failu jaunajā datorā.
3. Jaunajā datorā: instalējiet Manager, tad izvēlieties `Add Business` → `Import Business` un norādiet failu.

Tas darbojas starp Windows, macOS un Linux.

Jaunajā datorā jābūt tādai pašai vai jaunākai Manager versijai. Ja šaubāties, vispirms instalējiet tur jaunāko versiju.

## Pārvietošana starp izdevumiem

Ar tiem pašiem diviem soļiem uzņēmumu var pārvietot starp darbvirsmas, servera un mākoņa izdevumu jebkurā virzienā:

1. `Backup` tur, kur uzņēmums atrodas tagad.
2. `Add Business` → `Import Business` tur, kur tam jānonāk.

| No → uz | Piezīmes |
|---|---|
| Darbvirsma → mākonis vai serveris | Pēc tam pievienojiet lietotājus savai komandai. Pārtrauciet lietot darbvirsmas kopiju vai noņemiet to, lai neviens neievadītu datus nepareizajā vietā |
| Mākonis vai serveris → darbvirsma | Lietotāju konti nav uzņēmuma faila daļa, un darbvirsmas izdevumā nav jāpiesakās |
| Serveris → mākonis vai viens serveris → cits | Lietotāju konti netiek pārnesti: izveidojiet tos no jauna. Katram lietotājvārdam noteiktās atļaujas glabājas uzņēmumā, tāpēc tās atkal ir spēkā, tiklīdz uzņēmums tiek piešķirts lietotājam ar tādu pašu lietotājvārdu |

## Darbs kopā ar grāmatvedi

| Situācija | Kā rīkoties |
|---|---|
| Jūs abi lietojat darbvirsmas izdevumu | Nosūtiet dublējumu. Jūsu grāmatvedis to importē, strādā un atsūta atpakaļ dublējumu, ko importējat jūs. **Šajā laikā datus drīkst ievadīt tikai viens no jums**, jo abas kopijas nevar apvienot |
| Jūs lietojat mākoni vai serveri | Pievienojiet grāmatvedi kā lietotāju. Jūs abi strādājat vienā uzņēmumā, ja vēlaties, pat vienlaikus |
| Jūsu grāmatvedim dati tikai jāapskata | Nosūtiet dublējumu. Grāmatvedis to importē, lai pārskatītu, un atsūta jums veicamo izmaiņu sarakstu |

Lai atrastu grāmatvedi, kas pazīst Manager, skatiet katalogu vietnē [www.manager.io](https://www.manager.io/accountants/).

## Uzņēmuma kopēšana

Lai izmēģinātu kaut ko riskantu vai sāktu jaunu uzņēmumu ar tādiem pašiem iestatījumiem kā esošajam:

1. Izveidojiet dublējumu.
2. Importējiet to. Tas ierodas kā otrs uzņēmums ar skaitli aiz nosaukuma.
3. Pārdēvējiet to: atveriet to un noklikšķiniet uz pogas `Rename` blakus nosaukumam augšā.

Sadaļā `Extensions` ir arī rīks, kas kopē iestatījumus bez darījumiem no viena uzņēmuma uz citu.

## Uzņēmuma pārdēvēšana

Atveriet to un noklikšķiniet uz pogas `Rename` blakus tā nosaukumam. Tiek pārdēvēts arī fails diskā.

Tas maina nosaukumu tikai sarakstā `Businesses`. Nosaukums, kas tiek drukāts uz rēķiniem un pārskatiem, ir lauks `Business Name` sadaļā `Settings` → `Business Details`, un to maina tur. Neviena no šīm izmaiņām neskar jūsu grāmatvedības datus un agrāk izveidotos dublējumus.

## Fails, kas neatveras

| Ziņojums | Nozīme | Ko darīt |
|---|---|---|
| Jaunāka versija ir nepieciešama | Fails pēdējo reizi saglabāts ar jaunāku Manager versiju nekā tā, ko lietojat | Atjauniniet Manager |
| Korumpēta datubāze | Fails ir bojāts, parasti diska problēmas vai pārtrauktas sinhronizācijas dēļ | Atjaunojiet savu jaunāko dublējumu. Ziņojumā izskaidrota arī atkopšanas procedūra tehniski zinošiem lietotājiem |
