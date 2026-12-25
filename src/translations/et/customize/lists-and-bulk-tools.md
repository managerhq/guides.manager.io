---
title: "Loendid ja hulgitööriistad"
description: "Vali veerud, määra uute kirjete vaikeväärtused, ekspordi andmed tabelarvutusse ning loo, muuda või kustuta palju kirjeid korraga."
sourceHash: "38eaa623057d"
---
Iga loendi all paremas nurgas on neli väikest nuppu, mis teevad ära suure töö: `Edit columns`, `Form Defaults`, `Batch Operations` ja `Copy to clipboard`.

## Muuda veerge

Iga loend saab näidata palju rohkem veerge, kui seal alguses on.

1. Klõpsa nuppu `Edit columns`.
2. Märgi veerud, mida tahad näha. Järjekorra muutmiseks lohista neid.
3. Klõpsa nuppu `Update`.

Veergudena pakutakse ka lisavälju. Samuti veergu `Timestamp`, mis näitab, millal iga kirjet viimati muudeti.

Valik salvestatakse selle vahekaardi jaoks.

## Otsing

Kast `Search` peidab read, mis ei sisalda sinu tipitud teksti. Otsitakse iga kuvatud veeru tekstist: nimedest, numbritest, kirjeldustest, summadest. Rida loendi all ütleb, mitu rida on peidetud, ja seal on link otsingu tühistamiseks.

Kuidas vasteid leitakse:

- Tulemuse kitsendamiseks tipi mitu sõna. Reas peavad olema need kõik, mis tahes järjekorras: nii „bob ware“ kui ka „ware bob“ leiavad kirje „Bob's Hardware“.
- Sobivad ka sõnaosad ning suur- ja väiketähtedel vahet ei tehta.
- Arve ja kuupäevi otsitakse tekstina. „55“ leiab arve 55, aga ka saldo 1,550.00.
- Jutumärkidel erilist tähendust ei ole. Jäta need ära.
- Otsitakse kogu loendist, mitte ainult lehelt, millel parajasti oled.
- Otsitakse ainult kuvatud veergudest. Millegi muu järgi otsimiseks lisa kõigepealt selle veerg nupuga `Edit columns`.
- Veergude kogusummad loendi all muutuvad leitud ridade kogusummadeks.

::: example
Klient küsib millegi kohta, mille ta ostis 2015. aasta alguses. Otsi vahekaardil `Sales Invoices` korraga tema nime ja „2015“, et näha ainult neid arveid.
:::

## Sortimine

Loendi sortimiseks mõne veeru järgi klõpsa selle veeru päisel. Järjekorra ümberpööramiseks klõpsa uuesti.

Sortimine ja otsing toimivad koos: sordi enne ja otsi siis või vastupidi, mõlemad jäävad kehtima. `Copy to clipboard` ja hulgitoimingud kasutavad loendit sellisena, nagu oled selle kitsendanud.

## Kirjete sirvimine

Kui avad kirje loendist nupuga `View`, viivad vaatekuva ülaosas paremal olevad nooled selle loendi esimese, eelmise, järgmise ja viimase kirje juurde, ilma et peaksid loendisse tagasi minema. Noolte vahel näed, kus sa oled, näiteks 5 / 51.

Nooled järgivad loendit sellisena, nagu see oli sealt lahkudes, kaasa arvatud otsing ja sortimisjärjekord. Otsi vahekaardil `Sales Invoices` klienti, ava esimene arve ja sirvi ainult selle kliendi arveid.

Täpsemate filtrite jaoks kasuta [detailset päringut](/reports/custom-reports/).

## Vormide vaikeväärtused

`Form Defaults` määrab, millega selle vahekaardi uus kirje algab. Klõpsa seda, täida vorm nii, nagu uus kirje peaks välja nägema, ja klõpsa nuppu `Update`. `Reset` tühjendab vaikeväärtused.

Kõige kasulikumad vaikeväärtused:

| Vahekaart | Vaikeväärtus |
|---|---|
| `Sales Invoices` | `Automatic reference` märgitud; sinu tavaline maksetähtaeg väljal `Due date`; jalus makseandmetega; `Also acts as delivery note`, kui sa saatelehti ei kasuta |
| `Purchase Invoices` | `Also acts as goods receipt`, kui sa kauba sissetulekuid ei kasuta |
| `Sales Quotes` | `Automatic reference`; päevade arv väljal `Valid for` |
| `Receipts`, `Payments` | Sinu põhiline pangakonto |
| Mis tahes dokument | `Custom theme`; lisaväljade väärtused |

Vaikeväärtused mõjutavad ainult uusi kirjeid. Olemasolevate muutmiseks kasuta toimingut `Batch Update`.

Hea teada:

- `Form Defaults` on olemas nii dokumentide kui ka muude kirjete loendites: `Customers`, `Suppliers`, `Inventory Items` ja nii edasi.
- Kuupäev ei saa olla vaikeväärtus. Uued kirjed algavad tänase kuupäevaga.
- `Clone` ja `Copy to` võtavad kaasa algse dokumendi sisu, mis siis asendab vaikeväärtused.

### Dokumendinumbrid

Dokumendi väljale `Reference` võib kirjutada mis tahes teksti: oma numbri, tšeki numbri, tarnija arve numbri. Kui märgid selle asemel `Automatic reference`, täidab Manager numbri ise, kui klõpsad nuppu `Create`.

Automaatne number on ühe võrra suurem kui suurim seda liiki dokumendil juba kasutatud number. Suurima leidmiseks vaatab Manager igas olemasolevas numbris ainult numbrimärke ning jätab tähed ja kirjavahemärgid tähele panemata.

::: warning Eesliited ja automaatsed numbrid ei sobi kokku
Kui sinu viimane arve sisestati numbriga „INV2018-45“, loeb Manager seda kui 201845 ja järgmine automaatne number on 201846. Kasuta igat liiki dokumendil, mida nummerdad automaatselt, ainult paljaid numbreid.
:::

Igal dokumendiliigil on oma numbrijada. Võid müügiarveid nummerdada automaatselt ja ostuarvetele ikkagi tippida tarnijate endi numbrid.

Kui tahad numbrijada alustada kindlast numbrist, tipi see number esimesele dokumendile ja alates teisest märgi `Automatic reference`.

## Kopeeri vahemällu

`Copy to clipboard` kopeerib loendi sellisena, nagu see on kuvatud, sinu veergude, otsingu ja sortimisega, nii et saad selle kleepida tabelarvutusse. Nii käibki Managerist eksportimine. See toimib igas loendis ja igas aruandes.

## Hulgi toimingud

Rippmenüü `Batch Operations` pakub:

| Toiming | Mida teeb |
|---|---|
| `Batch Create` | Loob tabelarvutuse ridadest palju kirjeid |
| `Batch Update` | Muudab tabelarvutuse ridade põhjal palju olemasolevaid kirjeid |
| `Batch Recode` | Muudab paljudel kirjetel ühe välja samaks väärtuseks. Laekumiste ja tasumiste ridade teisele kontole tõstmiseks vaata `Find & recode` juhendis [Laekumised ja tasumised](/banking/receipts-and-payments/) |
| `Batch Delete` | Kustutab kirjed, mille märgid |
| `Batch View` | Näitab printimiseks palju dokumente ühel lehel |

::: warning Tee kõigepealt varukoopia
Hulgitoimingud muudavad korraga palju ja ühe sammuga neid tagasi võtta ei saa. Enne suurt hulgitoimingut tee [varukoopia](/admin/backup/).
:::

### Hulgi loomine

Kasuta seda klientide, tarnijate, laoartiklite, algsaldo arvete või kõige muu importimiseks, mis sul tabelarvutuses olemas on.

1. Vali vahekaardil `Batch Operations` → `Batch Create`.
2. Klõpsa nuppu `Copy to clipboard`. See kopeerib **veerupäised**, mida Manager ootab.
3. Kleebi need tabelarvutusse. Saad iga välja kohta ühe päise.
4. Täida iga kirje kohta üks rida. Veerud, mida sa ei vaja, jäta tühjaks.
5. Vali päised ja oma read, kopeeri need ja kleebi Manageris olevasse kasti.
6. Klõpsa nuppu `Next`. Manager näitab, kuidas ta andmetest aru sai.
7. Kontrolli üle ja klõpsa siis nuppu `Batch Create`.

Nõuanded:

- Kui veerg viitab teisele kirjele, näiteks arvel olevale kliendile, võid tippida selle kirje **nime või koodi**.
- Kui sa pole kindel, mida mõni veerg ootab, loo üks kirje käsitsi, täites kõik väljad, ava siis `Batch Update` ja kopeeri see välja. See rida on sinu näidis.
- Jäta päiserida täpselt selliseks, nagu Manager selle andis.
- Proovi kõigepealt kolme reaga.
- Kuupäevad ja arvud peavad olema vormingus, mis on määratud jaotises `Settings` → `Date & Number Format`.

### Hulgi värskendamine

Sama ring, ainult et alustad olemasolevatest andmetest.

1. Vali `Batch Update`. Kui tahad muuta ainult osa kirjeid, kitsenda loendit enne kasti `Search` või detailse päringuga.
2. `Copy to clipboard` kopeerib kirjed koos kõigi väljadega, sealhulgas võtmeveeruga, mis tuvastab iga kirje.
3. Kleebi tabelarvutusse ja muuda, mida vaja. **Ära muuda ega kustuta võtmeveergu** ning jäta alles ka kõik teised veerud, isegi need, mida sa ei muuda. Read, mida sa muuta ei taha, võid kustutada.
4. Kopeeri kõik tagasi, `Next`, vaata üle, `Batch Update`.

Tüüpilised kasutusjuhud: uued müügihinnad kõigile artiklitele; kontrollkonto paljudele klientidele; valiku `Also acts as delivery note` märkimine kõigil varasematel arvetel.

`Batch Update` ei saa kirjeid lisada, sest uuel real ei ole võtit. Nende jaoks kasuta toimingut `Batch Create`.

### Hulgi ümberkodeerimine

Määrab igal valitud kirjel ühele väljale ühe väärtuse. Tüüpiline kasutusjuht: tehingute tõstmine ühelt kontolt teisele, kui liidad kaks kontot.

### Hulgi kustutamine

Märgi kirjed ja kinnita. Kirjeid, mida kaitseb [perioodi lukustamise kuupäev](/accountants/lock-date/), ja kirjeid, millest sõltuvad teised kirjed, ei saa kustutada.

Tüüpilised kasutusjuhud: kaks korda või valele kontole imporditud pangaväljavõtte eemaldamine ja näidiskirjete kustutamine. Kasuta enne kasti `Search`, et loendis oleksid ainult need read, mida tahad kustutada.

### Hulgi vaade

Näitab valitud dokumente üksteise järel ühel lehel. Prindi leht ja saad välja trükkida kõik korraga: kuu arved, palgaarvestuse palgalipikud, päeva saatelehed. Et saada neist kõigist üks PDF, vali printimisel oma arvuti printer „Salvesta PDF-ina“.

::: example
Klient on maksmise lõpetanud. Otsi vahekaardil `Sales Invoices` tema nime, vali `Batch View`, märgi tähtaja ületanud arved ja prindi üks komplekt koopiaid, mille saadad koos meeldetuletusega.
:::

## Kloonimine ja kopeerimine

Dokumendi vaatekuval:

- `Clone` alustab uut sama liiki ja sama sisuga dokumenti.
- `Copy to` alustab selle põhjal teist liiki dokumenti: hinnapakkumusest tellimus, tellimusest arve, arvest kreeditarve, arvest laekumine, mis tahes dokumendist korduv tehing.

Kumbki ei salvesta midagi enne, kui klõpsad nuppu `Create`, nii et saad uut dokumenti enne muuta.

Kloon kopeerib kõik peale numbri. Number on alguses tühi või `Automatic reference`, kui see on sinu vormi vaikeväärtus, nii et kloon ei korda kunagi algse dokumendi numbrit. Enne salvestamist kontrolli kuupäeva.

`Copy to` pakub ainult neid dokumendiliike, mille vahekaart on sisse lülitatud. Kui artikleid kopeeritakse müügidokumendilt ostudokumendile või vastupidi, kontrolli uuel dokumendil hinnad ja kontod üle.

Ka aruannetel on `Clone`. See kopeerib aruande seaded, mitte arvnäitajad: klooni eelmise perioodi aruanne ja muuda kuupäevi.

## Arvutamine arvuväljadel

Vormide arvuväljad, näiteks `Qty`, `Unit price` ja `Amount`, võtavad arvu asemel vastu ka tehte. Tipi `3*12.5`, `1200/12` või `(40+25)*2` ja Manager kasutab tulemust. Kasuta märke `+`, `-`, `*`, `/` ja sulge ning ära pane võrdusmärki.

Vormi kogusummad uuenevad tippimise ajal. Kui tehe ei ole lõpetatud või ei ole korrektne, on väli märgitud vigaseks, kuni selle parandad. Salvestatakse ainult tulemus: kui kirjet hiljem muudad, näed arvu, mitte tehet.

## Manused

Dokumendi ning selliste kirjete nagu klientide, tarnijate ja laoartiklite vaatekuval saad lisada faile: skannitud arve, allkirjastatud lepingu, foto kviitungist.

- Faili lisamiseks klõpsa vaatekuva allosas nuppu `New Attachment` ja vali fail või lohista fail sellele alale.
- Manuse avamiseks klõpsa selle nimel. Manuse eemaldamine kirje juurest ei puuduta algset faili sinu arvutis.
- `Attachments` ettevõtte ülaosas paremal loetleb kõik lisatud failid koos kirjega, mille juurde need kuuluvad. Faili ümbernimetamiseks kasuta seal nuppu `Edit`.
- Kui saadad dokumendi [e-postiga](/customize/email/), saad selle manused kaasa saata.

Lisatud faile hoitakse ülejäänud ettevõtte andmetest eraldi. [Varukoopiat](/admin/backup/) tehes märgi `Attachments`, muidu jäävad need välja.

## Kataloogid

Mõni fail ei kuulu ühegi üksiku tehingu juurde: aasta maksudeklaratsioon, rendileping, kindlustuspoliis. Kataloog on koht, kuhu need lisada.

Lülita vahekaart `Folders` sisse nupuga `Customize`, klõpsa nuppu `New Folder` ja sisesta väljale `Description` näiteks „2025. aasta maksudokumendid“. Seejärel ava kataloog nupuga `View` ja lisa failid nagu iga teise kirje juurde.

Kataloog ei mõjuta sinu raamatupidamist kuidagi. Kui tahad iga kataloogi kohta rohkem kirja panna, lisa kataloogidele paigutatud [lisaväli](/customize/custom-fields/) ja kuva see veeruna.
