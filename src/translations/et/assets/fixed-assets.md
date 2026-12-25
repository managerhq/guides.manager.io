---
title: "Põhivarad ja kulum"
description: "Kirjenda seadmed, sõidukid ja hooned, jaota nende maksumus kasutusaastate peale ning kajasta nende müük või utiliseerimine."
sourceHash: "60f9b8881bfa"
---
Põhivara on midagi, mille ettevõte ostab mitmeks aastaks kasutamiseks: sõiduk, masin, arvuti, mööbel, hoone. Selle maksumus ei ole ostuaasta kulu. See jaotatakse vara kasuliku eluea peale. Igal aastal kuluks kantavat osa nimetatakse **kulumiks**.

::: owner
Ostad kaubiku hinnaga 20,000 ja kavatsed seda kasutada viis aastat. Kui kogu 20,000 läheks selle aasta kasumist maha, näeks see aasta välja kohutav ja järgmised neli liiga head, kuigi kaubik tegi igal aastal sama palju tööd. Kulum kannab igasse aastasse oma osa.
:::

## Kolm kontot

| Konto | Liik | Mida sisaldab |
|---|---|---|
| `Fixed assets, at cost` | Vara | Mida sa varade eest maksid |
| `Fixed assets, accumulated depreciation` | Vara (negatiivne) | Kogu seni arvestatud kulum |
| `Fixed assets - depreciation` | Kulu | Perioodis arvestatud kulum |

**Jääkmaksumus** (Manageri ekraanil „Konteeritav väärtus“) = soetusmaksumus − akumuleeritud kulum. See on väärtus, milles vara bilansis kajastatakse.

## 1. Loo vara

Lülita vahekaart `Fixed Assets` sisse valiku `Customize` alt. Klõpsa nuppu `New Fixed Asset`.

| Väli | Mida sisestada |
|---|---|
| `Item code` | Valikuline: vara number |
| `Item name` | Näiteks „Kaubik, ABC-123“ |
| `Description` | Valikuline: seerianumber, asukoht |
| `Depreciation rate` | Protsent aastas. Seda kasutab kulumi arvutamise tööleht |
| `Division` | Kui kasutad osakondi |
| Kontrollkontod | Kui oled loonud kohandatud kontrollkontod soetusmaksumuse ja akumuleeritud kulumi jaoks |
| `Custom depreciation expense account` | Et kanda selle vara kulum teisele kulukontole |

Soetusmaksumuse välja ei ole. Soetusmaksumus tuleb tehingust, millega vara ostsid.

## 2. Kirjenda ost

Vara tasumisel või ostuarvel:

1. Vali real konto `Fixed assets, at cost`.
2. Vali vara väljal `Fixed asset`, mis seejärel ilmub.
3. Sisesta summa.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Põhivarade soetusmaksumus (Kaubik) | 20,000.00 | |
| Raha ja raha lähendid | | 20,000.00 |

Vara `Acquisition cost` on nüüd näha vahekaardil `Fixed Assets`.

Vara loomine ei kirjenda sinu kontodele midagi. Kuni sa ostu ei sisesta, on vara vahekaardil `Fixed Assets` ilma soetusmaksumuseta. Milline dokument valida, sõltub sellest, kuidas maksid:

| Kuidas ostsid | Kirjenda |
|---|---|
| Maksid kohe panga- või kassakontolt | Tasumine |
| Tarnijalt maksetähtajaga | [Ostuarve](/purchases/purchase-invoices/) |
| Keegi maksis oma taskust | [Kuluaruanne](/purchases/expense-claims/) (Manageris „Majanduskulude võlg“) |
| Laenuga, millest maksti otse müüjale | [Pearaamatu kanne](/accountants/journal-entries/): deebet `Fixed assets, at cost` → vara, kreedit laenukonto |

::: note Laenu tagasimaksed ei ole vara osa
Kui vara eest tasutakse laenuga, loo kõigepealt laenu jaoks kohustise konto. Tagasimaksed lähevad sellele laenukontole ja intress kulukontole. Need ei muuda vara soetusmaksumust, kulumit ega jääkmaksumust.
:::

Hilisemad kulutused, mis vara parendavad, näiteks uus mootor, lisatakse samal viisil. Remont ja hooldus on tavalised kulud.

Kui vara oli sul olemas juba enne Manageri kasutuselevõttu, sisesta selle soetusmaksumus ja senine kulum menüüs `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Kirjenda kulum

Manager ei arvesta kulumit automaatselt. Kulumi sisestad sina, tavaliselt kord aastas või kord kuus.

Lülita sisse `Depreciation Entries`. Klõpsa nuppu `New Depreciation Entry`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Perioodi viimane päev |
| `Reference`, `Description` | Valikuline |
| Read | `Fixed asset` ja `Amount` iga vara kohta |

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Põhivara kulum | 4,000.00 | |
| Põhivarade akumuleeritud kulum (Kaubik) | | 4,000.00 |

Manager liidab sinu sisestatu kokku. Klõpsa vahekaardil `Fixed Assets` vara summat veerus `Depreciation`, et näha kõiki selle vara kohta tehtud kirjeid.

::: example Lineaarne meetod, iga kuu
Pakkemasin maksab 10,500 ja peaks vastu pidama 10 aastat ehk 120 kuud. Iga kuu sisestad 10,500 ÷ 120 = 87.50.
:::

### Lase Manageril see välja arvutada

`Reports` → `Depreciation Calculation Worksheet` arvutab summad sinu eest välja.

1. Klõpsa nuppu `New Report` ja sisesta periood.
2. Iga vara kohta näitab see arvutatud kulumit, perioodi kohta juba sisestatud kulumit ja nende vahet.
3. Klõpsa aruandes nuppu `New Depreciation Entry`. Manager täidab kulumi kirje vahedega ja paneb kuupäevaks perioodi viimase päeva. Kontrolli arve, muuda neid, mida vaja, ja klõpsa nuppu `Create`.

Tööleht kasutab **kahaneva jäägi** meetodit: igas perioodis rakendab see vara väärtust `Depreciation rate` perioodi alguse jääkmaksumusele, võrdeliselt päevade arvuga. Perioodi jooksul ostetud varadelt arvestatakse kulumit alates ostupäevast.

Kaks asja, mida tasub teada:

- **Tööta kuupäevade järjekorras.** Tööleht lähtub iga vara jääkmaksumusest perioodi esimesel päeval. Kui varasema perioodi kulum on veel sisestamata, on see jääkmaksumus liiga suur ja nii ka tulemus. Sisesta varasemad perioodid enne.
- **Määr kehtib 365 päeva kohta.** Ühe päeva kulum on aastamäär ÷ 365, seega tuleb liigaasta kulum tavalise aasta omast õige pisut suurem.

### Kahe meetodi võrdlus

| Meetod | Iga aasta kulum | Muster |
|---|---|---|
| Lineaarne meetod | Soetusmaksumus × määr | Igal aastal sama, kuni nullini |
| Kahaneva jäägi meetod | Jääkmaksumus × määr | Algul suurem, hiljem väiksem, päris nulli ei jõua kunagi |

<div data-widget="depreciation"></div>

Kui kasutad lineaarset meetodit või mis tahes meetodit, mille sinu maksureeglid ette näevad, arvuta summad ise välja ja sisesta need kulumi kirjesse. Tööleht on mugavus, mitte kohustus.

## Vahekaardi „Põhivarad“ lugemine

| Veerg | Tähendus |
|---|---|
| `Acquisition cost` | Kõik, mida maksid, kokku |
| `Depreciation` | Akumuleeritud kulum |
| `Book value` | Soetusmaksumus miinus kulum |
| `Status` | `Active` või `Disposed` |

`Reports` → `Fixed Asset Summary` näitab perioodi soetusmaksumust, kulumit ja jääkmaksumust: see on põhivararegister.

## 4. Müü või utiliseeri vara

Kui vara müüakse, utiliseeritakse, see läheb kaduma või antakse ära, kanna see bilansist maha. Muidu kasvavad soetusmaksumus ja akumuleeritud kulum edasi koos varadega, mida sul enam ei ole.

Tee seda selles järjekorras:

1. **Arvesta kulum** kuni mahakandmise kuupäevani, kui sinu arvestuspõhimõte seda ette näeb.
2. **Kui müüsid vara, kirjenda kõigepealt müük.** Sisesta laekumine (või müügiarve, kui ostja maksab hiljem), mille kuupäev on mahakandmise kuupäev või varasem. Vali real konto `Fixed assets, at cost` ja seejärel vara ning sisesta müügihind. See vähendab summat, milles vara sinu raamatupidamises kajastub.
3. **Märgi vara mahakantuks.** Muuda vara, märgi `Disposed fixed asset`, sisesta `Date of disposal` ja klõpsa nuppu `Update`.

Mahakandmise kuupäeval eemaldab Manager kõik, mis on vara kohta jäänud kontodele `Fixed assets, at cost` ja `Fixed assets, accumulated depreciation`, ning kannab vahe kulukontole `Fixed assets - loss on disposal`. Kui soovid kasutada teist kontot, vali see väljal `Account`, mis ilmub kuupäeva kõrvale.

Kuna müügihind oli varalt juba maha võetud, on kontole `Fixed assets - loss on disposal` jõudev summa jääkmaksumus miinus müügihind: sinu kahjum müügist. Kui müüsid jääkmaksumusest kallimalt, on see negatiivne kulu ehk kasum. Kui utiliseerisid vara ega saanud selle eest midagi, on see kogu jääkmaksumus.

::: example
Kaubik maksis 20,000 ja selle akumuleeritud kulum on 12,000, seega on jääkmaksumus 8,000. Müüd selle hinnaga 9,500.

Laekumine:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Raha ja raha lähendid | 9,500.00 | |
| Põhivarade soetusmaksumus (Kaubik) | | 9,500.00 |

Mahakandmine, mille teeb Manager:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Põhivarade akumuleeritud kulum (Kaubik) | 12,000.00 | |
| Põhivarade soetusmaksumus (Kaubik) | | 10,500.00 |
| Kahjum põhivara mahakandmisest | | 1,500.00 |

Kulukonto kreeditis on 1,500: müügist saadi kasumit 1,500.
:::

::: warning Kirjenda müük enne, kui märgid ruudu
Mahakantud vara ei saa enam uutel tehingutel valida ning mahakandmisse arvatakse ainult summad, mille kuupäev on mahakandmise kuupäev või varasem. Kui oled vara juba maha kandnud, siis kas eemalda märge, sisesta müük ja märgi ruut uuesti või kirjenda laekumine otse kontole `Fixed assets - loss on disposal`. Kasuminumber on mõlemal juhul sama.
:::

`Reports` → `Fixed Asset Summary` näitab perioodi kohta kogu lugu. Iga vara ostud on veerus `Acquisition cost`, eespool kirjeldatud viisil kirjendatud müük veerus `Consideration received` ja mahakandmisel eemaldatud summad veerus `Profit (loss)`. Otse kontole `Fixed assets - loss on disposal` kirjendatud müüki selles aruandes ei ole, sest seda ei kantud varale.

Mahakantud vara jääb vahekaardile `Fixed Assets` staatusega `Disposed` ja selle ajalugu säilib.

## Kogu maksumuse kuluks kandmine esimesel aastal

Mõned maksureeglid lubavad vara kogu maksumuse maha arvata ostuaastal. Loo vara ja kirjenda ost ikkagi nii, nagu eespool kirjeldatud. Seejärel sisesta kulumi kirje kogu soetusmaksumuse ulatuses. Vara jääb sinu registrisse nullise jääkmaksumusega ja just seda sa soovidki: vara on endiselt sinu oma ja kui sa selle hiljem müüd, on müügihind kasum.

Kui sellised reeglid nõuavad, et vara jääks teatud arvuks aastateks kasutusse, pea selle üle arvet põhivara [lisaväljade](/customize/custom-fields/) abil, näiteks kasutuselevõtu kuupäev, kasutatud meetod ja perioodi lõppkuupäev. Veergudena kuvatuna muudavad need vahekaardi `Fixed Assets` registriks, mida saad enne millegi mahakandmist kontrollida.

## Väheväärtuslikud esemed

Enamik ettevõtteid kehtestab piirmäära, millest odavam ost on lihtsalt kulu, isegi kui ese kestab aastaid: klammerdaja, tool. Selle piirmäära võivad sulle ette anda maksureeglid.
