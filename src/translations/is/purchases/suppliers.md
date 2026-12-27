---
title: "Birgjar"
description: "Bættu við fyrirtækjunum sem þú kaupir af í reikning og fylgstu með því hvað þú skuldar hverju þeirra."
sourceHash: "d66bb6988759"
---
Birgir í Manager er aðili sem sendir þér reikninga sem þú greiðir síðar. Þú þarft ekki að skrá birgi fyrir það sem þú staðgreiðir: skráðu [greiðslu](/banking/receipts-and-payments/) og sláðu inn nafnið.

Kveiktu á flipanum `Suppliers` með `Customize`.

## Bæta við birgi

Opnaðu `Suppliers`, smelltu á `New Supplier`, fylltu út spjaldið og smelltu á `Create`.

| Reitur | Hvað hann gerir |
|---|---|
| `Name` | Nafn birgisins |
| `Code` | Valfrjálst. Þú getur slegið það inn í stað nafnsins |
| `Credit limit` | Það mesta sem birgirinn leyfir þér að skulda. Manager sýnir hve mikið er eftir |
| `Currency` | Birtist ef þú notar erlenda gjaldmiðla. Pantanir, reikningar og debetreikningar birgisins eru þá í þeim gjaldmiðli |
| `Address` | Prentað á innkaupapantanir |
| `Email` | Notað þegar þú sendir innkaupapöntun í tölvupósti |
| `Division` | Birtist ef þú notar víddir |
| `Control account` | Birtist ef þú hefur stofnað sérsniðna safnlykla fyrir birgja |
| `Inactive` | Felur birginn í listum |

Birgi með færslur er ekki hægt að eyða, því þá myndu færslurnar missa birginn sinn. Hakaðu í staðinn við `Inactive`. Óvirkir birgjar eru áfram neðst í listanum `Suppliers`, daufir á lit, og þar getur þú breytt þeim og tekið hakið af aftur.

Reiturinn `Code` nýtist í fleira en fljótlega skráningu: hann greinir í sundur tvo birgja með sama nafn, eða tvær pöntunardeildir sama fyrirtækis sem þú hefur sett upp sem aðskilda birgja. Til að skrá eitthvað annað um birgi, svo sem tengilið, bætir þú við [sérreit](/customize/custom-fields/).

## Lesa úr listanum

| Dálkur | Merking |
|---|---|
| `Accounts payable` | Það sem þú skuldar birginum núna, í gjaldmiðli hans. Smelltu til að sjá færslurnar |
| `Status` | `Paid` þegar staðan er núll, `Unpaid` þegar þú skuldar honum, `Overpaid` þegar hann skuldar þér |
| `Available credit` | `Credit limit` að frádregnu `Accounts payable` |
| `Qty to receive` | Vörur sem birgirinn hefur reikningsfært en hafa ekki borist |
| `Qty awaiting invoice` | Vörur sem hafa borist en birgirinn hefur ekki reikningsfært |
| `Withholding tax payable` | Skattur sem þú hélst eftir af greiðslum til birgisins og skuldar enn skattyfirvöldum |
| `Purchase Invoices` (innkaupareikningar), `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Fjöldi hvers um sig. Smelltu til að sjá þau |

Samtala dálksins `Accounts payable` er línan `Accounts payable` á efnahagsreikningnum þínum.

## Yfirlit og aldursgreining

| Skýrsla | Sýnir |
|---|---|
| `Aged Payables` | Ógreidda reikninga birgja eftir því hve langt þeir eru komnir fram yfir gjalddaga. Notaðu hana til að skipuleggja greiðslur |
| `Supplier Summary` | Upphafsstöðu, reikningsfært, greitt og lokastöðu hvers birgis á tímabili |
| `Supplier Statements (Unpaid Invoices)` | Ógreidda reikninga eins birgis |
| `Supplier Statements (Transactions)` | Allt sem tengist einum birgi á tímabili, til að bera saman við yfirlitið sem hann sendi þér |

Birgjayfirlit eru til eigin nota. Þau eru sjaldan send birginum.

Á `Supplier Statements (Transactions)` eru debet og kredit séð frá sjónarhóli þess sem þú skuldar: reikningur er kredit, því hann hækkar skuldina, og greiðsla er debet.

Aðeins það sem fór í gegnum `Accounts payable` kemur fram á yfirliti. Reikningur sem þú greiddir með venjulegri greiðslu á gjaldalykil gerir það ekki, jafnvel þótt þú hafir valið birginn í reitnum `Payee`.

## Þegar þú þarft alls ekki birgja

Ef þú greiðir hvern reikning um leið og hann berst getur þú sleppt flipunum `Suppliers` og `Purchase Invoices` og skráð hvern reikning sem greiðslu á gjaldalykil. Þú missir möguleikann á að sjá hvað þú skuldar, enda skuldar þú aldrei neitt lengi.

Þú getur blandað þessu tvennu saman: reikningar fyrir birgjana sem veita þér gjaldfrest, venjulegar greiðslur fyrir búðina, veiturnar og allt sem keypt er með korti. Hafðu í huga að venjuleg greiðsla nýtir ekki fyrirframgreiðslu eða inneign sem þú átt hjá birgi og verður ekki hluti af sögu þess birgis. Til þess skráir þú innkaupareikning og greiðir hann.

Notaðu birgja og innkaupareikninga þegar:

- þú greiðir reikninga nokkru eftir að þú færð þá,
- þú vilt að kostnaður teljist í mánuðinum sem hann tilheyrir, ekki mánuðinum sem þú greiðir,
- þú kaupir birgðir í reikning, eða
- þú þarft lista yfir það sem þú skuldar.
