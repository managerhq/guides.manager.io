---
title: "Raamatupidamine kümne minutiga"
navTitle: "Raamatupidamine kümne minutiga"
description: "Kogu raamatupidamise idee ühel lehel inimestele, kes pole seda kunagi õppinud. Koos väikese pagariäriga, mida saad ise juhtida."
sourceHash: "d15c51860822"
---
Manageri kasutamiseks ei pea olema raamatupidaja. Küll aga on sul vaja üldist ettekujutust sellest, mida ekraanil olevad arvud tähendavad, sest Manager näitab neid sulle esimesest päevast alates. See leht annab sulle selle ettekujutuse.

## Millele raamatupidamine vastab

Raamatupidamine vastab kahele küsimusele:

1. **Milline on ettevõtte seis praegu?** Mis tal on ja kellel on sellele nõue?
2. **Kuidas tal mingil perioodil läks?** Kas ta teenis rohkem, kui ära kulutas?

Kummalgi küsimusel on oma aruanne. Esimene on **bilanss**. Teine on **kasumiaruanne**. Manageris on mõlemad kõrvuti esimesel ekraanil, mida sa näed, vahekaardil `Summary`.

## Viis liiki kontosid

Kõik, mida sa sisestad, sorditakse **kontodele**. Konto on lihtsalt nimega hunnik, näiteks „raha pangas“ või „rent“. Iga konto kuulub ühte viiest liigist:

| Liik | Mis seal on | Näited | Aruanne |
|---|---|---|---|
| **Varad** | Mis ettevõttel on | Raha pangas, raha, mille kliendid sulle võlgnevad, laovaru, seadmed | Bilanss |
| **Kohustised** | Mida ettevõte teistele võlgneb | Tarnijate tasumata arved, laenud, riigi jaoks kogutud maks | Bilanss |
| **Omakapital** | Mis jääb omanikele | Raha, mille omanikud sisse panid, pluss ettevõttesse jäetud kasum | Bilanss |
| **Tulud** | Mida ettevõte teenis | Müük, saadud intress | Kasumiaruanne |
| **Kulud** | Mida ettevõte selle teenimiseks ära kulutas | Rent, palgad, müüdud kaupade maksumus | Kasumiaruanne |

## Üks reegel

Kõik, mis ettevõttel on, on kusagilt tulnud. Kas keegi laenas selle, omanikud andsid selle või ettevõte teenis selle. Seega kehtib alati:

**Varad = Kohustised + Omakapital**

Seda lauset nimetatakse raamatupidamise põhivõrrandiks. See on põhjus, miks bilanss on „tasakaalus“. See ei ole midagi, mille sa pead ise tõeks tegema: kui iga sündmus on õigesti kirja pandud, ei saa see vale olla.

Kasum kuulub omanikele, seega **kasum on osa omakapitalist**. Kui ettevõte teenib 100, kasvavad tema varad 100 võrra ja sama palju kasvab omakapital. See ongi kahe aruande vaheline seos.

## Iga sündmus puudutab kahte kontot

Kuna võrrand peab kehtima jääma, ei saa miski muutuda ainult ühes kohas. Kui panka laekub raha, on sellel alati põhjus: klient maksis, saadi laenu, omanik lisas raha. Iga sündmuse mõlema poole kirjapanemist nimetatakse **kahekordseks kirjendamiseks**.

Neil kahel poolel on kummalised nimed: **deebet** ja **kreedit**. Esialgu võta neid kui „vasakut poolt“ ja „paremat poolt“. Järgmine juhend, [Deebet ja kreedit](/concepts/debits-and-credits/), selgitab neid põhjalikult.

## Proovi ise: pea pagariäri

Klõpsa allolevatel sündmustel mis tahes järjekorras. Jälgi kahte asja: kannet, mis tehakse, ja kahte tulpa, mis jäävad alati ühepikkuseks.

Näide algab väikeselt, viie sündmusega. Kui see on selge, kasuta näite ülaosas olevat nuppu „+ Lisa“, et tuua sisse kaks aruannet, seejärel maksetähtajaga müük ja laenamine ning siis laovaru.

<div data-widget="ledger"></div>

Mida tasub proovida:

Lihtsas versioonis:

- Klõpsa `Owner puts in 10,000`. Raha on 10,000 ja midagi ei teenitud. **Sissetulev raha ei ole sama mis tulu.**
- Klõpsa `Buy an oven for 3,000`. Tulpade pikkus ei muutu. **Kauakestva asja ostmine ei ole kulu.** See vahetab ühe vara teise vastu.
- Klõpsa `Sell 400 of bread for cash` ja seejärel `Pay 600 rent`. Tulu kasvatab omanike poolt, kulu kahandab seda.

Pärast kahe aruande lisamist korda neid klõpse ja jälgi, millisesse aruandesse iga sündmus jõuab.

Pärast maksetähtajaga müügi ja laenude lisamist:

- Klõpsa `Borrow 5,000 from the bank`. Raha suureneb, kasum mitte. Ka laenamine ei ole tulu.
- Klõpsa `Invoice a café 1,200 for cakes`. Kasum kasvab, kuigi raha ei ole laekunud. **Tulu teenid sa siis, kui müügi teed, mitte siis, kui sulle makstakse.**
- Klõpsa `The café pays 1,200`. Raha suureneb. Kasum ei muutu.
- Klõpsa `Owner takes out 500`. Raha väheneb. Kasum ei muutu. **Raha, mille omanik välja võtab, ei ole kulu.**

Pärast laovaru lisamist:

- Klõpsa `Buy 800 of flour on credit`. Kulu veel ei ole: jahu on vara sinu riiulil.
- Klõpsa `Invoice a café 1,200 for cakes`. Seekord viib müük ka 500 eest koostisaineid riiulilt kulusse, nii et kasum kasvab 700, mitte 1,200 võrra.

::: manager Kuidas see Manageris välja näeb
Selliseid kandeid nagu ülal ei sisesta sa kunagi käsitsi. Sa täidad laekumise, tasumise, müügiarve või ostuarve ja Manager koostab kande. Pagariäri `Cash & cash equivalents`, `Accounts receivable` ja `Accounts payable` on kontod, mille Manager sinu eest loob. Vaata [Kuidas Manager sinu eest raamatupidamist peab](/concepts/documents-not-journals/).
:::

## Sama näide tabelina

Kui eelistad klõpsamisele lugemist, siis siin on üks võimalik tee läbi pagariäri kuu.

| Sündmus | Varad | Kohustised | Omakapital | Senine kasum |
|---|--:|--:|--:|--:|
| Omanik paneb sisse 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pangast laenatakse 5,000 | 15,000 | 5,000 | 10,000 | 0 |
| Ostetakse ahi 3,000 eest | 15,000 | 5,000 | 10,000 | 0 |
| Ostetakse maksetähtajaga 800 eest jahu | 15,800 | 5,800 | 10,000 | 0 |
| Kohvikule esitatakse arve 1,200 (kookide maksumus 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kohvik maksab 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Makstakse renti 600 | 15,900 | 5,800 | 10,100 | 100 |

Igas reas võrduvad varad kohustiste ja omakapitali summaga.

## Mida meeles pidada

- **Bilanss** on foto ühe kuupäeva seisuga. **Kasumiaruanne** on film ühest perioodist.
- Varad = Kohustised + Omakapital, alati.
- Kasum on omakapitali kasv, mille ettevõte ise teenis.
- Raha ja kasum on eri asjad. [Kasum ei ole raha](/concepts/profit-vs-cash/) selgitab, miks.
