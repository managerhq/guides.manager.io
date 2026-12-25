---
title: "Bankovna usklada"
description: "Dokažite da se vaše evidencije slažu s bankovnim izvodom i pronađite razliku kada se ne slažu."
sourceHash: "27eb22e19144"
---
Usklađivanje znači provjeru slaže li se saldo u Manageru sa saldom na vašem bankovnom izvodu na isti datum. Tako se otkrivaju transakcije koje nedostaju, duplikati, pogrešni iznosi i transakcije na pogrešnom računu. Provedite ga za svaki račun, svaki put kada stigne izvod.

## Zamisao

Vaše knjige i evidencija banke opisuju isti račun, uz jednu razliku: **vrijeme**. Vi plaćanje evidentirate na dan kada ga obavite. Banka ga evidentira na dan kada ga provede.

Manager to rješava datumom provedbe na svakoj transakciji (pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/)):

- **Očišćeni saldo na neki datum** = sve što je banka provela do tog datuma. To je broj koji mora biti jednak izvodu.
- Transakcije **na čekanju** nalaze se u vašim knjigama, ali još ne i na izvodu.

Vježbajte na primjeru u nastavku. Na početku je u knjigama jedna pogreška. Kada je ispravite, pomoću gumba „+ Dodaj” na vrhu isprobajte pogrešno upisan iznos, a zatim ček koji banka još nije provela.

<div data-widget="reconciliation"></div>

## Usklađivanje računa

Uključite karticu `Bank Reconciliations` pomoću gumba `Customize`.

1. Otvorite karticu `Bank Reconciliations` i kliknite `New Bank Reconciliation`.
2. Unesite:
   - `Date`: završni datum bankovnog izvoda.
   - `Bank account`: račun.
   - `Statement balance`: završno stanje otisnuto na izvodu.
3. Kliknite `Create`.

Manager uspoređuje stanje izvoda sa zbrojem svih transakcija na računu koje su bile provedene na taj datum ili prije njega.

| `Status` | Značenje |
|---|---|
| `Reconciled` | Iznosi se slažu. Gotovi ste |
| `Not reconciled` | Iznosi se razlikuju. Stupac `Discrepancy` pokazuje za koliko |

Pojedinačne se stavke ne označavaju. Ako se zbrojevi slažu na datum izvoda, račun je usklađen.

Kliknite `View` uz bankovnu uskladu da biste vidjeli obračun, koji možete ispisati za svoju arhivu:

| Redak | Značenje |
|---|---|
| `Closing balance as per bank statement` | Iznos koji ste unijeli |
| `Pending deposit`, `Pending withdrawal` | Po jedan redak za svaku transakciju koja je do tog datuma bila u vašim knjigama, a banka je još nije provela |
| `Adjusted closing balance as per bank statement` | Stanje izvoda nakon tih stavki na čekanju |
| `Closing balance as per balance sheet` | Saldo računa u vašim knjigama na taj datum |
| `Discrepancy` | Razlika između posljednjih dvaju iznosa. Nula kada je račun usklađen |

## Pronalaženje neslaganja

Kliknite iznos u stupcu `Discrepancy`. Manager vas vodi kroz provjeru:

1. Prikazuje završno stanje koje ste unijeli i ono iz prethodne bankovne usklade, ako postoji. Provjerite jeste li ih točno upisali.
2. Navodi transakcije koje su još na čekanju. Provjerite je li neka od njih zapravo stigla u banku do datuma izvoda. Ako jest, kliknite `Edit` i unesite datum provedbe.
3. Navodi provedene transakcije od prethodne bankovne usklade, s gumbima `New Receipt` i `New Payment` za stavke koje nedostaju. Neto promet tih transakcija mora biti jednak razlici između dvaju završnih stanja.

Usporedite popis s izvodom.

| Što ste pronašli | Rješenje |
|---|---|
| Stavka na izvodu koje nema u Manageru | Unesite uplatnicu ili isplatnicu koja nedostaje. Najčešće su to bankovne naknade i kamate |
| Transakcija u Manageru koje nema na izvodu | Ako još nije stigla u banku, uredite je i u polju `Cleared` odaberite `On a later date` bez datuma, tako da bude na čekanju. Ako ne bi trebala postojati, izbrišite je |
| Ista transakcija dvaput | Izbrišite jednu |
| Drukčiji iznos | Ispravite iznos u Manageru |
| Točan iznos, pogrešan račun | Uredite transakciju i odaberite pravi bankovni račun |
| Datum provedbe nakon datuma izvoda ili prije njega, a izvod pokazuje drukčije | Ispravite datum provedbe |

Korisni trikovi:

- **Neslaganje je jednako iznosu jedne transakcije:** ta transakcija nedostaje ili je unesena dvaput.
- **Neslaganje je dvostruko veće od iznosa neke transakcije:** uplatnica je unesena kao isplatnica ili obrnuto.
- **Neslaganje je djeljivo s 9:** dvije su znamenke zamijenile mjesta, na primjer 540 je upisano kao 450.
- **Popis je dugačak:** Manager nudi da unesete završno stanje za datum u sredini razdoblja. Očitajte stanje tog dana sa svog izvoda i unesite ga. Polovica koja se slaže sada je usklađena pa provjeravate samo drugu polovicu. Ponovite i uskoro ćete umjesto cijelog mjeseca pregledavati tek nekoliko dana.
- **Neslaganje postoji još od nekog ranijeg izvoda:** najprije uskladite raniji datum. Krenite od posljednjeg datuma koji je bio usklađen i idite prema naprijed.

Kada otklonite uzrok, status se sam mijenja u `Reconciled`. Bankovnu uskladu ne trebate uređivati.

## Čekovi i pologi u tijeku

Ček ispisan 28. lipnja koji banka provede 3. srpnja ispravan je na oba mjesta:

- U vašim knjigama novac je otišao 28. lipnja. Račun dobiti i gubitka za lipanj i bilanca na dan 30. lipnja uključuju ga.
- Na izvodu od 30. lipnja ne pojavljuje se. Njegov je datum provedbe 3. srpnja, pa ga bankovna usklada na dan 30. lipnja izostavlja.

Zato na računu mora biti označena opcija `Can have pending transactions`: ona svakoj transakciji daje datum provedbe odvojen od njezina vlastitog datuma.

## Koliko često

Barem jednom mjesečno, za svaki bankovni račun i svaku kreditnu karticu. Ako izvode uvozite tjedno, usporedba stupca `Cleared balance` sa saldom u banci svaki put traje nekoliko sekundi.

## Nakon usklade

Kartica `Bank and Cash Accounts` prikazuje datum u stupcu `Last Bank Reconciliation`. Kada je cijelo razdoblje usklađeno i provjereno, razmislite o postavljanju [datuma zaključavanja](/accountants/lock-date/), koji Manager naziva „Datum izvršenja”.
