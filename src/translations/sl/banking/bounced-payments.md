---
title: "Zavrnjena in stornirana plačila"
description: "Kaj storiti, ko se strankin ček vrne neplačan ali ko banka vzame nazaj polog, ki ste ga že evidentirali."
navTitle: "Zavrnjena plačila"
sourceHash: "15e4fd83a520"
---
Evidentirali ste prejem od stranke. Nato se ček vrne neplačan ali pa banka polog stornira. Stranka vam je še vedno dolžna in vaše poslovne knjige morajo to pokazati.

Katero od treh rešitev boste uporabili, je odvisno od enega vprašanja: **ali se je denar sploh kdaj pojavil na vašem bančnem izpisku?**

| Kaj se je zgodilo na banki | Kaj storite v Managerju |
|---|---|
| Zaenkrat nič. Ček bo predložen znova | Prejem pustite na čakanju |
| Nič. Ček je brez vrednosti in nikoli ni prišel na vaš izpisek | Prejem izbrišite |
| Polog se je pojavil na izpisku in bil nato vzet nazaj | Storno evidentirajte kot plačilo |

## Pustite na čakanju

To uporabite, ko je težava začasna in bo banka ček sprejela znova.

Uredite prejem, v polju `Cleared` izberite `On a later date` in pustite datum prazen. Prejem ima zdaj stanje `Pending`. Ko bo ček končno unovčen, vnesite datum.

To deluje samo pri bančnem računu, pri katerem je označeno `Can have pending transactions`. Glejte [Bančni in gotovinski računi](/banking/bank-accounts/).

## Izbrišite prejem

Ček, ki ni bil nikoli unovčen, je isto, kot da plačila sploh ni bilo. Če se nikoli ni pojavil na vašem bančnem izpisku, prejem izbrišite. Račun je spet neplačan.

::: warning Ne velja za gotovinsko prodajo
Če je bil prejem gotovinska prodaja, torej brez izdanega računa v ozadju, je prejem edini zapis o prodaji in o zalogi, ki je zapustila skladišče. Če ga izbrišete, izbrišete prodajo. Raje ga stornirajte, kot je opisano spodaj.
:::

## Evidentirajte storno

Če je banka polog evidentirala in ga nato vzela nazaj, sta na vašem izpisku dve vrstici: priliv in odliv. V vaših poslovnih knjigah morata biti obe, sicer računa ne bo mogoče [uskladiti](/banking/reconciliation/).

Prvotni prejem obdržite. Za denar, ki je odšel, evidentirajte plačilo:

| Polje | Kaj vnesete |
|---|---|
| `Date` | Datum, ko je banka polog stornirala |
| `Paid from` | Bančni račun |
| `Payee` | `Customer`, nato izberite stranko |
| `Account` | `Accounts receivable`, nato stranko, nato isti račun, na katerega je bil vezan prejem |
| Znesek | Znesek čeka |
| `Description` | Na primer »Ček 1234 vrnjen neplačan« |

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov (stranka) | 550.00 | |
| Denarna sredstva (bančni račun) | | 550.00 |

Račun je spet neplačan in je prikazan kot zapadel, če je njegov rok plačila že potekel.

Če uvažate bančne izpiske, storno prispe sam kot nerazvrščeno plačilo. Razvrstite ga na enak način.

### Če računa ni bilo

Pri gotovinski prodaji ni računa, ki bi ga znova odprli, in morda niti zapisa o stranki. Ustvarite stranko, nato evidentirajte plačilo na `Accounts receivable` in stranko, brez računa. Prodaja in gibanje zalog ostaneta, kot sta bila, stranka pa vam zdaj dolguje denar.

Ko stranka zares plača, evidentirajte prejem na `Accounts receivable` in stranko. Če ne plača nikoli, saldo odpišite kot neizterljivo terjatev: glejte [Temeljnice](/accountants/journal-entries/#write-off-a-bad-debt).

## Bančna provizija

Provizija, ki vam jo banka zaračuna za vrnjeni ček, je ločeno plačilo: `Payee` je banka, konto pa vaš konto bančnih stroškov.

Če provizijo prenesete na stranko, zanjo izdajte ločen račun. Ne dodajajte je k stornu.
