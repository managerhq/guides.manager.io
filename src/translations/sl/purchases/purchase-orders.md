---
title: "Ponudbe za nakup, naročilnice in dobavnice"
description: "Povprašajte dobavitelje po cenah, oddajte naročila in zabeležite prispetje blaga ločeno od računa."
navTitle: "Naročilnice in dobavnice"
sourceHash: "a1ae255f2e3c"
---
Ti trije dokumenti spremljajo prejeti račun. Nobeden od njih ne vpliva na vaše konte.

| Dokument | Sporoča | Vpliva na konte | Vpliva na količine zalog |
|---|---|---|---|
| Ponudba za nakup | »Koliko bi to stalo?« ali »To je ponudil dobavitelj« | Ne | Ne |
| Naročilnica | »To naročamo« | Ne | `Qty on order` |
| Prejeti račun | »Dobavitelju dolgujemo« | Da | Da |
| Dobavnica | »Blago je prispelo« | Ne | Da |

Uporabljajte samo tisto, kar potrebujete. Podjetje, ki kupuje neposredno v trgovini, ne potrebuje nobenega od njih.

## Veriga

Vsak dokument lahko z gumbom `Copy to` kopirate v naslednjega:

1. Ponudba za nakup → `New Purchase Order`
2. Naročilnica → `New Goods Receipt`, ko prispe blago
3. Naročilnica → `New Purchase Invoice`, ko prispe račun

Novi dokument je povezan s tistim, iz katerega je nastal.

`Copy to` deluje tudi iz prodaje v nabavo. Če blago kupite šele, ko ga stranka naroči, odprite prodajno ponudbo, naročilo ali izdani račun in uporabite `Copy to` → `New Purchase Order`. Vrstice se prenesejo, vi pa izberete dobavitelja. Kadar so vrstice od več dobaviteljev, kopirajte po enkrat za vsakega in izbrišite vrstice, ki zanj ne veljajo.

## Ponudbe za nakup

Vključite zavihek `Purchase Quotes`. Uporabljajte jih za beleženje ponudb dobaviteljev ali za pošiljanje povpraševanja.

Označite `Request for quotation`, da dobite dokument, ki našteva, kaj želite, brez cen, in ga pošljete dobaviteljem.

Ko dobavitelj odgovori, uredite povpraševanje, odstranite kljukico pri `Request for quotation` in vpišite njegove cene ali pa povpraševanje pustite takšno, kot je, in njegovo ponudbo vnesite kot drugo ponudbo za nakup. Pri drugem načinu ostaneta zabeleženi obe.

| Status | Kdaj |
|---|---|
| `Active` | Odprta |
| `Accepted` | Iz nje je bila ustvarjena naročilnica ali prejeti račun |
| `Cancelled` | Označili ste `Cancelled` |

## Naročilnice

Vključite zavihek `Purchase Orders`. Kliknite `New Purchase Order`, vnesite dobavitelja in vrstice ter naročilnico pošljite dobavitelju z gumbom `Email`, `PDF` ali `Print`.

| Stolpec | Pomen |
|---|---|
| `Order Amount` | Vrednost naročila |
| `Invoice Amount` | Skupni znesek prejetih računov, povezanih z naročilnico |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ali `Invoiced` |
| `Qty on order` | Za artikle na zalogi: kar mora še prispeti |
| `Delivery Status` | `Pending`, dokler `Qty on order` ni nič, nato `Delivered` |

Naročilnica za artikle na zalogi poveča `Qty on order` teh artiklov. Tako veste, da je zaloga na poti, in je ne naročite pomotoma še enkrat.

Vrstice naročilnice imajo lahko izpolnjeno polje `Project`. Zavihek [Projekti](/accountants/divisions-and-projects/) prikazuje naročilnice, za katere še ni računa, kot prevzete obveznosti.

Na naročilnici, ki ne bo izpolnjena, označite `Cancelled`.

## Dobavnice

Dobavnica zabeleži, da je blago fizično prispelo. Vsebuje količine in nobenih cen.

### Ali potrebujem dobavnice?

| Vaš položaj | Uporabljati dobavnice? |
|---|---|
| Nimate zalog | Ne |
| Blago in račun prispeta skupaj ali skoraj hkrati | Ne. Na prejetih računih označite `Also acts as goods receipt` |
| Blago prispe pred računom ali po njem, vi pa morate vedeti, kaj še ni prispelo | Da |
| Imate več skladišč in morate zabeležiti, kam je šlo blago | Da |

::: warning Če kupujete artikle na zalogi, izberite eno od obojega
Prejeti račun za artikle na zalogi naredi blago v Managerju vaše, ne postavi pa ga na vašo polico. Čaka v stolpcu `Qty to receive`, dokler ne vnesete dobavnice ali dokler na računu ni označena možnost `Also acts as goods receipt`.

Če dobavnic ne želite uporabljati, označite `Also acts as goods receipt` v nastavitvi `Form Defaults` za prejete račune.
:::

### Ustvarjanje dobavnice

Vključite zavihek `Goods Receipts`. Kopirajte iz naročilnice ali računa ali pa kliknite `New Goods Receipt`.

| Polje | Kaj vnesete |
|---|---|
| `Date` | Kdaj je blago prispelo |
| `Reference` | Vaša številka ali številka dobaviteljeve dobavnice |
| `From` | Dobavitelj |
| `To` | Skladišče, v katero je šlo blago |
| Povezavi z naročilom in računom | Naročilnica in prejeti račun |
| Vrstice | `Item`, `Qty` |

Dobavnica poveča `Qty on hand` in zmanjša `Qty to receive`. Glejte [Količine, ki jih spremlja Manager](/inventory/quantities/).

## Nepopolne dobave

Dobavitelj pošlje 80 od 100 naročenih kosov.

1. Dobavnica za 80. `Qty on hand` se poveča za 80.
2. Če zaračuna vseh 100, `Qty to receive` kaže 20, dokler ne prispe preostanek.
3. Če zaračuna samo 80, naročilnica kaže `Partially Invoiced`, `Qty on order` pa kaže 20.
