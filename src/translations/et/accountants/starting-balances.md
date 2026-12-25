---
title: "Algsaldod"
description: "Kuidas tuua tegutsev ettevõte Managerisse. Alguskuupäeva valimine ja selle sisestamine, mis sul sel päeval oli ja mida sa võlgnesid."
sourceHash: "54928ee58f72"
---
Täiesti uuel ettevõttel ei ole midagi üle tuua: jäta see juhend vahele. Juba tegutseval ettevõttel on päeval, mil ta Manageri kasutama hakkab, pangakontode saldod, tasumata arved, laovaru, seadmed ja võlad. Need on tema algsaldod.

## Vali alguskuupäev

Vali päev, millest alates sisestatakse kõik tehingud Managerisse. Kõige lihtsam on majandusaasta esimene päev, sest siis saad arvud võtta eelmise aasta lõppbilansist. Sobib ka mis tahes kuu esimene päev.

Sinu algsaldod on saldod **eelmise päeva lõpu seisuga**.

Manageris ei ole alguskuupäeva välja. Algsaldod paigutatakse lihtsalt enne kõiki kuupäevaga tehinguid. Alguskuupäevast pead kinni sellega, et ei sisesta tavalisi tehinguid, mille kuupäev on sellest varasem.

## Kuhu algsaldod sisestatakse

Ava `Settings` → `Starting Balances`. Vaates on jaotis iga kontoliigi jaoks, millel võib algsaldo olla. Ava jaotis ja klõpsa `New Starting Balance`.

| Jaotis | Mida sisestad |
|---|---|
| `Bank and Cash Accounts` | Konto ja selle `Cleared balance`: pangaväljavõtte saldo alguse seisuga |
| `Sales Invoices` | Arve puhul, mis oli enne algust osaliselt tasutud: arve ja `Partial payment` |
| `Purchase Invoices` | Sama, tarnijate arvete kohta |
| `Inventory Items` | Iga artikli kogused ja `Average cost` |
| `Fixed Assets` | Iga vara `Acquisition cost` ja `Accumulated depreciation` |
| `Intangible Assets` | Soetusmaksumus ja akumuleeritud kulum |
| `Investments` | Kogus ja `Market price` |
| `Employees` | Kas saldo on `Debit` või `Credit`, ja summa |
| `Capital Accounts` | `Debit` või `Credit`, ja summa |
| `Special Accounts` | `Debit` või `Credit`, ja summa |
| `Balance Sheet Accounts` | Enda loodud kontode puhul: `Debit` või `Credit`, ja summa |
| `Exchange Rates` | Iga välisvaluuta kurss alguse seisuga |

Tulu- ja kulukontodel algsaldosid ei ole. Need algavad nullist.

::: tip Deebet või kreedit?
Varad on deebetis. Kohustised ja omakapital on kreeditis. Seega on laen, mille sa võlgned, kreeditis. Töötajale võlgnetav palk on kreeditis. Raha, mille töötaja sulle võlgneb, on deebetis.
:::

## Pangakontod

Sisesta väljale `Cleared balance` saldo, mida pangaväljavõte näitab alguskuupäevale eelneva päeva lõpu seisuga.

Kui sinu kirjutatud tšekke või tehtud sissemakseid ei olnud veel väljavõttel, sisesta igaüks neist tavalise tasumise või laekumisena selle kuupäevaga, mil see tehti, ja jäta ootele. Vaata [Panga saldeerimine](/banking/reconciliation/).

Kontrollimiseks vaata vahekaarti `Bank and Cash Accounts`. `Cleared balance` peaks võrduma väljavõtte saldoga ja `Actual balance` sinu vana raamatupidamise saldoga, kusjuures vahe moodustavad `Pending deposits` ja `Pending withdrawals`.

## Kliendid ja tarnijad

Kliendil ei ole üht koondavat „algsaldot“. Manager peab teadma, millised arved on tasumata, et makseid saaks arvetega siduda ning saldoteatised ja nõuete vanuselise jaotuse aruanded oleksid õiged.

1. Loo iga arve, mis oli alguse seisuga tasumata, vahekaardil `Sales Invoices` selle **algse** väljastamiskuupäeva, maksetähtaja ja numbriga.
2. Kui arve oli osaliselt tasutud, ava `Settings` → `Starting Balances` → `Sales Invoices`, klõpsa `New Starting Balance`, vali arve ja sisesta juba laekunud summa väljale `Partial payment`.

Tee sama tarnijatega, kasutades vahekaarti `Purchase Invoices`.

Klient, kes oli sulle ette maksnud või kellele sa võlgnesid tagasimakse, sisestatakse kreeditarvena.

::: warning Vanad arved ja selle aasta kasum
Arve, mille kuupäev on alguskuupäevast varasem, kannab oma tulu sellel varasemal kuupäeval. Kui sinu vahekaart `Summary` näitab kogu aega, on see tulu kasuminäitaja sees. Selle väljajätmiseks määra kokkuvõtte perioodiks jooksev majandusaasta: klõpsa vahekaardil `Summary` nuppu `Edit`, märgi ruut `Show balances for specified period` ja määra kuupäevad. Vaata [Vahekaart „Kokkuvõte“](/reports/summary/).
:::

## Varud

Iga artikli kohta kohas `Settings` → `Starting Balances` → `Inventory Items`:

1. Vali väljal `Inventory Item` laoartikkel.
2. Märgi ruut `Qty on hand` ja sisesta kogus igas asukohas.
3. Kui olid ostnud kaupa, mis ei olnud veel saabunud, märgi ruut `Qty to receive` ja sisesta see tarnijate kaupa. Kui olid müünud kaupa, mida sa ei olnud veel üle andnud, märgi ruut `Qty to deliver` ja sisesta see klientide kaupa.
4. Sisesta väljale `Average cost` ühiku keskmine omahind. Manager näitab välju `Qty owned` ja `Total cost`.

Seejärel lisa artiklile ühiku omahind, et sinu esimesed müügid saaksid kulu: vaata [Laoartiklite omahind](/inventory/costing/).

::: warning Ka vanad arved liigutavad laovaru
Tasumata arve, mille sisestad algse kuupäevaga, võtab oma laoartiklid ikkagi arvesse. Vana müügiarve võtab oma ühikud laost välja ja vana ostuarve lisab oma ühikud lattu, ja seda lisaks algsaldole. Seega on artikli algkogus kogus **enne** neid arveid:

- liida vanadel tasumata müügiarvetel olevad ühikud sellele, mida kokku lugesid, ja
- jäta välja vanadel tasumata ostuarvetel olevad ühikud.

Kui kaup oli juba üle antud või kätte saadud, märgi vanal arvel ruut `Also acts as delivery note` või `Also acts as goods receipt`. Seejärel kontrolli, et `Qty on hand` vahekaardil `Inventory Items` võrdub sellega, mis alguskuupäeval tegelikult riiulil oli.
:::

## Põhivarad

Loo iga vara kõigepealt vahekaardil `Fixed Assets`. Seejärel sisesta kohas `Starting Balances` → `Fixed Assets` selle algne `Acquisition cost` ja alguskuupäevani kogunenud `Accumulated depreciation`. Nende vahe on vara bilansiline jääkmaksumus.

## Kõik muu bilansis

Laenud, maksuvõlad, viitvõlad, ettemaksed: loo konto kontoplaanis ja sisesta seejärel selle saldo jaotises `Balance Sheet Accounts`.

Konto `Tax payable` puhul on kõige lihtsam sisestada sellele kontole kreeditisse summa, mille sa alguse seisuga maksuhaldurile võlgnesid.

## Kuidas see tasakaalu jääb

Iga algsaldo konteerib oma vastaspoole automaatselt kontole `Retained earnings`. Tasakaalustavat summat ei sisesta sa kunagi ja miski ei ole „tasakaalust väljas“, kui oled alles poole peal.

Kui oled kõik sisestanud, võrdub `Retained earnings` alguse seisuga varadega, millest on maha arvatud kohustised ja omanike kapital, ja nii peabki olema.

## Kontrolli oma tööd

1. Ava `Reports` → `Balance Sheet` ja loo aruanne alguskuupäevale eelneva päeva seisuga.
2. Võrdle seda rida-realt oma vana süsteemi lõppbilansiga.
3. Võrdle konto `Accounts receivable` kogusummat oma vana tasumata müügiarvete loendiga ja konto `Accounts payable` kogusummat tasumata ostuarvetega.

Kui `Retained earnings` erineb vana süsteemi näitajast, on midagi puudu või valele poolele sisestatud või ei olnud vana bilanss tasakaalus. Leia põhjus ja paranda see algsaldo. Ära tee arvude kokkuviimiseks korrigeerimiskannet kontole `Retained earnings`: see peidab vea ja jätab mõne teise konto valeks.

## Kui sinu vana süsteem suudab eksportida proovibilansi

Kasuta seda kontrollnimekirjana. Iga selle bilansirida peab jõudma Managerisse mõne ülaltoodud jaotise kaudu. Aastalõpu proovibilansi kasumiaruande read on juba jaotamata kasumi sees ja neid ei sisestata.

Kui alustad keset aastat ja tahad, et selle aasta senised tulud ja kulud oleksid Manageris, siis kas sisesta tehingud aasta algusest alates või tee üks pearaamatu kanne alguskuupäevale eelneva päeva kuupäevaga, kuhu paned iga tulu- ja kulukonto aasta algusest kogunenud summa, vastaskandega kontole `Retained earnings`.
