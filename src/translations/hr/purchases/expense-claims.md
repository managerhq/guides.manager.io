---
title: "Potraživanja za troškove"
description: "Evidentirajte poslovne troškove koje je netko platio vlastitim novcem i vratite mu ih."
sourceHash: "c3de8b983313"
---
Zaposlenik kupi papir za pisač svojom karticom. Vlasnik plati poslovni ručak gotovinom iz svog novčanika. Tvrtka nije platila, pa nema isplatnice koju bi trebalo evidentirati, ali trošak postoji i tvrtka sada toj osobi duguje.

Potraživanje za troškove evidentira i jedno i drugo.

Koristite ga i za poslovni trošak plaćen osobnom kreditnom karticom. Osobnu karticu nemojte otvarati kao bankovni račun.

Potraživanja za troškove služe i za naknade: iznos po kilometru za korištenje privatnog automobila ili dnevnu naknadu za prehranu. Nijedna trgovina nije plaćena, ali tvrtka ima trošak i duguje toj osobi. Naknadu opišite u polju `Payee` ili `Description`, na primjer „Naknada za kilometražu”, a količinu i iznos po jedinici unesite na retku.

Karticu `Expense Claims` uključite pomoću opcije `Customize`.

## Tko može biti platitelj

| Platitelj | Gdje se unosi | Tvrtka mu tada duguje preko |
|---|---|---|
| Zaposlenik | Kartica `Employees` | `Employee clearing account` |
| Vlasnik | Kartica `Capital Accounts` | Njegov kapitalni račun |
| Bilo tko drugi | `Settings` → `Expense Claim Payers` | `Expense claims` |

Ista osoba može biti unesena na više tih mjesta. Partnera se može dodati i kao platitelja troškova (u postavkama se taj popis zove „Plaćanje potraživanja troškova”), da svakodnevna potraživanja ne ulaze u njegov kapitalni račun. Tada se na popisu `Paid by` pojavljuje dvaput, pa tim dvama zapisima dajte nazive po kojima ćete ih razlikovati.

## Unos potraživanja

Otvorite karticu `Expense Claims` i kliknite `New Expense Claim`.

| Polje | Što unijeti |
|---|---|
| `Date` | Datum na računu |
| `Reference` | Nije obavezno |
| `Paid by` | Osoba koja je platila |
| `Payee` | Trgovina ili dobavljač kojem je novac otišao |
| `Description` | Nije obavezno |
| Retci | `Account` (trošak), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Označite ako iznosi na računu sadrže porez, što je obično slučaj |

Nakon spremanja priložite fotografiju računa.

Ako ćete trošak prefakturirati kupcu, kao konto odaberite `Billable expenses`, a zatim kupca. Pogledajte [Naplativo vrijeme i troškovi](/sales/billable-time/).

## Kako se knjiži

Potraživanje zaposlenika za uredski materijal od 66.00 s uključenim porezom od 10%:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Uredski materijal | 60.00 | |
| Obveze za porez na dodanu vrijednost | 6.00 | |
| Račun zaposlenika (zaposlenik) | | 66.00 |

## Vraćanje novca osobi

Evidentirajte isplatnicu na isti konto na čiju je potražnu stranu knjiženo potraživanje:

| Platitelj je bio | Redak isplatnice |
|---|---|
| Zaposlenik | `Employee clearing account` → zaposlenik. Ili iznos dodajte njegovoj sljedećoj isplati plaće: potraživanje je već u njegovu saldu |
| Vlasnik | Često ništa. Potraživanje je povećalo ono što tvrtka duguje vlasniku, kao i ulog. Ako ga ipak isplaćujete: `Capital Accounts` → vlasnik |
| Platitelj troškova | `Expense claims` → platitelj |

Direktor ili obrtnik unesen kao platitelj troškova možda ne želi povrat novca. Tada potraživanje zatvorite [temeljnicom](/accountants/journal-entries/): duguje `Expense claims` → platitelj, potražuje konto zajma direktora ili konto kapitala vlasnika.

## Potraživanje za troškove ili isplatnica?

| Tko je platio | Koristite |
|---|---|
| Tvrtka, sa svog bankovnog računa, karticom ili iz blagajne | Isplatnicu |
| Osoba, vlastitim novcem | Potraživanje za troškove |
| Dobavljač na odgodu | Ulazni račun |

`Reports` → `Expense Claims Summary` prikazuje potraživanja, povrate i saldo duga za svakog platitelja troškova. Ne sadrži potraživanja zaposlenika, koja su u saldu svakog zaposlenika na kartici `Employees`, ni potraživanja vlasnika, koja su na njihovim kapitalnim računima. Želite li potraživanja svih osoba u jednom izvještaju, unesite sve kao platitelje troškova.
