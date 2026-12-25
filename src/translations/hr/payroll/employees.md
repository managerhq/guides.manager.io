---
title: "Zaposlenici"
description: "Dodajte osobe kojima isplaćujete plaću i shvatite saldo koji Manager vodi za svaku od njih."
sourceHash: "8b2e4ff1237c"
---
Na kartici `Employees` nalaze se osobe kojima obračunavate plaću. Za svaku od njih Manager vodi tekući saldo: koliko im tvrtka duguje ili koliko one duguju tvrtki.

Uključite karticu `Employees` pomoću gumba `Customize`.

## Treba li vam ova kartica?

::: note Tko se smatra zaposlenikom
O tome odlučuju lokalni propisi. Netko tko redovito prima isplate ipak može biti ortak ili obrtnik, čije su isplate [izuzimanja](/assets/capital-accounts/), ili podizvođač, koji je [dobavljač](/purchases/suppliers/). Osobu unesite kao zaposlenika kada je ono što joj isplaćujete plaća.
:::

Ako plaće obračunava servis za obračun plaća ili vaš računovođa i oni vode evidenciju za svaku osobu, kartice `Employees` i `Payslips` možda vam uopće ne trebaju. Umjesto toga svaki obračun plaća evidentirajte kao nekoliko ukupnih iznosa, prema podacima koje dobijete od servisa: isplaćene plaće te uplaćeni porez i ostala davanja. To je jednostavniji izbor ondje gdje su propisi o plaćama složeni ili se često mijenjaju.

Kartice koristite kada želite da Manager izrađuje obračunske liste i vodi saldo za svaku osobu.

## Dodavanje zaposlenika

Otvorite karticu `Employees`, kliknite `New Employee`, ispunite obrazac i kliknite `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Ispisuje se na obračunskim listama |
| `Code` | Neobavezno: broj zaposlenika |
| `Address` | Ispisuje se na obračunskim listama |
| `Email` | Koristi se kada obračunske liste šaljete e-poštom |
| `Currency` | Ako se zaposleniku plaća isplaćuje u stranoj valuti |
| `Division` | Ako koristite odjele |
| `Control account` | Ako ste za zaposlenike otvorili vlastita sintetička konta |
| `Inactive` | Skriva osobu koja je otišla. Njezina povijest ostaje. Uklonite oznaku ako se vrati |

Ako ste na dan kada ste počeli koristiti Manager zaposleniku dugovali plaću ili je on dugovao vama, to unesite u `Settings` → `Starting Balances` → `Employees`. Pogledajte [Početna stanja](/accountants/starting-balances/).

## Saldo zaposlenika

Saldo svakog zaposlenika vodi se na kontu pod nazivom `Employee clearing account`, koji se u bilanci prikazuje među obvezama.

| Što se dogodi | Učinak na saldo |
|---|---|
| Izdate obračunsku listu | Povećava se za neto plaću: vi dugujete zaposleniku |
| Isplatite mu plaću | Smanjuje se |
| Zaposlenik potražuje troškove koje je sam platio | Povećava se |
| Date mu predujam | Smanjuje se, moguće i ispod nule: zaposlenik duguje vama |

Popis prikazuje saldo i status:

| `Status` | Značenje |
|---|---|
| `Paid` | Saldo je nula |
| `Unpaid` | Dugujete zaposleniku |
| `Paid in advance` | Zaposlenik duguje vama ili mu je isplaćeno prije obračunske liste |

Kliknite saldo da biste vidjeli obračunske liste i isplate od kojih se sastoji.

Gumb `Amount to pay` ispisuje sve zaposlenike kojima dugujete novac, što je korisno na dan isplate.

## Uobičajeni postupak

1. **Izradite obračunsku listu** za svakog zaposlenika za obračunsko razdoblje. Njome se knjiže trošak plaće i ono što dugujete. Pogledajte [Obračunske liste](/payroll/payslips/).
2. **Isplatite** svakog zaposlenika. Unesite isplatnicu s kontom `Employee clearing account` i zaposlenikom u retku.
3. **Uplatite poreznoj upravi** i mirovinskim fondovima iznose koje ste obustavili.

## Predujmovi i zajmovi zaposlenicima

Da biste dali predujam, unesite isplatnicu na konto `Employee clearing account` → zaposlenik. Njegov status postaje `Paid in advance`. Sljedeća obračunska lista smanjuje taj iznos.

Za dulji zajam koji se otplaćuje više mjeseci možda će vam više odgovarati zasebni vlastiti sintetički konto za zaposlenike, nazvan primjerice „Zajmovi zaposlenicima”, tako da se zajmovi ne miješaju s plaćama koje dugujete. Pogledajte [Sintetička konta](/accountants/control-accounts/).

Drugi je način da zajam držite izvan salda zaposlenika, a otplate obustavljate od njegove plaće:

1. U kontnom planu otvorite konto imovine, primjerice „Zajmovi zaposlenicima”.
2. Kada isplatite zajam, unesite isplatnicu na taj konto.
3. Otvorite [stavku obračunske liste](/payroll/payslips/) vrste odbitak, primjerice „Otplata zajma”, i kao njezin konto odaberite „Zajmovi zaposlenicima”.
4. Dodajte taj odbitak na svaku obračunsku listu dok zajam ne bude otplaćen.

Svaka obračunska lista tada za isti iznos smanjuje zajam i neto plaću zaposlenika. Običan konto vodi jedan ukupni iznos za sve zaposlenike, pa ovaj način odgovara tvrtki koja treba pratiti tek nekoliko zajmova.

## Izvještaji

| Izvještaj | Što prikazuje |
|---|---|
| `Employee Summary` | Ukupne iznose obračunskih lista za svakog zaposlenika u razdoblju |
| `Employee Statements (Transactions)` | Svaku obračunsku listu i isplatu za zaposlenika |
| `Payslip Summary` | Ukupne iznose svake stavke obračunske liste u razdoblju |
| `Payslip Totals per Item and Employee` | Isto to, raščlanjeno po zaposlenicima |
