---
title: "Bremepisi"
description: "Zabeležite zmanjšanje svojega dolga do dobavitelja zaradi vračil blaga, previsoko zaračunanih zneskov in naknadnih popustov."
sourceHash: "c7f8e7cf32bd"
---
Bremepis je na nabavni strani to, kar je dobropis na prodajni. Zmanjša vaš dolg do dobavitelja ter zmanjša strošek ali zalogo, ki ste ju knjižili.

Dobavitelji dokument, ki vam ga pošljejo, običajno imenujejo »dobropis«, saj z njihove strani to tudi je. V Manager ga vnesete kot bremepis.

Uporabite ga, kadar:

- dobavitelju vrnete blago,
- je dobavitelj zaračunal preveč in to popravi ali
- vam dobavitelj po izdaji računa prizna naknadni popust.

Zavihek `Debit Notes` vključite z gumbom `Customize`.

## Ustvarjanje bremepisa

Iz prejetega računa: `Copy to` → `New Debit Note`. Odstranite vrstice, ki jih popravek ne zadeva, in prilagodite preostale.

Ali pa kliknite `New Debit Note`.

| Polje | Kaj vnesete |
|---|---|
| `Issue date` | Datum na dobaviteljevem dobropisu |
| `Reference` | Številka dobaviteljevega dokumenta |
| `Supplier` | Od koga je dokument |
| `Purchase Invoice` | Račun, na katerega se nanaša, ali pustite izbiro `Automatic` |
| Vrstice | Isti artikli ali konti kot na računu, s količinami in cenami, ki se stornirajo |
| `Also acts as goods receipt` | Za vrnjene artikle na zalogi: blago zapusti vašo zalogo s tem bremepisom |

Vnašajte pozitivna števila.

Če uporabljate dobavnice in je bilo vrnjeno blago prevzeto z dobavnico, lahko možnost `Also acts as goods receipt` pustite neoznačeno in odhod blaga zabeležite z dobavnico z negativno količino.

Bremepis je namenjen vaši evidenci. Dobavitelju ga običajno ne pošiljate.

## Kaj naredi

Bremepis za 100 in 10 % davka:

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti plačil (dobavitelj) | 110.00 | |
| Konto stroškov ali Blago na zalogi | | 100.00 |
| Obveznosti za plačilo davka | | 10.00 |

- Če račun še ni plačan, se njegov saldo zmanjša.
- Če ste račun že plačali, vam dobavitelj dolguje. Njegov status postane `Overpaid`. Dobroimetje se porabi pri njegovem naslednjem računu.

Če ste v polju `Purchase Invoice` izbrali že plačan račun, dobroimetje ostane na tem računu in sam račun kaže status `Overpaid`. Če želite, da se dobroimetje prenese na naslednji račun, v polju pustite izbiro `Automatic`. Glejte [Prejeti računi](/purchases/purchase-invoices/).

::: note Če nakup ni bil knjižen z računom
Bremepis zmanjša konto `Accounts payable`. Če ste kupili z navadnim plačilom, ni šlo nič prek konta `Accounts payable`, zato bremepisa ne uporabite. Ko dobite denar nazaj, zabeležite prejem na isti konto stroškov ali isti artikel kot pri nakupu.
:::

## Vračilo denarja

Če vam dobavitelj denar vrne, namesto da bi vam pustil dobroimetje:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, nato izberite dobavitelja.
3. Vrstica: `Accounts payable` → dobavitelj. Znesek: vrnjeni znesek.
