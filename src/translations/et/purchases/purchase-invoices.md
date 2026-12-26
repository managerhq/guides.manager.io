---
title: "Ostuarved"
description: "Sisesta arved, mille tarnijad sulle saadavad, et kulu läheks arvesse õigel kuupäeval ja sa teaksid, kui palju võlgned."
sourceHash: "508da6b0f6c5"
---
Ostuarve on tarnija arve, mille tasud hiljem. Sina seda ei koosta: seda teeb tarnija. Sa sisestad selle Managerisse, et sinu raamatupidamine näitaks kulu ja võlga.

::: note Maksid kohapeal? Ostuarvet pole vaja
Kui maksad ostmise hetkel, ei ole võlga, mida kirjendada. Sisesta selle asemel tasumine ja vali selle real kulukonto või artikkel: vaata [Konto valimine](/banking/receipts-and-payments/#choosing-the-account). Erand on kinnipeetava maksuga ost, mis peab olema arve ka siis, kui selle eest makstakse kohe.
:::

Lülita vahekaardid `Suppliers` ja `Purchase Invoices` sisse valiku `Customize` alt.

## Ostuarve sisestamine

Ava `Purchase Invoices` ja klõpsa nuppu `New Purchase Invoice`.

| Väli | Mida sisestada |
|---|---|
| `Issue date` | Tarnija arvele trükitud kuupäev |
| `Due date` | `Immediate`, `Net` ja päevade arv või `By` ja kuupäev |
| `Reference` | Tarnija arve number |
| `Supplier` | Kellelt see on |
| `Purchase Quote`, `Purchase Order` | Valikulised seosed |
| `Description` | Valikuline |

Read:

| Veerg | Mida sisestada |
|---|---|
| `Item` | Laoartikkel või teenuste artikkel, kui sa neid kasutad. Teenuste artiklid sobivad ka ostude jaoks: anna artiklile, mida ostad regulaarselt, ostukonto ja hind menüüs `Settings` → `Non-inventory Items`, ning selle valimine täidab rea |
| `Account` | Mis see ost oli: kulukonto või vara, näiteks `Fixed assets, at cost` |
| `Description` | Valikuline täpsustus |
| `Qty`, `Unit price` | Kogus ja ühe ühiku hind |
| `Discount` | Kui allahindluse veerg on sisse lülitatud |
| `Tax Code` | Rea maks, kui saad selle tagasi küsida |
| `Project`, `Division` | Kui sa neid kasutad |

Valikud ridade all:

| Valik | Mida see teeb |
|---|---|
| `Amounts are tax inclusive` | Sisestatud hinnad sisaldavad maksu |
| `Freight-in` | Lisab veo- ja muud sarnased kulud arvel olevate laoartiklite soetusmaksumusele. Vaata [Laoartiklite omahind](/inventory/costing/). Kui veo eest esitab arve keegi teine kui kauba tarnija, vaata [Veokulu arve kelleltki teiselt](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Kui pead sellele tarnijale makstes maksu kinni pidama |
| `Also acts as goods receipt` | Laoartiklite puhul: kaup saabus koos selle arvega. Vaata [Kogused, mida Manager jälgib](/inventory/quantities/) |
| `Closed invoice` | Peidab arve loenditest, kus valitakse arvet |

Klõpsa nuppu `Create`.

::: warning Tarnija numbrid või sinu enda omad, mitte mõlemad
Väljale `Reference` võib sisestada tarnija arve numbri või võid märkida valiku `Automatic reference` ja lasta Manageril arved nummerdada. Automaatne nummerdamine võtab suurima juba kasutatud numbri ja liidab ühe, seega teeb üksainus tarnija arve number, näiteks 884213, järgmiseks automaatseks numbriks 884214. Vali üks viis ja jää selle juurde.
:::

Kui arve sarnaneb mõne varem sisestatuga, ava varasem arve ja klõpsa nuppu `Clone`. Kui koostasid ostutellimuse, ava see ja kasuta `Copy to` → `New Purchase Invoice`. Vaata [Ostukalkulatsioonid, ostutellimused ja kauba sissetulekud](/purchases/purchase-orders/).

::: tip Lisa originaal manusena
Pärast salvestamist lisa vaatamiskuval manusena tarnija arve skannitud koopia või foto. Leiad selle alati üles ja sinu raamatupidaja näeb seda küsimata.
:::

## Mida see sinu kontodega teeb

Arve remonditööde eest summas 500 pluss 10% maks:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Remont ja hooldus | 500.00 | |
| Käibemaksu võlg | 50.00 | |
| Maksmata ostuarved (tarnija) | | 550.00 |

Sinu makstud maks vähendab summat, mille võlgned maksuhaldurile, mistõttu on see konto `Tax payable` deebetis.

Kui real on laoartikkel, läheb summa kulu asemel kontole `Inventory on hand`. Kuluks saab see siis, kui kaup müüakse.

## Mida valida kontoks

| Mille eest arve on | Konto |
|---|---|
| Jooksev kulu: üür, elekter, telefon, remont | Kulukonto |
| Edasimüügiks ostetud kaup, mille üle pead laoarvestust | Vali real laoartikkel |
| Seadmed, sõidukid, mööbel | `Fixed assets, at cost`, seejärel vara. Loo vara enne vahekaardil `Fixed Assets` |
| Midagi, mille eest esitad arve edasi kliendile | `Billable expenses`, seejärel klient. Vaata [Tasustatav aeg ja hüvitatavad kulud](/sales/billable-time/) |
| Kulu, mis katab tulevasi kuid, näiteks aastane kindlustus | Varakonto „Ettemakstud kulud“, mida kantakse kuu kaupa kuluks [pearaamatu kandega](/accountants/journal-entries/) |

## Staatused

Samad mis müügiarvetel, sinu poolt vaadates:

| Staatus | Tähendus |
|---|---|
| `Coming due` | Maksmata, tähtaeg ei ole veel käes |
| `Overdue` | Maksmata, maksetähtaeg on möödas |
| `Paid in full` | Midagi ei ole enam maksta |
| `Overpaid` | Maksid rohkem kui arve kogusumma |

Maksmist käsitleb juhend [Tarnijatele maksmine](/purchases/paying-suppliers/).

### Arve, mille staatus on Ettemakstud

`Overpaid` arvel tähendab, et selle katteks on arvestatud rohkem kui arve kogusumma. Klõpsa arve summat veerus `Balance due`, et näha kõiki sellega seotud tehinguid. Põhjus on tavaliselt üks järgmistest:

| Põhjus | Lahendus |
|---|---|
| Tasumine sisestati vale summaga | Muuda tasumist |
| Tasumine seoti vale arvega | Muuda tasumist ja vali õige arve |
| Maksidki tõesti liiga palju | Muuda tasumist ja jaga see kaheks reaks: üks arve kogusummale, kus arve on valitud, teine ülejäägile, kus välja `Invoice` väärtuseks on jäetud `Automatic`. Ülejääk läheb tarnija teiste maksmata arvete katteks, varaseima maksetähtajaga arve esimesena, või jääb ettemaksuna järgmist arvet ootama |
| Ostu-kreeditarve saabus pärast arve tasumist | Kas küsi raha tagasi ja kirjenda laekumine selle arve kohta või muuda ostu-kreeditarvet ja tühjenda selle väli `Purchase Invoice`, et ettemaks jääks järgmist arvet ootama |

Ütle tarnijale, kumba soovid: raha tagasi või ettemaksu jätmist sinu kontole.

## Kui sinu kogusumma erineb tarnija omast ühe sendi võrra

Manager arvutab allahindluse ja maksu rea kaupa ning ümardab iga rea. Mõni tarnija liidab kõigepealt read kokku ja rakendab siis allahindlust või maksu üks kord. Need kaks meetodit võivad erineda sendi või kahe võrra.

::: example
Kaks rida summadega 11.55 ja 24.59 ning 3% allahindlus.

- Rea kaupa: 11.20 + 23.85 = **35.05**
- Kogusummalt: 36.14 × 0.97 = 35.0558, ümardatult **35.06**
:::

Sinu arve peab ühtima tarnija omaga, muidu ei lähe tarnija väljavõte ja sinu `Accounts payable` kunagi kokku. Ära kasuta sel juhul protsentuaalset allahindlust. Selle asemel kas:

- sisesta allahinnatud hinnad väljale `Unit price` ja lisa puuduv sent ühele neist või
- lülita veerg `Discount` valikule `Exact amount` ja sisesta allahindlused, mis annavad kokku tarnija summa.

Pole oluline, milline rida sendi endale saab.

Kui erinevus tuleb maksust, märgi `Amounts are tax inclusive` ja sisesta tarnija arvelt maksuga hinnad.

## Korduvad arved

Üüri, tellimusteenused ja liisingud saab seadistada korduvate ostuarvetena menüüs `Settings` → `Recurring Transactions`. Vaata [Korduvad tehingud](/customize/recurring-transactions/).

## Paljude arvete kiire sisestamine

`Batch Create` vahekaardil `Purchase Invoices` võimaldab kleepida ridu tabelarvutusprogrammist. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).
