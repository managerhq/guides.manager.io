---
title: "Odobrenja i povrati novca"
description: "Smanjite ono što kupac duguje zbog povrata robe, pogrešaka ili popusta i vratite novac."
sourceHash: "d6652e82c708"
---
Odobrenje je suprotnost računu. Smanjuje ono što vam kupac duguje i za isti iznos smanjuje vaš prihod. Koristite ga kada:

- kupac vrati robu,
- ste zaračunali previše,
- nakon fakturiranja dogovorite popust, ili
- račun nije trebao biti izdan, a kupac ga već ima.

Uključite `Credit Notes` klikom na `Customize`.

## Izrada odobrenja

Najbrži je način iz računa: otvorite ga, `Copy to` → `New Credit Note`. Manager kopira kupca i retke te povezuje odobrenje s računom. Uklonite retke koji se ne odobravaju i prilagodite količine ili cijene.

Ili kliknite `New Credit Note` na kartici `Credit Notes`.

| Polje | Što unijeti |
|---|---|
| `Issue date` | Datum odobrenja |
| `Reference` | Broj odobrenja |
| `Customer` | Kome se odobrava |
| `Sales Invoice` | Račun na koji se odnosi. Ostavite `Automatic` kako bi Manager odobrenje primijenio na najstarije račune kupca |
| Retci | Što se odobrava: isti artikl ili konto, količina i cijena kao na računu |
| `Amounts are tax inclusive` | Kao na računu |
| `Also acts as delivery note` | Za vraćene artikle: roba se ovim odobrenjem vraća na zalihu |

Količine i iznose unesite kao pozitivne brojeve. Odobrenje samo po sebi već znači „minus”.

::: tip Sniženje cijene bez povrata robe
Ako odobravate popust na artikl, a kupac zadržava robu, ostavite `Qty` prazno u toj stavci, a iznos sniženja unesite u polje `Unit price`. Bez količine odobrenje smanjuje prihod, a zalihe ne dira.
:::

Ako koristite otpremnice i ne označite `Also acts as delivery note`, povrat robe evidentirajte [otpremnicom](/sales/delivery-notes/) s negativnom vrijednošću u polju `Qty`.

## Što odobrenje čini

Odobrenje na 200 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Prodaja | 200.00 | |
| Obveze za porez na dodanu vrijednost | 20.00 | |
| Potraživanja od kupaca (kupac) | | 220.00 |

- Ako je račun neplaćen, njegov se preostali dug smanjuje za 220.
- Ako je račun već plaćen, kupac sada ima pretplatu od 220. Njegov status postaje `Overpaid`.

Kod artikala se vraćena roba vraća na konto `Inventory on hand`, a trošak prodaje se stornira.

## Povrat novca

Ako kupac ima pretplatu i želi povrat novca umjesto da je čuva za sljedeći put, evidentirajte isplatnicu:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, pa odaberite kupca.
3. Redak: `Account` `Accounts receivable`, zatim kupac. Iznos: iznos povrata.
4. `Create`.

Saldo kupca vraća se na nulu. Iznos unesite kao pozitivan broj. Ako se povrat odnosi na jedan račun, odaberite ga u polju `Invoice`; inače ostavite `Automatic`.

::: warning Isplatnica samo pomiče novac
Isplatnica povrata na konto `Accounts receivable` ne smanjuje vaš prihod ni porez i ne vraća robu na zalihu. To čini odobrenje. Ako kupcu pripada povrat zbog vraćene robe ili previše zaračunatog iznosa, najprije izdajte odobrenje, a zatim isplatite pretplatu koja njime nastane.
:::

## Povrat novca za gotovinsku prodaju

Prodaja evidentirana uplatnicom, bez računa, nikada nije prošla kroz `Accounts receivable`, pa odobrenje nema što smanjiti. Stornirajte prodaju onako kako je bila evidentirana: uplatnicom, s negativnim brojevima.

1. Otvorite izvornu uplatnicu i kliknite `Clone` ili započnite novu naredbom `New Receipt`.
2. Zadržite po jedan redak za sve što se vraća, s istim poljem `Item` ili `Account` i istim poljem `Tax Code` kao kod prodaje.
3. Za robu koja se vraća unesite negativan `Qty`. Ako stupca `Qty` nema, označite `Column` → `Qty`. Za sniženje bez povrata robe ostavite `Qty` prazno i unesite iznos kao negativan broj.
4. `Create`. Uplatnica ima negativan ukupni iznos: novac odlazi s bankovnog računa, a prihod i porez se smanjuju.

::: warning Prodaju artikala nemojte vraćati isplatnicom
Na isplatnici artikl znači da ga kupujete. Povrat unesen na taj način tretira se kao nabava: ne stornira prodaju ni njezin trošak, a mijenja prosječnu nabavnu cijenu artikla. Uplatnica s negativnom količinom tretira se kao prodaja u suprotnom smjeru. Roba se vraća na konto `Inventory on hand`, a trošak prodaje se stornira.
:::

Ako je gotovinski kupac unesen i kao kupac te bi umjesto povrata novca radije imao pretplatu na svojem saldu, možete umjesto toga izdati odobrenje.

## Što koristiti

| Situacija | Što učiniti |
|---|---|
| Račun sadrži pogrešku i nije poslan | Uredite račun |
| Račun je poslan i dio treba stornirati | Odobrenje za taj dio |
| Račun je poslan i u cijelosti je pogrešan | Odobrenje na cijeli iznos, zatim novi, ispravan račun |
| Vraća se novac za gotovinsku prodaju bez računa | Negativna uplatnica. Pogledajte [Povrat novca za gotovinsku prodaju](#refunding-a-cash-sale) |
| Kupac je greškom platio previše | Bez odobrenja. Preplaćeni iznos već je pretplata. Vratite ga isplatnicom ili ga ostavite za sljedeći račun |
| Kupac nikada neće platiti | Odobrenje ako vam porezni propisi dopuštaju povrat poreza; inače [temeljnica](/accountants/journal-entries/) za otpis nenaplativog potraživanja |
