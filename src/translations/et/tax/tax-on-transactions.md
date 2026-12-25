---
title: "Maks tehingutel"
description: "Käibemaksu koodi panemine reale, summad koos maksuga ja ilma maksuta ning mille poolest märkeruut eri dokumentidel erineb."
sourceHash: "faf4d62d41a2"
---
Kui sul on vähemalt üks [käibemaksu kood](/tax/tax-codes/), ilmub tehingute ridadele veerg `Tax Code`. Vali real kood ja Manager arvutab selle rea maksu.

## Maksuga või maksuta

Hinna võib esitada **ilma** maksuta („100 pluss maks“) või **koos** maksuga („110 koos maksuga“). Sa ütled Managerile, kumba liiki arvu sa tipid.

<div data-widget="tax"></div>

Arvutus summa 110 ja määra 10% korral:

| Sa tipid | Tähendus | Maks | Neto | Kokku |
|---|---|--:|--:|--:|
| 110, ilma maksuta | 110 enne maksu | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, koos maksuga | 110 koos maksuga | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Maks arvutatakse ja ümardatakse iga rea kohta eraldi.

## Märkeruut on eri dokumentidel erinev

Siin eksitakse sageli.

| Dokument | Summasid käsitletakse | Selle muutmiseks märgi |
|---|---|---|
| Hinnapakkumised, müügitellimused ja müügiarved; müügi-kreeditarved | **Ilma** maksuta | `Amounts are tax inclusive` |
| Ostukalkulatsioonid, ostutellimused ja ostuarved; ostu-kreeditarved | **Ilma** maksuta | `Amounts are tax inclusive` |
| Kuluaruanded (Manageris „Majanduskulude võlg“) | **Ilma** maksuta | `Amounts are tax inclusive` |
| Laekumised ja tasumised | **Koos** maksuga | `Amounts are tax exclusive` |
| Pearaamatu kanded | **Koos** maksuga, alati | – |

Põhjendus: arve pannakse tavaliselt kokku maksuta hindadest. Laekumine või tasumine lähtub summast, mis pangas tegelikult liikus, ja see sisaldab maksu.

Kui töötad alati ühel viisil, määra märkeruut selle vahekaardi nupuga `Form Defaults`.

::: warning Artiklite hindu ei teisendata
Laoartikli või teenuste artikli juurde salvestatud müügihind või ostuhind täidetakse sellisena, nagu see on. Märkeruudu märkimine või tühjendamine seda ümber ei arvuta. Otsusta, kas sinu artiklite hinnad sisaldavad maksu, ja sea märkeruut sellele vastavaks.
:::

## Mida kirjendatakse

Netosumma läheb real olevale kontole. Maks läheb käibemaksu koodi kontole, tavaliselt on see `Tax payable`.

Müük summas 100 pluss 10% maksu:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved | 110.00 | |
| Müük | | 100.00 |
| Käibemaksu võlg | | 10.00 |

Ost summas 100 pluss 10% maksu:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Remont ja hooldus | 100.00 | |
| Käibemaksu võlg | 10.00 | |
| Maksmata ostuarved | | 110.00 |

Pärast mõlemat on konto `Tax payable` saldo null: said klientidelt 10 ja maksid tarnijatele 10.

## Read, millel ei tohiks käibemaksu koodi kasutada

- **Arve tasumine.** Laekumise või tasumise real, mis läheb kontole `Accounts receivable` või `Accounts payable`, käibemaksu koodi ei ole. Maks arvestati juba arvel.
- **Raha, mis ei ole müük ega ost:** ümberkanded, laenud, omaniku raha, palgad.
- **Maksuhaldurile tasumine.** See on tasumine kontole `Tax payable` ilma käibemaksu koodita.
- **Ostud, mille maksu sa tagasi küsida ei saa.** Sisesta täissumma ilma käibemaksu koodita, nii et maks saab kulu osaks.

## Osaliselt isiklikud kulud

Kui osa ostust on omaniku isiklikuks tarbeks, ei saa selle osa maksu tavaliselt tagasi küsida. Jaga ost kaheks reaks: ettevõtluse osa koos käibemaksu koodiga ning isiklik osa koos oma maksuga, ilma käibemaksu koodita ja kirjendatuna omanikule.

::: example Kütus 110 eest koos 10% maksuga, millest pool on isiklik
Sisestatud tasumisena, kus summad sisaldavad maksu:

| Rida | Konto | Summa | Käibemaksu kood |
|---|---|--:|---|
| Ettevõtluse osa | Liiklusvahendite kulud | 55.00 | GST 10% |
| Isiklik osa | Omaniku kapitalikonto, väljamaksena omanikule | 55.00 | Puudub |

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Liiklusvahendite kulud | 50.00 | |
| Käibemaksu võlg | 5.00 | |
| Kapitalikontod (omanik) | 55.00 | |
| Raha ja raha lähendid | | 110.00 |

Maksust 10 küsitakse tagasi ainult 5 ja maksuaruanded näitavad ostu summas 50.
:::

Sama jaotus toimib ka ostuarvel või kuluaruandel. Küsi oma raamatupidajalt, kui suur osa on lubatud.

## Maks pearaamatu kannetel

Kui pearaamatu kande rida peab ilmuma maksuaruannetesse, anna sellele käibemaksu kood. Summat käsitletakse maksu sisaldavana ja Manager eraldab maksu sellest välja. Valikuga `For tax purposes, this is` ütled, kas see loetakse müügiks või ostuks.

## Eri määrad ühel dokumendil

Igal real on oma käibemaksu kood, nii et ühel arvel võivad koos olla standardmäära, vähendatud määra ja nullmääraga read.

## Maksuveerg trükitud dokumentidel

Iga rea maksu trükkimiseks märgi dokumendil `Show tax amount column`. Iga käibemaksu koodi kogusummad trükitakse dokumendi alaossa.

## Kassapõhine maksuarvestus

Kui deklareerid maksu siis, kui sulle makstakse, mitte siis, kui arve esitad, sisestad kõik ikka samamoodi. Vali maksuaruannetes välja `Accounting method` väärtuseks `Cash basis`. Vaata [Maksuaruanded](/tax/tax-reports/).
