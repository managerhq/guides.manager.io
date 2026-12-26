---
title: "Īpašie konti"
description: "Elastīga vieta aizdevumiem, drošības naudām, ieturējumiem un visam citam, kam vajadzīgi daudzi atsevišķi atlikumi."
sourceHash: "d98f10bb54f2"
---
Dažkārt vajadzīgi daudzi viena veida konti, katrs ar savu atlikumu, kas nav ne klienti, ne piegādātāji, ne darbinieki, ne bankas konti. Ja katram kontu plānā veidotu atsevišķu kontu, bilance kļūtu nepārskatāma. Īpašie konti to atrisina.

Īpašais konts darbojas kā klients vai piegādātājs: tam ir savs atlikums, un visi viena veida īpašie konti bilancē kopā veido vienu rindu.

## Kam tie noder

| Pielietojums | Katrs īpašais konts ir | Kontroles konts atrodas grupā |
|---|---|---|
| Saņemtie aizdevumi | Viens aizdevums | Saistības |
| Izsniegtie aizdevumi | Viens aizņēmējs | Aktīvi |
| Drošības naudas, ko turat no klientiem vai īrniekiem | Viens klients vai īrnieks | Saistības |
| Drošības naudas, ko esat samaksājuši | Viens izīrētājs vai piegādātājs | Aktīvi |
| Līgumu ieturējumi | Viens līgums | Aktīvi vai saistības |
| Nauda, ko glabājat klientu uzdevumā | Viens klients | Saistības |
| Valdes locekļu vai akcionāru aizdevumu konti | Viena persona | Saistības vai aktīvi |
| Dāvanu kartes un veikala kredīts | Viena karte vai klients | Saistības |

Īpašie konti ir tikai bilances konti. Tos nevar izmantot ieņēmumiem vai izdevumiem.

## Iestatīšana

1. Ieslēdziet cilni `Special Accounts`, noklikšķinot uz `Customize`.
2. Izlemiet, kur bilancē tiem jāatrodas. Pēc noklusējuma visi īpašie konti tiek apkopoti vienā rindā `Special Accounts` aktīvu daļā. Saistībām vai lai nošķirtu dažādus veidus, izveidojiet pielāgotus kontroles kontus: `Settings` → `Control Accounts`, īpašajiem kontiem, `New Control Account`, ar nosaukumu, piemēram, „Saņemtie aizdevumi”, un pareizo bilances grupu. Skatiet [Kontroles konti](/accountants/control-accounts/).
3. Noklikšķiniet uz `New Special Account`.

| Lauks | Kas jāievada |
|---|---|
| `Name` | Piemēram, „Iekārtu aizdevums, First Bank” |
| `Code` | Nav obligāts |
| `Currency` | Ja atlikums tiek uzskaitīts ārvalstu valūtā |
| `Tax Code` | Noklusējuma nodokļu kods konta darījumiem, ja tāds ir |
| `Division` | Ja izmantojat nodaļas |
| `Control account` | Kontroles konts, kurā tas tiek apkopots |

## Izmantošana

Jebkuras kvīts (cilne „Ieņēmumi”), maksājuma, rēķina vai žurnāla ieraksta rindā izvēlieties kontroles kontu (piemēram, „Saņemtie aizdevumi”) un pēc tam īpašo kontu.

::: example Aizdevums
1. Kontroles konts „Saņemtie aizdevumi” saistību grupā. Tajā īpašais konts „Iekārtu aizdevums, First Bank”.
2. Aizdevums tiek saņemts: kvīts par 30,000 uz „Saņemtie aizdevumi” → „Iekārtu aizdevums, First Bank”.
3. Katru mēnesi jūs atmaksājat 900, no kuriem 200 ir procenti: maksājums ar divām rindām, 700 uz īpašo kontu un 200 uz kontu „Procentu izdevumi”.

Cilne `Special Accounts` rāda vēl neatmaksāto atlikumu.
:::

::: example Klienta drošības nauda
1. Kontroles konts „Saņemtās klientu drošības naudas” saistību grupā. Katram klientam viens īpašais konts.
2. Drošības nauda saņemta: kvīts uz īpašo kontu.
3. Drošības nauda atmaksāta: maksājums uz īpašo kontu.
:::

::: example Nauda, ko glabājat citu uzdevumā
Īpašumu pārvaldniece iekasē īres maksu to ēku īpašniekiem, kuras viņa apsaimnieko. Viņa izveido kontroles kontu „Izmaksājamie pārvaldītie līdzekļi” saistību grupā un pa vienam īpašajam kontam katram īpašumam. Saņemtā īres maksa nonāk īpašuma īpašajā kontā. Nauda, kas pārskaitīta īpašniekam vai iztērēta īpašumam, tiek no tā izņemta. Bilance rāda vienu rindu neatkarīgi no tā, cik īpašumu viņa pārvalda, bet cilne `Special Accounts` rāda, cik tiek glabāts par katru.
:::

::: example Veikala kredīts
1. Kontroles konts „Veikala kredīts” saistību grupā. Pa vienam īpašajam kontam katrai dāvanu kartei vai klientam.
2. Dāvanu karte tiek pārdota par 400: kvīts uz īpašo kontu.
3. Klients nopērk kaut ko par 500 un izmanto karti: kvīts ar divām rindām, 500 uz jūsu pārdošanas kontu un −400 uz īpašo kontu. Klients samaksā atlikušos 100.

Īpašā konta atlikums atkal ir nulle, tāpēc vienu un to pašu kredītu nevar izmantot divreiz. Klienta atlikumu varat apskatīt cilnē `Special Accounts` pat tad, ja viņš karti ir aizmirsis.
:::

Kad īpašais konts vairs nav vajadzīgs, piemēram, kad aizdevums ir atmaksāts, labojiet to un atzīmējiet `Inactive`. To nevar izdzēst, kamēr uz to atsaucas darījumi.

## Īpašais konts vai kaut kas cits?

| Jums vajadzīgs | Izmantojiet |
|---|---|
| Viens vai divi aizdevumi | Pietiek ar vienkāršu saistību kontu kontu plānā |
| Daudzi viena veida atlikumi | Īpašos kontus |
| Atlikums katram īpašniekam | [Kapitāla kontus](/assets/capital-accounts/) |
| Atlikums katram klientam par precēm un pakalpojumiem | [Klientus](/sales/customers/) |
| Klienta priekšapmaksa par rēķinu | Paša klienta kontu: skatiet [Maksājumu saņemšana](/sales/getting-paid/) |
