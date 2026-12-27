---
title: "Ko grāmato katrs darījums"
description: "Uzziņa: debeta un kredīta ieraksti, ko Manager atvasina no katra dokumenta veida, tostarp nodokļu, krājumu un ārvalstu valūtas ietekme."
sourceHash: "68c539744401"
---
Manager glabā dokumentus un no tiem atvasina virsgrāmatu (programmā „Galvenā grāmata”). Šajā lapā uzskaitīts, ko grāmato katrs dokuments. Izmantojiet to, lai paredzētu dokumenta ietekmi, izskaidrotu kādu skaitli vai rakstītu programmatūru, kas veido dokumentus, izmantojot [API](/admin/api/).

Pieņemtie apzīmējumi:

- **D** ir debets, **K** ir kredīts.
- Grāmatojumu datums ir dokumenta datums, ja nav norādīts citādi.
- „Rindas konts” ir rindā izvēlētais konts vai konts, kas izriet no rindā norādītās vienības.
- Kontroles kontus vienmēr grāmato kopā ar to apakškontu: klientu, piegādātāju, darbinieku, aktīvu un tā tālāk.
- Summas tiek pārrēķinātas pamatvalūtā pēc dokumenta valūtas kursa.

## Dokumenti, kas neko negrāmato

Tie reģistrē nodomus vai fizisku kustību. Kontu atlikumus tie nekad neietekmē.

| Dokuments | Ietekme |
|---|---|
| Pārdošanas piedāvājums, pirkuma piedāvājums | Nav |
| Pārdošanas pasūtījums | `Qty reserved` |
| Pirkuma pasūtījums | `Qty on order` |
| Piegādes pavadzīme (ekrānā „Piegādes piezīme”) | `Qty on hand` samazinās. `Qty to deliver` samazinās vai, ja par precēm rēķins vēl nav izrakstīts, palielinās `Qty to invoice` |
| Preču saņemšanas dokuments | `Qty on hand` palielinās. `Qty to receive` samazinās vai, ja par precēm rēķins vēl nav saņemts, palielinās `Qty awaiting invoice` |
| Inventāra pārsūtīšana | `Qty on hand` pārvietojas starp atrašanās vietām |

Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

## Banka un skaidra nauda

### Kvīts

| | Konts |
|---|---|
| D | Bankas vai skaidras naudas konts (ietilpst kontā `Cash & cash equivalents`), par kopsummu |
| K | Rindas konts, par katras rindas neto summu |
| K | Nodokļu koda konts (parasti `Tax payable`), par katras rindas nodokli |

Papildu ietekme:

- Rinda ar inventāra vienību ir pārdošana par tūlītēju samaksu: tā grāmato arī pārdošanas pašizmaksas ierakstu pāri, kas parādīts pie pārdošanas rēķina, un samazina `Qty on hand` un `Qty owned`.
- Rinda bez konta tiek grāmatota kontā `Suspense`.
- Ja izmantots `Fixed total`, starpība starp kopsummu un rindām tiek grāmatota kontā `Suspense`.

### Maksājums

| | Konts |
|---|---|
| D | Rindas konts, par katras rindas neto summu |
| D | Nodokļu koda konts, par katras rindas nodokli |
| K | Bankas vai skaidras naudas konts, par kopsummu |

Rinda ar inventāra vienību debetē kontu `Inventory on hand` un palielina `Qty on hand` un `Qty owned`.

### Pārskaitījums starp kontiem

| | Konts |
|---|---|
| D | Bankas konts, kurā nauda saņemta |
| K | Bankas konts, no kura nauda izmaksāta |

Abi bankas konti tiek grāmatoti tieši. Konts `Inter Account Transfers` tiek izmantots tikai tad, ja pārskaitījums reģistrēts kā atsevišķs maksājums un atsevišķa kvīts (cilne „Ieņēmumi”) un abi grāmatoti uz šo kontu: skatiet [Pārskaitījumi starp kontiem](/banking/transfers/).

### Bankas konta saskaņošana

Neko negrāmato. Tā salīdzina izraksta atlikumu ar bankas apstiprinātajiem darījumiem.

## Pārdošana

### Pārdošanas rēķins

| | Konts |
|---|---|
| D | `Accounts receivable` (klients, šis rēķins), par kopsummu |
| K | Rindas konts, par katras rindas neto summu. Inventāra vienībai: `Inventory - sales` vai vienības pielāgotais ieņēmumu konts |
| K | Nodokļu koda konts, par nodokli |

Katrai rindai ar inventāra vienību papildus:

| | Konts | Summa |
|---|---|---|
| D | `Inventory - cost` vai vienības pielāgotais izdevumu konts | Daudzums × vienības izmaksas rēķina datumā |
| K | `Inventory on hand` | Tā pati |

Iespējas:

| Iespēja | Grāmatojums |
|---|---|
| `Rounding` | Noapaļošanas starpība uz kontu `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (klients), K `Accounts receivable`, par ieturēto summu |

Daudzumi: `Qty owned` samazinās. `Qty to deliver` palielinās vai, ja atzīmēts `Also acts as delivery note`, samazinās `Qty on hand`. Ja preces tika piegādātas pirms rēķina, `Qty to invoice` samazinās un `Qty to deliver` nemainās.

### Kredītrēķins

Pārdošanas rēķina pretējais ieraksts. Ekrānā šo dokumentu sauc „Kredīta piezīme”.

| | Konts |
|---|---|
| D | Rindas konts, neto summa |
| D | Nodokļu koda konts, nodoklis |
| K | `Accounts receivable` (klients; izvēlētais rēķins vai automātiski piemeklēts) |

Inventāra vienībām: D `Inventory on hand`, K `Inventory - cost`, pēc vienības izmaksām kredītrēķina datumā.

### Maksa par kavētu maksājumu

| | Konts |
|---|---|
| D | `Accounts receivable` (klients, attiecīgais rēķins) |
| K | `Late payment fees` |

### Klientam apmaksājamais laiks

| Kad | D | K |
|---|---|---|
| Ievadīts | `Billable time` (klients) | `Billable time - movement` |
| Izrakstīts rēķins, rēķina datumā | `Billable time - movement` | `Billable time` (klients) |
| | (un rēķina rinda kreditē kontu `Billable time - invoiced`) | |
| Norakstīts, norakstīšanas datumā | `Billable time - movement` | `Billable time` (klients) |

### Ieturētā nodokļa kvīts

| | Konts |
|---|---|
| D | `Withholding tax` |
| K | `Withholding tax receivable` (klients) |

## Pirkumi

### Pirkuma rēķins

| | Konts |
|---|---|
| D | Rindas konts, neto summa. Inventāra vienībai: `Inventory on hand` |
| D | Nodokļu koda konts, nodoklis |
| K | `Accounts payable` (piegādātājs, šis rēķins), par kopsummu |

Iespējas:

| Iespēja | Grāmatojums |
|---|---|
| `Freight-in` | Piegādes izmaksu summa tiek pieskaitīta krājumu rindām proporcionāli to vērtībai |
| `Withholding tax` | D `Accounts payable`, K `Withholding tax payable` (piegādātājs) |

Daudzumi: `Qty owned` palielinās. `Qty to receive` palielinās vai, ja atzīmēts `Also acts as goods receipt`, palielinās `Qty on hand`. Ja preces tika saņemtas pirms rēķina, `Qty awaiting invoice` samazinās un `Qty to receive` nemainās.

### Debeta piezīme

Pirkuma rēķina pretējais ieraksts: D `Accounts payable`; K rindas konts vai `Inventory on hand`; K nodoklis.

### Izdevumu prasība

| | Konts |
|---|---|
| D | Rindas konts, neto summa |
| D | Nodokļu koda konts, nodoklis |
| K | Atkarīgs no lauka `Paid by`: darbinieks → `Employee clearing account`; kapitāla konts → `Capital Accounts`; izdevumu prasību maksātājs → `Expense claims` |

## Algas

### Algas lapa

| | Konts | Summa |
|---|---|---|
| D | Katra izpeļņas posteņa izdevumu konts | Izpeļņa |
| K | Katra atskaitījumu posteņa konts | Atskaitījumi |
| K | `Employee clearing account` (darbinieks) | Tīrā alga = izpeļņa − atskaitījumi |
| D | Katra darba devēja iemaksu posteņa izdevumu konts | Iemaksas |
| K | Katra darba devēja iemaksu posteņa saistību konts | Iemaksas |

## Aktīvi

### Nolietojuma ieraksts

| | Konts |
|---|---|
| D | `Fixed assets - depreciation` vai aktīva pielāgotais izdevumu konts |
| K | `Fixed assets, accumulated depreciation` (aktīvs) |

### Amortizācijas ieraksts

| | Konts |
|---|---|
| D | `Intangible assets - amortization` |
| K | `Intangible assets, accumulated amortization` (aktīvs) |

### Pamatlīdzekļa vai nemateriālā aktīva izslēgšana

Tas nav dokuments: grāmatojums rodas, kad aktīva kartītē atzīmējat izslēgšanas izvēles rūtiņu. Izslēgšanas datumā:

| | Konts | Summa |
|---|---|---|
| D | Uzkrātais nolietojums (aktīvs) | Uzkrātais nolietojums |
| D | `Fixed assets - loss on disposal` vai izvēlētais konts | Grāmatvedības vērtība |
| K | `Fixed assets, at cost` (aktīvs) | Iegādes izmaksas |

Pārdošanas ieņēmumi, kas grāmatoti uz aktīva iegādes izmaksu kontu ar datumu, kurš nav vēlāks par izslēgšanas datumu, samazina summu, kas nonāk zaudējumos no izslēgšanas. Skatiet [Pamatlīdzekļi](/assets/fixed-assets/).

## Krājumi

### Inventāra norakstīšana

| | Konts | Summa |
|---|---|---|
| D | Izvēlētais norakstīšanas konts (pēc noklusējuma: krājumu norakstīšanas izdevumu konts) | Daudzums × vienības izmaksas šajā datumā |
| K | `Inventory on hand` | Tā pati |

### Ražošanas pasūtījums

| | Konts | Summa |
|---|---|---|
| K | `Inventory on hand`, par katru materiālu | Daudzums × vienības izmaksas |
| K | Katrs pievienotais ar krājumiem nesaistīto izmaksu konts | Ievadītā summa |
| D | `Inventory on hand`, par gatavo vienību | Visu iepriekšējo summu kopsumma |

### Vienības izmaksas

Visur, kur iepriekš minētas „vienības izmaksas”, tās ir vienības ieraksts sadaļā `Settings` → `Inventory Unit Costs` ar jaunāko datumu, kas nav vēlāks par darījuma datumu. Ja ieraksta nav, izmaksas ir nulle. Skatiet [Krājumu izmaksu noteikšana](/inventory/costing/).

## Žurnāla ieraksts

Tieši tie debeta un kredīta ieraksti, kas ievadīti, kā arī nodokļu rindas, ja izmantots nodokļu kods. Nesabalansēta starpība tiek grāmatota kontā `Suspense`.

## Sākuma atlikumi

Katrs sākuma atlikums tiek grāmatots savā kontā, un tā pretieraksts nāk no konta `Retained earnings`. Sākuma atlikumi ir pirms visiem datētajiem darījumiem. Skatiet [Sākuma atlikumi](/accountants/starting-balances/).

## Nodokļi

| Rindā | Grāmatojums |
|---|---|
| Summa bez nodokļa | Neto summa uz rindas kontu; nodoklis tiek pieskaitīts un grāmatots uz nodokļu koda kontu |
| Summa ar nodokli | Nodoklis = summa ÷ (100 + likme) × likme, tiek izdalīts no summas; pārējais uz rindas kontu |
| Kods ar `Reverse charged` | Nodoklis tiek grāmatots divreiz, debetā un kredītā, kopā dodot nulli |
| Kods ar `Pass-through (100%)` | Visa rindas summa uz nodokļu koda kontu |
| Kods ar vairākām likmēm | Katra sastāvdaļa uz savu kontu |

## Ieraksti, ko Manager pievieno, veidojot pārskatus

Tie netiek glabāti un nav piesaistīti dokumentam. Tie tiek aprēķināti katru reizi, kad tiek atvērts pārskats.

| Ieraksts | Ko tas dara | Skatiet |
|---|---|---|
| Peļņa uz pašu kapitālu | Katrs grāmatojums ieņēmumu vai izdevumu kontā bilancē tiek ieskaitīts arī kontā `Retained earnings` | [Gada slēgšana](/accountants/year-end/) |
| Ārvalstu valūtas pārvērtēšana | Pārrēķina katru ārvalstu valūtas atlikumu pēc jaunākā kursa, kas nav vēlāks par pārskata datumu; starpība uz kontu `Foreign exchange gains (losses)` | [Valūtas kursa peļņa un zaudējumi](/currencies/gains-and-losses/) |
| Ieguldījumu pārvērtēšana | Pārrēķina katru ieguldījumu kā daudzumu × jaunāko tirgus cenu; starpība uz kontu `Investment gains (losses)` | [Ieguldījumi](/assets/investments/) |
| Negatīvi krājumi | Pārnes to vienību vērtību, kuru piederošais daudzums ir nulle vai negatīvs, no konta `Inventory on hand` uz kontu `Negative inventory clearing` | [Krājumu problēmas](/inventory/troubleshooting/) |
| Automātiska rēķinu piemeklēšana | Kvītis, maksājumus un kredītrēķinus, kuros rēķins nav norādīts, attiecina uz rēķiniem apmaksas termiņu secībā | [Maksājumu saņemšana](/sales/getting-paid/) |
| Kases princips | Ja pārskatā izmantots `Cash basis`: izslēdz katra rēķina ieņēmumu, izdevumu un nodokļa neapmaksāto daļu | [Peļņa nav nauda](/concepts/profit-vs-cash/) |
| Starpnodaļu aizdevums | Sabalansē katru nodaļu, ja darījums skar vairākas nodaļas | [Nodaļas un projekti](/accountants/divisions-and-projects/) |
