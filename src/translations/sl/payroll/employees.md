---
title: "Zaposleni"
description: "Dodajte ljudi, ki jim izplačujete plačo, in spoznajte saldo, ki ga Manager vodi za vsakega od njih."
sourceHash: "8b2e4ff1237c"
---
Na zavihku `Employees` so ljudje, ki jim obračunavate plačo. Za vsakega Manager vodi tekoči saldo: koliko jim podjetje dolguje ali koliko oni dolgujejo podjetju.

Zavihek `Employees` vklopite z gumbom `Customize`.

## Ali ta zavihek potrebujete?

::: note Kdo šteje za zaposlenega
O tem odloča lokalna zakonodaja. Nekdo, ki redno prejema plačilo, je lahko vseeno družbenik ali samostojni podjetnik, čigar plačilo je [umik kapitala](/assets/capital-accounts/), ali podizvajalec, ki je [dobavitelj](/purchases/suppliers/). Osebo vnesite kot zaposlenega, kadar je to, kar ji plačujete, plača.
:::

Če plače obračunava zunanji izvajalec obračuna plač ali vaš računovodja in vodi evidence za vsako osebo, zavihkov `Employees` in `Payslips` morda sploh ne potrebujete. Namesto tega vsak obračun plač zabeležite kot nekaj skupnih zneskov iz podatkov, ki vam jih da izvajalec: izplačane plače ter davek in drugi odvedeni zneski. To je preprostejša izbira tam, kjer so pravila o obračunu plač zapletena ali se pogosto spreminjajo.

Zavihka uporabljajte, kadar želite, da Manager izdela plačilne liste in vodi saldo za vsako osebo.

## Dodajte zaposlenega

Odprite `Employees`, kliknite `New Employee`, izpolnite obrazec in kliknite `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Natisne se na plačilnih listah |
| `Code` | Neobvezno: številka zaposlenega |
| `Address` | Natisne se na plačilnih listah |
| `Email` | Uporabi se, ko plačilne liste pošiljate po elektronski pošti |
| `Currency` | Če zaposleni prejema plačo v tuji valuti |
| `Division` | Če uporabljate oddelke |
| `Control account` | Če ste za zaposlene ustvarili lastne nadzorne konte |
| `Inactive` | Skrije osebo, ki je odšla. Njena zgodovina ostane. Če se vrne, oznako odstranite |

Če ste na dan, ko ste začeli uporabljati Manager, zaposlenemu dolgovali plačo ali je on dolgoval denar vam, to vnesite pod `Settings` → `Starting Balances` → `Employees`. Glejte [Otvoritveni saldi](/accountants/starting-balances/).

## Saldo zaposlenega

Saldo vsakega zaposlenega je na kontu z imenom `Employee clearing account`, ki je v vaši bilanci stanja prikazan med obveznostmi.

| Kaj se zgodi | Učinek na saldo |
|---|---|
| Izdate plačilno listo | Poveča se za neto plačo: dolgujete mu |
| Izplačate mu plačo | Zmanjša se |
| Uveljavlja stroške, ki jih je plačal sam | Poveča se |
| Daste mu akontacijo | Zmanjša se, lahko tudi pod nič: on dolguje vam |

Seznam prikazuje saldo in status:

| `Status` | Pomen |
|---|---|
| `Paid` | Saldo je nič |
| `Unpaid` | Zaposlenemu dolgujete |
| `Paid in advance` | Zaposleni dolguje vam ali pa je prejel plačilo pred plačilno listo |

Kliknite saldo, da vidite plačilne liste in plačila, iz katerih je sestavljen.

Gumb `Amount to pay` navede vse zaposlene, ki jim dolgujete denar, kar pride prav na dan izplačila plač.

## Običajni postopek

1. **Ustvarite plačilno listo** za vsakega zaposlenega za plačilno obdobje. S tem se zabeležita strošek plače in to, kar dolgujete. Glejte [Plačilne liste](/payroll/payslips/).
2. **Izplačajte** vsakega zaposlenega. Zabeležite plačilo, pri katerem sta v vrstici konto `Employee clearing account` in zaposleni.
3. **Plačajte davčnemu organu** in pokojninskim skladom zneske, ki ste jih odtegnili.

## Akontacije in posojila zaposlenim

Akontacijo daste tako, da zabeležite plačilo na konto `Employee clearing account` → zaposleni. Njegov status postane `Paid in advance`. Naslednja plačilna lista ga zmanjša.

Za dolgoročnejše posojilo, ki se odplačuje več mesecev, je morda primernejši ločen lasten nadzorni konto za zaposlene, imenovan na primer »Posojila zaposlenim«, da se posojila ne mešajo z dolgovanimi plačami. Glejte [Nadzorni konti](/accountants/control-accounts/).

Druga možnost je, da posojila ne vodite v saldu zaposlenega, odplačila pa mu odtegujete od plače:

1. V kontnem načrtu ustvarite konto sredstev, na primer »Posojila zaposlenim«.
2. Ko posojilo izročite, zabeležite plačilo na ta konto.
3. Ustvarite [postavko plačilne liste](/payroll/payslips/) vrste odtegljaj, na primer »Odplačilo posojila«, s kontom »Posojila zaposlenim«.
4. Odtegljaj dodajajte na vsako plačilno listo, dokler posojilo ni odplačano.

Vsaka plačilna lista nato zmanjša posojilo in neto plačo zaposlenega za enak znesek. Navaden konto vodi en skupni znesek za vse zaposlene, zato je to primerno za podjetje, ki mora spremljati le nekaj posojil.

## Poročila

| Poročilo | Kaj prikazuje |
|---|---|
| `Employee Summary` | Vsote plačilnih list za vsakega zaposlenega v obdobju |
| `Employee Statements (Transactions)` | Vse plačilne liste in plačila za zaposlenega |
| `Payslip Summary` | Vsote posamezne postavke plačilne liste v obdobju |
| `Payslip Totals per Item and Employee` | Enako, razčlenjeno po zaposlenih |
