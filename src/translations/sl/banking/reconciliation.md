---
title: "Uskladitev bančnega računa"
description: "Dokažite, da se vaše evidence ujemajo z bančnim izpiskom, in poiščite razliko, kadar se ne."
sourceHash: "27eb22e19144"
---
Uskladitev pomeni preveriti, ali se saldo v Managerju ujema s saldom na vašem bančnem izpisku na isti datum. Tako odkrijete manjkajoče transakcije, dvojnike, napačne zneske in transakcije na napačnem računu. Opravite jo za vsak račun, vsakič ko prejmete izpisek.

## Zamisel

Vaše poslovne knjige in evidence banke opisujejo isti račun, z eno razliko: **časom**. Vi plačilo evidentirate na dan, ko ga izvedete. Banka ga evidentira na dan, ko ga obdela.

Manager to rešuje z datumom bančne obdelave pri vsaki transakciji (glejte [Bančni in gotovinski računi](/banking/bank-accounts/)):

- **Saldo obdelanih transakcij na določen datum** (na zaslonu »Očiščeni saldo«) = vse, kar je banka do tega datuma obdelala. To je številka, ki mora biti enaka izpisku.
- **Čakajoče** transakcije so v vaših poslovnih knjigah, na izpisku pa jih še ni.

Vadite na spodnjem primeru. Na začetku je v poslovnih knjigah ena napaka. Ko jo odpravite, z gumbom »+ Dodaj« na vrhu preizkusite napačno vtipkan znesek in nato ček, ki ga banka še ni obdelala.

<div data-widget="reconciliation"></div>

## Uskladite račun

Z gumbom `Customize` vklopite zavihek `Bank Reconciliations`.

1. Odprite `Bank Reconciliations` in kliknite `New Bank Reconciliation`.
2. Vnesite:
   - `Date`: končni datum bančnega izpiska.
   - `Bank account`: račun.
   - `Statement balance`: končni saldo, natisnjen na izpisku.
3. Kliknite `Create`.

Manager saldo izpiska primerja z vsoto vseh transakcij na računu, ki so bile obdelane na ta datum ali pred njim.

| `Status` | Pomen |
|---|---|
| `Reconciled` | Salda se ujemata. Končali ste |
| `Not reconciled` | Salda se razlikujeta. Stolpec `Discrepancy` pokaže, za koliko |

Posameznih vrstic ni treba odkljukavati. Če se vsoti na datum izpiska ujemata, je račun usklajen.

Pri uskladitvi kliknite `View`, da vidite izračun, ki ga lahko natisnete za svojo evidenco:

| Vrstica | Pomen |
|---|---|
| `Closing balance as per bank statement` | Znesek, ki ste ga vnesli |
| `Pending deposit`, `Pending withdrawal` | Po ena vrstica za vsako transakcijo, ki je bila do tega datuma v vaših poslovnih knjigah, banka pa je še ni obdelala |
| `Adjusted closing balance as per bank statement` | Saldo izpiska po upoštevanju teh čakajočih postavk |
| `Closing balance as per balance sheet` | Saldo računa v vaših poslovnih knjigah na ta datum |
| `Discrepancy` | Razlika med zadnjima dvema. Pri usklajenem računu je nič |

## Poiščite razhajanje

Kliknite znesek v stolpcu `Discrepancy`. Manager vas vodi skozi preverjanje:

1. Prikaže končni saldo, ki ste ga vnesli, in končni saldo prejšnje uskladitve, če obstaja. Prepričajte se, da ste ju vtipkali pravilno.
2. Izpiše transakcije, ki so še na čakanju. Preverite, ali je katera od njih do datuma izpiska v resnici že prispela do banke. Če je, kliknite `Edit` in vnesite datum bančne obdelave.
3. Izpiše transakcije, obdelane po prejšnji uskladitvi, z gumboma `New Receipt` in `New Payment` za vrstice, ki manjkajo. Neto gibanje teh transakcij mora biti enako razliki med obema končnima saldoma.

Seznam primerjajte z izpiskom.

| Kaj ugotovite | Rešitev |
|---|---|
| Vrstica na izpisku, ki je ni v Managerju | Vnesite manjkajoči prejem ali plačilo. Običajni krivci so bančne provizije in obresti |
| Transakcija v Managerju, ki je ni na izpisku | Če še ni prispela do banke, jo uredite in v polju `Cleared` izberite `On a later date` brez datuma, da bo na čakanju. Če ne bi smela obstajati, jo izbrišite |
| Ista transakcija dvakrat | Eno izbrišite |
| Drugačen znesek | Popravite znesek v Managerju |
| Pravi znesek, napačen račun | Uredite transakcijo in izberite pravi bančni račun |
| Datum bančne obdelave je po datumu izpiska ali pred njim, izpisek pa kaže drugače | Popravite datum bančne obdelave |

Uporabni prijemi:

- **Razhajanje je enako znesku ene transakcije:** ta transakcija manjka ali je podvojena.
- **Razhajanje je dvakratnik zneska ene transakcije:** prejem je bil vnesen kot plačilo ali obratno.
- **Razhajanje je deljivo z 9:** dve števki sta bili zamenjani, na primer 540 vtipkano kot 450.
- **Seznam je dolg:** Manager ponudi, da vnesete končni saldo za datum sredi obdobja. Saldo tega dne preberite z izpiska in ga vnesite. Polovica, ki se ujema, je zdaj usklajena, vi pa preverjate samo drugo polovico. Ponovite in kmalu boste namesto meseca pregledovali le nekaj dni.
- **Razhajanje obstaja že od prejšnjega izpiska:** najprej uskladite zgodnejši datum. Napredujte od zadnjega datuma, ki je bil usklajen.

Ko odpravite vzrok, se status sam spremeni v `Reconciled`. Uskladitve ni treba urejati.

## Čeki in pologi na poti

Ček, izpisan 28. junija, ki ga banka obdela 3. julija, je pravilen na obeh mestih:

- V vaših poslovnih knjigah je denar odšel 28. junija. Izkaz poslovnega izida za junij in bilanca stanja na dan 30. junija ga vključujeta.
- Na izpisku z dne 30. junija ga ni. Njegov datum bančne obdelave je 3. julij, zato ga uskladitev na dan 30. junija izpusti.

Zato mora biti pri računu označeno `Can have pending transactions`: s tem dobi vsaka transakcija datum bančne obdelave, ločen od njenega lastnega datuma.

## Kako pogosto

Vsaj enkrat na mesec, za vsak bančni račun in vsako kreditno kartico. Če izpiske uvažate tedensko, vam primerjava polja `Cleared balance` s saldom na banki vsakič vzame le nekaj sekund.

## Po uskladitvi

V zavihku `Bank and Cash Accounts` je datum prikazan v stolpcu `Last Bank Reconciliation`. Ko je celotno obdobje usklajeno in preverjeno, razmislite o nastavitvi [datuma zaklepanja](/accountants/lock-date/).
