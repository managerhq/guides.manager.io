---
title: "Kredītrēķini un naudas atmaksa"
description: "Samaziniet klienta parādu par atgrieztām precēm, kļūdām vai atlaidēm un atmaksājiet naudu."
sourceHash: "d6652e82c708"
---
Kredītrēķins ir rēķina pretstats. Tas samazina klienta parādu jums un par tādu pašu summu samazina jūsu ieņēmumus. Manager ekrānos kredītrēķinu sauc par „Kredīta piezīme”. Izmantojiet to, ja:

- klients atgriež preces,
- esat pieprasījis par daudz,
- pēc rēķina izrakstīšanas vienojaties par atlaidi, vai
- rēķinu nevajadzēja izrakstīt, bet klients to jau ir saņēmis.

Ieslēdziet cilni `Credit Notes`, izmantojot `Customize`.

## Kredītrēķina izveide

Ātrākais ceļš ir no rēķina: atveriet to un izvēlieties `Copy to` → `New Credit Note`. Manager pārkopē klientu un rindas un sasaista kredītrēķinu ar rēķinu. Izdzēsiet rindas, kuras netiek kreditētas, un izlabojiet daudzumus vai cenas.

Vai arī cilnē `Credit Notes` noklikšķiniet uz `New Credit Note`.

| Lauks | Kas jāievada |
|---|---|
| `Issue date` | Kredītrēķina datums |
| `Reference` | Kredītrēķina numurs |
| `Customer` | Klients, kuram tiek izrakstīts kredītrēķins |
| `Sales Invoice` | Rēķins, uz kuru tas attiecas. Atstājiet vērtību `Automatic`, lai Manager kredītu attiecinātu uz klienta vecākajiem rēķiniem |
| Rindas | Kas tiek kreditēts: tā pati prece vai konts, daudzums un cena, kas rēķinā |
| `Amounts are tax inclusive` | Tāpat kā rēķinā |
| `Also acts as delivery note` | Atgrieztām inventāra vienībām: ar šo kredītrēķinu preces atgriežas noliktavā |

Daudzumus un summas ievadiet kā pozitīvus skaitļus. Kredītrēķins jau pats nozīmē „mīnus”.

::: tip Cenas samazinājums, ja nekas netiek atgriezts
Ja samazināt inventāra vienības cenu un klients preci patur, šajā rindā atstājiet lauku `Qty` tukšu un samazinājuma summu ievadiet laukā `Unit price`. Bez daudzuma kredītrēķins samazina ieņēmumus, bet krājumus neskar.
:::

Ja izmantojat piegādes pavadzīmes (ekrānā „Piegādes piezīme”) un neatzīmējat `Also acts as delivery note`, preču atgriešanu reģistrējiet ar [piegādes pavadzīmi](/sales/delivery-notes/), kurā `Qty` ir negatīvs.

## Ko tas izdara

Kredītrēķins par 200 plus 10% nodoklis:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pārdošana | 200.00 | |
| Apmaksājamais nodoklis | 20.00 | |
| Pieprasījumi (klients) | | 220.00 |

- Ja rēķins nav apmaksāts, tā neapmaksātais atlikums samazinās par 220.
- Ja rēķins jau bija apmaksāts, klienta kontā tagad ir pārmaksa 220. Klienta statuss kļūst `Overpaid`.

Inventāra vienībām atgrieztās preces atgriežas kontā `Inventory on hand`, un pārdošanas pašizmaksa tiek stornēta.

## Naudas atmaksa

Ja klientam ir pārmaksa un viņš vēlas saņemt naudu atpakaļ, nevis paturēt to nākamajai reizei, reģistrējiet maksājumu:

1. `Payments` → `New Payment`.
2. `Payee` (tas ir maksājuma saņēmējs): `Customer`, un izvēlieties klientu.
3. Rinda: `Account` `Accounts receivable`, pēc tam klients. Summa: atmaksājamā summa.
4. `Create`.

Klienta atlikums atgriežas uz nulli. Summu ievadiet kā pozitīvu skaitli. Ja atmaksa attiecas uz vienu rēķinu, izvēlieties to laukā `Invoice`; citādi atstājiet vērtību `Automatic`.

::: warning Maksājums tikai pārvieto naudu
Atmaksas maksājums uz kontu `Accounts receivable` nesamazina ne jūsu ieņēmumus, ne nodokli un neatgriež preces noliktavā. To izdara kredītrēķins. Ja klientam pienākas atmaksa atgrieztu preču vai par daudz pieprasītas summas dēļ, vispirms izrakstiet kredītrēķinu un tikai tad izmaksājiet pārmaksu, ko tas rada.
:::

## Atmaksa par pārdošanu par tūlītēju samaksu

Pārdošana, kas reģistrēta ar kvīti (cilne „Ieņēmumi”) un bez rēķina, nav gājusi caur kontu `Accounts receivable`, tāpēc kredītrēķinam nav, ko samazināt. Atceliet pārdošanu tādā pašā veidā, kā tā reģistrēta: ar kvīti, izmantojot negatīvus skaitļus.

1. Atveriet sākotnējo kvīti un noklikšķiniet uz `Clone` vai sāciet jaunu ar `New Receipt`.
2. Atstājiet pa vienai rindai katrai pozīcijai, par kuru atmaksājat naudu, ar to pašu `Item` vai `Account` un to pašu `Tax Code`, kas bija pārdošanā.
3. Precēm, kas tiek atgrieztas, ievadiet negatīvu `Qty`. Ja kolonnas `Qty` nav, atzīmējiet `Column` → `Qty`. Ja cenu samazināt un nekas netiek atgriezts, atstājiet `Qty` tukšu un summu ievadiet kā negatīvu skaitli.
4. `Create`. Kvīts kopsumma ir negatīva: nauda aiziet no bankas konta, un ieņēmumi un nodoklis samazinās.

::: warning Neatmaksājiet preču pārdošanu ar maksājumu
Maksājumā inventāra vienība nozīmē, ka jūs to pērkat. Šādi ievadīta atmaksa tiek uzskatīta par pirkumu: tā neatceļ ne pārdošanu, ne tās pašizmaksu un maina preces vidējo pašizmaksu. Kvīts ar negatīvu daudzumu tiek uzskatīta par pārdošanu pretējā virzienā. Preces atgriežas kontā `Inventory on hand`, un pārdošanas pašizmaksa tiek atcelta.
:::

Ja pircējs, kas maksāja uzreiz, ir izveidots arī kā klients un naudas vietā labāk vēlas pārmaksu savā kontā, varat izrakstīt kredītrēķinu.

## Ko izmantot

| Situācija | Rīcība |
|---|---|
| Rēķinā ir kļūda, un tas vēl nav nosūtīts | Labojiet rēķinu |
| Rēķins ir nosūtīts, un daļa no tā jāatceļ | Kredītrēķins par šo daļu |
| Rēķins ir nosūtīts un ir pilnīgi nepareizs | Kredītrēķins par visu summu, pēc tam jauns pareizs rēķins |
| Jāatmaksā nauda par pārdošanu par tūlītēju samaksu bez rēķina | Negatīva kvīts. Skatiet [Atmaksa par pārdošanu par tūlītēju samaksu](#refunding-a-cash-sale) |
| Klients nejauši samaksāja par daudz | Kredītrēķins nav vajadzīgs. Pārmaksa jau ir klienta kredīts. Atmaksājiet to ar maksājumu vai atstājiet nākamajam rēķinam |
| Klients nekad nesamaksās | Kredītrēķins, ja jūsu nodokļu noteikumi ļauj atgūt nodokli; citādi bezcerīgā parāda norakstīšana ar [žurnāla ierakstu](/accountants/journal-entries/) |
