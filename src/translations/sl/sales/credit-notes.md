---
title: "Dobropisi in vračila"
description: "Zmanjšajte dolg stranke zaradi vračil blaga, napak ali popustov in ji vrnite denar."
sourceHash: "d6652e82c708"
---
Dobropis je nasprotje računa. Zmanjša znesek, ki vam ga stranka dolguje, in za enak znesek zmanjša vaše prihodke. Uporabite ga, kadar:

- stranka vrne blago,
- ste zaračunali preveč,
- se po izdaji računa dogovorite za popust, ali
- računa ne bi smeli izdati, stranka pa ga je že prejela.

Zavihek `Credit Notes` vklopite z gumbom `Customize`.

## Izdaja dobropisa

Najhitreje gre iz računa: odprite ga in izberite `Copy to` → `New Credit Note`. Manager prekopira stranko in vrstice ter dobropis poveže z računom. Odstranite vrstice, za katere ne dajete dobropisa, in popravite količine ali cene.

Lahko pa na zavihku `Credit Notes` kliknete `New Credit Note`.

| Polje | Kaj vnesete |
|---|---|
| `Issue date` | Datum dobropisa |
| `Reference` | Številka dobropisa |
| `Customer` | Komu dajete dobropis |
| `Sales Invoice` | Račun, na katerega se dobropis nanaša. Pustite vrednost `Automatic`, če želite, da Manager dobropis pripiše najstarejšim računom stranke |
| Vrstice | Za kaj dajete dobropis: isti artikel ali konto, količina in cena kot na računu |
| `Amounts are tax inclusive` | Enako kot na računu |
| `Also acts as delivery note` | Za vrnjene artikle na zalogi: blago se s tem dobropisom vrne na zalogo |

Količine in zneske vnesite kot pozitivna števila. Dobropis že sam pomeni »minus«.

::: tip Znižanje cene brez vračila blaga
Če stranki znižate ceno artikla na zalogi in blago ostane pri njej, pustite polje `Qty` v tej vrstici prazno, znesek znižanja pa vnesite v polje `Unit price`. Brez količine dobropis zmanjša prihodke, zaloge pa ne spremeni.
:::

Če uporabljate dostavnice in možnosti `Also acts as delivery note` ne označite, vrnjeno blago vnesite z [dostavnico](/sales/delivery-notes/), ki ima negativno vrednost v polju `Qty`.

## Kaj naredi

Dobropis za 200 plus 10 % davka:

| Konto | V breme | V dobro |
|---|--:|--:|
| Prodaja | 200.00 | |
| Obveznosti za plačilo davka | 20.00 | |
| Konti prejemov (stranka) | | 220.00 |

- Če račun ni plačan, se njegov odprti znesek zmanjša za 220.
- Če je bil račun že plačan, ima stranka zdaj na svojem kontu 220 dobroimetja. Njen status postane `Overpaid`.

Pri artiklih na zalogi se vrnjeno blago vrne na konto `Inventory on hand`, nabavna vrednost prodanega blaga pa se stornira.

## Vračilo denarja

Če ima stranka dobroimetje in želi vračilo denarja, namesto da bi ga prihranila za naslednjič, vnesite plačilo:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, nato izberite stranko.
3. Vrstica: `Account` `Accounts receivable`, nato stranka. Znesek: znesek vračila.
4. `Create`.

Saldo stranke se vrne na nič. Znesek vnesite kot pozitivno število. Če vračilo spada k enemu računu, ga izberite v polju `Invoice`; sicer pustite vrednost `Automatic`.

::: warning Plačilo samo premakne denar
Plačilo vračila na konto `Accounts receivable` ne zmanjša vaših prihodkov in davka ter ne vrne blaga na zalogo. To naredi dobropis. Če stranki pripada vračilo zaradi vrnjenega blaga ali previsokega računa, najprej izdajte dobropis, nato pa izplačajte dobroimetje, ki z njim nastane.
:::

## Vračilo pri gotovinski prodaji

Prodaja, ki ste jo vnesli s prejemom in brez računa, ni nikoli šla skozi konto `Accounts receivable`, zato dobropis nima česa zmanjšati. Prodajo stornirajte tako, kot ste jo vnesli: s prejemom, z negativnimi števili.

1. Odprite prvotni prejem in kliknite `Clone` ali pa začnite z ukazom `New Receipt`.
2. Obdržite po eno vrstico za vsako stvar, za katero vračate denar, z enako vrednostjo v polju `Item` ali `Account` in z enako vrednostjo v polju `Tax Code` kot pri prodaji.
3. Pri blagu, ki se vrača, vnesite v polje `Qty` negativno količino. Če stolpca `Qty` ni, označite `Column` → `Qty`. Pri znižanju cene brez vračila blaga pustite polje `Qty` prazno in znesek vnesite kot negativno število.
4. `Create`. Prejem ima negativen skupni znesek: denar zapusti bančni račun, prihodki in davek pa se zmanjšajo.

::: warning Prodaje artiklov ne vračajte s plačilom
Na plačilu artikel na zalogi pomeni, da ga kupujete. Vračilo, vneseno na ta način, se obravnava kot nakup: ne stornira prodaje in njene nabavne vrednosti, spremeni pa povprečno nabavno ceno artikla. Prejem z negativno količino se obravnava kot prodaja v obratni smeri. Blago se vrne na konto `Inventory on hand`, nabavna vrednost prodanega blaga pa se stornira.
:::

Če je gotovinski kupec vnesen tudi kot stranka in bi namesto vračila denarja raje imel dobroimetje na svojem kontu, lahko namesto tega izdate dobropis.

## Kaj uporabiti

| Položaj | Kaj naredite |
|---|---|
| Na računu je napaka in računa še niste poslali | Uredite račun |
| Račun je poslan in del računa je treba stornirati | Dobropis za ta del |
| Račun je poslan in je v celoti napačen | Dobropis za celoten znesek, nato nov, pravilen račun |
| Vračate denar za gotovinsko prodajo brez računa | Negativen prejem. Glejte [Vračilo pri gotovinski prodaji](#refunding-a-cash-sale) |
| Stranka je pomotoma plačala preveč | Brez dobropisa. Preplačilo je že dobroimetje. Vrnite ga s plačilom ali ga pustite za naslednji račun |
| Stranka ne bo nikoli plačala | Dobropis, če vam davčni predpisi dovoljujejo povračilo davka; sicer [temeljnica](/accountants/journal-entries/) za odpis terjatve |
