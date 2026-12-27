---
title: "Beszállítók"
description: "Vegye fel azokat a vállalkozásokat, amelyektől halasztott fizetéssel vásárol, és kövesse nyomon, mennyivel tartozik nekik."
sourceHash: "d66bb6988759"
---
A Managerben beszállító az, aki olyan számlákat küld Önnek, amelyeket csak később fizet ki. Ahhoz, amit a helyszínen azonnal kifizet, nincs szükség beszállítói rekordra: rögzítsen egy [kifizetést](/banking/receipts-and-payments/), és írja be a nevet.

A `Suppliers` lapot a `Customize` segítségével kapcsolhatja be.

## Beszállító felvétele

Nyissa meg a `Suppliers` lapot, kattintson a `New Supplier` gombra, töltse ki az űrlapot, majd kattintson a `Create` gombra.

| Mező | Mire való |
|---|---|
| `Name` | A beszállító neve |
| `Code` | Nem kötelező. A név helyett ezt is beírhatja |
| `Credit limit` | Legfeljebb ennyivel tartozhat a beszállítónak. A Manager megmutatja, mennyi maradt belőle |
| `Currency` | Akkor látszik, ha használ külföldi pénznemeket. A beszállító megrendelései, számlái és terhelési értesítői ekkor ebben a pénznemben készülnek |
| `Address` | Rákerül a nyomtatott beszerzési megrendelésekre |
| `Email` | Erre a címre megy a beszerzési megrendelés, ha e-mailben küldi el |
| `Division` | Akkor látszik, ha használ részlegeket |
| `Control account` | Akkor látszik, ha egyéni ellenőrzőszámlákat hozott létre a beszállítókhoz |
| `Inactive` | Elrejti a beszállítót a listákból |

Az a beszállító, amelyhez már tartoznak tranzakciók, nem törölhető, mert a tranzakciók beszállító nélkül maradnának. Jelölje be helyette az `Inactive` négyzetet. Az inaktív beszállítók a `Suppliers` lista alján maradnak, halványan megjelenítve; ott szerkesztheti őket, és a jelölést újra törölheti.

A `Code` mező nem csak a gyors adatbevitelt segíti: megkülönböztet két azonos nevű beszállítót, vagy egyazon cég két megrendelő osztályát, amelyeket külön beszállítóként vett fel. Ha bármi mást szeretne feljegyezni a beszállítóról, például a kapcsolattartó nevét, vegyen fel egy [egyéni mezőt](/customize/custom-fields/).

## A lista olvasása

| Oszlop | Jelentése |
|---|---|
| `Accounts payable` | Amennyivel most tartozik a beszállítónak, a beszállító pénznemében. Kattintson rá a tranzakciók megtekintéséhez |
| `Status` | `Paid`, ha az egyenleg nulla; `Unpaid`, ha Ön tartozik a beszállítónak; `Overpaid`, ha a beszállító tartozik Önnek |
| `Available credit` | A `Credit limit` és az `Accounts payable` különbsége |
| `Qty to receive` | A beszállító által már kiszámlázott, de még meg nem érkezett áru |
| `Qty awaiting invoice` | Már megérkezett, de a beszállító által még ki nem számlázott áru |
| `Withholding tax payable` | A beszállítónak teljesített kifizetésekből levont adó, amellyel még tartozik az adóhatóságnak |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Hány darab van az egyes bizonylatokból. Kattintson a számra a megtekintésükhöz |

Az `Accounts payable` oszlop összege megegyezik a mérleg `Accounts payable` sorával.

## Egyenlegközlők és korosítás

| Beszámoló | Mit mutat |
|---|---|
| `Aged Payables` | A kifizetetlen beszállítói számlák aszerint, hogy mennyi ideje jártak le. A kifizetések tervezéséhez használja |
| `Supplier Summary` | Beszállítónként a nyitóegyenleg, a kiszámlázott és a kifizetett összeg, valamint a záróegyenleg egy adott időszakban |
| `Supplier Statements (Unpaid Invoices)` | Egy beszállító kifizetetlen számlái |
| `Supplier Statements (Transactions)` | Minden, ami egy időszakban egy beszállítóval történt; ezt vetheti össze a beszállítótól kapott egyenlegközlővel |

A beszállítói egyenlegközlők (a Manager magyar felületén „beszállítói nyilatkozatok”) saját használatra készülnek. A beszállítónak ritkán küldik el őket.

A `Supplier Statements (Transactions)` beszámolóban a tartozik és a követel oldal az Ön tartozásának nézőpontját követi: a számla a követel oldalra kerül, mert növeli a tartozást, a kifizetés pedig a tartozik oldalra.

Az egyenlegközlőn csak az szerepel, ami az `Accounts payable` számlán ment keresztül. Az a számla, amelyet egyszerű kifizetéssel, közvetlenül egy költségszámlára könyvelve egyenlített ki, nincs rajta, még akkor sem, ha a `Payee` mezőben a beszállítót választotta.

## Amikor egyáltalán nincs szükség beszállítókra

Ha minden számlát azonnal kifizet, amint megérkezik, kihagyhatja a `Suppliers` és a `Purchase Invoices` lapot, és minden számlát egy költségszámlára könyvelt kifizetésként rögzíthet. Azt ilyenkor nem látja, hogy mennyivel tartozik, de hát soha nem is tartozik sokáig.

A két módszert vegyítheti is: beszerzési számlák azoknál a beszállítóknál, akik halasztott fizetést adnak, egyszerű kifizetések a boltnál, a közüzemi szolgáltatóknál és mindennél, amit kártyával vásárol. Tartsa észben, hogy az egyszerű kifizetés nem használja fel a beszállítónál lévő előlegét vagy jóváírását, és nem jelenik meg a beszállító előzményeiben sem. Ehhez rögzítsen beszerzési számlát, és azt fizesse ki.

Akkor használjon beszállítókat és beszerzési számlákat, ha:

- a számlákat a beérkezésük után valamennyi idővel fizeti ki,
- azt szeretné, hogy a költségek abban a hónapban jelenjenek meg, amelyikhez tartoznak, ne abban, amelyikben fizet,
- halasztott fizetéssel vásárol készletet, vagy
- szüksége van egy listára arról, hogy mennyivel tartozik.
