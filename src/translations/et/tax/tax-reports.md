---
title: "Maksuaruanded ja maksu tasumine"
description: "Leia arvud maksudeklaratsiooni jaoks, kontrolli need üle ja kirjenda tasumine maksuhaldurile."
navTitle: "Maksuaruanded"
sourceHash: "b35b156167b0"
---
Iga maksustamisperioodi lõpus vajad kaht asja: arve, mis lähevad deklaratsiooni, ning kirjet tasumise või tagastuse kohta.

## Aruanded

Need on vahekaardil `Reports` pealkirja `Tax Codes` all, kui sul on vähemalt üks käibemaksu kood.

| Aruanne | Mida näitab | Milleks kasutada |
|---|---|---|
| `Tax Summary` | Iga käibemaksu koodi kohta: müügilt arvestatud maks, ostudelt tasutud maks ja netosumma | Deklaratsiooni põhiarvud |
| `Tax Audit` | Iga käibemaksu koodi kohta: netomüük ja neto-ostud ning maks, kust saab edasi liikuda iga tehinguni | Arvude kontrollimine ja nende kohta käivatele küsimustele vastamine |
| `Tax Totals` | Iga käibemaksu koodi ja osa kohta: summa enne maksu, maks, summa koos maksuga | Deklaratsioonid, mis küsivad maksustatavat käivet |
| `Tax Transactions` | Iga maksustatud rida perioodis | Täielik loetelu ülevaatamiseks või eksportimiseks |
| `Tax Reconciliation` | Maksukontod: algsaldo, käibemaksu koodidest tekkinud maks, tasumised ja tagastused, lõppsaldo | Tõendamine, et bilanss on deklaratsioonidega kooskõlas |
| `Taxable Sales per Customer` | Maksustatav müük klientide kaupa | Deklaratsioonid, kus loetletakse kliendid |
| `Taxable Purchases per Supplier` | Maksustatavad ostud tarnijate kaupa | Deklaratsioonid, kus loetletakse tarnijad |

## Aruande loomine

1. Klõpsa aruande nimel ja seejärel nuppu `New Report`.
2. Sisesta perioodi algus- ja lõppkuupäev väljadele `From` ja `To`.
3. Vali `Accounting method`:
   - `Accrual basis`: maks läheb arvesse arve kuupäeval.
   - `Cash basis`: maks läheb arvesse siis, kui arve tasutakse, võrdeliselt tasutud summaga.
4. Klõpsa nuppu `Create`.

Aruanded salvestatakse. Järgmisel perioodil ava eelmise perioodi aruanne, klõpsa `Clone` ja muuda kuupäevi.

## Kontrolli enne deklaratsiooni esitamist

1. **Tühjenda konto `Suspense`** ja liigita kõik imporditud pangatehingud. Liigitamata tehingul ei ole käibemaksu koodi.
2. **Ava `Tax Audit`** ja vaata iga koodi tehingud üle. Otsi oste, millel on müügi kood, ning suuri või võõraid summasid.
3. **Otsi puuduvaid koode.** Klõpsa kuval `Summary` mõne tulukonto saldol ja kontrolli, et igal real, millel peab maks olema, see ka on.
4. **Võrdle saldosid.** Aruandes `Tax Reconciliation` peab konto `Tax payable` lõppsaldo olema summa, mille kavatsed tasuda, pluss kõik varasematest perioodidest tasumata jäänu.

## Tasumise kirjendamine

Kui tasud maksuhaldurile:

1. `Payments` → `New Payment`.
2. `Paid from`: sinu pangakonto. `Payee`: `Other`, maksuhaldur.
3. Rida: `Account` `Tax payable`. Summa: see, mille tasusid. **Ilma käibemaksu koodita.**

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Käibemaksu võlg | 1,850.00 | |
| Raha ja raha lähendid | | 1,850.00 |

Maksuhalduri tagastus on samamoodi laekumine kontole `Tax payable`.

Pärast tasumist peab kontol `Tax payable` olema ainult maks, mis on tekkinud pärast selle perioodi lõppu, mille eest tasusid.

## Ümardamine ja korrigeerimised

Deklaratsioonid ümardatakse sageli täisühikuteni. Kui tasud 1,850 ja raamatupidamises on 1,850.37, jääb 0.37 kontole `Tax payable`. Kanna see väikese pearaamatu kandega kulu- või tulukontole.

Maksuhalduri määratud trahvid ja intressid ei ole maks: kirjenda need kulukontole, mitte kontole `Tax payable`.

## Perioodi lukustamine

Pärast deklaratsiooni esitamist määra [perioodi lukustamise kuupäevaks](/accountants/lock-date/) perioodi viimane päev, et deklareeritud arvud ei saaks enam muutuda.

## Riigipõhised deklaratsioonid

Mõne riigi deklaratsioonis on lahtreid, mis ei vasta käibemaksu koodidele üks ühele. Vaata ülaribal `Extensions` alt, mida sinu riigi jaoks pakutakse: mitu laiendust annab töölehe või deklaratsiooni ametlikul kujul. Vaata [Laiendused](/customize/extensions/).
