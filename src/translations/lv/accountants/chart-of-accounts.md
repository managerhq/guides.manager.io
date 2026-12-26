---
title: "Kontu plāns"
description: "Kā izveidot savu kontu sarakstu. Grupas, starpsummas, konti, ko Manager pievieno pats, un kā izkārtojums nosaka jūsu pārskatus."
sourceHash: "ec0c81c82ef0"
---
Kontu plāns ir kontu saraksts, pa kuriem tiek sakārtoti jūsu darījumi. Programmā Manager tas ir arī cilnes `Summary`, bilances un peļņas vai zaudējumu aprēķina izkārtojums: secība, ko iestatāt šeit, ir secība, kādā tie tiek rādīti.

Atveriet to sadaļā `Settings` → `Chart of Accounts`.

## Divas puses

Ekrānā ir divi paneļi.

| Panelis | Saturs | Pogas |
|---|---|---|
| `Balance Sheet` | Trīs nemainīgi virsraksti: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Jūsu ieņēmumu un izdevumu grupas un konti | `New Group`, `New Account`, `New Total` |

Katrā rindā ir poga `Edit` un bultiņas rindas pārvietošanai uz augšu vai uz leju.

Nav jāizvēlas nekāds „konta veids”. Konts ir aktīvs tāpēc, ka ielikāt to zem `Assets`. Tas ir izdevumu konts tāpēc, ka ielikāt to izdevumu grupā.

Virsrakstus `Assets` un `Liabilities` pārdēvēt nevar. Virsrakstu `Equity` var: noklikšķiniet blakus tam uz `Edit` un nosauciet to, piemēram, par „Biedru līdzekļiem” klubam vai „Uzkrātajiem līdzekļiem” labdarības organizācijai.

## Vispirms plānojiet, tad veidojiet

Kontu plāns nosaka, ko jums spēs pateikt pārskati, tāpēc pirms darījumu ievadīšanas veltiet tam dažas minūtes.

- **Sāciet ar veidlapām, kas jums jāiesniedz.** Ja nodokļu deklarācijā transportlīdzekļu izdevumi un komandējumu izdevumi jānorāda atsevišķi, veidojiet tiem atsevišķus kontus. Daudz vieglāk ir grāmatot kontos, kas atbilst veidlapai, nekā pēdējā brīdī sadalīt vienu kontu.
- **Padomājiet, ko vēlēsieties salīdzināt.** Izveidojiet vienu kontu katram skaitlim, ko vēlaties redzēt mēnesi pret mēnesi vai gadu pret gadu. Nevāciet detaļas, kuras nekad neizmantosiet.
- **Veidojiet kontus, kas kalpos ilgi.** Kontu, kurā ir darījumi, nevar izdzēst. „Pasākumi” ir labs konts. „2026. gada labdarības vakariņas” nav: tas jūsu pārskatos būs redzams vēl pēc gadiem. Vienreizējiem darbiem izmantojiet [projektu](/accountants/divisions-and-projects/) un nekad neveidojiet kontu katram klientam.
- **Pierakstiet, kas kur jāgrāmato.** Viena rinda par katru kontu, kurā pateikts, kādi darījumi tajā iederas, palīdzēs tam, kurš kārtos grāmatvedību pēc jums.

::: tip Izmēģiniet to testa uzņēmumā
Izveidojiet otru uzņēmumu, uzbūvējiet tajā kontu plānu un ievadiet dažus tipiskus darījumus. Apskatiet cilni `Summary` un pārskatus. Izmest testa uzņēmumu ir vieglāk nekā pārkārtot īstu grāmatvedību.
:::

## Ieņēmumu vai izdevumu konta pievienošana

1. Pusē `Profit and Loss Statement` noklikšķiniet uz `New Account`.
2. Aizpildiet veidlapu un noklikšķiniet uz `Create`.

| Lauks | Ko tas dara |
|---|---|
| `Name` | Konta nosaukums ekrānā un pārskatos |
| `Code` | Nav obligāts. Ja izmantojat kodus, konts sarakstos tiek rādīts kā „Kods - Nosaukums” |
| `Group` | Grupa, kurā konts atrodas. Konts bez grupas tiek rādīts zem `Uncategorized` |
| `Cash Flow Statement` | Vai kustības tiek ieskaitītas pamatdarbības, ieguldīšanas vai finansēšanas darbībā |
| `Autofill` → `Line description` | Teksts, kas tiek ierakstīts rindā, kad izvēlēts šis konts |
| `Autofill` → `Tax Code` | Nodokļu kods, kas tiek ielikts rindā, kad izvēlēts šis konts. Tiek rādīts, kad jums ir vismaz viens nodokļu kods |
| `Inactive` | Paslēpj kontu sarakstos, neskarot tā vēsturi |

::: tip Sāciet ar nedaudziem kontiem
Veidojiet kontu tad, ja vēlētos pārskatā redzēt tā kopsummu. „Motora transportlīdzekļu izdevumi” ir noderīgs konts. Atsevišķs konts katram transportlīdzeklim reti kad ir noderīgs: tam izmantojiet [projektus vai nodaļas](/accountants/divisions-and-projects/) vai pielāgotu lauku.
:::

## Grupas un kopsummas peļņas vai zaudējumu aprēķina pusē

Grupas apvieno kontus zem virsraksta ar starpsummu. Veidojot grupu, jūs norādāt, vai tā ir `Income group`, `Expense group` vai citas grupas apakšgrupa (`Subgroup of`).

`New Total` starp grupām pievieno uzkrājošas kopsummas rindu. Tā iegūst daudzpakāpju aprēķinu:

| Rinda | Veids |
|---|---|
| Pārdošana | Ieņēmumu grupa |
| Pārdošanas izmaksas | Izdevumu grupa |
| **Bruto peļņa** | Kopsumma |
| Saimnieciskās darbības izdevumi | Izdevumu grupa |
| **Saimnieciskās darbības peļņa** | Kopsumma |
| Citi ieņēmumi | Ieņēmumu grupa |
| Finanšu izmaksas | Izdevumu grupa |
| **Tīrā peļņa (zaudējums)** | Pēdējā kopsumma, kas ir vienmēr. To var pārdēvēt |

## Bilances konta pievienošana

Pusē `Balance Sheet` noklikšķiniet uz `New Account`. Lauki ir tie paši. Savus bilances kontus izmantojiet tam, kam Manager nav īpašas funkcijas, piemēram, aizņēmumam, nākamo periodu izdevumiem, uzkrātajiem izdevumiem vai samaksātai drošības naudai.

Ar `New Group` veidojiet virsrakstus, piemēram, „Apgrozāmie līdzekļi” un „Ilgtermiņa ieguldījumi”. Grupas var atrasties citās grupās.

Pirms veidojat bilances kontu, pārbaudiet, vai Manager tam jau nav savas funkcijas:

| Kam | Parasta konta vietā izmantojiet |
|---|---|
| Bankas konti, skaidra nauda, kredītkartes | Cilni `Bank and Cash Accounts` |
| Nauda, ko jums ir parādā klienti | `Customers` un `Sales Invoices` |
| Nauda, ko esat parādā piegādātājiem | `Suppliers` un `Purchase Invoices` |
| Iekārtas un transportlīdzekļi | `Fixed Assets` |
| Krājumi | `Inventory Items` |
| Īpašnieku ieguldījumi un izņēmumi | `Capital Accounts` |
| Daudzi viena veida aizdevumi vai depozīti | `Special Accounts` |
| Darbiniekiem neizmaksātās algas | `Employees` un `Payslips` |

Katra no šīm funkcijām uztur atlikumu par katru bankas kontu, klientu, aktīvu vai personu, ko parasts konts nespēj.

::: warning Neveidojiet pats savu kontu „Pieprasījumi”
Ja izveidosiet parastu kontu ar šādu nosaukumu (tā Manager sauc debitoru parādus), Manager nevarēs sasaistīt pārdošanas rēķinus ar klientiem, sadalīt parādus pēc kavējuma termiņiem vai attiecināt avansu vai pārmaksu uz rēķinu. Tas pats attiecas uz pašdarinātu kontu „Apmaksājami konti” (kreditoru parādi). Pievienojiet klientu vai piegādātāju, un parādīsies īstais konts.
:::

## Konti, ko Manager pievieno jūsu vietā

Kad sākat izmantot kādu funkciju, tai vajadzīgie konti parādās kontu plānā. Tos var pārdēvēt, piešķirt tiem kodu un pārvietot uz citu grupu. Kamēr funkcija tiek izmantota, tos nevar izdzēst. Pārdēvēts iebūvētais konts šajā ekrānā blakus jaunajam nosaukumam joprojām rāda sākotnējo, pārsvītrotu nosaukumu, tāpēc vienmēr varat pateikt, kas tas ir. Piemēri:

| Konts | Parādās, kad |
|---|---|
| `Retained earnings` | Vienmēr |
| `Cash & cash equivalents` | Pievienojat bankas vai skaidras naudas kontu |
| `Accounts receivable` | Pievienojat klientu |
| `Accounts payable` | Pievienojat piegādātāju |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Pievienojat inventāra vienību |
| `Tax payable` | Pievienojat nodokļu kodu ar likmi |
| `Employee clearing account` | Pievienojat darbinieku |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Pievienojat pamatlīdzekli (ekrānā „Ilgtermiņa aktīvi”) |
| `Capital Accounts` | Pievienojat kapitāla kontu |
| `Foreign exchange gains (losses)` | Pievienojat ārvalstu valūtu |

Pilns saraksts ir lapā [Iebūvētie konti](/reference/built-in-accounts/).

::: tip Sakārtojiet iebūvētos kontus iepriekš
Iebūvētais konts parādās tikai tad, kad tā funkcijā ir kāds ieraksts. Lai to novietotu, pārdēvētu un piešķirtu kodu vēl pirms darba sākuma, pievienojiet vienu ierakstu jau tagad: bankas kontu, klientu, pamatlīdzekli. Konts parādīsies, un varēsiet to sakārtot.
:::

## Sakārtojiet secību

Kontus un grupas pārvietojiet ar bultiņām katrā rindā. Šeit redzamā secība ir secība cilnē `Summary` un finanšu pārskatos. Ierastā prakse ir aktīvus kārtot no likvīdākā līdz vismazāk likvīdajam (banka, debitoru parādi, krājumi, pamatlīdzekļi), bet saistības no tuvākā līdz tālākajam samaksas termiņam.

## Kontu plāna maiņa vēlāk

- **Pārdēvēt vai pārvietot** kontu var droši jebkurā laikā. Iepriekšējo periodu pārskati izmanto jauno nosaukumu un vietu, jo virsgrāmata (ekrānā „Galvenā grāmata”) katru reizi tiek aprēķināta no jauna.
- **Divu kontu apvienošana:** apvienošanas pogas nav. Cilnēs, kurās ir darījumi, izmantojiet `Batch Recode` vai meklēšanu ar pārkodēšanu, lai pārceltu darījumus no viena konta uz otru, un pēc tam izdzēsiet tukšo kontu. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).
- **Izdzēst** kontu var tikai tad, ja to nekas neizmanto. Citādi atzīmējiet to kā `Inactive`.

## Gatavi kontu plāni

Ja nevēlaties sākt no nulles, ieskatieties augšējās joslas sadaļā `Extensions`. Tur ir kontu plāna veidotājs, un dažu valstu pakotnēs ir iekļauts kontu plāns. Skatiet [Paplašinājumi](/customize/extensions/).
