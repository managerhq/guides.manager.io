---
title: "Osnove zalog"
description: "Kaj je artikel na zalogi, kako ga ustvarite in kaj se zgodi, ko ga kupite in prodate."
sourceHash: "8b1343ea0c40"
---
Artikel na zalogi je nekaj fizičnega, kar kupite ali izdelate, hranite in prodate. Manager o njem spremlja dvoje: **koliko** ga imate in **koliko vas je stal**.

Artikle na zalogi uporabljajte, kadar morate poznati količine ali dobiček pri posameznem izdelku. Če prodajate samo storitve ali če blago kupite in ga takoj porabite, jih ne potrebujete. Za storitve in pristojbine, ki jih zaračunavate redno, uporabite artikle, ki se ne vodijo v zalogah: glejte [Izdani računi](/sales/sales-invoices/).

## Zamisel v enem odstavku

Nakup zaloge ni strošek. Denar zamenjate za blago, blago pa je v vaši bilanci stanja na kontu `Inventory on hand`. Ko artikel prodate, se zgodita dve stvari: prodajna cena je prihodek (`Inventory - sales`), strošek tega artikla pa se s konta `Inventory on hand` prenese med stroške (`Inventory - cost`). Razlika je vaš bruto dobiček pri prodaji.

## Ustvarite artikel

Zavihek `Inventory Items` vklopite z gumbom `Customize`. Odprite ga in kliknite `New Inventory Item`.

| Polje | Čemu služi |
|---|---|
| `Item code` | Neobvezno. Šifra artikla ali oznaka SKU. Prikaže se kot »koda - naziv«. Ne uporabljajte serijskih številk: vsak kos bi postal ločen artikel |
| `Item name` | Kako se artikel imenuje na dokumentih |
| `Unit Name` | Neobvezno: kos, škatla, kg, meter. Izpiše se za količinami. Artikel ima eno enoto, zato ga v tej enoti kupujte, prodajajte in štejte |
| `Valuation method` | Oznaka, ki zabeleži metodo, ki jo uporabljate. Kako Manager izračuna strošek, je opisano v vodniku [Vrednotenje zalog](/inventory/costing/) |
| `Division` | Če uporabljate oddelke |
| `Control account` | Če ste za zaloge ustvarili lastne nadzorne konte |
| `Reorder point` | Označite, da nastavite polje `Qty desired`: raven zaloge, ki jo želite vzdrževati. Manager vam nato pove, koliko morate naročiti |
| `Custom income account` | Označite, če naj se prodaja tega artikla knjiži na drug konto kot `Inventory - sales` |
| `Custom expense account` | Označite, če naj se nabavna vrednost prodanega artikla knjiži na drug konto kot `Inventory - cost` |
| `Autofill` → `Line description` | Besedilo, ki se vpiše v vrstico, ko izberete artikel |
| `Autofill` → `Purchases` → `Unit price` | Vaša običajna nabavna cena |
| `Autofill` → `Sales` → `Unit price` | Vaša običajna prodajna cena |
| `Autofill` → `Tax Code` | Davčna koda (na zaslonu »Davek«), ki se vpiše v vrstico |
| `Hide item name on printed documents` | Natisne se samo koda |
| `Inactive` | Skrije artikel, ki ga ne prodajate več |

Če cene ali besedilo za samodejno izpolnjevanje pri artiklu spremenite pozneje, to vpliva samo na nove dokumente. Dokumenti, ki ste jih že vnesli, obdržijo svoje zneske.

Nov artikel nima količine. Za zalogo, ki jo že imate, vnesite otvoritveni saldo: glejte [Otvoritveni saldi](/accountants/starting-balances/).

Ko dodate prvi artikel, se v vašem kontnem načrtu pojavijo štirje konti:

| Konto | Vrsta | Kaj vsebuje |
|---|---|---|
| `Inventory on hand` | Sredstva | Strošek zaloge, ki je v vaši lasti |
| `Inventory - sales` | Prihodki | Prodajo artiklov na zalogi |
| `Inventory - cost` | Stroški | Strošek artiklov, ki ste jih prodali |
| `Negative inventory clearing` | Sredstva | Običajno je prazen. Glejte [Težave z zalogami](/inventory/troubleshooting/) |

## Nakup zaloge

Artikel izberite v vrstici prejetega (nabavnega) računa ali plačila, če plačate takoj. Vnesite količino in ceno, ki ste jo plačali.

Nakup 10 enot po 5.00:

| Konto | V breme | V dobro |
|---|--:|--:|
| Blago na zalogi | 50.00 | |
| Konti plačil | | 50.00 |

Stroška še ni.

## Prodaja zaloge

Artikel izberite v vrstici izdanega (prodajnega) računa ali prejema, če gre za gotovinsko prodajo. Vnesite količino in prodajno ceno.

Prodaja 4 enot po 12.00, ki so vas stale 5.00 vsaka:

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov | 48.00 | |
| Prodajna vrednost blaga | | 48.00 |
| Nabavna vrednost blaga | 20.00 | |
| Blago na zalogi | | 20.00 |

Bruto dobiček: 28.00. Drugega para vrstic nikoli ne vnašate sami. Doda ju Manager, pri tem pa uporabi strošek na enoto artikla na dan prodaje.

::: warning Dve stvari, ki ju morate storiti, da to deluje
**1. Managerju povejte, kdaj blago fizično prispe in kdaj odide.** Račun spremeni lastnika blaga. Blaga pa ne postavi na vašo polico in ga z nje ne vzame, razen če označite `Also acts as goods receipt` (prejeti računi) ali `Also acts as delivery note` (izdani računi) ali če vnesete ločene dobavnice in dostavnice. Glejte [Količine, ki jih spremlja Manager](/inventory/quantities/).

**2. Stroške na enoto redno posodabljajte.** Strošek prodaje izhaja iz stroška na enoto artikla, stroški na enoto pa se posodobijo, ko zaženete postopek `Inventory Cost Correction`. Če artikel nima stroška na enoto, se njegova prodaja zabeleži s stroškom nič. Glejte [Vrednotenje zalog](/inventory/costing/).
:::

## Vračila in zamenjave

Blago, ki ga vrne stranka, ki ste ji izdali račun, zabeležite z [dobropisom](/sales/credit-notes/). Blago, ki ga vrnete dobavitelju, ki vam je izdal račun, zabeležite z [bremepisom](/purchases/debit-notes/).

Kadar računa ni, ker je bilo blago plačano takoj, lahko zamenjavo zabeležite v enem dokumentu. Vsak artikel vnesite v svojo vrstico, pri artiklu, ki se vrača, pa vnesite **negativno** količino.

| Kdo | Dokument | Pozitivna količina | Negativna količina |
|---|---|---|---|
| Stranka zamenja artikel | Prejem | Artikel, ki ga stranka vzame | Artikel, ki ga stranka prinese nazaj |
| Vi zamenjate artikel pri dobavitelju | Plačilo | Artikel, ki ga dobite | Artikel, ki ga pošljete nazaj |

Pri vrnjenem artiklu uporabite enako ceno in enako davčno kodo kot pri prvotni prodaji ali nakupu. Skupni znesek je razlika v ceni. Negativen skupni znesek pomeni, da gre denar v nasprotno smer: pri prejemu stranki vračate denar.

::: example
Stranka, ki je za svetilko plačala 195 v gotovini, jo prinese nazaj in namesto nje vzame komplet za svetilko s ceno 87. Vnesite prejem z dvema vrsticama: komplet za svetilko, količina 1, cena 87, in svetilka, količina −1, cena 195. Skupni znesek je −108, toliko vrnete stranki. Svetilk je ena več, kompletov za svetilko pa eden manj.
:::

Za stranko uporabite prejem, za dobavitelja pa plačilo, in ne obratno. Prejem svoje vrstice obravnava kot prodajo, zato vrnjeni artikel stornira prihodek in nabavno vrednost prodanega blaga. Plačilo svoje vrstice obravnava kot nakup, zato se vrnjeni artikel odstrani s konta `Inventory on hand` po ceni, ki jo vnesete.

## Kako brati zavihek Blago na zalogi

Seznam se začne s temi stolpci:

| Stolpec | Pomen |
|---|---|
| `Item name` | |
| `Qty owned` | Koliko enot je v vaši lasti |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Koliko vas je stala zaloga, ki je v vaši lasti. Seštevek tega stolpca je saldo vašega konta `Inventory on hand` |

Količinskih stolpcev je še veliko več. Dodate jih z gumbom `Edit columns`. Vsi so pojasnjeni v vodniku [Količine, ki jih spremlja Manager](/inventory/quantities/).

Kliknite katerokoli številko, da vidite transakcije, iz katerih je sestavljena.

## Preprosta nastavitev, ki deluje

Za majhno trgovino ali trgovca, ki ne potrebuje dostavnic ali dobavnic:

1. Vklopite zavihke `Inventory Items`, `Suppliers`, `Purchase Invoices` ter `Customers` in `Sales Invoices`, če prodajate na odloženo plačilo.
2. V razdelku `Form Defaults` za prejete račune označite `Also acts as goods receipt`. V razdelku `Form Defaults` za izdane račune označite `Also acts as delivery note`.
3. Ustvarite artikle s prodajnimi cenami.
4. Nakupe in prodajo vnašajte sproti.
5. Enkrat na mesec ali preden pogledate dobiček, zaženite `Inventory Cost Correction`.
6. Zalogo občasno preštejte in razliko odpišite. Glejte [Skladišča, premestitve in odpisi](/inventory/locations-and-write-offs/).

## Poročila

| Poročilo | Kaj prikazuje |
|---|---|
| `Inventory Value Summary` | Za vsak artikel v obdobju: začetno vrednost, nakupe, proizvodnjo, popravke, nabavno vrednost prodanega blaga, končno vrednost |
| `Inventory Quantity Summary` | Enako v enotah |
| `Inventory Profit Margin` | Prodajo, nabavno vrednost prodanega blaga, dobiček in maržo za vsak artikel |
| `Inventory Price List` | Vaše prodajne cene |
| `Inventory Quantity by Location` | Količino na zalogi v vsakem skladišču |
