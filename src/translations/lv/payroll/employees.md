---
title: "Darbinieki"
description: "Pievienojiet cilvēkus, kuriem maksājat algu, un izprotiet atlikumu, ko Manager uztur katram no viņiem."
sourceHash: "8b2e4ff1237c"
---
Cilnē `Employees` ir cilvēki, kuriem aprēķināt algu. Katram no viņiem Manager uztur tekošo atlikumu: cik uzņēmums ir parādā viņam vai cik viņš ir parādā uzņēmumam.

Ar `Customize` ieslēdziet `Employees`.

## Vai jums šī cilne ir vajadzīga?

::: note Kas ir uzskatāms par darbinieku
To nosaka vietējie likumi. Cilvēks, kuram regulāri maksā, tomēr var būt personālsabiedrības biedrs vai individuālais komersants, kura atlīdzība ir [izņēmumi](/assets/capital-accounts/), vai apakšuzņēmējs, kas ir [piegādātājs](/purchases/suppliers/). Ievadiet cilvēku kā darbinieku tad, ja tas, ko viņam maksājat, ir darba alga.
:::

Ja algu aprēķina un katra cilvēka uzskaiti kārto algu aprēķina pakalpojuma sniedzējs vai jūsu grāmatvedis, cilnes `Employees` un `Payslips` jums var nebūt vajadzīgas nemaz. Tā vietā katru algu izmaksas reizi reģistrējiet kā dažas kopsummas pēc skaitļiem, ko pakalpojuma sniedzējs jums iedod: izmaksātās algas, kā arī pārskaitītais nodoklis un citas summas. Tā ir vienkāršākā izvēle tur, kur algu aprēķina noteikumi ir sarežģīti vai bieži mainās.

Izmantojiet šīs cilnes, ja vēlaties, lai Manager sagatavo algas lapas un uztur atlikumu katram cilvēkam.

## Darbinieka pievienošana

Atveriet `Employees`, noklikšķiniet uz `New Employee`, aizpildiet veidlapu un noklikšķiniet uz `Create`.

| Lauks | Ko tas dara |
|---|---|
| `Name` | Tiek drukāts algas lapās |
| `Code` | Nav obligāts: darbinieka numurs |
| `Address` | Tiek drukāta algas lapās |
| `Email` | Tiek izmantots, kad algas lapas sūtāt pa e-pastu |
| `Currency` | Ja darbiniekam maksā ārvalstu valūtā |
| `Division` | Ja izmantojat nodaļas |
| `Control account` | Ja darbiniekiem esat izveidojis pielāgotus kontroles kontus |
| `Inactive` | Paslēpj cilvēku, kurš ir aizgājis. Viņa vēsture saglabājas. Noņemiet atzīmi, ja viņš atgriežas |

Ja dienā, kad sākāt lietot Manager, bijāt darbiniekam parādā algu vai viņš bija parādā jums, ievadiet to sadaļā `Settings` → `Starting Balances` → `Employees`. Skatiet [Sākuma atlikumi](/accountants/starting-balances/).

## Darbinieka atlikums

Katra darbinieka atlikums atrodas kontā ar nosaukumu `Employee clearing account`, kas jūsu bilancē ir redzams pie saistībām.

| Kas notiek | Ietekme uz atlikumu |
|---|---|
| Jūs izrakstāt algas lapu | Palielinās par tīro algu: jūs esat viņam parādā |
| Jūs izmaksājat algu | Samazinās |
| Viņš pieprasa atlīdzināt izdevumus, ko pats apmaksājis | Palielinās |
| Jūs izmaksājat viņam avansu | Samazinās, iespējams, zem nulles: viņš ir parādā jums |

Sarakstā redzams atlikums un statuss:

| `Status` | Nozīme |
|---|---|
| `Paid` | Atlikums ir nulle |
| `Unpaid` | Jūs esat parādā darbiniekam |
| `Paid in advance` | Darbinieks ir parādā jums, vai arī viņam samaksāts pirms algas lapas |

Noklikšķiniet uz atlikuma, lai redzētu algas lapas un maksājumus, kas to veido.

Poga `Amount to pay` uzskaita visus darbiniekus, kuriem esat parādā naudu, un tas noder algas dienā.

## Parastā kārtība

1. **Izveidojiet algas lapu** katram darbiniekam par algas periodu. Tā reģistrē algu izmaksas un to, ko esat parādā. Skatiet [Algas lapas](/payroll/payslips/).
2. **Samaksājiet** katram darbiniekam. Reģistrējiet maksājumu, kura rindā ir `Employee clearing account` un darbinieks.
3. **Samaksājiet nodokļu administrācijai** un pensiju fondiem summas, ko ieturējāt.

## Avansi un aizdevumi darbiniekiem

Lai izmaksātu avansu, reģistrējiet maksājumu uz `Employee clearing account` → darbinieks. Viņa statuss kļūst `Paid in advance`. Nākamā algas lapa to samazina.

Ilgākam aizdevumam, ko atmaksā daudzu mēnešu laikā, varat izveidot atsevišķu pielāgotu kontroles kontu darbiniekiem, piemēram, ar nosaukumu „Aizdevumi darbiniekiem”, lai aizdevumi nesajauktos ar algu parādiem. Skatiet [Kontroles konti](/accountants/control-accounts/).

Cits veids ir neiekļaut aizdevumu darbinieka atlikumā un atmaksas ieturēt no viņa algas:

1. Kontu plānā izveidojiet aktīvu kontu, piemēram, „Aizdevumi darbiniekiem”.
2. Kad izsniedzat aizdevumu, reģistrējiet maksājumu uz šo kontu.
3. Izveidojiet atskaitījuma [algas lapas posteni](/payroll/payslips/), piemēram, „Aizdevuma atmaksa”, kura konts ir „Aizdevumi darbiniekiem”.
4. Pievienojiet atskaitījumu katrai algas lapai, līdz aizdevums ir atmaksāts.

Tad katra algas lapa par vienu un to pašu summu samazina gan aizdevumu, gan darbinieka tīro algu. Parastā kontā ir viena kopsumma par visiem darbiniekiem, tāpēc tas der uzņēmumam, kuram jāseko tikai dažiem aizdevumiem.

## Pārskati

| Pārskats | Ko rāda |
|---|---|
| `Employee Summary` | Algas lapu kopsummas katram darbiniekam par periodu |
| `Employee Statements (Transactions)` | Katru darbinieka algas lapu un maksājumu |
| `Payslip Summary` | Katra algas lapas posteņa kopsummas par periodu |
| `Payslip Totals per Item and Employee` | To pašu sadalījumā pa darbiniekiem |
