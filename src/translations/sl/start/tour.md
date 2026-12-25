---
title: "Spoznajte program"
description: "Deli zaslona in gumbi, ki na vsakem zavihku delujejo enako."
sourceHash: "026399421cb0"
---
Manager je na vseh zaslonih videti enako. Ko veste, kako deluje en zavihek, poznate vse.

## Zaslon s podjetji

To je prvi zaslon. Na njem so našteta vaša podjetja. Podjetje odprete s klikom na njegovo ime.

V vrstici na vrhu:

| Element | Čemu je namenjen |
|---|---|
| `Businesses` | Nazaj na seznam podjetij |
| `Users` | Osebe, ki se lahko prijavijo (strežniška in oblačna izdaja) |
| `Extensions` | Razširitve, med njimi davčne nastavitve za posamezne države |
| `Support` | Kje dobite pomoč |

V zgornji vrstici sta tudi preklopnik jezika in preklopnik temnega načina. V strežniški in oblačni izdaji sta tam še vaše ime in `Logout`.

## Znotraj podjetja

| Del zaslona | Kaj je na njem |
|---|---|
| Zgoraj levo | Ime podjetja in gumb `Rename` |
| Zgoraj desno | `Backup`, `History`, `Emails` in, ko jih kaj imate, `Attachments` |
| Leva stran | Zavihki. Številka ob zavihku pove, koliko zapisov je v njem |
| Pod zavihki | `Customize`, s katerim zavihke vklapljate in izklapljate |
| Desna stran | Zavihek, v katerem delate |
| Dno vsakega zaslona | Različica Managerja, ki jo uporabljate, v sivi barvi |

V vrstici nad zavihkom, v katerem delate, sta dve majhni ikoni:

| Ikona | Kaj naredi |
|---|---|
| Tri črtice | Zavihke na levi skrči v ikone, da je na majhnem zaslonu več prostora. Ime zavihka vidite, če s kazalcem pokažete na ikono. S ponovnim klikom na črtice se imena vrnejo |
| Maska | Zamegli številke na zavihku `Summary` in na seznamih, kadar vaš zaslon lahko vidi še kdo: stranka pri pultu, obiskovalec ob vaši mizi. Pasica sporoča `Obscure mode is on. Financial figures are concealed.` Posamezno številko preberete, če nanjo pokažete s kazalcem. Obrazci, pogledi in poročila niso zamegljeni |

Obe izbiri si zapomni vaš brskalnik, v podjetju se ne shranita.

## Zavihek je seznam

Kliknite zavihek, na primer `Customers`, in prikaže se seznam. Vsi seznami delujejo enako.

| Kontrolnik | Kje | Kaj naredi |
|---|---|---|
| `New Customer`, `New Receipt`, … | Zgoraj desno, moder | Odpre prazen obrazec za dodajanje zapisa |
| `Search` | Zgoraj desno | Skrije vrstice, ki ne vsebujejo tega, kar vpišete |
| `Edit` | Na začetku vsake vrstice | Odpre obrazec za spreminjanje zapisa |
| `View` | Na začetku vsake vrstice | Pokaže končani dokument, pripravljen za tiskanje ali pošiljanje po elektronski pošti |
| Naslovi stolpcev | Na vrhu seznama | S klikom razvrstite seznam |
| Modre številke | V seznamu | S klikom vidite, iz česa so sestavljene |
| `Edit columns` | Spodaj desno | Izberete, katere stolpce seznam kaže in v kakšnem vrstnem redu |
| `Form Defaults` | Spodaj desno | Nastavite vrednosti, s katerimi naj se začnejo novi zapisi |
| `Batch Operations` | Spodaj desno | Ustvarite, spremenite ali izbrišete veliko zapisov naenkrat |
| `Copy to clipboard` | Spodaj desno | Kopirate seznam, da ga lahko prilepite v preglednico |

Zadnji štirje so opisani v vodniku [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).

## Z obrazcem ustvarite ali spremenite zapis

Obrazci imajo polja od vrha navzdol in gumbe na dnu.

| Gumb | Kaj naredi |
|---|---|
| `Create` | Shrani nov zapis |
| `Create & add another` | Shrani zapis in odpre prazen obrazec za naslednjega |
| `Update` | Shrani spremembe obstoječega zapisa |
| `Delete` | Odstrani zapis. Manager prej vpraša `Are you sure?` |

Kaj je dobro vedeti o obrazcih:

- **Potrditvena polja odkrijejo dodatna polja.** Veliko neobveznih funkcij je potrditveno polje. Označite ga in prikažejo se polja za to funkcijo. Če polja, ki ga opisuje vodnik, ne najdete, poiščite potrditveno polje s tem imenom.
- **Polja se prikažejo šele, ko jih je mogoče uporabiti.** Polje `Tax Code` se prikaže šele, ko ustvarite kakšno davčno kodo. Polje `Currency` se prikaže šele, ko dodate tujo valuto. Polje `Division` se prikaže šele, ko ustvarite kakšen oddelek.
- **Vrstice.** Dokumenti, kot so računi, imajo vrstice. Za novo vrstico kliknite `Add line`.
- **Česar je v uporabi, ne morete izbrisati.** Če poskusite izbrisati stranko, ki ima račune, Manager to zavrne in našteje te račune.

## Pogled pokaže končani dokument

V vrstici kliknite `View` in dokument vidite tako, kot ga bo videla vaša stranka. Gumbi na vrhu:

| Gumb | Kaj naredi |
|---|---|
| `Edit` | Nazaj na obrazec |
| `Clone` | Začne nov dokument iste vrste z enako vsebino |
| `Copy to` | Iz tega dokumenta začne dokument druge vrste. Prodajna ponudba na primer postane naročilo, nato izdani račun |
| `Print` | Natisne dokument |
| `PDF` | Prenese ga kot datoteko PDF |
| `Email` | Pošlje ga po elektronski pošti kot PDF. Gumb se prikaže, ko nastavite [elektronsko pošto](/customize/email/) |

Manager ohrani dokument tako preprost, kot je to, kar ste vnesli. Stolpec, ki ga ne uporablja nobena vrstica, se izpusti: račun, na katerem vrstice nimajo vrednosti v polju `Qty`, se natisne brez stolpcev za količino in ceno na enoto.

Na zaslonu s pogledom lahko kateremu koli zapisu priložite datoteke, na primer skeniran račun dobavitelja. Majhen gumb `History` na dnu pogleda našteje vse spremembe tega zapisa. Glejte [Zgodovina](/admin/history-and-updates/).

## Modre številke so povezave

Skoraj vsak seštevek v Managerju lahko kliknete. Na zavihku `Summary` kliknite saldo in videli boste transakcije, ki ga sestavljajo. Na zavihku `Customers` kliknite številko v stolpcu `Accounts receivable` pri stranki in videli boste njene račune in plačila. Temu pravimo vrtanje v globino in je najhitrejša pot do odgovora na vprašanje »od kod ta številka?«.

## Nastavitve

Zavihek `Settings` je nabor ploščic po abecednem redu. Tiste, ki jih že uporabljate, so na vrhu. Tiste, ki jih še niste uporabili, so zatemnjene, pod črto. Nekatere ploščice se prikažejo šele, ko vklopite zavihek, h kateremu spadajo: `Inventory Kits` na primer potrebuje zavihek `Inventory Items`. Celoten seznam je v vodniku [Vse nastavitve](/reference/settings/).

## Kje dobite pomoč

- Po teh vodnikih iščite s poljem na vrhu te strani.
- Vprašajte na [forumu](https://forum.manager.io).
