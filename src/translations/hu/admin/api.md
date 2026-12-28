---
title: "Az API és a hozzáférési tokenek"
navTitle: "Az API"
description: "Engedje meg, hogy más szoftverek olvassák és írják a Managerben tárolt adatait. Mire képes az API, hogyan jelentkezik be egy program, és hol található a referencia."
sourceHash: "71ce3c43e84a"
---
A Managernek van programozási felülete, vagyis API-ja, amelyen keresztül más szoftverek is dolgozhatnak az Ön adataival: egy webáruház, amely számlákat hoz létre, egy szkript, amely tranzakciókat importál, vagy egy beszámolókészítő eszköz, amely egyenlegeket olvas ki.

Az API-ra csak akkor van szüksége, ha Ön vagy az Önnek dolgozó fejlesztő a Managert valami mással köti össze. A szerveres és a felhős kiadásban a leghasznosabb, mert ezeket más szoftverek a hálózaton keresztül el tudják érni.

## Mire képes

Szinte mindenre, amire az űrlapok:

- Listák és egyes rekordok **olvasása**: ügyfelek, számlák, pénzbevételek, készletcikkek, beállítások.
- Ezek **létrehozása, módosítása és törlése**.
- **Beszámolók** és nézetek **olvasása**.
- **Mellékletek feltöltése.**

A felhasználóként bejelentkezett program azt teheti meg, ami az adott felhasználónak engedélyezett: az a felhasználó, aki a képernyőn nem törölhet pénzbevételeket, az API-n keresztül sem törölheti őket.

A zárolás dátuma más. Ezt a képernyőn megjelenő űrlapok ellenőrzik, nem az API, ezért egy program a zárolt időszakba is írhat. Ha ez fontos Önnek, építse be ezt az ellenőrzést a programjába.

## Hogyan néznek ki a kérések

A kérések szokásos HTTPS-kérések, amelyek JSON-t küldenek és fogadnak. A rekordokat kulcs azonosítja, és azok a mezők, amelyek más rekordokra hivatkoznak, például a számlán az ügyfél, a hivatkozott rekord kulcsát tartalmazzák.

Vázlatosan:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Bejelentkezés.** A szerveres és a felhős kiadásban minden kéréssel küldje el egy Manager-felhasználó felhasználónevét és jelszavát, HTTP Basic hitelesítéssel. Hozzon létre egy felhasználót a program számára, és csak a szükséges hozzáférést adja meg neki. Az asztali kiadásban nincsenek felhasználók, és nincs szükség bejelentkezésre.
- **A cég kiválasztása.** Adja meg a cég nevét a ``business`` lekérdezési paraméterben vagy a ``Manager-Business`` fejlécben. A ``GET /api4/businesses`` felsorolja a cégeket, és nem igényli cég megadását.

Ha gyorsabban küld kéréseket, mint ahogy a szerver fogadni tudja őket, a szerver 429-es állapotkóddal válaszol, és azt kéri, hogy egy másodperc múlva próbálkozzon újra.

## A referencia

Minden műveletnek saját specifikációja van, amely felsorolja az egyes rekordok mezőit, abban az OpenAPI formátumban, amelyet a legtöbb fejlesztőeszköz be tud olvasni. A specifikációk a [www.manager.io](https://www.manager.io/extend/) oldalon találhatók meg.

Az Ön saját telepítése ugyanezeket a specifikációkat szolgáltatja az Ön által használt verzióhoz, a ``/openapi/<operation>.json`` címen. A pontos elérési utakat és mezőneveket ezekből vegye: maga a szoftver állítja elő őket, ezért mindig naprakészek.

## Hozzáférési tokenek

A hozzáférési token a programok bejelentkezésének régebbi módja: egy titkos kulcs, amely egyetlen céghez tartozik, és a felhasználónevet és a jelszót helyettesíti. A jelenlegi API, a ``/api4`` címen, nem fogad el hozzáférési tokeneket. Új fejlesztéshez használjon felhasználónevet és jelszót.

Ha van olyan programja, amely már tokent használ:

1. Nyissa meg a céget, és lépjen a `Settings` → `Access Tokens` pontra.
2. Kattintson a `New Access Token` gombra, és adjon a tokennek olyan nevet, amelyből kiderül, mire szolgál, például „Webáruház”.
3. Nyissa meg a tokent. A képernyőn megjelenik a cím, ahová a kéréseket küldeni kell, valamint a titkos kulcs. A titkos kulcs csak egyszer látható: másolja ki most, és tárolja biztonságos helyen.

Minden programnak adjon saját tokent, így az egyiket visszavonhatja anélkül, hogy a többit érintené. A hozzáférés visszavonásához törölje a tokent.

::: warning Kezelje a tokent úgy, mint egy jelszót
Akinek megvan a titkos kulcs, az olvashatja és módosíthatja az Ön könyvelését. Ne küldje el e-mailben, ne tegye ki weboldalra, és ne töltse fel kódtárba. Ugyanez vonatkozik annak a felhasználónak a jelszavára is, akit egy program számára hozott létre.
:::

## Tanácsok fejlesztőknek

- **Másolaton fejlesszen.** Importáljon egy biztonsági mentést második cégként, és a fejlesztés idejére arra irányítsa a programját.
- **Előbb nézzen meg egy valódi rekordot.** Hozzon létre egyet a képernyőn, olvassa ki az API-n keresztül, és az eredményt használja mintának ahhoz, amit küld.
- **Nevek és kódok.** Töltse ki az ügyfelek, a cikkek és a könyvelési számlák `Code` mezőjét, ha saját, állandó azonosítóra van szüksége, amely alapján megkeresheti őket.
- **Ne könyveljen közvetlenül a főkönyvbe.** Bizonylatokat hozzon létre: értékesítési számlát, pénzbevételt. A könyvelést a Manager ezekből vezeti le, pontosan úgy, mint a kézzel rögzített bizonylatoknál. Lásd: [Mit könyvelnek az egyes tranzakciók](/reference/postings/).
- **Kötegelt importálás kód nélkül.** Ha egyszeri importálásról van szó, elég lehet a táblázatból végzett `Batch Create` is: lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).

## A bővítmények ugyanezt az API-t használják

A [bővítmény](/customize/extensions/) a Manageren belül megjelenő weboldal, amely a bejelentkezett felhasználó nevében hívja a ``/api4`` API-t. Ha a Managert használó embereknek szeretne eszközt készíteni, nem pedig egy másik rendszerrel összekötni a programot, írjon bővítményt.

## Ezek az útmutatók MI-ügynökök számára is elérhetők

Az oldal minden útmutatója egyszerű Markdown formátumban is megjelenik; a tartalomjegyzék a [/llms.txt](/llms.txt) címen, a teljes anyag egyetlen fájlban a [/llms-full.txt](/llms-full.txt) címen érhető el. Az a MI-asszisztens, amely Önnek a Manager használatában segít, vagy integrációt ír, ezeket el tudja olvasni.
