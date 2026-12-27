---
title: "Manager grāmatvežiem"
description: "Ar ko Manager atšķiras, ja divkāršo ierakstu jau pārzināt, un kāpēc tas ir veidots tieši tā. Virsgrāmata, kontroles konti, gada slēgšana un vēl citas lietas."
sourceHash: "aa8c8382c328"
---
Ja esat strādājis ar citām grāmatvedības programmām, lielākā daļa Manager jums šķitīs pazīstama. Dažas lietas darbojas citādi, un katrai ir savs iemesls. Šajā lapā ir izskaidrots, kas tās ir un ko jūs ar tām iegūstat, skaidri pateikts, kur šāda uzbūve atstāj darbu jums, un dotas saites uz sīkāku skaidrojumu.

## Virsgrāmata tiek atvasināta, nevis glabāta

Manager glabā dokumentus: kvītis (cilne „Ieņēmumi”), maksājumus, rēķinus, algas lapas, žurnāla ierakstus. Virsgrāmatas (ekrānā „Galvenā grāmata”) grāmatojumus tas neglabā. Virsgrāmata tiek izveidota no dokumentiem ikreiz, kad ir vajadzīgs kāds skaitlis, tāpēc virsgrāmata un dokumenti nekad nevar nesakrist.

Ko tas jums dod:

- **Saglabāts dokuments jau ir virsgrāmatā.** Nav grāmatošanas soļa, nav pakešu un nav neiegrāmatota stāvokļa, kam būtu jāseko.
- **Kļūdu labojat tur, kur tā radusies.** Izlabojiet vecu rēķinu, inventāra vienībai piesaistīto kontu, klienta kontroles kontu vai nodokļu koda likmi, un katrs skartais darījums ir pareizs savā sākotnējā datumā. Nav storno un atkārtotu ierakstu, kas vēlāk būtu jāskaidro.
- **Revīzijas izsekojamība ir pilnīga bez storno ierakstiem.** Ekrānā `History` ir reģistrēta katra izveide, labošana un dzēšana ar vērtībām pirms un pēc izmaiņām.
- **Jūs izlemjat, kad periods ir galīgs.** Kad par periodu ir iesniegti pārskati, iestatiet [bloķēšanas datumu](/accountants/lock-date/), un nekas šajā datumā vai pirms tā vairs nevar mainīties.

## Gada slēgšanai nav vajadzīgs slēguma ieraksts

Peļņas vai zaudējumu aprēķina konti nekad netiek slēgti uz pašu kapitālu, jo tas nav vajadzīgs. Katrs grāmatojums peļņas vai zaudējumu aprēķina kontā tajā pašā brīdī tiek ieskaitīts arī bilances postenī `Retained earnings` (tā Manager sauc nesadalīto peļņu). Tāpēc bilance jebkurā datumā rāda nesadalīto peļņu kopā ar rezultātu līdz šim datumam, un tā vienmēr ir līdzsvarā.

Peļņas vai zaudējumu aprēķins saskaita ieņēmumu un izdevumu kontus starp jebkuriem diviem datumiem, tāpēc jauns gads sākas no nulles tādēļ, ka izvēlaties jaunus datumus. Nav slēgšanas procedūras, kas būtu jāpalaiž, un nekas nav jāatver no jauna, ja jālabo iepriekšējā gada skaitlis. Par jebkuru periodu pārskatu var sagatavot tāpat: par finanšu gadu, kalendāro gadu vai pēdējiem divpadsmit mēnešiem. Skatiet [Gada slēgšana](/accountants/year-end/).

## Palīggrāmatas automātiski ir kontroles konti

Klienti, piegādātāji, bankas konti, darbinieki, inventāra vienības, pamatlīdzekļi (ekrānā „Ilgtermiņa aktīvi”), ieguldījumi, kapitāla konti un īpašie konti ir palīggrāmatas. Katra no tām tiek apkopota kontroles kontā, ko Manager izveido, kad pievienojat pirmo ierakstu: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` un tā tālāk.

- Kontroles kontā nevar grāmatot, nenorādot apakškontu. Rindā ar kontu `Accounts receivable` jānorāda klients. Ja apakškonta nav, summa nonāk kontā `Suspense`.
- Palīggrāmata vienmēr sakrīt ar savu kontroles kontu, jo tie ir vieni un tie paši dati.
- Varat izveidot papildu kontroles kontus un piesaistīt tiem atsevišķus klientus, bankas kontus vai aktīvus, piemēram, lai kredītkarti parādītu kā saistības. Skatiet [Kontroles konti](/accountants/control-accounts/).

## Kontu plānu veidojat jūs pats

Kontu plānam gandrīz nav noteiktas struktūras. Peļņas vai zaudējumu aprēķina izkārtojumu jūs veidojat pats ar grupām, ligzdotām grupām un starpsummām, tāpēc daudzpakāpju aprēķins ar bruto peļņu, pamatdarbības peļņu un jebkuru citu starpsummu, ko uzrādāt, ir tikai izkārtojuma jautājums. Nav lauka konta „veids”: konta būtību nosaka vieta, kur to ieliekat, bilances pusē zem `Assets`, `Liabilities` vai `Equity`, vai peļņas vai zaudējumu aprēķina pusē ieņēmumu vai izdevumu grupā. Tāpēc konta veids un tā vieta pārskatos nevar nesakrist.

Tā paša iemesla dēļ nav kontu plāna veidnes. Jauns uzņēmums sāk tikai ar dažiem kontiem, un kontroles konti parādās, kad sākat izmantot funkcijas, tāpēc kontu plānā ir tas, kas uzņēmumam vajadzīgs, nevis noklusējuma saraksts, kas jāīsina. Cena par to ir tāda, ka sākotnējā iestatīšana ir darbs, ko veicat ar roku. Skatiet [Kontu plāns](/accountants/chart-of-accounts/).

Kontu kodi nav obligāti.

## Nepabeigti ieraksti tiek saglabāti un atzīmēti, nevis noraidīti

Manager saglabā nepabeigtu dokumentu un to atzīmē, nevis atsakās saglabāt. Rinda bez konta, nelīdzsvarots žurnāla ieraksts vai nekategorizēts bankas imports neizskaidroto summu iegrāmato pagaidu kontā `Suspense`. Darbs nekad netiek zaudēts vienas trūkstošas detaļas dēļ, grāmatvedība joprojām ir līdzsvarā, un viss, kam jāpievērš uzmanība, ir vienuviet. Konts `Suspense` cilnē `Summary` redzams tikai tad, ja tam ir atlikums, tāpēc sakārtotā grāmatvedībā tas neparādās. Skatiet [Pagaidu konts „Aizkavēšanās”](/accountants/suspense/).

## Uzskaite pēc uzkrāšanas principa, kases princips pēc pieprasījuma

Grāmatvedība vienmēr tiek kārtota pēc uzkrāšanas principa. Kases princips ir pārskatu iespēja (`Accounting method`) finanšu pārskatos un nodokļu pārskatos; to aprēķina uzreiz, atzīstot katru rēķinu proporcionāli samaksātajai summai. Viena grāmatvedība dod abus skatus. Skatiet [Peļņa nav nauda](/concepts/profit-vs-cash/).

## Maksājumi tiek attiecināti automātiski, ja nenorādāt citādi

Kvīts, kas klientam iegrāmatota kontā `Accounts receivable`, neizvēloties rēķinu, tiek attiecināta uz šī klienta rēķiniem, sākot ar agrāko apmaksas termiņu. Tas pats attiecas uz piegādātājiem. Lai to mainītu, rindā izvēlieties rēķinu. Skatiet [Maksājumu saņemšana](/sales/getting-paid/).

## Ārvalstu valūta tiek pārvērtēta pārskatos, nekad ar ierakstu

Ārvalstu valūtas atlikumi (bankas konti, klienti, piegādātāji, darbinieki, īpašie konti) ikreiz, kad veidojat pārskatu, tiek pārrēķināti pēc jaunākā valūtas kursa pārskata datumā vai pirms tā. Starpība nonāk kontā `Foreign exchange gains (losses)`. Tāpēc bilance jebkurā datumā jau ir pārvērtēta: nav mēneša beigu pārvērtēšanas žurnāla ieraksta, kas būtu jāiegrāmato, un nav arī tāda, kas nākamajā mēnesī būtu jāstornē.

Peļņas vai zaudējumu aprēķins rāda vienu skaitli par valūtas kursa starpībām, realizētās un nerealizētās kopā. Kopsummu var aprēķināt ātri. Sadalījumu nevar, jo tam jāiziet cauri katram perioda darījumam ārvalstu valūtā, tāpēc to aprēķina tikai tad, kad to pieprasāt, atsevišķā pārskatā. Tā finanšu pārskati paliek ātri, un sadalījums paliek kopsummas analīze, nevis grāmatojums jūsu grāmatvedībā. Skatiet [Valūtas kursa peļņa un zaudējumi](/currencies/gains-and-losses/).

## Krājumi: nepārtrauktā uzskaite, un izmaksas mainās tikai tad, kad to nosakāt jūs

Krājumu uzskaite ir nepārtraukta. Pirkumi debetē kontu `Inventory on hand`. Pārdošana rēķina datumā iegrāmato pārdošanas pašizmaksu, izmantojot vienības izmaksas ar datumu. Vienības izmaksas tiek atjauninātas, kad palaižat `Inventory Cost Correction`, kas no darījumu vēstures aprēķina slīdošo vidējo svērto cenu un, pirms kaut kas tiek saglabāts, parāda, ko piedāvā mainīt.

Šis solis ir apzināts. Ja izmaksas tiktu pārrēķinātas automātiski, pirkums ar atpakaļejošu datumu nemanāmi mainītu pārdošanas pašizmaksu vēlākos mēnešos, iespējams, arī periodos, par kuriem pārskati jau ir iesniegti. Daudzas sistēmas no tā izvairās, pēc ieraksta ar atpakaļejošu datumu izmaksas nepārrēķinot nekad, un tad jums nav iespējas izlabot īstu kļūdu. Manager ļauj labot ar atpakaļejošu spēku, bet tikai tad, kad pats tā izlemjat, un pēc tam, kad esat redzējis izmaiņas. Tā kā vienības izmaksas ir saglabāti skaitļi, jūsu grāmatvedība nemainās arī tikai tāpēc, ka jauna Manager versija izmaksas aprēķina citādi.

Ko tas prasa no jums: palaidiet to regulāri un pirms pārskatu sagatavošanas. Kamēr to neesat izdarījis, vienības bez vienības izmaksām pārdošana iegrāmato nulles izmaksas. Skatiet [Krājumu izmaksu noteikšana](/inventory/costing/).

Daudzumi tiek uzskaitīti divās dimensijās, pēc īpašumtiesībām un pēc fiziskās atrašanās vietas, lai būtu redzamas preces, par kurām rēķins ir izrakstīts, bet kuras vēl nav piegādātas, un tāpat arī preces, kas ir piegādātas, bet par kurām rēķins vēl nav izrakstīts.

Īpašumtiesības seko rēķinam, nevis preču kustībai. Pārdošanas rēķins iegrāmato pārdošanu un pārdošanas pašizmaksu. Piegādes pavadzīme neiegrāmato neko. Tāpēc preces, ko esat piegādājis, bet par kurām rēķinu neesat izrakstījis, paliek kontā `Inventory on hand`, un ieņēmumi par tām vēl netiek reģistrēti. Pirkumu pusē preces, ko esat saņēmis, bet par kurām jums rēķins vēl nav izrakstīts, nav kontā `Inventory on hand`, un kreditoru parāds netiek reģistrēts.

Tas ir apzināts vienkāršojums. Visus grāmatojumus nosaka viens dokuments, tāpēc piegādes pavadzīmi vai preču saņemšanas dokumentu var ievadīt, mainīt vai izlaist, neizmainot neviena konta atlikumu, un uzņēmumam, kas tos nekad neizmanto, grāmatvedība tāpat ir pareiza.

Ko tas prasa no jums: ja pārdošana jāatzīst brīdī, kad preces tiek izsniegtas, datējiet rēķinu ar šo dienu. `Qty to invoice` un `Qty awaiting invoice` parāda, kas ir pārvietots bez rēķina, lai varat to pārbaudīt pirms pārskatu sagatavošanas. Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

## Nolietojumu ievada, nevis ieplāno

Manager neglabā nolietojuma grafiku katram aktīvam un pats nolietojumu neiegrāmato. Katra perioda nolietojumu ievadāt jūs, tāpēc grāmatvedībā nenonāk nekas, ko neesat redzējis. Darba lapas pārskats aprēķina summas pēc atlikuma samazināšanas metodes un var izveidot ierakstu jūsu vietā; jebkurai citai metodei summu aprēķināt un ievadāt pats. Ja aktīvu ir daudz, tas ir vairāk darba nekā ieplānots aprēķins. Skatiet [Pamatlīdzekļi un nolietojums](/assets/fixed-assets/).

## Sākuma atlikumiem nav datuma

Sākuma atlikumus ievada sadaļā `Settings` → `Starting Balances`. Tie atrodas pirms ikviena datēta darījuma, un katrs no tiem tiek līdzsvarots ar kontu `Retained earnings`, tāpēc nav sākuma žurnāla ieraksta, kas būtu jāsabalansē, un tos varat ievadīt pa vienai sadaļai, jebkurā secībā. Debitoru un kreditoru parādus ievada kā atsevišķus neapmaksātus rēķinus. Skatiet [Sākuma atlikumi](/accountants/starting-balances/).

## Darbs ar klientiem

- Klients, kurš lieto darbvirsmas izdevumu, var jums nosūtīt dublējuma failu. Jūs to importējat, strādājat un nosūtāt dublējumu atpakaļ. Datus vienlaikus drīkst ievadīt tikai viens no jums.
- Servera vai mākoņa izdevumā klients pievieno jūs kā lietotāju. Skatiet [Lietotāji un atļaujas](/admin/users-and-permissions/).
- Masveida izmaiņas veic, nokopējot sarakstu izklājlapā, to rediģējot un ielīmējot atpakaļ. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).

## Īsa uzziņa

| Ko vēlaties | Kur doties |
|---|---|
| Apskatīt apgrozījuma pārskatu | `Reports` → `Trial Balance` |
| Apskatīt viena konta virsgrāmatu | Noklikšķiniet uz tā atlikuma cilnē `Summary` vai atveriet `Reports` → `General Ledger Transactions` |
| Iegrāmatot korekciju | `Journal Entries` |
| Redzēt, ko dokuments iegrāmato | [Ko grāmato katrs darījums](/reference/postings/) |
| Bloķēt periodu | `Settings` → `Lock Date` |
| Redzēt, kurš ko mainījis | `History`, uzņēmuma augšējā labajā stūrī |
