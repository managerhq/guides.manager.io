---
title: "Dodacie listy"
description: "Zaznamenávajte výdaj tovaru z vašich priestorov oddelene od jeho fakturácie."
sourceHash: "e7ca13e9f2eb"
---
Dodací list obsahuje zoznam tovaru odovzdaného zákazníkovi. Uvádza množstvá, ale žiadne ceny. Ide spolu s tovarom a zákazník ho podpisuje.

V Manageri dodací list mení len množstvá zásob. Vašich účtov sa nikdy nedotkne.

## Potrebujem dodacie listy?

| Vaša situácia | Používať dodacie listy? |
|---|---|
| Predávate služby | Nie |
| Tovar odchádza vtedy, keď fakturujete, alebo približne v tom čase | Nie. Namiesto toho na faktúrach zaškrtnite `Also acts as delivery note` |
| Tovar expedujete pred fakturáciou alebo po nej a potrebujete vedieť, čo ešte treba dodať | Áno |
| Máte viacero skladov a potrebujete evidovať, z ktorého tovar odišiel | Áno |

::: warning Ak predávate skladové položky, vyberte si jednu z dvoch možností
Faktúra na skladové položky sama osebe v Manageri tovar z vašej police neodoberie. Zaznamená, že zákazníkovi dlhujete tovar (`Qty to deliver`). Tovar ubudne z údaja `Qty on hand`, keď zadáte dodací list alebo keď je na faktúre zaškrtnuté `Also acts as delivery note`.

Ak neurobíte ani jedno, údaj `Qty on hand` nikdy neklesne. Ak dodacie listy nechcete, zaškrtnite `Also acts as delivery note` v časti `Form Defaults` pre predajné faktúry, aby bola táto možnosť zapnutá na každej novej faktúre.
:::

## Vytvorenie dodacieho listu

Zapnite kartu `Delivery Notes`. Zvyčajne sa postupuje z faktúry alebo z predajnej objednávky: otvorte ju a zvoľte `Copy to` → `New Delivery Note`.

| Pole | Čo zadať |
|---|---|
| `Delivery date` | Kedy tovar odišiel |
| `Reference` | Číslo dodacieho listu |
| `From` | Sklad, z ktorého tovar odišiel |
| `To` | Zákazník |
| `Order number`, `Invoice number` | Prepojenia na predajnú objednávku a predajnú faktúru |
| `Delivery address` | Zo záznamu zákazníka |
| Riadky | `Item`, `Description`, `Qty` |

Čo je dobré vedieť o formulári:

- Pole `Delivery address` sa vyplní, len ak má zákazník vo svojom zázname vyplnené pole `Delivery address`. Manager ako náhradu nepoužije fakturačnú adresu, takže ak je pole prázdne, adresu napíšte.
- Dodací list odoberá tovar z jedného skladu. Tovar odchádzajúci z dvoch skladov potrebuje dva dodacie listy.
- Práve vďaka prepojeniu na predajnú objednávku dokáže Manager uvoľniť `Qty reserved` objednávky a určiť jej `Status`. `Copy to` vyplní prepojenia za vás. Ak dodací list píšete od začiatku, vyberte objednávku a faktúru sami.
- `Custom title` doklad premenuje, napríklad na „Baliaci list“.
- Tovar vrátený zákazníkom: k [dobropisu](/sales/credit-notes/) zadajte dodací list so záporným údajom v poli `Qty`, pokiaľ na dobropise nie je zaškrtnuté `Also acts as delivery note`.

## Čo dodací list urobí

Pri každej skladovej položke na dodacom liste:

- `Qty on hand` klesne.
- `Qty to deliver` klesne, ak už bol tovar zákazníkovi vyfakturovaný.
- `Qty to invoice` stúpne, ak nebol. Opäť klesne, keď mu tovar vyfakturujete.

`Qty owned` sa nemení: vlastníctvo prechádza na zákazníka faktúrou, nie dodaním. Vysvetľuje to príklad, ktorý si môžete sami vyskúšať, v návode [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

## Ako zistiť, čo ešte treba dodať

- Karta `Customers`, stĺpec `Qty to deliver`: kliknutím na číslo zobrazíte položky.
- Karta `Inventory Items`, stĺpec `Qty to deliver`: kliknutím na číslo zobrazíte zákazníkov.
- Karta `Sales Orders`, stĺpec `Qty reserved`: tovar na objednávkach, ktorý nebol vyfakturovaný ani dodaný.

## Ako zistiť, čo ešte treba vyfakturovať

Na tovar, ktorý ste dodali pred fakturáciou, sa ľahko zabudne. Manager ho drží na očiach:

- Karta `Customers`, stĺpec `Qty to invoice`: kliknutím na číslo zobrazíte položky.
- Karta `Inventory Items`, stĺpec `Qty to invoice`: kliknutím na číslo zobrazíte zákazníkov.
