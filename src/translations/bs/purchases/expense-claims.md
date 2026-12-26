---
title: "Zahtjevi za nadoknadu troškova"
description: "Evidentirajte poslovne troškove koje je neko platio vlastitim novcem i vratite mu taj novac."
sourceHash: "c3de8b983313"
---
Zaposlenik kupi papir za štampač svojom karticom. Vlasnik plati poslovni ručak gotovinom iz svog novčanika. Firma nije platila, pa nema isplate koju biste evidentirali, ali trošak postoji i firma sada duguje toj osobi.

Zahtjev za nadoknadu troškova evidentira i jedno i drugo.

Koristite ga i za poslovni trošak plaćen ličnom kreditnom karticom. Nemojte ličnu karticu unositi kao bankovni račun.

Zahtjevi za nadoknadu troškova služe i za paušalne naknade: iznos po kilometru za korištenje privatnog automobila ili dnevnu naknadu za ishranu. Nijedna prodavnica nije plaćena, ali firma ima trošak i duguje toj osobi. Opišite naknadu u polju `Payee` ili `Description`, na primjer „Naknada za kilometražu“, a količinu i iznos po jedinici unesite u red.

Uključite `Expense Claims` preko opcije `Customize`.

## Ko može biti platilac

| Platilac | Gdje se unosi | Konto preko kojeg mu firma zatim duguje |
|---|---|---|
| Zaposlenik | Kartica `Employees` | `Employee clearing account` |
| Vlasnik | Kartica `Capital Accounts` (konta kapitala) | Njegov konto kapitala |
| Bilo ko drugi | `Settings` → `Expense Claim Payers` | `Expense claims` |

Ista osoba može biti unesena na više ovih mjesta. Partner može biti dodan i kao platilac zahtjeva za nadoknadu troškova, kako svakodnevni zahtjevi ne bi ulazili u njegov konto kapitala. Tada se u listi `Paid by` pojavljuje dva puta, pa tim dvama zapisima dajte nazive po kojima ćete ih razlikovati.

## Unos zahtjeva

Otvorite `Expense Claims` i kliknite `New Expense Claim`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Datum na računu iz prodavnice |
| `Reference` | Nije obavezno |
| `Paid by` | Osoba koja je platila |
| `Payee` | Prodavnica ili dobavljač kojem je novac plaćen |
| `Description` | Nije obavezno |
| Redovi | `Account` (trošak), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Označite ako iznosi na računu sadrže porez, što je obično slučaj |

Nakon snimanja priložite fotografiju računa.

Ako će trošak biti prefakturisan kupcu, kao konto izaberite `Billable expenses`, a zatim kupca. Pogledajte [Naplativo vrijeme i troškovi](/sales/billable-time/).

## Šta se njime knjiži

Zahtjev zaposlenika na 66.00 za kancelarijski materijal, s uključenim porezom od 10%:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Kancelarijski materijal | 60.00 | |
| Obaveza za porez | 6.00 | |
| Prelazni račun zaposlenika (zaposlenik) | | 66.00 |

## Vraćanje novca osobi

Evidentirajte isplatu na isti konto na čiju je potražnu stranu zahtjev knjižen:

| Platilac je bio | Red isplate |
|---|---|
| Zaposlenik | `Employee clearing account` → zaposlenik. Ili dodajte iznos njegovoj sljedećoj isplati plate: zahtjev je već u njegovom saldu |
| Vlasnik | Često ništa. Zahtjev je povećao ono što firma duguje vlasniku, kao da je uložio novac. Ako ga ipak isplaćujete: `Capital Accounts` → vlasnik |
| Platilac zahtjeva za nadoknadu troškova | `Expense claims` → platilac |

Direktor ili samostalni poduzetnik koji je unesen kao platilac zahtjeva za nadoknadu troškova možda ne želi povrat novca. Tada zatvorite zahtjev [unosom u dnevnik](/accountants/journal-entries/): duguje `Expense claims` → platilac, potražuje konto pozajmice direktora ili konto kapitala vlasnika.

## Zahtjev za nadoknadu troškova ili isplata?

| Ko je platio | Koristite |
|---|---|
| Firma, sa svog bankovnog računa, karticom ili iz blagajne | Isplatu |
| Osoba, vlastitim novcem | Zahtjev za nadoknadu troškova |
| Dobavljač je isporučio na odgodu plaćanja | Račun nabavke |

`Reports` → `Expense Claims Summary` prikazuje zahtjeve, vraćene iznose i saldo koji se duguje svakom platiocu zahtjeva za nadoknadu troškova. Ne sadrži zahtjeve zaposlenika, koji su u saldu svakog zaposlenika na kartici `Employees`, ni zahtjeve vlasnika, koji su u njihovim kontima kapitala. Ako želite zahtjeve svih osoba u jednom izvještaju, unesite sve kao platioce zahtjeva za nadoknadu troškova.
