---
title: "Knjižna odobrenja i povrat novca"
description: "Umanjite dug kupca zbog povrata robe, grešaka ili popusta i vratite novac."
sourceHash: "d6652e82c708"
---
Knjižno odobrenje je suprotno od fakture. Ono umanjuje iznos koji vam kupac duguje i za isti iznos umanjuje vaš prihod. Koristite ga kada:

- kupac vraća robu,
- ste zaračunali previše,
- nakon fakturisanja dogovorite popust, ili
- fakturu nije trebalo izdati, a kupac ju je već dobio.

Karticu `Credit Notes` uključite pomoću opcije `Customize`.

## Kreiranje knjižnog odobrenja

Najbrži način je iz fakture: otvorite je, pa `Copy to` → `New Credit Note`. Manager kopira kupca i redove i povezuje knjižno odobrenje s fakturom. Uklonite redove koji se ne odobravaju i prilagodite količine ili cijene.

Ili kliknite na `New Credit Note` u kartici `Credit Notes`.

| Polje | Šta unijeti |
|---|---|
| `Issue date` | Datum odobrenja |
| `Reference` | Broj knjižnog odobrenja |
| `Customer` | Kome se odobrava |
| `Sales Invoice` | Faktura na koju se odnosi. Ostavite `Automatic` da Manager odobrenje rasporedi na najstarije fakture kupca |
| Redovi | Šta se odobrava: isti artikal ili konto, količina i cijena kao na fakturi |
| `Amounts are tax inclusive` | Kao na fakturi |
| `Also acts as delivery note` | Za vraćene artikle na zalihi: roba se ovim knjižnim odobrenjem vraća na zalihu |

Količine i iznose unosite kao pozitivne brojeve. Knjižno odobrenje već samo po sebi znači „minus“.

::: tip Sniženje cijene bez povrata robe
Ako odobravate sniženje cijene za artikal na zalihi, a kupac zadržava robu, ostavite polje `Qty` u tom redu prazno i iznos sniženja unesite u polje `Unit price`. Bez količine knjižno odobrenje umanjuje prihod, a zalihu ne dira.
:::

Ako koristite dostavnice i ne označite `Also acts as delivery note`, povrat robe evidentirajte [dostavnicom](/sales/delivery-notes/) s negativnom vrijednošću u polju `Qty`.

## Šta se knjiži

Knjižno odobrenje na 200 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Prodaja | 200.00 | |
| Obaveza za porez | 20.00 | |
| Potraživanja (kupac) | | 220.00 |

- Ako faktura nije plaćena, preostali dug po njoj smanjuje se za 220.
- Ako je faktura već plaćena, kupac sada ima preplatu od 220. Njegov status postaje `Overpaid`.

Kod artikala na zalihi vraćena roba ponovo ulazi na konto `Inventory on hand`, a trošak prodaje se stornira.

## Vraćanje novca

Ako kupac ima preplatu i želi povrat novca umjesto da je čuva za sljedeći put, evidentirajte isplatu:

1. `Payments` (isplate) → `New Payment`.
2. `Payee`: `Customer`, pa odaberite kupca.
3. Red: `Account` `Accounts receivable`, zatim kupac. Iznos: iznos povrata.
4. `Create`.

Saldo kupca vraća se na nulu. Iznos unesite kao pozitivan broj. Ako se povrat odnosi na jednu fakturu, odaberite je u polju `Invoice`; u suprotnom ostavite `Automatic`.

::: warning Isplata samo pomjera novac
Isplata povrata na konto `Accounts receivable` ne umanjuje vaš prihod ni vaš porez i ne vraća robu na zalihu. To radi knjižno odobrenje. Ako kupcu pripada povrat novca zbog vraćene robe ili previše zaračunatog iznosa, prvo izdajte knjižno odobrenje, a zatim isplatite preplatu koja njime nastane.
:::

## Povrat novca za gotovinsku prodaju

Prodaja evidentirana priznanicom, bez fakture, nikada nije prošla kroz konto `Accounts receivable`, pa knjižno odobrenje nema šta umanjiti. Stornirajte prodaju na isti način na koji je evidentirana: priznanicom, s negativnim brojevima.

1. Otvorite prvobitnu priznanicu i kliknite na `Clone`, ili započnite novu preko `New Receipt`.
2. Zadržite po jedan red za sve za šta se vraća novac, s istim poljem `Item` ili `Account` i istim poljem `Tax Code` kao kod prodaje.
3. Za robu koja se vraća unesite negativan `Qty`. Ako nema kolone `Qty`, označite `Column` → `Qty`. Za sniženje bez povrata robe ostavite `Qty` prazno i iznos unesite kao negativan broj.
4. `Create`. Priznanica ima negativan ukupan iznos: novac izlazi s bankovnog računa, a prihod i porez se smanjuju.

::: warning Ne vraćajte novac za prodane artikle isplatom
Na isplati artikal na zalihi znači da ga kupujete. Tako unesen povrat tretira se kao nabavka: ne stornira ni prodaju ni njen trošak, a mijenja prosječnu nabavnu cijenu artikla. Priznanica s negativnom količinom tretira se kao prodaja u obrnutom smjeru. Roba se vraća na konto `Inventory on hand`, a trošak prodaje se stornira.
:::

Ako je kupac koji je platio gotovinom ujedno unesen i kao kupac i radije bi imao preplatu na svom saldu nego povrat novca, možete umjesto toga izdati knjižno odobrenje.

## Šta kada koristiti

| Situacija | Šta uraditi |
|---|---|
| Faktura sadrži grešku i nije poslana | Uredite fakturu |
| Faktura je poslana i dio treba stornirati | Knjižno odobrenje za taj dio |
| Faktura je poslana i potpuno je pogrešna | Knjižno odobrenje na cijeli iznos, zatim nova, ispravna faktura |
| Vraća se novac za gotovinsku prodaju bez fakture | Negativna priznanica. Pogledajte [Povrat novca za gotovinsku prodaju](#refunding-a-cash-sale) |
| Kupac je greškom platio previše | Bez knjižnog odobrenja. Preplaćeni iznos već je preplata. Vratite ga isplatom ili ga ostavite za sljedeću fakturu |
| Kupac nikada neće platiti | Knjižno odobrenje ako vam porezni propisi dozvoljavaju povrat poreza; u suprotnom [unos u dnevnik](/accountants/journal-entries/) za otpis nenaplativog potraživanja |
