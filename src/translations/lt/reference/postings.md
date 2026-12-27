---
title: "Kokius įrašus sukuria kiekviena operacija"
description: "Žinynas: debeto ir kredito įrašai, kuriuos Manager išveda iš kiekvienos rūšies dokumento, įskaitant mokesčių, atsargų ir užsienio valiutos poveikį."
sourceHash: "68c539744401"
---
Manager saugo dokumentus ir iš jų išveda didžiąją knygą. Šiame puslapyje išvardyta, kokius įrašus sukuria kiekvienas dokumentas. Naudokitės juo, kai norite numatyti dokumento poveikį, paaiškinti kokį nors skaičių arba kai rašote programinę įrangą, kuri kuria dokumentus per [API](/admin/api/).

Sutartiniai žymėjimai:

- **D** yra debetas, **K** yra kreditas.
- Įrašų data yra dokumento data, jei nenurodyta kitaip.
- „Eilutės sąskaita“ reiškia eilutėje pasirinktą sąskaitą arba sąskaitą, kurią lemia eilutėje nurodyta prekė.
- Įrašai kontrolinėse sąskaitose visada daromi kartu su jų subsąskaita: klientu, tiekėju, darbuotoju, turto vienetu ir pan.
- Sumos perskaičiuojamos į pagrindinę valiutą dokumento valiutos kursu.

## Dokumentai, kurie nesukuria jokių įrašų

Jais užregistruojami ketinimai arba fizinis judėjimas. Jie niekada nekeičia sąskaitų likučių.

| Dokumentas | Poveikis |
|---|---|
| Pardavimo pasiūlymas, pirkimo pasiūlymas | Jokio |
| Pardavimų užsakymas | `Qty reserved` |
| Pirkimų užsakymas | `Qty on order` |
| Pristatymo aktas | `Qty on hand` mažėja. `Qty to deliver` mažėja arba, jei už prekes sąskaita faktūra dar neišrašyta, `Qty to invoice` didėja |
| Prekių įplauka | `Qty on hand` didėja. `Qty to receive` mažėja arba, jei už prekes sąskaita faktūra dar negauta, `Qty awaiting invoice` didėja |
| Atsargų pervedimas | `Qty on hand` perkeliamas iš vienos vietos į kitą |

Žr. [Kiekiai, kuriuos seka Manager](/inventory/quantities/).

## Bankas ir grynieji pinigai

### Įplauka

| | Sąskaita |
|---|---|
| D | Banko arba grynųjų pinigų sąskaita (įeina į `Cash & cash equivalents`), visa suma |
| K | Eilutės sąskaita, kiekvienos eilutės suma be mokesčio |
| K | Mokesčio kodo sąskaita (paprastai `Tax payable`), kiekvienos eilutės mokestis |

Papildomas poveikis:

- Eilutė su atsargų preke yra pardavimas už grynuosius: ji taip pat sukuria pardavimo savikainos įrašų porą, parodytą prie pardavimo sąskaitos faktūros, ir sumažina `Qty on hand` bei `Qty owned`.
- Eilutė be sąskaitos registruojama sąskaitoje `Suspense`.
- Kai naudojama parinktis `Fixed total`, bet koks skirtumas tarp bendros sumos ir eilučių registruojamas sąskaitoje `Suspense`.

### Mokėjimas

| | Sąskaita |
|---|---|
| D | Eilutės sąskaita, kiekvienos eilutės suma be mokesčio |
| D | Mokesčio kodo sąskaita, kiekvienos eilutės mokestis |
| K | Banko arba grynųjų pinigų sąskaita, visa suma |

Eilutė su atsargų preke debetuoja sąskaitą `Inventory on hand` ir padidina `Qty on hand` bei `Qty owned`.

### Pervedimas tarp sąskaitų

| | Sąskaita |
|---|---|
| D | Banko sąskaita, į kurią gauta |
| K | Banko sąskaita, iš kurios sumokėta |

Įrašai daromi tiesiogiai abiejose banko sąskaitose. Sąskaita `Inter Account Transfers` naudojama tik tada, kai pervedimas užregistruojamas kaip atskiras mokėjimas ir atskira įplauka, kiekvienas priskirtas šiai sąskaitai: žr. [Pervedimai tarp sąskaitų](/banking/transfers/).

### Banko suderinimas

Nesukuria jokių įrašų. Jis palygina išrašo likutį su banko patvirtintomis operacijomis.

## Pardavimai

### Pardavimo sąskaita faktūra

| | Sąskaita |
|---|---|
| D | `Accounts receivable` (klientas, ši sąskaita faktūra), visa suma |
| K | Eilutės sąskaita, kiekvienos eilutės suma be mokesčio. Atsargų prekei: `Inventory - sales` arba prekės pasirinktinė pajamų sąskaita |
| K | Mokesčio kodo sąskaita, mokestis |

Kiekvienai eilutei su atsargų preke papildomai:

| | Sąskaita | Suma |
|---|---|---|
| D | `Inventory - cost` arba prekės pasirinktinė išlaidų sąskaita | Kiekis × prekės vieneto savikaina sąskaitos faktūros dieną |
| K | `Inventory on hand` | Ta pati |

Parinktys:

| Parinktis | Įrašas |
|---|---|
| `Rounding` | Apvalinimo skirtumas registruojamas sąskaitoje `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (klientas), K `Accounts receivable`, išskaičiuota suma |

Kiekiai: `Qty owned` mažėja. `Qty to deliver` didėja arba, jei pažymėta `Also acts as delivery note`, `Qty on hand` mažėja. Jei prekės buvo pristatytos anksčiau, nei išrašyta sąskaita faktūra, `Qty to invoice` mažėja, o `Qty to deliver` nesikeičia.

### Kreditinė sąskaita

Pardavimo sąskaitos faktūros priešingybė.

| | Sąskaita |
|---|---|
| D | Eilutės sąskaita, suma be mokesčio |
| D | Mokesčio kodo sąskaita, mokestis |
| K | `Accounts receivable` (klientas; pasirinkta sąskaita faktūra arba parinkta automatiškai) |

Atsargų prekėms: D `Inventory on hand`, K `Inventory - cost`, vieneto savikaina kreditinės sąskaitos dieną.

### Delspinigiai

| | Sąskaita |
|---|---|
| D | `Accounts receivable` (klientas, sąskaita faktūra) |
| K | `Late payment fees` |

### Apmokamas laikas

| Kada | D | K |
|---|---|---|
| Įvedus | `Billable time` (klientas) | `Billable time - movement` |
| Išrašius sąskaitą faktūrą, sąskaitos faktūros data | `Billable time - movement` | `Billable time` (klientas) |
| | (o sąskaitos faktūros eilutė kredituoja `Billable time - invoiced`) | |
| Nurašius, nurašymo data | `Billable time - movement` | `Billable time` (klientas) |

### Išskaičiuojamojo mokesčio kvitas

| | Sąskaita |
|---|---|
| D | `Withholding tax` |
| K | `Withholding tax receivable` (klientas) |

## Pirkimai

### Pirkimo sąskaita faktūra

| | Sąskaita |
|---|---|
| D | Eilutės sąskaita, suma be mokesčio. Atsargų prekei: `Inventory on hand` |
| D | Mokesčio kodo sąskaita, mokestis |
| K | `Accounts payable` (tiekėjas, ši sąskaita faktūra), visa suma |

Parinktys:

| Parinktis | Įrašas |
|---|---|
| `Freight-in` | Atvežimo išlaidų suma pridedama prie atsargų eilučių proporcingai jų vertei |
| `Withholding tax` | D `Accounts payable`, K `Withholding tax payable` (tiekėjas) |

Kiekiai: `Qty owned` didėja. `Qty to receive` didėja arba, jei pažymėta `Also acts as goods receipt`, `Qty on hand` didėja. Jei prekės buvo gautos anksčiau, nei gauta sąskaita faktūra, `Qty awaiting invoice` mažėja, o `Qty to receive` nesikeičia.

### Debetinis dokumentas

Pirkimo sąskaitos faktūros priešingybė: D `Accounts payable`; K eilutės sąskaita arba `Inventory on hand`; K mokestis.

### Avanso apyskaita

| | Sąskaita |
|---|---|
| D | Eilutės sąskaita, suma be mokesčio |
| D | Mokesčio kodo sąskaita, mokestis |
| K | Priklauso nuo lauko `Paid by`: darbuotojas → `Employee clearing account`; kapitalo sąskaita → `Capital Accounts`; išlaidų paraiškų mokėtojas → `Expense claims` |

## Darbo užmokestis

### Algalapis

| | Sąskaita | Suma |
|---|---|---|
| D | Kiekvieno priskaitymo įrašo išlaidų sąskaita | Priskaitymai |
| K | Kiekvieno atskaitymo įrašo sąskaita | Atskaitymai |
| K | `Employee clearing account` (darbuotojas) | Grynasis atlyginimas = priskaitymai − atskaitymai |
| D | Kiekvieno darbdavio įmokos įrašo išlaidų sąskaita | Darbdavio įmokos |
| K | Kiekvieno darbdavio įmokos įrašo įsipareigojimų sąskaita | Darbdavio įmokos |

## Turtas

### Nusidėvėjimo įrašas

| | Sąskaita |
|---|---|
| D | `Fixed assets - depreciation` arba turto vieneto pasirinktinė išlaidų sąskaita |
| K | `Fixed assets, accumulated depreciation` (turto vienetas) |

### Amortizacijos įrašas

| | Sąskaita |
|---|---|
| D | `Intangible assets - amortization` |
| K | `Intangible assets, accumulated amortization` (turto vienetas) |

### Ilgalaikio arba nematerialiojo turto perleidimas arba nurašymas

Tai ne dokumentas: jis atsiranda pažymėjus perleidimo žymimąjį langelį turto vieneto formoje. Perleidimo dieną:

| | Sąskaita | Suma |
|---|---|---|
| D | Sukauptas nusidėvėjimas (turto vienetas) | Sukauptas nusidėvėjimas |
| D | `Fixed assets - loss on disposal` arba pasirinkta sąskaita | Balansinė vertė |
| K | `Fixed assets, at cost` (turto vienetas) | Įsigijimo savikaina |

Pardavimo pajamos, užregistruotos turto vieneto įsigijimo savikainos sąskaitoje perleidimo dieną arba anksčiau, sumažina sumą, kuri tenka perleidimo nuostoliui. Žr. [Ilgalaikis turtas](/assets/fixed-assets/).

## Atsargos

### Atsargų nurašymas

| | Sąskaita | Suma |
|---|---|---|
| D | Pasirinkta nurašymo sąskaita (numatytoji: atsargų nurašymų išlaidų sąskaita) | Kiekis × vieneto savikaina tą dieną |
| K | `Inventory on hand` | Ta pati |

### Gamybos užsakymas

| | Sąskaita | Suma |
|---|---|---|
| K | `Inventory on hand`, kiekvienai medžiagai | Kiekis × vieneto savikaina |
| K | Kiekviena pridėta ne atsargų išlaidų sąskaita | Įvesta suma |
| D | `Inventory on hand`, pagamintai prekei | Visų aukščiau nurodytų sumų suma |

### Vieneto savikaina

Kiekviena aukščiau minima „vieneto savikaina“ yra prekės įrašas skiltyje `Settings` → `Inventory Unit Costs`, turintis vėliausią datą, ne vėlesnę už operacijos datą. Jei įrašo nėra, savikaina lygi nuliui. Žr. [Atsargų savikainos skaičiavimas](/inventory/costing/).

## Žurnalo įrašas

Tiksliai tie debeto ir kredito įrašai, kurie įvesti, ir mokesčio eilutės ten, kur naudojamas mokesčio kodas. Nesubalansuotas skirtumas registruojamas sąskaitoje `Suspense`.

## Pradiniai likučiai

Kiekvienas pradinis likutis registruojamas savo sąskaitoje, o jo priešpriešinė pusė imama iš sąskaitos `Retained earnings`. Pradiniai likučiai eina pirmiau už visas operacijas su data. Žr. [Pradiniai likučiai](/accountants/starting-balances/).

## Mokesčiai

| Eilutėje | Įrašas |
|---|---|
| Suma be mokesčio | Suma be mokesčio registruojama eilutės sąskaitoje; mokestis pridedamas ir registruojamas mokesčio kodo sąskaitoje |
| Suma su mokesčiu | Mokestis = suma ÷ (100 + tarifas) × tarifas, išskiriamas iš sumos; likusi dalis registruojama eilutės sąskaitoje |
| Kodas su parinktimi `Reverse charged` | Mokestis registruojamas du kartus, debete ir kredite, todėl bendra suma lygi nuliui |
| Kodas `Pass-through (100%)` | Visa eilutės suma registruojama mokesčio kodo sąskaitoje |
| Kodas su keliais tarifais | Kiekviena sudedamoji dalis registruojama savo sąskaitoje |

## Įrašai, kuriuos Manager prideda rengdama ataskaitas

Jie nesaugomi ir nesusieti su jokiu dokumentu. Jie apskaičiuojami kiekvieną kartą, kai rengiama ataskaita.

| Įrašas | Ką jis daro | Žr. |
|---|---|---|
| Pelno perkėlimas į nuosavą kapitalą | Kiekvienas įrašas pajamų arba išlaidų sąskaitoje taip pat įskaičiuojamas į balanso sąskaitą `Retained earnings` | [Metų pabaiga](/accountants/year-end/) |
| Užsienio valiutos perkainojimas | Kiekvienas likutis užsienio valiuta perskaičiuojamas vėliausiu kursu, galiojančiu ataskaitos dieną arba anksčiau; skirtumas registruojamas sąskaitoje `Foreign exchange gains (losses)` | [Valiutos kurso pelnas ir nuostoliai](/currencies/gains-and-losses/) |
| Investicijų perkainojimas | Kiekviena investicija perskaičiuojama: kiekis × vėliausia rinkos kaina; skirtumas registruojamas sąskaitoje `Investment gains (losses)` | [Investicijos](/assets/investments/) |
| Neigiamos atsargos | Prekių, kurių priklausantis kiekis lygus nuliui arba neigiamas, vertė perkeliama iš sąskaitos `Inventory on hand` į sąskaitą `Negative inventory clearing` | [Atsargų problemos](/inventory/troubleshooting/) |
| Automatinis sąskaitų faktūrų sugretinimas | Įplaukos, mokėjimai ir kreditinės sumos, kuriose nenurodyta sąskaita faktūra, pritaikomos sąskaitoms faktūroms pagal apmokėjimo termino eilę | [Klientų apmokėjimai](/sales/getting-paid/) |
| Pinigų principas | Kai ataskaitoje naudojama parinktis `Cash basis`: pašalinama kiekvienos sąskaitos faktūros pajamų, išlaidų ir mokesčio neapmokėta dalis | [Pelnas nėra pinigai](/concepts/profit-vs-cash/) |
| Tarp padalinių paskola | Subalansuoja kiekvieną skyrių, kai operacija apima kelis skyrius | [Skyriai ir projektai](/accountants/divisions-and-projects/) |
