---
title: "Pārskaitījumi starp kontiem"
description: "Pārvietojiet naudu starp saviem bankas un skaidras naudas kontiem tā, lai tas neizskatītos pēc ieņēmumiem vai izdevumiem."
sourceHash: "5e8de1d3eefe"
---
Naudas pārvietošana no viena jūsu konta uz citu nepadara uzņēmumu ne bagātāku, ne nabagāku. Tā nedrīkst parādīties kā ieņēmumi vienā kontā un izdevumi otrā. Programmā Manager tam ir savs dokuments: pārskaitījums starp kontiem.

Tipiski pārskaitījumi:

- Kases skaidras naudas iemaksa bankā
- Sīko izdevumu kases papildināšana
- Naudas pārvietošana uz krājkontu
- Kredītkartes parāda dzēšana
- Līdzekļu pārvietošana starp ārvalstu valūtas kontu un jūsu pamatkontu

## Pārskaitījuma reģistrēšana

Ieslēdziet cilni `Inter Account Transfers`, izmantojot `Customize`. Atveriet to un noklikšķiniet uz `New Inter Account Transfer`.

| Lauks | Kas jāievada |
|---|---|
| `Date` | Diena, kurā nauda pārvietota |
| `Reference` | Nav obligāts |
| `Description` | Nav obligāts |
| `Paid from` | Konts, no kura nauda aizgāja |
| `Amount` | Cik daudz |
| `Received in` | Konts, kurā nauda ienāca |

Ja kādā no kontiem var būt neizpildīti darījumi, katrai pusei ir savs lauks `Cleared`, jo nauda var aiziet no vienas bankas pirmdienā, bet otrā nonākt trešdienā.

Noklikšķiniet uz `Create`. Viena konta atlikums samazinās, bet otra palielinās par to pašu summu.

Pārskaitījums nav redzams cilnēs `Receipts` un `Payments`. To redzat cilnē `Inter Account Transfers` un katra no abiem kontiem darījumos.

Pārskaitījuma reģistrēšana nekādu naudu nepārvieto. Pārskaitījums joprojām jāveic bankā, vai skaidrā nauda jāaiznes pašam.

## Pārskaitījumi starp valūtām

Ja abi konti ir dažādās valūtās, blakus laukam `Received in` parādās otrs lauks `Amount`. Ievadiet, cik aizgāja no pirmā konta un cik ienāca otrajā. Valūtas kurss, ko jums piemēroja banka, izriet no abām summām.

Ja abi konti ir ārvalstu valūtās, kas atšķiras viena no otras, parādās arī lauks `Exchange rate`, lai Manager varētu novērtēt pārskaitījumu jūsu pamatvalūtā. Skatiet [Darījumi ārvalstu valūtā](/currencies/transactions/).

## Pārskaitījumi un importēti bankas izraksti

Ja importējat abu kontu izrakstus, pārskaitījums parādās divreiz: kā maksājums viena konta izrakstā un kā kvīts (cilne „Ieņēmumi”) otra konta izrakstā. Ja vienu kategorizētu kā izdevumus un otru kā ieņēmumus, abi būtu nepareizi.

Abus kategorizējiet uz kontu `Inter Account Transfers` un katrā izvēlieties otru bankas kontu:

| Importētā rinda | Konts | Pēc tam izvēlieties |
|---|---|---|
| Maksājums 2,000 no pamatkonta | `Inter Account Transfers` | Krājkonts |
| Kvīts 2,000 krājkontā | `Inter Account Transfers` | Pamatkonts |

Abi viens otru dzēš. `Inter Account Transfers` ir starpkonts: nauda iet tam cauri, un beigās tā atlikumam jābūt nullei.

Ja izrakstus importējat tikai vienam no abiem kontiem, reģistrējiet pārskaitījumu ar roku kā pārskaitījumu starp kontiem un importēto rindu izlaidiet, citādi otrs konts savu pusi nekad nesaņems.

::: warning Atlikums kontā „Pārskaitījumi starp kontiem”
Ja cilnē `Summary` kontam `Inter Account Transfers` ir atlikums, trūkst vienas pārskaitījuma puses: maksājums tur ir kategorizēts, bet atbilstošā kvīts nav, vai arī summas atšķiras. Noklikšķiniet uz atlikuma, lai redzētu darījumus un atrastu to, kuram nav pāra.
:::

To jūsu vietā var izdarīt [bankas noteikums](/banking/bank-rules/). Piemēram: apraksts satur `TRANSFER TO SAVINGS`, konts `Inter Account Transfers`.
