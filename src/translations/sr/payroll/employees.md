---
title: "Zaposleni"
description: "Dodajte ljude kojima isplaćujete platu i razumite saldo koji Manager vodi za svakog od njih."
sourceHash: "8b2e4ff1237c"
---
Tab `Employees` sadrži ljude kojima obračunavate platu. Za svakog od njih Manager vodi tekući saldo: koliko im preduzeće duguje, ili koliko oni duguju preduzeću.

Uključite tab `Employees` pomoću opcije `Customize`.

## Da li vam je ovaj tab potreban?

::: note Ko se smatra zaposlenim
To određuju lokalni propisi. Neko ko redovno prima novac može ipak da bude ortak ili preduzetnik, čija su primanja [lična podizanja](/assets/capital-accounts/), ili podizvođač, koji je [dobavljač](/purchases/suppliers/). Unesite osobu kao zaposlenog kada je ono što joj isplaćujete plata.
:::

Ako platu obračunava servis za obračun zarada ili vaš računovođa, i oni vode evidenciju za svaku osobu, tabovi `Employees` i `Payslips` vam možda uopšte nisu potrebni. Umesto toga evidentirajte svaki obračun plata kao nekoliko zbirnih iznosa, prema podacima koje vam servis dostavi: isplaćene plate, i uplaćeni porez i drugi iznosi. To je jednostavniji izbor tamo gde su propisi o zaradama složeni ili se često menjaju.

Koristite ove tabove kada želite da Manager izrađuje platne liste i vodi saldo za svaku osobu.

## Dodajte zaposlenog

Otvorite `Employees`, kliknite na `New Employee`, popunite obrazac i kliknite na `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Štampa se na platnim listama |
| `Code` | Nije obavezno: broj zaposlenog |
| `Address` | Štampa se na platnim listama |
| `Email` | Koristi se kada platne liste šaljete e-poštom |
| `Currency` | Ako se zaposlenom plata isplaćuje u stranoj valuti |
| `Division` | Ako koristite ogranke |
| `Control account` | Ako ste kreirali prilagođene kontrolne račune za zaposlene |
| `Inactive` | Sakriva nekoga ko je otišao. Njegova istorija ostaje. Uklonite oznaku ako se vrati |

Ako ste na dan kada ste počeli da koristite Manager zaposlenom dugovali platu, ili je on vama dugovao novac, unesite to u `Settings` → `Starting Balances` → `Employees`. Pogledajte [Početna stanja](/accountants/starting-balances/).

## Saldo zaposlenog

Saldo svakog zaposlenog nalazi se na kontu pod nazivom `Employee clearing account`, koji se u vašem bilansu stanja prikazuje u okviru obaveza.

| Šta se dešava | Uticaj na saldo |
|---|---|
| Izdate platnu listu | Raste za neto platu: vi dugujete zaposlenom |
| Isplatite mu platu | Smanjuje se |
| Zaposleni potražuje troškove koje je sam platio | Raste |
| Date mu akontaciju | Smanjuje se, možda i ispod nule: zaposleni duguje vama |

Lista prikazuje saldo i status:

| `Status` | Značenje |
|---|---|
| `Paid` | Saldo je nula |
| `Unpaid` | Vi dugujete zaposlenom |
| `Paid in advance` | Zaposleni duguje vama, ili mu je isplaćeno pre platne liste |

Kliknite na saldo da biste videli platne liste i isplate od kojih se sastoji.

Dugme `Amount to pay` prikazuje sve zaposlene kojima dugujete novac, što je zgodno na dan isplate.

## Uobičajeni postupak

1. **Kreirajte platnu listu** za svakog zaposlenog za obračunski period. Ona evidentira trošak zarada i ono što dugujete. Pogledajte [Platne liste](/payroll/payslips/).
2. **Isplatite** svakog zaposlenog. Evidentirajte isplatu sa kontom `Employee clearing account` i zaposlenim u redu.
3. **Uplatite poreskoj upravi** i penzijskim fondovima iznose koje ste odbili.

## Akontacije i zajmovi zaposlenima

Da biste dali akontaciju, evidentirajte isplatu na `Employee clearing account` → zaposleni. Njegov status postaje `Paid in advance`. Sledeća platna lista ga smanjuje.

Za dugoročniji zajam koji se otplaćuje više meseci možda će vam više odgovarati zaseban prilagođeni kontrolni račun za zaposlene, nazvan na primer „Zajmovi zaposlenima“, da se zajmovi ne bi mešali sa platama koje dugujete. Pogledajte [Kontrolni računi](/accountants/control-accounts/).

Drugi način je da zajam držite izvan salda zaposlenog, a otplate odbijate od njegove plate:

1. U kontnom okviru kreirajte konto imovine, na primer „Zajmovi zaposlenima“.
2. Kada isplatite zajam, evidentirajte isplatu na taj konto.
3. Kreirajte [stavku platne liste](/payroll/payslips/) vrste odbitak, na primer „Otplata zajma“, sa „Zajmovi zaposlenima“ kao njenim kontom.
4. Dodajte taj odbitak na svaku platnu listu dok se zajam ne otplati.

Svaka platna lista tada smanjuje zajam i neto platu zaposlenog za isti iznos. Običan konto vodi jedan zbir za sve zaposlene, pa ovo odgovara preduzeću koje treba da prati samo nekoliko zajmova.

## Izveštaji

| Izveštaj | Šta prikazuje |
|---|---|
| `Employee Summary` | Zbirove platnih lista za svakog zaposlenog u periodu |
| `Employee Statements (Transactions)` | Svaku platnu listu i isplatu za zaposlenog |
| `Payslip Summary` | Zbirove svake stavke platne liste u periodu |
| `Payslip Totals per Item and Employee` | Isto to razvrstano po zaposlenima |
