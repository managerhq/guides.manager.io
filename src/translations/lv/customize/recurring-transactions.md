---
title: "Atkārtotas transakcijas"
description: "Iestatiet pārdošanas un pirkuma rēķinus, algas lapas un žurnāla ierakstus, kas atkārtojas, un izveidojiet tos katrā periodā ar dažiem klikšķiem."
sourceHash: "1a0ba54e5fab"
---
Daži darījumi katru mēnesi ir vienādi: īre, rēķins par pastāvīgu pakalpojumu maksu, alga, aizdevuma atmaksa. Atkārtota transakcija ir veidne ar grafiku. Kad pienāk tās termiņš, Manager jums atgādina un izveido dokumentu jūsu vietā.

## Kas var atkārtoties

Pārdošanas piedāvājumi, pārdošanas pasūtījumi, pārdošanas rēķini, pirkuma pasūtījumi, pirkuma rēķini, kvītis (cilne „Ieņēmumi”), maksājumi, pārskaitījumi starp kontiem, algas lapas un žurnāla ieraksti. Katrs ir pieejams, tiklīdz ir ieslēgta attiecīgā cilne.

## Izveide

**No esoša dokumenta** (visvienkāršāk): atveriet dokumentu ar `View`, noklikšķiniet uz `Copy to` un izvēlieties `New Recurring Sales Invoice` vai atbilstošo iespēju. Manager nokopē saturu; jūs pievienojat grafiku.

**No nulles:** atveriet `Settings` → `Recurring Transactions`, izvēlieties veidu un noklikšķiniet uz pogas `New Recurring …`.

### Grafiks

| Lauks | Nozīme |
|---|---|
| Nākamā izdošanas datums | Ar kādu datumu jāizveido nākamais dokuments |
| `Every` | Cik bieži: mēnešu, nedēļu vai dienu skaits. Ikgadējam grafikam norādiet 12 mēnešus |
| Mēneša diena | Ikmēneša grafikiem: viena un tā pati diena katru mēnesi vai pēdējā diena |
| Beigas | `Until further notice` vai noteiktā datumā |

Pārējā forma ir tāda pati kā parastajam dokumentam: klients vai piegādātājs, rindas, summas, nodokļu kodi. Atkārtotiem pārdošanas rēķiniem ir arī apmaksas termiņš dienās.

## Kā tās tiek izveidotas

Atkārtotas transakcijas **netiek izveidotas nemanāmi**. Manager gaida jūsu apstiprinājumu, lai nekas netiktu iegrāmatots vai nosūtīts klientam bez jūsu ziņas.

1. Kad pienāk veidnes nākamais datums, blakus attiecīgajai cilnei parādās skaits, un cilnē ir redzams paziņojums, ka gaida atkārtotas transakcijas.
2. Noklikšķiniet uz paziņojuma, lai redzētu gaidošo sarakstu.
3. Atzīmējiet tās, kas jāizveido, un noklikšķiniet uz `Batch Create`.

Katrs dokuments:

- tiek datēts ar grafikā paredzēto datumu,
- saņem nākamo automātisko atsauces numuru un
- no tā brīža ir parasts dokuments. Tā rediģēšana nemaina veidni.

Pēc tam veidnes nākamais datums pavirzās uz priekšu par vienu intervālu.

::: tip Iekavētā panākšana
Ja Manager neesat atvēris trīs mēnešus, ikmēneša veidne ir iekavējusi trīs periodus. Katrs `Batch Create` izveido vienu periodu, tāpēc atkārtojiet to, līdz nekas vairs negaida.
:::

## Mainīšana vai apturēšana

Atveriet `Settings` → `Recurring Transactions`, atveriet veidni un rediģējiet to. Izmaiņas attiecas uz dokumentiem, kas tiks izveidoti no tā brīža. Lai to apturētu, iestatiet beigu datumu vai izdzēsiet veidni. Jau izveidotie dokumenti netiek skarti.

Lai izlaistu vienu periodu, piemēram, kad klients uz mēnesi aptur abonementu, rediģējiet veidni un pārceliet nākamo izdošanas datumu uz nākamo datumu, kurā dokuments tiešām ir vajadzīgs.

Lai mainītu tikai vienu dokumentu, vispirms izveidojiet to un pēc tam rediģējiet pašu dokumentu.

## Kas nedaudz mainās

Ja summa katru reizi ir cita, piemēram, elektrības rēķinam, atkārtota transakcija tik un tā ietaupa darbu: izveidojiet dokumentu no gaidošo saraksta un pēc tam izlabojiet tajā summu.

## Idejas

| Atkārtojas | Kam |
|---|---|
| Pārdošanas rēķins | Īrniekiem aprēķinātā īre, pastāvīgo pakalpojumu maksas, abonementi, apkopes līgumi |
| Pirkuma rēķins | Īre, noma, apdrošināšanas maksājumi pa daļām, programmatūras abonementi |
| Maksājums | Aizdevuma atmaksa, regulārie maksājumu rīkojumi |
| Algas lapa | Darbinieki ar noteiktu mēnešalgu |
| Žurnāla ieraksts | Priekšapmaksas pakāpeniska norakstīšana izdevumos mēnesi pa mēnesim, ikmēneša uzkrājums |
| Pārskaitījums starp kontiem | Regulārs pārskaitījums uz krājkontu vai nodokļu rezerves kontu |
