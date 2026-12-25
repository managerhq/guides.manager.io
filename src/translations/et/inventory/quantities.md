---
title: "Kogused, mida Manager jälgib"
navTitle: "Koguste liigid"
description: "Kaupa laos, Kogus laos, Kogus saatmiseks, Kogus saada, Reserveeritud hulk ja teised. Mida igaüks tähendab, mis seda muudab, ning simulaator, millega järele proovida."
sourceHash: "7a78d14c9cc2"
---
Enamik laosüsteeme hoiab iga artikli kohta ühte arvu: kui palju seda on. Manager hoiab mitut, sest küsimusele „kui palju meil on?“ on rohkem kui üks aus vastus.

Oletame, et esitasid eile kliendile arve 10 tooli eest ja toolid on ikka veel sinu laos kullerit ootamas. Mitu tooli sul on? Kümme seisab seal. Ükski neist ei ole sinu oma. Manager näitab mõlemat tõsiasja.

## Kaks küsimust

**Kellele see kuulub?** Omand muutub **arvetega**. Ostuarve teeb kauba sinu omaks. Müügiarve teeb selle kliendi omaks. Sinu raamatupidamise jaoks loeb omand: laovarude väärtus bilansis on selle väärtus, mis sulle kuulub.

**Kus see on?** Asukoht muutub **kauba sissetulekute ja saatelehtedega**. Kauba sissetulek paneb kauba sinu riiulile. Saateleht võtab selle sealt ära. Neil dokumentidel ei ole rahasummasid ja need ei puuduta kunagi sinu kontosid.

Nende kahe küsimuse vahe annab veel kaks arvu: kaup, mis kuulub sulle, aga ei ole veel saabunud, ja kaup sinu riiulil, mis ei ole enam sinu oma.

## Koguseveerud

Nende kuvamiseks klõpsa vahekaardil `Inventory Items` nuppu `Edit columns`.

| Veerg | Tähendus | Kuidas see arvutatakse |
|---|---|---|
| `Qty on hand` | Füüsiliselt sinu valduses | Vastuvõetud kaup miinus väljastatud kaup |
| `Qty to receive` | Sulle on arve esitatud, aga kaup ei ole saabunud | Ostuarved miinus kauba sissetulekud |
| `Qty to deliver` | Oled arve esitanud, aga ei ole kaupa üle andnud | Müügiarved miinus saatelehed |
| `Qty owned` | See, mis kuulub sulle | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Lubatud müügitellimustega, mille kohta ei ole veel arvet esitatud ega kaupa väljastatud | Müügitellimustest |
| `Qty available` | See, mida saaksid veel uuele kliendile lubada | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Ostutellimustel, mille kohta ei ole veel arvet saadud ega kaupa vastu võetud | Ostutellimustest |
| `Qty to be available` | See, mida saad müüa, kui kõik teel olev on saabunud | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Laoseis, mida soovid hoida | Artiklile määratud nõutav miinimumkogus |
| `Qty to order` | Kui palju osta, et jõuda tagasi soovitud tasemele | `Qty desired` − `Qty to be available`, kui see on nullist suurem |

Jäta meelde see (Manageri eestikeelsed nimed on peaaegu ühesugused: „Kogus laos“ on omanduses olev kogus, „Kaupa laos“ füüsiliselt laos olev kogus):

**Kogus laos (omanduses) = Kaupa laos (füüsiliselt laos) + Kogus saada − Kogus saatmiseks**

## Proovi järele

Kirjenda ühe artikli dokumente ja jälgi arve.

Näide algab nelja dokumendi ja nelja kogusega, mis on kõige olulisemad. Klõpsa ostuarvel, kauba sissetulekul, müügiarvel ja saatelehel ning proovi neid siis vales järjekorras: väljasta kaup enne arve esitamist või esita arve enne kauba saabumist.

Kui see on selge, kasuta näite ülaosas olevat nuppu „+ Lisa“, et võtta kasutusele arved, mis liigutavad kaupa ühe sammuga, seejärel tellimused ja siis juurdetellimine.

<div data-widget="inventory-qty"></div>

## Mida iga dokument muudab

`q` on real olev kogus. Kriips tähendab, et midagi ei muutu.

| Dokument | Omanduses | Füüsiliselt laos | Saada | Saatmiseks | Reserveeritud | Tellimisel |
|---|---|---|---|---|---|---|
| Ostutellimus | – | – | – | – | – | +q |
| Ostuarve | +q | – | +q | – | – | −q, kui on tellimusega seotud |
| Ostuarve, millel on märgitud `Also acts as goods receipt` | +q | +q | – | – | – | −q, kui on seotud |
| Kauba sissetulek | – | +q | −q | – | – | −q, kui on seotud ja arvet ei ole veel saadud |
| Ostu-kreeditarve (tagastus tarnijale) | −q | – | −q | – | – | – |
| Ostu-kreeditarve, millel on märgitud `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Müügitellimus | – | – | – | – | +q | – |
| Müügiarve | −q | – | – | +q | −q, kui on tellimusega seotud | – |
| Müügiarve, millel on märgitud `Also acts as delivery note` | −q | −q | – | – | −q, kui on seotud | – |
| Saateleht | – | −q | – | −q | −q, kui on seotud ja arvet ei ole veel esitatud | – |
| Müügi-kreeditarve (tagastus kliendilt) | +q | – | – | −q | – | – |
| Müügi-kreeditarve, millel on märgitud `Also acts as delivery note` | +q | +q | – | – | – | – |
| Laekumine, mille real on artikkel (sularahamüük) | −q | −q | – | – | – | – |
| Tasumine või kuluaruanne (Manageris „Majanduskulude võlg“), millel on artikkel (sularahaost) | +q | +q | – | – | – | – |
| Lao mahakandmine | −q | −q | – | – | – | – |
| Laoartikli ümberkanne | – | −q ühes asukohas, +q teises | – | – | – | – |
| Tootmistellimus | Valmistoode +, materjalid − | Sama | – | – | – | – |

Sularahamüügid ja sularahaostud liigutavad kauba kohe: etappi „saatmiseks“ ei ole, kui klient lahkub koos kaubaga.

### Kuidas tellimused vabanevad

Tellimuse rida lakkab olemast reserveeritud või tellimisel kohe, kui selle kohta on **kas** arve esitatud **või** kaup üle antud, olenevalt sellest, kumb toimub enne. Sealtpeale jälgitakse kogust veerus `Qty to deliver` või `Qty to receive` või on see lihtsalt läinud.

Selleks et see toimiks, peab arve või saateleht olema tellimusega seotud. See on seotud, kui lood selle tellimusest nupuga `Copy to` või valid tellimuse selle vormil.

## Märkeruut, mis otsustab kõik

Müügiarvel: `Also acts as delivery note`.
Ostuarvel: `Also acts as goods receipt`.

| | Ruut märgitud | Ruut märkimata |
|---|---|---|
| Müügiarve | Kaup lahkub veerust `Qty on hand` kohe | Kaup jääb füüsiliselt lattu ja on näha veerus `Qty to deliver`, kuni sisestad saatelehe |
| Ostuarve | Kaup lisatakse veergu `Qty on hand` kohe | Kaup on näha veerus `Qty to receive`, kuni sisestad kauba sissetuleku |

See on iga dokumendi valik, mitte ettevõtte või artikli seade. Manager ei vaata, kas vahekaardid `Delivery Notes` või `Goods Receipts` on sisse lülitatud.

::: warning Kõige tavalisem laoarvestuse viga
Kui sa ei märgi kunagi ruutu ega sisesta kunagi saatelehti ega kauba sissetulekuid, jääb `Qty on hand` (füüsiliselt laos olev kogus) sinna, kust see algas, samal ajal kui `Qty to deliver` ja `Qty to receive` kasvavad piiramatult. `Qty owned` (omanduses olev kogus) on ikkagi õige.

Otsusta, kumba moodi sa töötad, ja määra see siis `Form Defaults` all:

- **Kaup liigub koos arvega:** märgi mõlemad ruudud müügiarvete ja ostuarvete `Form Defaults` all.
- **Kaup liigub eraldi:** jäta ruudud märkimata ja kasuta vahekaarte `Delivery Notes` ja `Goods Receipts`.
:::

## Läbitöötatud näide

Müüd toole. Laos ei ole midagi.

| Samm | Dokument | Füüsiliselt laos | Saada | Saatmiseks | Omanduses | Reserveeritud | Tellimisel |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Ostutellimus 20 toolile | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Ostuarve 20 toolile, tellimusega seotud | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Kauba sissetulek 20 toolile | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Müügitellimus 8 toolile | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Müügiarve 8 toolile, tellimusega seotud | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Saateleht 8 toolile | 12 | 0 | 0 | 12 | 0 | 0 |

Pärast 4. sammu on `Qty available` 12: kakskümmend riiulil, kaheksa lubatud. Pärast 5. sammu on see ikka 12: kakskümmend riiulil, kaheksa kuulub kliendile.

## Süvitsi vaatamine

Iga kogus on link.

| Klõpsa | Et näha |
|---|---|
| `Qty on hand` | Kogust igas lao asukohas, seejärel tehinguid |
| `Qty owned` | Artikli iga tehingut koos jooksva kogusummaga |
| `Qty to deliver` | Millised kliendid ootavad |
| `Qty to receive` | Millised tarnijad ei ole veel kaupa tarninud |
| `Qty reserved` | Müügitellimusi |
| `Qty on order` | Ostutellimusi |

## Juurdetellimine

Märgi artiklil `Reorder point` ja sisesta `Qty desired`. Lisa loendisse veerg `Qty to order`. Sordi selle järgi ja sul on ostunimekiri, mis juba arvestab teel olevat ja juba lubatud kaupa.

## Negatiivne „Kaupa laos“

Manager lubab veerul `Qty on hand` (füüsiliselt laos olev kogus) langeda alla nulli ja näitab seda punasega. See tähendab, et sinu sisestatu põhjal on kaupa lahkunud rohkem kui saabunud. Tavalised põhjused: sisestamata jäänud kauba sissetulek, pärast müüki sisestatud ost või ostuarve, millel ei ole märgitud `Also acts as goods receipt`. Vaata [Laoarvestuse probleemid](/inventory/troubleshooting/).
