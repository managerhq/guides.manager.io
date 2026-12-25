---
title: "Kontoplaan"
description: "Kuidas koostada oma kontode loend. Grupid, koondsummad, kontod, mille Manager ise lisab, ja kuidas ülesehitus sinu aruandeid kujundab."
sourceHash: "ec0c81c82ef0"
---
Kontoplaan on loend kontodest, millele sinu tehingud jaotatakse. Manageris on see ühtlasi vahekaardi `Summary`, bilansi ja kasumiaruande ülesehitus: siin määratud järjekorras neid ka kuvatakse.

Ava see kohas `Settings` → `Chart of Accounts`.

## Kaks poolt

Vaates on kaks paneeli.

| Paneel | Sisaldab | Nupud |
|---|---|---|
| `Balance Sheet` | Kolm kindlat pealkirja: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Sinu tulude ja kulude grupid ja kontod | `New Group`, `New Account`, `New Total` |

Igal real on nupp `Edit` ja nooled rea üles või alla liigutamiseks.

„Konto tüüpi“ valida ei ole vaja. Konto on vara, sest panid selle pealkirja `Assets` alla. Konto on kulu, sest panid selle kulude gruppi.

Pealkirju `Assets` ja `Liabilities` ei saa ümber nimetada. Pealkirja `Equity` saab: klõpsa selle kõrval nuppu `Edit` ja pane nimeks näiteks „Liikmete vahendid“ klubi puhul või „Akumuleeritud vahendid“ heategevusühingu puhul.

## Kavanda enne, kui ehitama hakkad

Kontoplaan määrab, mida aruanded sulle öelda saavad, seega kuluta sellele enne tehingute sisestamist mõni minut.

- **Alusta vormidest, mida pead esitama.** Kui maksudeklaratsioon küsib sõidukikulusid ja lähetuskulusid eraldi, tee neist eraldi kontod. Vormile vastavatele kontodele konteerida on palju lihtsam kui üht kontot tähtaja eel osadeks jagada.
- **Mõtle, mida tahad võrrelda.** Tee üks konto iga näitaja jaoks, mida tahad näha kuude või aastate võrdluses. Ära kogu üksikasju, mida sa kunagi ei kasuta.
- **Tee kontod, mis kestavad.** Kontot, millel on tehinguid, ei saa kustutada. „Üritused“ on hea konto. „2026. aasta heategevusõhtusöök“ ei ole: see on sinu aruannetes veel aastaid hiljemgi. Ühekordsete tööde jaoks kasuta [projekti](/accountants/divisions-and-projects/) ja ära tee kunagi iga kliendi jaoks eraldi kontot.
- **Pane kirja, mis kuhu käib.** Üks rida iga konto kohta, mis ütleb, millised tehingud sinna kuuluvad, aitab seda, kes pärast sind raamatupidamist teeb.

::: tip Proovi testettevõttes
Loo teine ettevõte, koosta kontoplaan seal ja sisesta käputäis tüüpilisi tehinguid. Vaata vahekaarti `Summary` ja aruandeid. Testettevõtet on lihtsam ära visata kui päris raamatupidamist ümber korraldada.
:::

## Tulu- või kulukonto lisamine

1. Klõpsa poolel `Profit and Loss Statement` nuppu `New Account`.
2. Täida vorm ja klõpsa `Create`.

| Väli | Mida see teeb |
|---|---|
| `Name` | Konto nimi ekraanil ja aruannetes |
| `Code` | Valikuline. Kui kasutad koode, kuvatakse konto loendites kujul „Kood - Nimi“ |
| `Group` | Grupp, kuhu konto kuulub. Grupita konto kuvatakse pealkirja `Uncategorized` all |
| `Cash Flow Statement` | Kas liikumised loetakse äritegevuse, investeerimistegevuse või finantseerimistegevuse rahavoogudeks |
| `Autofill` → `Line description` | Tekst, mis pannakse reale, kui see konto valitakse |
| `Autofill` → `Tax Code` | Käibemaksu kood, mis pannakse reale, kui see konto valitakse. Kuvatakse siis, kui sul on vähemalt üks käibemaksu kood |
| `Inactive` | Peidab konto loenditest ilma selle ajalugu puutumata |

::: tip Alusta väheste kontodega
Loo konto siis, kui tahad selle kogusummat aruandes näha. „Liiklusvahendite kulud“ on kasulik. Eraldi konto iga sõiduki jaoks on seda harva: kasuta selleks [projekte või osakondi](/accountants/divisions-and-projects/) või lisavälja.
:::

## Grupid ja koondsummad kasumiaruande poolel

Grupid koondavad kontod vahesummaga pealkirja alla. Gruppi luues määrad, kas see on `Income group`, `Expense group` või mõne teise grupi alamgrupp (`Subgroup of`).

`New Total` lisab gruppide vahele jooksva koondsumma rea. Nii saad mitmeastmelise aruande:

| Rida | Liik |
|---|---|
| Müügitulu | Tulude grupp |
| Müüdud kaupade kulu | Kulude grupp |
| **Brutokasum** | Koondsumma |
| Tegevuskulud | Kulude grupp |
| **Ärikasum** | Koondsumma |
| Muud tulud | Tulude grupp |
| Finantskulud | Kulude grupp |
| **Netokasum (-kahjum)** | Viimane koondsumma, alati olemas. Saad selle ümber nimetada |

## Bilansikonto lisamine

Klõpsa poolel `Balance Sheet` nuppu `New Account`. Väljad on samad. Kasuta enda loodud bilansikontosid asjade jaoks, milleks Manageril eraldi funktsiooni ei ole, näiteks laenu, ettemakstud kulude, viitvõlgade või makstud tagatisraha jaoks.

Nupuga `New Group` saad teha pealkirju, näiteks „Käibevara“ ja „Põhivara“. Grupid võivad asuda gruppide sees.

Enne bilansikonto loomist kontrolli, et Manageril ei oleks selle jaoks juba funktsiooni:

| Mille jaoks | Kasuta tavalise konto asemel seda |
|---|---|
| Pangakontod, sularaha, krediitkaardid | Vahekaart `Bank and Cash Accounts` |
| Raha, mille kliendid on võlgu | `Customers` ja `Sales Invoices` |
| Raha, mille sina oled tarnijatele võlgu | `Suppliers` ja `Purchase Invoices` |
| Seadmed ja sõidukid | `Fixed Assets` |
| Laovaru | `Inventory Items` |
| Omanike sissemaksed ja väljamaksed | `Capital Accounts` |
| Palju sama liiki laene või tagatisrahasid | `Special Accounts` |
| Töötajatele võlgnetav palk | `Employees` ja `Payslips` |

Igaüks neist peab saldot iga pangakonto, kliendi, vara või isiku kohta eraldi, mida tavaline konto ei suuda.

::: warning Ära tee omaenda kontot „Laekumata müügiarved“
Kui lood selle nimega tavalise konto, ei saa Manager müügiarveid klientidega siduda, võlgnevusi vanuse järgi jaotada ega ettemaksu või enammakset arvega siduda. Sama käib omatehtud konto „Maksmata ostuarved“ kohta. Lisa klient või tarnija ja õige konto ilmub ise.
:::

## Kontod, mille Manager sinu eest lisab

Kui hakkad mõnda funktsiooni kasutama, ilmuvad selle jaoks vajalikud kontod kontoplaani. Saad neid ümber nimetada, anda neile koodi ja tõsta teise gruppi. Kustutada neid ei saa, kuni funktsioon on kasutusel. Ümbernimetatud sisseehitatud konto kõrval kuvatakse selles vaates endiselt ka algne nimi läbikriipsutatuna, nii et saad alati aru, millega on tegu. Näited:

| Konto | Ilmub, kui |
|---|---|
| `Retained earnings` | Alati |
| `Cash & cash equivalents` | Lisad panga- või kassakonto |
| `Accounts receivable` | Lisad kliendi |
| `Accounts payable` | Lisad tarnija |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Lisad laoartikli |
| `Tax payable` | Lisad määraga käibemaksu koodi |
| `Employee clearing account` | Lisad töötaja |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Lisad põhivara |
| `Capital Accounts` | Lisad kapitalikonto |
| `Foreign exchange gains (losses)` | Lisad välisvaluuta |

Täielik loend on juhendis [Sisseehitatud kontod](/reference/built-in-accounts/).

::: tip Sea sisseehitatud kontod aegsasti paika
Sisseehitatud konto ilmub alles siis, kui selle funktsioonis on mõni kirje. Et kontot enne alustamist paigutada, ümber nimetada ja sellele kood anda, lisa üks kirje kohe: pangakonto, klient, põhivara. Konto ilmub ja saad selle paika seada.
:::

## Sea asjad järjekorda

Kontode ja gruppide liigutamiseks kasuta iga rea nooli. Siinne järjekord on järjekord vahekaardil `Summary` ja finantsaruannetes. Tavaks on järjestada varad kõige likviidsemast vähem likviidseni (pank, nõuded, varud, põhivara) ja kohustised kõige varasema tähtajaga kohustisest hilisemani.

## Kontoplaani muutmine hiljem

- Konto **ümbernimetamine või teisaldamine** on igal ajal ohutu. Varasemate perioodide aruanded kasutavad uut nime ja kohta, sest pearaamat arvutatakse iga kord uuesti.
- Kahe konto **ühendamine**: ühendamise nuppu ei ole. Kasuta tehinguid sisaldavates vahekaartidel funktsiooni `Batch Recode` või otsi-ja-kodeeri-ümber võtet, et tõsta tehingud ühelt kontolt teisele, ja kustuta siis tühi konto. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).
- Konto **kustutamine** õnnestub ainult siis, kui miski seda ei kasuta. Muul juhul märgi kontole valik `Inactive`.

## Valmis kontoplaanid

Kui sa ei taha alustada tühjalt kohalt, vaata ülemiselt ribalt jaotist `Extensions`. Seal on kontoplaani koostaja ja mõni riigipakett sisaldab kontoplaani. Vaata [Laiendused](/customize/extensions/).
