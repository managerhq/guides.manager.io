---
title: "Kuidas Manager sinu eest raamatupidamist peab"
navTitle: "Kuidas Manager raamatupidamist peab"
description: "Sa paned toimunu kirja laekumise, tasumise või arvena. Manager teeb sellest kahekordse kirjendamise kande. Siin on selgitus, kuidas need kaks omavahel seotud on."
sourceHash: "1e9c951303ec"
---
Vanemad raamatupidamissüsteemid ja enamik õpikuid alustavad päevaraamatust: sa kirjutad kande ja kannad selle siis pearaamatusse. Manager töötab vastupidi. Sa paned kirja, **mis juhtus**, kasutades sellist dokumenti, mis ettevõttel niikuinii olemas on, ja Manager tuletab sellest kande.

## Sina sisestad dokumente

| Mis juhtus | Mida sa Managerisse sisestad | Vahekaart |
|---|---|---|
| Panga- või kassakontole laekus raha | Laekumine | `Receipts` |
| Panga- või kassakontolt läks raha välja | Tasumine | `Payments` |
| Sa liigutasid raha oma kontode vahel | Ümberkanne | `Inter Account Transfers` |
| Sa esitasid arve kliendile, kes maksab hiljem | Müügiarve | `Sales Invoices` |
| Tarnija esitas sulle arve ja sa maksad hiljem | Ostuarve | `Purchase Invoices` |
| Sa tagastasid kliendile raha või vähendasid tema võlga | Müügi-kreeditarve | `Credit Notes` |
| Tarnija vähendas sinu võlga | Ostu-kreeditarve | `Debit Notes` |
| Keegi maksis ettevõtte kulu oma taskust | Kuluaruanne (Manageris „Majanduskulude võlg“) | `Expense Claims` |
| Sa arvutasid töötaja palga | Palgalipik | `Payslips` |
| Kõik, mis mujale ei sobi | Pearaamatu kanne | `Journal Entries` |

Iga vahekaart lülitatakse sisse alles siis, kui seda vaja läheb. Ettevõte, mis müüb kohe tasumisega ja millel ei ole laovaru, võib kasutada vahekaarte `Bank and Cash Accounts`, `Receipts` ja `Payments` ning mitte midagi muud. Vaata [Vali oma vahekaardid](/start/tabs/).

## Manager koostab kanded

Igal dokumendil on kindel muster. Mõned näited, igaüks summale 100 ilma maksuta:

**Rendi tasumine pangakontolt**

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Rent | 100.00 | |
| Raha ja raha lähendid | | 100.00 |

**Müügiarve konsultatsiooni eest**

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved | 100.00 | |
| Konsultatsioonitulu | | 100.00 |

**Laekumine sellelt kliendilt arve tasumiseks**

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Raha ja raha lähendid | 100.00 | |
| Laekumata müügiarved | | 100.00 |

Dokumentidel valisid sa ainult selle, „milline pangakonto“, „milline klient“ ja „milline tulu- või kulukonto“. Kande teine pool tulenes dokumendi liigist.

Täielik loend on juhendis [Mida iga tehing konteerib](/reference/postings/).

## Pearaamat on alati ajakohane

Manager ei salvesta pearaamatu kandeid. Ta arvutab need sinu dokumentidest välja iga kord, kui mõnda arvu näitab. Sellest järeldub kolm kasulikku asja:

- **Eraldi konteerimise sammu ei ole.** Dokument mõjutab aruandeid kohe, kui sa selle salvestad.
- **Muutmine parandab kõik.** Kui muudad vanal arvel summat, kuupäeva või kontot, kajastub muudatus kõigis aruannetes. Midagi ei ole vaja storneerida ega uuesti sisestada.
- **Kustutamine eemaldab dokumendi päriselt.** Kustutatud dokument ei jäta kontodele mingit jälge.

Selle vabaduse pärast on Manageris ka [perioodi lukustamise kuupäev](/accountants/lock-date/): kui periood on lõplik, lukustad selle, et keegi seda kogemata ei muudaks.

## Vaata iga arvu taga olevaid kandeid

Vahekaardil `Summary` on iga saldo link. Klõpsa arvul rea `Accounts receivable` kõrval ja Manager näitab, kes selle raha võlgneb. Klõpsa kliendi saldol ja Manager loetleb arved ja laekumised, millest see koosneb. Klõpsa arvul kulukonto kõrval ja näed kõiki selle konto tehinguid koos veergudega `Debit` ja `Credit`.

Kui mõni arv tundub vale, saad põhjuse teada just nii: klõpsa sellel ja klõpsa edasi, kuni jõuad dokumendini.

## Kontod, mida sa ei pea kunagi ise looma

Mõni konto ilmub iseenesest, kui hakkad mõnda funktsiooni kasutama:

| Kui sa lisad | Lisab Manager konto |
|---|---|
| Panga- või kassakonto | `Cash & cash equivalents` |
| Kliendi | `Accounts receivable` |
| Tarnija | `Accounts payable` |
| Laoartikli | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Töötaja | `Employee clearing account` |
| Põhivara | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Käibemaksu koodi | `Tax payable` |

Igaüks neist on bilansis üksainus rida, mis võtab kokku palju väiksemaid saldosid. `Accounts receivable` on kõigi klientide võlgade kogusumma; iga kliendi summa on vahekaardil `Customers`. Raamatupidajad nimetavad neid **kontrollkontodeks**. Neid võib ümber nimetada ja jagada, kuid neid ei saa kustutada, kuni funktsioon on kasutusel. Loe lähemalt juhendist [Kontrollkontod](/accountants/control-accounts/).

Tulu- ja kulukontod kujundad sa ise. Vaata [Kontoplaan](/accountants/chart-of-accounts/).

## Kui Manager ei tea, kuhu midagi panna

Kui salvestad rea kontot valimata, läheb summa kontole nimega `Suspense`. See ilmub vahekaardile `Summary` ainult siis, kui sellel on midagi. Suhtu sellesse nagu tegemata tööde nimekirja: klõpsa saldol, ava iga tehing ja vali õige konto. Korras raamatupidamises ei ole kontol `Suspense` saldot. Vaata [Selgitamata summade konto](/accountants/suspense/).
