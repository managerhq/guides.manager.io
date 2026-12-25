---
title: "Az API és a hozzáférési tokenek"
navTitle: "Az API"
description: "Engedje meg, hogy más szoftverek olvassák és írják a Managerben tárolt adatait. Mire képes az API, hogyan szerezhet hozzáférési tokent, és hol található a referencia."
sourceHash: "c3dd9efe36f1"
---
A Managernek van programozási felülete, vagyis API-ja, amelyen keresztül más szoftverek is dolgozhatnak az Ön adataival: egy webáruház, amely számlákat hoz létre, egy szkript, amely tranzakciókat importál, vagy egy beszámolókészítő eszköz, amely egyenlegeket olvas ki.

Az API-ra csak akkor van szüksége, ha Ön vagy az Önnek dolgozó fejlesztő a Managert valami mással köti össze. A szerveres és a felhős kiadásban a leghasznosabb, mert ezeket más szoftverek a hálózaton keresztül el tudják érni.

## Mire képes

Szinte mindenre, amire az űrlapok:

- Listák és egyes rekordok **olvasása**: ügyfelek, számlák, pénzbevételek, készletcikkek, beállítások.
- Ezek **létrehozása, módosítása és törlése**.
- **Beszámolók** és nézetek **olvasása**.
- **Mellékletek feltöltése.**

Ugyanazokat a szabályokat követi, mint a képernyők. Figyelembe veszi a zárolás dátumát és a felhasználói jogosultságokat, és amit a program a képernyőn elutasítana, azt az API-n keresztül is elutasítja.

## Hozzáférési tokenek

A program hozzáférési tokennel azonosítja magát: ez egy titkos kulcs, amely a felhasználónevet és a jelszót helyettesíti.

1. Nyissa meg a céget, és lépjen a `Settings` → `Access Tokens` pontra.
2. Kattintson a `New Access Token` gombra, és adjon a tokennek olyan nevet, amelyből kiderül, mire szolgál, például „Webáruház”.
3. Nyissa meg a tokent. A képernyőn megjelenik a cím, ahová a kéréseket küldeni kell, valamint a titkos kulcs. A titkos kulcs csak egyszer látható: másolja ki most, és tárolja biztonságos helyen.

Minden programnak adjon saját tokent, így az egyiket visszavonhatja anélkül, hogy a többit érintené. A hozzáférés visszavonásához törölje a tokent.

::: warning Kezelje a tokent úgy, mint egy jelszót
Akinek megvan a titkos kulcs, az olvashatja és módosíthatja az Ön könyvelését. Ne küldje el e-mailben, ne tegye ki weboldalra, és ne töltse fel kódtárba.
:::

## A referencia

A `Access Tokens` képernyőn az `API` gomb megnyitja az Ön saját telepítéséhez tartozó referenciát. Ez minden műveletet felsorol az egyes rekordok mezőivel együtt, abban az OpenAPI formátumban, amelyet a legtöbb fejlesztőeszköz be tud olvasni.

A specifikációk a [www.manager.io](https://www.manager.io/extend/) oldalon is megtalálhatók.

## Hogyan néznek ki a kérések

A kérések szokásos HTTPS-kérések, amelyek JSON-t küldenek és fogadnak. A hozzáférési token titkos kulcsát minden kéréssel el kell küldeni az `X-API-KEY` fejlécben. A rekordokat kulcs azonosítja, és azok a mezők, amelyek más rekordokra hivatkoznak, például a számlán az ügyfél, a hivatkozott rekord kulcsát tartalmazzák.

Vázlatosan:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

A pontos elérési utakat és mezőneveket az Ön verziójához tartozó referenciából vegye: ezeket maga a szoftver állítja elő, ezért mindig naprakészek.

Ha gyorsabban küld kéréseket, mint ahogy a szerver fogadni tudja őket, a szerver 429-es állapotkóddal válaszol, és azt kéri, hogy egy másodperc múlva próbálkozzon újra.

## Tanácsok fejlesztőknek

- **Másolaton fejlesszen.** Importáljon egy biztonsági mentést második cégként, és a fejlesztés idejére arra irányítsa a programját.
- **Előbb nézzen meg egy valódi rekordot.** Hozzon létre egyet a képernyőn, olvassa ki az API-n keresztül, és az eredményt használja mintának ahhoz, amit küld.
- **Nevek és kódok.** Töltse ki az ügyfelek, a cikkek és a könyvelési számlák `Code` mezőjét, ha saját, állandó azonosítóra van szüksége, amely alapján megkeresheti őket.
- **Ne könyveljen közvetlenül a főkönyvbe.** Bizonylatokat hozzon létre: értékesítési számlát, pénzbevételt. A könyvelést a Manager ezekből vezeti le, pontosan úgy, mint a kézzel rögzített bizonylatoknál. Lásd: [Mit könyvelnek az egyes tranzakciók](/reference/postings/).
- **Kötegelt importálás kód nélkül.** Ha egyszeri importálásról van szó, elég lehet a táblázatból végzett `Batch Create` is: lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).

## A bővítmények ugyanezt az API-t használják

A [bővítmény](/customize/extensions/) a Manageren belül megjelenő weboldal, amely a bejelentkezett felhasználó nevében hívja ezt az API-t. Ha a Managert használó embereknek szeretne eszközt készíteni, nem pedig egy másik rendszerrel összekötni a programot, írjon bővítményt.

## Ezek az útmutatók MI-ügynökök számára is elérhetők

Az oldal minden útmutatója egyszerű Markdown formátumban is megjelenik; a tartalomjegyzék a [/llms.txt](/llms.txt) címen, a teljes anyag egyetlen fájlban a [/llms-full.txt](/llms-full.txt) címen érhető el. Az a MI-asszisztens, amely Önnek a Manager használatában segít, vagy integrációt ír, ezeket el tudja olvasni.
