---
title: "Näin Manager pitää kirjanpitoa puolestasi"
navTitle: "Näin Manager pitää kirjanpitoa"
description: "Kirjaat tapahtuneen kuittina, maksuna tai laskuna. Manager muuntaa sen kahdenkertaiseksi kirjanpidoksi. Näin nämä kaksi liittyvät toisiinsa."
sourceHash: "1e9c951303ec"
---
Vanhemmat kirjanpitojärjestelmät ja useimmat oppikirjat lähtevät liikkeelle päiväkirjasta: kirjoitat kirjauksen ja viet sen sitten pääkirjaan. Manager toimii toisin päin. Kirjaat, **mitä tapahtui**, käyttäen sellaista asiakirjaa, joka yrityksellä jo on, ja Manager johtaa siitä kirjauksen.

## Sinä kirjaat asiakirjoja

| Mitä tapahtui | Mitä syötät Manageriin | Välilehti |
|---|---|---|
| Pankki- tai käteistilille tuli rahaa | Kuitti | `Receipts` |
| Pankki- tai käteistililtä lähti rahaa | Maksu | `Payments` |
| Siirsit rahaa omien tiliesi välillä | Tilisiirto | `Inter Account Transfers` |
| Laskutit asiakasta, joka maksaa myöhemmin | Myyntilasku | `Sales Invoices` |
| Toimittaja laskutti sinua, ja maksat myöhemmin | Ostolasku | `Purchase Invoices` |
| Palautit asiakkaalle rahaa tai pienensit asiakkaan velkaa | Hyvityslasku | `Credit Notes` |
| Toimittaja pienensi velkaasi | Veloitusilmoitus | `Debit Notes` |
| Joku maksoi yrityksen kulun omasta pussistaan | Kululaskelma | `Expense Claims` |
| Laskit työntekijän palkan | Palkkalaskelma | `Payslips` |
| Kaikki, mikä ei sovi muualle | Kirjanpitovienti | `Journal Entries` |

Kukin välilehti otetaan käyttöön vasta, kun tarvitset sitä. Yritys, joka myy käteisellä ja jolla ei ole varastoa, voi käyttää välilehtiä `Bank and Cash Accounts`, `Receipts` ja `Payments` eikä mitään muuta. Katso [Valitse välilehtesi](/start/tabs/).

## Manager tekee kirjaukset

Jokaisella asiakirjalla on kiinteä kaava. Muutama esimerkki, kussakin summa 100 ilman veroa:

**Vuokran maksu pankkitililtä**

| Tili | Debet | Kredit |
|---|--:|--:|
| Vuokra | 100.00 | |
| Käteinen ja käteisen vastineet | | 100.00 |

**Myyntilasku konsultoinnista**

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset | 100.00 | |
| Konsultointitulot | | 100.00 |

**Kuitti samalta asiakkaalta, joka maksaa laskun**

| Tili | Debet | Kredit |
|---|--:|--:|
| Käteinen ja käteisen vastineet | 100.00 | |
| Myyntisaamiset | | 100.00 |

Asiakirjoissa valitsit vain, ”mikä pankkitili”, ”mikä asiakas” ja ”mikä tulo- tai kulutili”. Toinen puoli seurasi asiakirjan lajista.

Koko luettelo on sivulla [Mitä kukin tapahtuma kirjaa](/reference/postings/).

## Pääkirja on aina ajan tasalla

Manager ei tallenna pääkirjan kirjauksia. Se laskee ne asiakirjoistasi joka kerta, kun se näyttää luvun. Tästä seuraa kolme hyödyllistä asiaa:

- **Erillistä kirjausvaihetta ei ole.** Asiakirja vaikuttaa raportteihin heti, kun tallennat sen.
- **Muokkaaminen korjaa kaiken.** Jos muutat vanhan laskun summaa, päivämäärää tai tiliä, muutos näkyy jokaisessa raportissa. Mitään ei tarvitse peruuttaa ja syöttää uudelleen.
- **Poistaminen todella poistaa.** Poistetusta asiakirjasta ei jää tileille jälkeäkään.

Tämän vapauden vuoksi Managerissa on myös [lukituspäivämäärä](/accountants/lock-date/): kun kausi on lopullinen, lukitset sen, jottei kukaan muuta sitä vahingossa.

## Katso minkä tahansa luvun takana olevat kirjaukset

Välilehdellä `Summary` jokainen saldo on linkki. Napsauta lukua rivin `Accounts receivable` vieressä, niin Manager näyttää, kuka rahat on velkaa. Napsauta asiakkaan saldoa, niin se luettelee laskut ja kuitit, joista saldo koostuu. Napsauta lukua kulutilin vieressä, niin näet tilin jokaisen tapahtuman sarakkeissa `Debit` ja `Credit`.

Kun jokin luku näyttää väärältä, syyn saa selville näin: napsauta sitä ja jatka napsauttamista, kunnes pääset asiakirjaan asti.

## Tilit, joita sinun ei koskaan tarvitse luoda

Jotkin tilit ilmestyvät itsestään, kun alat käyttää jotakin ominaisuutta:

| Kun lisäät | Manager lisää tilin |
|---|---|
| Pankki- tai käteistilin | `Cash & cash equivalents` |
| Asiakkaan | `Accounts receivable` |
| Toimittajan | `Accounts payable` |
| Varastonimikkeen | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Työntekijän | `Employee clearing account` |
| Käyttöomaisuushyödykkeen | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Verokoodin | `Tax payable` |

Kukin niistä on taseessa yksi rivi, joka on monen pienemmän saldon summa. `Accounts receivable` on kaikkien asiakkaiden velkojen summa; kunkin asiakkaan osuus näkyy välilehdellä `Customers`. Kirjanpitäjät kutsuvat näitä **kontrollitileiksi**. Voit nimetä ne uudelleen ja jakaa ne osiin, mutta et voi poistaa niitä niin kauan kuin ominaisuus on käytössä. Lisää oppaassa [Kontrollitilit](/accountants/control-accounts/).

Tulo- ja kulutilit saat suunnitella itse. Katso [Tilikartta](/accountants/chart-of-accounts/).

## Kun Manager ei tiedä, minne jokin kuuluu

Jos tallennat rivin valitsematta tiliä, summa menee tilille nimeltä `Suspense`. Se näkyy välilehdellä `Summary` vain silloin, kun sillä on jotakin. Pidä sitä tehtäväluettelona: napsauta saldoa, avaa jokainen tapahtuma ja valitse oikea tili. Valmiissa kirjanpidossa tilillä `Suspense` ei ole saldoa. Katso [Aputili](/accountants/suspense/).
