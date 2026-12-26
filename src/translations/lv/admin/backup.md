---
title: "Dublēšana un atjaunošana"
description: "Izveidojiet uzņēmuma kopiju, ko var atjaunot pēc kļūdas, datora bojājuma vai zādzības. Cik bieži to darīt, kur glabāt un kā datus atgūt."
sourceHash: "2274e2bbb696"
---
Dublējums ir viena uzņēmuma kopija vienā failā. Ar to varat atgūt savu grāmatvedību pēc diska bojājuma, klēpjdatora zādzības vai kļūdas, ko nevar atsaukt. Bez tā varat zaudēt visu.

Darbvirsmas un servera izdevumā **par dublējumiem atbildat jūs pats**. Neviens tos jūsu vietā neveido.

## Dublējuma izveide

1. Atveriet uzņēmumu.
2. Augšējā labajā stūrī noklikšķiniet uz pogas `Backup`.
3. Izvēlieties iespējas:

| Iespēja | Ko tā dara |
|---|---|
| `Timestamp` | Pievieno faila nosaukumam šodienas datumu, piemēram, `Northwind (2026-03-31).manager`. Atzīmējiet to, lai dublējumi nepārrakstītu cits citu |
| `Attachments` | Iekļauj failus, ko esat pievienojis ierakstiem. Dublējums tad ir `.tar` fails, kurā ir uzņēmums un tā pielikumi |

4. Saglabājiet failu.

Vienā dublējumā ir viens uzņēmums. Ja jums ir vairāki uzņēmumi, dublējiet katru.

::: warning Pielikumi glabājas atsevišķi
Failā `.manager` ir visi jūsu grāmatvedības dati: darījumi, iestatījumi, vēsture un nosūtīto e-pasta ziņojumu žurnāls. Tajā **nav** pievienoto failu, piemēram, ieskenētu rēķinu. Ja izmantojat pielikumus, atzīmējiet `Attachments`, citādi to dublējumā nebūs.
:::

## Kur glabāt dublējumus

Dublējums tajā pašā diskā, kur oriģināls, pasargā no kļūdām, bet ne no datora zaudēšanas. Glabājiet kopijas citur:

- ārējā diskā, ko pēc tam atvienojat,
- mākoņkrātuves pakalpojumā,
- citā datorā.

Glabājiet vairāk nekā vienu. Ja kaut kas nogāja greizi pirms trim nedēļām, bet jūs to pamanījāt tikai šodien, vakardienas dublējumā ir tā pati problēma.

## Cik bieži

Pārbaude ir vienkārša: dublējiet tik bieži, lai jūs būtu gatavs un spētu no jauna ievadīt visu, kas reģistrēts kopš pēdējā dublējuma.

| Darbība | Dublējiet |
|---|---|
| Ikdienas darbs | Katru dienu, kad ievadāt datus, vai vismaz reizi nedēļā |
| Pirms masveida darbības vai bankas izraksta importa | Katru reizi |
| Pirms Manager atjaunināšanas | Katru reizi |
| Pēc mēneša vai gada pabeigšanas | Šo dublējumu glabājiet pastāvīgi |

Vienkārša kārtība: atzīmējiet `Timestamp` un katras darba dienas beigās saglabājiet dublējumu mapē, ko sinhronizē jūsu mākoņkrātuves pakalpojums.

## Dublējuma atjaunošana

Atjaunot nozīmē importēt dublējumu kā uzņēmumu.

1. Dodieties uz ekrānu `Businesses`.
2. Noklikšķiniet uz `Add Business` → `Import Business`.
3. Izvēlieties dublējuma failu: `.manager` failu vai `.tar` failu, ja tajā ir pielikumi.
4. Noklikšķiniet uz pogas `Import Business`.

Imports **nekad nepārraksta** esošu uzņēmumu. Ja uzņēmums ar tādu pašu nosaukumu jau pastāv, importētais tiek pievienots ar skaitli aiz nosaukuma, piemēram, „Northwind(1)”. Pārliecinieties, ka tas ir īstais, tad noņemiet veco un pārdēvējiet jauno.

Importētais uzņēmums iegūst faila nosaukumu. Tāpēc dublējums, kas izveidots ar iespēju `Timestamp`, ierodas ar datumu nosaukumā, piemēram, „Northwind (2026-03-31)”, un jūs redzat, kuru kopiju esat atvēris. Lai atbrīvotos no datuma, pārdēvējiet failu pirms importa vai pēc tam izmantojiet pogu `Rename`. Nosaukumu, kas tiek drukāts uz jūsu dokumentiem, tas neietekmē: tas ir lauks `Business Name` sadaļā `Settings` → `Business Details`.

Pirms paļaujaties uz importēto uzņēmumu, atveriet to un apskatiet cilni `Summary`. Pēc tam gādājiet, lai lietošanā būtu tikai viena kopija. Ja ir divi uzņēmumi ar gandrīz vienādu nosaukumu, ieraksti viegli nonāk nepareizajā.

Vienreiz izmēģiniet atjaunošanu, pirms tā jums patiešām vajadzīga.

Dublējumu, kas izveidots ar jaunāku Manager versiju, vecāka versija nevar atvērt. Vispirms atjauniniet Manager.

## Atsaukšana bez dublējuma

Vienas kļūdas dēļ dublējums var nebūt vajadzīgs vispār:

- **Labojiet vai dzēsiet** kļūdaino darījumu. Pārskati izlabojas paši.
- **Vēsture**, kas atrodama uzņēmuma augšējā labajā stūrī, uzskaita katru izmaiņu, norādot, kas un kad to veicis, un parāda, kāds ieraksts izskatījās iepriekš. Skatiet [Vēsture, atjauninājumi un uzturēšana](/admin/history-and-updates/).
- **Noņemts uzņēmums** netiek izdzēsts. Tas nonāk atkritnē, no kuras to var atjaunot.

## Uzņēmuma noņemšana

Ekrānā `Businesses` noklikšķiniet uz `Remove Business`, izvēlieties uzņēmumu un apstipriniet. Tas tiek pārvietots uz atkritni.

Lai redzētu noņemtos uzņēmumus, noklikšķiniet uz atkritnes ikonas. Tur varat izmantot pogu `Restore Business`. Neatgriezeniski izdzēst uzņēmumu var tikai tad, kad tas atkritnē bijis ilgāk par 30 dienām.

## Mākoņa izdevums

Mākoņa izdevumā dublējumus jūsu vietā glabā pakalpojums. Jūs joprojām varat lejupielādēt pats savu ar pogu `Backup`, un ir prātīgi to darīt katra gada beigās.

## Darbvirsmas izdevums: automātiska kopija ārpus datora

Darbvirsmas izdevums glabā visus uzņēmumus vienā datu mapē. Ja šo mapi pārvietojat uz mapi, ko sinhronizē mākoņkrātuves pakalpojums, katra izmaiņa automātiski tiek nokopēta ārpus jūsu datora: skatiet [Uzņēmuma pārvietošana](/admin/moving-data/). Tas ir noderīgs papildinājums, bet neaizstāj datētus dublējumus, jo tiek sinhronizēta arī kļūda.
