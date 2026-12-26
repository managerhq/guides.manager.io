---
title: "Uvoz bankovnih izvoda"
description: "Preuzmite datoteku izvoda iz svoje banke, uvezite je i pretvorite stavke u kategorizirane priznanice i isplate."
sourceHash: "620e975c6a2b"
---
Umjesto da kucate svaku priznanicu i isplatu, možete preuzeti datoteku iz svoje banke i pustiti Manager da ih izradi. Zatim Manageru kažete na šta se svaka transakcija odnosila.

## 1. Preuzmite datoteku iz banke

U svom internet bankarstvu potražite „izvoz“ ili „preuzimanje transakcija“. Ako je ponuđen, odaberite jedan od ovih formata:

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

CSV datoteka je obična tabela, a svaka banka svoju uređuje drugačije. Manageru treba:

- Prvi red sa zaglavljima kolona.
- Kolona s datumom, sa zaglavljem na primjer ``Date`` ili ``Transaction Date``.
- Kolona s iznosom, sa zaglavljem na primjer ``Amount``. Ili dvije kolone, ``Debit`` i ``Credit``.
- Po želji ``Description``, ``Payee`` i ``Reference``.

Ako datoteka vaše banke ima drugačija zaglavlja, otvorite je u programu za tabelarne proračune, preimenujte zaglavlja i ponovo je sačuvajte kao CSV.

CSV datoteka ne kaže da li je 03/04 3. april ili 4. mart. Manager to zaključuje na osnovu svih datuma u datoteci. Datoteka koja pokriva samo prvih dvanaest dana u mjesecu ne daje mu nikakav oslonac, pa nakon uvoza takve datoteke provjerite datume. CSV koristite samo ako vaša banka ne nudi nijedan od ostalih formata.

## 2. Uvezite

1. Otvorite `Bank and Cash Accounts`.
2. Kliknite na `Import bank statement`.
3. Odaberite bankovni račun i datoteku. Kliknite na `Next`.
4. Manager prikazuje sažetak: saldo prije i poslije, koliko će transakcija biti uvezeno i koliko ih je prepoznao kao već uvezene.
5. Kliknite na `Import`.

Možete početi i iz samog računa: kliknite na njegov `Cleared balance`, a zatim na `Import bank statement`. Račun je tada već odabran.

Novac koji ulazi postaje priznanica. Novac koji izlazi postaje isplata. Svaka se transakcija izrađuje bez konta, pa je **nekategorizirana**.

Svaka nosi datum, opis i referencu s izvoda i obrađena je u banci na vlastiti datum. Ko je platio ili kome je plaćeno ostaje prazno, jer izvod ne kaže da li je neko ime kupac, dobavljač ili nijedno od toga. `Paid by` ili `Payee` postavite pravilom banke ili uređivanjem transakcije.

### Izvodi koji se preklapaju nisu problem

Ako stavka u datoteci ima isti datum i iznos kao obrađena transakcija koja već postoji na tom bankovnom računu, Manager je smatra već uvezenom i preskače je. Tako možete svake sedmice preuzimati „posljednjih 30 dana“, a da ne nastanu duplikati.

Ista provjera može, rijetko, preskočiti stavku koja nije duplikat. Ako su dvije različite transakcije istog iznosa obrađene istog dana, a jednu od njih ste već unijeli ručno, Manager ne može znati kojoj od te dvije odgovaraju stavke iz datoteke. Prije nego što kliknete na `Import`, provjerite broj transakcija prepoznatih kao već uvezene, a nakon uvoza uporedite `Cleared balance` s izvodom.

### Datum zaključavanja

Stavke s datumom na [datum zaključavanja](/accountants/lock-date/) ili prije njega preskaču se.

## 3. Kategorizirajte

Nakon uvoza kartica `Bank and Cash Accounts` prikazuje brojeve ispod `Uncategorized Receipts` i `Uncategorized Payments`. Dok ih ne obradite, njihovi iznosi stoje na kontu `Suspense` (prolazni konto).

Kliknite na broj. Manager prikazuje nekategorizirane transakcije za taj račun.

Za svaku stavku postoje tri mogućnosti:

| Situacija | Šta uraditi |
|---|---|
| Odgovara joj neko pravilo banke | Manager prikazuje konto koji pravilo predlaže. Označite red |
| Ne odgovara joj nijedno pravilo, a ovakva transakcija će se ponavljati | Izradite pravilo iz tog reda. Ono se umjesto vas popunjava opisom stavke. Pogledajte [Pravila banke](/banking/bank-rules/) |
| Jednokratna transakcija | Otvorite transakciju pomoću dugmeta `Edit` i odaberite konto |

Kada označite redove čiji su prijedlozi ispravni, kliknite na `Batch Update`. Manager predložena konta primjenjuje na sve njih odjednom.

Ponovite za isplate.

## 4. Obradite posebne stavke

Neke stavke nisu obični prihodi ili rashodi.

| Stavka na izvodu | Kako je kategorizirati |
|---|---|
| Kupac plaća fakturu | `Accounts receivable` → kupac. Ostavite izbor fakture na automatskom ili je odaberite sami |
| Vi plaćate račun dobavljača | `Accounts payable` → dobavljač |
| Prijenos na neki drugi vaš račun ili s njega | `Inter Account Transfers`. Pogledajte [Prijenosi između računa](/banking/transfers/) |
| Isplaćene plate | `Employee clearing account` → zaposlenik |
| Povlačenja ili ulozi vlasnika | `Capital Accounts` (konta kapitala) → vlasnik |
| Jedan polog koji pokriva više faktura | Uredite priznanicu i dodajte po jedan red za svaku fakturu |

::: warning Nemojte evidentirati dvaput
Ako ste za uplatu kupca već ručno unijeli priznanicu, a ista uplata zatim stigne u uvozu s drugačijim datumom, imat ćete je dvaput. Za određeni račun plaćanja ili unosite ručno ili se oslanjajte na uvoz. Ako radite oboje, pobrinite se da se datum obrade u banci i iznos ručno unesene transakcije slažu s izvodom, kako bi Manager stavku prepoznao kao već uvezenu.
:::

::: tip Uvoz štedi kucanje, a ne provjeru
Pročitajte šta je uvezeno i kako je kategorizirano. Pravilo može prepoznati i transakciju koju niste imali na umu kada ste ga pisali.
:::

## 5. Provjerite saldo

Nakon kategorizacije uporedite `Cleared balance` za taj račun sa završnim saldom na svom bankovnom izvodu. Trebali bi biti jednaki. Zatim to i formalno evidentirajte [usaglašavanjem s bankom](/banking/reconciliation/).

## Poništavanje uvoza

Ako ste uvezli pogrešnu datoteku ili ste uvezli na pogrešan račun, otvorite `History` u gornjem desnom uglu poslovanja i odatle poništite uvoz. Ili upotrijebite `Batch Delete` na karticama `Receipts` (priznanice) i `Payments` (isplate) da uklonite transakcije koje je uvoz izradio.
