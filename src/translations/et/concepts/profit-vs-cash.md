---
title: "Kasum ei ole raha"
description: "Miks kasumlikul ettevõttel võib raha otsa saada, mida tähendavad tekkepõhine ja kassapõhine arvestus ning kuidas Manager laseb sul näha mõlemat."
sourceHash: "eaab2c916b02"
---
Alustavad ettevõtjad vaatavad sageli pangakonto saldot, et hinnata, kuidas ettevõttel läheb. Selleks on see vale arv. Ettevõte võib olla kasumlik ja rahapuuduses või kahjumis ja korraliku pangakonto saldoga.

## Miks need kaks erinevad

Neli asja muudavad raha, puudutamata kasumit, või kasumit, puudutamata raha:

| Sündmus | Raha | Kasum |
|---|---|---|
| Sa esitad arve kliendile, kes maksab järgmisel kuul | Veel ei muutu | Suureneb kohe |
| Tarnija esitab sulle arve ja sa maksad järgmisel kuul | Veel ei muutu | Väheneb kohe |
| Sa ostad seadmeid või laovaru | Väheneb kohe | Veel ei muutu (see muutub kuluks hiljem, kulumina või siis, kui laovaru müüakse) |
| Sa võtad laenu, maksad laenu tagasi või omanik paneb raha sisse või võtab välja | Muutub | Ei muutu kunagi |

## Kaks arvestusviisi

**Tekkepõhine arvestus** võtab tulu arvesse siis, kui sa selle teenid (arve kuupäev), ja kulu siis, kui see tekib (tarnija arve kuupäev). Nii mõõdavad raamatupidajad tulemust ja nii peab Manager sinu raamatupidamist.

**Kassapõhine arvestus** võtab tulu arvesse siis, kui raha laekub, ja kulu siis, kui raha välja läheb. Mõni maksuhaldur lubab väikeettevõtetel aru anda sel viisil.

Allolev näide on üks ja sama ettevõte, arvestatuna mõlemal viisil. See algab ühe arvega: muuda kuud, mil arve esitatakse, ja kuud, mil see tasutakse. Seejärel lisa ülal oleva nupuga „+ Lisa“ osalised maksed ning pärast seda tarnija arve ja rent.

<div data-widget="cash-accrual"></div>

## Sama näide tabelina

Kliendile esitatakse jaanuaris arve summas 4,000, ta tasub poole veebruaris ja ülejäänu märtsis. Tarnija arve summas 1,500 on dateeritud jaanuaris ja tasutakse veebruaris. Rent on 500 kuus.

| Kuu | Tekkepõhine: tulud | Tekkepõhine: kulud | Tekkepõhine: kasum | Kassapõhine: tulud | Kassapõhine: kulud | Kassapõhine: kasum |
|---|--:|--:|--:|--:|--:|--:|
| Jaanuar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Veebruar | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Märts | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Aprill | 0 | 500 | (500) | 0 | 500 | (500) |
| **Kokku** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Kogusummad langevad kokku. Erineb ainult ajastus.

## Manageris valid arvestusviisi iga aruande jaoks eraldi

Sa ei ütle Managerile kunagi, et „see ettevõte on kassapõhine“. Arved sisestad alati nende esitamise kuupäevaga ja laekumised raha laekumise kuupäevaga. Seejärel valid igal aruandel välja `Accounting method` väärtuseks kas `Accrual basis` või `Cash basis`.

- See valik on aruannetel `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` ja maksuaruannetel.
- Vahekaardi `Summary` vormil `Edit` on märkeruut `Show balances on cash basis`.

Kassapõhise arvestuse korral võtab Manager iga arve arvesse võrdeliselt sellega, kui suur osa sellest on tasutud. Pooleldi tasutud arve näitab poolt oma tulust ja poolt oma maksust. Tasumata arved jäävad kontodelt `Accounts receivable` ja `Accounts payable` välja.

::: tip Kumba ma peaksin kasutama?
Ettevõtte juhtimiseks kasuta tekkepõhist arvestust: see ütleb sulle, kas sa tegelikult teenid raha. Kassapõhist arvestust kasuta ainult seal, kus sinu maksureeglid seda nõuavad. Kui sa pole kindel, kumb sinu puhul kehtib, küsi oma raamatupidajalt või maksuhaldurilt.
:::

## Raha jälgimine

Et näha, kuhu raha läks, kasuta järgmist:

- Vahekaart `Bank and Cash Accounts` näitab iga konto saldot.
- Aruanne `Cash Flow Statement` selgitab raha muutust perioodi jooksul, jaotatuna äri-, investeerimis- ja finantseerimistegevuseks.
- Aruanne `Aged Receivables` näitab, kes on sulle võlgu ja kui kaua. Tasumata arved on kasum, mida sa veel kulutada ei saa.

Loe lähemalt juhendist [Finantsaruanded](/reports/financial-statements/).
