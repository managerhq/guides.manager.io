---
title: "Pagaidu konts „Aizkavēšanās”"
description: "Kas ir pagaidu konts „Aizkavēšanās”, kas tajā ieliek summas un kā to iztukšot."
sourceHash: "a7119c5a9774"
---
`Suspense` ir pagaidu konts, kurā Manager ieliek summu, ja nezina, kur tā pieder. Tas ļauj saglabāt nepabeigtu darbu, grāmatvedībai nezaudējot līdzsvaru.

Tas parādās cilnē `Summary` zem `Equity` tikai tad, ja tam ir atlikums. **Pabeigtā grāmatvedībā šī pagaidu konta rindas nav.**

Kontu `Suspense` nevar izveidot, pārdēvēt, pārvietot vai izdzēst, un kontu plānā tas nav redzams. Ja veidlapā tukšā konta laukā pelēkā krāsā redzams `Suspense`, tieši tur summa nonāks, kamēr neko neesat izvēlējies.

## Kas ieliek summas pagaidu kontā

| Cēlonis | Kā to novērst |
|---|---|
| Kvīts (cilne „Ieņēmumi”), maksājuma vai rēķina rindā nav norādīts ne `Account`, ne `Item` | Atveriet dokumentu un izvēlieties kontu |
| Importēti bankas darījumi, kas vēl nav kategorizēti | Kategorizējiet tos: skatiet [Bankas izrakstu imports](/banking/import-bank-statements/) |
| Rindā izmantots kontroles konts, bet trūkst apakškonta, piemēram, `Accounts receivable` bez klienta vai `Fixed assets, at cost` bez aktīva | Izvēlieties klientu, piegādātāju, aktīvu, darbinieku vai citu apakškontu |
| Žurnāla ieraksts, kura debeta un kredīta summas atšķiras | Izlabojiet ierakstu |
| Kvīts vai maksājums ar atzīmētu `Fixed total`, kur rindu summa nesakrīt ar kopsummu | Izlabojiet rindas vai kopsummu |
| Kvīts vai maksājums, kam nav izvēlēts bankas konts | Izvēlieties kontu |
| Bezkrājuma prece, kurai nav iestatīts konts | Iestatiet vienībai kontu sadaļā `Settings` → `Non-inventory Items` |
| Algas lapas postenis, kuram nav iestatīts konts | Iestatiet kontu sadaļā `Settings` → `Payslip Items` |
| Izdevumu prasība, kurai laukā `Paid by` nekas nav izvēlēts | Atveriet prasību un izvēlieties, kurš maksāja |

## Kā to iztukšot

1. Cilnē `Summary` noklikšķiniet uz konta `Suspense` atlikuma.
2. Manager uzskaita visus darījumus, kas to veido.
3. Atveriet katru ar `Edit` un pabeidziet to.

Kad pēdējais ir izlabots, rinda pazūd.

::: warning Neiztukšojiet pagaidu kontu ar žurnāla ierakstu
Žurnāla ieraksts, kas atlikumu pārceļ citur, liek rindai pazust, bet katru kļūdaino darījumu atstāj tādu, kāds tas bija. Tad gan bilance, gan peļņas vai zaudējumu aprēķins ir nepareizi, un problēmas atrast ir daudz grūtāk. Labojiet pašus darījumus.
:::

::: tip Daudzi uzreiz
Ja pagaidu kontā viena un tā paša iemesla dēļ ir desmitiem darījumu, piemēram, simtiem importētu bankas rindu, nelabojiet tos pa vienam. Importētajām rindām izmantojiet [bankas noteikumus](/banking/bank-rules/), bet visam pārējam `Batch Update`. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).
:::

## Vai man kādreiz ar nolūku jāgrāmato pagaidu kontā?

Dažreiz, uz īsu brīdi. Ja pienāk nauda un vēl nezināt, par ko tā ir, labāk to reģistrēt bez konta nekā minēt: tā paliks kontā `Suspense`, kur to nevarēsiet aizmirst. Atgriezieties un izlabojiet to, tiklīdz zināt.

Neizmantojiet to kā pastāvīgu vietu nekam un iztukšojiet to, pirms gatavojat pārskatus nodokļu deklarācijai vai savam grāmatvedim.
