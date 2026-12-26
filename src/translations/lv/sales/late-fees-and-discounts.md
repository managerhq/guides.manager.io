---
title: "Kavējuma maksas un atlaides par agrīnu apmaksu"
description: "Piemērojiet maksu klientiem, kas maksā ar kavēšanos, un atalgojiet tos, kas samaksā agrāk."
sourceHash: "6f0ed76f5a3a"
---
## Kavējuma maksas

Kavējuma maksa ir papildu maksa par kavētu rēķinu. Programmā Manager tā ir atsevišķs neliels dokuments, kas palielina klienta parādu par šo rēķinu.

### Iestatīšana

1. Ieslēdziet cilni `Late Payment Fees`, izmantojot `Customize`.
2. Katrā rēķinā, kuram jāpiemēro maksas, atzīmējiet `Late payment fees` un ievadiet mēneša procentu likmi. Lai tas būtu ieslēgts katrā jaunā rēķinā, iestatiet to pārdošanas rēķinu sadaļā `Form Defaults`.

### Maksu piemērošana

Manager maksas nepieskaita nemanāmi. Tas aprēķina, kuras ir pienākušās, un pajautā jums.

1. Atveriet cilni `Late Payment Fees`. Ja ir pienākušās maksas, Manager rāda paziņojumu ar gaidošo maksu skaitu.
2. Atveriet gaidošo maksu sarakstu. Katra rinda ir kavēts rēķins ar maksu, ko Manager ir aprēķinājis.
3. Atzīmējiet tās, kuras vēlaties piemērot, un noklikšķiniet uz `New Late Payment Fee`.

Kā maksu aprēķina:

- Pirmā maksa pienākas nākamajā dienā pēc rēķina apmaksas termiņa.
- Katra nākamā maksa pienākas vienu mēnesi pēc iepriekšējās.
- Summa ir rēķina neapmaksātais atlikums tajā brīdī, reizināts ar mēneša procentu likmi.

::: example Maksas aprēķina arī no iepriekšējām maksām
Rēķinam par 100.00 piemēro 1.5% mēnesī. Nākamajā dienā pēc termiņa Manager piedāvā maksu 1.50, un neapmaksātais atlikums kļūst 101.50. Pēc mēneša rēķins joprojām nav apmaksāts, tāpēc nākamā maksa ir 1.5% no 101.50, tas ir, 1.52. Katru maksu aprēķina no parāda summas, ieskaitot iepriekšējās maksas.
:::

Sīkumi, ko vērts zināt:

- **Vienam rēķinam vienlaikus viena maksa.** Ja rēķins kavēts vairākus mēnešus, gaidošo maksu sarakstā redzama tikai tā nākamā maksa. Izveidojiet to, un sarakstā parādīsies nākamā. Atkārtojiet, līdz nekas vairs negaida. Tas ir vajadzīgs tāpēc, ka katra maksa ir atkarīga no iepriekšējās.
- **Īsie mēneši.** „Vienu mēnesi vēlāk” nozīmē kalendāro mēnesi. Maksai, kas datēta ar 31. oktobri, seko 30. novembris, pēc tam 30. decembris.
- **Laiku skaita no pēdējās rēķina maksas**, arī no tādas, ko ievadījāt ar roku. Ar roku ievadīta maksa ar šodienas datumu nākamo automātisko maksu pārceļ uz mēnesi pēc šodienas.
- **Apmaksātam rēķinam vairs nekas netiek piemērots.** Maksas beidzas, kad neapmaksātais atlikums sasniedz nulli.
- Rēķins, kas atzīmēts kā `Closed invoice`, maksas vairs nerada.

::: tip Vienošanās par mazāku summu
Ja vienojaties par mazāku maksu, lai vecs rēķins tiktu apmaksāts, cilnē `Late Payment Fees` dzēsiet jau piemērotās maksas, norunāto summu ievadiet ar roku kā vienu maksu un rēķinā noņemiet atzīmi `Late payment fees`, lai jaunas maksas vairs netiktu piedāvātas.
:::

Maksu varat ievadīt arī ar roku: `New Late Payment Fee`, pēc tam `Date`, `Customer`, `Sales Invoice` un `Amount`.

### Ko tas izdara

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi (klients, šis rēķins) | 15.00 | |
| Kavējuma maksas (ieņēmumi) | | 15.00 |

Rēķina neapmaksātais atlikums pieaug par maksas summu. Ieņēmumu kontu `Late payment fees` jūsu kontu plānam pievieno Manager. To varat pārdēvēt vai pārvietot uz citu grupu sadaļā `Settings` → `Chart of Accounts`.

## Atlaides par agrīnu apmaksu

Atlaide par agrīnu apmaksu ir piedāvājums: samaksājiet noteiktā dienu skaitā un maksājiet mazāk.

### Kā to piedāvāt

Rēķinā atzīmējiet `Early payment discount`. Ievadiet atlaidi procentos vai kā summu un dienu skaitu laukā `If paid within`.

Piedāvājums tiek izdrukāts uz rēķina. Jūsu kontos vēl nekas nemainās, jo jūs nezināt, vai klients to izmantos.

Dienas skaita no rēķina izdošanas datuma. Procentus aprēķina no rēķina kopsummas, ieskaitot nodokli.

Tā nav tas pats, kas kolonna `Discount` rindās. Rindas atlaide samazina cenu visiem un uzreiz. Atlaide par agrīnu apmaksu ir nosacīta un attiecas uz visu rēķinu.

### Ja klients to izmanto

Klients laikus samaksā samazināto summu. Reģistrējiet kvīti (cilne „Ieņēmumi”) par to, ko faktiski saņēmāt.

Rēķinam tagad ir palicis neliels atlikums: atlaide. Manager pamana, ka rēķins apmaksāts atlaides periodā, un cilnē `Credit Notes` parāda to kā gaidošu atlaidi. Atveriet gaidošo sarakstu, atzīmējiet rēķinu un noklikšķiniet uz `New Credit Note`. Kredītrēķins (ekrānā „Kredīta piezīme”) dzēš atlikušo summu un samazina jūsu ieņēmumus par atlaidi.

Lai atlaide pienāktos, klientam līdz termiņam jābūt samaksājušam visu, izņemot atlaidi. Mazāks daļējs maksājums atlaidi nedod.

::: example
Rēķins par 300.00 plus 10% nodoklis kopā ir 330.00, un tas piedāvā 5%, ja samaksā 10 dienu laikā. Atlaide ir 16.50.

Klients 8. dienā samaksā 313.50. Jūs reģistrējat kvīti par 313.50 pret rēķinu, un neapmaksāti paliek 16.50. Manager parāda rēķinu kā gaidošu atlaidi. `New Credit Note` izveido šādu ierakstu:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pārdošana | 15.00 | |
| Apmaksājamais nodoklis | 1.50 | |
| Pieprasījumi (klients, šis rēķins) | | 16.50 |

Rēķina statuss tagad ir `Paid in full`.
:::

Kredītrēķina datums ir diena, kad to izveidojat. Tajā izmantoti tie paši konti un nodokļu kodi, kas rēķina rindās, un atlaide starp tām sadalīta proporcionāli, tāpēc samazinās gan ieņēmumi, gan nodoklis.

::: warning Nodoklis atlaidei
Lielākajā daļā valstu atlaide par agrīnu apmaksu samazina ar nodokli apliekamo cenu, un tieši to izdara kredītrēķins. Dažās valstīs nodoklis joprojām jāmaksā no pilnas cenas. Ja tas attiecas uz jums, rediģējiet kredītrēķinu un tā rindās izdzēsiet nodokļu kodu, lai visa atlaide samazinātu ieņēmumus. Pajautājiet savam grāmatvedim, kurš noteikums uz jums attiecas.
:::

### Ja klients samaksā ar kavēšanos

Klients ir parādā pilnu summu. Ja viņš tomēr samaksāja samazināto summu, rēķins paliek daļēji neapmaksāts. Pieprasiet starpību vai ar roku izrakstiet par to kredītrēķinu.
