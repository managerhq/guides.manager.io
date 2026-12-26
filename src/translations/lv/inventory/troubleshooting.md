---
title: "Krājumu problēmas un to novēršana"
navTitle: "Krājumu problēmas"
description: "Negatīvi daudzumi, nulles pārdošanas pašizmaksa, atlikums kontā „Negatīvās krājumu tīrīšana” un daudzumi, kas nekad nesamazinās."
sourceHash: "2d39c5898243"
---
Lielākā daļa krājumu problēmu rodas viena no trim cēloņiem dēļ: dokumenti ievadīti nepareizā secībā, izvēles rūtiņa „darbojas arī kā” vai novecojušas vienības izmaksas. Šajā lapā uzskaitītas pazīmes un risinājums katrai no tām.

## „Krājuma daudzums” nekad nesamazinās (vai nekad nepalielinās)

**Pazīme.** Jūs pārdodat jau mēnešiem, bet `Qty on hand` nemainās. `Qty to deliver` ir liels.

**Cēlonis.** Jūsu pārdošanas rēķinos nav atzīmēts `Also acts as delivery note`, un jūs neievadāt piegādes pavadzīmes (ekrānā „Piegādes piezīme”). Tas pats pirkumu pusē: `Qty to receive` ir liels, jo pirkuma rēķinos nav atzīmēts `Also acts as goods receipt`.

**Risinājums.**

1. Turpmākajiem dokumentiem atzīmējiet rūtiņu sadaļā `Form Defaults` cilnēs `Sales Invoices` un `Purchase Invoices`.
2. Esošajiem rēķiniem šajās cilnēs izmantojiet `Batch Update`, lai atzīmētu rūtiņu visos uzreiz. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).

Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

## Pārdošanas pašizmaksa ir nulle vai peļņa izskatās pārāk liela

**Pazīme.** `Inventory - cost` ir nulle vai daudz par mazu. `Inventory Profit Margin` rāda maržu tuvu 100%.

**Cēlonis.** Precēm nav vienības izmaksu, vai arī vienības izmaksas ir novecojušas.

**Risinājums.** Palaidiet `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, pēc tam `Apply Changes`. Skatiet [Krājumu izmaksu noteikšana](/inventory/costing/).

## „Iespējamais daudzums” vai „Krājuma daudzums” ir negatīvs

**Pazīme.** Daudzums ir mazāks par nulli un tiek rādīts sarkanā krāsā.

**Cēlonis.** Saskaņā ar jūsu uzskaiti esat pārdevis vai piegādājis vairāk, nekā jebkad esat nopircis vai saņēmis. Manager to pieļauj, jo dzīvē pārdošanu bieži ievada pirms pirkuma. Parastie iemesli:

| Iemesls | Risinājums |
|---|---|
| Pirkums vēl nav ievadīts | Ievadiet to |
| Pirkuma datums ir vēlāks par pārdošanas datumu | Izlabojiet datumu |
| Pirkums ievadīts citai precei | Rediģējiet pirkumu un izvēlieties pareizo preci |
| Pārdošana ievadīta divreiz | Izdzēsiet dublikātu |
| Krājumi bija jau pirms sākāt lietot Manager | Ievadiet precei sākuma atlikumu |
| Mērvienības nesakrīt: pirkts kastēs, pārdots pa vienam | Konsekventi izmantojiet vienu mērvienību vai pārrēķiniet ar ražošanas pasūtījumu |

Noklikšķiniet uz daudzuma, lai redzētu darījumus datumu secībā un atrastu, kur tas pirmo reizi kļuva negatīvs.

::: note Tādu preču pārdošana par tūlītēju samaksu, kuru jums vēl nav
Kvīts (cilne „Ieņēmumi”) vienmēr uzreiz noņem preces no plaukta. Ja pieņemat samaksu par kaut ko, kā nav krājumā, preces daudzums kļūst negatīvs, un kolonnā `Qty to deliver` neparādās nekas, kas atgādinātu, ka klients joprojām gaida. Pats pierakstiet, kas vēl jāpiegādā. Vai arī reģistrējiet pārdošanu kā pārdošanas rēķinu bez `Also acts as delivery note` un kvīti par šo rēķinu: tad preces tiek rādītas kolonnā `Qty to deliver`, līdz tās nododat.
:::

## Atlikums kontā „Negatīvās krājumu tīrīšana”

**Pazīme.** Konts ar nosaukumu `Negative inventory clearing` cilnē `Summary` rāda atlikumu.

**Kas tas ir.** Ja preces piederošais daudzums ir nulle vai negatīvs, plauktā nav nekā, ko konts `Inventory on hand` varētu novērtēt. Jebkura izmaksu summa, kas joprojām saistīta ar preci, tā vietā tiek rādīta kontā `Negative inventory clearing`, lai `Inventory on hand` vienmēr rādītu tikai to krājumu vērtību, kas jums patiešām pieder.

Atlikums tajā nozīmē: šo preču daudzums ir nulle vai mazāks, un to izmaksas nav nokārtotas.

**Risinājums.**

1. Noklikšķiniet uz atlikuma. Manager uzskaita attiecīgās preces.
2. Novērsiet cēloni: parasti tas ir trūkstošs vai novēlots pirkums, kā iepriekšējā tabulā.
3. Noklikšķiniet uz `Recalculate`, lai palaistu `Inventory Cost Correction`.

Kad prece atkal ir krājumā un tās izmaksas ir pārrēķinātas, atlikums izzūd pats.

Ja precei, ko vairs neturat krājumā, paliek neliela summa, tajā pašā ekrānā ir poga `New Journal Entry`. Tā sagatavo ierakstu, kas pārceļ atlasītos atlikumus uz kontu `Inventory - cost`.

## Kopējās izmaksas cilnē „Inventāra Preces” nesakrīt ar bilanci

**Pārbaudiet.**

- `Negative inventory clearing`: tur esošās summas nav iekļautas kontā `Inventory on hand`.
- Pielāgoti kontroles konti: preces, kas piesaistītas citam kontroles kontam, ir citā bilances rindā.
- Datumi: cilne rāda šodienas stāvokli; jūsu bilance var būt sagatavota uz citu datumu.

`Reports` → `Inventory Value Summary` saskaņo katras preces sākuma vērtību, kustību un beigu vērtību.

## Preces vidējās izmaksas izskatās nepareizas

Noklikšķiniet uz preces skaitļa kolonnā `Total cost` vai `Qty owned`, lai redzētu katru darījumu ar tā summu.

| Ko redzat | Nozīme |
|---|---|
| Pirkums ar daudzumu, bet bez summas, vai ar summu, bet bez daudzuma | Nepareizi ievadīta rinda. Rediģējiet dokumentu |
| Pirkums ārvalstu valūtā ar dīvainu vērtību | Šī rēķina valūtas kurss ir nepareizs |
| Pirkuma rēķins ar cenām, kurās iekļauts nodoklis, un bez nodokļu koda | Nodoklis ir iekļauts izmaksās |
| Pārdošana tuvos datumos izcenota pēc ļoti atšķirīgām vienības izmaksām | Vienības izmaksas ievadītas ar roku, vai arī korekcija ir nokavēta. Palaidiet `Inventory Cost Correction` |

## Es izmainīju vecu pirkumu, un ar pārdošanas pašizmaksu nekas nenotika

Vienības izmaksas tiek atjauninātas tikai tad, kad palaižat `Inventory Cost Correction`. Palaidiet to.

Ja periods ir bloķēts, vienības izmaksas tajā netiks mainītas. Skatiet [Bloķēšanas datums](/accountants/lock-date/).

## Es nevaru izdzēst inventāra vienību

Tā ir izmantota vismaz vienā dokumentā. Manager tos uzskaita. Tā vietā atzīmējiet precei `Inactive`: tā pazūd no sarakstiem, bet tās vēsture saglabājas.
