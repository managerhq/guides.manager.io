---
title: "Usaglašavanje bankovnog računa"
description: "Dokažite da se vaša evidencija slaže s bankovnim izvodom i pronađite razliku kada se ne slaže."
sourceHash: "27eb22e19144"
---
Usaglašavanje znači provjeru da li se saldo u Manageru slaže sa saldom na vašem bankovnom izvodu na isti datum. Njime se otkrivaju transakcije koje nedostaju, duplikati, pogrešni iznosi i transakcije na pogrešnom računu. Radite ga za svaki račun, svaki put kada stigne izvod.

## Ideja

Vaše knjige i evidencija banke opisuju isti račun, uz jednu razliku: **vrijeme**. Vi isplatu evidentirate onog dana kada je izvršite. Banka je evidentira onog dana kada je obradi.

Manager to rješava datumom obrade u banci na svakoj transakciji (pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/)):

- **Obrađeni saldo na određeni datum** (na ekranu „Očišćeni saldo“) = sve što je banka obradila do tog datuma. To je broj koji mora biti jednak izvodu.
- Transakcije **na čekanju** nalaze se u vašim knjigama, ali još nisu na izvodu.

Vježbajte na primjeru ispod. Na početku je u knjigama jedna stvar pogrešna. Kada je ispravite, pomoću dugmeta „+ Dodaj“ na vrhu isprobajte pogrešno otkucan iznos, a zatim ček koji banka još nije obradila.

<div data-widget="reconciliation"></div>

## Usaglašavanje računa

Uključite karticu `Bank Reconciliations` pomoću opcije `Customize`.

1. Otvorite `Bank Reconciliations` i kliknite na `New Bank Reconciliation`.
2. Unesite:
   - `Date`: završni datum bankovnog izvoda.
   - `Bank account`: račun.
   - `Statement balance`: završni saldo odštampan na izvodu.
3. Kliknite na `Create`.

Manager poredi saldo izvoda sa zbirom svih transakcija na računu koje su bile obrađene u banci na taj datum ili prije njega.

| `Status` | Značenje |
|---|---|
| `Reconciled` | Ta dva iznosa se slažu. Gotovi ste |
| `Not reconciled` | Razlikuju se. Kolona `Discrepancy` pokazuje za koliko |

Pojedinačne stavke se ne označavaju jedna po jedna. Ako se zbirovi slažu na datum izvoda, račun je usaglašen.

Kliknite na `View` kod usaglašavanja da vidite obračun, koji možete odštampati za svoju evidenciju:

| Red | Značenje |
|---|---|
| `Closing balance as per bank statement` | Iznos koji ste unijeli |
| `Pending deposit`, `Pending withdrawal` | Po jedan red za svaku transakciju koja je do tog datuma bila u vašim knjigama, a banka je još nije bila obradila |
| `Adjusted closing balance as per bank statement` | Saldo izvoda nakon tih stavki na čekanju |
| `Closing balance as per balance sheet` | Saldo računa u vašim knjigama na taj datum |
| `Discrepancy` | Razlika između posljednja dva iznosa. Nula kada je račun usaglašen |

## Pronalaženje neslaganja

Kliknite na iznos u koloni `Discrepancy`. Manager vas vodi kroz provjeru:

1. Prikazuje završni saldo koji ste unijeli i završni saldo iz prethodnog usaglašavanja, ako postoji. Provjerite da li ste ih ispravno otkucali.
2. Prikazuje transakcije koje su još na čekanju. Provjerite da li je neka od njih zapravo stigla u banku do datuma izvoda. Ako jeste, kliknite na `Edit` i unesite datum obrade u banci.
3. Prikazuje transakcije obrađene u banci nakon prethodnog usaglašavanja, s dugmadima `New Receipt` i `New Payment` za stavke koje nedostaju. Neto promjena po tim transakcijama mora biti jednaka razlici između dva završna salda.

Uporedite listu s izvodom.

| Šta pronađete | Rješenje |
|---|---|
| Stavka na izvodu koje nema u Manageru | Unesite priznanicu ili isplatu koja nedostaje. Najčešći krivci su bankarske naknade i kamate |
| Transakcija u Manageru koje nema na izvodu | Ako još nije stigla u banku, uredite je i postavite `Cleared` na `On a later date` bez datuma, tako da bude na čekanju. Ako ne bi trebala postojati, izbrišite je |
| Ista transakcija dvaput | Izbrišite jednu |
| Drugačiji iznos | Ispravite iznos u Manageru |
| Ispravan iznos, pogrešan račun | Uredite transakciju i odaberite ispravan bankovni račun |
| Datum obrade u banci nakon datuma izvoda, ili prije njega, a izvod kaže drugačije | Ispravite datum obrade u banci |

Korisni trikovi:

- **Neslaganje je jednako iznosu jedne transakcije:** ta transakcija nedostaje ili je unesena dvaput.
- **Neslaganje je dvostruki iznos jedne transakcije:** priznanica je unesena kao isplata ili obrnuto.
- **Neslaganje je djeljivo sa 9:** dvije cifre su zamijenile mjesta, na primjer 540 je otkucano kao 450.
- **Lista je dugačka:** Manager nudi da unesete završni saldo za datum na sredini perioda. Pročitajte saldo tog dana sa svog izvoda i unesite ga. Polovina koja se slaže sada je usaglašena, pa provjeravate samo drugu polovinu. Ponavljajte to i uskoro ćete umjesto cijelog mjeseca gledati samo nekoliko dana.
- **Neslaganje postoji još od nekog ranijeg izvoda:** prvo usaglasite raniji datum. Krenite naprijed od posljednjeg datuma koji je bio usaglašen.

Kada otklonite uzrok, status se sam mijenja u `Reconciled`. Usaglašavanje ne morate uređivati.

## Čekovi i pologi u tranzitu

Ček napisan 28. juna koji banka obradi 3. jula ispravan je na oba mjesta:

- U vašim knjigama novac je izašao 28. juna. Bilans uspjeha za juni i bilans stanja na dan 30. juna ga uključuju.
- Na izvodu od 30. juna ga nema. Njegov datum obrade u banci je 3. juli, pa ga usaglašavanje na dan 30. juna izostavlja.

Zato na računu treba biti označeno `Can have pending transactions`: time svaka transakcija dobija datum obrade u banci odvojen od vlastitog datuma.

## Koliko često

Najmanje jednom mjesečno, za svaki bankovni račun i kreditnu karticu. Ako izvode uvozite sedmično, poređenje vrijednosti `Cleared balance` sa saldom u banci svaki put traje nekoliko sekundi.

## Nakon usaglašavanja

Kartica `Bank and Cash Accounts` prikazuje datum u koloni `Last Bank Reconciliation`. Kada je cijeli period usaglašen i provjeren, razmislite o postavljanju [datuma zaključavanja](/accountants/lock-date/).
