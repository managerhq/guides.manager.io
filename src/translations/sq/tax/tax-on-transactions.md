---
title: "Tatimi në transaksione"
description: "Vendosja e një kodi tatimor në një rresht, shumat me tatim të përfshirë dhe pa tatim, dhe ku ndryshon kutia e zgjedhjes nga një dokument në tjetrin."
sourceHash: "faf4d62d41a2"
---
Sapo të keni të paktën një [kod tatimor](/tax/tax-codes/), në rreshtat e transaksioneve tuaja shfaqet kolona `Tax Code`. Zgjidhni një kod në një rresht dhe Manager e llogarit tatimin për atë rresht.

## Me tatim të përfshirë apo pa tatim

Një çmim mund të jepet **para** tatimit („100 plus tatimi“) ose **me** tatim të përfshirë („110 me tatimin e përfshirë“). Ju i tregoni Manager se cilin lloj numri po shkruani.

<div data-widget="tax"></div>

Llogaritja, për një shumë prej 110 me normë 10%:

| Ju shkruani | Kuptimi | Tatimi | Neto | Totali |
|---|---|--:|--:|--:|
| 110, pa tatim | 110 para tatimit | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, me tatim të përfshirë | 110 bashkë me tatimin | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Tatimi llogaritet dhe rrumbullakohet në çdo rresht.

## Kutia e zgjedhjes është e ndryshme në dokumente të ndryshme

Kjo i ngatërron shumë njerëz.

| Dokumenti | Shumat trajtohen si | Për ta ndryshuar, shënoni |
|---|---|---|
| Ofertat, porositë dhe faturat e shitjeve; notat e kreditimit | **Pa** tatim | `Amounts are tax inclusive` |
| Ofertat, porositë dhe faturat e blerjeve; notat e debitimit | **Pa** tatim | `Amounts are tax inclusive` |
| Kërkesat për rimbursim shpenzimesh | **Pa** tatim | `Amounts are tax inclusive` |
| Arkëtimet dhe pagesat | **Me** tatim të përfshirë | `Amounts are tax exclusive` |
| Regjistrimet kontabël | **Me** tatim të përfshirë, gjithmonë | – |

Arsyeja: një faturë zakonisht ndërtohet nga çmimet para tatimit. Një arkëtim ose pagesë niset nga shuma që ka lëvizur realisht në bankë, e cila e përfshin tatimin.

Nëse punoni gjithmonë në të njëjtën mënyrë, caktojeni kutinë e zgjedhjes te `Form Defaults` për atë skedë.

::: warning Çmimet e artikujve nuk konvertohen
Një çmim shitjeje ose çmim blerjeje i ruajtur në një artikull stoku ose jo-stok plotësohet ashtu siç është. Shënimi i kutisë ose heqja e shenjës nuk e rillogarit atë. Vendosni nëse çmimet e artikujve tuaj e përfshijnë tatimin dhe caktojeni kutinë në përputhje me këtë.
:::

## Çfarë regjistrohet

Shuma neto shkon në llogarinë e rreshtit. Tatimi shkon në llogarinë e kodit tatimor, normalisht `Tax payable`.

Një shitje prej 100 plus 10% tatim:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme | 110.00 | |
| Shitjet | | 100.00 |
| Detyrime tatimore të pagueshme | | 10.00 |

Një blerje prej 100 plus 10% tatim:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shpenzimet e riparimeve dhe mirëmbajtjes | 100.00 | |
| Detyrime tatimore të pagueshme | 10.00 | |
| Llogaritë e pagueshme | | 110.00 |

Pas të dyjave, `Tax payable` është zero: keni mbledhur 10 dhe keni paguar 10.

## Rreshtat ku nuk duhet të përdorni kod tatimor

- **Pagesa e një fature.** Një rresht arkëtimi ose pagese te `Accounts receivable` ose `Accounts payable` nuk ka kod tatimor. Tatimi është trajtuar në faturë.
- **Paratë që nuk janë shitje ose blerje:** transfertat, huatë, paratë e pronarit, pagat.
- **Pagesa ndaj administratës tatimore.** Kjo është një pagesë te `Tax payable` pa kod tatimor.
- **Blerjet për të cilat nuk mund ta zbritni tatimin.** Shkruani shumën e plotë pa kod tatimor, që tatimi të bëhet pjesë e kostos.

## Shpenzimet pjesërisht private

Kur një pjesë e blerjes është për përdorim privat të pronarit, tatimi mbi atë pjesë zakonisht nuk mund të zbritet. Ndajeni blerjen në dy rreshta: pjesa e biznesit me kodin tatimor, dhe pjesa private, bashkë me tatimin e saj, pa kod tatimor dhe e regjistruar te pronari.

::: example Karburant për 110 me 10% tatim të përfshirë, gjysma për përdorim privat
I regjistruar në një pagesë, ku shumat e përfshijnë tatimin:

| Rreshti | Llogaria | Shuma | Kodi tatimor |
|---|---|--:|---|
| Pjesa e biznesit | Shpenzimet e automjeteve | 55.00 | GST 10% |
| Pjesa private | Llogaria e kapitalit të pronarit, si tërheqje | 55.00 | Asnjë |

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shpenzimet e automjeteve | 50.00 | |
| Detyrime tatimore të pagueshme | 5.00 | |
| Llogaritë Kapitale (pronari) | 55.00 | |
| Mjetet monetare dhe ekuivalentët e tyre | | 110.00 |

Nga 10 njësi tatim zbriten vetëm 5, dhe raportet tatimore tregojnë një blerje prej 50.
:::

E njëjta ndarje funksionon edhe në një faturë blerjeje ose në një kërkesë për rimbursim shpenzimesh. Pyeteni kontabilistin tuaj se çfarë pjese lejohet.

## Tatimi në regjistrimet kontabël

Nëse një rresht i një regjistrimi kontabël duhet të shfaqet në raportet tatimore, jepini një kod tatimor. Shuma trajtohet si me tatim të përfshirë dhe Manager e veçon tatimin. Përdorni `For tax purposes, this is` për të treguar nëse ai llogaritet si shitje apo si blerje.

## Norma të ndryshme në një dokument

Çdo rresht ka kodin e vet tatimor, kështu që në një faturë mund të ketë njëkohësisht rreshta me normë standarde, me normë të reduktuar dhe me normë zero.

## Kolona e tatimit në dokumentet e printuara

Shënoni `Show tax amount column` në një dokument për ta printuar tatimin për çdo rresht. Totalet për secilin kod tatimor printohen në fund.

## Tatimi mbi bazën e arkëtimit

Nëse e raportoni tatimin kur paguheni, jo kur faturoni, gjithçka e regjistroni prapë në të njëjtën mënyrë. Zgjidhni `Cash basis` si `Accounting method` në raportet tatimore. Shihni [Raportet tatimore](/tax/tax-reports/).
