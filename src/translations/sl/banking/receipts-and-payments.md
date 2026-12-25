---
title: "Prejemi in plačila"
description: "Evidentirajte denar, ki prihaja in odhaja. Vsa polja na obrazcih in rešeni najpogostejši primeri."
sourceHash: "1afc8d0c0824"
---
**Prejem** evidentira denar, ki prispe na bančni ali gotovinski račun. **Plačilo** evidentira denar, ki z njega odide. Skupaj pokrijeta večino tega, kar evidentira majhno podjetje.

Obrazca sta zrcalni sliki drug drugega, zato ta vodnik opisuje prejem in opozori, kje se plačilo razlikuje.

## Evidentirajte prejem

Odprite `Receipts` in kliknite `New Receipt`.

| Polje | Kaj vnesete |
|---|---|
| `Date` | Dan, ko je bil denar prejet |
| `Reference` | Neobvezno: številka prejema ali sklic z bančnega izpiska |
| `Paid by` | Kdo je plačal: `Customer`, `Supplier` ali `Other`. Pri izbiri `Other` lahko vpišete poljubno ime |
| `Received in` | Bančni ali gotovinski račun, na katerega je prišel denar |
| `Cleared` | Samo pri računih, ki lahko vsebujejo transakcije na čakanju. Glejte [Bančni in gotovinski računi](/banking/bank-accounts/) |
| `Description` | Neobvezen povzetek celotnega prejema |

Sledijo vrstice. Vsaka vrstica pove, za kaj je bil del denarja.

| Stolpec | Kaj vnesete |
|---|---|
| `Item` | Neobvezno. Artikel na zalogi ali artikel, ki se ne vodi v zalogah. Izpolni preostanek vrstice |
| `Account` | Za kaj je bil denar |
| `Description` | Neobvezna podrobnost |
| `Qty`, `Unit price` | Prikazano, če ta stolpca vklopite. Sicer je na voljo samo `Amount` |
| `Tax Code` | Prikazano, ko imate ustvarjene davčne kode (na zaslonu »Davek«) |
| `Project`, `Division` | Prikazano, če ju uporabljate in ju konto dopušča |

Kliknite `Add line`, če želite en prejem razdeliti na več kontov. Ko končate, kliknite `Create`.

Pri **plačilu** se `Paid by` spremeni v `Payee`, `Received in` pa v `Paid from`. Vse drugo je enako.

## Izbira konta

Konto odgovori na vprašanje: »Za kaj je bil ta denar?«

| Položaj | Kateri konto izberete |
|---|---|
| Gotovinska prodaja | Vaš konto prihodkov od prodaje ali pa izberite artikel na zalogi |
| Stranka plača račun | `Accounts receivable`, nato stranko, nato račun |
| Plačilo dobaviteljevega računa | `Accounts payable`, nato dobavitelja, nato račun |
| Plačilo položnice, ki je niste nikoli vnesli kot račun | Konto stroškov: najemnina, elektrika, gorivo |
| Lastnik vloži denar ali ga dvigne | `Capital Accounts`, nato lastnika |
| Izplačilo plače zaposlenemu | `Employee clearing account`, nato zaposlenega |
| Nakup opreme | `Fixed assets, at cost`, nato sredstvo |
| Plačilo davka državi | `Tax payable` |
| Prejeto ali odplačano posojilo | Konto posojila |
| Prejete bančne obresti, plačane bančne provizije | Konto prihodkov, konto stroškov |

Če niste prepričani, ali je nekaj sploh prihodek ali strošek, preberite [Kaj ni ne prihodek ne strošek](/concepts/not-income-not-expense/).

Če pustite polje `Account` prazno, gre znesek na konto `Suspense`, dokler se ne vrnete in ne izberete konta.

## Davek pri prejemih in plačilih

Zneski na prejemih in plačilih se obravnavajo, kot da davek **vključujejo**, razen če določite drugače. Če ste prejeli 110 in je davčna koda 10 %, vnesite 110 in Manager izračuna, da je 100 prihodek in 10 davek.

Označite `Amounts are tax exclusive`, če vnašate zneske brez davka.

Pri računih je ravno nasprotno: tam zneski davka ne vključujejo, razen če označite `Amounts are tax inclusive`. Glejte [Davek na transakcijah](/tax/tax-on-transactions/).

## Možnosti pod vrsticami

| Možnost | Kaj naredi |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | V vrstice doda te stolpce |
| `Amounts are tax exclusive` | Davek se prišteje zneskom |
| `Fixed total` | Vnesete skupni znesek, ki se je dejansko premaknil na banki. Če je seštevek vrstic drugačen, gre razlika na konto `Suspense`. Uporabno, ko poznate skupni znesek, razdelitve pa še niste določili |
| `Custom title` | Spremeni naslov na natisnjenem dokumentu |
| `Footers` | Doda besedilo na dno natisnjenega dokumenta |

## Rešeni primeri

### Gotovinska prodaja

Stranka kupi blago za 55.00 z vključenim 10-odstotnim davkom in plača z gotovino.

- `Received in`: Blagajna v trgovini. `Paid by`: `Other`.
- Vrstica: `Account` Prodaja, `Tax Code` 10 %, znesek 55.00.

Manager evidentira 50.00 prodaje in 5.00 obveznosti za davek.

Gotovinska prodaja ni nujno plačana z bankovci in kovanci. To je vsaka prodaja, pri kateri stranka plača takoj, zato račun ni potreben. Trgovina z veliko majhnimi prodajami lahko vnese en prejem za celodnevni izkupiček namesto po enega za vsako prodajo.

::: note Česa gotovinska prodaja ne zajame
Prejem, ki gre naravnost na konto prihodkov ali na artikel, se nikoli ne dotakne konta `Accounts receivable`. Zato ne porabi dobroimetja, ki ga ima stranka pri vas, in se ne pojavi na izpisku knjiženih transakcij stranke, tudi če stranko izberete v polju `Paid by`. Če potrebujete eno ali drugo, izdajte račun in prejem evidentirajte nanj. Enako velja za nakup pri dobavitelju z navadnim plačilom.
:::

### Stranka plača račun

Hitra pot: odprite račun, kliknite `Copy to` → `New Receipt`, izberite bančni račun in kliknite `Create`. Glejte [Prejemanje plačil](/sales/getting-paid/).

### Eno plačilo za več stvari

Trgovini s tehničnim blagom plačate 1,340: 900 za material za naročeno delo, 240 za orodje in 200 za čistila.

- Tri vrstice, vsaka s svojim kontom in zneskom.

Na bančnem izpisku je en odliv v višini 1,340 in enako je v Managerju, vaši stroški pa so pravilno razdeljeni.

### Vračilo denarja od dobavitelja

- `Paid by`: `Supplier`, nato izberite dobavitelja.
- Vrstica: isti konto stroškov, na katerega je šel prvotni nakup. Vračilo ta strošek zmanjša.

Če je bil prvotni nakup prejeti račun z bremepisom, namesto tega uporabite `Accounts payable` in dobavitelja. Glejte [Bremepisi](/purchases/debit-notes/).

### Plačilo, ki je zavrnjeno

Strankin ček se vrne neplačan ali pa banka vzame polog nazaj. Glejte [Zavrnjena in stornirana plačila](/banking/bounced-payments/).

## Seznama

Seznama `Receipts` in `Payments` prikazujeta datum, datum bančne obdelave transakcije, sklic, kdo je plačal oziroma komu je bilo plačano, bančni račun, opis, uporabljene konte in znesek. Z možnostjo `Search` poiščete transakcijo po znesku, imenu ali sklicu.

Prenosov sredstev med računi na teh seznamih ni. Imajo svoj zavihek. Vse tri vrste se prikažejo skupaj, ko v zavihku `Bank and Cash Accounts` kliknete saldo računa.

## Premaknite veliko vrstic na drug konto

Možnost `Find & recode` na dnu zavihkov `Receipts` in `Payments` spremeni konto ali davčno kodo v veliko vrsticah hkrati.

1. Kliknite `Find & recode`. Manager izpiše vrstice prejemov (ali vrstice plačil), vsako v svoji vrsti, tako da lahko eno vrstico razdeljene transakcije spremenite brez drugih.
2. Seznam zožite tako, da tipkate v iskalno polje. Išče po datumu, bančnem računu, opisu, kontu in davčni kodi.
3. Označite vrstice, ki jih želite spremeniti.
4. Na dnu izberite nov `Account`, novo davčno kodo ali oboje. Kar pustite prazno, ostane, kot je.
5. Kliknite `Bulk Update`.

Vrstice z artiklom niso izpisane, ker njihov konto določa artikel.

::: example Razdelitev enega konta prihodkov na tri
Ponudnica cateringa je vso prodajo evidentirala na en konto »Prodaja«. Zdaj želi poroke in zasebne dogodke videti ločeno. Konto »Prodaja« preimenuje v »Poslovni catering«, doda dva konta prihodkov, v `Find & recode` poišče prejeme za poroke, jih označi in premakne na »Poroke«. Nato enako stori za zasebne dogodke.
:::

To je tudi hitra rešitev, kadar je [bančno pravilo](/banking/bank-rules/) uvožene vrstice poslalo na napačen konto ali kadar vaš računovodja ob koncu leta odloči, da cela skupina plačil spada na drug konto stroškov.

## Prejemi in plačila, ki jih ne vnašate sami

- **Uvoženi bančni izpiski** ustvarijo prejeme in plačila namesto vas. Glejte [Uvoz bančnih izpiskov](/banking/import-bank-statements/).
- **Ponavljajoče se** prejeme in plačila, na primer najemnino, lahko nastavite enkrat. Glejte [Ponavljajoče se transakcije](/customize/recurring-transactions/).
- **Kopiraj v** na računu izpolni prejem ali plačilo zanj.
