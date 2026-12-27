---
title: "Toimittajat"
description: "Lisää yritykset, joilta ostat laskulla, ja seuraa, paljonko olet kullekin velkaa."
sourceHash: "d66bb6988759"
---
Toimittaja on Managerissa taho, joka lähettää sinulle laskuja, jotka maksat myöhemmin. Et tarvitse toimittajatietuetta asioille, jotka maksat heti: kirjaa [maksu](/banking/receipts-and-payments/) ja kirjoita nimi.

Ota välilehti `Suppliers` käyttöön kohdasta `Customize`.

## Toimittajan lisääminen

Avaa `Suppliers`, napsauta `New Supplier`, täytä lomake ja napsauta `Create`.

| Kenttä | Mitä se tekee |
|---|---|
| `Name` | Toimittajan nimi |
| `Code` | Valinnainen. Voit kirjoittaa sen nimen sijasta |
| `Credit limit` | Enimmäismäärä, jonka toimittaja antaa sinun olla velkaa. Manager näyttää, paljonko on jäljellä |
| `Currency` | Näkyy, jos käytössäsi on ulkomaan valuuttoja. Toimittajan tilaukset, laskut ja veloitusilmoitukset ovat silloin tässä valuutassa |
| `Address` | Tulostuu ostotilauksiin |
| `Email` | Käytetään, kun lähetät ostotilauksen sähköpostilla |
| `Division` | Näkyy, jos käytät osastoja |
| `Control account` | Näkyy, jos olet luonut toimittajille omia kontrollitilejä |
| `Inactive` | Piilottaa toimittajan luetteloista |

Toimittajaa, jolla on tapahtumia, ei voi poistaa, koska tapahtumat menettäisivät toimittajansa. Valitse sen sijaan `Inactive`. Ei-aktiiviset toimittajat jäävät luettelon `Suppliers` loppuun haalennettuina, ja siellä voit muokata niitä ja poistaa valinnan.

`Code` on hyödyllinen muuhunkin kuin nopeaan syöttöön: sen avulla erotat toisistaan kaksi samannimistä toimittajaa tai saman yrityksen kaksi tilauksia vastaanottavaa osastoa, jotka olet perustanut erillisiksi toimittajiksi. Jos haluat tallentaa toimittajasta muuta tietoa, kuten yhteyshenkilön, lisää [mukautettu kenttä](/customize/custom-fields/).

## Luettelon lukeminen

| Sarake | Merkitys |
|---|---|
| `Accounts payable` | Paljonko olet toimittajalle nyt velkaa, toimittajan valuutassa. Napsauta, niin näet tapahtumat |
| `Status` | `Paid`, kun saldo on nolla, `Unpaid`, kun olet toimittajalle velkaa, `Overpaid`, kun toimittaja on sinulle velkaa |
| `Available credit` | `Credit limit` vähennettynä sarakkeen `Accounts payable` määrällä |
| `Qty to receive` | Tavarat, jotka toimittaja on laskuttanut mutta jotka eivät ole saapuneet |
| `Qty awaiting invoice` | Tavarat, jotka ovat saapuneet mutta joita toimittaja ei ole laskuttanut |
| `Withholding tax payable` | Vero, jonka pidätit toimittajalle maksetuista maksuista ja jonka olet yhä velkaa verottajalle |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Kuinka monta kutakin on. Napsauta, niin näet ne |

Sarakkeen `Accounts payable` yhteissumma on taseesi rivi `Accounts payable`.

## Tiliotteet ja ikäjakauma

| Raportti | Näyttää |
|---|---|
| `Aged Payables` | Maksamattomat toimittajien laskut sen mukaan, kuinka paljon ne ovat myöhässä. Käytä sitä maksujen suunnitteluun |
| `Supplier Summary` | Kunkin toimittajan alkusaldon, laskutetun ja maksetun määrän sekä loppusaldon jaksolta |
| `Supplier Statements (Unpaid Invoices)` | Yhden toimittajan maksamattomat laskut |
| `Supplier Statements (Transactions)` | Kaiken yhden toimittajan kanssa jaksolla tapahtuneen, jotta voit verrata sitä toimittajan lähettämään tiliotteeseen |

Toimittajien tiliotteet ovat omaa käyttöäsi varten. Niitä lähetetään toimittajalle harvoin.

Raportissa `Supplier Statements (Transactions)` debet ja kredit ovat velkasi näkökulmasta: lasku on kredit, koska se kasvattaa velkaa, ja maksu on debet.

Tiliotteella on vain se, mikä kulki tilin `Accounts payable` kautta. Lasku, jonka maksoit pelkällä maksulla kulutilille, ei ole siinä, vaikka olisit valinnut toimittajan kenttään `Payee`.

## Kun et tarvitse toimittajia lainkaan

Jos maksat jokaisen laskun heti sen saapuessa, voit jättää pois välilehdet `Suppliers` ja `Purchase Invoices` ja kirjata jokaisen laskun maksuna kulutilille. Menetät mahdollisuuden nähdä, paljonko olet velkaa, koska et ole koskaan pitkään velkaa mitään.

Voit yhdistää molemmat tavat: laskut toimittajille, jotka antavat sinulle maksuaikaa, ja pelkät maksut kaupalle, sähkö- ja vesilaskuille ja kaikelle kortilla ostetulle. Muista, että pelkkä maksu ei käytä toimittajalla olevaa ennakkomaksuasi tai hyvitystäsi eikä kuulu kyseisen toimittajan historiaan. Sitä varten tallenna ostolasku ja maksa se.

Käytä toimittajia ja ostolaskuja, kun:

- maksat laskut jonkin ajan kuluttua niiden saapumisesta,
- haluat kulut sille kuukaudelle, jolle ne kuuluvat, etkä sille, jolloin maksat,
- ostat varastotavaraa laskulla tai
- tarvitset luettelon siitä, mitä olet velkaa.
