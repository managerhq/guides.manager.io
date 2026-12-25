---
title: "Uvoz bankarskih izvoda"
description: "Preuzmite datoteku izvoda iz svoje banke, uvezite je i pretvorite stavke u kategorisane uplate i isplate."
sourceHash: "620e975c6a2b"
---
Umesto da kucate svaku uplatu i isplatu, možete preuzeti datoteku iz svoje banke i pustiti Manager da ih napravi. Zatim Manageru kažete na šta se svaka od njih odnosila.

## 1. Preuzmite datoteku iz svoje banke

U elektronskom bankarstvu potražite „izvoz“ ili „preuzimanje transakcija“. Izaberite jedan od ovih formata, ako je ponuđen:

| Format | Ekstenzija datoteke | Napomene |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Pouzdan |
| QIF | `.qif` | Pouzdan |
| MT940 | `.sta`, `.swi`, `.940` | Pouzdan |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Pouzdan |
| IIF | `.iif` | Pouzdan |
| CSV | `.csv` | Radi ako datoteka ima red sa zaglavljima. Pogledajte u nastavku |

Izvodi u PDF formatu ne mogu se uvesti.

### Ako koristite CSV

CSV datoteka je obična tabela, a svaka banka svoju uređuje drugačije. Manageru je potrebno:

- Prvi red sa zaglavljima kolona.
- Kolona sa datumom, sa zaglavljem na primer ``Date`` ili ``Transaction Date``.
- Kolona sa iznosom, sa zaglavljem na primer ``Amount``. Ili dve kolone, ``Debit`` i ``Credit``.
- Po želji ``Description``, ``Payee`` i ``Reference``.

Ako datoteka vaše banke ima drugačija zaglavlja, otvorite je u programu za tabele, preimenujte zaglavlja i ponovo je sačuvajte kao CSV.

CSV datoteka ne govori da li je 03/04 3. april ili 4. mart. Manager to zaključuje na osnovu svih datuma u datoteci. Datoteka koja obuhvata samo prvih dvanaest dana u mesecu ne daje mu nikakav oslonac, pa posle uvoza takve datoteke proverite datume. Koristite CSV samo ako vaša banka ne nudi nijedan drugi format.

## 2. Uvezite

1. Otvorite tab `Bank and Cash Accounts`.
2. Kliknite na `Import bank statement`.
3. Izaberite bankarski račun i datoteku. Kliknite na `Next`.
4. Manager prikazuje pregled: saldo pre i posle, koliko će transakcija biti uvezeno i koliko ih je prepoznao kao već uvezene.
5. Kliknite na `Import`.

Možete početi i iz samog računa: kliknite na njegov iznos u koloni `Cleared balance`, a zatim na `Import bank statement`. Račun je tada već izabran.

Novac koji ulazi postaje uplata. Novac koji izlazi postaje isplata. Svaka se pravi bez konta, pa je **nekategorisana**.

Svaka nosi datum, opis i referencu sa izvoda i realizovana je na sopstveni datum. Ko je platio, odnosno kome je plaćeno, ostaje prazno, jer izvod ne govori da li je neko ime kupac, dobavljač ili nijedno od ta dva. Polje `Paid by` ili `Payee` popunite bankarskim pravilom ili izmenom transakcije.

### Izvodi koji se preklapaju ne prave problem

Ako stavka u datoteci ima isti datum i iznos kao realizovana transakcija koja već postoji na tom bankarskom računu, Manager je smatra već uvezenom i preskače je. Zato svake nedelje možete preuzimati „poslednjih 30 dana“, a da ne nastanu duplikati.

Ista provera može, retko, da preskoči stavku koja nije duplikat. Ako su dve različite transakcije istog iznosa realizovane istog dana, a jednu od njih ste već ručno uneli, Manager ne može da zna kojoj od te dve odgovaraju stavke iz datoteke. Pre nego što kliknete na `Import`, proverite broj transakcija prepoznatih kao već uvezene, a posle uvoza uporedite iznos u koloni `Cleared balance` sa izvodom.

### Datum zatvaranja

Stavke sa datumom na [datum zatvaranja](/accountants/lock-date/) ili pre njega preskaču se.

## 3. Kategorišite

Posle uvoza tab `Bank and Cash Accounts` prikazuje brojeve u kolonama `Uncategorized Receipts` i `Uncategorized Payments`. Dok ih ne obradite, njihovi iznosi stoje na kontu `Suspense`.

Kliknite na broj. Manager prikazuje nekategorisane transakcije za taj račun.

Za svaku stavku postoje tri mogućnosti:

| Situacija | Šta da uradite |
|---|---|
| Postoji odgovarajuće bankarsko pravilo | Manager prikazuje konto koji pravilo predlaže. Označite red |
| Nijedno pravilo ne odgovara, a ovakva transakcija će se ponavljati | Napravite pravilo iz tog reda. Opis stavke je već popunjen umesto vas. Pogledajte [Bankarska pravila](/banking/bank-rules/) |
| Jednokratna transakcija | Otvorite transakciju pomoću dugmeta `Edit` i izaberite konto |

Kada označite redove čiji su predlozi tačni, kliknite na `Batch Update`. Manager predložena konta primenjuje na sve njih odjednom.

Ponovite isto za isplate.

## 4. Obradite posebne stavke

Neke stavke nisu obični prihodi ili troškovi.

| Stavka na izvodu | Kako je kategorisati |
|---|---|
| Kupac plaća fakturu | `Accounts receivable` → kupac. Ostavite da se faktura odredi automatski ili je izaberite |
| Vi plaćate fakturu dobavljača | `Accounts payable` → dobavljač |
| Prenos na neki drugi vaš račun ili sa njega | `Inter Account Transfers`. Pogledajte [Prenosi između računa](/banking/transfers/) |
| Isplaćene zarade | `Employee clearing account` → zaposleni |
| Podizanja ili ulozi vlasnika | `Capital Accounts` → vlasnik |
| Jedna uplata koja pokriva više faktura | Otvorite uplatu za izmenu i dodajte po jednu stavku za svaku fakturu |

::: warning Nemojte je evidentirati dvaput
Ako ste za plaćanje kupca već ručno uneli uplatu, a isto plaćanje zatim stigne u uvozu sa drugačijim datumom, imaćete ga dvaput. Za određeni račun ili unosite plaćanja ručno ili se oslonite na uvoz. Ako radite i jedno i drugo, postarajte se da se datum realizacije i iznos ručno unete transakcije slažu sa izvodom, kako bi Manager stavku prepoznao kao već uvezenu.
:::

::: tip Uvoz štedi kucanje, ne proveru
Pročitajte šta je uvezeno i kako je kategorisano. Pravilo može da prepozna transakciju koju niste imali na umu kada ste ga pisali.
:::

## 5. Proverite saldo

Posle kategorisanja uporedite iznos u koloni `Cleared balance` za taj račun sa završnim saldom na izvodu banke. Trebalo bi da budu jednaki. Zatim to i zvanično evidentirajte [bankarskim usaglašavanjem](/banking/reconciliation/).

## Poništavanje uvoza

Ako ste uvezli pogrešnu datoteku ili ste je uvezli na pogrešan račun, otvorite `History` gore desno u preduzeću i odatle poništite uvoz. Ili upotrebite `Batch Delete` na tabovima `Receipts` i `Payments` da uklonite transakcije koje je uvoz napravio.
