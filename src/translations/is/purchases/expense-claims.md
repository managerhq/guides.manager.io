---
title: "Útgjaldakröfur"
description: "Skráðu kostnað rekstrarins sem einhver greiddi úr eigin vasa og endurgreiddu viðkomandi."
sourceHash: "c3de8b983313"
---
Starfsmaður kaupir prentarapappír með eigin korti. Eigandinn borgar viðskiptahádegisverð með reiðufé úr eigin veski. Fyrirtækið greiddi ekki, svo það er engin greiðsla til að skrá, en kostnaðurinn er til staðar og fyrirtækið skuldar nú viðkomandi.

Útgjaldakrafa skráir hvort tveggja.

Notaðu hana líka fyrir kostnað rekstrarins sem fór á persónulegt kreditkort. Ekki setja persónulega kortið upp sem bankareikning.

Útgjaldakröfur henta líka fyrir fastar greiðslur upp í kostnað: gjald á hvern kílómetra fyrir afnot af einkabíl, eða dagpeninga fyrir fæði. Engri verslun var greitt, en fyrirtækið ber kostnað og skuldar viðkomandi. Lýstu greiðslunni í reitnum `Payee` eða `Description`, til dæmis „Aksturspeningar“, og skráðu magn og taxta á línuna.

Kveiktu á flipanum `Expense Claims` með `Customize`.

## Hver getur verið greiðandi

| Greiðandi | Settur upp í | Fyrirtækið skuldar honum síðan í gegnum |
|---|---|---|
| Starfsmaður | Flipanum `Employees` | `Employee clearing account` |
| Eigandi | Flipanum `Capital Accounts` | Eigendareikning hans |
| Hver sem er annar | `Settings` → `Expense Claim Payers` | `Expense claims` |

Sama manneskjan getur verið sett upp á fleiri en einum þessara staða. Sameiganda mætti til dæmis líka bæta við sem greiðanda útgjaldakrafna, til að halda hversdagslegum kröfum utan við eigendareikning hans. Hann birtist þá tvisvar í listanum `Paid by`, svo gefðu skráningunum tveimur heiti sem þú getur greint í sundur.

## Skrá kröfu

Opnaðu `Expense Claims` og smelltu á `New Expense Claim`.

| Reitur | Hvað á að skrá |
|---|---|
| `Date` | Dagsetningin á kvittuninni |
| `Reference` | Valfrjálst |
| `Paid by` | Sá sem greiddi |
| `Payee` | Verslunin eða birgirinn sem fékk peningana |
| `Description` | Valfrjálst |
| Línur | `Account` (gjaldalykillinn), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Hakaðu við ef fjárhæðirnar á kvittuninni eru með skatti, eins og þær eru yfirleitt |

Hengdu mynd af kvittuninni við eftir að þú vistar.

Ef kostnaðurinn verður rukkaður áfram á viðskiptamann velur þú `Billable expenses` sem lykil og síðan viðskiptamanninn. Sjá [Útseldur tími og endurrukkaður kostnaður](/sales/billable-time/).

## Hvað hún gerir

Krafa frá starfsmanni vegna ritfanga upp á 66.00 með 10% skatti:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Ritföng | 60.00 | |
| VSK til greiðslu | 6.00 | |
| Uppgjörslykill launa (starfsmaðurinn) | | 66.00 |

## Endurgreiða viðkomandi

Skráðu greiðslu á sama lykil og krafan var færð á í kredit:

| Greiðandinn var | Greiðslulína |
|---|---|
| Starfsmaður | `Employee clearing account` → starfsmaðurinn. Eða bættu fjárhæðinni við næstu launagreiðslu hans: krafan er þegar inni í stöðu hans |
| Eigandi | Oft ekkert. Krafan hækkaði það sem fyrirtækið skuldar eigandanum, líkt og framlag. Ef þú greiðir hana samt út: `Capital Accounts` → eigandinn |
| Greiðandi útgjaldakrafna | `Expense claims` → greiðandinn |

Stjórnandi félags eða einstaklingur í rekstri sem er settur upp sem greiðandi útgjaldakrafna vill ef til vill ekki fá peningana til baka. Þá jafnar þú kröfuna út með [dagbókarfærslu](/accountants/journal-entries/): debet á `Expense claims` → greiðandinn, kredit á lánareikning stjórnandans eða eiginfjárlykil eigandans.

## Útgjaldakrafa eða greiðsla?

| Hver greiddi | Notaðu |
|---|---|
| Fyrirtækið, af bankareikningi sínum, með korti sínu eða úr sjóði | Greiðslu |
| Einstaklingur, úr eigin vasa | Útgjaldakröfu |
| Birgir sem veitir gjaldfrest | Innkaupareikning |

`Reports` → `Expense Claims Summary` sýnir kröfur, endurgreiðslur og ógreidda stöðu hvers greiðanda útgjaldakrafna. Þar eru ekki kröfur starfsmanna, sem eru í stöðu hvers starfsmanns á flipanum `Employees`, né kröfur eigenda, sem eru á eigendareikningum þeirra. Ef þú vilt hafa kröfur allra í einni og sömu skýrslunni skaltu setja alla upp sem greiðendur útgjaldakrafna.
