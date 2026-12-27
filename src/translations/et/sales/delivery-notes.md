---
title: "Saatelehed"
description: "Kirjenda kauba lahkumine sinu ruumidest arve esitamisest eraldi."
sourceHash: "e7ca13e9f2eb"
---
Saateleht loetleb kliendile üle antud kaubad. Sellel on kogused, kuid mitte hindu. Saateleht liigub koos kaubaga ja klient allkirjastab selle.

Manageris muudab saateleht ainult laokoguseid. Raamatupidamiskontosid ei puuduta see kunagi.

## Kas mul on saatelehti vaja?

| Sinu olukord | Kas kasutada saatelehti? |
|---|---|
| Müüd teenuseid | Ei |
| Kaup lahkub arve esitamise ajal või peaaegu samal ajal | Ei. Märgi selle asemel arvetel ruut `Also acts as delivery note` |
| Saadad kauba enne või pärast arve esitamist ja pead teadma, mis on veel tarnimata | Jah |
| Sul on mitu ladu ja pead kirja panema, millisest laost kaup lahkus | Jah |

::: warning Kui müüd laoartikleid, vali üks kahest
Laoartiklite arve ei võta Manageris kaupa iseenesest riiulilt maha. See paneb kirja, et võlgned kliendile kauba (`Qty to deliver`). Kaup lahkub veerust `Qty on hand` siis, kui sisestad saatelehe või kui arvel on märgitud ruut `Also acts as delivery note`.

Kui sa ei tee kumbagi, ei vähene `Qty on hand` kunagi. Kui sa saatelehti ei soovi, märgi müügiarvete jaoks ruut `Also acts as delivery note` vormis `Form Defaults`, nii et see oleks igal uuel arvel sees.
:::

## Saatelehe koostamine

Lülita sisse vahekaart `Delivery Notes`. Tavaliselt alustatakse arvest või müügitellimusest: ava see ja vali `Copy to` → `New Delivery Note`.

| Väli | Mida sisestada |
|---|---|
| `Delivery date` | Millal kaup lahkus |
| `Reference` | Saatelehe number |
| `From` | Lao asukoht, kust kaup lahkus |
| `To` | Klient |
| `Order number`, `Invoice number` | Seosed müügitellimuse ja müügiarvega |
| `Delivery address` | Kliendi andmetest |
| Read | `Item`, `Description`, `Qty` |

Mida vormi kohta tasub teada:

- `Delivery address` täidetakse ainult siis, kui kliendi andmetes on väli `Delivery address` täidetud. Manager ei võta selle asemel arveaadressi, nii et kui väli on tühi, trüki aadress ise.
- Saateleht võtab kauba ühest lao asukohast. Kui kaup lahkub kahest asukohast, on vaja kahte saatelehte.
- Seos müügitellimusega on see, mille põhjal Manager vabastab tellimuse koguse `Qty reserved` ja leiab selle veeru `Status` väärtuse. `Copy to` täidab seosed sinu eest. Kui koostad saatelehe nullist, vali tellimus ja arve ise.
- `Custom title` annab dokumendile teise nime, näiteks „Pakkeleht“.
- Kliendilt tagasi tulev kaup: sisesta [kreeditarve](/sales/credit-notes/) juurde saateleht, millel `Qty` on negatiivne, välja arvatud juhul, kui kreeditarvel on märgitud ruut `Also acts as delivery note`.

## Mida see teeb

Iga saatelehel oleva laoartikli puhul:

- `Qty on hand` väheneb.
- `Qty to deliver` väheneb, kui kliendile on kauba kohta juba arve esitatud.
- `Qty to invoice` suureneb, kui ei ole. See väheneb uuesti, kui esitad kliendile arve.

`Qty owned` (omanduses olev kogus) ei muutu: omandiõigus läheb kliendile üle arvega, mitte tarnega. Seda selgitab näide, millega saad ise katsetada, juhendis [Kogused, mida Manager jälgib](/inventory/quantities/).

## Kuidas näha, mis on veel tarnimata

- Vahekaart `Customers`, veerg `Qty to deliver`: klõpsa arvul, et näha artikleid.
- Vahekaart `Inventory Items`, veerg `Qty to deliver`: klõpsa arvul, et näha kliente.
- Vahekaart `Sales Orders`, veerg `Qty reserved`: kaup tellimustel, mille kohta ei ole arvet esitatud ega kaupa tarnitud.

## Kuidas näha, mille kohta on arve veel esitamata

Kaup, mille tarnisid enne arve esitamist, ununeb kergesti. Manager hoiab selle silme ees:

- Vahekaart `Customers`, veerg `Qty to invoice`: klõpsa arvul, et näha artikleid.
- Vahekaart `Inventory Items`, veerg `Qty to invoice`: klõpsa arvul, et näha kliente.
