---
title: "Előzmények, frissítések és karbantartás"
navTitle: "Előzmények és frissítések"
description: "Nézze meg, ki mit és mikor módosított, tartsa naprakészen a Managert, és ismerje meg a verziószámokat."
sourceHash: "0a3f02673854"
---
## Előzmények

A Manager a cégben végzett minden változtatást rögzít: minden létrehozott, módosított vagy törölt rekordot.

Nyissa meg a céget, és kattintson a jobb felső sarokban a `History` gombra. Ehhez teljes hozzáférés kell a céghez.

| Oszlop | Mit mutat |
|---|---|
| `Timestamp` | Mikor |
| `User` | Ki. Az asztali kiadásban egyetlen felhasználó van |
| `Description` | Melyik rekord |
| `Action` | Létrehozás, módosítás vagy törlés |

Szűrhet felhasználóra, a rekord típusára vagy a műveletre. Egy sorban a `View` gombra kattintva láthatja a rekord értékeit a változtatás előtt és után; a régi értékek át vannak húzva.

Ha csak egyetlen rekord előzményeit szeretné látni, nyissa meg a rekordot a `View` gombbal, és kattintson a képernyő alján a kis `History` gombra. Így keresgélés nélkül kap választ arra, hogy „mikor készült ez a számla, és ki módosította azóta?”.

Az e-mail elküldése nem változtat a könyvelésen, ezért nem szerepel a `History` listában. Az elküldött e-maileknek saját listájuk van: lásd lejjebb.

Mire jó:

- **Valami megváltozott, és nem tudja, miért.** Keresse meg a rekordot a `History` listában, és nézze meg, ki módosította, és mi volt benne előtte.
- **Valamit töröltek.** A `History` megmutatja, mit tartalmazott, így újra rögzítheti.
- **Egy változtatást vissza kell csinálni.** Az előzményoldal alján található `Undo` gomb az ott látható változtatásokat visszaállítja a korábbi értékekre. Ha egy művelet több rekordot módosított, ezek együtt állnak vissza. Magát a visszavonást nem lehet visszavonni, ezért előbb olvassa el, mit sorol fel az oldal.
- **Ellenőrzés.** A tulajdonos vagy a könyvelő átfuthatja, mit rögzítettek azóta, hogy utoljára belenézett.

::: warning Visszavonás előtt
- A `Undo` nem csak a legutóbbi változtatásra használható. A lista bármelyik bejegyzését visszavonhatja, tetszőleges sorrendben.
- Csak akkor működik, ha a rekord még mindig olyan állapotban van, ahogyan az adott változtatás hagyta. Ha a rekordot azóta újra módosították, nem történik semmi: előbb a későbbi változtatást vonja vissza, vagy szerkessze a rekordot kézzel.
- A visszavont bejegyzés eltűnik a `History` listából.
- A rekordok hivatkoznak egymásra. Ha például egy befektetett eszköz létrehozását vonja vissza, az hatással van arra a beszerzési számlára, amellyel az eszközt megvásárolták. Ha a visszaállítandó rekordtól más rekordok is függenek, előbb készítsen [biztonsági mentést](/admin/backup/).
:::

Az előzmények a cég fájljának részét képezik, tehát a biztonsági mentésekkel együtt utaznak.

## E-mailek és mellékletek

A `History` gomb mellett:

- A `Emails` felsorolja a cégből küldött összes e-mailt az állapotával együtt.
- A `Attachments` felsorolja a rekordokhoz csatolt összes fájlt, amint legalább egy van belőlük.

## A Manager frissítése

A Managert folyamatosan fejlesztik, és gyakran jelenik meg új verzió. Nincs szüksége mindegyikre. Frissítsen akkor, amikor egy kiadásban olyasmi van, amire szüksége van, vagy egy-két havonta, hogy naprakész maradjon.

### Verziószámok

A verziószám egy dátumból és egy buildszámból áll: a `26.5.15.3605` a 2026. május 15-én kiadott verzió. A kiadások listája, az egyes kiadások változásaival együtt, a [www.manager.io/releases](https://www.manager.io/releases/) oldalon található.

Az éppen futó verzió szürke betűkkel minden képernyő alján látható. Az asztali kiadásban a `Help` → `About` menüpont alatt is megtalálja. Adja meg, amikor segítséget kér.

### Asztali kiadás

1. Készítsen [biztonsági mentést](/admin/backup/) minden cégről.
2. Töltse le az aktuális verziót a [www.manager.io/download](https://www.manager.io/download/) oldalról.
3. Telepítse rá a régire. Előtte semmit ne távolítson el. macOS-en húzza az új Managert az Alkalmazások mappába, és hagyja, hogy lecserélje a régi példányt.

A telepítés nem nyúl az adataihoz. A program minden céget automatikusan naprakész állapotba hoz, amikor Ön először megnyitja.

### Szerveres kiadás

Lásd: [Szerveres kiadás](/admin/server-edition/).

### Felhős kiadás

Mindig a legújabb verziót futtatja. Nincs vele teendő.

::: warning Nincs visszaút
Ha egy céget egyszer megnyitott egy újabb verzió, régebbi verzió már nem nyitja meg. Ez akkor számít, amikor két számítógép is érintett: ha a könyvelője frissít, majd visszaküldi a cégét, Önnek is frissítenie kell, mielőtt importálni tudná. A felhős kiadás mindig a legújabb verzión fut, ezért frissítse az asztali kiadását, mielőtt a felhőből származó mentést importál.

Ha valaha vissza kell térnie egy régebbi verzióhoz, ennek egyetlen módja egy olyan mentés visszaállítása, amely a frissítés előtt készült.
:::

## Nyelv és megjelenés

- A felső sávon található nyelvválasztó a Manager képernyőinek nyelvét változtatja meg az Ön számára. Nem változtat az adatain, sem azon, ami a saját szavaival kerül nyomtatásba. A Manager mintegy hetven nyelven érhető el.
- A sötét mód kapcsolója mellette található.

### Mit fordít le a nyelvváltás, és mit nem

A Manager a saját szavait fordítja le: a lapok nevét, a mezőfeliratokat, a gombokat, a beszámolók címét és a beépített számlák nevét. Azt, amit Ön írt be, nem fordítja le: az Ön által létrehozott számlákat és csoportokat, a cikkneveket, a leírásokat, az egyéni mezők nevét, a lábléceket.

A nyomtatott bizonylatok beépített feliratai azt a nyelvet követik, amelyen Ön abban a pillanatban dolgozik. Ha az egyik ügyfelének francia nyelvű számlát szeretne készíteni, váltson franciára, nyissa meg a számlát, nyomtassa ki vagy küldje el e-mailben, majd váltson vissza.

Ha két nyelven dolgozik:

- A saját számláit nevezze el mindkét nyelven, például „Donaciones | Donations”. A beépített számlákat a program lefordítja Ön helyett.
- A leírásokat, a fizetési feltételeket és a lábléceket azon a nyelven írja, amelyet a bizonylat olvasója ért.
- Váltogasson a nyelvek között, és nézze meg a bizonylatait mindkét nyelven, mielőtt bármelyiket elküldené.

Arab, dhivehi, héber, kurd, pastu, perzsa vagy urdu nyelv esetén az egész képernyő és a bizonylatok is jobbról balra futnak.

## Lemezterület felszabadítása

A `Businesses` képernyőn minden cégnél látható a fájl mérete. A méretre kattintva jut el a `Vacuum` művelethez, amely újraépíti a fájlt, és felszabadítja a törölt rekordok után maradt helyet. Ritkán van rá szükség.

## Zárolás dátuma

Ha meg akarja akadályozni, hogy a lezárt időszakokat módosítsák, lásd: [Zárolás dátuma](/accountants/lock-date/).
