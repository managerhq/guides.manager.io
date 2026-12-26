---
title: "Gada slēgšana un nesadalītā peļņa"
description: "Programmā Manager nav slēguma ieraksta. Kā darbojas nesadalītā peļņa, kas jādara finanšu gada beigās, un kontrolsaraksts."
navTitle: "Gada slēgšana"
sourceHash: "44fa56712d7b"
---
Daudzās grāmatvedības sistēmās gadu „slēdz”: process pārceļ gada peļņu uz nesadalīto peļņu un atiestata ieņēmumu un izdevumu kontus uz nulli. Programmā Manager šāda procesa nav, jo tas nav vajadzīgs.

## Kā tas darbojas

Katra summa, kas iegrāmatota ieņēmumu vai izdevumu kontā, tajā pašā brīdī tiek ieskaitīta arī bilances postenī `Retained earnings` (tā Manager sauc nesadalīto peļņu).

Tātad:

- **Bilance vienmēr ietver peļņu līdz attiecīgajam datumam.** Jebkurā datumā `Retained earnings` ir visa līdz šim datumam jebkad reģistrētā peļņa un zaudējumi, kā arī viss, kas kontā `Retained earnings` iegrāmatots tieši.
- **Peļņas vai zaudējumu aprēķins tikai saskaita datumu diapazonu.** Par laiku no 1. janvāra līdz 31. decembrim tas rāda šo gadu. Jauns gads sākas no nulles tāpēc, ka prasāt citus datumus.

::: owner
Iedomājieties automašīnu. Odometrs rāda visus jebkad nobrauktos kilometrus: tā ir nesadalītā peļņa. Brauciena skaitītājs rāda kilometrus kopš brīža, kad pēdējo reizi izvēlējāties sākt skaitīt: tas ir peļņas vai zaudējumu aprēķins. Sākt jaunu gadu nozīmē nospiest brauciena skaitītāja pogu. Ar odometru nekas nenotiek.
:::

Cilnē `Summary` labajā pusē redzamā `Net profit (loss)` jau ir iekļauta kreisās puses postenī `Retained earnings`.

## Ko programmā Manager nozīmē „pāreja uz jaunu gadu”

Tikai vienu: nomainiet datumus, uz kuriem skatāties.

1. Cilnē `Summary` noklikšķiniet uz `Edit`.
2. Atzīmējiet `Show balances for specified period`.
3. Laukā `From` iestatiet jaunā finanšu gada pirmo dienu.
4. Noklikšķiniet uz `Update`.

Pārskatiem izveidojiet jaunu pārskatu vai klonējiet pagājušā gada pārskatu un nomainiet tā datumus.

## Kā redzēt gada peļņu atsevišķi no iepriekšējiem gadiem

Bilance rāda vienu `Retained earnings` skaitli. Lai redzētu, no kā tas sastāv, izmantojiet `Reports` → `Statement of Changes in Equity`. Par nesadalīto peļņu tas rāda atlikumu perioda sākumā, perioda peļņu vai zaudējumus, citas kustības un atlikumu perioda beigās.

## Peļņas nodošana īpašniekiem

Tas, kas notiek ar peļņu, ir atkarīgs no uzņēmuma veida. Nekas no tā nenotiek automātiski.

| Uzņēmums | Kas parasti notiek | Kā |
|---|---|---|
| Individuālais komersants | Peļņa pieder īpašniekam. Daudzi to atstāj kontā `Retained earnings`; daži to pārceļ uz īpašnieka kapitāla kontu | Žurnāla ieraksts: debetā `Retained earnings`, kredītā `Capital Accounts` → īpašnieks |
| Personālsabiedrība | Peļņu sadala starp biedriem atbilstoši līgumam | Žurnāla ieraksts: debetā `Retained earnings`, kredītā katra biedra kapitāla konts |
| Kapitālsabiedrība | Peļņa paliek kontā `Retained earnings`, līdz tiek izsludinātas dividendes | Žurnāla ieraksts: debetā `Retained earnings`, kredītā konts „Izmaksājamās dividendes” |

Piemēri ar skaitļiem ir ceļvedī [Žurnāla ieraksti](/accountants/journal-entries/).

## Vienkāršāks risinājums individuālajiem komersantiem

Ja esat vienīgais īpašnieks, visa peļņa ir jūsu, un tāpat arī viss, kas ir kontā `Retained earnings`. Tad varat pilnībā iztikt bez kapitāla kontiem un gada beigu pārcelšanas.

1. Atveriet `Settings` → `Chart of Accounts`, noklikšķiniet uz `Edit` blakus `Retained earnings` un pārdēvējiet to, piemēram, par „Īpašnieka kapitālu”.
2. Kad ieguldāt naudu uzņēmumā, reģistrējiet kvīti (cilne „Ieņēmumi”) šajā kontā. Kad izņemat naudu, reģistrējiet maksājumu šajā kontā.
3. Piešķiriet šīm rindām vienādu aprakstu, piemēram, „Izņēmumi” un „Ieguldītie līdzekļi”.

Tad bilancē ir tikai viena pašu kapitāla rinda. Lai redzētu, cik šogad esat izņēmis, izveidojiet pārskatu `Statement of Changes in Equity` par gadu: konta kustības tiek summētas pēc apraksta, tāpēc visas rindas ar aprakstu „Izņēmumi” parādās kā viens skaitlis blakus gada peļņai.

Tas der tikai uzņēmumam ar vienu īpašnieku. Ja ir biedri vai akcionāri, jums jāzina katras personas daļa, un tieši tam ir paredzēti [kapitāla konti](/assets/capital-accounts/).

## Gada beigu kontrolsaraksts

| Solis | Ceļvedis |
|---|---|
| Saskaņojiet katru bankas kontu ar tā izrakstu gada beigu datumā | [Bankas konta saskaņošana](/banking/reconciliation/) |
| Iztukšojiet kontu `Suspense` un sakārtojiet nekategorizētos bankas darījumus | [Pagaidu konts „Aizkavēšanās”](/accountants/suspense/) |
| Pārskatiet `Aged Receivables`. Norakstiet parādus, kas netiks samaksāti | [Klienti](/sales/customers/) |
| Pārskatiet `Aged Payables`. Pārbaudiet, vai nav vēl neievadītu piegādātāju rēķinu | [Piegādātāji](/purchases/suppliers/) |
| Saskaitiet krājumus. Norakstiet iztrūkumus. Palaidiet `Inventory Cost Correction` | [Krājumu izmaksu noteikšana](/inventory/costing/) |
| Ievadiet gada nolietojumu | [Pamatlīdzekļi un nolietojums](/assets/fixed-assets/) |
| Ievadiet uzkrājumus un priekšapmaksas | [Žurnāla ieraksti](/accountants/journal-entries/) |
| Ievadiet valūtas kursus gada beigu datumā, ja jums ir ārvalstu valūtas | [Valūtu iestatīšana](/currencies/setup/) |
| Salīdziniet `Tax payable` ar savām nodokļu deklarācijām | [Nodokļu pārskati](/tax/tax-reports/) |
| Sagatavojiet peļņas vai zaudējumu aprēķinu, bilanci un apgrozījuma pārskatu (ekrānā „Izpētes bilance”) | [Finanšu pārskati](/reports/financial-statements/) |
| Izveidojiet dublējumu un saglabājiet to | [Dublēšana un atjaunošana](/admin/backup/) |
| Iestatiet bloķēšanas datumu uz gada beigu datumu | [Bloķēšanas datums](/accountants/lock-date/) |
| Pārceliet cilnes `Summary` periodu uz jauno gadu | Skatiet iepriekš |
