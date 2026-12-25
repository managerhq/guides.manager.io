---
title: "Ühe inimese teenindusettevõtte seadistamine"
navTitle: "Ühe inimese teenindusettevõte"
description: "Seadistus vabakutselistele, konsultantidele, oskustöölistele ja teistele iseendale töötavatele inimestele, kes müüvad oma aega. Millised vahekaardid sisse lülitada, millised kontod luua ja mis välja jätta."
sourceHash: "dbb04d141310"
---
See seadistus sobib sulle, kui töötad iseendale ja müüd teenuseid: oled raamatupidaja, jurist, konsultant, torumees, puusepp, remonditehnik, disainer või arendaja. Sul ei ole laovaru ega töötajaid, tavaliselt maksad ostude eest kohe ostmise ajal ja sul ei ole äripartnereid.

Sa tahad teha hinnapakkumisi, esitada arveid, pidada iga töö kohta arvestust aja ja kulude üle, lisada maksu, kui see on kohustuslik, ja näha, kui palju sa teenisid. Kõik allpool kirjeldatu võtab umbes pool tundi.

## 1. Loo ettevõte

Loo ettevõte ning sisesta oma andmed ja logo: vaata [Paigaldamine ja ettevõtte loomine](/start/install/).

## 2. Lülita vahekaardid sisse

Klõpsa nuppu `Customize` ja märgi need.

| Vahekaart | Miks |
|---|---|
| `Bank and Cash Accounts` | Iga ettevõte vajab vähemalt üht kohta, kus raha asub, isegi kui see on sinu enda tasku |
| `Receipts`, `Payments` | Sissetulev ja väljaminev raha |
| `Customers`, `Sales Invoices` | Et esitada klientidele arveid ja näha, kes on sulle veel võlgu |
| `Capital Accounts` | Et kirjendada raha, mille sa ettevõttesse paned ja sealt välja võtad |

Need lisa ainult siis, kui need on sinu puhul asjakohased.

| Vahekaart või seade | Lisa see, kui |
|---|---|
| `Sales Quotes` | Kliendid ootavad enne töö algust hinnapakkumust, kalkulatsiooni või ettepanekut |
| `Billable Time` | Sa võtad tasu tundide alusel. Vaata [Tasustatav aeg ja hüvitatavad kulud](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Sa maksad kliendi nimel materjalide või muude kulude eest ja esitad need hiljem kliendile arvega edasi |
| `Expense Claims` | Sa maksad ettevõtte kulude eest sageli isikliku rahaga. Vaata [Kuluaruanded](/purchases/expense-claims/) |
| `Inter Account Transfers` | Sul on rohkem kui üks panga- või kassakonto ja sa liigutad raha nende vahel |
| `Fixed Assets` | Sul on seadmeid, tööriistu või sõiduk, millelt arvestad kulumit. Vaata [Põhivarad](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Sa ostad maksetähtajaga ja tasud tarnijate arved hiljem |

Kui sa pole mõnes vahekaardis kindel, jäta see välja. Saad selle lisada päeval, mil seda vaja läheb.

## 3. Lisa oma pangakonto

Lisa iga konto, mida ettevõte kasutab: vaata [Panga- ja kassakontod](/banking/bank-accounts/). Ettevõtte krediitkaart ja sularahakassa lisatakse samal viisil.

## 4. Loo oma kontod

Ava `Settings` → `Chart of Accounts` ja loo vajalikud tulu- ja kulukontod. Hoia loend lühike.

| Liik | Näited |
|---|---|
| Tulud | „Teenustasud“ või „Tunnitöö“ ja „Kindla hinnaga töö“, kui tahad neid eraldi näha. „Muud tulud“ juhuslike summade jaoks |
| Kulud | „Rent“, „Telefon ja internet“, „Sõidukulud“, „Tööriistad ja seadmed“, „Kindlustus“, „Ostetud professionaalsed teenused“, „Pangateenustasud“ |

::: tip Lähtu oma maksudeklaratsioonist
Vaata kulude liike maksudeklaratsioonil, mille sa iseendale töötava ettevõtjana esitad, ja nimeta oma kulukontod nende järgi. Aasta lõpus saad arvud otse deklaratsiooni kanda.
:::

Kontod, mida vahekaardid vajavad, lisab Manager siis, kui sa vahekaarti esimest korda kasutad: `Accounts receivable` esimese arvega, `Billable time` esimese ajakirjega. Neid võib ümber nimetada, kuid mitte kustutada, kuni need on kasutusel. Ainuomaniku jaoks tähendab `Retained earnings` lihtsalt kasumit, mille oled ettevõttesse jätnud. Võid selle ümber nimetada, näiteks „Omaniku kapitaliks“. Vaata [Kontoplaan](/accountants/chart-of-accounts/).

## 5. Lisa ennast omanikuna

Ava vahekaart `Capital Accounts` ja lisa üks kapitalikonto oma nimega. Raha, mille sa ettevõttesse paned, on laekumine sellele kontole. Raha, mille sa endale välja võtad, on tasumine sellelt kontolt. Kumbki ei ole tulu ega kulu. Vaata [Kapitalikontod](/assets/capital-accounts/).

## 6. Maks, kui sa seda arvele lisad

Kui pead oma teenustele lisama müügimaksu, käibemaksu või GST, loo käibemaksu koodid jaotises `Settings` → `Tax Codes` enne oma esimest arvet: vaata [Käibemaksu koodid](/tax/tax-codes/). Kontrolli enne ülemisel ribal valikut `Extensions`, sest sinu riigi jaoks võib valmis seadistus juba olemas olla. Kui sinu teenuseid ei maksustata, jäta see samm vahele ja maksuväljad ei jää sulle ette.

## 7. Pane arved õigesti välja nägema

- Määra arvete automaatne nummerdamine ja oma tavapärased maksetingimused vahekaardil `Sales Invoices` nupuga `Form Defaults`.
- Pane oma pangaandmed ja maksejuhised jalusesse: vaata [Kujundused ja jalused](/customize/themes-and-footers/).
- Seadista [e-post](/customize/email/), et saaksid arveid saata otse Managerist.

## Igapäevane töö

| Mis juhtub | Mida sa sisestad |
|---|---|
| Klient küsib hinda | Hinnapakkumus. Kui klient selle vastu võtab, tee sellest nupuga `Copy to` arve |
| Sa töötad tunnitasu alusel | Tasustatav aeg, jooksvalt töö käigus. Lisa see arvele, kui kliendile arve esitad |
| Sa lõpetad töö | Müügiarve |
| Klient maksab | Laekumine arve katteks. Vaata [Raha laekumine](/sales/getting-paid/) |
| Sa ostad ettevõttele midagi ettevõtte kontolt | Tasumine kulukontole |
| Sa ostad ettevõttele midagi oma rahaga | Kuluaruanne (Manageris „Majanduskulude võlg“), kus väljal `Paid by` oled sina ise |
| Sa ostad materjale ühe kliendi töö jaoks | Tasumine kontole `Billable expenses`, valitud on klient |
| Sa võtad raha endale | Tasumine sinu kapitalikontole |

## Hoia asi lihtsana

- Kui iga klient maksab kohe ja keegi arvet ei vaja, võid vahekaardid `Customers` ja `Sales Invoices` välja jätta ja sisestada iga müügi laekumisena.
- Kui alustad keset aastat või tuled üle teisest tarkvarast, sisesta oma algseis: vaata [Päris ettevõtte seadistamine](/start/setup-checklist/).
- Kas sa pole kindel, kuidas miski käitub? Proovi seda kõigepealt [testettevõttes](/start/practice-business/).
