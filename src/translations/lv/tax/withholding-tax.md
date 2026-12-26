---
title: "Ieturētais nodoklis"
description: "Kad klientiem daļa no jums pienākošās summas jāietur un jāsamaksā valstij vai kad jums tāpat jārīkojas ar piegādātājiem."
sourceHash: "342a3184fd9f"
---
Dažās valstīs rēķina maksātājam ir jāietur noteikts procents un piegādātāja vārdā jāsamaksā tas nodokļu administrācijai. Piegādātājs saņem mazāk naudas un saņem izziņu, lai nodokli varētu ieskaitīt kā jau samaksātu.

Tas nav tas pats, kas pārdošanas nodoklis, PVN vai GST, kuriem izmanto [nodokļu kodus](/tax/tax-codes/). Ja jūsu valstī ieturētā nodokļa nav, izlaidiet šo lapu.

Tas nav arī nodoklis, ko ietur no darbinieku algas: tas ir atskaitījums [algas lapā](/payroll/payslips/).

Manager apstrādā abus virzienus.

| Virziens | Kas ietur | Iestatījums |
|---|---|---|
| Saņemams | Jūsu klienti ietur no tā, ko jums maksā | `Withholding tax receivable` |
| Maksājams | Jūs ieturat no tā, ko maksājat piegādātājiem | `Withholding tax payable` |

## Ieslēgšana

Atveriet `Settings` → `Withholding tax` un atzīmējiet vienu vai abus. Katrs pievieno savu bilances kontu un izvēles rūtiņu `Withholding tax` rēķinos.

Ieturēto nodokli reģistrē tikai rēķinos. Kvītij (cilne „Ieņēmumi”) vai maksājumam šādas izvēles rūtiņas nav, tāpēc pārdošana, kurai piemēro ieturējumu, jāievada kā pārdošanas rēķins, pat ja tā tiek apmaksāta uzreiz.

## Kad klienti ietur no jums

### Rēķinā

Pārdošanas rēķinā atzīmējiet `Withholding tax` un ievadiet procentus laukā `Rate` vai summu laukā `Amount`.

Lauka `Rate` likme tiek piemērota rēķina kopsummai, ieskaitot tajā iekļauto pārdošanas nodokli, PVN vai GST. Ja jūsu noteikumi ir citādi, piemēram, procents no summas bez nodokļa vai dažādas likmes dažādām rindām, aprēķiniet skaitli pats un ievadiet to laukā `Amount`.

Rēķina kopsumma nemainās. Ieturētā daļa tiek izņemta no tā, ko klients jums ir parādā, un pārcelta uz atsevišķu atlikumu, kas arī tiek uzskaitīts pa klientiem: `Withholding tax receivable`.

::: example
Rēķins par 1,000. Klientam jāietur 10%.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi (klients) | 900.00 | |
| Saņemamā ieturētā nodokļa (klients) | 100.00 | |
| Pārdošana | | 1,000.00 |

Klients jums samaksā 900, un rēķins ir pilnībā apmaksāts.
:::

Cilnē `Customers` ir kolonna `Withholding tax receivable`, kas rāda, cik katrs klients ir ieturējis un par ko vēl nav iesniedzis izziņu.

[Kredītrēķinam](/sales/credit-notes/) (ekrānā „Kredīta piezīme”) ir tāda pati izvēles rūtiņa `Withholding tax`. Izmantojiet to, kad kreditējat rēķinu, kuram bija ieturēts nodoklis, lai samazinātos arī ieturētā summa.

### Kad pienāk izziņa

Klients jums iedod izziņu, kas apliecina, ka viņš šos 100 ir samaksājis nodokļu administrācijai.

Visātrāk to izdarīt no cilnes `Customers`: kolonnā `Withholding tax receivable` noklikšķiniet uz klienta skaitļa un pēc tam uz `New Receipt`. Klients jau ir ierakstīts. Aizpildiet laukus `Date`, `Amount` un `Description`, piemēram, ar izziņas numuru.

Vai arī ar `Customize` ieslēdziet cilni `Withholding Tax Receipts` un noklikšķiniet uz `New Withholding Tax Receipt`. Cilnē ir uzskaitītas visas jūsu reģistrētās izziņas.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Ieturētais nodoklis | 100.00 | |
| Saņemamā ieturētā nodokļa (klients) | | 100.00 |

`Withholding tax` ir aktīvs: nodoklis, kas jūsu vārdā jau ir samaksāts un ko varat ieskaitīt savā nodokļa maksājumā. Konts parādās, tiklīdz esat reģistrējis pirmo ieturētā nodokļa kvīti.

### Kad izmantojat ieskaitu nodokļu deklarācijā

Ieskaitu piesaka nodokļu deklarācijā, nevis programmā Manager. Pēc tam dzēsiet pieteikto summu ar [žurnāla ierakstu](/accountants/journal-entries/), kas kreditē kontu `Withholding tax`. Tas, kas jādebetē, ir atkarīgs no tā, kura nodoklis ar to samaksāts:

| Nodoklis ir | Debetē |
|---|---|
| Uzņēmuma nodoklis, piemēram, uzņēmumu ienākuma nodoklis | Nodokļa izdevumu vai nodokļa saistību kontu, ko tas samazina |
| Īpašnieka personīgais ienākuma nodoklis, kā individuālajam komersantam vai personālsabiedrībai | Īpašnieka kapitāla kontu, kā īpašnieka izņēmumus |

| Konts | Debits | Kredīts |
|---|--:|--:|
| Ienākuma nodokļa izdevumi | 100.00 | |
| Ieturētais nodoklis | | 100.00 |

Jūsu grāmatvedis pateiks, kurš gadījums attiecas uz jums.

## Kad jūs ieturat no piegādātājiem

### Pirkuma rēķinā

Ievadiet pirkuma rēķinu pilnā vērtībā ar tā parastajiem kontiem un nodokļu kodiem. Pēc tam atzīmējiet `Withholding tax` un ievadiet likmi vai summu. Ieturējums nav jūsu izdevumi: izdevumi paliek pilnā apmērā, un samazinās tikai tas, ko esat parādā piegādātājam.

::: example
Piegādātāja rēķins par 2,000. Jums jāietur 5%.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Konsultāciju izdevumi | 2,000.00 | |
| Apmaksājami konti (piegādātājs) | | 1,900.00 |
| Apmaksājamā ieturamā nodokļa summa (piegādātājs) | | 100.00 |

Piegādātājam jūs samaksājat 1,900.
:::

Cilnē `Suppliers` ir kolonna `Withholding tax payable`.

### Samaksa nodokļu administrācijai

Cilnes `Suppliers` kolonnā `Withholding tax payable` noklikšķiniet uz piegādātāja skaitļa un pēc tam uz `New Payment`. Maksājums tiek atvērts ar rindu, kurā jau ierakstīts `Withholding tax payable`, piegādātājs un maksājamā summa. Izvēlieties bankas kontu un saglabājiet.

Varat sākt arī no cilnes `Payments`: rindā izvēlieties kontu `Withholding tax payable` un pēc tam piegādātāju.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Apmaksājamā ieturamā nodokļa summa (piegādātājs) | 100.00 | |
| Skaidra nauda un tās ekvivalenti | | 100.00 |

Tas nemaina to, ko esat parādā piegādātājam. Atlikušos 1,900 samaksājiet viņam kā parasti.

Ja jums piegādātājiem jāizsniedz izziņa vai tie jāuzskaita deklarācijā, ekrānā, kas atveras aiz katra skaitļa kolonnā `Withholding tax payable`, ir uzskaitītas visas šim piegādātājam ieturētās un samaksātās summas.

## Kas jānoskaidro savā valstī

Likmes, uz kuriem maksājumiem tas attiecas, vai procentu piemēro pirms vai pēc pārdošanas nodokļa un kā izskatās izziņas: tas viss ir atkarīgs no jūsu valsts. Jautājiet savam grāmatvedim vai nodokļu administrācijai un, ja aprēķins nav vienkāršs procents no rēķina, laukā `Rate` neko neievadiet, bet ievadiet summu laukā `Amount`.
