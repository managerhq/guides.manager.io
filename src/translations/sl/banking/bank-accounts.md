---
title: "Bančni in gotovinski računi"
description: "Dodajte svoje bančne račune, blagajne in kreditne kartice ter spoznajte salde, ki jih Manager prikazuje za vsakega od njih."
sourceHash: "cf1b30d7cb99"
---
Bančni ali gotovinski račun je v Managerju vsako mesto, kjer podjetje hrani denar: transakcijski račun, varčevalni račun, blagajna, mala blagajna, plačilna storitev, kot je PayPal, ali kreditna kartica. Manager vse obravnava enako.

Če tega še niste storili, z gumbom `Customize` vklopite zavihek `Bank and Cash Accounts`.

## Dodajte račun

1. Odprite `Bank and Cash Accounts` in kliknite `New Bank or Cash Account`.
2. Izpolnite obrazec in kliknite `Create`.

| Polje | Kaj vnesete |
|---|---|
| `Name` | Ime, ki ga uporabljate za račun, na primer »Poslovni račun ANZ« ali »Blagajna v trgovini« |
| `Code` | Kratka koda, neobvezno |
| `Currency` | Prikazano samo, če imate tuje valute. Za valuto poslovanja pustite prazno |
| `Division` | Prikazano samo, če uporabljate oddelke |
| `Control account` | Prikazano samo, če ste za bančne račune ustvarili lastne nadzorne konte. Z njim kreditno kartico prikažete kot obveznost: glejte [Nadzorni konti](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Označite, če želite vpisati IBAN |
| `Can have pending transactions` | Označite pri računih, pri katerih je plačilo mogoče evidentirati, še preden ga banka obdela. Razlaga je spodaj |
| `Credit limit` | Označite, če želite vpisati limit na računu ali kartici |
| `Inactive` | Zaprt račun skrije s seznamov |

Nov račun ima saldo nič. Denar, ki je že na njem, vnesete v `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Glejte [Otvoritveni saldi](/accountants/starting-balances/).

::: note Dodajte samo račune, ki pripadajo podjetju
Ne dodajajte osebnega bančnega računa ali osebne kartice, ki jo za podjetje uporabite le tu in tam. Kar ste z njo kupili, raje evidentirajte kot [zahtevek za povračilo stroškov](/purchases/expense-claims/) (v Managerju »plačani izdatek«).
:::

Ko dodate prvi račun, v kontnem načrtu nastaneta dva konta: `Cash & cash equivalents`, ki v bilanci stanja sešteva vse vaše bančne in gotovinske račune, in `Inter Account Transfers`, ki je pojasnjen v vodniku [Prenosi med računi](/banking/transfers/).

## Denar noter, denar ven

Gibanje denarja na bančnem ali gotovinskem računu evidentirate v treh zavihkih:

| Zavihek | Kaj evidentira |
|---|---|
| `Receipts` | Prejeti denar |
| `Payments` | Plačani denar |
| `Inter Account Transfers` | Denar, prenesen z enega vašega računa na drugega |

Glejte [Prejemi in plačila](/banking/receipts-and-payments/).

## Stolpci

| Stolpec | Pomen |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Uvožene transakcije, ki jim je treba še določiti konto. Kliknite število in jih uredite |
| `Cleared balance` | Vsota transakcij, ki jih je banka že obdelala. Ujemati se mora z bančnim izpiskom |
| `Pending deposits` | Denar, ki ste ga evidentirali kot prejetega, banka pa ga še ni obdelala |
| `Pending withdrawals` | Plačila, ki ste jih evidentirali, banka pa jih še ni obdelala |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Toliko bo na računu, ko bo vse izvedeno. To je saldo v vaših poslovnih knjigah |
| `Last Bank Reconciliation` | Datum zadnje uskladitve računa |

Z gumbom `Edit columns` izberete, kateri stolpci so prikazani.

## Na čakanju in obdelano

Nekatere transakcije potrebujejo čas. Ček izpišete 28. v mesecu, dobavitelj pa ga unovči 4. v naslednjem. V petek sprejmete plačila s karticami, denar pa prispe na vaš račun v ponedeljek.

Če je pri računu označeno `Can have pending transactions`, ima vsak prejem, plačilo in prenos na tem računu polje `Cleared` (obdelano; Manager to na zaslonu imenuje »očiščeno«):

| Izbira | Pomen |
|---|---|
| `On the same date` | Banka je transakcijo obdelala na datum transakcije |
| `On a later date` | Vnesite datum, ko se je transakcija pojavila na bančnem izpisku. Dokler še čakate, pustite datum prazen: transakcija ima takrat stanje `Pending` |

V vaših poslovnih knjigah transakcija šteje od svojega datuma. Pri primerjavi z bančnim izpiskom šteje od datuma, ko jo je obdelala banka. Prav zaradi te razlike [uskladitev bančnega računa](/banking/reconciliation/) sploh deluje.

Pri blagajni pustite `Can have pending transactions` neoznačeno. Gotovina ni nikoli na čakanju. Neoznačeno lahko pustite tudi pri bančnem računu, ki ga polnite izključno z uvozom izpiskov: uvožene transakcije so vedno obdelane na svoj datum.

### Ko je čakajoča transakcija obdelana

V zavihku `Bank and Cash Accounts` kliknite znesek pod `Pending deposits` ali `Pending withdrawals` pri tem računu. Manager izpiše transakcije, ki še čakajo. Pri tisti, ki je prispela do banke, kliknite `Edit` in vnesite datum z izpiska.

## Gotovinski računi

Za vsako mesto, kjer hranite gotovino, ustvarite gotovinski račun: »Blagajna v trgovini«, »Mala blagajna«. Gotovinsko prodajo evidentirajte kot prejeme v blagajno, polog izkupička na banko pa kot prenos sredstev med računi iz blagajne na bančni račun.

Gotovino redno preštejte in jo primerjajte s saldom v Managerju. Če se razlikujeta, evidentirajte plačilo (primanjkljaj) ali prejem (presežek) na konto, kot je »Blagajniški presežki in primanjkljaji«.

## Kreditne kartice

Kreditna kartica, ki pripada podjetju, je bančni račun z negativnim saldom. Nakupi so plačila s kartice, zato se saldo znižuje. Vračila kupnine in poravnava računa za kartico ga spet zvišajo.

1. Kartico dodajte kot bančni račun. Označite `Credit limit`, da vpišete limit kartice.
2. Vsak nakup evidentirajte kot plačilo s kartice.
3. Poravnavo računa za kartico evidentirajte kot prenos sredstev med računi z bančnega računa na kartico.

Če ste na kartici že imeli dolg, ko ste začeli uporabljati Manager, njen otvoritveni saldo vnesite kot negativen znesek.

Kartico lahko v bilanci stanja prikažete na dva načina. Oba sta pravilna.

| Kje je kartica prikazana | Kako | Za kaj je primerno |
|---|---|---|
| V postavki `Cash & cash equivalents`, ki jo zmanjšuje | Ne storite ničesar. To je privzeto | Da na prvi pogled vidite, koliko denarja vam ostane, ko je kartica poravnana |
| Kot obveznost | Med obveznostmi ustvarite lasten nadzorni konto za bančne račune, na primer z imenom »Kreditne kartice«, in ga pri kartici izberite v polju `Control account`. Glejte [Nadzorni konti](/accountants/control-accounts/) | Da ločeno vidite, kaj imate in kaj dolgujete. Boljše, če kartice ne poravnate vsak mesec |

V zavihku `Bank and Cash Accounts` je saldo kartice v obeh primerih negativen. Med obveznostmi v zavihku `Summary` je isti saldo prikazan kot pozitiven dolgovani znesek.

## Uvozite izpiske, namesto da tipkate

Če vam banka omogoča prenos izpiskov, jih lahko uvozite in vrstice razvrstite, namesto da vsak prejem in plačilo vnašate ročno. Glejte [Uvoz bančnih izpiskov](/banking/import-bank-statements/).
