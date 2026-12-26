---
title: "Prejeti računi"
description: "Vnesite račune, ki vam jih pošljejo dobavitelji, da bo strošek upoštevan na pravi datum in da boste vedeli, koliko dolgujete."
sourceHash: "508da6b0f6c5"
---
Prejeti (nabavni) račun je račun dobavitelja, ki ga boste plačali pozneje. Ne ustvarite ga vi, temveč dobavitelj. V Manager ga vnesete zato, da vaše knjige pokažejo strošek in dolg.

::: note Plačano takoj na mestu? Prejetega računa ne potrebujete
Če plačate ob nakupu, ni dolga, ki bi ga bilo treba evidentirati. Namesto računa vnesite plačilo in v njegovi vrstici izberite konto stroškov ali artikel: glejte [Izbira konta](/banking/receipts-and-payments/#choosing-the-account). Izjema je nakup z davčnim odtegljajem, ki mora biti račun, tudi če je plačan takoj.
:::

Zavihka `Suppliers` in `Purchase Invoices` vključite z gumbom `Customize`.

## Vnos prejetega računa

Odprite zavihek `Purchase Invoices` in kliknite `New Purchase Invoice`.

| Polje | Kaj vnesete |
|---|---|
| `Issue date` | Datum, natisnjen na dobaviteljevem računu |
| `Due date` | `Immediate`, `Net` s številom dni ali `By` z datumom |
| `Reference` | Številka dobaviteljevega računa |
| `Supplier` | Od koga je račun |
| `Purchase Quote`, `Purchase Order` | Neobvezni povezavi |
| `Description` | Neobvezno |

Vrstice:

| Stolpec | Kaj vnesete |
|---|---|
| `Item` | Artikel na zalogi ali artikel, ki se ne vodi v zalogah, če jih uporabljate. Artikli, ki se ne vodijo v zalogah, so uporabni tudi pri nakupih: za nekaj, kar kupujete redno, takemu artiklu pod `Settings` → `Non-inventory Items` določite nabavni konto in ceno, in ko ga izberete, se vrstica izpolni |
| `Account` | Kaj ste kupili: konto stroškov ali sredstvo, na primer `Fixed assets, at cost` |
| `Description` | Neobvezne podrobnosti |
| `Qty`, `Unit price` | Količina in cena za enoto |
| `Discount` | Če je stolpec za popust vključen |
| `Tax Code` | Davčna koda (na zaslonu »Davek«) v vrstici, če davek lahko uveljavljate kot odbitek |
| `Project`, `Division` | Če jih uporabljate |

Možnosti pod vrsticami:

| Možnost | Kaj naredi |
|---|---|
| `Amounts are tax inclusive` | Cene, ki ste jih vnesli, vključujejo davek |
| `Freight-in` | Prevozne in podobne stroške prišteje nabavni vrednosti artiklov na zalogi na računu. Glejte [Vrednotenje zalog](/inventory/costing/). Če prevoz zaračuna kdo drug kot dobavitelj blaga, glejte [Prevoz, ki ga zaračuna nekdo drug](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Če morate pri plačilu temu dobavitelju odtegniti davek |
| `Also acts as goods receipt` | Za artikle na zalogi: blago je prispelo s tem računom. Glejte [Količine, ki jih spremlja Manager](/inventory/quantities/) |
| `Closed invoice` | Skrije račun s seznamov, na katerih izbirate račun |

Kliknite `Create`.

::: warning Dobaviteljeve številke ali vaše, ne oboje
V polje `Reference` lahko vnesete številko dobaviteljevega računa ali pa označite `Automatic reference` in številčenje računov prepustite Managerju. Samodejno številčenje vzame najvišjo že uporabljeno številko in ji prišteje ena, zato že ena sama številka dobaviteljevega računa, na primer 884213, povzroči, da je naslednja samodejna številka 884214. Izberite en način in se ga držite.
:::

Za račun, podoben takemu, ki ste ga že vnesli, odprite prejšnji račun in kliknite `Clone`. Če ste izdali naročilnico, jo odprite in uporabite `Copy to` → `New Purchase Invoice`. Glejte [Ponudbe za nakup, naročilnice in dobavnice](/purchases/purchase-orders/).

::: tip Priložite izvirnik
Po shranjevanju na zaslonu za ogled priložite skenirani dobaviteljev račun ali njegovo fotografijo. Vedno ga boste lahko našli, vaš računovodja pa si ga bo ogledal, ne da bi vas moral zanj prositi.
:::

## Kaj naredi na vaših kontih

Račun za 500 popravil in 10 % davka:

| Konto | V breme | V dobro |
|---|--:|--:|
| Popravila in vzdrževanje | 500.00 | |
| Obveznosti za plačilo davka | 50.00 | |
| Konti plačil (dobavitelj) | | 550.00 |

Davek, ki ste ga plačali, zmanjša vaš dolg do davčnega organa, zato se knjiži v breme konta `Tax payable`.

Če je v vrstici artikel na zalogi, gre znesek na konto `Inventory on hand` namesto med stroške. Strošek postane, ko je blago prodano.

## Kaj izbrati kot konto

| Račun je za | Konto |
|---|---|
| Tekoči strošek: najemnina, elektrika, telefon, popravila | Konto stroškov |
| Blago za nadaljnjo prodajo, ki ga vodite kot zalogo | V vrstici izberite artikel na zalogi |
| Opremo, vozila, pohištvo | `Fixed assets, at cost`, nato sredstvo. Sredstvo najprej ustvarite na zavihku `Fixed Assets` |
| Nekaj, kar boste zaračunali naprej stranki | `Billable expenses`, nato stranka. Glejte [Zaračunljiv čas in stroški](/sales/billable-time/) |
| Strošek, ki pokriva prihodnje mesece, na primer letno zavarovanje | Konto sredstev »Vnaprej plačani stroški«, ki ga iz meseca v mesec prenašate v stroške s [temeljnico](/accountants/journal-entries/) |

## Statusi

Enaki kot pri izdanih računih, le z vaše strani:

| Status | Pomen |
|---|---|
| `Coming due` | Neplačan, še ni zapadel |
| `Overdue` | Neplačan, datum zapadlosti je že mimo |
| `Paid in full` | Nič več ni treba plačati |
| `Overpaid` | Plačali ste več, kot znaša račun |

Plačevanje je opisano v vodniku [Plačevanje dobaviteljem](/purchases/paying-suppliers/).

### Račun, ki kaže status Preplačan

`Overpaid` na računu pomeni, da je bilo z njim povezano več, kot znaša njegov skupni znesek. Kliknite `Balance due` na računu, da vidite vse transakcije, ki so bile z njim poračunane. Vzrok je običajno eden od teh:

| Vzrok | Rešitev |
|---|---|
| Pri plačilu je bil vnesen napačen znesek | Uredite plačilo |
| Plačilo je bilo povezano z napačnim računom | Uredite plačilo in izberite pravi račun |
| Res ste plačali preveč | Uredite plačilo in ga razdelite na dve vrstici: eno za skupni znesek računa z izbranim računom in drugo za presežek, pri kateri polje `Invoice` pustite na `Automatic`. Presežek gre na druge dobaviteljeve neplačane račune, najprej na tistega z najstarejšim datumom zapadlosti, ali pa počaka kot dobroimetje za naslednji račun |
| Bremepis je prispel, ko je bil račun že plačan | Zahtevajte vračilo denarja in zabeležite prejem na ta račun ali pa uredite bremepis in izpraznite njegovo polje `Purchase Invoice`, da se dobroimetje prihrani za naslednji račun |

Dobavitelju povejte, kaj želite: vračilo denarja ali dobroimetje, ki ostane na vašem računu pri njem.

## Ko se vaš skupni znesek od dobaviteljevega razlikuje za cent

Manager izračuna popust in davek za vsako vrstico posebej in vsako vrstico zaokroži. Nekateri dobavitelji najprej seštejejo vrstice ter nato popust ali davek obračunajo enkrat. Načina se lahko razlikujeta za cent ali dva.

::: example
Dve vrstici z zneskoma 11.55 in 24.59 ter 3-odstotnim popustom.

- Po vrsticah: 11.20 + 23.85 = **35.05**
- Na skupni znesek: 36.14 × 0.97 = 35.0558, zaokroženo na **35.06**
:::

Vaš račun se mora ujemati z dobaviteljevim, sicer se njegov izpisek in vaš konto `Accounts payable` ne bosta nikoli ujemala. V tem primeru ne uporabite odstotnega popusta. Namesto tega:

- v polje `Unit price` vnesite cene s popustom in eni od njih prištejte manjkajoči cent ali
- stolpec `Discount` preklopite na `Exact amount` in vnesite popuste, katerih vsota se ujema z dobaviteljevim zneskom.

Ni pomembno, kateri vrstici prištejete cent.

Če razlika izvira iz davka, označite `Amounts are tax inclusive` in vnesite cene z davkom z dobaviteljevega računa.

## Računi, ki se ponavljajo

Najemnine, naročnine in lizinge lahko nastavite kot ponavljajoče se prejete račune pod `Settings` → `Recurring Transactions`. Glejte [Ponavljajoče se transakcije](/customize/recurring-transactions/).

## Hiter vnos velikega števila računov

`Batch Create` na zavihku `Purchase Invoices` omogoča, da prilepite vrstice iz preglednice. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).
