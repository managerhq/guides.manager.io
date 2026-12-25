---
title: "Laekumised ja tasumised"
description: "Kirjenda sissetulev ja väljaminev raha. Vormide kõik väljad ja levinumad juhtumid samm-sammult."
sourceHash: "1afc8d0c0824"
---
**Laekumine** kirjendab raha saabumist panga- või kassakontole. **Tasumine** kirjendab raha lahkumist sealt. Need kaks katavad suurema osa sellest, mida väikeettevõte kirjendab.

Need kaks vormi on teineteise peegelpildid, seega kirjeldab see juhend laekumist ja märgib ära, kus tasumine sellest erineb.

## Laekumise kirjendamine

Ava `Receipts` ja klõpsa `New Receipt`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Päev, mil raha laekus |
| `Reference` | Soovi korral: laekumise number või pangakonto väljavõttel olev viitenumber |
| `Paid by` | Kes maksis: `Customer`, `Supplier` või `Other`. Valikuga `Other` saad sisestada mis tahes nime |
| `Received in` | Panga- või kassakonto, kuhu raha laekus |
| `Cleared` | Ainult kontodel, millel võib olla ootel tehinguid. Vaata [Panga- ja kassakontod](/banking/bank-accounts/) |
| `Description` | Soovi korral kogu laekumise lühikirjeldus |

Seejärel read. Iga rida ütleb, mille eest mingi osa rahast oli.

| Veerg | Mida sisestada |
|---|---|
| `Item` | Soovi korral. Laoartikkel või teenuste artikkel. Täidab ülejäänud rea |
| `Account` | Mille eest raha oli |
| `Description` | Soovi korral täpsustus |
| `Qty`, `Unit price` | Kuvatakse, kui need veerud sisse lülitad. Muidu on üksainus `Amount` |
| `Tax Code` | Kuvatakse, kui sul on käibemaksu koode |
| `Project`, `Division` | Kuvatakse, kui sa neid kasutad ja konto neid lubab |

Ühe laekumise jagamiseks mitme konto vahel klõpsa `Add line`. Kui kõik on valmis, klõpsa `Create`.

**Tasumisel** on välja `Paid by` asemel `Payee` ja välja `Received in` asemel `Paid from`. Kõik muu on sama.

## Konto valimine

Konto vastab küsimusele „mille eest see raha oli?“.

| Olukord | Millist kontot valida |
|---|---|
| Sularahamüük | Sinu müügitulu konto, või vali laoartikkel |
| Klient tasub arve | `Accounts receivable`, seejärel klient ja siis arve |
| Tarnija arve tasumine | `Accounts payable`, seejärel tarnija ja siis arve |
| Sellise arve tasumine, mida sa pole ostuarvena sisestanud | Kulukonto: üür, elekter, kütus |
| Omanik paneb raha sisse või võtab välja | `Capital Accounts`, seejärel omanik |
| Töötajale palga maksmine | `Employee clearing account`, seejärel töötaja |
| Seadmete ostmine | `Fixed assets, at cost`, seejärel põhivara |
| Maksu tasumine riigile | `Tax payable` |
| Saadud või tagasi makstud laen | Laenukonto |
| Pangalt saadud intress, makstud panga teenustasud | Tulukonto, kulukonto |

Kui sa pole kindel, kas miski on üldse tulu või kulu, loe juhendit [Mis ei ole tulu ega kulu](/concepts/not-income-not-expense/).

Kui jätad välja `Account` tühjaks, läheb summa kontole `Suspense`, kuni tuled tagasi ja valid konto.

## Maks laekumistel ja tasumistel

Laekumiste ja tasumiste summasid käsitletakse maksu **sisaldavatena**, kui sa ei määra teisiti. Kui sulle laekus 110 ja käibemaksu kood on 10%, sisesta 110 ning Manager arvutab, et 100 on tulu ja 10 on maks.

Märgi `Amounts are tax exclusive`, kui sisestad summad ilma maksuta.

Arvetel on vastupidi: seal on summad ilma maksuta, kui sa ei märgi `Amounts are tax inclusive`. Vaata [Maks tehingutel](/tax/tax-on-transactions/).

## Valikud ridade all

| Valik | Mida see teeb |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Lisab need veerud ridadele |
| `Amounts are tax exclusive` | Maks lisatakse summadele juurde |
| `Fixed total` | Sisestad kogusumma, mis pangas tegelikult liikus. Kui ridade summa on teistsugune, läheb vahe kontole `Suspense`. Kasulik, kui tead kogusummat, kuid pole jaotust veel välja arvutanud |
| `Custom title` | Muudab prinditud dokumendi pealkirja |
| `Footers` | Lisab prinditud dokumendi allserva teksti |

## Näited

### Sularahamüük

Klient ostab kaupa 55.00 eest, mis sisaldab 10% maksu, ja maksab sularahas.

- `Received in`: Poe kassa. `Paid by`: `Other`.
- Rida: `Account` Müük, `Tax Code` 10%, summa 55.00.

Manager kirjendab 50.00 müügitulu ja 5.00 maksuvõlga.

Sularahamüügi eest ei pea tingimata tasuma paberraha ja müntidega. See on iga müük, mille eest klient maksab kohapeal, nii et arvet pole vaja. Paljude väikeste müükidega pood võib sisestada ühe laekumise kogu päeva kassa kohta, mitte eraldi laekumist iga müügi kohta.

::: note Mis sularahamüügist välja jääb
Laekumine, mis läheb otse tulukontole või artiklile, ei puuduta kunagi kontot `Accounts receivable`. Seega ei kasuta see ära ettemaksu, mis kliendil sinu juures on, ega ilmu kliendi väljavõttele, isegi kui valid kliendi väljal `Paid by`. Kui vajad kumbagi, koosta müügiarve ja kirjenda laekumine selle arve katteks. Sama kehtib tarnijalt ostmisel lihtsa tasumisega.
:::

### Klient tasub arve

Kiire viis: ava arve, klõpsa `Copy to` → `New Receipt`, vali pangakonto ja klõpsa `Create`. Vaata [Raha laekumine](/sales/getting-paid/).

### Üks tasumine mitme asja eest

Maksad ehituspoele 1,340: 900 ühe töö materjalide, 240 tööriistade ja 200 puhastusvahendite eest.

- Kolm rida, igaühel oma konto ja summa.

Pangakonto väljavõttel on üks väljaminek summas 1,340 ja Manageris samuti, kuid sinu kulud on õigesti jaotatud.

### Tagasimakse tarnijalt

- `Paid by`: `Supplier`, vali tarnija.
- Rida: sama kulukonto, kuhu algne ost läks. Tagasimakse vähendab seda kulu.

Kui algne ost oli ostuarve, mille kohta on koostatud ostu-kreeditarve, kasuta selle asemel kontot `Accounts payable` ja tarnijat. Vaata [Ostu-kreeditarved](/purchases/debit-notes/).

### Makse, mis lükatakse tagasi

Kliendi tšekk tagastatakse katteta või pank võtab sissemakse tagasi. Vaata [Tagasi lükatud ja tühistatud maksed](/banking/bounced-payments/).

## Loendid

Loendid `Receipts` ja `Payments` näitavad kuupäeva, tehingu pangas kajastumise aega, numbrit, maksjat või makse saajat, pangakontot, kirjeldust, kasutatud kontosid ja summat. Tehingu leidmiseks summa, nime või numbri järgi kasuta nuppu `Search`.

Kontodevahelisi ümberkandeid nendes loendites ei ole. Neil on oma vahekaart. Kõik kolm liiki tehinguid on koos näha, kui klõpsad vahekaardil `Bank and Cash Accounts` konto saldol.

## Paljude ridade teisele kontole viimine

`Find & recode` vahekaartide `Receipts` ja `Payments` allservas muudab kontot või käibemaksu koodi paljudel ridadel korraga.

1. Klõpsa `Find & recode`. Manager loetleb laekumiste read (või tasumiste read), iga rea eraldi, nii et jagatud tehingu üht rida saab muuta ilma teisi puudutamata.
2. Loendi kitsendamiseks kirjuta otsingukasti. Otsitakse kuupäeva, pangakonto, kirjelduse, konto ja käibemaksu koodi järgi.
3. Märgi read, mida soovid muuta.
4. Vali allservas uus `Account`, uus käibemaksu kood või mõlemad. See, mille jätad tühjaks, jääb nii, nagu on.
5. Klõpsa `Bulk Update`.

Artikliga ridu loendis ei ole, sest nende konto määrab artikkel.

::: example Ühe tulukonto jagamine kolmeks
Toitlustaja on kirjendanud kõik müügid ühele kontole „Müük“. Nüüd soovib ta näha pulmi ja eraüritusi eraldi. Ta nimetab konto „Müük“ ümber kontoks „Äriklientide toitlustamine“, lisab kaks tulukontot, leiab vaates `Find & recode` pulmade laekumised, märgib need ja viib kontole „Pulmad“. Seejärel teeb ta sama eraüritustega.
:::

See on kiire lahendus ka siis, kui [panga reegel](/banking/bank-rules/) saatis imporditud read valele kontole või kui sinu raamatupidaja otsustab aasta lõpus, et terve rühm tasumisi kuulub teisele kulukontole.

## Laekumised ja tasumised, mida sa ise ei sisesta

- **Imporditud pangakonto väljavõtted** loovad laekumised ja tasumised sinu eest. Vaata [Pangakonto väljavõtete importimine](/banking/import-bank-statements/).
- **Korduvad** laekumised ja tasumised, näiteks üür, saab seadistada üks kord. Vaata [Korduvad tehingud](/customize/recurring-transactions/).
- **Kopeeri** arve juures täidab selle arve kohta laekumise või tasumise.
