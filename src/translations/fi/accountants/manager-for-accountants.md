---
title: "Manager kirjanpitäjille"
description: "Mikä Managerissa on toisin, jos kahdenkertainen kirjanpito on sinulle jo tuttua. Pääkirja, kontrollitilit, tilikauden vaihde ja asiat, jotka yllättävät."
sourceHash: "4dc3ee6ed1d7"
---
Jos olet käyttänyt muita kirjanpito-ohjelmia, suurin osa Managerista tuntuu tutulta. Muutama suunnitteluratkaisu poikkeaa kuitenkin totutusta niin paljon, että ne kannattaa tuntea ennen aloittamista. Tällä sivulla ne luetellaan, ja linkit vievät yksityiskohtiin.

## Pääkirja johdetaan, sitä ei tallenneta

Manager tallentaa tositteita: kuitteja, maksuja, laskuja, palkkalaskelmia ja kirjanpitovientejä. Pääkirjan kirjauksia se ei tallenna. Pääkirja muodostetaan tositteista aina, kun jotakin lukua tarvitaan.

Seuraukset:

- **Ei erillistä kirjausvaihetta, ei eriä, ei kirjaamattomien tilaa.** Tallennettu tosite on pääkirjassa.
- **Muokkaus kirjaa historian uudelleen.** Kun muutat vanhaa laskua, varastonimikkeen taustalla olevaa tiliä, asiakkaan kontrollitiliä tai verokoodin verokantaa, pääkirja muuttuu jokaisen asiaan liittyvän tapahtuman osalta alkuperäisille päivämäärille.
- **Poistamisesta ei jää oikaisuvientiä.** Kirjausketjuna toimii näkymä `History`, joka tallentaa jokaisen luonnin, päivityksen ja poiston sekä arvot ennen muutosta ja sen jälkeen. Oikaisujen ketjua ei ole.
- **Kausien eheys on sinun vastuullasi.** Ota [lukituspäivämäärä](/accountants/lock-date/) käyttöön, kun kausi on raportoitu.

## Tilinpäätösvientejä ei tehdä

Tuloslaskelman tilejä ei koskaan päätetä omaan pääomaan. Jokainen tuloslaskelman tilille tehty kirjaus lasketaan samalla hetkellä mukaan taseen tiliin `Retained earnings`. Minkä tahansa päivän tase näyttää siis kertyneet voittovarat niin, että tulos kyseiseen päivään asti on mukana, ja tase on aina tasapainossa.

Tuloslaskelma yksinkertaisesti laskee yhteen tulo- ja kulutilit kahden päivämäärän väliltä. Uusi vuosi alkaa nollasta, koska valitset uudet päivämäärät. Katso [Tilikauden vaihde](/accountants/year-end/).

## Osakirjanpidot ovat automaattisesti kontrollitilejä

Asiakkaat, toimittajat, pankkitilit, työntekijät, varastonimikkeet, käyttöomaisuus, sijoitukset, pääomatilit ja erityistilit ovat osakirjanpitoja. Kukin niistä summautuu kontrollitilille, jonka Manager luo, kun ensimmäinen tietue lisätään: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` ja niin edelleen.

- Kontrollitilille ei voi kirjata nimeämättä alatiliä. Rivi, jonka tili on `Accounts receivable`, kysyy asiakasta. Jos alatili puuttuu, summa menee tilille `Suspense`.
- Osakirjanpito täsmää aina kontrollitiliinsä, koska ne ovat samaa tietoa.
- Voit luoda lisää kontrollitilejä ja liittää niihin yksittäisiä asiakkaita, pankkitilejä tai omaisuuseriä, esimerkiksi näyttääksesi luottokortin velkana. Katso [Kontrollitilit](/accountants/control-accounts/).

## Tilikartta on aluksi lähes tyhjä

Mallitilikarttaa ei ole, eikä tilillä ole ”tyyppi”-kenttää. Tilin luonne määräytyy siitä, mihin sen sijoitat: taseen puolelle otsikon `Assets`, `Liabilities` tai `Equity` alle tai tuloslaskelman puolelle tulo- tai kuluryhmään. Tuloslaskelman rakenteen muodostat itse ryhmillä ja välisummilla. Katso [Tilikartta](/accountants/chart-of-accounts/).

Tilikoodit ovat valinnaisia.

## Aputili tarkistusvirheiden sijaan

Manager tallentaa keskeneräisen tositteen mieluummin merkinnän kera kuin kieltäytyy tallentamasta. Rivi ilman tiliä, epätasapainossa oleva kirjanpitovienti tai luokittelematon pankkituonti kirjaa selvittämättömän summan tilille `Suspense`, joka näkyy `Summary`-välilehdellä vain silloin, kun sillä on saldoa. Katso [Aputili](/accountants/suspense/).

## Suoriteperusteinen kirjanpito, maksuperuste pyydettäessä

Kirjanpito pidetään aina suoriteperusteisesti. Maksuperuste on tilinpäätöslaskelmien ja veroraporttien raportointivalinta (`Accounting method`). Se lasketaan lennossa kirjaamalla kukin lasku maksetun määrän suhteessa. Sama kirjanpito antaa molemmat näkymät. Katso [Voitto ei ole rahaa](/concepts/profit-vs-cash/).

## Maksut kohdistetaan automaattisesti, ellet määrää toisin

Kuitti, joka kirjataan asiakkaan osalta tilille `Accounts receivable` valitsematta laskua, kohdistetaan kyseisen asiakkaan laskuihin aikaisimmasta eräpäivästä alkaen. Sama koskee toimittajia. Voit ohittaa tämän valitsemalla riville laskun. Katso [Maksujen vastaanottaminen](/sales/getting-paid/).

## Valuuttamääräiset saldot arvostetaan raporteissa, ei koskaan viennillä

Valuuttamääräiset saldot (pankkitilit, asiakkaat, toimittajat, työntekijät, erityistilit) muunnetaan aina raporttia ajettaessa viimeisimmällä kurssilla, joka on annettu raportin päivälle tai sitä ennen. Erotus menee tilille `Foreign exchange gains (losses)`. Arvostusvientiä et tee koskaan. Toteutuneita ja toteutumattomia eriä ei erotella tuloslaskelmassa, vaan toteutuneen osan saa erillisestä raportista. Katso [Kurssivoitot ja -tappiot](/currencies/gains-and-losses/).

## Varasto: jatkuva seuranta ja kustannuslaskenta, jonka ajat itse

Varastokirjanpito on jatkuvaa. Ostot kirjataan tilin `Inventory on hand` debetiin. Myynnit kirjaavat myyntiä vastaavat kulut laskun päivälle päivätyn yksikkökustannuksen mukaan. Näitä yksikkökustannuksia ei ylläpidetä automaattisesti: ajat toiminnon `Inventory Cost Correction`, joka laskee tapahtumahistoriasta liukuvan painotetun keskiarvon ja päivittää ne. Siihen asti nimikkeen, jolla ei ole yksikkökustannusta, myynnit kirjaavat kustannukseksi nollan. Katso [Varaston kustannuslaskenta](/inventory/costing/).

Määriä seurataan kahdessa ulottuvuudessa, omistuksen ja fyysisen sijainnin mukaan, joten laskutetut mutta toimittamattomat tavarat ovat näkyvissä. Katso [Managerin seuraamat määrät](/inventory/quantities/).

## Poistot syötetään, niitä ei ajasteta

Automaattista poistoajoa ei ole. Laskentataulukkoraportti laskee poistot menojäännösmenetelmällä ja voi luoda kirjauksen puolestasi. Kaikki muu syötetään summana. Katso [Käyttöomaisuus ja poistot](/assets/fixed-assets/).

## Alkusaldoilla ei ole päivämäärää

Alkusaldot syötetään kohdassa `Settings` → `Starting Balances`. Ne sijoittuvat kaikkien päivättyjen tapahtumien edelle, ja jokaisen vastakirjaus menee tilille `Retained earnings`, joten tasapainotettavaa avausvientiä ei ole. Saamiset ja velat tuodaan yksittäisinä maksamattomina laskuina. Katso [Alkusaldot](/accountants/starting-balances/).

## Työskentely asiakkaiden kanssa

- Työpöytäversiota käyttävä asiakas voi lähettää sinulle varmuuskopiotiedoston. Tuot sen, teet työsi ja lähetät varmuuskopion takaisin. Vain toinen teistä saa syöttää tietoja kerrallaan.
- Palvelin- tai pilviversiossa asiakas lisää sinut käyttäjäksi. Katso [Käyttäjät ja käyttöoikeudet](/admin/users-and-permissions/).
- Joukkomuutokset tehdään kopioimalla luettelo taulukkolaskentaohjelmaan, muokkaamalla sitä ja liittämällä se takaisin. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).

## Pikaopas

| Haluat | Siirry kohtaan |
|---|---|
| Nähdä koetaseen | `Reports` → `Trial Balance` |
| Nähdä yhden tilin pääkirjan | Napsauta tilin saldoa näkymässä `Summary` tai valitse `Reports` → `General Ledger Transactions` |
| Kirjata oikaisun | `Journal Entries` |
| Nähdä, mitä tosite kirjaa | [Mitä kukin tapahtuma kirjaa](/reference/postings/) |
| Lukita kauden | `Settings` → `Lock Date` |
| Nähdä, kuka muutti mitä | `History`, oikeassa yläkulmassa yrityksen sisällä |
