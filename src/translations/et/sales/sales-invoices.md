---
title: "Müügiarved"
description: "Koosta arve, saa aru vormi igast valikust ja loe arvete staatusi."
sourceHash: "dc61139d94e2"
---
Müügiarve ütleb kliendile, kui palju ja mis ajaks ta sulle võlgneb. Sinu raamatupidamises teeb see arve kuupäeval kahte asja: kirjendab tulu ja kirjendab, et klient on sulle võlgu.

::: note Makstud kohapeal? Arvet pole vaja
Arve on kliendile, kes maksab hiljem. Kui klient maksab müügi hetkel, kirjenda selle asemel laekumine ja vali selle real oma müügikonto või artikkel: vaata [Sularahamüük](/banking/receipts-and-payments/#a-cash-sale). Erand on kinnipeetava maksuga müük, mis peab olema arve ka siis, kui selle eest makstakse kohe.
:::

Lülita vahekaardid `Customers` ja `Sales Invoices` sisse nupuga `Customize`.

## Arve koostamine

Ava `Sales Invoices` ja klõpsa `New Sales Invoice`.

### Vormi ülaosa

| Väli | Mida sisestada |
|---|---|
| `Issue date` | Arve kuupäev. Tulu läheb arvesse sellest kuupäevast |
| `Due date` | `Immediate`, `Net` koos päevade arvuga alates arve kuupäevast või `By` koos kindla kuupäevaga |
| `Reference` | Arve number. Märgi ruut `Automatic reference` ja Manager kasutab numbrit, mis järgneb suurimale juba kasutatud numbrile. Olemasolevatest numbritest loetakse ainult numbrikohti, seega väldi automaatse nummerdamise korral eesliiteid nagu INV-: vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Kellele arve esitad. Tema maksetingimused ja arveaadress täidetakse automaatselt |
| `Sales Quote`, `Sales Order` | Valikulised seosed hinnapakkumuse või tellimusega, millest arve alguse sai. Kuvatakse pärast kliendi valimist |
| `Billing address` | Kliendi andmetest. Saad seda selle arve jaoks muuta |
| `Exchange rate` | Ainult välisvaluutas klientide puhul |
| `Description` | Valikuline pealkiri kogu arve kohta |

### Read

| Veerg | Mida sisestada |
|---|---|
| `Item` | Laoartikkel, teenuste artikkel või komplekt. Selle valimine täidab kirjelduse, hinna, konto ja käibemaksu koodi |
| `Account` | Rea tulukonto. Täidetakse, kui valisid artikli |
| `Description` | Mille eest tasu küsid |
| `Qty` | Kogus |
| `Unit price` | Ühe ühiku hind |
| `Discount` | Kuvatakse, kui lülitad allahindluse veeru sisse. Protsent või summa |
| `Tax Code` | Kuvatakse, kui sul on käibemaksu koodid |
| `Project`, `Division` | Kuvatakse, kui neid kasutad |

Rea summa = `Qty` × `Unit price` − `Discount`. Ridade lisamiseks klõpsa `Add line`.

Veergu `Discount` sisestatud allahindlust ei kanta omaette kontole. See teeb rea väiksemaks, nii et tulu kirjendatakse vähem, täpselt nagu oleksid trükkinud madalama hinna. Kui tahad antud allahindlusi näha oma raamatupidamises eraldi arvuna, lisa selle asemel eraldi rida: vali konto, näiteks „Antud allahindlused“, kirjelda allahindlust ja sisesta see negatiivse väärtusena väljale `Unit price`.

Artikleid ei pea kasutama. Lihtsa ettevõtte puhul trüki kirjeldus, vali oma müügikonto ja sisesta hind. Artiklid säästavad trükkimist, kui müüd korduvalt samu asju: vaata allpool [Teenuste artiklid](#non-inventory-items).

### Valikud

Ridade all on märkeruutude loend. Igaüks neist lülitab selle arve jaoks sisse ühe võimaluse.

| Valik | Mida see teeb |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Näitab neid veerge |
| `Amounts are tax inclusive` | Sinu trükitud hinnad sisaldavad juba maksu. Kui ruut on märkimata, lisatakse maks hinnale juurde |
| `Rounding` | Ümardab arve kogusumma. Vahe läheb kontole `Rounding expense` |
| `Withholding tax` | Klientide jaoks, kes peavad sulle makstes maksu kinni pidama. Vaata [Kinnipeetav maks](/tax/withholding-tax/) |
| `Early payment discount` | Pakub allahindlust, kui arve tasutakse teatud arvu päevade jooksul |
| `Late payment fees` | Arvestab hilinenud maksmise korral viivist protsendina kuus. Vaata [Viivised ja varase tasumise allahindlused](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Välisvaluutas arvete puhul trükib kogusumma ka sinu enda valuutas |
| `Custom title` | Asendab ülaosas sõna „Arve“, näiteks sõnaga „Käibemaksuarve“ |
| `Custom theme` | Kasutab teistsugust kujundust. Vaata [Kujundused ja jalused](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Jätab need trükitud arvelt välja |
| `Show item images`, `Show tax amount column` | Lisab need trükitud arvele |
| `Also acts as delivery note` | Laoartiklitega arvete jaoks: kaup lahkub selle arvega sinu laost. Vaata [Kogused, mida Manager jälgib](/inventory/quantities/) |
| `Footers` | Tekst allservas, näiteks pangarekvisiidid |
| `Closed invoice` | Olemasolevatel arvetel. Peidab arve loenditest, kus arvet valitakse |

Klõpsa `Create`. Näed valmis arvet.

::: tip Määra üks kord
Kui märgid igal arvel samad valikud, määra need vaikeväärtusteks. Klõpsa loendis `Sales Invoices` nuppu `Form Defaults`, täida vorm nii, nagu uus arve peaks algama, ja klõpsa `Update`. Tavaliselt määratakse nii automaatne nummerdamine, maksetingimused ja jalused. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).
:::

## Alusta olemasolevast dokumendist

Arvet tuleb harva nullist trükkida.

| Lähtekoht | Kuidas |
|---|---|
| Varasem arve sama asja kohta | Ava see ja klõpsa `Clone` |
| Hinnapakkumus, tellimus või saateleht | Ava see, `Copy to` → `New Sales Invoice`. Vaata [Pakkumised ja tellimused](/sales/quotes-and-orders/) |
| Ostuarve kauba kohta, mida edasi müüd | Ava see, `Copy to` → `New Sales Invoice`. Read tulevad üle sinu müügihindadega. Vali klient |
| Tasustatav aeg ja kulud | Vahekaardi `Customers` veerust `Uninvoiced`. Vaata [Tasustatav aeg ja kulud](/sales/billable-time/) |

::: tip Vana hinna uuendamine
Kloonitud või kopeeritud arvel on selle dokumendi hinnad, millest see pärineb. Kui oled vahepeal artikli hinda muutnud, tühjenda real väli `Item` ja vali sama artikkel uuesti. Manager täidab artikli kehtiva hinna ning ühtlasi selle tavapärase kirjelduse, koguse ja käibemaksu koodi, nii et kontrolli need pärast üle. See toimib igal vormil, kus on artiklid.
:::

## Arve saatmine

Arve vaates:

- `Print` trükib selle välja.
- `PDF` laadib selle alla.
- `Email` saadab selle PDF-manusena, kui [e-post](/customize/email/) on seadistatud.

## Mida arve sinu raamatupidamises teeb

Arve summas 1,000 pluss 10% maksu:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved (klient) | 1,100.00 | |
| Müük | | 1,000.00 |
| Käibemaksu võlg | | 100.00 |

Kui ridadel on laoartikleid, liigub nende kaupade soetusmaksumus samal kuupäeval kontolt `Inventory on hand` kontole `Inventory - cost`. Vaata [Laoartiklite omahind](/inventory/costing/).

## Staatused

Veerg `Status` näitab, mis seisus iga arve on.

| Staatus | Tähendus |
|---|---|
| `Coming due` | Tasumata, maksetähtaeg pole veel möödunud |
| `Overdue` | Tasumata, maksetähtaeg on möödunud |
| `Paid in full` | Maksta pole enam midagi |
| `Overpaid` | Arve katteks on laekunud rohkem kui selle kogusumma |

`Balance due` näitab, kui palju on veel tasumata. Klõpsa sellel, et näha arve katteks arvestatud makseid ja kreeditarveid. `Days to Due Date` ja `Days overdue` aitavad arveid kiireloomulisuse järgi sortida.

Makse kirjendamist käsitleb juhend [Raha laekumine](/sales/getting-paid/).

## Arve muutmine või tühistamine

- **Viga, enne kui klient on arve alusel midagi teinud:** klõpsa `Edit` ja paranda arve.
- **Klient on arve juba kätte saanud:** jäta arve alles ja väljasta [kreeditarve](/sales/credit-notes/), et sinu ja kliendi andmetes oleksid samad dokumendid.
- **Koostatud kogemata:** `Edit`, seejärel `Delete`. Arvet, mille katteks on makse, ei saa kustutada enne, kui makset muudetakse.

Kui arve kuupäev on lukustatud perioodis, vaata [Perioodi lukustamise kuupäev](/accountants/lock-date/).

## Teenuste artiklid

Kui esitad korduvalt arveid samade teenuste eest, loo need üks kord: `Settings` → `Non-inventory Items`. Igaühel on nimi, vaikekirjeldus, müügihind, tulukonto ja käibemaksu kood. Artikli valimine real täidab need kõik.

Teenuste artiklil pole laokogust ega soetusmaksumust. Kauba jaoks, mida hoiad laos, kasuta [laoartikleid](/inventory/basics/).

## Korduvad arved

Kliendi jaoks, kellele esitad iga kuu arve samas summas, seadista korduv müügiarve: `Settings` → `Recurring Transactions`, või ava olemasolev arve ja kasuta `Copy to` → `New Recurring Sales Invoice`. Vaata [Korduvad tehingud](/customize/recurring-transactions/).

## Kasulikud aruanded

| Aruanne | Mida näitab |
|---|---|
| `Aged Receivables` | Tasumata arved vanuse järgi |
| `Sales Invoice Totals by Customer` | Kellele perioodis kõige rohkem müüsid |
| `Sales Invoice Totals by Item` | Mida kõige rohkem müüsid |
| `Sales Invoice Totals by Custom Field` | Müük rühmitatuna sinu enda välja järgi, näiteks müügiesindaja kaupa |

Need kolm kogusummade aruannet arvestavad ainult müügiarveid. Ilma arveta, laekumisena kirjendatud müüki neis ei ole, nii et nende kogusummad võivad olla väiksemad kui sinu müügikontode omad.

`Sales Invoice Totals by Custom Field` saab rühmitada lisavälja järgi, mis on arvel, arve real, kliendil, laoartiklil või teenuste artiklil. See katab enamiku küsimusi: müük müügiesindajate kaupa (väli arvel), riikide kaupa (väli kliendil), kaubamärkide kaupa (väli artiklil). Müügid, mille puhul väli on tühi, jäetakse aruandest välja. Vaata [Lisaväljad](/customize/custom-fields/).
