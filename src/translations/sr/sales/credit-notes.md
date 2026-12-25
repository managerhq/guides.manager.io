---
title: "Knjižna odobrenja i povraćaj novca"
description: "Smanjite dug kupca zbog povraćaja robe, grešaka ili popusta i vratite mu novac."
sourceHash: "d6652e82c708"
---
Knjižno odobrenje je suprotno od fakture. Ono smanjuje iznos koji vam kupac duguje i za isti iznos smanjuje vaš prihod. Koristite ga kada:

- kupac vraća robu,
- ste naplatili previše,
- se posle fakturisanja dogovorite o popustu, ili
- faktura nije ni trebalo da bude izdata, a kupac ju je već dobio.

Uključite tab `Credit Notes` pomoću opcije `Customize`.

## Kreiranje knjižnog odobrenja

Najbrži način je iz fakture: otvorite je, pa `Copy to` → `New Credit Note`. Manager kopira kupca i redove i povezuje knjižno odobrenje sa fakturom. Uklonite redove koji se ne odobravaju i prilagodite količine ili cene.

Ili kliknite na `New Credit Note` na tabu `Credit Notes`.

| Polje | Šta se unosi |
|---|---|
| `Issue date` | Datum odobrenja |
| `Reference` | Broj knjižnog odobrenja |
| `Customer` | Kome se odobrava |
| `Sales Invoice` | Faktura na koju se odnosi. Ostavite da piše `Automatic` ako želite da Manager odobrenje rasporedi na najstarije fakture kupca |
| Redovi | Šta se odobrava: isti artikal ili konto, količina i cena kao na fakturi |
| `Amounts are tax inclusive` | Kao na fakturi |
| `Also acts as delivery note` | Za vraćene stavke zaliha: roba se ovim knjižnim odobrenjem vraća na zalihe |

Količine i iznose unosite kao pozitivne brojeve. Knjižno odobrenje samo po sebi već znači „minus“.

::: tip Sniženje cene bez povraćaja robe
Ako odobravate niži iznos za stavku zaliha, a kupac zadržava robu, u tom redu ostavite polje `Qty` prazno, a iznos sniženja unesite u polje `Unit price`. Bez količine knjižno odobrenje smanjuje prihod, a zalihe ne dira.
:::

Ako koristite otpremnice, a ne označite opciju `Also acts as delivery note`, povraćaj robe evidentirajte [otpremnicom](/sales/delivery-notes/) sa negativnom vrednošću u polju `Qty`.

## Šta se knjiži

Knjižno odobrenje na 200 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Prodaja - učinaka | 200.00 | |
| Porez za plaćanje | 20.00 | |
| Računi Potraživanja (kupac) | | 220.00 |

- Ako faktura nije plaćena, njen preostali dug se smanjuje za 220.
- Ako je faktura već plaćena, kupac sada na svom računu ima preplatu od 220. Njegov status postaje `Overpaid` (to znači „preplaćeno“, a ne pretplatu).

Kod stavki zaliha vraćena roba se vraća na konto `Inventory on hand`, a trošak prodate robe se stornira.

## Vraćanje novca

Ako kupac ima preplatu i želi povraćaj novca umesto da je čuva za sledeći put, evidentirajte isplatu:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, pa izaberite kupca.
3. Red: `Account` `Accounts receivable`, zatim kupac. Iznos: iznos koji vraćate.
4. `Create`.

Saldo kupca se vraća na nulu. Iznos unesite kao pozitivan broj. Ako se povraćaj odnosi na jednu fakturu, izaberite je u polju `Invoice`; u suprotnom ostavite `Automatic`.

::: warning Isplata samo premešta novac
Isplata povraćaja na konto `Accounts receivable` ne smanjuje vaš prihod ni porez i ne vraća robu na zalihe. To radi knjižno odobrenje. Ako kupcu dugujete povraćaj zbog vraćene robe ili previše naplaćenog iznosa, prvo izdajte knjižno odobrenje, a zatim isplatite preplatu koja iz njega nastane.
:::

## Povraćaj novca za gotovinsku prodaju

Prodaja evidentirana uplatom, bez fakture, nikada nije prošla kroz konto `Accounts receivable`, pa knjižno odobrenje nema šta da smanji. Stornirajte prodaju onako kako je i evidentirana: uplatom, sa negativnim brojevima.

1. Otvorite prvobitnu uplatu i kliknite na `Clone`, ili započnite novu preko `New Receipt`.
2. Zadržite po jedan red za sve ono za šta vraćate novac, sa istim poljem `Item` ili `Account` i istim poljem `Tax Code` kao kod prodaje.
3. Za robu koja se vraća unesite negativnu vrednost u polje `Qty`. Ako kolone `Qty` nema, označite `Column` → `Qty`. Za sniženje bez povraćaja robe ostavite polje `Qty` prazno, a iznos unesite kao negativan broj.
4. `Create`. Uplata ima negativan zbir: novac odlazi sa računa u banci, a prihod i porez se smanjuju.

::: warning Ne vraćajte novac za prodate artikle isplatom
Na isplati stavka zaliha znači da je kupujete. Povraćaj unet na taj način tretira se kao nabavka: ne stornira ni prodaju ni njen trošak, a menja prosečnu nabavnu cenu artikla. Uplata sa negativnom količinom tretira se kao prodaja unazad. Roba se vraća na konto `Inventory on hand`, a trošak prodate robe se poništava.
:::

Ako je i onaj ko je kupio za gotovinu unet kao kupac i radije bi imao preplatu na svom računu nego novac nazad, možete umesto toga izdati knjižno odobrenje.

## Šta kada koristiti

| Situacija | Šta da uradite |
|---|---|
| Faktura sadrži grešku i nije poslata | Izmenite fakturu |
| Faktura je poslata i deo treba stornirati | Knjižno odobrenje za taj deo |
| Faktura je poslata i u celini je pogrešna | Knjižno odobrenje na ceo iznos, a zatim nova, ispravna faktura |
| Vraća se novac za gotovinsku prodaju bez fakture | Negativna uplata. Pogledajte [Povraćaj novca za gotovinsku prodaju](#refunding-a-cash-sale) |
| Kupac je greškom platio previše | Bez knjižnog odobrenja. Preplaćeni iznos je već preplata. Vratite ga isplatom ili ga ostavite za sledeću fakturu |
| Kupac nikada neće platiti | Knjižno odobrenje ako vam poreski propisi dozvoljavaju da povratite porez; u suprotnom [nalog za knjiženje](/accountants/journal-entries/) otpisa nenaplativog potraživanja |
