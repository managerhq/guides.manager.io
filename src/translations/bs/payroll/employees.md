---
title: "Zaposlenici"
description: "Dodajte ljude kojima isplaćujete platu i shvatite saldo koji Manager vodi za svakog od njih."
sourceHash: "8b2e4ff1237c"
---
Kartica `Employees` sadrži ljude kojima obračunavate platu. Za svakog od njih Manager vodi tekući saldo: koliko im firma duguje, ili koliko oni duguju firmi.

Uključite karticu `Employees` pomoću dugmeta `Customize`.

## Da li vam treba ova kartica?

::: note Ko se smatra zaposlenikom
O tome odlučuju lokalni propisi. Neko ko redovno prima isplate ipak može biti ortak ili vlasnik samostalne djelatnosti, čije su isplate [povlačenja vlasnika](/assets/capital-accounts/), ili podizvođač, koji je [dobavljač](/purchases/suppliers/). Osobu unesite kao zaposlenika kada je ono što joj isplaćujete plata.
:::

Ako plate obračunava servis za obračun plata ili vaš računovođa i vodi evidenciju za svaku osobu, kartice `Employees` i `Payslips` vam možda uopšte ne trebaju. Umjesto toga svaki obračun plata evidentirajte kao nekoliko zbirnih iznosa, na osnovu podataka koje vam servis dostavi: isplaćene plate, te uplaćeni porez i ostali iznosi. To je jednostavniji izbor tamo gdje su propisi o platama složeni ili se često mijenjaju.

Koristite ove kartice kada želite da Manager pravi platne liste i vodi saldo za svaku osobu.

## Dodavanje zaposlenika

Otvorite `Employees`, kliknite `New Employee`, popunite obrazac i kliknite `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Štampa se na platnim listama |
| `Code` | Neobavezno: broj zaposlenika |
| `Address` | Štampa se na platnim listama |
| `Email` | Koristi se kada platne liste šaljete emailom |
| `Currency` | Ako se zaposleniku plata isplaćuje u stranoj valuti |
| `Division` | Ako koristite divizije |
| `Control account` | Ako ste napravili prilagođene kontrolne račune za zaposlenike |
| `Inactive` | Sakriva osobu koja je otišla. Njena historija ostaje. Uklonite oznaku ako se vrati |

Ako ste na dan kada ste počeli koristiti Manager zaposleniku dugovali platu, ili je on vama dugovao novac, unesite to u `Settings` → `Starting Balances` → `Employees`. Pogledajte [Početna stanja](/accountants/starting-balances/).

## Saldo zaposlenika

Saldo svakog zaposlenika vodi se na kontu pod nazivom `Employee clearing account`, koji se u vašem bilansu stanja prikazuje u obavezama.

| Šta se dešava | Uticaj na saldo |
|---|---|
| Izdate platnu listu | Povećava se za neto platu: dugujete zaposleniku |
| Isplatite mu platu | Smanjuje se |
| Zaposlenik traži nadoknadu troškova koje je sam platio | Povećava se |
| Date mu avans | Smanjuje se, moguće i ispod nule: zaposlenik duguje vama |

Lista prikazuje saldo i status:

| `Status` | Značenje |
|---|---|
| `Paid` | Saldo je nula |
| `Unpaid` | Dugujete zaposleniku |
| `Paid in advance` | Zaposlenik duguje vama, ili mu je isplaćeno prije platne liste |

Kliknite saldo da vidite platne liste i isplate iz kojih se sastoji.

Dugme `Amount to pay` navodi sve zaposlenike kojima dugujete novac, što je zgodno na dan isplate plata.

## Uobičajeni postupak

1. **Napravite platnu listu** za svakog zaposlenika za obračunski period. Njome se evidentiraju trošak plata i ono što dugujete. Pogledajte [Platne liste](/payroll/payslips/).
2. **Isplatite** svakog zaposlenika. Evidentirajte isplatu s kontom `Employee clearing account` i zaposlenikom u redu.
3. **Uplatite poreznoj upravi** i penzijskim fondovima iznose koje ste odbili.

## Avansi i pozajmice zaposlenicima

Da biste dali avans, evidentirajte isplatu na `Employee clearing account` → zaposlenik. Njegov status postaje `Paid in advance`. Sljedeća platna lista ga smanjuje.

Za dugoročniju pozajmicu koja se vraća mnogo mjeseci možda će vam više odgovarati zaseban prilagođeni kontrolni račun za zaposlenike, nazvan, na primjer, „Pozajmice zaposlenicima“, tako da se pozajmice ne miješaju s platama koje dugujete. Pogledajte [Kontrolni računi](/accountants/control-accounts/).

Drugi način je da pozajmicu držite izvan salda zaposlenika, a rate naplaćujete iz njegove plate:

1. U kontnom planu napravite konto imovine, na primjer „Pozajmice zaposlenicima“.
2. Kada isplatite pozajmicu, evidentirajte isplatu na taj konto.
3. Napravite [stavku platne liste](/payroll/payslips/) vrste odbitak, na primjer „Otplata pozajmice“, s kontom „Pozajmice zaposlenicima“.
4. Dodajte taj odbitak na svaku platnu listu dok se pozajmica ne otplati.

Svaka platna lista tada za isti iznos smanjuje pozajmicu i neto platu zaposlenika. Običan konto vodi jedan zbir za sve zaposlenike, pa ovo odgovara firmi koja prati samo nekoliko pozajmica.

## Izvještaji

| Izvještaj | Šta prikazuje |
|---|---|
| `Employee Summary` | Zbirne iznose platnih lista za svakog zaposlenika u periodu |
| `Employee Statements (Transactions)` | Svaku platnu listu i isplatu za zaposlenika |
| `Payslip Summary` | Zbirne iznose svake stavke platne liste u periodu |
| `Payslip Totals per Item and Employee` | Isto to raščlanjeno po zaposlenicima |
