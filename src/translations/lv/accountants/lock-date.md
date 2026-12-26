---
title: "Bloķēšanas datums"
description: "Neļaujiet pabeigtā periodā pievienot, mainīt vai dzēst darījumus."
sourceHash: "39a4e0c0ca23"
---
Tā kā Manager pārskatus aprēķina no jūsu dokumentiem, veca dokumenta maiņa maina vecos pārskatus. Tas ir noderīgi, kamēr periods ir atvērts, un bīstami, kad par to jau ir iesniegti pārskati. Bloķēšanas datums aizsargā pabeigtos periodus.

## Iestatīšana

1. Atveriet `Settings` → `Lock Date`.
2. Atzīmējiet `Lock accounting periods`.
3. Laukā `Until` ievadiet aizsargājamā perioda pēdējo dienu.
4. Noklikšķiniet uz `Update`.

Kamēr bloķēšanas datums ir iestatīts, uzņēmuma augšdaļā ir redzama piekaramā slēdzene. Uzvirziet uz tās kursoru, lai redzētu datumu. Noklikšķiniet uz tās, lai uzreiz atvērtu veidlapu `Lock Date`.

## Ko tas bloķē

Darījumus ar datumu **bloķēšanas datumā vai pirms tā** nevar:

- izveidot,
- izdzēst vai
- labot tā, ka mainītos konti.

Bloķētā darījumā joprojām varat izlabot to, kas neietekmē skaitļus, piemēram, aprakstu.

Tas bloķē arī:

- valūtas kursus un krājumu vienības izmaksas ar datumu bloķētajā periodā,
- bloķētu darījumu dzēšanu ar `Batch Delete`,
- importētas bankas konta izraksta rindas ar datumu bloķēšanas datumā vai pirms tā; tās tiek izlaistas.

`Inventory Cost Correction` pārrēķina tikai datumus pēc bloķēšanas datuma.

## Kad to pārcelt

| Kad | Bloķēšanas datumu iestatiet uz |
|---|---|
| Esat iesniedzis nodokļu deklarāciju par periodu | Šī perioda pēdējo dienu |
| Jūsu grāmatvedis ir pabeidzis gada pārskatu | Gada beigu datumu |
| Esat pabeidzis un pārbaudījis mēnesi | Šī mēneša pēdējo dienu, ja vēlaties kontroli pa mēnešiem |

## Bloķēta perioda maiņa

Ja bloķētā periodā kaut kas noteikti jāizlabo:

1. Atveriet `Settings` → `Lock Date` un pārceliet datumu atpakaļ vai noņemiet atzīmi.
2. Veiciet izmaiņas.
3. Iestatiet bloķēšanas datumu no jauna.

Kamēr bloķēšana ir izslēgta, slēdzene tiek rādīta atvērta kā atgādinājums to atkal ieslēgt.

Bloķēšanas datums ir aizsardzība pret nejaušībām, nevis drošības barjera: ikviens, kurš var atvērt iestatījumu `Lock Date`, var to mainīt. Servera un mākoņa izdevumā šo atļauju piešķiriet tikai tiem cilvēkiem, kam tai jābūt. Skatiet [Lietotāji un atļaujas](/admin/users-and-permissions/).

::: warning Padomājiet, pirms atbloķējat
Ja perioda skaitļi jau ir nodoti nodokļu administrācijai, bankai vai akcionāriem, izmaiņas nozīmē, ka grāmatvedība vairs nesakrīt ar to, kas tika paziņots. Bieži vien labāk ir labojumu veikt pašreizējā periodā un pierakstīt, kāpēc.
:::
