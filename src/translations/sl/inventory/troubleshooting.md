---
title: "Težave z zalogami in kako jih odpraviti"
description: "Negativne količine, nabavna vrednost prodanega blaga nič, saldo na kontu Odprava negativnih zalog in količine, ki se nikoli ne zmanjšajo."
navTitle: "Težave z zalogami"
sourceHash: "2d39c5898243"
---
Večina težav z zalogami izvira iz enega od treh vzrokov: dokumentov, vnesenih v napačnem vrstnem redu, potrditvenega polja »velja tudi kot« ali zastarelih stroškov na enoto. Na tej strani so navedeni simptomi in rešitev za vsakega.

## Količina na zalogi se nikoli ne zmanjša (ali nikoli ne poveča)

**Simptom.** Prodajate že več mesecev, `Qty on hand` pa je nespremenjena. `Qty to deliver` je velika.

**Vzrok.** Na vaših izdanih računih možnost `Also acts as delivery note` ni označena, dostavnic pa ne vnašate. Enako na nabavni strani: `Qty to receive` je velika, ker na prejetih računih možnost `Also acts as goods receipt` ni označena.

**Rešitev.**

1. Za naprej označite polje v razdelku `Form Defaults` na zavihkih `Sales Invoices` in `Purchase Invoices`.
2. Pri obstoječih računih na teh zavihkih uporabite `Batch Update`, da polje označite na vseh hkrati. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).

Glejte [Količine, ki jih spremlja Manager](/inventory/quantities/).

## Nabavna vrednost prodanega blaga je nič ali pa je dobiček videti previsok

**Simptom.** Konto `Inventory - cost` je nič ali veliko prenizek. Poročilo `Inventory Profit Margin` kaže maržo blizu 100 %.

**Vzrok.** Artikli nimajo stroška na enoto ali pa so stroški na enoto zastareli.

**Rešitev.** Zaženite `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, nato `Apply Changes`. Glejte [Vrednotenje zalog](/inventory/costing/).

## Količina v lasti ali Količina na zalogi je negativna

**Simptom.** Količina je pod ničlo in prikazana rdeče.

**Vzrok.** Po vaših evidencah ste prodali ali dostavili več, kot ste kdaj kupili ali prejeli. Manager to dovoli, ker se v praksi prodaja pogosto vnese pred nakupom. Običajni razlogi:

| Razlog | Rešitev |
|---|---|
| Nakup še ni bil vnesen | Vnesite ga |
| Nakup ima datum po prodaji | Popravite datum |
| Nakup je bil vnesen pod drugim artiklom | Uredite nakup in izberite pravi artikel |
| Prodaja je bila vnesena dvakrat | Izbrišite dvojnik |
| Zaloga je obstajala, še preden ste začeli uporabljati Manager | Za artikel vnesite otvoritveni saldo |
| Enote se ne ujemajo: kupljeno v škatlah, prodano po kosih | Dosledno uporabljajte eno enoto ali pretvorite s proizvodnico |

Kliknite količino, da vidite transakcije po datumih in ugotovite, kje je prvič postala negativna.

::: note Gotovinska prodaja blaga, ki ga še nimate
Prejem blago vedno takoj vzame s police. Če sprejmete plačilo za nekaj, česar ni na zalogi, gre artikel v minus, v stolpcu `Qty to deliver` pa se ne pojavi nič, kar bi vas opomnilo, da stranka še čaka. Sami si zabeležite, kaj ste dolžni. Lahko pa prodajo zabeležite kot izdani račun brez možnosti `Also acts as delivery note` in prejem za ta račun: blago je nato prikazano v stolpcu `Qty to deliver`, dokler ga ne izročite.
:::

## Saldo na kontu Odprava negativnih zalog

**Simptom.** Konto z imenom `Negative inventory clearing` na zavihku `Summary` kaže saldo.

**Kaj je to.** Kadar je količina artikla v lasti nič ali negativna, na polici ni ničesar, kar bi konto `Inventory on hand` lahko ovrednotil. Morebitni znesek stroška, ki je še vezan na artikel, se namesto tega prikaže na kontu `Negative inventory clearing`, tako da konto `Inventory on hand` vedno kaže samo vrednost zaloge, ki je dejansko v vaši lasti.

Saldo na tem kontu pomeni: ti artikli imajo količino nič ali manj, njihovi stroški pa še niso poravnani.

**Rešitev.**

1. Kliknite saldo. Manager navede artikle, na katere se nanaša.
2. Odpravite vzrok: običajno je to manjkajoč ali prepozen nakup, kot v zgornji preglednici.
3. Kliknite `Recalculate`, da zaženete `Inventory Cost Correction`.

Ko ima artikel znova zalogo in so njegovi stroški preračunani, se saldo izravna sam.

Če pri artiklu, ki ga nimate več na zalogi, ostane majhen znesek, je na istem zaslonu gumb `New Journal Entry`. Pripravi temeljnico, ki izbrane salde prenese na konto `Inventory - cost`.

## Skupni strošek na zavihku Blago na zalogi se ne ujema z bilanco stanja

**Preverite.**

- `Negative inventory clearing`: zneski na tem kontu niso na kontu `Inventory on hand`.
- Lastni nadzorni konti: artikli, dodeljeni drugemu nadzornemu kontu, so v drugi vrstici bilance stanja.
- Datumi: zavihek kaže današnje stanje; vaša bilanca stanja je lahko za drug datum.

`Reports` → `Inventory Value Summary` za vsak artikel uskladi začetno vrednost, gibanja in končno vrednost.

## Povprečni strošek artikla je videti napačen

Kliknite `Total cost` ali `Qty owned` pri artiklu, da se izpišejo vse transakcije z zneski.

| Kaj vidite | Pomen |
|---|---|
| Nakup s količino in brez zneska ali z zneskom in brez količine | Napačno vnesena vrstica. Uredite dokument |
| Nakup v tuji valuti z nenavadno vrednostjo | Tečaj na tem računu je napačen |
| Prejeti račun s cenami z vključenim davkom in brez davčne kode v vrstici | Davek je bil vključen v strošek |
| Prodaje, ovrednotene po zelo različnih stroških na enoto na bližnje datume | Stroški na enoto so bili vneseni ročno ali pa je poprava že dolgo potrebna. Zaženite `Inventory Cost Correction` |

## Po spremembi starega nakupa se pri nabavni vrednosti prodanega blaga ni nič zgodilo

Stroški na enoto se posodobijo samo, ko zaženete `Inventory Cost Correction`. Zaženite jo.

Če je obdobje zaklenjeno, se stroški na enoto v njem ne bodo spremenili. Glejte [Datum zaklepanja](/accountants/lock-date/).

## Artikla na zalogi ne morem izbrisati

Uporabljen je na vsaj enem dokumentu. Manager jih navede. Namesto tega pri artiklu označite `Inactive`: s seznamov izgine, njegova zgodovina pa ostane.
