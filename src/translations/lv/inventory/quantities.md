---
title: "Daudzumi, kurus uzskaita Manager"
navTitle: "Daudzumu veidi"
description: "Krājuma daudzums, piederošais daudzums, piegādājamais, rēķinā iekļaujamais, saņemamais, rezervētais daudzums un pārējie. Ko katrs nozīmē, kas to maina, un simulators, lai to izmēģinātu."
sourceHash: "41f0388ef16c"
---
Lielākā daļa noliktavas sistēmu katrai precei glabā vienu skaitli: cik to ir. Manager glabā vairākus, jo uz jautājumu „cik daudz mums ir?” ir vairāk nekā viena godīga atbilde.

Pieņemsim, ka vakar izrakstījāt klientam rēķinu par 10 krēsliem un krēsli joprojām stāv jūsu noliktavā un gaida kurjeru. Cik krēslu jums ir? Desmit stāv noliktavā. Neviens no tiem nav jūsu. Manager parāda abus faktus.

## Divi jautājumi

**Kam tas pieder?** Piederība mainās ar **rēķiniem**. Pirkuma rēķins padara preces par jūsu īpašumu. Pārdošanas rēķins padara tās par klienta īpašumu. Jūsu kontiem svarīga ir tieši piederība: krājumu vērtība jūsu bilancē ir tā vērtība, kas jums pieder.

**Kur tas atrodas?** Atrašanās vieta mainās ar **preču saņemšanas dokumentiem un piegādes pavadzīmēm** (ekrānā „Piegādes piezīme”). Preču saņemšanas dokuments noliek preces jūsu plauktā. Piegādes pavadzīme tās no plaukta noņem. Šajos dokumentos nav naudas summu, un tie nekad neskar jūsu kontus.

Atšķirība starp abiem jautājumiem dod vēl divus skaitļus: preces, kas jums pieder, bet vēl nav pienākušas, un preces jūsu plauktā, kas vairs nav jūsu.

Atšķirība var būt arī pretēja, ja preces pārvietojas pirms rēķina: preces jūsu plauktā, kas vēl nav jūsu, un preces, kas ir aizgājušas, bet joprojām ir jūsu. Tas dod vēl divus skaitļus.

## Daudzumu kolonnas

Lai tās parādītu, cilnē `Inventory Items` noklikšķiniet uz `Edit columns`.

| Kolonna | Nozīme | Kā to aprēķina |
|---|---|---|
| `Qty on hand` | Fiziski atrodas pie jums | Saņemtās preces mīnus piegādātās preces |
| `Qty to receive` | Jums ir izrakstīts rēķins, bet preces vēl nav pienākušas | Pirkuma rēķini mīnus preču saņemšanas dokumenti |
| `Qty awaiting invoice` | Preces ir pienākušas, bet piegādātājs jums vēl nav izrakstījis rēķinu | Preču saņemšanas dokumenti mīnus pirkuma rēķini |
| `Qty to deliver` | Jūs esat izrakstījis rēķinu, bet preces vēl neesat nodevis | Pārdošanas rēķini mīnus piegādes pavadzīmes |
| `Qty to invoice` | Jūs esat nodevis preces, bet rēķinu vēl neesat izrakstījis | Piegādes pavadzīmes mīnus pārdošanas rēķini |
| `Qty owned` | Tas, kas jums pieder | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Apsolīts pārdošanas pasūtījumos, par kuriem vēl nav izrakstīts rēķins un kuri vēl nav piegādāti | No pārdošanas pasūtījumiem |
| `Qty available` | Tas, ko vēl varētu apsolīt jaunam klientam | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Ir pirkuma pasūtījumos, par kuriem vēl nav saņemts rēķins un kuri vēl nav saņemti | No pirkuma pasūtījumiem |
| `Qty to be available` | Tas, ko varēsiet pārdot, kad būs pienācis viss, kas ir ceļā | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Krājumu līmenis, ko vēlaties uzturēt | Precei norādītais pārkārtošanas punkts |
| `Qty to order` | Cik daudz jānopērk, lai atgrieztos vēlamajā līmenī | `Qty desired` − `Qty to be available`, ja tas ir lielāks par nulli |

`Qty to deliver` un `Qty to invoice` ir viena atlikuma divas puses, un šo atlikumu uzskaita katram klientam: pārdošanas rēķini mīnus piegādes pavadzīmes. Ja klientam rēķins izrakstīts par vairāk, nekā esat piegādājis, starpība ir `Qty to deliver`. Ja esat piegādājis vairāk, nekā iekļāvis rēķinos, tā ir `Qty to invoice`. Klientam nekad nav abu vienai un tai pašai precei.

`Qty to receive` un `Qty awaiting invoice` tāpat darbojas katram piegādātājam.

Tā kā atlikumu uzskaita katram klientam un katram piegādātājam, viens otru nedzēš. Ja vienam klientam esat parādā 10 krēslus, bet citam esat piegādājis 4 krēslus, neizrakstot rēķinu, precei tiek rādīts `Qty to deliver` 10 un `Qty to invoice` 4.

Tas, kas jāatceras, ja rēķins vienmēr ir pirmais:

**Iespējamais daudzums = Krājuma daudzums + Saņemamo daudzumu − Piegādājamo daudzumu**

Citiem vārdiem: tas, kas jums pieder, ir tas, kas ir uz vietas, plus tas, kas vēl jāsaņem, mīnus tas, kas vēl jāpiegādā.

Pilnā versija, ja preces pārvietojas arī pirms rēķina:

**Iespējamais daudzums = Krājuma daudzums + Saņemamo daudzumu − Rēķinu gaidošais daudzums − Piegādājamo daudzumu + Rēķina daudzums**

## Izmēģiniet

Reģistrējiet dokumentus vienai precei un vērojiet skaitļus.

Piemērs sākas ar četriem dokumentiem un četriem daudzumiem, kas ir vissvarīgākie. Noklikšķiniet uz pirkuma rēķina, preču saņemšanas dokumenta, pārdošanas rēķina un piegādes pavadzīmes, pēc tam izmēģiniet tos citā secībā: piegādājiet, pirms izrakstāt rēķinu, vai saņemiet preces, pirms piegādātājs jums izraksta rēķinu. `Qty to invoice` un `Qty awaiting invoice` piemērā parādās tad, kad tie pirmo reizi ir vajadzīgi.

Kad tas ir skaidrs, ar pogu „+ Pievienot” piemēra augšdaļā pievienojiet rēķinus, kas pārvieto krājumus vienā solī, pēc tam pasūtījumus un pēc tam atkārtotu pasūtīšanu.

<div data-widget="inventory-qty"></div>

## Ko maina katrs dokuments

`q` ir daudzums rindā. Svītra nozīmē, ka nekas nemainās.

| Dokuments | Pieder | Uz vietas | Jāsaņem | Jāpiegādā | Rezervēts | Pasūtīts |
|---|---|---|---|---|---|---|
| Pirkuma pasūtījums | – | – | – | – | – | +q |
| Pirkuma rēķins | +q | – | +q | – | – | −q, ja saistīts ar pasūtījumu |
| Pirkuma rēķins ar `Also acts as goods receipt` | +q | +q | – | – | – | −q, ja saistīts |
| Preču saņemšanas dokuments | – | +q | −q | – | – | −q, ja saistīts un rēķins vēl nav saņemts |
| Debeta piezīme (atgriešana piegādātājam) | −q | – | −q | – | – | – |
| Debeta piezīme ar `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Pārdošanas pasūtījums | – | – | – | – | +q | – |
| Pārdošanas rēķins | −q | – | – | +q | −q, ja saistīts ar pasūtījumu | – |
| Pārdošanas rēķins ar `Also acts as delivery note` | −q | −q | – | – | −q, ja saistīts | – |
| Piegādes pavadzīme | – | −q | – | −q | −q, ja saistīta un rēķins vēl nav izrakstīts | – |
| Kredītrēķins (ekrānā „Kredīta piezīme”; atgriešana no klienta) | +q | – | – | −q | – | – |
| Kredītrēķins ar `Also acts as delivery note` | +q | +q | – | – | – | – |
| Kvīts (cilne „Ieņēmumi”) ar preci rindā (pārdošana par tūlītēju samaksu) | −q | −q | – | – | – | – |
| Maksājums vai izdevumu prasība ar preci (pirkums par tūlītēju samaksu) | +q | +q | – | – | – | – |
| Inventāra norakstīšana | −q | −q | – | – | – | – |
| Inventāra pārsūtīšana | – | −q vienā atrašanās vietā, +q citā | – | – | – | – |
| Ražošanas pasūtījums | Gatavais izstrādājums +, materiāli − | Tas pats | – | – | – | – |

Pārdošana un pirkumi par tūlītēju samaksu pārvieto preces uzreiz: nav posma „jāpiegādā”, ja klients aiziet ar precēm rokās.

### Kad preces pārvietojas pirms rēķina

Iepriekšējā tabulā pieņemts, ka rēķins ir pirmais. Ja vispirms pārvietojas preces, mainās pāra otrs daudzums:

| Dokuments | Kas mainās |
|---|---|
| Piegādes pavadzīme par precēm, par kurām rēķins vēl nav izrakstīts | `Qty to invoice` +q, un `Qty to deliver` nemainās |
| Pārdošanas rēķins par jau piegādātām precēm | `Qty to invoice` −q, un `Qty to deliver` nemainās |
| Preču saņemšanas dokuments par precēm, par kurām rēķins vēl nav saņemts | `Qty awaiting invoice` +q, un `Qty to receive` nemainās |
| Pirkuma rēķins par jau saņemtām precēm | `Qty awaiting invoice` −q, un `Qty to receive` nemainās |

Kolonnas „Pieder” un „Uz vietas” mainās tāpat kā iepriekšējā tabulā.

Manager saskaņo rēķinus un preču kustību pēc klienta un preces vai pēc piegādātāja un preces, nevis dokumentu pa dokumentam. Pārdošanas rēķinā nav jānorāda piegādes pavadzīme, un nevienam no tiem nav jābūt saistītam ar pārdošanas pasūtījumu.

Viens dokuments var darīt pa daļai no abiem. Ja klientam ir izrakstīts rēķins par 6 krēsliem, kas joprojām ir pie jums, un jūs piegādājat 10, `Qty to deliver` samazinās par 6 un `Qty to invoice` palielinās par 4.

### Kā pasūtījumi tiek atbrīvoti

Pasūtījuma rinda vairs netiek skaitīta kā rezervēta vai pasūtīta, tiklīdz par to ir **vai nu** izrakstīts rēķins, **vai** tā ir piegādāta, atkarībā no tā, kas notiek vispirms. No tā brīža daudzums tiek uzskaitīts klientam vai piegādātājam, nevis pasūtījumam, vai arī vienkārši izzūd:

| Kas notika vispirms | Kur nonāk daudzums |
|---|---|
| Pārdošanas rēķins | `Qty to deliver`, līdz piegādājat |
| Piegādes pavadzīme | `Qty to invoice`, līdz izrakstāt rēķinu |
| Pirkuma rēķins | `Qty to receive`, līdz preces pienāk |
| Preču saņemšanas dokuments | `Qty awaiting invoice`, līdz piegādātājs jums izraksta rēķinu |

Tāpēc pietiek ar jebkuru no abiem, lai pasūtījums būtu nokārtots. Lai kura puse vēl būtu priekšā, ir daudzums, kas jums par to atgādina.

Lai tas darbotos, rēķinam vai piegādes pavadzīmei jābūt saistītai ar pasūtījumu. Tā ir saistīta, ja to izveidojat no pasūtījuma ar `Copy to` vai izvēlaties pasūtījumu tās veidlapā.

## Izvēles rūtiņa, kas izšķir visu

Pārdošanas rēķinā: `Also acts as delivery note`.
Pirkuma rēķinā: `Also acts as goods receipt`.

| | Rūtiņa atzīmēta | Rūtiņa nav atzīmēta |
|---|---|---|
| Pārdošanas rēķins | Preces uzreiz tiek noņemtas no `Qty on hand` | Preces paliek uz vietas un tiek rādītas kolonnā `Qty to deliver`, līdz ievadāt piegādes pavadzīmi |
| Pirkuma rēķins | Preces uzreiz tiek pieskaitītas `Qty on hand` | Preces tiek rādītas kolonnā `Qty to receive`, līdz ievadāt preču saņemšanas dokumentu |

Tā ir izvēle katrā dokumentā, nevis uzņēmuma vai preces iestatījums. Manager neskatās, vai cilnes `Delivery Notes` un `Goods Receipts` ir ieslēgtas.

::: warning Visbiežākā kļūda krājumu uzskaitē
Ja rūtiņu nekad neatzīmējat un nekad neievadāt piegādes pavadzīmes vai preču saņemšanas dokumentus, `Qty on hand` paliek tāds, kāds bija sākumā, bet `Qty to deliver` un `Qty to receive` aug bez gala. `Qty owned` joprojām ir pareizs.

Izlemiet, kā strādājat, un pēc tam iestatiet to sadaļā `Form Defaults`:

- **Preces pārvietojas kopā ar rēķinu:** atzīmējiet abas rūtiņas sadaļā `Form Defaults` pārdošanas rēķiniem un pirkuma rēķiniem.
- **Preces pārvietojas atsevišķi:** atstājiet rūtiņas neatzīmētas un izmantojiet cilnes `Delivery Notes` un `Goods Receipts`.
:::

## Piemērs soli pa solim

Jūs pārdodat krēslus. Krājumā nav nekā.

| Solis | Dokuments | Uz vietas | Jāsaņem | Jāpiegādā | Pieder | Rezervēts | Pasūtīts |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Pirkuma pasūtījums par 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Pirkuma rēķins par 20, saistīts ar pasūtījumu | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Preču saņemšanas dokuments par 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Pārdošanas pasūtījums par 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Pārdošanas rēķins par 8, saistīts ar pasūtījumu | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Piegādes pavadzīme par 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Pēc 4. soļa `Qty available` ir 12: divdesmit plauktā, astoņi apsolīti. Pēc 5. soļa tas joprojām ir 12: divdesmit plauktā, astoņi pieder klientam.

Tā pati pārdošana, ja preces izsniedz vispirms. Soļi no 1. līdz 4. ir tādi paši kā iepriekš.

| Solis | Dokuments | Uz vietas | Jāpiegādā | Jāizraksta rēķins | Pieder | Rezervēts |
|---|---|--:|--:|--:|--:|--:|
| 4 | Pārdošanas pasūtījums par 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Piegādes pavadzīme par 8, saistīta ar pasūtījumu | 12 | 0 | 8 | 20 | 0 |
| 6 | Pārdošanas rēķins par 8 | 12 | 0 | 0 | 12 | 0 |

Pēc 5. soļa krēsli ir aizgājuši, pasūtījums vairs neko nerezervē, un jums joprojām pieder 20: astoņi kolonnā `Qty to invoice` ir jūsu, līdz par tiem izrakstāt rēķinu.

## Detalizēta apskate

Katrs daudzums ir saite.

| Noklikšķiniet uz | Lai redzētu |
|---|---|
| `Qty on hand` | Daudzumu katrā inventāra atrašanās vietā, pēc tam darījumus |
| `Qty owned` | Katru preces darījumu ar tekošo kopsummu |
| `Qty to deliver` | Kuri klienti gaida |
| `Qty to invoice` | Kuriem klientiem ir preces, par kurām neesat izrakstījis rēķinu |
| `Qty to receive` | Kuriem piegādātājiem vēl jāpiegādā |
| `Qty awaiting invoice` | Kuriem piegādātājiem vēl jāizraksta jums rēķins |
| `Qty reserved` | Pārdošanas pasūtījumus |
| `Qty on order` | Pirkuma pasūtījumus |

## Atkārtota pasūtīšana

Atzīmējiet precei `Reorder point` un ievadiet `Qty desired`. Pievienojiet sarakstam kolonnu `Qty to order`. Sakārtojiet pēc tās, un jums ir iepirkumu saraksts, kurā jau ņemti vērā krājumi, kas ir ceļā, un krājumi, kas jau apsolīti.

## Kāpēc tas darbojas šādi

Manager skaitīšanas veidā ir trīs izvēles, kuru iemeslus ir vērts zināt.

### Pasūtījumam pietiek ar vienu no abiem

Var šķist, ka pasūtījumam jāpaliek atvērtam, līdz par to ir gan izrakstīts rēķins, gan tas ir piegādāts. Manager to atlaiž pēc pirmā no abiem šādu iemeslu dēļ:

- **Ne visi izmanto abus dokumentus.** Ja atzīmējat `Also acts as delivery note` vai piegādes neuzskaitāt vispār, noteikums, kas gaidītu abus, atstātu katru pasūtījumu atvērtu uz visiem laikiem.
- **Ar pasūtījumu jābūt saistītam tikai vienam dokumentam.** Otra puse tiek atrasta pēc klienta un preces, tāpēc tā tiek ieskaitīta arī tad, ja neviens tajā nav izvēlējies pasūtījumu.
- **Nekas nepazūd.** Puse, kas vēl ir priekšā, netiek aizmirsta, tā tiek pārvietota: pārdošanai uz `Qty to deliver` vai `Qty to invoice`, pirkumam uz `Qty to receive` vai `Qty awaiting invoice`. Šie skaitļi paliek, līdz tiek ievadīts otrs dokuments.

Tātad pasūtījums atbild uz vienu jautājumu: vai tajā ir kaut kas, ar ko vēl neviens neko nav darījis? Tas, ko vēl esat parādā klientam vai ko klients vēl ir parādā jums, ir jautājums par klientu, un tieši tur Manager uz to atbild.

### Rēķinus un piegādes saskaņo pēc preces, nevis pa vienam

Desmit viena veida krēsli ir savstarpēji aizstājami. Ja klientam piegādājāt 10 krēslus trijos braucienos un mēneša beigās izrakstāt par tiem vienu rēķinu, nav svarīgi, kura rēķina rinda attiecas uz kuru braucienu: 10 piegādāti un 10 iekļauti rēķinā nozīmē, ka nekas nav palicis nenokārtots.

Tāpēc pārdošanas rēķinā nav jānorāda tā piegādes pavadzīmes un tāpēc viena kopēja rēķina izrakstīšana par daudzām nelielām piegādēm darbojas bez papildu soļiem.

### Katru klientu un katru piegādātāju skaita atsevišķi

Preces, ko esat parādā vienam klientam, nesedz preces, ko piegādājāt kādam citam. Ja abus saskaitītu kopā, 10 krēsli, kas vēl pienākas vienam klientam, un 10 krēsli, kas bez rēķina piegādāti citam, izskatītos tā, it kā nekas nebūtu jādara, lai gan jādara ir divas lietas. Tas pats attiecas uz piegādātājiem.

## Negatīvs „Krājuma daudzums”

Manager ļauj kolonnai `Qty on hand` kļūt mazākai par nulli un rāda to sarkanā krāsā. Tas nozīmē, ka saskaņā ar jūsu ievadīto ir aizgājis vairāk, nekā pienācis. Parastie cēloņi: nav ievadīts preču saņemšanas dokuments, pirkums ievadīts pēc pārdošanas vai pirkuma rēķinā nav atzīmēts `Also acts as goods receipt`. Skatiet [Krājumu problēmas](/inventory/troubleshooting/).
