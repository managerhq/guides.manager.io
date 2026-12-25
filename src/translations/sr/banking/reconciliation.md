---
title: "Bankarsko usaglašavanje"
description: "Dokažite da se vaša evidencija slaže sa izvodom banke i pronađite razliku kada se ne slaže."
sourceHash: "27eb22e19144"
---
Usaglašavanje znači proveru da li se saldo u Manageru slaže sa saldom na izvodu banke na isti datum. Njime se otkrivaju transakcije koje nedostaju, duplikati, pogrešni iznosi i transakcije na pogrešnom računu. Radite ga za svaki račun, svaki put kada stigne izvod.

## Ideja

Vaše knjige i evidencija banke opisuju isti račun, uz jednu razliku: **vreme**. Vi isplatu evidentirate onog dana kada je izvršite. Banka je evidentira onog dana kada je obradi.

Manager to rešava datumom realizacije na svakoj transakciji (pogledajte [Bankarski i gotovinski računi](/banking/bank-accounts/)):

- **Saldo realizovanih transakcija na neki datum** = sve što je banka obradila do tog datuma. To je broj koji mora biti jednak izvodu.
- Transakcije **na čekanju** nalaze se u vašim knjigama, ali još nisu na izvodu.

Vežbajte na primeru ispod. On počinje sa jednom greškom u knjigama. Kada je ispravite, upotrebite dugme „+ Dodaj“ na vrhu da isprobate pogrešno otkucan iznos, a zatim i ček koji banka još nije obradila.

<div data-widget="reconciliation"></div>

## Usaglašavanje računa

Uključite tab `Bank Reconciliations` pomoću opcije `Customize`.

1. Otvorite tab `Bank Reconciliations` i kliknite na dugme `New Bank Reconciliation`.
2. Unesite:
   - `Date`: završni datum izvoda banke.
   - `Bank account`: račun.
   - `Statement balance`: završni saldo odštampan na izvodu.
3. Kliknite na `Create`.

Manager poredi saldo sa izvoda sa zbirom svih transakcija na računu koje su realizovane na taj datum ili pre njega.

| `Status` | Značenje |
|---|---|
| `Reconciled` | Ta dva iznosa se slažu. Završili ste |
| `Not reconciled` | Razlikuju se. Kolona `Discrepancy` pokazuje za koliko |

Pojedinačne stavke se ne štikliraju. Ako se zbirovi slažu na datum izvoda, račun je usaglašen.

Kliknite na `View` pored usaglašavanja da biste videli obračun, koji možete odštampati za svoju evidenciju:

| Red | Značenje |
|---|---|
| `Closing balance as per bank statement` | Iznos koji ste uneli |
| `Pending deposit`, `Pending withdrawal` | Po jedan red za svaku transakciju koja je do tog datuma bila u vašim knjigama, a banka je još nije obradila |
| `Adjusted closing balance as per bank statement` | Saldo sa izvoda posle tih stavki na čekanju |
| `Closing balance as per balance sheet` | Saldo računa u vašim knjigama na taj datum |
| `Discrepancy` | Razlika između poslednja dva. Nula kada je račun usaglašen |

## Pronalaženje neslaganja

Kliknite na iznos u koloni `Discrepancy`. Manager vas vodi kroz proveru:

1. Prikazuje završni saldo koji ste uneli i onaj iz prethodnog usaglašavanja, ako postoji. Proverite da li ste ih tačno otkucali.
2. Prikazuje transakcije koje su još na čekanju. Proverite da li je neka od njih zapravo stigla u banku do datuma izvoda. Ako jeste, kliknite na `Edit` i unesite datum realizacije.
3. Prikazuje transakcije realizovane posle prethodnog usaglašavanja, sa dugmadima `New Receipt` i `New Payment` za stavke koje nedostaju. Neto promena po tim transakcijama mora biti jednaka razlici između dva završna salda.

Uporedite spisak sa izvodom.

| Šta ste pronašli | Rešenje |
|---|---|
| Stavka na izvodu koje nema u Manageru | Unesite uplatu ili isplatu koja nedostaje. Najčešće su u pitanju bankarske naknade i kamata |
| Transakcija u Manageru koje nema na izvodu | Ako još nije stigla u banku, otvorite je za izmenu i postavite polje `Cleared` na `On a later date` bez datuma, tako da bude na čekanju. Ako ne treba da postoji, izbrišite je |
| Ista transakcija dvaput | Izbrišite jednu |
| Drugačiji iznos | Ispravite iznos u Manageru |
| Tačan iznos, pogrešan račun | Otvorite transakciju za izmenu i izaberite pravi bankarski račun |
| Datum realizacije je posle datuma izvoda, ili pre njega, a izvod kaže drugačije | Ispravite datum realizacije |

Korisni trikovi:

- **Neslaganje je jednako iznosu jedne transakcije:** ta transakcija nedostaje ili je uneta dvaput.
- **Neslaganje je dvostruki iznos jedne transakcije:** uplata je uneta kao isplata ili obrnuto.
- **Neslaganje je deljivo sa 9:** dve cifre su zamenile mesta, na primer 540 je otkucano kao 450.
- **Spisak je dugačak:** Manager nudi da prihvati završni saldo za neki datum u sredini perioda. Pročitajte saldo tog dana sa izvoda i unesite ga. Polovina koja se slaže sada je usaglašena, pa proveravate samo drugu polovinu. Ponavljajte, i uskoro ćete gledati nekoliko dana umesto celog meseca.
- **Neslaganje postoji još od nekog ranijeg izvoda:** prvo usaglasite raniji datum. Idite unapred od poslednjeg datuma koji je bio usaglašen.

Kada otklonite uzrok, status se sam menja u `Reconciled`. Usaglašavanje ne morate da menjate.

## Čekovi i uplate u toku

Ček ispisan 28. juna koji banka obradi 3. jula ispravan je na oba mesta:

- U vašim knjigama novac je otišao 28. juna. Bilans uspeha za jun i bilans stanja na dan 30. juna ga obuhvataju.
- Na izvodu od 30. juna ga nema. Njegov datum realizacije je 3. jul, pa ga usaglašavanje na dan 30. juna izostavlja.

Zato na računu treba da bude označeno polje `Can have pending transactions`: ono svakoj transakciji daje datum realizacije odvojen od njenog sopstvenog datuma.

## Koliko često

Najmanje jednom mesečno, za svaki bankarski račun i kreditnu karticu. Ako izvode uvozite svake nedelje, poređenje iznosa u koloni `Cleared balance` sa saldom u banci svaki put traje nekoliko sekundi.

## Posle usaglašavanja

Tab `Bank and Cash Accounts` prikazuje datum u koloni `Last Bank Reconciliation`. Kada je ceo period usaglašen i proveren, razmislite o postavljanju [datuma zatvaranja](/accountants/lock-date/).
