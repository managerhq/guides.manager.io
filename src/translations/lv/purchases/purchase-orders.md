---
title: "Pirkuma piedāvājumi, pasūtījumi un preču saņemšana"
navTitle: "Pasūtījumi un preču saņemšana"
description: "Pieprasiet piegādātājiem cenas, veiciet pasūtījumus un reģistrējiet preču pienākšanu atsevišķi no rēķina."
sourceHash: "5aa6aea78fda"
---
Šie trīs dokumenti papildina pirkuma rēķinu. Neviens no tiem neietekmē jūsu kontus.

| Dokuments | Ko pasaka | Ietekmē kontus | Ietekmē krājumu daudzumus |
|---|---|---|---|
| Pirkuma piedāvājums | „Cik tas maksātu?” vai „Lūk, ko piegādātājs piedāvāja” | Nē | Nē |
| Pirkuma pasūtījums | „Mēs to pasūtām” | Nē | `Qty on order` |
| Pirkuma rēķins | „Mēs esam parādā piegādātājam” | Jā | Jā |
| Preču saņemšanas dokuments | „Preces ir pienākušas” | Nē | Jā |

Izmantojiet tikai to, kas jums vajadzīgs. Uzņēmumam, kas pērk veikalā uz vietas, nav vajadzīgs neviens no tiem.

## Ķēde

Katru var kopēt nākamajā ar `Copy to`:

1. Pirkuma piedāvājums → `New Purchase Order`
2. Pirkuma pasūtījums → `New Goods Receipt`, kad pienāk preces
3. Pirkuma pasūtījums → `New Purchase Invoice`, kad pienāk rēķins

Jaunais dokuments ir saistīts ar to, no kura tas izveidots.

`Copy to` darbojas arī no pārdošanas uz pirkumiem. Ja preces pērkat tikai tad, kad klients tās ir pasūtījis, atveriet pārdošanas piedāvājumu, pārdošanas pasūtījumu vai pārdošanas rēķinu un izmantojiet `Copy to` → `New Purchase Order`. Rindas tiek pārnestas, un jūs izvēlaties piegādātāju. Ja rindas attiecas uz vairākiem piegādātājiem, kopējiet pa reizei katram un izdzēsiet rindas, kas uz viņu neattiecas.

## Pirkuma piedāvājumi

Ieslēdziet cilni `Purchase Quotes`. Izmantojiet to, lai reģistrētu piegādātāju piedāvājumus vai nosūtītu pieprasījumu.

Atzīmējiet `Request for quotation`, lai izveidotu dokumentu, kurā bez cenām uzskaitīts tas, ko vēlaties, un ko nosūtīt piegādātājiem.

Kad piegādātājs atbild, vai nu labojiet pieprasījumu, noņemiet atzīmi `Request for quotation` un ierakstiet viņa cenas, vai arī atstājiet pieprasījumu, kāds tas ir, un piegādātāja piedāvājumu ievadiet kā otru pirkuma piedāvājumu. Otrajā veidā saglabājas abi dokumenti.

| Statuss | Kad |
|---|---|
| `Active` | Atvērts |
| `Accepted` | No tā ir izveidots pirkuma pasūtījums vai pirkuma rēķins |
| `Cancelled` | Jūs atzīmējāt `Cancelled` |

## Pirkuma pasūtījumi

Ieslēdziet cilni `Purchase Orders`. Noklikšķiniet uz `New Purchase Order`, ievadiet piegādātāju un rindas un nosūtiet to piegādātājam ar `Email`, `PDF` vai `Print`.

| Kolonna | Nozīme |
|---|---|
| `Order Amount` | Pasūtījuma vērtība |
| `Invoice Amount` | Ar to saistīto pirkuma rēķinu kopsumma |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` vai `Invoiced` |
| `Qty on order` | Inventāra vienībām: tas, par ko vēl nav ne saņemts rēķins, ne saņemtas preces |
| `Status` | `Pending`, `Completed` vai `Cancelled` |

Pirkuma pasūtījums par inventāra vienībām palielina šo vienību `Qty on order`, un tā jūs redzat, ka krājumi jau ir ceļā, pirms kļūdas pēc pasūtāt vēlreiz.

`Status` parāda, vai pasūtījumam vēl jāpievērš uzmanība:

- `Pending`, kamēr par kādu tā inventāra vienību nav ne saņemts rēķins, ne saņemtas preces.
- `Completed`, tiklīdz par katru tā inventāra vienību ir vai nu saņemts rēķins, vai saņemtas preces, atkarībā no tā, kas notiek vispirms.
- `Cancelled`, ja esat atzīmējis `Cancelled`.

Pietiek ar jebkuru no abiem, jo no tā brīža Manager uzskaita preces piegādātājam, nevis pasūtījumam. Preces, par kurām rēķins ir saņemts, bet kuras vēl nav pienākušas, ir redzamas kolonnā `Qty to receive`. Preces, kas ir saņemtas, bet par kurām rēķins vēl nav saņemts, ir redzamas kolonnā `Qty awaiting invoice`. Abas ir kolonnas cilnēs `Suppliers` un `Inventory Items`. Tātad pasūtījumam ar statusu `Completed` vēl var būt gaidāmas preces vai rēķins, un tas jāmeklē tieši tur. Par iemesliem skatiet [Kāpēc tas darbojas šādi](/inventory/quantities/#why-it-works-this-way).

Pasūtījums bez inventāra vienībām ir `Completed`, tiklīdz ar to saistīto rēķinu kopsumma sasniedz `Order Amount`. Ja pasūtījumā ir gan inventāra vienības, gan citas rindas, `Status` seko tikai inventāra vienībām, tāpēc pārbaudiet arī `Invoice Status`.

Pirkuma pasūtījuma rindās var norādīt `Project`. Cilne [Projekti](/accountants/divisions-and-projects/) rāda pirkuma pasūtījumus, par kuriem vēl nav izrakstīts rēķins, kā izmaksas, par kurām jau esat uzņēmušies saistības.

Pasūtījumam, kas netiks izpildīts, atzīmējiet `Cancelled`.

## Preču saņemšanas dokumenti

Preču saņemšanas dokuments reģistrē, ka preces ir fiziski pienākušas. Tajā ir daudzumi, bet nav cenu.

### Vai man vajadzīgi preču saņemšanas dokumenti?

| Jūsu situācija | Vai izmantot preču saņemšanas dokumentus? |
|---|---|
| Jūs neturat krājumus | Nē |
| Preces un rēķins pienāk kopā vai gandrīz vienlaikus | Nē. Pirkuma rēķinos atzīmējiet `Also acts as goods receipt` |
| Preces pienāk pirms vai pēc rēķina, un jums jāzina, kas vēl nav pienācis | Jā |
| Jums ir vairākas atrašanās vietas, un jāreģistrē, kur preces nonāca | Jā |

::: warning Ja pērkat inventāra vienības, izvēlieties vienu no abiem
Pirkuma rēķins par inventāra vienībām programmā Manager padara preces par jūsu īpašumu, taču nenoliek tās jūsu plauktā. Tās gaida kolonnā `Qty to receive`, līdz tiek ievadīts preču saņemšanas dokuments vai rēķinā tiek atzīmēts `Also acts as goods receipt`.

Ja nevēlaties izmantot preču saņemšanas dokumentus, atzīmējiet `Also acts as goods receipt` pirkuma rēķinu sadaļā `Form Defaults`.
:::

### Preču saņemšanas dokumenta izveide

Ieslēdziet cilni `Goods Receipts`. Kopējiet no pirkuma pasūtījuma vai rēķina vai noklikšķiniet uz `New Goods Receipt`.

| Lauks | Kas jāievada |
|---|---|
| `Date` | Kad preces pienāca |
| `Reference` | Jūsu numurs vai piegādātāja pavadzīmes numurs |
| `From` | Piegādātājs |
| `To` | Inventāra atrašanās vieta, kurā preces nonāca |
| Saites uz pasūtījumu un rēķinu | Pirkuma pasūtījums un pirkuma rēķins |
| Rindas | `Item`, `Qty` |

Tas palielina `Qty on hand`. Ja piegādātājs par precēm jau ir izrakstījis rēķinu, tas samazina `Qty to receive`. Ja nav, tas palielina `Qty awaiting invoice`, kas atkal samazinās, kad ievadāt pirkuma rēķinu. Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

## Nepilnīgas piegādes

Piegādātājs atsūta 80 no 100 pasūtītajām vienībām.

1. Preču saņemšanas dokuments par 80. `Qty on hand` palielinās par 80, un `Qty awaiting invoice` rāda 80, līdz tiek ievadīts rēķins.
2. Ja piegādātājs izraksta rēķinu par visām 100, `Qty to receive` rāda 20, līdz pienāk pārējās.
3. Ja viņš izraksta rēķinu tikai par 80, pasūtījums rāda `Partially Invoiced`, un `Qty on order` rāda 20.
