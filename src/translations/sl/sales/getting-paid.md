---
title: "Prejemanje plačil"
description: "Plačilo stranke vnesite na račun. Delna plačila, eno plačilo za več računov, avansi in kako Manager plačila sam poveže z računi."
sourceHash: "1d26f8855b38"
---
Ko stranka plača račun, vnesete prejem. Prejem gre na konto `Accounts receivable`, ne na konto prodaje: prodaja je bila upoštevana že ob izdaji računa. Če bi jo znova vnesli kot prodajo, bi jo šteli dvakrat.

## Hitra pot

1. Odprite račun z gumbom `View`.
2. Kliknite `Copy to` → `New Receipt`.
3. Manager izpolni stranko, konto, račun in odprti znesek. Nastavite `Date`, v polju `Received in` izberite bančni ali gotovinski račun in spremenite znesek, če gre za delno plačilo.
4. Kliknite `Create`.

## Daljša pot

Na novem prejemu:

1. `Paid by`: `Customer`, nato izberite stranko.
2. V vrstici, `Account`: `Accounts receivable`.
3. Prikažeta se še dve polji. `Customer`: izberite stranko. `Invoice`: izberite račun ali pustite vrednost `Automatic`.
4. Vnesite znesek.

## Kaj naredi v vaših knjigah

| Konto | V breme | V dobro |
|---|--:|--:|
| Denarna sredstva (bančni račun) | 1,100.00 | |
| Konti prejemov (stranka) | | 1,100.00 |

Na dobiček ne vpliva.

## Delna plačila

Vnesite znesek, ki ste ga dejansko prejeli. Račun ohrani status `Coming due` ali `Overdue`, znesek v stolpcu `Balance due` pa je manjši. Naslednje plačilo vnesite na enak način.

## Eno plačilo za več računov

Lahko:

- dodate po eno vrstico za vsak račun, vsako s kontom `Accounts receivable`, stranko, računom in zneskom za ta račun; ali
- uporabite eno vrstico, v polju `Invoice` pustite vrednost `Automatic` in prepustite Managerju, da denar razporedi.

Iz poročila `Customer Statements (Unpaid Invoices)` ukaz `Copy to` → `New Receipt` ustvari prejem z eno vrstico za vsak neplačan račun.

## Samodejno povezovanje

Ko se stranki denar knjiži v dobro brez navedbe računa, ga Manager razporedi namesto vas:

1. Neplačane račune stranke vzame po vrstnem redu **datuma zapadlosti**, najprej najzgodnejšega. Računi, ki zapadejo na isti dan, gredo po vrstnem redu številk.
2. Poplača prvega, nato ostanek prenese na naslednjega.
3. Kar ostane, ko so vsi računi plačani, ostane na kontu stranke kot dobroimetje in se porabi z njenim naslednjim računom.

Če v vrstici navedete račun, to za ta znesek prevlada nad samodejnim razporejanjem.

Preizkusite. Spodnja stranka ima tri neplačane račune. Vnesite prejeti znesek in poglejte, kam gre. Nato z gumbom »+ Dodaj« na vrhu navedite račun v vrstici prejema.

<div data-widget="allocation"></div>

Enako povezovanje velja za dobropise brez izbranega računa, na nabavni strani pa za plačila, ki jih nakažete dobaviteljem.

::: tip Kdaj navesti račun
Pustite samodejno, kadar stranka preprosto plača, kar dolguje, od najstarejšega naprej. Račun navedite, kadar vam stranka pove, katerega plačuje, zlasti če starejšemu ugovarja.
:::

## Avansi in predplačila

Stranka plača, preden ste izdali račun.

1. Vnesite prejem na `Accounts receivable` → stranka. Računa, ki bi ga izbrali, ni.
2. Stranka dobi v stolpcu `Status` vrednost `Overpaid` in njen saldo je negativen: dolgujete ji blago ali vračilo denarja.
3. Ko izdate račun, se avans samodejno pripiše temu računu.

Do takrat denar ni prihodek. Je na vašem bančnem računu, vendar ga dolgujete stranki.

Na kaj morate paziti:

- **V vrstici avansa ne izberite ničesar v polju `Item`**, tudi če je avans za blago. Artikel bi evidentiral prodajo. Prodaja se evidentira pozneje, z računom.
- **Davek.** Avans običajno nima vrednosti v polju `Tax Code`, ker še nič ni bilo dobavljeno. Nekateri davčni organi avanse obdavčijo že ob prejemu. Preverite, kakšno pravilo velja pri vas.
- **Avans plača nekdo drug.** Polje `Paid by` nastavite na `Other` in vtipkajte ime plačnika. V vrstici `Accounts receivable` lahko nato izberete katero koli stranko.
- **Avans se porabi samo z računom.** Če prodajo pozneje vnesete kot navaden prejem na konto prihodkov, avans ostane nedotaknjen na kontu stranke. Za prodajo izdajte račun in nanj vnesite prejem za del, ki ga avans ni pokril.
- **Stranka ima starejše neplačane račune.** Tako vnesen avans se najprej pripiše tem računom, začenši z najzgodnejšim datumom zapadlosti, kar morda ni tisto, kar ste se dogovorili. Da to preprečite, avansa ne knjižite na `Accounts receivable`, kot je opisano v nadaljevanju.

### Ločeno vodenje avansa

Če avansa ne smejo pogoltniti drugi računi ali če želite, da so avansi v bilanci stanja prikazani kot samostojen znesek, ga vodite na [razčlenitvenem kontu](/assets/special-accounts/).

1. Ustvarite razčlenitveni konto za avans stranke v nadzornem kontu med obveznostmi, na primer »Prejeti avansi strank«.
2. Prejem vnesite na ta razčlenitveni konto namesto na `Accounts receivable`. Računi stranke ostanejo neplačani, razčlenitveni konto pa pokaže, koliko hranite.
3. Ko posel zaračunate, na račun dodajte vrstico za isti razčlenitveni konto z avansom kot negativnim zneskom. Skupni znesek računa je to, kar mora stranka še plačati, razčlenitveni konto pa se vrne na nič.

::: example
Stranka z dvema neplačanima računoma plača 5,000 avansa za novo naročilo. Če bi teh 5,000 vnesli na `Accounts receivable`, bi poplačali stara računa. Če jih vnesete na razčlenitveni konto, stara računa ostaneta odprta. Naročilo se pozneje zaračuna v znesku 12,000 z drugo vrstico −5,000 na razčlenitveni konto, tako da je na računu za plačilo 7,000.
:::

To ni obvezno. Večini podjetij zadostuje zgoraj opisani preprosti način.

## Preplačila

Če stranka plača več, kot dolguje, vnesite, kar ste prejeli. Presežek ostane kot dobroimetje na njenem kontu. Pustite ga za naslednji račun ali pa [ga vrnite](/sales/credit-notes/).

## Ko vas povezovanje preseneti

### Nov račun je že delno plačan

Ustvarite račun in njegov znesek v stolpcu `Balance due` je takoj nižji od skupnega zneska. Stranka je imela na svojem kontu dobroimetje in Manager ga je porabil. Običajno je to prav: od stranke ne smete zahtevati denarja, ki ga že imate.

Če dobroimetja niste pričakovali, poiščite, od kod izvira:

1. Kliknite znesek `Balance due` na računu. Seznam pokaže, kateri prejem ali dobropis je bil pripisan.
2. Za celotno sliko kliknite znesek stranke v stolpcu `Accounts receivable` na zavihku `Customers` ali pa zanjo ustvarite poročilo `Customer Statements (Transactions)`.

Običajni vzroki:

| Vzrok | Rešitev |
|---|---|
| Stranka je res plačala preveč ali vnaprej | Nič. To je pravilno |
| Prejem je bil vnesen pri napačni stranki | Uredite prejem in izberite pravo stranko |
| Prejem ali dobropis, namenjen enemu računu, je ostal na vrednosti `Automatic`, ta račun pa ni bil najstarejši | Uredite ga in izberite račun |

### Račun ima status `Overpaid`

Računu je bilo pripisano več, kot znaša njegov skupni znesek, zato je njegov znesek v stolpcu `Balance due` negativen. Kliknite znesek `Balance due`, da vidite vse, kar mu je bilo pripisano, nato uredite transakcijo, ki je napačna.

| Vzrok | Rešitev |
|---|---|
| Stranka je plačala več, kot znaša račun | Uredite prejem in ga razdelite na dve vrstici: znesek računa z izbranim računom in ostanek s poljem `Invoice` na vrednosti `Automatic`. Ostanek gre na druge neplačane račune stranke ali ostane kot dobroimetje |
| Na prejemu je naveden napačen račun | Uredite prejem in izberite pravega |
| Na dobropisu je naveden račun, ki je bil že plačan | S saldom stranke ni nič narobe. Če želite, da se dobropis prenese na druge račune, ga uredite in izpraznite polje `Sales Invoice` |
| Na enem prejemu ste navedli en račun, stranka pa je mislila drugega | Glejte primer |

::: example Naveden napačen račun
Stranka ima dva neplačana računa: starejšega za 5,000 in novejšega za 150.

1. Plača 150, ne da bi povedala, za kaj. Vnesete jih na starejši račun, ki ima zdaj 4,850 odprtega zneska.
2. Plača 5,000 in pove, da je to za starejši račun. Tako tudi vnesete.

Starejši račun ima zdaj status `Overpaid` za 150, novejši pa še vedno kaže 150 odprtega zneska, čeprav stranka ne dolguje ničesar. Napaka je bil prvi prejem. Uredite ga in izpraznite polje `Invoice`. Manager prenese 150 na račun, ki jih še potrebuje, in oba dobita status `Paid in full`.
:::

Račun s statusom `Overpaid` ne pomeni, da je skupni saldo stranke napačen. Znesek stranke v stolpcu `Accounts receivable` je v obeh primerih enak. Pomeni le, da je denar pripisan napačnemu dokumentu. To uredite, preden pošljete izpiske.

## Plačilo z nečim drugim kot z denarjem

| Položaj | Kako ga vnesete |
|---|---|
| Stranka je vrnila blago ali ste se dogovorili za znižanje | [Dobropis](/sales/credit-notes/) |
| Stranka je od plačila odtegnila davek | [Davčni odtegljaj](/tax/withholding-tax/) |
| Isti osebi kot dobavitelju dolgujete denar in se dogovorite za pobot | Temeljnica: v breme `Accounts payable` → dobavitelj, v dobro `Accounts receivable` → stranka |
| Dolg ne bo nikoli plačan | Odpišite ga: glejte [Temeljnice](/accountants/journal-entries/) |
| Banka si je od plačila odtegnila provizijo | Dve vrstici na prejemu: `Accounts receivable` za celoten znesek računa in negativna vrstica na konto bančnih stroškov v višini provizije |

## Plačila, ki prispejo z uvozom bančnega izpiska

Ko uvozite bančni izpisek, plačilo stranke prispe kot nekategoriziran prejem. Razvrstite ga na `Accounts receivable` → stranka. Za stranke, ki plačujejo redno, lahko to naredi [bančno pravilo](/banking/bank-rules/).

## Preverite, kdo je plačal

- Zavihek `Sales Invoices`: razvrstite po stolpcu `Status` ali `Days overdue`.
- Zavihek `Customers`: stolpec `Accounts receivable`.
- `Reports` → `Aged Receivables`.
