---
title: "Hinnapakkumised ja müügitellimused"
navTitle: "Pakkumised ja tellimused"
description: "Saada hinnapakkumus, tee sellest tellimus ja seejärel arve. Milleks iga dokument on ja mida selle staatus tähendab."
sourceHash: "543675053929"
---
Hinnapakkumised ja tellimused tulevad enne arvet. Kumbki ei mõjuta sinu raamatupidamist: need panevad kirja kavatsusi, mitte müüke.

| Dokument | Mida ütleb | Mõjutab raamatupidamist | Mõjutab laokoguseid |
|---|---|---|---|
| Hinnapakkumus | „Nii palju see maksaks“ | Ei | Ei |
| Müügitellimus | „Klient on nõustunud ostma“ | Ei | Reserveerib kauba |
| Müügiarve | „Klient võlgneb meile“ | Jah | Jah |
| Saateleht | „Kaup on üle antud“ | Ei | Jah |

Kasuta ainult neid, mida vajad. Paljud ettevõtted alustavad kohe arvest.

## Ahel

Iga dokumendi saab muuta järgmiseks dokumendiks selle vaates oleva nupuga `Copy to`. Manager kopeerib kliendi ja read ning seob uue dokumendi vanaga.

1. Koosta hinnapakkumus. Saada see ära.
2. Klient nõustub: ava hinnapakkumus, `Copy to` → `New Sales Order`.
3. Oled valmis arvet esitama: ava tellimus, `Copy to` → `New Sales Invoice`.
4. Saadad kauba teele: ava arve või tellimus, `Copy to` → `New Delivery Note`.

Kuupäevi ja numbreid ei kopeerita, nii et iga dokument saab enda omad. Samme võib ka vahele jätta: hinnapakkumuse saab kopeerida otse arveks.

## Hinnapakkumised

Lülita sisse vahekaart `Sales Quotes`. Klõpsa `New Sales Quote`.

Vorm sarnaneb arve vormiga, kuid sellel on järgmised erinevused:

| Väli | Tähendus |
|---|---|
| `Valid for` … `Days` | Kui kaua pakkumine kehtib. Pärast seda näidatakse hinnapakkumust aegununa |
| `Cancelled` | Märgi, kui klient lükkas hinnapakkumuse tagasi või võtsid selle ise tagasi |
| `Hide total amount` | Hinnapakkumiste jaoks, kus on kirjas ühikuhinnad ilma kogusummata |

Kasutusvõimalused peale tavalise hinnapakkumuse:

- **Hinnapakkumus kellelegi, kes pole veel klient.** Jäta väli `Customer` tühjaks ning trüki nimi ja aadress väljale `Billing address`. Need trükitakse tavalisse kohta. Kui hinnapakkumusest saab tehing, loo klient siis. Seni ei kanta nime üle, kui kopeerid hinnapakkumuse tellimuseks või arveks.
- **Valik mitme variandi vahel.** Pane iga variant eraldi reale ja märgi ruut `Hide total amount`, et hinnapakkumus ei liidaks kokku alternatiive, millest klient valib ainult ühe.
- **Proforma-arve, ettepanek või hinnakiri.** Märgi ruut `Custom title` ja trüki nimi, mida dokument peab kandma.
- **Uuendatud hinnad kordustellimuse jaoks.** Ava varasem arve ja vali `Copy to` → `New Sales Quote`.

### Hinnapakkumuse staatus

Staatuse leiab Manager ise. Sina seda ei määra.

| Staatus | Millal |
|---|---|
| `Active` | Hinnapakkumus on avatud ja kehtib veel |
| `Accepted` | Selle põhjal on koostatud müügitellimus või müügiarve |
| `Expired` | Kehtivusaeg on möödunud, tellimust ega arvet pole |
| `Cancelled` | Märkisid ruudu `Cancelled` |

Hinnapakkumuse staatuseks saab `Accepted` ainult seose kaudu tellimuse või arvega. Seose loob `Copy to`. Kui koostad tellimuse või arve ise, vali hinnapakkumus selle väljal `Sales Quote`.

Staatusega `Active` ja `Expired` hinnapakkumised on need, mis ootavad otsust. Hoia loend ausana: kui klient ütleb ei, märgi ruut `Cancelled`, mitte ära kustuta hinnapakkumust, et sul säiliks ülevaade sellest, mida pakkusid.

## Müügitellimused

Lülita sisse vahekaart `Sales Orders`. Klõpsa `New Sales Order` või kopeeri hinnapakkumusest.

Müügitellimus paneb kirja, et klient on endale kohustuse võtnud. Kõige kasulikum on see siis, kui tellimuse ja arve vahele jääb aega: kaup tuleb alles valmistada või sisse osta või tarnitakse seda osade kaupa.

### Tellimuste veerud

| Veerg | Tähendus |
|---|---|
| `Order Amount` | Tellimuse väärtus |
| `Invoice Amount` | Tellimusega seotud arvete kogusumma |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` või `Invoiced` |
| `Qty reserved` | Laoartiklite puhul: mille kohta ei ole veel arvet esitatud ega kaupa tarnitud |
| `Status` | `Pending`, `Completed` või `Cancelled` |

`Status` näitab, kas tellimus vajab veel tähelepanu:

- `Pending`, kuni mõne sellel oleva laoartikli kohta ei ole arvet esitatud ega kaupa tarnitud.
- `Completed`, kui iga sellel oleva laoartikli kohta on kas arve esitatud või kaup tarnitud, olenevalt sellest, kumb toimub enne.
- `Cancelled`, kui märkisid ruudu `Cancelled`.

Kummastki piisab, sest sealtpeale jälgib Manager kaupa kliendi, mitte tellimuse kohta. Kaup, mille kohta on arve esitatud, kuid mis on veel tarnimata, on näha veerus `Qty to deliver`. Kaup, mis on tarnitud, kuid mille kohta ei ole veel arvet esitatud, on näha veerus `Qty to invoice`. Mõlemad on veerud vahekaartidel `Customers` ja `Inventory Items`. Seega võib tellimusel, mille staatus on `Completed`, olla tarne või arve veel tulemata ja seda tuleb otsida just sealt. Selle põhjuste kohta vaata [Miks see nii toimib](/inventory/quantities/#why-it-works-this-way).

Laoartikliteta tellimus on `Completed`, kui sellega seotud arvete summa jõuab väärtuseni `Order Amount`. Kui tellimusel on nii laoartikleid kui ka muid ridu, järgib `Status` ainult laoartikleid, seega kontrolli ka veergu `Invoice Status`.

Tellimuse staatused ei ütle midagi maksmise kohta: seda jälgitakse arvel.

Märgi ruut `Cancelled` tellimusel, mis ära jääb.

### Tellimused ja laoseis

Laoartiklite müügitellimus reserveerib need. Artikli `Qty reserved` suureneb ja `Qty available` väheneb, nii et näed, et riiulil olev kaup on juba lubatud. Kui esitad tellimuse alusel arve või tarnid kauba, vabaneb reserveering ja kaup liigub veergu `Qty to deliver` või `Qty to invoice`. Vaata [Kogused, mida Manager jälgib](/inventory/quantities/).

### Arve tellimuse osa kohta

Kopeeri tellimus arveks ja eemalda read või vähenda ridu, mille kohta sa veel arvet ei esita. Tellimuse staatuseks saab `Partially Invoiced`. Ülejäänu kohta korda sama hiljem. Igal arvel peab säilima seos tellimusega: arve väli `Sales Order`.

`Invoice Status` võrdleb summasid, mitte ridu. Tellimuse staatuseks saab `Invoiced` siis, kui sellega seotud arvete summa on vähemalt `Order Amount`. Kui esitad lõpuks arveid väiksemas summas, kui tellimuses kirjas oli, näiteks hinnamuutuse tõttu, jääb tellimuse staatuseks `Partially Invoiced`, kuni muudad tellimuse sellega vastavaks. Nullist koostatud ja tellimusega sidumata arvet ei arvestata üldse.

### Tarnimine osade kaupa

Kopeeri tellimus saateleheks selle kohta, mida praegu teele saadad. Hiljem kopeeri iga saateleht arveks või esita lõpus arve kogu tellimuse kohta. Seni on tarnitu näha kliendi veerus `Qty to invoice`.

## Nõuanded

- Anna hinnapakkumistele, tellimustele ja arvetele igaühele oma numbriseeria. Lülita igal vahekaardil vormis `Form Defaults` sisse `Automatic reference`.
- Kui tahad hinnapakkumust muuta: klõpsa `Clone`, muuda koopiat ja märgi algsel ruut `Cancelled`.
- Hinnapakkumised ja tellimused võivad korduda. Vaata [Korduvad tehingud](/customize/recurring-transactions/).
