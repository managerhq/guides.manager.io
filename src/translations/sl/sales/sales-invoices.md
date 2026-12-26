---
title: "Izdani računi"
description: "Ustvarite račun, spoznajte vse možnosti na obrazcu in se naučite brati statuse računov."
sourceHash: "dc61139d94e2"
---
Izdani račun stranki pove, koliko vam dolguje in do kdaj. V vaših knjigah na datum izdaje naredi dvoje: evidentira prihodek in evidentira, da vam stranka dolguje.

::: note Plačano takoj na mestu? Računa ne potrebujete
Račun je za stranko, ki plača pozneje. Če stranka plača ob prodaji, namesto računa evidentirajte prejem in v njegovi vrstici izberite svoj konto prodaje ali artikel: glejte [Gotovinska prodaja](/banking/receipts-and-payments/#a-cash-sale). Izjema je prodaja z davčnim odtegljajem, ki mora biti račun, tudi če je plačana takoj.
:::

Zavihka `Customers` in `Sales Invoices` vklopite z gumbom `Customize`.

## Izdaja računa

Odprite zavihek `Sales Invoices` in kliknite `New Sales Invoice`.

### Zgornji del obrazca

| Polje | Kaj vnesete |
|---|---|
| `Issue date` | Datum računa. Prihodek šteje od tega datuma |
| `Due date` | `Immediate`, `Net` z določenim številom dni po datumu izdaje ali `By` s točno določenim datumom |
| `Reference` | Številka računa. Označite `Automatic reference` in Manager uporabi naslednjo številko za najvišjo že uporabljeno. Iz obstoječih številk se berejo samo števke, zato se pri samodejnem številčenju izogibajte predponam, kot je INV-: glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Komu izdajate račun. Izpolnijo se njeni plačilni pogoji in naslov za račun |
| `Sales Quote`, `Sales Order` | Neobvezni povezavi s ponudbo ali naročilom, iz katerega izhaja ta račun. Prikažeta se, ko izberete stranko |
| `Billing address` | Iz podatkov o stranki. Za ta račun ga lahko spremenite |
| `Exchange rate` | Samo za stranke v tuji valuti |
| `Description` | Neobvezen naslov za celoten račun |

### Vrstice

| Stolpec | Kaj vnesete |
|---|---|
| `Item` | Artikel na zalogi, artikel, ki se ne vodi v zalogah, ali komplet. Ko ga izberete, se izpolnijo opis, cena, konto in davčna koda |
| `Account` | Konto prihodkov za vrstico. Izpolni se, če ste izbrali artikel |
| `Description` | Kaj zaračunavate |
| `Qty` | Količina |
| `Unit price` | Cena za eno enoto |
| `Discount` | Prikaže se, če vklopite stolpec za popust. Odstotek ali znesek |
| `Tax Code` | Prikaže se, ko imate nastavljene davčne kode (na zaslonu »Davek«) |
| `Project`, `Division` | Prikažeta se, če ju uporabljate |

Znesek vrstice = `Qty` × `Unit price` − `Discount`. Za več vrstic kliknite `Add line`.

Popust, vnesen v stolpec `Discount`, se ne knjiži na svoj konto. Vrstico zmanjša, zato se evidentira manj prihodka, natanko tako, kot če bi vtipkali nižjo ceno. Če želite dane popuste videti kot samostojen znesek v svojih knjigah, namesto tega dodajte ločeno vrstico: izberite konto, na primer »Dani popusti«, opišite popust in ga vnesite kot negativno vrednost v polje `Unit price`.

Artiklov ne potrebujete. V preprostem podjetju vtipkajte opis, izberite svoj konto prodaje in vnesite ceno. Artikli vam prihranijo tipkanje, kadar večkrat prodajate iste stvari: glejte [Artikli, ki se ne vodijo v zalogah](#non-inventory-items) spodaj.

### Možnosti

Pod vrsticami je seznam potrditvenih polj. Vsako vklopi eno funkcijo za ta račun.

| Možnost | Kaj naredi |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Prikaže te stolpce |
| `Amounts are tax inclusive` | Cene, ki ste jih vtipkali, že vključujejo davek. Če možnost ni označena, se davek prišteje ceni |
| `Rounding` | Zaokroži skupni znesek računa. Razlika gre na konto `Rounding expense` |
| `Withholding tax` | Za stranke, ki morajo ob plačilu odtegniti davek. Glejte [Davčni odtegljaj](/tax/withholding-tax/) |
| `Early payment discount` | Ponudi popust ob plačilu v določenem številu dni |
| `Late payment fees` | Zaračuna mesečni odstotek ob zamudi pri plačilu. Glejte [Zamudne obresti in popusti za zgodnejše plačilo](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Pri računih v tuji valuti izpiše skupni znesek tudi v vaši valuti |
| `Custom title` | Zamenja besedo »Račun« na vrhu, na primer z »Davčni račun« |
| `Custom theme` | Uporabi drugačno postavitev. Glejte [Teme in noge](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Ta podatka izpusti z natisnjenega računa |
| `Show item images`, `Show tax amount column` | Doda ju na natisnjeni račun |
| `Also acts as delivery note` | Za račune z artikli na zalogi: blago s tem računom zapusti vašo zalogo. Glejte [Količine, ki jih spremlja Manager](/inventory/quantities/) |
| `Footers` | Besedilo na dnu, na primer podatki o bančnem računu |
| `Closed invoice` | Na obstoječih računih. Račun skrije s seznamov, na katerih izbirate račun |

Kliknite `Create`. Prikaže se končani račun.

::: tip Nastavite enkrat
Če na vsakem računu označujete iste možnosti, jih nastavite kot privzete. Na seznamu `Sales Invoices` kliknite `Form Defaults`, izpolnite obrazec tako, kot naj se začne nov račun, in kliknite `Update`. Običajno se tako nastavijo samodejno številčenje, plačilni pogoji in noge. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).
:::

## Začnite iz obstoječega dokumenta

Računa vam le redko ni treba vnašati od začetka.

| Izhodišče | Kako |
|---|---|
| Prejšnji račun za isto stvar | Odprite ga in kliknite `Clone` |
| Ponudba, naročilo ali dostavnica | Odprite dokument, `Copy to` → `New Sales Invoice`. Glejte [Ponudbe in naročila](/sales/quotes-and-orders/) |
| Prejeti račun za blago, ki ga prodajate naprej | Odprite ga, `Copy to` → `New Sales Invoice`. Vrstice se prenesejo z vašimi prodajnimi cenami. Izberite stranko |
| Zaračunljiv delovni čas in plačljivi stroški | Iz stolpca `Uninvoiced` na zavihku `Customers`. Glejte [Zaračunljiv čas in stroški](/sales/billable-time/) |

::: tip Posodobite staro ceno
Podvojeni ali kopirani račun prevzame cene dokumenta, iz katerega izhaja. Če ste od takrat ceno artikla spremenili, v vrstici izpraznite polje `Item` in isti artikel izberite znova. Manager vpiše trenutno ceno artikla, skupaj z njegovim običajnim opisom, količino in davčno kodo, zato jih nato preverite. To deluje na vsakem obrazcu, ki ima artikle.
:::

## Pošiljanje

Na zaslonu za ogled računa:

- `Print` ga natisne.
- `PDF` ga prenese.
- `Email` ga pošlje kot priponko PDF, ko je nastavljena [elektronska pošta](/customize/email/).

## Kaj račun naredi v vaših knjigah

Račun za 1,000 plus 10 % davka:

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov (stranka) | 1,100.00 | |
| Prodaja | | 1,000.00 |
| Obveznosti za plačilo davka | | 100.00 |

Če vrstice vsebujejo artikle na zalogi, se nabavna vrednost tega blaga na isti datum prenese s konta `Inventory on hand` na konto `Inventory - cost`. Glejte [Vrednotenje zalog](/inventory/costing/).

## Statusi

Stolpec `Status` pove, v kakšnem stanju je posamezen račun.

| Status | Pomen |
|---|---|
| `Coming due` | Neplačan, datum zapadlosti še ni minil |
| `Overdue` | Neplačan, datum zapadlosti je že minil |
| `Paid in full` | Nič več ni treba plačati |
| `Overpaid` | Na račun je bilo prejeto več, kot znaša njegov skupni znesek |

Stolpec `Balance due` prikaže, koliko je še neplačanega. Kliknite znesek, da vidite plačila in dobropise, pripisane računu. Stolpca `Days to Due Date` in `Days overdue` vam pomagata razvrščati po nujnosti.

Vnos plačil je opisan v vodniku [Prejemanje plačil](/sales/getting-paid/).

## Sprememba ali preklic računa

- **Napaka, preden je stranka na podlagi računa kar koli storila:** kliknite `Edit` in račun popravite.
- **Stranka ga že ima:** račun pustite in izdajte [dobropis](/sales/credit-notes/), tako da vaše in njene evidence kažejo iste dokumente.
- **Ustvarjen pomotoma:** `Edit`, nato `Delete`. Računa, na katerega je vezano plačilo, ni mogoče zbrisati, dokler plačila ne spremenite.

Če je datum računa v zaklenjenem obdobju, glejte [Datum zaklepanja](/accountants/lock-date/).

## Artikli, ki se ne vodijo v zalogah

Če večkrat zaračunavate iste storitve, jih enkrat ustvarite v `Settings` → `Non-inventory Items`. Vsak ima naziv, privzeti opis, prodajno ceno, konto prihodkov in davčno kodo. Ko artikel izberete v vrstici, se izpolni vse našteto.

Artikel, ki se ne vodi v zalogah, nima količine na zalogi in nabavne vrednosti. Za blago, ki ga imate na zalogi, uporabite [artikle na zalogi](/inventory/basics/).

## Računi, ki se ponavljajo

Za stranko, ki ji vsak mesec zaračunate enak znesek, nastavite ponavljajoči se izdani račun v `Settings` → `Recurring Transactions` ali pa odprite obstoječi račun in uporabite `Copy to` → `New Recurring Sales Invoice`. Glejte [Ponavljajoče se transakcije](/customize/recurring-transactions/).

## Koristna poročila

| Poročilo | Kaj prikaže |
|---|---|
| `Aged Receivables` | Neplačane račune po starosti |
| `Sales Invoice Totals by Customer` | Komu ste v obdobju prodali največ |
| `Sales Invoice Totals by Item` | Česa ste prodali največ |
| `Sales Invoice Totals by Custom Field` | Prodajo, združeno po vašem lastnem polju, na primer po prodajalcu |

Ta tri poročila s seštevki upoštevajo samo izdane račune. Prodaje, vnesene kot prejem brez računa, v njih ni, zato so njihovi seštevki lahko nižji od saldov vaših kontov prodaje.

Poročilo `Sales Invoice Totals by Custom Field` lahko združuje po nastavljivem polju na računu, v vrstici računa, pri stranki, pri artiklu na zalogi ali pri artiklu, ki se ne vodi v zalogah. To pokrije večino vprašanj: prodaja po prodajalcu (polje na računu), po državi (polje pri stranki), po blagovni znamki (polje pri artiklu). Prodaja, pri kateri je polje prazno, je iz poročila izpuščena. Glejte [Nastavljiva polja](/customize/custom-fields/).
