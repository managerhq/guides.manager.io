---
title: "Potraživanja troškova"
description: "Evidentirajte poslovne troškove koje je neko platio sopstvenim novcem i vratite mu taj novac."
sourceHash: "c3de8b983313"
---
Zaposleni kupi papir za štampač svojom karticom. Vlasnik plati poslovni ručak gotovinom iz svog novčanika. Preduzeće nije platilo, pa nema isplate koju biste evidentirali, ali trošak postoji i preduzeće sada duguje toj osobi.

Potraživanje troškova evidentira i jedno i drugo.

Koristite ga i za poslovni trošak plaćen ličnom kreditnom karticom. Nemojte ličnu karticu otvarati kao račun u banci.

Potraživanja troškova služe i za naknade: iznos po kilometru za korišćenje privatnog automobila ili dnevnu naknadu za ishranu. Nijedna prodavnica nije plaćena, ali preduzeće ima trošak i duguje toj osobi. Opišite naknadu u polju `Payee` ili `Description`, na primer „Naknada za kilometražu“, a količinu i iznos po jedinici unesite u stavku.

Uključite `Expense Claims` pomoću opcije `Customize`.

## Ko može biti platilac

| Platilac | Gde se otvara | Preduzeće mu zatim duguje preko |
|---|---|---|
| Zaposleni | Tab `Employees` | `Employee clearing account` |
| Vlasnik | Tab `Capital Accounts` | Njegovog računa kapitala |
| Bilo ko drugi | `Settings` → `Expense Claim Payers` | `Expense claims` |

Ista osoba može biti otvorena na više ovih mesta. Ortak može biti dodat i kao platilac potraživanja troškova, da svakodnevna potraživanja ne bi išla preko njegovog računa kapitala. Tada se u listi `Paid by` pojavljuje dva puta, pa tim dvema evidencijama dajte nazive po kojima ćete ih razlikovati.

## Unos potraživanja

Otvorite `Expense Claims` i kliknite na `New Expense Claim`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Datum sa računa |
| `Reference` | Nije obavezno |
| `Paid by` | Osoba koja je platila |
| `Payee` | Prodavnica ili dobavljač kome je novac plaćen |
| `Description` | Nije obavezno |
| Stavke | `Account` (trošak), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Označite ako iznosi na računu sadrže porez, što je obično slučaj |

Posle čuvanja priložite fotografiju računa.

Ako će trošak biti prefakturisan kupcu, kao konto izaberite `Billable expenses`, a zatim kupca. Pogledajte [Naplativo vreme i troškovi](/sales/billable-time/).

## Šta ono radi

Potraživanje zaposlenog za kancelarijski materijal od 66.00, sa uključenim porezom od 10%:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Kancelarijski materijal | 60.00 | |
| Porez za plaćanje | 6.00 | |
| Zarada zaposlenog (zaposleni) | | 66.00 |

## Vraćanje novca osobi

Evidentirajte isplatu na isti konto na čiju je potražnu stranu potraživanje proknjiženo:

| Platilac je bio | Stavka isplate |
|---|---|
| Zaposleni | `Employee clearing account` → zaposleni. Ili dodajte iznos njegovoj sledećoj isplati zarade: potraživanje je već u njegovom saldu |
| Vlasnik | Često ništa. Potraživanje je povećalo ono što preduzeće duguje vlasniku, kao i ulog. Ako ga ipak isplaćujete: `Capital Accounts` → vlasnik |
| Platilac potraživanja troškova | `Expense claims` → platilac |

Direktor ili preduzetnik koji je otvoren kao platilac potraživanja troškova možda ne želi da mu se novac vrati. Tada zatvorite potraživanje [nalogom za knjiženje](/accountants/journal-entries/): duguje `Expense claims` → platilac, potražuje račun zajma direktora ili konto kapitala vlasnika.

## Potraživanje troškova ili isplata?

| Ko je platio | Koristite |
|---|---|
| Preduzeće, sa svog računa u banci, karticom ili iz kase | Isplatu |
| Osoba, sopstvenim novcem | Potraživanje troškova |
| Dobavljač, na odloženo plaćanje | Ulaznu fakturu |

`Reports` → `Expense Claims Summary` prikazuje potraživanja, vraćene iznose i saldo duga za svakog platioca potraživanja troškova. Ne obuhvata potraživanja zaposlenih, koja su u saldu svakog zaposlenog na tabu `Employees`, niti potraživanja vlasnika, koja su na njihovim računima kapitala. Ako želite potraživanja svih u jednom izveštaju, otvorite svakoga kao platioca potraživanja troškova.
