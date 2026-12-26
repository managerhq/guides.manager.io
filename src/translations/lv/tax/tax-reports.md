---
title: "Nodokļu pārskati un nodokļa samaksa"
description: "Iegūstiet skaitļus nodokļu deklarācijai, pārbaudiet tos un reģistrējiet maksājumu nodokļu administrācijai."
navTitle: "Nodokļu pārskati"
sourceHash: "b35b156167b0"
---
Katra taksācijas perioda beigās jums vajadzīgas divas lietas: skaitļi, ko ierakstīt deklarācijā, un ieraksts par maksājumu vai atmaksu.

## Pārskati

Tie atrodas cilnē `Reports` zem virsraksta `Tax Codes`, tiklīdz jums ir nodokļu kods.

| Pārskats | Ko rāda | Kam to izmantot |
|---|---|---|
| `Tax Summary` | Katram nodokļu kodam: par pārdošanu iekasētais nodoklis, par pirkumiem samaksātais nodoklis un neto summa | Deklarācijas galvenie skaitļi |
| `Tax Audit` | Katram nodokļu kodam: neto pārdošana un pirkumi un nodoklis, ar iespēju atvērt katru darījumu | Skaitļu pārbaudei un atbildēm uz jautājumiem par tiem |
| `Tax Totals` | Katram nodokļu kodam un sastāvdaļai: kopsumma bez nodokļa, nodoklis, kopsumma ar nodokli | Deklarācijām, kurās jānorāda ar nodokli apliekamais apgrozījums |
| `Tax Transactions` | Katra ar nodokli aplikta rinda periodā | Pilns saraksts pārbaudei vai eksportam |
| `Tax Reconciliation` | Nodokļu konti: sākuma atlikums, no nodokļu kodiem izrietošais nodoklis, maksājumi un atmaksas, beigu atlikums | Pierādījumam, ka bilance saskan ar jūsu deklarācijām |
| `Taxable Sales per Customer` | Ar nodokli apliekamā pārdošana, sagrupēta pa klientiem | Deklarācijām, kurās jāuzskaita klienti |
| `Taxable Purchases per Supplier` | Ar nodokli apliekamie pirkumi, sagrupēti pa piegādātājiem | Deklarācijām, kurās jāuzskaita piegādātāji |

## Pārskata izveide

1. Noklikšķiniet uz pārskata nosaukuma un pēc tam uz `New Report`.
2. Ievadiet periodu laukos `From` un `To`.
3. Izvēlieties vērtību laukā `Accounting method`:
   - `Accrual basis`: nodoklis tiek attiecināts uz rēķina datumu.
   - `Cash basis`: nodoklis tiek attiecināts uz brīdi, kad rēķins ir apmaksāts, proporcionāli samaksātajai summai.
4. Noklikšķiniet uz `Create`.

Pārskati tiek saglabāti. Nākamajā periodā atveriet iepriekšējā perioda pārskatu, noklikšķiniet uz `Clone` un nomainiet datumus.

## Pārbaude pirms iesniegšanas

1. **Iztukšojiet kontu `Suspense`** un kategorizējiet visus importētos bankas darījumus. Nekategorizētam darījumam nav nodokļu koda.
2. **Atveriet `Tax Audit`** un pārskatiet katra koda darījumus. Meklējiet pirkumus ar pārdošanai paredzētu kodu, kā arī lielas vai nepazīstamas summas.
3. **Meklējiet trūkstošus kodus.** Ekrānā `Summary` noklikšķiniet uz kāda ieņēmumu konta atlikuma un pārbaudiet, vai nodokļu kods ir katrai rindai, kurai tam jābūt.
4. **Saskaņojiet.** Pārskatā `Tax Reconciliation` konta `Tax payable` beigu atlikumam jābūt summai, ko grasāties maksāt, plus viss, kas nav samaksāts par agrākiem periodiem.

## Maksājuma reģistrēšana

Kad maksājat nodokļu administrācijai:

1. `Payments` → `New Payment`.
2. `Paid from`: jūsu bankas konts. `Payee` (tas ir maksājuma saņēmējs): `Other`, nodokļu administrācija.
3. Rinda: `Account` `Tax payable`. Summa: tik, cik samaksājāt. **Bez nodokļu koda.**

| Konts | Debits | Kredīts |
|---|--:|--:|
| Apmaksājamais nodoklis | 1,850.00 | |
| Skaidra nauda un tās ekvivalenti | | 1,850.00 |

Nodokļu administrācijas atmaksa tieši tāpat ir kvīts (cilne „Ieņēmumi”) uz kontu `Tax payable`.

Pēc maksājuma kontā `Tax payable` jābūt redzamam tikai nodoklim, kas radies pēc tā perioda beigām, par kuru samaksājāt.

## Noapaļošana un korekcijas

Deklarācijās summas bieži noapaļo līdz veselām vienībām. Ja samaksājat 1,850, bet grāmatvedībā ir 1,850.37, tad 0.37 paliek kontā `Tax payable`. Dzēsiet šo atlikumu ar nelielu žurnāla ierakstu uz izdevumu vai ieņēmumu kontu.

Nodokļu administrācijas aprēķinātās soda naudas un procenti nav nodoklis: grāmatojiet tos izdevumu kontā, nevis kontā `Tax payable`.

## Perioda bloķēšana

Pēc iesniegšanas iestatiet [bloķēšanas datumu](/accountants/lock-date/) uz perioda pēdējo dienu, lai deklarētie skaitļi vairs nevarētu mainīties.

## Konkrētu valstu deklarācijas

Dažu valstu deklarācijās ir ailes, kas precīzi neatbilst nodokļu kodiem. Augšējā joslā atveriet `Extensions` un pārbaudiet, kas pieejams jūsu valstij: vairāki paplašinājumi piedāvā darblapu vai deklarāciju oficiālajā formā. Skatiet [Paplašinājumi](/customize/extensions/).
