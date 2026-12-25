---
title: "Témák és láblécek"
description: "Változtassa meg a számlák és más bizonylatok megjelenését, és tegyen az aljukra szöveget, például banki adatokat és feltételeket."
sourceHash: "6bffc3093548"
---
A nyomtatott bizonylat megjelenését három dolog határozza meg:

| Mi | Mit szabályoz | Ráfordítás |
|---|---|---|
| Cégadatok | A neve, a címe és a logója felül | Egy perc |
| Láblécek | Szöveg alul: fizetési adatok, feltételek, megjegyzések | Néhány perc |
| Témák | A teljes elrendezés | Több. HTML-tudás vagy segítség kell hozzá |

A legtöbb vállalkozásnak csak az első kettőre van szüksége.

## Cégadatok

`Settings` → `Business Details`. Írja be a nevét és a címét, a logóját pedig a `Image` mezőben adja meg. Ezek minden bizonylaton megjelennek.

## Láblécek

A lábléc a bizonylat aljára nyomtatott szövegblokk. Jellemző láblécek:

- Bankszámlaadatok a fizetéshez
- Fizetési feltételek és a késedelmi díj szabályai
- Köszönő sor
- Jogi szöveg, amelyet az országa a számlákon előír

### Lábléc létrehozása

1. Nyissa meg a `Settings` → `Footers` menüpontot.
2. Válassza ki a bizonylat fajtáját: értékesítési számlák, értékesítési árajánlatok, beszerzési megrendelések, bérelszámolások és így tovább. Minden fajtának saját listája van.
3. Kattintson az `New Footer` gombra.
4. A `Name` mezőben adjon neki nevet a saját eligazodásához, a `Content` mezőbe pedig írja be a tartalmát.

A `Content` mező egyszerű szöveget vagy HTML-t tartalmazhat. Az űrlap felsorolja a beilleszthető egyesítési címkéket: ezek helyőrzők, amelyek helyére nyomtatáskor a bizonylat értékei kerülnek.

Az egyszerű szöveg megtartja a sortöréseit. A HTML-lel a megjelenést is szabályozhatja:

| Mit szeretne | Tartalom |
|---|---|
| Feltételek apró, szürke betűvel | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Üres keret az aláírásnak | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Láblécet olyan szöveghez használjon, amely minden bizonylaton ugyanaz, például a banki adatokhoz és a feltételekhez. Ahhoz, ami bizonylatról bizonylatra változik, [egyéni mezőt](/customize/custom-fields/) használjon. A formázott szöveget láblécbe tegye, ne leírásba vagy egyéni szövegmezőbe: azok úgy nyomtatódnak ki, ahogyan be lettek írva, így az ott megadott HTML kódként jelenik meg.

### Lábléc használata

A bizonylaton a `Footers` mezőben válassza ki. Többet is választhat: egymás után nyomtatódnak ki.


Ha azt szeretné, hogy a lábléc az adott fajta minden új bizonylatára rákerüljön, állítsa be a lapon az `Form Defaults` gombbal: nyissa meg az `Sales Invoices` lapot, kattintson az `Form Defaults` gombra, válassza ki a láblécet, majd kattintson a `Update` gombra.

### Képek a láblécekben

Ha képet szeretne elhelyezni, például aláírást vagy fizetési QR-kódot, azt Base64 kódolású `<img>` címkeként kell beágyazni a lábléc HTML-kódjába.

## Címek

Minden bizonylattípuson van egy `Custom title` jelölőnégyzet. Jelölje be, ha le szeretné cserélni az alapértelmezett címet: „Adószámla” a „Számla” helyett, „Pro forma” egy árajánlatnál.

## Témák

A téma a bizonylatok szokásos elrendezését az Ön saját tervére cseréli.

### Kész téma beszerzése

Nyissa meg a felső sávon a `Extensions` pontot, és keresse meg a témák bővítményét. Olyan terveket kínál, amelyeket egyetlen sor megírása nélkül telepíthet. Lásd [Bővítmények](/customize/extensions/).

### Saját téma készítése

1. Nyissa meg a `Settings` → `Themes` menüpontot, és kattintson az `New Theme` gombra.
2. Adjon neki nevet a `Name` mezőben.
3. A `Template` mező tartalmazza a tervet. Az új téma egy működő vázzal indul.

A téma teljes HTML-oldal, saját stílusokkal és szkripttel. Amikor egy bizonylat megjelenik, az oldal betölti a bizonylat adatait, és elrendezi őket. A váz megjegyzései leírják az adatokat, és azt javasolják, hogy a vázat a kívánt terv leírásával együtt adja át egy MI-asszisztensnek, ami célszerű módja annak, hogy HTML-tanulás nélkül jusson témához.

A régebbi verziókból származó, Liquid sablonnyelven írt témák (az olyan címkékről ismerhetők fel, mint a `{{ business.name }}`) továbbra is működnek, de az új témák a jelenlegi formátumot használják.

### Téma alkalmazása

- Egyetlen bizonylaton: jelölje be az `Custom theme` négyzetet, és válassza ki a témát.
- Egy adott fajta minden új bizonylatán: állítsa be az adott lapon az `Form Defaults` gombbal.

A témának nincs saját előnézete. Tartson nyitva egy második böngészőfülön egy bizonylatot, amely a témát használja, és minden módosítás után frissítse.

## Mi jelenik meg a bizonylaton

A nyomtatott bizonylaton sok mindent nem a téma, hanem magán a bizonylaton lévő jelölőnégyzetek szabályoznak:

| Jelölőnégyzet | Hatása |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Megjeleníti ezeket az oszlopokat |
| `Show tax amount column` | Megjeleníti az adót soronként |
| `Show item images` | Minden sorban megjeleníti a cikk képét |
| `Hide` → `Due date`, `Balance due` | Ezeket elhagyja |
| `Total amount in base currency` | A devizás számlákon a saját pénznemében is feltünteti a végösszeget |
| `Hide item name on printed documents` (a cikken) | Csak a cikk azonosítóját nyomtatja ki |

Amelyeket mindig szeretne, azokat állítsa be az `Form Defaults` gombbal.

A dátum- és számformátum a `Settings` → `Date & Number Format` menüpontból származik.
