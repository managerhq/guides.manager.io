---
title: "Tasustatav aeg ja hüvitatavad kulud"
navTitle: "Tasustatav aeg ja kulud"
description: "Pane töötatud tunnid ja kliendi eest tasutud kulud jooksvalt kirja ning esita nende kohta hiljem arve ühe sammuga."
sourceHash: "ae06c467bf8b"
---
Kui küsid tasu tundide eest või tasud kliendi eest kulusid ja esitad need talle edasi, vajad kohta, kuhu neid summasid arve esitamiseni koguda. Manageris on kummagi jaoks oma koht.

## Tasustatav aeg

### Seadistamine

Lülita vahekaart `Billable Time` sisse nupuga `Customize`. Kui kliendil on tavapärane tunnitasu, sisesta see kliendi andmetesse: `Autofill` → `Billable Time` → `Hourly rate`.

### Aja kirjapanek

Ava `Billable Time` ja klõpsa `New Billable Time`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Päev, mil töö tehti |
| `Customer` | Kelle jaoks töö tehti |
| `Description` | Mida tehti. Sellest saab arve rea tekst |
| `Hourly rate` | Täidetakse kliendi andmetest |
| `Hours`, `Minutes` | Kulunud aeg |
| `Status` | Alguses `Uninvoiced`. Ära seda muuda: arve esitamine muudab selle sinu eest |

Tasustatav aeg on ülestähendus tööst, mille eest tuleb tasu küsida. See ei ole tööajaarvestus: sellel pole algus- ega lõpuaega ja palgalipikutele see ei jõua.

Selleks et panna kirja, kes töö tegi või mis liiki töö see oli, lisa tasustatavale ajale [lisaväljad](/customize/custom-fields/), näiteks töötaja nimi või teenuseliikide loend. Neid saab näidata vahekaardil veergudena, kus saad nende järgi otsida ja sortida.

### Arve esitamine

1. Ava vahekaart `Customers`. Veerg `Uninvoiced` näitab iga kliendi kohta aja väärtust, mille eest pole veel arvet esitatud.
2. Klõpsa summal. Manager loetleb kirjed.
3. Märgi need, mille kohta arve esitada, ja klõpsa `New Sales Invoice`.

Manager koostab arve, millel on iga kirje kohta üks rida, ja muudab nende kirjete staatuseks `Invoiced`. Iga kirje juures on nüüd näha arve, millele see läks.

See arve on tavaline arve. Klõpsa `Edit`, kui tahad enne saatmist lisada muid ridu, muuta hinda või teha allahindlust. Alusta loendist `Uninvoiced` ja lisa muud read pärast: arvel pole nuppu, millega aega sisse tuua.

### Kui küsid vähem, kui kirja panid

| Millal | Mida teha |
|---|---|
| Enne arve esitamist, kui sa ei esita selle kohta kunagi arvet | Muuda kirjet ja määra välja `Status` väärtuseks `Written-off` |
| Enne arve esitamist, kui esitad arve osa kohta | Muuda kirjet ja vähenda aega või tunnitasu |
| Arve esitamise ajal | Muuda uut arvet ja langeta hinda või sisesta real `Discount` |
| Pärast arve esitamist | [Kreeditarve](/sales/credit-notes/) reaga kontole `Billable time - invoiced`, valitud arvega. Kui klient lihtsalt ei suuda maksta, kanna hoopis võlg maha: vaata [Pearaamatu kanded](/accountants/journal-entries/) |

### Staatused

| Staatus | Tähendus |
|---|---|
| `Uninvoiced` | Kirja pandud ja ootab arve esitamist |
| `Invoiced` | On müügiarvel |
| `Written-off` | Arvet ei esitata. Muuda kirjet, määra staatus ja kuupäev, mil sellest loobusid |

### Mida see sinu raamatupidamises teeb

::: accountant
Tasustatav aeg kajastatakse tuluna siis, kui töö tehakse, mitte siis, kui selle kohta arve esitatakse.

Kui kirja pannakse kirje summas 300:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Tasustatav aeg (vara) | 300.00 | |
| Tasustatav aeg - liigutamine (tulu) | | 300.00 |

Kui selle kohta arve esitatakse, pööratakse see kanne arve kuupäeval tagasi ja arve rida krediteerib kontot `Billable time - invoiced`:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved | 300.00 | |
| Tasustatav aeg - arved koostatud (tulu) | | 300.00 |
| Tasustatav aeg - liigutamine (tulu) | 300.00 | |
| Tasustatav aeg (vara) | | 300.00 |

Kahe sammu peale kokku on tulu 300 ja see on kajastatud siis, kui töö tehti. `Billable time` bilansis on sinu lõpetamata töö, mille kohta pole veel arvet esitatud. Mahakandmine pöörab esimese kande tagasi mahakandmise kuupäeval.

Kui muudad arvel hinda, muutub ainult rida `Billable time - invoiced`. Tagasi pööratakse alati kirja pandud 300. Esita aja kohta arve summas 250 ja tuluks jääb 250: varem kajastatud 300, miinus tagasi pööratud 300, pluss arvel olev 250.
:::

Lihtsamalt öeldes: arveks tegemata aeg on vahekaardil `Summary` näha varana ja läheb juba tuluna arvesse.

`Reports` → `Billable Time Summary` annab kogusummad klientide kaupa.

## Hüvitatavad kulud

Hüvitatav kulu on kulu, mille tasud kliendi eest ja esitad talle edasi: kuller, riigilõiv, tema töö jaoks ostetud materjalid.

### Seadistamine

Ava `Settings` → `Billable Expenses` ja märgi ruut `Enabled`. Manager lisab konto `Billable expenses`.

### Kulu kirjapanek

Kui kirjendad selle kulu tasumist, ostuarvet või kuluaruannet (Manageris „Majanduskulude võlg“), vali real kontoks `Billable expenses` ja seejärel `Customer`.

Sel hetkel ei ole see sinu kulu. See on bilansis kui summa, mis tuleb tagasi saada.

Sama saad teha pearaamatu kande real. Tarnija [ostu-kreeditarve](/purchases/debit-notes/) kulu kohta, mille olid teinud hüvitatavaks, läheb samuti kontole `Billable expenses` ja samale kliendile. See on näha negatiivse summana, mis tuleb kliendile edasi anda.

::: note Maks kulult
- **Maks, mille saad tagasi küsida** (ostudelt tasutud käibemaks, VAT või GST): kasuta ostu real käibemaksu koodi nagu tavaliselt. Maks läheb sinu maksukontole ja hüvitatavaks muutub ainult kulu netosumma.
- **Maks, mida sa tagasi küsida ei saa**: ära kasuta käibemaksu koodi ja sisesta täishind. Maks on osa kulust, mille edasi esitad.
:::

### Arve esitamine

Kulu ilmub vahekaardil `Customers` samasse veergu `Uninvoiced` tasustatava aja kõrvale. Klõpsa summal, märgi kulud ja klõpsa `New Sales Invoice`.

::: accountant
Arve esitamisel krediteerib arve rida kontot `Billable expenses - invoiced` (tulu) ja algne kulu kantakse varakontolt `Billable expenses` kontole `Billable expenses - cost` (kulu). Kasumiaruanne näitab siis edasi esitatud summat ja selle kulu eraldi ridadel.
:::

Kui loendis on ostu-kreeditarvest tulnud negatiivne summa, märgi see koos kuluga, mille kohta see käib. Muidu esitad kliendile arve kogu kulu eest ja tarnija krediteeritud summa jääb sulle.

### Juurdehindlus ja allahindlus

Arve rea algne hind on kulu. Muuda arvel hinda, kui lisad marginaali või otsustad osa kulust enda kanda jätta. Muutub ainult kontole `Billable expenses - invoiced` minev summa. Kontole `Billable expenses - cost` kantav summa on alati see, mille ise maksid, nii et nende kahe konto vahe on sinu kasum või kahjum edasi esitatud kuludelt.

::: example
Maksid kliendi materjalide eest 350 ja esitad nende kohta arve summas 400. `Billable expenses - invoiced` näitab 400, `Billable expenses - cost` näitab 350 ja kasum on 50.
:::

### Kulu, mida sa tagasi ei saa

| Millal | Mida teha |
|---|---|
| Enne arve esitamist | Muuda tasumist või ostuarvet ja vaheta real konto `Billable expenses` tavalise kulukonto vastu. Sellest saab sinu enda kulu |
| Arve esitamise ajal | Langeta hinda või sisesta arve real `Discount`. 100% allahindlusega kingid kulu kliendile |
| Pärast arve esitamist | [Kreeditarve](/sales/credit-notes/) reaga kontole `Billable expenses - invoiced`. See vähendab kliendi võlga ja jätab kulu nii, nagu see oli. Kontot `Billable expenses` ennast kreeditarvel valida ei saa |

### Kulu lisamine arvele käsitsi

Loend `Uninvoiced` on kindel tee. Kui trükid edasi esitatava kulu arvele ise, vali real kontoks `Billable expenses - invoiced`. Seejärel ütle Managerile, millise kulu juurde see kuulub:

- **Kulu oli juba kirja pandud.** Muuda tasumist või ostuarvet. Vaheta real `Billable expenses` välja `Invoice` väärtus `Uninvoiced` selle müügiarve vastu.
- **Kulu tuleb hiljem.** Kui selle kirjendad, vali `Billable expenses`, klient ja väljal `Invoice` see müügiarve.

::: warning
Kui jätad selle tegemata, jääb kulu kontole `Billable expenses`, nagu oleks selle kohta arve alles esitamata. Nii sinu varad kui ka kasum on siis tegelikust suuremad, kuni kulu arvega seod.
:::
