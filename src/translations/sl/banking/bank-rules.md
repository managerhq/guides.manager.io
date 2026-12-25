---
title: "Bančna pravila"
description: "Naučite Manager, da uvožene bančne transakcije razvršča namesto vas, in sicer po besedah v njihovih opisih."
sourceHash: "aab639849be3"
---
Bančno pravilo pove: »Ko je uvožena transakcija videti tako, jo razvrsti tako.« Ko nekaj mesecev gradite pravila, se večina vsakega uvoza razvrsti sama.

Pravila veljajo samo za uvožene, nerazvrščene transakcije. Nikoli ne spremenijo transakcij, ki ste jih vnesli ročno ali ste jih že razvrstili.

## Ustvarite pravilo

Najlažje je s seznama nerazvrščenih transakcij: ob transakciji, ki ji ne ustreza nobeno pravilo, z gumbom ustvarite pravilo. Manager opis izpolni namesto vas.

Lahko greste tudi v `Settings` → `Bank Rules`. Tam sta dva seznama: `Receipt Rules` za prejeti denar in `Payment Rules` za plačani denar. Kliknite `New Receipt Rule` ali `New Payment Rule`.

### Pogoji

Pravilo ustreza transakciji samo, če so izpolnjeni vsi pogoji.

| Pogoj | Pomen |
|---|---|
| `If bank account is:` | Pravilo velja samo za ta račun. Pustite prazno, če naj velja za vse račune |
| `... and amount is` | `Any amount`, `Exactly`, `More than` ali `Less than` določen znesek |
| `... and description contains` | Ena ali več besed ali besednih zvez. Opis transakcije mora vsebovati vse. Velike in male črke niso pomembne |

Pravilo potrebuje vsaj eno besedo iz opisa. Pravilo brez nje ne ustreza nobeni transakciji.

### Rezultat

| Polje | Pomen |
|---|---|
| `Paid by` ali `Payee` | Stranka, dobavitelj ali drugo ime, ki naj se vpiše v transakcijo |
| Vrstice | Ena ali več vrstic, vsaka s poljem `Account` ali `Item`, po želji pa še `Description`, `Tax Code` in `Division` |

Če želite transakcijo razdeliti, dodajte več vrstic. Vsaka vrstica dobi bodisi `Exact amount` bodisi `Percentage`. Odstotki se računajo od tistega, kar ostane, ko se odštejejo določeni zneski.

## Primeri

**Najemnina najemodajalcu**

- Opis vsebuje: `ACME PROPERTY`
- Vrstica: konto `Rent`

**Bančne provizije, ki so vedno majhne**

- Opis vsebuje: `FEE`
- Znesek je: `Less than` 50
- Vrstica: konto `Bank charges`

**Telefonski račun, ki je 30-odstotno zaseben**

- Opis vsebuje: `TELCO MOBILE`
- Vrstica 1: konto `Telephone`, `Percentage` 70
- Vrstica 2: konto `Capital Accounts` → lastnik → umik kapitala, `Percentage` 30

**Redna stranka, ki plačuje z nakazilom**

- Opis vsebuje: `BLUE HARBOUR CAFE`
- Plačal/a: stranka Blue Harbour Café
- Vrstica: konto `Accounts receivable` → Blue Harbour Café

Manager nato denar porabi za najstarejši neplačani račun te stranke. Glejte [Prejemanje plačil](/sales/getting-paid/).

## Ko ustreza več pravil

Manager uporabi najnatančnejše: pravilo, katerega besede iz opisa so skupaj najdaljše. Pravilo za `FUEL STATION MAIN ST` ima torej prednost pred pravilom za `FUEL`.

## Uporabite pravila

1. V zavihku `Bank and Cash Accounts` kliknite število pod `Uncategorized Receipts` ali `Uncategorized Payments`.
2. V vrsticah, ki jim ustreza pravilo, je prikazan predlagani konto.
3. Če je predlog napačen, ker je napačno pravilo, v vrstici kliknite `Edit Bank Rule` in pravilo popravite.
4. Označite vrstice, s katerimi se strinjate, ali označite vse.
5. Kliknite `Batch Update`.

Transakcije, ki jih ročno razvrstite z gumbom `Edit`, takoj izginejo s seznama, zato običajno označujete samo tisto, kar so prepoznala pravila.

## Nasveti za dobra pravila

- **Uporabite najkrajše besedilo, ki je enoznačno.** Bančni opisi pogosto vsebujejo datume in sklicne številke, ki se spreminjajo. Iščite `NETFLIX`, ne `NETFLIX.COM 0412 REF 88213`.
- **S pogojem za znesek ločite** dve stvari istega prejemnika plačila, na primer mesečno in letno naročnino.
- **V pravilo vpišite ime.** Uvožene transakcije prispejo brez stranke ali dobavitelja. S pravilom najlažje izpolnite polje `Paid by` ali `Payee`.
- **Enkratnih transakcij ne vključujte.** Transakcijo, ki se ne bo ponovila, hitreje razvrstite z gumbom `Edit` kot s pravilom, ki ga ne boste nikoli več uporabili.
- **Predloge preglejte, preden jih uporabite.** Pravilo, ki išče `SHELL`, bo ustrezalo tudi opisu »SHELLEY CONSULTING«.
- **Počistite.** Pravila za dobavitelje, s katerimi ne poslujete več, označite kot neaktivna.
