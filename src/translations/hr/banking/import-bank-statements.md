---
title: "Uvoz bankovnih izvoda"
description: "Preuzmite datoteku izvoda iz svoje banke, uvezite je i pretvorite njezine stavke u kategorizirane uplatnice i isplatnice."
sourceHash: "620e975c6a2b"
---
Umjesto da upisujete svaku uplatnicu i isplatnicu, možete preuzeti datoteku iz svoje banke i prepustiti Manageru da ih izradi. Zatim Manageru kažete na što se svaka odnosila.

## 1. Preuzmite datoteku iz svoje banke

U internetskom bankarstvu potražite „izvoz” ili „preuzimanje transakcija”. Ako je ponuđen, odaberite jedan od ovih formata:

| Format | Nastavak datoteke | Napomene |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Pouzdan |
| QIF | `.qif` | Pouzdan |
| MT940 | `.sta`, `.swi`, `.940` | Pouzdan |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Pouzdan |
| IIF | `.iif` | Pouzdan |
| CSV | `.csv` | Radi ako datoteka ima redak sa zaglavljima. Vidi u nastavku |

Izvodi u PDF-u ne mogu se uvesti.

### Ako koristite CSV

CSV datoteka obična je tablica, a svaka banka svoju slaže drukčije. Manageru je potrebno:

- Prvi redak sa zaglavljima stupaca.
- Stupac s datumom, sa zaglavljem na primjer ``Date`` ili ``Transaction Date``.
- Stupac s iznosom, sa zaglavljem na primjer ``Amount``. Ili dva stupca, ``Debit`` i ``Credit``.
- Po želji ``Description``, ``Payee`` i ``Reference``.

Ako datoteka vaše banke ima drukčija zaglavlja, otvorite je u programu za proračunske tablice, preimenujte zaglavlja i ponovno je spremite kao CSV.

CSV datoteka ne kaže je li 03/04 3. travnja ili 4. ožujka. Manager to zaključuje iz svih datuma u datoteci. Datoteka koja obuhvaća samo prvih dvanaest dana u mjesecu ne daje mu nikakvo uporište, pa nakon uvoza takve datoteke provjerite datume. CSV koristite samo ako vaša banka ne nudi nijedan drugi format.

## 2. Uvezite

1. Otvorite karticu `Bank and Cash Accounts`.
2. Kliknite `Import bank statement`.
3. Odaberite bankovni račun i datoteku. Kliknite `Next`.
4. Manager prikazuje sažetak: saldo prije i poslije, koliko će transakcija biti uvezeno i koliko ih je prepoznao kao već uvezene.
5. Kliknite `Import`.

Možete krenuti i iz samog računa: kliknite njegov `Cleared balance`, a zatim `Import bank statement`. Račun je tada već odabran.

Novac koji ulazi postaje uplatnica. Novac koji izlazi postaje isplatnica. Svaka se izrađuje bez konta, pa je **nekategorizirana**.

Svaka nosi datum, opis i referencu s izvoda te je provedena na vlastiti datum. Tko je platio ili kome je plaćeno ostaje prazno jer izvod ne kaže je li neko ime kupac, dobavljač ili nijedno od toga. Polje `Paid by` ili `Payee` popunite pravilom banke ili uređivanjem transakcije.

### Izvodi koji se preklapaju nisu problem

Ako stavka u datoteci ima isti datum i iznos kao provedena transakcija koja već postoji na tom bankovnom računu, Manager je smatra već uvezenom i preskače je. Zato svaki tjedan možete preuzeti „posljednjih 30 dana”, a da ne nastanu duplikati.

Ista provjera može, rijetko, preskočiti stavku koja nije duplikat. Ako su dvije različite transakcije istog iznosa provedene isti dan, a jednu ste od njih već unijeli ručno, Manager ne može znati kojoj od njih pripadaju stavke iz datoteke. Prije nego što kliknete `Import`, provjerite broj transakcija prepoznatih kao već uvezene, a nakon uvoza usporedite `Cleared balance` s izvodom.

### Datum zaključavanja

Stavke s datumom na [datum zaključavanja](/accountants/lock-date/) ili prije njega preskaču se. Manager taj datum naziva „Datum izvršenja”.

## 3. Kategorizirajte

Nakon uvoza kartica `Bank and Cash Accounts` prikazuje brojeve u stupcima `Uncategorized Receipts` i `Uncategorized Payments`. Dok ih ne obradite, njihovi se iznosi nalaze na kontu `Suspense`.

Kliknite broj. Manager prikazuje popis nekategoriziranih transakcija za taj račun.

Za svaku stavku postoje tri mogućnosti:

| Situacija | Što učiniti |
|---|---|
| Postoji odgovarajuće pravilo banke | Manager prikazuje konto koji pravilo predlaže. Označite redak |
| Nema odgovarajućeg pravila, a takva će se transakcija ponavljati | Izradite pravilo iz tog retka. Opis stavke upisuje se u pravilo umjesto vas. Pogledajte [Pravila banke](/banking/bank-rules/) |
| Jednokratna transakcija | Otvorite transakciju pomoću gumba `Edit` i odaberite konto |

Kada označite retke čiji su prijedlozi točni, kliknite `Batch Update`. Manager predložena konta primjenjuje na sve njih odjednom.

Ponovite za isplatnice.

## 4. Obradite posebne stavke

Neke stavke nisu jednostavan prihod ili trošak.

| Stavka na izvodu | Kako je kategorizirati |
|---|---|
| Kupac plaća račun | `Accounts receivable` → kupac. Odabir računa ostavite na automatskom ili ga odaberite sami |
| Vi plaćate račun dobavljača | `Accounts payable` → dobavljač |
| Prijenos na drugi vaš račun ili s njega | `Inter Account Transfers`. Pogledajte [Prijenosi između računa](/banking/transfers/) |
| Isplaćene plaće | `Employee clearing account` → zaposlenik |
| Isplate vlasniku ili njegovi ulozi | `Capital Accounts` → vlasnik |
| Jedan polog koji pokriva više računa | Uredite uplatnicu i dodajte po jedan redak za svaki račun |

::: warning Nemojte evidentirati dvaput
Ako ste za uplatu kupca već ručno unijeli uplatnicu, a ista uplata zatim stigne uvozom s drukčijim datumom, imat ćete je dvaput. Za pojedini račun ili unosite uplate i isplate ručno ili se oslonite na uvoz. Ako radite oboje, pobrinite se da datum provedbe i iznos ručno unesene transakcije odgovaraju izvodu, kako bi Manager stavku prepoznao kao već uvezenu.
:::

::: tip Uvoz štedi tipkanje, a ne provjeru
Pročitajte što je uvezeno i kako je kategorizirano. Pravilo može prepoznati transakciju na koju niste mislili kada ste ga pisali.
:::

## 5. Provjerite saldo

Nakon kategorizacije usporedite `Cleared balance` računa sa završnim stanjem na svom bankovnom izvodu. Trebali bi biti jednaki. Zatim to formalno zabilježite [bankovnom uskladom](/banking/reconciliation/).

## Poništavanje uvoza

Ako ste uvezli pogrešnu datoteku ili ste je uvezli na pogrešan račun, otvorite `History` gore desno u poslovanju i ondje poništite uvoz. Ili pomoću naredbe `Batch Delete` na karticama `Receipts` i `Payments` uklonite transakcije koje je uvoz izradio.
