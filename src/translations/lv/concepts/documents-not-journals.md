---
title: "Kā Manager kārto grāmatvedību jūsu vietā"
navTitle: "Kā Manager kārto grāmatvedību"
description: "Notikušo jūs reģistrējat kā kvīti, maksājumu vai rēķinu. Manager to pārvērš divkāršajā ierakstā. Lūk, kā abi ir saistīti."
sourceHash: "1e9c951303ec"
---
Vecākas grāmatvedības sistēmas un vairums mācību grāmatu sāk ar žurnālu: jūs uzrakstāt grāmatojumu un pēc tam to pārnesat uz virsgrāmatu (ekrānā „Galvenā grāmata”). Manager darbojas otrādi. Jūs reģistrējat to, **kas noticis**, izmantojot tādus dokumentus, kādi uzņēmumā jau ir, un Manager no tiem izveido grāmatojumu.

## Jūs reģistrējat dokumentus

| Kas noticis | Ko ievadāt programmā Manager | Cilne |
|---|---|---|
| Bankas vai skaidras naudas kontā ienāca nauda | Kvīti | `Receipts` |
| No bankas vai skaidras naudas konta izgāja nauda | Maksājumu | `Payments` |
| Jūs pārvietojāt naudu starp saviem kontiem | Pārskaitījumu starp kontiem | `Inter Account Transfers` |
| Jūs izrakstījāt rēķinu klientam, kurš maksās vēlāk | Pārdošanas rēķinu | `Sales Invoices` |
| Piegādātājs izrakstīja rēķinu jums, un jūs maksāsiet vēlāk | Pirkuma rēķinu | `Purchase Invoices` |
| Jūs atmaksājāt klientam naudu vai samazinājāt viņa parādu | Kredītrēķinu | `Credit Notes` |
| Piegādātājs samazināja jūsu parādu | Debeta piezīmi | `Debit Notes` |
| Kāds apmaksāja uzņēmuma izdevumus no savas kabatas | Izdevumu prasību | `Expense Claims` |
| Jūs aprēķinājāt darbinieka algu | Algas lapu | `Payslips` |
| Viss, kas neiederas nekur citur | Žurnāla ierakstu | `Journal Entries` |

Katra cilne tiek ieslēgta tikai tad, kad tā ir vajadzīga. Uzņēmums, kas pārdod par tūlītēju samaksu un kam nav krājumu, var izmantot cilnes `Bank and Cash Accounts`, `Receipts` un `Payments` un neko citu. Skatiet [Izvēlieties cilnes](/start/tabs/).

## Manager izveido grāmatojumus

Katram dokumentam ir noteikts paraugs. Daži piemēri, katrs par summu 100 bez nodokļa:

**Īres maksājums no bankas konta**

| Konts | Debits | Kredīts |
|---|--:|--:|
| Ire | 100.00 | |
| Skaidra nauda un tās ekvivalenti | | 100.00 |

**Pārdošanas rēķins par konsultācijām**

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi | 100.00 | |
| Ieņēmumi no konsultācijām | | 100.00 |

**Kvīts no šī klienta, kurš apmaksā rēķinu**

| Konts | Debits | Kredīts |
|---|--:|--:|
| Skaidra nauda un tās ekvivalenti | 100.00 | |
| Pieprasījumi | | 100.00 |

Dokumentos jūs izvēlējāties tikai „kurš bankas konts”, „kurš klients” un „kurš ieņēmumu vai izdevumu konts”. Otru pusi noteica dokumenta veids.

Pilns saraksts ir lapā [Ko grāmato katrs darījums](/reference/postings/).

## Virsgrāmata vienmēr ir aktuāla

Manager neglabā virsgrāmatas ierakstus. Tas tos aprēķina no jūsu dokumentiem ikreiz, kad rāda kādu skaitli. No tā izriet trīs noderīgas lietas:

- **Nav atsevišķa iegrāmatošanas soļa.** Dokuments ietekmē pārskatus tajā brīdī, kad to saglabājat.
- **Labošana sakārto visu.** Ja vecā rēķinā maināt summu, datumu vai kontu, izmaiņas atspoguļojas visos pārskatos. Nekas nav jāstornē un jāievada no jauna.
- **Dzēšana patiešām izdzēš.** Izdzēsts dokuments kontos neatstāj nekādu pēdu.

Šīs brīvības dēļ programmā Manager ir arī [bloķēšanas datums](/accountants/lock-date/): kad periods ir galīgs, jūs to bloķējat, lai neviens to nejauši nemainītu.

## Apskatiet grāmatojumus, kas veido jebkuru skaitli

Cilnē `Summary` katrs atlikums ir saite. Noklikšķiniet uz skaitļa blakus kontam `Accounts receivable`, un Manager parāda, kas šo naudu ir parādā. Noklikšķiniet uz klienta atlikuma, un tiek uzskaitīti rēķini un kvītis, kas to veido. Noklikšķiniet uz skaitļa blakus izdevumu kontam, un jūs redzat visus tā darījumus ar kolonnām `Debit` un `Credit`.

Ja kāds skaitlis izskatās nepareizs, iemeslu noskaidrojiet šādi: noklikšķiniet uz tā un turpiniet klikšķināt, līdz nonākat pie dokumenta.

## Konti, kas jums nekad nav jāveido

Daži konti parādās paši, kad sākat lietot kādu funkciju:

| Kad pievienojat | Manager pievieno kontu |
|---|---|
| Bankas vai skaidras naudas kontu | `Cash & cash equivalents` |
| Klientu | `Accounts receivable` |
| Piegādātāju | `Accounts payable` |
| Inventāra vienību | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Darbinieku | `Employee clearing account` |
| Pamatlīdzekli (ekrānā „Ilgtermiņa aktīvi”) | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Nodokļu kodu | `Tax payable` |

Katrs no tiem ir viena bilances rinda, kurā summēti daudzi mazāki atlikumi. `Accounts receivable` ir visu klientu parādu kopsumma; katra klienta summa ir redzama cilnē `Customers`. Grāmatveži tos sauc par **kontroles kontiem**. Tos var pārdēvēt un var sadalīt, bet nevar izdzēst, kamēr attiecīgā funkcija tiek izmantota. Vairāk lasiet ceļvedī [Kontroles konti](/accountants/control-accounts/).

Ieņēmumu un izdevumu kontus veidojat pats pēc saviem ieskatiem. Skatiet [Kontu plāns](/accountants/chart-of-accounts/).

## Kad Manager nezina, kur kaut ko likt

Ja saglabājat rindu, neizvēloties kontu, summa nonāk kontā ar nosaukumu `Suspense`. Cilnē `Summary` tas parādās tikai tad, kad tajā kaut kas ir. Uztveriet to kā darāmo darbu sarakstu: noklikšķiniet uz atlikuma, atveriet katru darījumu un izvēlieties pareizo kontu. Pabeigtā grāmatvedībā kontam `Suspense` nav atlikuma. Skatiet [Pagaidu konts „Aizkavēšanās”](/accountants/suspense/).
