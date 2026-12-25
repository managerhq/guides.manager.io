---
title: "Cég áthelyezése, és hol vannak az adatai"
navTitle: "Cég áthelyezése"
description: "Hol tárolja a Manager az adatait, hogyan helyezhet át egy céget másik számítógépre vagy másik kiadásba, és hogyan oszthatja meg a könyvelőjével."
sourceHash: "5a6219c20207"
---
## Hol vannak az adatai

Minden cég egyetlen `.manager` kiterjesztésű fájl, amely a cég nevét viseli. Minden kiadás ugyanazt a formátumot használja.

Az asztali és a szerveres kiadásban a fájlok egy **adatmappában** vannak. Ez alapértelmezés szerint a Dokumentumok mappában található `Manager.io` nevű mappa.

| Az adatmappában | Mit tartalmaz |
|---|---|
| ``Businesses`` | Cégenként egy `.manager` fájl |
| ``Blobs``, ``Packs`` | A mellékletek tartalma |
| ``Trash`` | Az eltávolított cégek |
| ``Users`` | Felhasználói fiókok (szerveres kiadás) |

A `Businesses` képernyő minden megnyitáskor azokat a `.manager` fájlokat sorolja fel, amelyeket a ``Businesses`` mappában talál. Magában a programban semmi sem tárolódik a könyveléséből.

A korábbi verziókból származó telepítések az adataikat ehelyett a rendszer alkalmazásadat-mappájában tarthatják. A Manager továbbra is azt a mappát használja, ha ott találja meg a cégeit.

### Az adatmappa megváltoztatása (asztali kiadás)

Használja a menüt: `File` → `Change Data Folder...`. Válassza ki a mappát, és indítsa újra a Managert. A `File` → `Reset Data Folder` visszaáll az alapértelmezett mappára.

A mappa megváltoztatása nem helyezi át a fájljait. A régi mappa tartalmát Önnek kell átmásolnia az újba, miközben a Manager be van zárva.

Miért érdemes megváltoztatni: hogy az adatai másik meghajtóra vagy egy felhőalapú tárhely által szinkronizált mappába kerüljenek.

::: warning Egyszerre csak egy számítógépen
Az adatmappa szinkronizálásával másolata lesz máshol is. Ettől a Manager még nem lesz többfelhasználós. Soha ne nyissa meg ugyanazt a céget egyszerre két számítógépen: ütköző másolatok keletkeznek. Ha többen dolgoznának egyszerre, használja a szerveres vagy a felhős kiadást.
:::

## Cég áthelyezése másik számítógépre

1. A régi számítógépen: nyissa meg a céget, kattintson a `Backup` gombra, jelölje be a `Attachments` négyzetet, ha használ mellékleteket, és mentse el a fájlt.
2. Juttassa el a fájlt az új számítógépre.
3. Az új számítógépen: telepítse a Managert, majd válassza a `Add Business` → `Import Business` pontot, és válassza ki a fájlt.

Ez Windows, macOS és Linux között is működik.

Az új számítógépen a Managernek azonos vagy újabb verziójúnak kell lennie. Ha nem biztos benne, előbb telepítse oda a legújabb verziót.

## Áthelyezés kiadások között

Ugyanez a két lépés bármelyik irányban áthelyezi a céget az asztali, a szerveres és a felhős kiadás között:

1. `Backup` ott, ahol a cég most van.
2. `Add Business` → `Import Business` ott, ahová kerülnie kell.

| Honnan → hová | Megjegyzések |
|---|---|
| Asztali → felhős vagy szerveres | Utána vegye fel a csapata tagjait felhasználóként. Az asztali példányt ne használja tovább, vagy távolítsa el, hogy senki se rögzítsen adatot rossz helyre |
| Felhős vagy szerveres → asztali | A felhasználói fiókok nem részei a cég fájljának, és az asztali kiadásban nincs bejelentkezés |
| Szerveres → felhős, vagy egyik szerver → másik | A felhasználói fiókok nem utaznak a céggel: hozza létre őket újra. Az egyes felhasználónevekhez beállított jogosultságokat a cég tárolja, így újra érvénybe lépnek, amint egy azonos felhasználónevű felhasználó megkapja a céget |

## Együttműködés a könyvelőjével

| Felállás | Hogyan |
|---|---|
| Mindketten az asztali kiadást használják | Küldjön egy biztonsági mentést. A könyvelője importálja, dolgozik rajta, majd visszaküld egy mentést, amelyet Ön importál. **Ez alatt az idő alatt csak egyikük rögzíthet adatot**, mert a két másolatot nem lehet egyesíteni |
| Ön a felhős vagy a szerveres kiadást használja | Vegye fel a könyvelőjét felhasználóként. Mindketten ugyanabban a cégben dolgoznak, akár egyszerre is |
| A könyvelőjének csak bele kell néznie | Küldjön egy biztonsági mentést. A könyvelő importálja, átnézi, és elküldi Önnek az elvégzendő módosítások listáját |

Ha a Managert ismerő könyvelőt keres, nézze meg a [www.manager.io](https://www.manager.io/accountants/) oldalon található névjegyzéket.

## Cég másolása

Ha valami kockázatosat szeretne kipróbálni, vagy új céget indítana egy meglévő beállításaival:

1. Készítsen biztonsági mentést.
2. Importálja. Második cégként érkezik meg, a neve után egy számmal.
3. Nevezze át: nyissa meg, és kattintson a felül látható név melletti `Rename` gombra.

A `Extensions` alatt olyan eszköz is van, amely a beállításokat tranzakciók nélkül másolja át egyik cégből a másikba.

## Cég átnevezése

Nyissa meg a céget, és kattintson a neve melletti `Rename` gombra. A lemezen lévő fájl is új nevet kap.

Ez csak a `Businesses` listában megjelenő nevet változtatja meg. A számlákra és beszámolókra nyomtatott név a `Settings` → `Business Details` alatt található `Business Name` mező, és ott módosítható. Egyik változtatás sem érinti a könyvelési adatait vagy a korábban készített mentéseit.

## Fájl, amely nem nyílik meg

| Üzenet | Jelentése | Teendő |
|---|---|---|
| Újabb verzió szükséges | A fájlt utoljára újabb Manager mentette, mint amelyet Ön futtat | Frissítse a Managert |
| Az adatbázis sérült | A fájl megsérült, általában lemezhiba vagy megszakadt szinkronizálás miatt | Állítsa vissza a legutóbbi biztonsági mentést. Az üzenet egy helyreállítási eljárást is leír műszaki ismeretekkel rendelkező felhasználóknak |
