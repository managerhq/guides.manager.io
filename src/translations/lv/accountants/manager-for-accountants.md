---
title: "Manager grāmatvežiem"
description: "Ar ko Manager atšķiras, ja divkāršo ierakstu jau pārzināt. Virsgrāmata, kontroles konti, gada slēgšana un tas, kas jūs pārsteigs."
sourceHash: "4dc3ee6ed1d7"
---
Ja esat strādājis ar citām grāmatvedības programmām, lielākā daļa Manager jums šķitīs pazīstama. Daži uzbūves lēmumi tomēr atšķiras tik ļoti, ka par tiem ir vērts zināt, pirms sākat darbu. Šajā lapā tie ir uzskaitīti kopā ar saitēm uz sīkāku skaidrojumu.

## Virsgrāmata tiek atvasināta, nevis glabāta

Manager glabā dokumentus: kvītis (cilne „Ieņēmumi”), maksājumus, rēķinus, algas lapas, žurnāla ierakstus. Virsgrāmatas (ekrānā „Galvenā grāmata”) grāmatojumus tas neglabā. Virsgrāmata tiek izveidota no dokumentiem ikreiz, kad ir vajadzīgs kāds skaitlis.

Sekas:

- **Nav grāmatošanas soļa, nav pakešu, nav neiegrāmatota stāvokļa.** Saglabāts dokuments jau ir virsgrāmatā.
- **Labojumi pārgrāmato vēsturi.** Ja maināt vecu rēķinu, inventāra vienībai piesaistīto kontu, klienta kontroles kontu vai nodokļu koda likmi, virsgrāmata mainās visiem skartajiem darījumiem to sākotnējos datumos.
- **Dzēšana neatstāj storno ierakstu.** Revīzijas izsekojamību nodrošina nevis storno ierakstu ķēde, bet ekrāns `History`, kurā reģistrēta katra izveide, labošana un dzēšana ar vērtībām pirms un pēc izmaiņām.
- **Par periodu neaizskaramību atbildat jūs.** Kad par periodu ir iesniegti pārskati, izmantojiet [bloķēšanas datumu](/accountants/lock-date/).

## Gada slēgšanas nav

Peļņas vai zaudējumu aprēķina konti nekad netiek slēgti uz pašu kapitālu. Katrs grāmatojums peļņas vai zaudējumu aprēķina kontā tajā pašā brīdī tiek ieskaitīts arī bilances postenī `Retained earnings` (tā Manager sauc nesadalīto peļņu). Tāpēc bilance jebkurā datumā rāda nesadalīto peļņu kopā ar rezultātu līdz šim datumam, un tā vienmēr ir līdzsvarā.

Peļņas vai zaudējumu aprēķins vienkārši saskaita ieņēmumu un izdevumu kontus starp diviem datumiem. Jauns gads sākas no nulles tāpēc, ka izvēlaties jaunus datumus. Skatiet [Gada slēgšana](/accountants/year-end/).

## Palīggrāmatas automātiski ir kontroles konti

Klienti, piegādātāji, bankas konti, darbinieki, inventāra vienības, pamatlīdzekļi (ekrānā „Ilgtermiņa aktīvi”), ieguldījumi, kapitāla konti un īpašie konti ir palīggrāmatas. Katra no tām tiek apkopota kontroles kontā, ko Manager izveido, kad pievienojat pirmo ierakstu: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` un tā tālāk.

- Kontroles kontā nevar grāmatot, nenorādot apakškontu. Rindā ar kontu `Accounts receivable` jānorāda klients. Ja apakškonta nav, summa nonāk kontā `Suspense`.
- Palīggrāmata vienmēr sakrīt ar savu kontroles kontu, jo tie ir vieni un tie paši dati.
- Varat izveidot papildu kontroles kontus un piesaistīt tiem atsevišķus klientus, bankas kontus vai aktīvus, piemēram, lai kredītkarti parādītu kā saistības. Skatiet [Kontroles konti](/accountants/control-accounts/).

## Kontu plāns sākumā ir gandrīz tukšs

Nav kontu plāna veidnes un nav lauka konta „veids”. Konta būtību nosaka vieta, kur to ieliekat: bilances pusē zem `Assets`, `Liabilities` vai `Equity`, vai peļņas vai zaudējumu aprēķina pusē ieņēmumu vai izdevumu grupā. Peļņas vai zaudējumu aprēķina izkārtojumu jūs veidojat pats ar grupām un starpsummām. Skatiet [Kontu plāns](/accountants/chart-of-accounts/).

Kontu kodi nav obligāti.

## Pagaidu konts pārbaudes kļūdu vietā

Manager labāk saglabā nepabeigtu dokumentu un to atzīmē, nevis atsakās saglabāt. Rinda bez konta, nelīdzsvarots žurnāla ieraksts vai nekategorizēts bankas imports neizskaidroto summu iegrāmato pagaidu kontā `Suspense`, kas cilnē `Summary` redzams tikai tad, ja tam ir atlikums. Skatiet [Pagaidu konts „Aizkavēšanās”](/accountants/suspense/).

## Uzskaite pēc uzkrāšanas principa, kases princips pēc pieprasījuma

Grāmatvedība vienmēr tiek kārtota pēc uzkrāšanas principa. Kases princips ir pārskatu iespēja (`Accounting method`) finanšu pārskatos un nodokļu pārskatos; to aprēķina uzreiz, atzīstot katru rēķinu proporcionāli samaksātajai summai. Viena grāmatvedība dod abus skatus. Skatiet [Peļņa nav nauda](/concepts/profit-vs-cash/).

## Maksājumi tiek attiecināti automātiski, ja nenorādāt citādi

Kvīts, kas klientam iegrāmatota kontā `Accounts receivable`, neizvēloties rēķinu, tiek attiecināta uz šī klienta rēķiniem, sākot ar agrāko apmaksas termiņu. Tas pats attiecas uz piegādātājiem. Lai to mainītu, rindā izvēlieties rēķinu. Skatiet [Maksājumu saņemšana](/sales/getting-paid/).

## Ārvalstu valūta tiek pārvērtēta pārskatos, nekad ar ierakstu

Ārvalstu valūtas atlikumi (bankas konti, klienti, piegādātāji, darbinieki, īpašie konti) ikreiz, kad veidojat pārskatu, tiek pārrēķināti pēc jaunākā valūtas kursa pārskata datumā vai pirms tā. Starpība nonāk kontā `Foreign exchange gains (losses)`. Pārvērtēšanas žurnāla ierakstu jūs nekad neveicat. Realizētās un nerealizētās summas peļņas vai zaudējumu aprēķinā netiek nodalītas; realizēto daļu rāda atsevišķs pārskats. Skatiet [Valūtas kursa peļņa un zaudējumi](/currencies/gains-and-losses/).

## Krājumi: nepārtrauktā uzskaite ar pašizmaksas aprēķina soli, ko palaižat jūs

Krājumu uzskaite ir nepārtraukta. Pirkumi debetē kontu `Inventory on hand`. Pārdošana rēķina datumā iegrāmato pārdošanas pašizmaksu, izmantojot vienības izmaksas ar datumu. Šīs vienības izmaksas netiek uzturētas automātiski: jūs palaižat `Inventory Cost Correction`, kas no darījumu vēstures aprēķina slīdošo vidējo svērto cenu un tās atjaunina. Kamēr to neesat izdarījis, vienības bez vienības izmaksām pārdošana iegrāmato nulles izmaksas. Skatiet [Krājumu izmaksu noteikšana](/inventory/costing/).

Daudzumi tiek uzskaitīti divās dimensijās, pēc īpašumtiesībām un pēc fiziskās atrašanās vietas, lai būtu redzamas preces, par kurām rēķins ir izrakstīts, bet kuras vēl nav piegādātas. Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

## Nolietojumu ievada, nevis ieplāno

Automātiska nolietojuma aprēķina nav. Darba lapas pārskats aprēķina summas pēc atlikuma samazināšanas metodes un var izveidot ierakstu jūsu vietā; visu pārējo ievadāt kā summu. Skatiet [Pamatlīdzekļi un nolietojums](/assets/fixed-assets/).

## Sākuma atlikumiem nav datuma

Sākuma atlikumus ievada sadaļā `Settings` → `Starting Balances`. Tie atrodas pirms ikviena datēta darījuma, un katrs no tiem tiek līdzsvarots ar kontu `Retained earnings`, tāpēc nav sākuma žurnāla ieraksta, kas būtu jāsabalansē. Debitoru un kreditoru parādus ievada kā atsevišķus neapmaksātus rēķinus. Skatiet [Sākuma atlikumi](/accountants/starting-balances/).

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
