---
title: "Manager kirjanpitäjille"
description: "Mikä Managerissa on toisin, jos kahdenkertainen kirjanpito on sinulle jo tuttua, ja miksi se on rakennettu niin. Pääkirja, kontrollitilit, tilikauden vaihde ja muuta."
sourceHash: "aa8c8382c328"
---
Jos olet käyttänyt muita kirjanpito-ohjelmia, suurin osa Managerista tuntuu tutulta. Muutama asia toimii toisin, ja jokaiselle on syynsä. Tällä sivulla kerrotaan, mitä ne ovat ja mitä hyödyt niistä, sanotaan suoraan, missä ratkaisu jättää työtä sinulle, ja linkit vievät yksityiskohtiin.

## Pääkirja johdetaan, sitä ei tallenneta

Manager tallentaa tositteita: kuitteja, maksuja, laskuja, palkkalaskelmia ja kirjanpitovientejä. Pääkirjan kirjauksia se ei tallenna. Pääkirja muodostetaan tositteista aina, kun jotakin lukua tarvitaan, joten pääkirja ja tositteet eivät voi koskaan olla ristiriidassa.

Mitä tästä hyödyt:

- **Tallennettu tosite on pääkirjassa.** Erillistä kirjausvaihetta, eriä tai jäljitettävää kirjaamattomien tilaa ei ole.
- **Korjaat virheen siellä, missä se tehtiin.** Kun korjaat vanhan laskun, varastonimikkeen taustalla olevan tilin, asiakkaan kontrollitilin tai verokoodin verokannan, jokainen asiaan liittyvä tapahtuma on oikein alkuperäisellä päivämäärällään. Oikaisuja ja uudelleenkirjauksia ei jää myöhemmin selitettäväksi.
- **Kirjausketju on täydellinen ilman oikaisuvientejä.** Näkymä `History` tallentaa jokaisen luonnin, päivityksen ja poiston sekä arvot ennen muutosta ja sen jälkeen.
- **Sinä päätät, milloin kausi on lopullinen.** Aseta [lukituspäivämäärä](/accountants/lock-date/), kun kausi on raportoitu, niin mikään kyseisenä päivänä tai sitä ennen ei voi muuttua.

## Tilikauden vaihde ei tarvitse tilinpäätösvientiä

Tuloslaskelman tilejä ei koskaan päätetä omaan pääomaan, koska siihen ei ole tarvetta. Jokainen tuloslaskelman tilille tehty kirjaus lasketaan samalla hetkellä mukaan taseen tiliin `Retained earnings`. Minkä tahansa päivän tase näyttää siis kertyneet voittovarat niin, että tulos kyseiseen päivään asti on mukana, ja tase on aina tasapainossa.

Tuloslaskelma laskee yhteen tulo- ja kulutilit minkä tahansa kahden päivämäärän väliltä, joten uusi vuosi alkaa nollasta, koska valitset uudet päivämäärät. Ajettavaa päätösrutiinia ei ole, eikä mitään tarvitse avata uudelleen, jos edellisen vuoden lukua on korjattava. Minkä tahansa kauden voi raportoida samalla tavalla: tilikauden, kalenterivuoden tai viimeiset kaksitoista kuukautta. Katso [Tilikauden vaihde](/accountants/year-end/).

## Osakirjanpidot ovat automaattisesti kontrollitilejä

Asiakkaat, toimittajat, pankkitilit, työntekijät, varastonimikkeet, käyttöomaisuus, sijoitukset, pääomatilit ja erityistilit ovat osakirjanpitoja. Kukin niistä summautuu kontrollitilille, jonka Manager luo, kun ensimmäinen tietue lisätään: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` ja niin edelleen.

- Kontrollitilille ei voi kirjata nimeämättä alatiliä. Rivi, jonka tili on `Accounts receivable`, kysyy asiakasta. Jos alatili puuttuu, summa menee tilille `Suspense`.
- Osakirjanpito täsmää aina kontrollitiliinsä, koska ne ovat samaa tietoa.
- Voit luoda lisää kontrollitilejä ja liittää niihin yksittäisiä asiakkaita, pankkitilejä tai omaisuuseriä, esimerkiksi näyttääksesi luottokortin velkana. Katso [Kontrollitilit](/accountants/control-accounts/).

## Tilikartan suunnittelet itse

Tilikartalla ei ole juuri lainkaan kiinteää rakennetta. Tuloslaskelman rakenteen muodostat itse ryhmillä, sisäkkäisillä ryhmillä ja välisummilla, joten moniportainen laskelma, jossa on myyntikate, liikevoitto ja mikä tahansa muu raportoimasi välisumma, on vain järjestelykysymys. Tilillä ei ole ”tyyppi”-kenttää: tilin luonne määräytyy siitä, mihin sen sijoitat, taseen puolelle otsikon `Assets`, `Liabilities` tai `Equity` alle tai tuloslaskelman puolelle tulo- tai kuluryhmään. Tilin tyyppi ja sen paikka laskelmissa eivät siksi voi olla ristiriidassa.

Samasta syystä mallitilikarttaa ei ole. Uusi yritys aloittaa vain muutamalla tilillä, ja kontrollitilit ilmestyvät sitä mukaa kuin toimintoja otetaan käyttöön, joten tilikartassa on se, mitä yritys tarvitsee, eikä oletusluetteloa, jota pitäisi karsia. Hintana on, että ensimmäinen käyttöönotto on käsin tehtävää työtä. Katso [Tilikartta](/accountants/chart-of-accounts/).

Tilikoodit ovat valinnaisia.

## Keskeneräiset kirjaukset tallennetaan ja merkitään, niitä ei hylätä

Manager tallentaa keskeneräisen tositteen ja merkitsee sen sen sijaan, että kieltäytyisi tallentamasta. Rivi ilman tiliä, epätasapainossa oleva kirjanpitovienti tai luokittelematon pankkituonti kirjaa selvittämättömän summan tilille `Suspense`. Työtä ei koskaan menetetä yhden puuttuvan tiedon takia, kirjanpito on silti tasapainossa, ja kaikki huomiota vaativa on yhdessä paikassa. `Suspense` näkyy `Summary`-välilehdellä vain silloin, kun sillä on saldoa, joten puhtaassa kirjanpidossa sitä ei näy. Katso [Aputili](/accountants/suspense/).

## Suoriteperusteinen kirjanpito, maksuperuste pyydettäessä

Kirjanpito pidetään aina suoriteperusteisesti. Maksuperuste on tilinpäätöslaskelmien ja veroraporttien raportointivalinta (`Accounting method`). Se lasketaan lennossa kirjaamalla kukin lasku maksetun määrän suhteessa. Sama kirjanpito antaa molemmat näkymät. Katso [Voitto ei ole rahaa](/concepts/profit-vs-cash/).

## Maksut kohdistetaan automaattisesti, ellet määrää toisin

Kuitti, joka kirjataan asiakkaan osalta tilille `Accounts receivable` valitsematta laskua, kohdistetaan kyseisen asiakkaan laskuihin aikaisimmasta eräpäivästä alkaen. Sama koskee toimittajia. Voit ohittaa tämän valitsemalla riville laskun. Katso [Maksujen vastaanottaminen](/sales/getting-paid/).

## Valuuttamääräiset saldot arvostetaan raporteissa, ei koskaan viennillä

Valuuttamääräiset saldot (pankkitilit, asiakkaat, toimittajat, työntekijät, erityistilit) muunnetaan aina raporttia ajettaessa viimeisimmällä kurssilla, joka on annettu raportin päivälle tai sitä ennen. Erotus menee tilille `Foreign exchange gains (losses)`. Minkä tahansa päivän tase on siis jo valmiiksi arvostettu: kuukauden lopussa ei kirjata arvostusvientiä eikä sellaista peruuteta seuraavassa kuussa.

Tuloslaskelma näyttää kurssieroista yhden luvun, jossa toteutuneet ja toteutumattomat ovat yhdessä. Kokonaissumma on nopea laskea. Erittely ei ole, koska se edellyttää kauden jokaisen valuuttamääräisen tapahtuman läpikäyntiä, joten se lasketaan vain pyydettäessä, erillisessä raportissa. Näin tilinpäätöslaskelmat pysyvät nopeina, ja erittely pysyy kokonaissumman analyysina eikä ole kirjaus kirjanpidossasi. Katso [Kurssivoitot ja -tappiot](/currencies/gains-and-losses/).

## Varasto: jatkuva seuranta, ja kustannukset muuttuvat vain, kun niin päätät

Varastokirjanpito on jatkuvaa. Ostot kirjataan tilin `Inventory on hand` debetiin. Myynnit kirjaavat myyntiä vastaavat kulut laskun päivälle päivätyn yksikkökustannuksen mukaan. Yksikkökustannukset päivittyvät, kun ajat toiminnon `Inventory Cost Correction`, joka laskee tapahtumahistoriasta liukuvan painotetun keskiarvon ja näyttää sinulle ehdottamansa muutokset ennen kuin mitään tallennetaan.

Tämä vaihe on tarkoituksellinen. Jos kustannukset laskettaisiin uudelleen automaattisesti, takautuvasti päivätty osto muuttaisi huomaamatta myöhempien kuukausien myyntiä vastaavia kuluja, mahdollisesti kausilla, jotka olet jo raportoinut. Monet järjestelmät välttävät tämän jättämällä kustannukset kokonaan laskematta uudelleen takautuvan kirjauksen jälkeen, jolloin sinulla ei ole mitään keinoa korjata todellista virhettä. Manager antaa sinun korjata takautuvasti, mutta vain silloin, kun itse päätät, ja vasta nähtyäsi muutokset. Koska yksikkökustannukset ovat tallennettuja lukuja, kirjanpitosi ei myöskään muutu pelkästään siksi, että Managerin uusi versio laskee kustannuksen eri tavalla.

Mitä se sinulta vaatii: aja se säännöllisesti ja ennen raportointia. Siihen asti nimikkeen, jolla ei ole yksikkökustannusta, myynnit kirjaavat kustannukseksi nollan. Katso [Varaston kustannuslaskenta](/inventory/costing/).

Määriä seurataan kahdessa ulottuvuudessa, omistuksen ja fyysisen sijainnin mukaan, joten laskutetut mutta toimittamattomat tavarat ovat näkyvissä, ja samoin toimitetut mutta laskuttamattomat tavarat.

Omistus seuraa laskua, ei tavaroiden liikettä. Myyntilasku kirjaa myynnin ja myyntiä vastaavat kulut. Lähetysluettelo ei kirjaa mitään. Tavarat, jotka olet toimittanut mutta et laskuttanut, pysyvät siksi tilillä `Inventory on hand`, eikä niistä kirjata vielä tuloa. Ostopuolella tavarat, jotka olet vastaanottanut mutta joista sinua ei ole laskutettu, eivät ole tilillä `Inventory on hand`, eikä ostovelkaa kirjata.

Tämä on tarkoituksellinen yksinkertaistus. Yksi asiakirja ratkaisee jokaisen kirjauksen, joten lähetysluettelon tai tavaroiden vastaanoton voi syöttää, muuttaa tai jättää pois ilman, että yhdenkään tilin saldo muuttuu, ja yrityksellä, joka ei käytä niitä koskaan, on silti oikea kirjanpito.

Mitä se sinulta vaatii: jos myynti on kirjattava tuloksi silloin, kun tavarat lähtevät, päivää lasku sille päivälle. `Qty to invoice` ja `Qty awaiting invoice` näyttävät, mikä on liikkunut ilman laskua, joten voit tarkistaa sen ennen raportointia. Katso [Managerin seuraamat määrät](/inventory/quantities/).

## Poistot syötetään, niitä ei ajasteta

Manager ei ylläpidä omaisuuseräkohtaista poistosuunnitelmaa eikä kirjaa poistoja itsestään. Syötät kunkin kauden poistot itse, joten kirjanpitoon ei päädy mitään, mitä et ole nähnyt. Laskentataulukkoraportti laskee poistot menojäännösmenetelmällä ja voi luoda kirjauksen puolestasi. Muilla menetelmillä lasket summan itse ja syötät sen. Kun omaisuuseriä on paljon, tämä on työläämpää kuin ajastettu ajo. Katso [Käyttöomaisuus ja poistot](/assets/fixed-assets/).

## Alkusaldoilla ei ole päivämäärää

Alkusaldot syötetään kohdassa `Settings` → `Starting Balances`. Ne sijoittuvat kaikkien päivättyjen tapahtumien edelle, ja jokaisen vastakirjaus menee tilille `Retained earnings`, joten tasapainotettavaa avausvientiä ei ole ja voit syöttää ne osio kerrallaan, missä tahansa järjestyksessä. Saamiset ja velat tuodaan yksittäisinä maksamattomina laskuina. Katso [Alkusaldot](/accountants/starting-balances/).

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
