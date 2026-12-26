---
title: "Biežāk uzdotie jautājumi un problēmas"
navTitle: "Biežāk uzdotie jautājumi"
description: "Īsas atbildes uz jautājumiem, ko cilvēki uzdod visbiežāk, katra ar saiti uz pilnu ceļvedi."
sourceHash: "2faf14128f93"
---
## Darba sākšana

**Vai darbvirsmas izdevums tiešām ir bez maksas?** Jā. Tajā ir visas funkcijas, bez laika ierobežojuma un bez reģistrācijas. Skatiet [Kas ir Manager?](/start/what-is-manager/).

**Kur atrodas mani dati?** Katram uzņēmumam ir savs fails mapē `Manager.io`, kas atrodas jūsu dokumentu mapē. Skatiet [Uzņēmuma pārvietošana](/admin/moving-data/).

**Kur ir poga „Saglabāt”?** Uzņēmumam tādas nav. Katra forma tiek saglabāta, kad noklikšķināt uz `Create` vai `Update`.

**Es redzu tikai četras cilnes.** Zem cilnēm noklikšķiniet uz `Customize` un atzīmējiet tās, kas jums vajadzīgas. Skatiet [Izvēlieties cilnes](/start/tabs/).

**Nevaru atrast lauku, kas minēts ceļvedī.** Lauki parādās tad, kad tos var izmantot. Laukam `Tax Code` vajadzīgs vismaz viens nodokļu kods, laukam `Currency` – ārvalstu valūta, laukam `Division` – nodaļa, laukam `Control account` – pielāgots kontroles konts. Citi lauki parādās, kad formā atzīmējat izvēles rūtiņu.

**Vai darbvirsmas izdevumu vienlaikus var lietot divi cilvēki?** Nē. Izmantojiet servera vai mākoņa izdevumu. Skatiet [Lietotāji un atļaujas](/admin/users-and-permissions/).

## Cilne „Kopsavilkums”

**Ir konts ar nosaukumu „Aizkavēšanās”.** Kaut kas nav pabeigts. Noklikšķiniet uz atlikuma un izlabojiet katru darījumu. Skatiet [Pagaidu konts „Aizkavēšanās”](/accountants/suspense/).

**Peļņa izskatās daudz par lielu.** Pārbaudiet šādā secībā: kopsavilkuma periods aptver vairāk nekā vienu gadu ([Cilne „Kopsavilkums”](/reports/summary/)); aizdevumi vai īpašnieka nauda reģistrēti kā ieņēmumi ([Ne ieņēmumi, ne izdevumi](/concepts/not-income-not-expense/)); klientu maksājumi reģistrēti kā pārdošana papildus rēķinam ([Maksājumu saņemšana](/sales/getting-paid/)); inventāra vienībām nav norādītas vienības izmaksas ([Krājumu izmaksu noteikšana](/inventory/costing/)).

**Peļņa izskatās daudz par mazu.** Iekārtas vai krājumi reģistrēti kā izdevumi; maksājumi piegādātājiem reģistrēti kā izdevumi papildus pirkuma rēķinam; algu maksājumi reģistrēti kā izdevumi papildus algas lapai.

**Bankas atlikums ir pareizs, bet peļņa nesakrīt ar to, kas man ir bankā.** Tās ir dažādas lietas. Skatiet [Peļņa nav nauda](/concepts/profit-vs-cash/).

**Kā sākt jaunu finanšu gadu?** Cilnē `Summary` nomainiet datumu laukā `From`. Nekas cits nav jādara. Skatiet [Gada slēgšana](/accountants/year-end/).

**Konts „Nerealizētais peļņa” (nesadalītā peļņa) mainās katru dienu.** Tajā ietilpst līdz šim gūtā peļņa. Tā Manager darbojas. Skatiet [Gada slēgšana](/accountants/year-end/).

**Kontā „Pārskaitījumi starp kontiem” ir atlikums.** Trūkst vienas pārskaitījuma puses. Skatiet [Pārskaitījumi starp kontiem](/banking/transfers/).

## Banka

**Atlikums programmā Manager nesakrīt ar bankas atlikumu.** Ar izrakstu salīdziniet `Cleared balance`, nevis `Actual balance`, un pēc tam veiciet saskaņošanu. Skatiet [Bankas konta saskaņošana](/banking/reconciliation/).

**Es importēju izrakstu divreiz.** Rindas, kuru datums un summa sakrīt ar jau esošiem bankas apstiprinātiem darījumiem, tiek izlaistas, tāpēc parasti nekas nedublējas. Skatiet [Bankas izrakstu imports](/banking/import-bank-statements/).

**Kā reģistrēt kredītkarti?** Kā bankas kontu, kas piesaistīts saistību kontroles kontam. Skatiet [Bankas un skaidras naudas konti](/banking/bank-accounts/).

**Kā reģistrēt aizdevumu?** Saņemtā nauda jāgrāmato saistību kontā, nevis ieņēmumos. Skatiet [Īpašie konti](/assets/special-accounts/).

## Pārdošana un pirkumi

**Rēķins joprojām ir neapmaksāts, lai gan esmu reģistrējis maksājumu.** Kvīts (cilne „Ieņēmumi”), visticamāk, iegrāmatota ieņēmumu kontā. Tai jānonāk kontā `Accounts receivable` → klients. Skatiet [Maksājumu saņemšana](/sales/getting-paid/).

**Klients samaksāja avansā.** Iegrāmatojiet kvīti kontā `Accounts receivable` → klients. Tā tiks attiecināta uz klienta nākamo rēķinu. Skatiet [Maksājumu saņemšana](/sales/getting-paid/).

**Kā atmaksāt naudu klientam?** Ja par pārdošanu izrakstīts rēķins: kredītrēķins (ekrānā „Kredīta piezīme”) un pēc tam maksājums uz kontu `Accounts receivable`. Ja pārdošana par tūlītēju samaksu reģistrēta kā kvīts: negatīva kvīts. Skatiet [Kredītrēķini un naudas atmaksa](/sales/credit-notes/).

**Kā iegūt automātiskus rēķinu numurus?** Atzīmējiet `Automatic reference` un iestatiet to sadaļā `Form Defaults`, lai tas vienmēr būtu ieslēgts. Skatiet [Pārdošanas rēķini](/sales/sales-invoices/).

**Automātiskais rēķina numurs pēkšņi kļuva milzīgs.** Kāda agrāka rēķina atsaucē ir burti vai pieturzīmes, piemēram, „INV2018-45”. Manager nolasa tikai ciparus, tāpēc šī atsauce tiek uzskatīta par 201845. Nomainiet šo atsauci uz vienkāršu skaitli. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).

**Kā rēķinos norādīt bankas rekvizītus?** Ar kājeni. Skatiet [Tēmas un kājenes](/customize/themes-and-footers/).

**Vai kopā ar e-pastā nosūtītu rēķinu varu nosūtīt citus failus?** Jā. Vispirms pievienojiet tos rēķinam, pēc tam atzīmējiet tos e-pasta ekrānā. Skatiet [E-pasts](/customize/email/).

**Vai varu redzēt, vai klients manu e-pastu ir atvēris?** Nē. `Emails` rāda, kas nosūtīts, kam un kad.

**Vai e-pasta veidnē varu ievietot klienta vārdu?** Nē. Vienīgais vietturis ir `{{reference}}`, dokumenta numurs. Skatiet [E-pasts](/customize/email/).

**Kā norakstīt bezcerīgu parādu?** Skatiet [Žurnāla ieraksti](/accountants/journal-entries/).

**Kā reģistrēt atlaidi?** Rēķinā ieslēdziet atlaides kolonnu. Ja rēķins jau izrakstīts, izrakstiet kredītrēķinu.

## Krājumi

**„Krājuma daudzums” nekad nemainās.** Pārdošanas rēķinos atzīmējiet `Also acts as delivery note` un pirkuma rēķinos `Also acts as goods receipt` vai arī izmantojiet piegādes pavadzīmes (ekrānā „Piegādes piezīme”) un preču saņemšanas dokumentus. Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

**Pārdošanas pašizmaksa ir nulle.** Palaidiet `Inventory Cost Correction`. Skatiet [Krājumu izmaksu noteikšana](/inventory/costing/).

**Kontā „Negatīvās krājumu tīrīšana” ir atlikums.** Skatiet [Krājumu problēmas](/inventory/troubleshooting/).

**Ar ko „Krājuma daudzums” atšķiras no „Iespējamais daudzums”?** Pirmais ir tas, kas fiziski atrodas pie jums. Otrais ir tas, kas jums pieder. Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

## Nodokļi

**Nodoklis tiek pieskaitīts, lai gan manās cenās tas jau ir iekļauts.** Rēķinā atzīmējiet `Amounts are tax inclusive`. Skatiet [Nodoklis darījumos](/tax/tax-on-transactions/).

**Kā reģistrēt nodokļa samaksu?** Kā maksājumu uz kontu `Tax payable`, bez nodokļu koda. Skatiet [Nodokļu pārskati](/tax/tax-reports/).

**Mainījās nodokļa likme.** Izveidojiet jaunu nodokļu kodu. Veco nelabojiet. Skatiet [Nodokļu kodi](/tax/tax-codes/).

**Daļa izdevumu ir privāti.** Sadaliet tos divās rindās: uzņēmuma daļa ar nodokļu kodu, privātā daļa bez koda, grāmatota uz īpašnieku. Skatiet [Nodoklis darījumos](/tax/tax-on-transactions/).

**Es pērku no ārvalstīm, un nodoklis man jāaprēķina pašam.** Izmantojiet nodokļu kodu, kuram atzīmēts `Reverse charged`. Skatiet [Nodokļu kodi](/tax/tax-codes/).

**Klients samaksāja mazāk, jo ieturēja nodokli.** Ieturējumu reģistrējiet pārdošanas rēķinā, nevis kvītī. Skatiet [Ieturētais nodoklis](/tax/withholding-tax/).

## Algas

**„Darbinieka klīringa konts” nepārtraukti aug.** Algu maksājumi, visticamāk, tiek grāmatoti izdevumu kontā. Tiem jānonāk kontā `Employee clearing account` → darbinieks. Skatiet [Algas lapas](/payroll/payslips/).

**Vai Manager aprēķina algas nodokļus?** Nē. Summas ievadāt jūs pats. Skatiet [Algas lapas](/payroll/payslips/).

## Valūta

**Ārvalstu valūtas atlikums rāda milzīgu peļņu vai zaudējumus.** Trūkst valūtas kursa, vai arī tas ievadīts otrādi. Skatiet [Valūtas kursa peļņa un zaudējumi](/currencies/gains-and-losses/).

**Kā izrakstīt rēķinu citā valūtā?** Iestatiet klientam lauku `Currency`. Skatiet [Valūtu iestatīšana](/currencies/setup/).

## Dati

**Kā izveidot dublējumu?** `Backup`, uzņēmuma ekrāna augšējā labajā stūrī. Skatiet [Dublēšana un atjaunošana](/admin/backup/).

**Es kaut ko nejauši izdzēsu.** Ieskatieties sadaļā `History`. Skatiet [Vēsture un atjauninājumi](/admin/history-and-updates/).

**Kā nosūtīt grāmatvedības datus savam grāmatvedim?** Ar dublējuma failu, vai arī pievienojiet grāmatvedi kā lietotāju. Skatiet [Uzņēmuma pārvietošana](/admin/moving-data/).

**Vai varu importēt datus no izklājlapas?** Jā, ar `Batch Create`. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).

**Vai varu eksportēt uz izklājlapu?** Jā: `Copy to clipboard` jebkurā sarakstā vai pārskatā.

**Vai summas laukā varu ierakstīt aprēķinu?** Jā. Ierakstiet `1200/12` vai `(40+25)*2`, un Manager izmantos rezultātu. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).

**Meklēšana neko neatrod, bet es zinu, ka ieraksts tur ir.** Meklēšana notiek tikai redzamajās kolonnās. Pievienojiet kolonnu ar `Edit columns`. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).


**Manager ziņo, ka nepieciešama jaunāka versija.** Fails ir saglabāts ar jaunāku versiju. Atjauniniet programmu. Skatiet [Vēsture un atjauninājumi](/admin/history-and-updates/).

## Joprojām nav skaidrs?

Meklējiet šajos ceļvežos, izmantojot lauku lapas augšdaļā, vai jautājiet [forumā](https://forum.manager.io).
