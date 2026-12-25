---
title: "Bankszámlakivonatok importálása"
description: "Töltse le a kivonatfájlt a bankjától, importálja, és alakítsa a sorokat kategorizált pénzbevételekké és kifizetésekké."
sourceHash: "620e975c6a2b"
---
Ahelyett hogy minden pénzbevételt és kifizetést begépelne, letölthet egy fájlt a bankjától, és a Managerrel hozathatja létre őket. Ezután megmondja a Managernek, hogy melyik mire vonatkozott.

## 1. Töltsön le egy fájlt a bankjától

A netbankban keresse az „exportálás” vagy a „tranzakciók letöltése” lehetőséget. Ha választhat, az alábbi formátumok egyikét válassza:

| Formátum | Fájlkiterjesztés | Megjegyzés |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Megbízható |
| QIF | `.qif` | Megbízható |
| MT940 | `.sta`, `.swi`, `.940` | Megbízható |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Megbízható |
| IIF | `.iif` | Megbízható |
| CSV | `.csv` | Akkor működik, ha a fájlban van fejlécsor. Lásd alább |

PDF formátumú kivonat nem importálható.

### Ha CSV-t használ

A CSV-fájl egyszerű táblázat, és minden bank másképp rendezi el a sajátját. A Managernek ezekre van szüksége:

- Egy első sor az oszlopfejlécekkel.
- Egy dátumoszlop, amelynek fejléce például ``Date`` vagy ``Transaction Date``.
- Egy összegoszlop, amelynek fejléce például ``Amount``. Vagy két oszlop: ``Debit`` és ``Credit``.
- Nem kötelezően ``Description``, ``Payee`` és ``Reference``.

Ha a bankja fájljában mások a fejlécek, nyissa meg táblázatkezelőben, nevezze át a fejléceket, és mentse újra CSV-ként.

A CSV-fájlból nem derül ki, hogy a 03/04 április 3-át vagy március 4-ét jelenti-e. A Manager ezt a fájlban szereplő összes dátumból következteti ki. Ha egy fájl csak a hónap első tizenkét napját fedi le, abból nincs mire következtetnie, ezért ilyen fájl importálása után ellenőrizze a dátumokat. CSV-t csak akkor használjon, ha a bankja a többi formátum egyikét sem kínálja.

## 2. Importálás

1. Nyissa meg a `Bank and Cash Accounts` lapot.
2. Kattintson a `Import bank statement` gombra.
3. Válassza ki a bankszámlát és a fájlt. Kattintson a `Next` gombra.
4. A Manager összefoglalót mutat: az előtte és utána érvényes egyenleget, azt, hogy hány tranzakciót fog importálni, és hányat ismert fel már importáltként.
5. Kattintson az `Import` gombra.

Egy számlán belülről is indulhat: kattintson a számla `Cleared balance` összegére, majd a `Import bank statement` gombra. Ilyenkor a számla már ki van választva.

A bejövő pénzből pénzbevétel lesz. A kimenő pénzből kifizetés. Mindegyik könyvelési számla nélkül jön létre, tehát **nem kategorizált**.

Mindegyik a kivonatról kapja a dátumot, a leírást és a hivatkozást, és a saját dátumán rendezett. Az, hogy ki fizetett, vagy kinek fizettek, üresen marad, mert a kivonatból nem derül ki, hogy egy név ügyfelet, beszállítót vagy egyiket sem jelöli. A `Paid by` vagy a `Payee` mezőt banki szabállyal vagy a tranzakció szerkesztésével töltheti ki.

### Az egymást átfedő kivonatok nem okoznak gondot

Ha a fájl egy sorának dátuma és összege megegyezik egy olyan rendezett tranzakcióéval, amely már szerepel azon a bankszámlán, a Manager már importáltnak tekinti, és kihagyja. Így akár minden héten letöltheti „az utolsó 30 napot” anélkül, hogy tételek megkettőződnének.

Ugyanez a vizsgálat ritkán olyan sort is kihagyhat, amely nem ismétlődés. Ha ugyanazon a napon két különböző, azonos összegű tranzakció teljesült, és az egyiket Ön korábban kézzel már bevitte, a Manager nem tudja eldönteni, hogy a fájl sorai a kettő közül melyiknek felelnek meg. Mielőtt az `Import` gombra kattint, ellenőrizze a már importáltként felismert tranzakciók számát, utána pedig vesse össze a `Cleared balance` összegét a kivonattal.

### Zárolás dátuma

Azok a sorok, amelyeknek a dátuma a [zárolás dátumára](/accountants/lock-date/) vagy az elé esik, kimaradnak.

## 3. Kategorizálás

Importálás után a `Bank and Cash Accounts` lapon darabszámok jelennek meg a `Uncategorized Receipts` és a `Uncategorized Payments` oszlopban. Amíg nem foglalkozik velük, az összegük a `Suspense` nevű számlán áll.

Kattintson egy darabszámra. A Manager felsorolja az adott számla nem kategorizált tranzakcióit.

Minden sornál három eset lehetséges:

| Helyzet | Mi a teendő |
|---|---|
| Illeszkedik rá egy banki szabály | A Manager megmutatja a szabály által javasolt könyvelési számlát. Jelölje be a sort |
| Egy szabály sem illeszkedik, és ilyen tranzakció még lesz | Hozzon létre szabályt a sorból. A sor leírása már ki van benne töltve. Lásd [Banki szabályok](/banking/bank-rules/) |
| Egyszeri tétel | Nyissa meg a tranzakciót a `Edit` gombbal, és válassza ki a könyvelési számlát |

Ha bejelölte azokat a sorokat, amelyeknél helyes a javaslat, kattintson a `Batch Update` gombra. A Manager a javasolt könyvelési számlákat egyszerre alkalmazza mindegyikre.

Ismételje meg a kifizetéseknél is.

## 4. A különleges sorok kezelése

Néhány sor nem egyszerű bevétel vagy költség.

| Sor a kivonaton | Hogyan kategorizálja |
|---|---|
| Egy ügyfél kifizet egy számlát | `Accounts receivable` → az ügyfél. A számlát hagyja automatikuson, vagy válassza ki |
| Ön kifizeti egy beszállító számláját | `Accounts payable` → a beszállító |
| Átutalás egy másik saját számlájára vagy arról | `Inter Account Transfers`. Lásd [Számlák közötti átutalások](/banking/transfers/) |
| Kifizetett bérek | `Employee clearing account` → az alkalmazott |
| A tulajdonos pénzkivétele vagy befizetése | `Capital Accounts` → a tulajdonos |
| Egyetlen jóváírás, amely több számlát fedez | Szerkessze a pénzbevételt, és vegyen fel számlánként egy sort |

::: warning Ne rögzítse kétszer
Ha egy ügyfél befizetéséről már kézzel bevitt egy pénzbevételt, és ugyanez a befizetés később más dátummal egy importban is megérkezik, kétszer fog szerepelni. Egy adott számlánál vagy kézzel vigye be a fizetéseket, vagy az importra hagyatkozzon. Ha mindkettőt csinálja, ügyeljen arra, hogy a kézzel bevitt tétel rendezési dátuma és összege egyezzen a kivonattal, így a Manager már importáltként ismeri fel a sort.
:::

::: tip Az importálás a gépelést spórolja meg, nem az ellenőrzést
Olvassa át, mi került be az importtal, és hogyan lett kategorizálva. Egy szabály olyan tranzakcióra is illeszkedhet, amelyre a megírásakor nem gondolt.
:::

## 5. Az egyenleg ellenőrzése

Kategorizálás után vesse össze a számla `Cleared balance` összegét a bankszámlakivonat záróegyenlegével. Egyezniük kell. Ezután rögzítse ezt hivatalosan is egy [banki egyeztetéssel](/banking/reconciliation/).

## Importálás visszavonása

Ha rossz fájlt importált, vagy rossz számlára importált, nyissa meg a cég jobb felső sarkában az `History` menüpontot, és onnan vonja vissza az importálást. Vagy a `Receipts` és a `Payments` lapon a `Batch Delete` gombbal távolítsa el az importálással létrejött tranzakciókat.
