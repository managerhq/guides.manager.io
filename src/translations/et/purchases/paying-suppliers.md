---
title: "Tarnijatele maksmine"
description: "Kirjenda tarnijate arvete tasumine, osalised maksed, ettemaksed ja tasaarvestused."
sourceHash: "f6985db32757"
---
Kui tasud tarnija arve, kirjendad tasumise kontole `Accounts payable`. Kulu võeti arvesse siis, kui sisestasid ostuarve, seega ei tohi tasumine uuesti kulukontole minna.

## Kiire viis

1. Ava ostuarve nupuga `View`.
2. Klõpsa `Copy to` → `New Payment`.
3. Manager täidab tarnija, konto, arve ja tasumata summa. Määra `Date` ja vali konto väljal `Paid from`.
4. Klõpsa nuppu `Create`.

## Pikk viis

Uuel tasumisel:

1. `Payee`: `Supplier`, ja vali tarnija.
2. Real `Account`: `Accounts payable`. Seejärel vali `Supplier` ja `Invoice` või jäta selle väärtuseks `Automatic`.
3. Sisesta summa.

## Mida see teeb

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Maksmata ostuarved (tarnija) | 550.00 | |
| Raha ja raha lähendid (pangakonto) | | 550.00 |

## Mitu arvet ühe tasumisega

Lisa iga arve kohta rida või kasuta üht rida, kus välja `Invoice` väärtus on `Automatic`. Automaatne sidumine toimib nagu klientide puhul: raha läheb tarnija maksmata arvete katteks maksetähtaja järjekorras. Reeglit ja näidet, mida saad ise proovida, vaata juhendist [Raha laekumine](/sales/getting-paid/).

Et tasuda kõik, mida ühele tarnijale võlgned, nii et iga arve on nimetatud: ava `Reports` → `Supplier Statements (Unpaid Invoices)`, vaata tarnija aruannet ja klõpsa `Copy to` → `New Payment`. Tasumisel on iga maksmata arve kohta üks rida. Eemalda read, mida sa ei tasu, vali konto väljal `Paid from` ja klõpsa nuppu `Create`.

## Osalised maksed

Sisesta summa, mille maksid. Arvele jääb ülejäänu kohta `Balance due`.

## Ettemaksed

Mõni tarnija soovib enne tarnimist ettemaksu.

1. Kirjenda tasumine kontole `Accounts payable` → tarnija, ilma arveta.
2. Tarnija staatuseks saab `Overpaid`: ta võlgneb sulle kauba või raha.
3. Kui tarnija arve saabub ja sa selle sisestad, arvestatakse ettemaks selle katteks automaatselt.

Ettemaksu kirjendades:

- Ära vali välja `Item`, isegi kui ettemaks on laokauba eest. Midagi ei ole veel ostetud. Kauba kirjendab ostuarve.
- Jäta `Tax Code` tühjaks, välja arvatud juhul, kui sinu maksureeglite järgi on ettemaks ise maksustatav. Kui sa pole kindel, küsi oma raamatupidajalt.

Sama käsitlus sobib hotelli ettemaksu, kommunaalteenuste pakkujale tehtud ettemaksu või üürileandjale makstud tagatisraha puhul, kui tarnija esitab sulle hiljem arve. Ettemaksu kasutab ära ainult ostuarve. Tavaline tasumine kulukontole jätab selle kasutamata seisma.

## Allahindlus varajase maksmise eest

Tarnija pakub 5% allahindlust, kui maksad 10 päeva jooksul. Sa kasutad seda. Allahindlus on hinna vähendamine ja Managerile tuleb sellest teada anda, muidu jääb arvest 5% maksmata.

Arve summas 300.00 pluss 10% maks on 330.00. Sa maksad 313.50. Allahindlus on 16.50.

**Ostu-kreeditarvega.** Sisesta tarnijale [ostu-kreeditarve](/purchases/debit-notes/) ja vali arve väljal `Purchase Invoice`:

- Rida: sama kulukonto mis arvel või eraldi konto, näiteks „Saadud allahindlused“, kui soovid näha, kui palju säästad. `Unit price` 16.50, sama `Tax Code` ja märgitud `Amounts are tax inclusive`.

Arve tasumata summa väheneb 313.50-ni. Maksa see.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Maksmata ostuarved (tarnija) | 16.50 | |
| Kulukonto | | 15.00 |
| Käibemaksu võlg | | 1.50 |

**Ilma ostu-kreeditarveta.** Pane allahindlus tasumisele endale teise, negatiivse summaga reana:

| Rida | Konto | Käibemaksu kood | Summa |
|---|---|---|--:|
| 1 | `Accounts payable` → tarnija → arve | | 330.00 |
| 2 | Kulukonto | 10% | −16.50 |

Tasumise kogusumma on 313.50, arve on täielikult tasutud ja kanded on samad.

Kui arvel oli erineva maksumääraga ridu, kasuta iga määra kohta üht allahindluse rida.

::: warning Kas allahindlus vähendab maksu?
Enamikus riikides alandab varajase maksmise allahindlus hinda, seega alandab see ka maksu, mille saad tagasi küsida, nagu eespool. Mõnes riigis see nii ei ole. Sel juhul jäta allahindluse real käibemaksu kood valimata. Kontrolli oma riigi reeglit.
:::

## Tarnija vähendab sinu võlga

Kui tarnija vähendab summat, mille võlgned, sisesta [ostu-kreeditarve](/purchases/debit-notes/). Kui ta saadab raha tagasi, kirjenda laekumine tarnijalt kontole `Accounts payable`.

## Tasaarvestus kliendi saldoga

Kui sama osapool on nii klient kui ka tarnija ja te lepite kokku, et kaks saldot tasaarvestatakse, kasuta pearaamatu kannet:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Maksmata ostuarved → tarnija | 300.00 | |
| Laekumata müügiarved → klient | | 300.00 |

## Maksete kavandamine

`Reports` → `Aged Payables` näitab maksmata arveid vanuse järgi. Vahekaardil `Purchase Invoices` sordi veeru `Due date` või `Days overdue` järgi.

## Maksed, mis saabuvad pangaväljavõtte impordiga

Kui maksad internetipangast ja impordid väljavõtte, saabub makse kategoriseerimata. Kategoriseeri see kontole `Accounts payable` → tarnija. Tarnijate puhul, kellele maksad regulaarselt, võib seda teha [panga reegel](/banking/bank-rules/).
