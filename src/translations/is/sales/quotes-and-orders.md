---
title: "Tilboð og sölupantanir"
navTitle: "Tilboð og pantanir"
description: "Sendu tilboð, breyttu því í pöntun og síðan í reikning. Til hvers hvert skjal er og hvað staða þess þýðir."
sourceHash: "543675053929"
---
Tilboð og pantanir koma á undan reikningnum. Hvorugt hefur áhrif á bókhaldið: þau skrá fyrirætlanir, ekki sölu.

| Skjal | Segir | Hefur áhrif á bókhald | Hefur áhrif á birgðamagn |
|---|---|---|---|
| Tilboð | „Þetta myndi það kosta“ | Nei | Nei |
| Sölupöntun | „Viðskiptamaðurinn hefur samþykkt að kaupa“ | Nei | Tekur frá birgðir |
| Sölureikningur | „Viðskiptamaðurinn skuldar okkur“ | Já | Já |
| Afhendingarseðill | „Vörurnar hafa verið afhentar“ | Nei | Já |

Notaðu aðeins þau skjöl sem þú þarft. Mörg fyrirtæki fara beint í reikninginn.

## Keðjan

Hverju skjali má breyta í það næsta með `Copy to` á skoðunarskjá þess. Manager afritar viðskiptamanninn og línurnar og tengir nýja skjalið við það gamla.

1. Stofnaðu tilboð. Sendu það.
2. Viðskiptamaðurinn samþykkir: opnaðu tilboðið, `Copy to` → `New Sales Order`.
3. Þú ert tilbúinn að rukka: opnaðu pöntunina, `Copy to` → `New Sales Invoice`.
4. Þú sendir vörurnar: opnaðu reikninginn eða pöntunina, `Copy to` → `New Delivery Note`.

Dagsetningar og tilvísunarnúmer afritast ekki, svo hvert skjal fær sín eigin. Þú getur líka sleppt skrefum: tilboð má afrita beint í reikning.

## Tilboð

Kveiktu á `Sales Quotes`. Smelltu á `New Sales Quote`.

Spjaldið er eins og reikningur, með þessum frávikum:

| Reitur | Merking |
|---|---|
| `Valid for` … `Days` | Hve lengi tilboðið stendur. Eftir það birtist tilboðið sem útrunnið |
| `Cancelled` | Hakaðu við til að merkja tilboð sem viðskiptamaðurinn hafnaði eða þú dróst til baka |
| `Hide total amount` | Fyrir tilboð sem sýna einingarverð án heildarsamtölu |

Önnur not en einfalt verðtilboð:

- **Tilboð til einhvers sem er ekki enn orðinn viðskiptamaður.** Skildu `Customer` eftir autt og sláðu nafn og heimilisfang inn í `Billing address`. Þau prentast á venjulegum stað. Ef tilboðið verður að viðskiptum stofnarðu viðskiptamanninn þá. Þangað til flyst nafnið ekki með þegar þú afritar tilboðið í pöntun eða reikning.
- **Val á milli kosta.** Settu hvern kost á sína línu og hakaðu við `Hide total amount`, svo tilboðið leggi ekki saman valkosti sem viðskiptamaðurinn velur aðeins einn af.
- **Proforma-reikningur, tillaga eða verðlisti.** Hakaðu við `Custom title` og sláðu inn heitið sem skjalið á að bera.
- **Uppfærð verð fyrir endurtekna pöntun.** Opnaðu fyrri reikninginn og veldu `Copy to` → `New Sales Quote`.

### Staða tilboðs

Manager reiknar stöðuna út. Þú stillir hana ekki.

| Staða | Hvenær |
|---|---|
| `Active` | Tilboðið er opið og innan gildistíma |
| `Accepted` | Sölupöntun eða sölureikningur hefur verið stofnaður út frá því |
| `Expired` | Gildistíminn er liðinn án pöntunar eða reiknings |
| `Cancelled` | Þú hakaðir við `Cancelled` |

Tilboð fær stöðuna `Accepted` aðeins í gegnum tengingu sína við pöntun eða reikning. `Copy to` býr tenginguna til. Ef þú slærð pöntunina eða reikninginn inn sjálfur velurðu tilboðið í reitnum `Sales Quote` þar.

Tilboð með stöðuna `Active` og `Expired` eru þau sem bíða ákvörðunar. Haltu listanum réttum: þegar viðskiptamaður segir nei skaltu haka við `Cancelled` frekar en að eyða tilboðinu, svo þú haldir skrá yfir það sem þú bauðst.

## Sölupantanir

Kveiktu á `Sales Orders`. Smelltu á `New Sales Order` eða afritaðu úr tilboði.

Sölupöntun skráir að viðskiptamaðurinn hafi skuldbundið sig. Hún nýtist best þegar tími líður milli pöntunar og reiknings: vörur sem þarf að framleiða eða kaupa inn, eða afhending í áföngum.

### Dálkar pantana

| Dálkur | Merking |
|---|---|
| `Order Amount` | Verðmæti pöntunarinnar |
| `Invoice Amount` | Samtala reikninganna sem eru tengdir henni |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` eða `Invoiced` |
| `Qty reserved` | Fyrir birgðavörur: það sem hefur hvorki verið reikningsfært né afhent enn |
| `Status` | `Pending`, `Completed` eða `Cancelled` |

`Status` segir þér hvort enn þurfi að sinna pöntuninni:

- `Pending` á meðan einhver birgðavara á henni hefur hvorki verið reikningsfærð né afhent.
- `Completed` þegar hver birgðavara á henni hefur annaðhvort verið reikningsfærð eða afhent, hvort sem gerist fyrr.
- `Cancelled` ef þú hakaðir við `Cancelled`.

Annað hvort nægir, því upp frá því heldur Manager utan um vörurnar fyrir viðskiptamanninn, ekki fyrir pöntunina. Vörur sem hafa verið reikningsfærðar en ekki enn afhentar birtast í `Qty to deliver`. Vörur sem hafa verið afhentar en ekki enn reikningsfærðar birtast í `Qty to invoice`. Hvort tveggja eru dálkar á flipunum `Customers` og `Inventory Items`. Pöntun með stöðuna `Completed` getur því enn átt eftir afhendingu eða reikning, og þar er þess að leita. Um ástæðurnar fyrir þessu, sjá [Hvers vegna þetta virkar svona](/inventory/quantities/#why-it-works-this-way).

Pöntun án birgðavara fær stöðuna `Completed` þegar tengdir reikningar hennar ná samtals fjárhæðinni í `Order Amount`. Ef pöntun er bæði með birgðavörur og aðrar línur fylgir `Status` aðeins birgðavörunum, svo þú skalt líka athuga `Invoice Status`.

Stöður pantana segja ekkert um greiðslu: henni er fylgt eftir á reikningnum.

Hakaðu við `Cancelled` á pöntun sem ekkert verður úr.

### Pantanir og birgðir

Sölupöntun fyrir birgðavörum tekur þær frá. `Qty reserved` vörunnar hækkar og `Qty available` lækkar, svo þú sérð að birgðum í hillunni hefur þegar verið lofað. Þegar þú reikningsfærir eða afhendir á móti pöntuninni losnar frátektin og vörurnar færast í `Qty to deliver` eða `Qty to invoice`. Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

### Að reikningsfæra hluta pöntunar

Afritaðu pöntunina í reikning og fjarlægðu eða lækkaðu línurnar sem þú rukkar ekki fyrir strax. Pöntunin sýnir `Partially Invoiced`. Endurtaktu fyrir afganginn síðar. Hver reikningur verður að halda tengingu sinni við pöntunina: reitnum `Sales Order` á reikningnum.

`Invoice Status` ber saman fjárhæðir, ekki línur. Pöntunin er `Invoiced` um leið og tengdir reikningar hennar ná samtals að minnsta kosti fjárhæðinni í `Order Amount`. Ef þú reikningsfærir á endanum minna en pöntunin sagði til um, til dæmis eftir verðbreytingu, er pöntunin áfram `Partially Invoiced` þar til þú breytir pöntuninni til samræmis. Reikningur sem er sleginn inn frá grunni og ekki tengdur pöntuninni er alls ekki talinn með.

### Afhending í áföngum

Afritaðu pöntunina í afhendingarseðil fyrir því sem þú sendir núna. Síðar afritarðu hvern afhendingarseðil í reikning, eða reikningsfærir pöntunina í heild í lokin. Þangað til birtist það sem þú hefur afhent í `Qty to invoice` viðskiptamannsins.

## Góð ráð

- Gefðu tilboðum, pöntunum og reikningum hverjum sína númeraröð. Kveiktu á `Automatic reference` í `Form Defaults` á hverjum flipa.
- Tilboð sem þú vilt endurskoða: notaðu `Clone`, breyttu afritinu og hakaðu við `Cancelled` á upprunalega tilboðinu.
- Tilboð og pantanir geta verið endurtekin. Sjá [Endurteknar færslur](/customize/recurring-transactions/).
