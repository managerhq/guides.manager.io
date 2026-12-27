---
title: "Dobavitelji"
description: "Dodajte podjetja, pri katerih kupujete na odlog plačila, in spremljajte, koliko dolgujete vsakemu od njih."
sourceHash: "d66bb6988759"
---
Dobavitelj je v Managerju nekdo, ki vam pošilja račune, ki jih plačate pozneje. Za stvari, ki jih plačate takoj, zapisa o dobavitelju ne potrebujete: zabeležite [plačilo](/banking/receipts-and-payments/) in vpišite ime.

Zavihek `Suppliers` vključite z gumbom `Customize`.

## Dodajanje dobavitelja

Odprite zavihek `Suppliers`, kliknite `New Supplier`, izpolnite obrazec in kliknite `Create`.

| Polje | Kaj naredi |
|---|---|
| `Name` | Ime dobavitelja |
| `Code` | Neobvezno. Vnesete jo lahko namesto imena |
| `Credit limit` | Največ, kolikor vam dobavitelj dovoli dolgovati. Manager pokaže, koliko je še na voljo |
| `Currency` | Prikazano, če uporabljate tuje valute. Naročilnice, računi in bremepisi za tega dobavitelja so potem v tej valuti |
| `Address` | Natisnjen na naročilnicah |
| `Email` | Uporabi se, ko naročilnico pošljete po elektronski pošti |
| `Division` | Prikazano, če uporabljate oddelke |
| `Control account` | Prikazano, če ste za dobavitelje ustvarili lastne nadzorne konte |
| `Inactive` | Skrije dobavitelja s seznamov |

Dobavitelja s transakcijami ni mogoče izbrisati, ker bi transakcije ostale brez dobavitelja. Namesto tega označite `Inactive`. Neaktivni dobavitelji ostanejo na dnu seznama `Suppliers`, prikazani bledo, kjer jih lahko uredite in kljukico spet odstranite.

`Code` ni uporabna samo za hiter vnos: z njo ločite dva dobavitelja z enakim imenom ali dva naročilna oddelka istega podjetja, ki ste ju vnesli kot ločena dobavitelja. Če želite o dobavitelju zabeležiti še kaj drugega, na primer kontaktno osebo, dodajte [nastavljivo polje](/customize/custom-fields/).

## Branje seznama

| Stolpec | Pomen |
|---|---|
| `Accounts payable` | Koliko dobavitelju trenutno dolgujete, v njegovi valuti. Kliknite za transakcije |
| `Status` | `Paid`, ko je saldo nič, `Unpaid`, ko mu dolgujete, `Overpaid`, ko on dolguje vam |
| `Available credit` | `Credit limit` minus `Accounts payable` |
| `Qty to receive` | Blago, ki ga je dobavitelj zaračunal, vendar še ni prispelo |
| `Qty awaiting invoice` | Blago, ki je prispelo, vendar ga dobavitelj še ni zaračunal |
| `Withholding tax payable` | Davek, ki ste ga odtegnili od plačil dobavitelju in ga še dolgujete davčnemu organu |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Koliko je posameznih dokumentov. Kliknite, da jih vidite |

Vsota stolpca `Accounts payable` je postavka `Accounts payable` v vaši bilanci stanja.

## Izpiski in starost obveznosti

| Poročilo | Prikazuje |
|---|---|
| `Aged Payables` | Neplačane račune dobaviteljev glede na to, koliko so zapadli. Uporabite ga za načrtovanje plačil |
| `Supplier Summary` | Otvoritveni saldo, zaračunano, plačano in zaključni saldo za vsakega dobavitelja v obdobju |
| `Supplier Statements (Unpaid Invoices)` | Neplačane račune enega dobavitelja |
| `Supplier Statements (Transactions)` | Vse transakcije z enim dobaviteljem v obdobju, za primerjavo z izpiskom, ki vam ga je poslal |

Izpiski dobaviteljev so namenjeni vam. Dobavitelju jih redko kdo pošilja.

V poročilu `Supplier Statements (Transactions)` sta breme in dobro prikazana z vidika vašega dolga: račun je knjižen v dobro, ker dolg poveča, plačilo pa v breme.

Na izpisku je samo to, kar je šlo prek konta `Accounts payable`. Računa, ki ste ga plačali z navadnim plačilom na konto stroškov, na njem ni, tudi če ste v polju `Payee` izbrali dobavitelja.

## Kdaj dobaviteljev sploh ne potrebujete

Če vsak račun plačate takoj, ko ga prejmete, lahko zavihka `Suppliers` in `Purchase Invoices` izpustite in vsak račun zabeležite kot plačilo na konto stroškov. Pri tem ne vidite več, koliko dolgujete, saj nikoli ne dolgujete ničesar dlje časa.

Oba načina lahko kombinirate: račune za dobavitelje, ki vam odobrijo odlog plačila, in navadna plačila za trgovino, komunalne storitve in vse, kar kupite s kartico. Upoštevajte, da navadno plačilo ne porabi avansa ali dobroimetja, ki ga imate pri dobavitelju, in ni del zgodovine tega dobavitelja. Za to vnesite prejeti račun in ga plačajte.

Dobavitelje in prejete račune uporabljajte, kadar:

- račune plačujete nekaj časa po prejemu,
- želite, da so stroški upoštevani v mesecu, v katerega spadajo, in ne v mesecu plačila,
- zalogo kupujete na odlog plačila ali
- potrebujete seznam tega, kar dolgujete.
