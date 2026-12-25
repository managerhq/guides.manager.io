---
title: "Poročila po meri in napredne poizvedbe"
navTitle: "Poročila po meri"
description: "Sestavite lastno poročilo iz glavne knjige ali lasten pogled na kateri koli seznam, tako da izberete stolpce, filtre, razvrščanje in združevanje."
sourceHash: "1ab2f21e90d6"
---
Kadar na vaše vprašanje ne odgovori nobeno vgrajeno poročilo, ima Manager dve orodji, s katerima si oblikujete svoje. Obe uporabljata iste štiri gradnike:

| Gradnik | Določa |
|---|---|
| `Select` | Katere stolpce prikazati |
| `Where` | Katere vrstice vključiti |
| `Order by` | Kako razvrstiti |
| `Group by` | Po čem seštevati |

Gradnik `Select` je vedno na voljo. Drugi trije so potrditvena polja: označite katerega, da dodate njegove vrstice.

| | Poročila po meri | Napredne poizvedbe |
|---|---|---|
| Delujejo nad | Knjižbami glavne knjige: vsako knjižbo v podjetju | Vrsticami enega zavihka, na primer izdanimi računi ali strankami |
| Najdete jih | `Reports` → `Custom Reports` | V spustnem seznamu ob polju `Search` na katerem koli seznamu |
| Primerne za | »Stroški po dobaviteljih«, »prodaja po projektih in mesecih« | »Neplačani računi nad 1,000«, »stranke v enem mestu« |

## Napredne poizvedbe

Napredna poizvedba je shranjen pogled na seznam.

### Ustvarjanje poizvedbe

1. Odprite zavihek, na primer `Sales Invoices`.
2. Odprite spustni seznam ob polju `Search` in kliknite `New Advanced Query`.
3. V polje `Name` vnesite naziv.
4. V delu `Select` izberite stolpce.
5. Po želji dodajte pogoje, razvrščanje in združevanje.
6. Kliknite `Create`.

Poizvedba se shrani za ta zavihek. Kadar koli jo potrebujete, jo izberite v istem spustnem seznamu.

### Pogoji

Vsak pogoj primerja stolpec z vrednostjo: je enako, vsebuje, je večje od, je prazno in tako naprej. Vrstica se prikaže le, če so izpolnjeni vsi pogoji.

### Združevanje

Združite po stolpcu, da dobite eno vrstico za vsako vrednost. Številski stolpci se seštejejo.

### Primeri

| Zavihek | Poizvedba | Nastavitev |
|---|---|---|
| `Sales Invoices` | Zapadli računi po strankah | Pogoj: `Status` je `Overdue`. Združevanje po stolpcu `Customer`. Izbrana stolpca: `Customer`, `Balance due` |
| `Sales Invoices` | Računi tega meseca | Pogoj: `Issue date` je v tem mesecu. Razvrščanje po stolpcu `Issue date` |
| `Payments` | Plačila enemu prejemniku | Pogoj: `Payee` vsebuje ime |
| `Inventory Items` | Artikli, ki jih je treba naročiti | Pogoj: `Qty to order` je večje od 0. Izbrani stolpci: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Stranke, ki so presegle limit | Pogoj: `Available credit` je manjše od 0 |

Nastavljiva polja lahko uporabite kot stolpce, pogoje in skupine. To je glavni razlog, da jih dodate: glejte [Nastavljiva polja](/customize/custom-fields/).

Z gumbom `Copy to clipboard` prenesete rezultat v preglednico.

## Poročila po meri

Poročilo po meri poizveduje po glavni knjigi: po vseh knjižbah v breme in v dobro, ki jih Manager izpelje iz vaših dokumentov.

### Ustvarjanje poročila

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. V polje `Name` vnesite naziv, v polji `From` in `To` pa obdobje.
3. Izberite možnost v polju `Accounting method`.
4. Sestavite poizvedbo z gradnikom `Select` ter po želji s pogoji, razvrščanjem in združevanjem.
5. Kliknite `Create`.

Vsaka vrstica gradnika `Select` postane stolpec. Če je ime polja dolgo, zanj v polje `Alias` vpišite krajši naslov. Ko je označeno `Group by`, lahko označite tudi `Groups to collapse`, kar vsako skupino prikaže kot eno samo vrstico s seštevkom.

### Kaj lahko vprašate

Vsaka knjižba v glavni knjigi pozna svoj datum, konto, znesek, dokument, iz katerega izhaja, in, kjer je to smiselno, stranko, dobavitelja, artikel na zalogi, projekt, oddelek in davčno kodo. Zato lahko sprašujete na primer:

| Vprašanje | Združevanje po | Pogoj |
|---|---|---|
| Stroški po dobaviteljih | Dobavitelj | Konto je v vaših skupinah stroškov |
| Prodaja po projektih | Projekt | Konto je vaš konto prihodkov od prodaje |
| Poraba po oddelkih in kontih | Oddelek, konto | – |

Začnite z majhnim izborom in kratkim obdobjem, poglejte rezultat in ga nato izpopolnite.

Dve stvari uporabnike pogosto presenetita:

- **Vrstice so knjižbe, ne dokumenti.** En izdani račun za artikel na zalogi knjiži na terjatve, prodajo, davek, zaloge in nabavno vrednost prodanega blaga, zato se brez pogoja pojavi večkrat. Dodajte pogoj `Where` za konto, da obdržite samo knjižbe, ki jih želite.
- **Pogoji so povezani z »in«.** Knjižba mora izpolniti vsakega. Veznika »ali« ni: če želite »to ali ono«, namesto tega izključite vse ostalo.

Če želite narediti različico poročila, ga odprite z gumbom `View`, kliknite `Clone` in spremenite kopijo.

## Kdaj uporabiti kaj

| Želite | Uporabite |
|---|---|
| Drugačen nabor stolpcev na seznamu | `Edit columns`: glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/) |
| Filtriran ali seštet seznam dokumentov | Napredno poizvedbo |
| Seštevke prometa po kontih glede na izbrano razsežnost | Poročilo po meri |
| Standardne izkaze | [Vsa poročila](/reports/all-reports/) |
