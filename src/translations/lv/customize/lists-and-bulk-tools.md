---
title: "Saraksti un pakešu rīki"
description: "Izvēlieties kolonnas, iestatiet noklusējumus jauniem ierakstiem, eksportējiet uz izklājlapu un veidojiet, mainiet vai dzēsiet daudzus ierakstus uzreiz."
sourceHash: "38eaa623057d"
---
Četras mazas pogas katra saraksta apakšējā labajā stūrī paveic lielu darbu: `Edit columns`, `Form Defaults`, `Batch Operations` un `Copy to clipboard`.

## Kolonnu rediģēšana

Katrs saraksts var rādīt daudz vairāk kolonnu, nekā tajā redzams sākumā.

1. Noklikšķiniet uz `Edit columns`.
2. Atzīmējiet kolonnas, kas jārāda. Velciet tās, lai mainītu secību.
3. Noklikšķiniet uz `Update`.

Kā kolonnas tiek piedāvāti arī pielāgotie lauki. Tāpat arī kolonna `Timestamp`, kas rāda, kad katrs ieraksts pēdējoreiz mainīts.

Izvēle tiek saglabāta šai cilnei.

## Meklēšana

Lodziņš `Search` paslēpj rindas, kurās nav tā, ko ierakstāt. Tas meklē visu redzamo kolonnu tekstā: nosaukumos, atsaucēs, aprakstos, summās. Rinda zem saraksta parāda, cik rindu ir paslēpts, un tajā ir saite meklēšanas notīrīšanai.

Kā notiek salīdzināšana:

- Ierakstiet vairākus vārdus, lai sašaurinātu rezultātu. Rindā jābūt tiem visiem, jebkurā secībā: gan „bob ware”, gan „ware bob” atrod „Bob's Hardware”.
- Tiek atrastas arī vārdu daļas, un lielie un mazie burti netiek šķiroti.
- Skaitļi un datumi tiek salīdzināti kā teksts. „55” atrod rēķinu 55 un arī atlikumu 1,550.00.
- Pēdiņām nav īpašas nozīmes. Nerakstiet tās.
- Meklēts tiek visā sarakstā, ne tikai lapā, kurā atrodaties.
- Meklēts tiek tikai redzamajās kolonnās. Lai meklētu pēc kaut kā cita, vispirms pievienojiet attiecīgo kolonnu ar `Edit columns`.
- Kolonnu kopsummas apakšā mainās uz atrasto rindu kopsummu.

::: example
Klients jautā par kaut ko, ko pircis 2015. gada sākumā. Cilnē `Sales Invoices` meklējiet klienta nosaukumu kopā ar „2015”, lai redzētu tikai šos rēķinus.
:::

## Kārtošana

Noklikšķiniet uz kolonnas virsraksta, lai sakārtotu sarakstu pēc šīs kolonnas. Noklikšķiniet vēlreiz, lai secību apgrieztu.

Kārtošana un meklēšana darbojas kopā: vispirms sakārtojiet un tad meklējiet vai otrādi, un abas paliek spēkā. `Copy to clipboard` un pakešu darbības izmanto sarakstu tādu, kādu esat to sašaurinājis.

## Pārvietošanās pa ierakstiem

Kad no saraksta atverat ierakstu ar `View`, bultiņas skatīšanas ekrāna augšējā labajā stūrī aizved uz šī saraksta pirmo, iepriekšējo, nākamo un pēdējo ierakstu, neatgriežoties sarakstā. Starp bultiņām redzat, kur atrodaties, piemēram, 5 / 51.

Bultiņas seko sarakstam tādam, kāds tas bija, kad to atstājāt, ieskaitot meklēšanu un kārtošanas secību. Cilnē `Sales Invoices` sameklējiet klientu, atveriet pirmo rēķinu un pārejiet tikai pa šī klienta rēķiniem.

Precīzākiem filtriem izmantojiet [izvērsto vaicājumu](/reports/custom-reports/).

## Formas noklusējumi

`Form Defaults` nosaka, ar ko sākas jauns ieraksts šajā cilnē. Noklikšķiniet uz šīs pogas, aizpildiet formu tā, kā jāizskatās jaunam ierakstam, un noklikšķiniet uz `Update`. `Reset` notīra noklusējumus.

Noderīgākie noklusējumi:

| Cilne | Noklusējums |
|---|---|
| `Sales Invoices` | Atzīmēts `Automatic reference`; jūsu parastie apmaksas noteikumi laukā `Due date`; kājene ar maksājuma rekvizītiem; `Also acts as delivery note`, ja neizmantojat piegādes pavadzīmes (ekrānā „Piegādes piezīme”) |
| `Purchase Invoices` | `Also acts as goods receipt`, ja neizmantojat preču saņemšanas dokumentus |
| `Sales Quotes` | `Automatic reference`; dienu skaits laukā `Valid for` |
| `Receipts`, `Payments` | Jūsu galvenais bankas konts |
| Jebkurš dokuments | `Custom theme`; pielāgoto lauku vērtības |

Noklusējumi ietekmē tikai jaunus ierakstus. Lai mainītu esošos, izmantojiet `Batch Update`.

Kas jāzina:

- `Form Defaults` ir ne tikai dokumentu, bet arī ierakstu sarakstos: `Customers`, `Suppliers`, `Inventory Items` un citos.
- Datums nevar būt noklusējums. Jauni ieraksti sākas ar šodienas datumu.
- `Clone` un `Copy to` pārnes sākotnējā dokumenta saturu, un tas stājas noklusējumu vietā.

### Atsauces numuri

Dokumenta laukā `Reference` var ierakstīt jebkādu tekstu: savu numuru, čeka numuru, piegādātāja rēķina numuru. Ja tā vietā atzīmējat `Automatic reference`, Manager ieraksta numuru brīdī, kad noklikšķināt uz `Create`.

Automātiskais numurs ir par vienu lielāks nekā lielākais šī veida dokumentos jau izmantotais numurs. Lai atrastu lielāko, Manager katrā esošajā atsaucē ņem vērā tikai ciparus, bet burtus un pieturzīmes ignorē.

::: warning Prefiksi un automātiskā numerācija nav savienojami
Ja jūsu pēdējais rēķins tika ierakstīts kā „INV2018-45”, Manager to nolasa kā 201845, un nākamais automātiskais numurs ir 201846. Tajos dokumentu veidos, kurus numurējat automātiski, izmantojiet tikai skaitļus.
:::

Katram dokumentu veidam ir sava numuru secība. Pārdošanas rēķinus varat numurēt automātiski un pirkuma rēķinos joprojām ierakstīt pašu piegādātāju numurus.

Lai sāktu secību ar noteiktu numuru, ierakstiet šo numuru pirmajā dokumentā, bet no otrā dokumenta atzīmējiet `Automatic reference`.

## Kopēšana uz starpliktuvi

`Copy to clipboard` nokopē sarakstu tādu, kāds tas ir redzams, ar jūsu kolonnām, meklēšanu un kārtošanu, lai to varētu ielīmēt izklājlapā. Tā no Manager eksportē datus. Tas darbojas katrā sarakstā un katrā pārskatā.

## Pakešu darbības

Nolaižamais saraksts `Batch Operations` piedāvā:

| Darbība | Ko dara |
|---|---|
| `Batch Create` | Izveido daudzus ierakstus no izklājlapas rindām |
| `Batch Update` | Maina daudzus esošus ierakstus no izklājlapas rindām |
| `Batch Recode` | Daudzos ierakstos nomaina vienu lauku uz vienu un to pašu vērtību. Par kvīšu (cilne „Ieņēmumi”) un maksājumu rindu pārcelšanu uz citu kontu skatiet `Find & recode` sadaļā [Kvītis un maksājumi](/banking/receipts-and-payments/) |
| `Batch Delete` | Dzēš ierakstus, kurus atzīmējat |
| `Batch View` | Parāda daudzus dokumentus vienā lapā drukāšanai |

::: warning Vispirms izveidojiet dublējumu
Pakešu darbības maina daudz ko uzreiz, un visu kopā atsaukt nevar. Pirms lielas paketes izveidojiet [dublējumu](/admin/backup/).
:::

### Izveide paketē

Izmantojiet to, lai importētu klientus, piegādātājus, inventāra vienības, sākuma rēķinus vai jebko citu, kas jums ir izklājlapā.

1. Cilnē izvēlieties `Batch Operations` → `Batch Create`.
2. Noklikšķiniet uz `Copy to clipboard`. Tiek nokopēti **kolonnu virsraksti**, kādus sagaida Manager.
3. Ielīmējiet tos izklājlapā. Katram laukam iegūstat vienu virsrakstu.
4. Katram ierakstam aizpildiet vienu rindu. Nevajadzīgās kolonnas atstājiet tukšas.
5. Atlasiet virsrakstus un savas rindas, nokopējiet tās un ielīmējiet lodziņā programmā Manager.
6. Noklikšķiniet uz `Next`. Manager parāda, ko tas ir sapratis.
7. Pārbaudiet to un pēc tam noklikšķiniet uz `Batch Create`.

Padomi:

- Ja kolonna atsaucas uz citu ierakstu, piemēram, uz klientu rēķinā, varat ierakstīt šī ieraksta **nosaukumu vai kodu**.
- Neesat pārliecināts, ko kolonna sagaida? Izveidojiet vienu ierakstu ar roku, aizpildot visu, pēc tam atveriet `Batch Update` un nokopējiet to ārā. Šī rinda ir jūsu paraugs.
- Virsrakstu rindu saglabājiet tieši tādu, kādu to iedeva Manager.
- Vispirms izmēģiniet ar trim rindām.
- Datumiem un skaitļiem jābūt formātā, kas iestatīts sadaļā `Settings` → `Date & Number Format`.

### Atjaunināšana paketē

Tas pats ceļš turp un atpakaļ, tikai sākot no esošiem datiem.

1. Izvēlieties `Batch Update`. Ja vajadzīgi tikai daži ieraksti, vispirms sašauriniet sarakstu ar `Search` vai izvērsto vaicājumu.
2. `Copy to clipboard` nokopē ierakstus ar visiem to laukiem, ieskaitot atslēgas kolonnu, kas identificē katru ierakstu.
3. Ielīmējiet izklājlapā un mainiet, ko vajag. **Nemainiet un nedzēsiet atslēgas kolonnu** un saglabājiet visas pārējās kolonnas, arī tās, kuras nemaināt. Rindas, kuras nevēlaties mainīt, drīkst izdzēst.
4. Nokopējiet visu atpakaļ, `Next`, pārskatiet, `Batch Update`.

Tipiski pielietojumi: jaunas pārdošanas cenas visām vienībām; kontroles konts daudziem klientiem; `Also acts as delivery note` atzīmēšana visos agrākajos rēķinos.

`Batch Update` nevar pievienot ierakstus, jo jaunai rindai nav atslēgas. Tiem izmantojiet `Batch Create`.

### Pārkodēšana paketē

Katrā atlasītajā ierakstā iestata vienu lauku uz vienu vērtību. Tipisks pielietojums: darījumu pārcelšana no viena konta uz citu, kad apvienojat divus kontus.

### Dzēšana paketē

Atzīmējiet ierakstus un apstipriniet. Ierakstus, kurus aizsargā [bloķēšanas datums](/accountants/lock-date/), un ierakstus, no kuriem ir atkarīgi citi ieraksti, nevar dzēst.

Tipiski pielietojumi: bankas izraksta dzēšana, ja tas importēts divreiz vai nepareizajā kontā, un paraugierakstu iztīrīšana. Vispirms izmantojiet `Search`, lai sarakstā būtu tikai tās rindas, kuras gribat dzēst.

### Skats paketē

Parāda atlasītos dokumentus citu aiz cita vienā lapā. Izdrukājiet lapu, lai izdrukātu tos visus: mēneša rēķinus, algu izmaksas algas lapas, dienas piegādes pavadzīmes. Lai iegūtu visu vienā PDF failā, drukājiet un izvēlieties sava datora printeri „Saglabāt kā PDF”.

::: example
Klients ir pārstājis maksāt. Cilnē `Sales Invoices` sameklējiet klienta nosaukumu, izvēlieties `Batch View`, atzīmējiet kavētos rēķinus un izdrukājiet vienu kopiju komplektu, ko nosūtīt kopā ar atgādinājumu.
:::

## Klonēšana un kopēšana uz citu dokumentu

Dokumenta skatīšanas ekrānā:

- `Clone` sāk jaunu tāda paša veida dokumentu ar tādu pašu saturu.
- `Copy to` no tā sāk cita veida dokumentu: no piedāvājuma pasūtījumu, no pasūtījuma rēķinu, no rēķina kredītrēķinu (ekrānā „Kredīta piezīme”), no rēķina kvīti, no jebkura dokumenta atkārtotu transakciju.

Neviena no tām neko nesaglabā, kamēr neesat noklikšķinājis uz `Create`, tāpēc jauno dokumentu vispirms varat mainīt.

Klons kopē visu, izņemot atsauci. Atsauce sākumā ir tukša vai arī `Automatic reference`, ja tāds ir jūsu formas noklusējums, tāpēc klons nekad neatkārto oriģināla numuru. Pirms saglabāšanas pārbaudiet datumu.

`Copy to` piedāvā tikai tos dokumentu veidus, kuru cilne ir ieslēgta. Ja vienības tiek kopētas no pārdošanas dokumenta uz pirkuma dokumentu vai otrādi, jaunajā dokumentā pārbaudiet cenas un kontus.

Arī pārskatiem ir `Clone`. Tas kopē pārskata iestatījumus, nevis skaitļus: klonējiet iepriekšējā perioda pārskatu un nomainiet datumus.

## Aprēķini skaitļu laukos

Formu skaitļu laukos, piemēram, `Qty`, `Unit price` un `Amount`, skaitļa vietā var ierakstīt aprēķinu. Ierakstiet `3*12.5`, `1200/12` vai `(40+25)*2`, un Manager izmantos rezultātu. Izmantojiet `+`, `-`, `*`, `/` un iekavas, bet vienādības zīmi nerakstiet.

Kopsummas formā tiek atjauninātas rakstīšanas laikā. Ja aprēķins nav pabeigts vai nav derīgs, lauks ir atzīmēts kā kļūdains, līdz to izlabojat. Tiek saglabāts tikai rezultāts: vēlāk rediģējot ierakstu, redzat skaitli, nevis aprēķinu.

## Pielikumi

Dokumenta skatīšanas ekrānā, kā arī tādu ierakstu kā klienti, piegādātāji un inventāra vienības skatīšanas ekrānā varat pievienot failus: skenētu rēķinu, parakstītu līgumu, čeka fotoattēlu.

- Lai pievienotu failu, skatīšanas ekrāna apakšā noklikšķiniet uz `New Attachment` un izvēlieties failu vai arī ievelciet failu šajā laukumā.
- Noklikšķiniet uz pielikuma nosaukuma, lai to atvērtu. Tā noņemšana no ieraksta neskar sākotnējo failu jūsu datorā.
- `Attachments` uzņēmuma augšējā labajā stūrī uzskaita visus pievienotos failus kopā ar ierakstu, kuram tie pieder. Lai failu pārdēvētu, izmantojiet tur `Edit`.
- Kad dokumentu [sūtāt pa e-pastu](/customize/email/), kopā ar to varat nosūtīt arī tā pielikumus.

Pievienotie faili tiek glabāti atsevišķi no pārējiem uzņēmuma datiem. Veidojot [dublējumu](/admin/backup/), atzīmējiet `Attachments`, citādi tie netiks iekļauti.

## Mapes

Daži faili neattiecas ne uz vienu konkrētu darījumu: gada nodokļu deklarācija, nomas līgums, apdrošināšanas polise. Mape ir vieta, kur tos pievienot.

Ar `Customize` ieslēdziet cilni `Folders`, noklikšķiniet uz `New Folder` un laukā `Description` ierakstiet aprakstu, piemēram, „2025. gada nodokļu dokumenti”. Pēc tam atveriet mapi ar `View` un pievienojiet failus tāpat kā jebkuram citam ierakstam.

Mape nekādi neietekmē jūsu kontus. Lai par katru mapi reģistrētu vairāk informācijas, pievienojiet [pielāgotu lauku](/customize/custom-fields/), kas izvietots mapēs, un rādiet to kā kolonnu.
