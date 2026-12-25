---
title: "Listák és tömeges eszközök"
description: "Válassza ki az oszlopokat, adjon meg alapértékeket az új rekordokhoz, exportáljon táblázatkezelőbe, és hozzon létre, módosítson vagy töröljön egyszerre sok rekordot."
sourceHash: "38eaa623057d"
---
Minden lista jobb alsó sarkában négy kis gomb található, amelyek sok munkát elvégeznek: `Edit columns`, `Form Defaults`, `Batch Operations` és `Copy to clipboard`.

## Oszlopok szerkesztése

Minden lista jóval több oszlopot tud megjeleníteni, mint amennyit elsőre mutat.

1. Kattintson az `Edit columns` gombra.
2. Jelölje be a megjelenítendő oszlopokat. A sorrendjüket húzással változtathatja meg.
3. Kattintson a `Update` gombra.

Az egyéni mezők is választhatók oszlopként. Ugyanígy az `Timestamp` oszlop is, amely azt mutatja, mikor módosították utoljára az egyes rekordokat.

A beállítást a Manager az adott laphoz menti.

## Keresés

A `Search` mező elrejti azokat a sorokat, amelyek nem tartalmazzák a beírt szöveget. Minden megjelenített oszlop szövegében keres: nevekben, hivatkozási számokban, leírásokban, összegekben. A lista alatt egy sor közli, hány sor van elrejtve, és egy hivatkozással törölheti a keresést.

Így működik az egyezés:

- Több szó beírásával szűkítheti a találatokat. A sornak mindegyiket tartalmaznia kell, bármilyen sorrendben: a „bob ware” és a „ware bob” egyaránt megtalálja a „Bob's Hardware” nevet.
- Szórészletek is találatot adnak, a kis- és nagybetűk között pedig nincs különbség.
- A számokat és a dátumokat szövegként veti össze. Az „55” megtalálja az 55-ös számlát, de az 1,550.00 összegű egyenleget is.
- Az idézőjelnek nincs különleges szerepe. Hagyja el.
- A teljes listában keres, nem csak azon az oldalon, amelyen éppen áll.
- Csak a megjelenített oszlopokban keres. Ha valami más alapján szeretne keresni, előbb vegye fel az oszlopát az `Edit columns` gombbal.
- Az oszlopok alján lévő összegek a talált sorok összegére változnak.

::: example
Egy ügyfél olyasmiről érdeklődik, amit 2015 elején vásárolt. Az `Sales Invoices` lapon keressen rá együtt a nevére és a „2015” szövegre, így csak azokat a számlákat látja.
:::

## Rendezés

Kattintson egy oszlop fejlécére, ha a listát az adott oszlop szerint szeretné rendezni. Újabb kattintásra megfordul a sorrend.

A rendezés és a keresés együtt is működik: rendezzen előbb, és utána keressen, vagy fordítva, mindkettő érvényben marad. A `Copy to clipboard` gomb és a kötegelt műveletek az így leszűkített listával dolgoznak.

## Lépkedés a rekordok között

Ha egy listából a `View` gombbal megnyit egy rekordot, a megtekintő képernyő jobb felső sarkában lévő nyilakkal a lista első, előző, következő és utolsó rekordjára léphet anélkül, hogy visszatérne a listához. A nyilak között azt látja, hol tart, például 5 / 51.

A nyilak azt a listát követik, amelyet otthagyott, a keresésével és a rendezési sorrendjével együtt. Keressen rá egy ügyfélre az `Sales Invoices` lapon, nyissa meg az első számlát, és már csak ennek az ügyfélnek a számlái között lépked.

Pontosabb szűréshez használjon [speciális lekérdezést](/reports/custom-reports/).

## Űrlap alapértékei

Az `Form Defaults` gombbal azt állíthatja be, hogy az adott lapon mivel induljon egy új rekord. Kattintson rá, töltse ki az űrlapot úgy, ahogyan egy új rekordnak ki kell néznie, majd kattintson a `Update` gombra. A `Reset` gomb törli az alapértékeket.

A leghasznosabb alapértékek:

| Lap | Alapérték |
|---|---|
| `Sales Invoices` | Bejelölt `Automatic reference`; a szokásos fizetési határidő a `Due date` mezőben; lábléc a fizetési adatokkal; `Also acts as delivery note`, ha nem használ szállítóleveleket |
| `Purchase Invoices` | `Also acts as goods receipt`, ha nem használ áruátvételeket |
| `Sales Quotes` | `Automatic reference`; a `Valid for` mezőben a napok száma |
| `Receipts`, `Payments` | A fő bankszámlája |
| Bármely bizonylat | `Custom theme`; az egyéni mezők értékei |

Az alapértékek csak az új rekordokra hatnak. A meglévők módosításához használja a `Batch Update` műveletet.

Tudnivalók:

- Az `Form Defaults` gomb nemcsak a bizonylatok, hanem a rekordok listáin is megvan: `Customers`, `Suppliers`, `Inventory Items` és így tovább.
- Dátum nem lehet alapérték. Az új rekordok a mai dátummal indulnak.
- A `Clone` és a `Copy to` az eredeti bizonylat tartalmát viszi át, amely így az alapértékek helyébe lép.

### Hivatkozási számok

A bizonylat `Reference` mezőjébe bármilyen szöveg írható: a saját sorszáma, egy csekkszám, a beszállító számlaszáma. Ha ehelyett bejelöli az `Automatic reference` négyzetet, a Manager a `Create` gombra kattintáskor maga tölti ki a számot.

Az automatikus szám eggyel nagyobb, mint az adott bizonylatfajtán eddig használt legnagyobb szám. A legnagyobb megkereséséhez a Manager a meglévő hivatkozási számoknak csak a számjegyeit nézi, a betűket és az írásjeleket figyelmen kívül hagyja.

::: warning Az előtagok és az automatikus számozás nem férnek össze
Ha az utolsó számláját „INV2018-45” formában írta be, a Manager ezt 201845-nek olvassa, és a következő automatikus szám 201846 lesz. Azokon a bizonylatfajtákon, amelyeket automatikusan számoz, használjon egyszerű számokat.
:::

Minden bizonylatfajtának saját számsora van. Az értékesítési számlákat számozhatja automatikusan, a beszerzési számlákra pedig továbbra is beírhatja a beszállítók saját számait.

Ha a számsort egy adott számmal szeretné kezdeni, az első bizonylatra írja be ezt a számot, és a másodiktól kezdve jelölje be az `Automatic reference` négyzetet.

## Másolás a vágólapra

A `Copy to clipboard` gomb úgy másolja ki a listát, ahogyan látszik, az Ön oszlopaival, keresésével és rendezésével, így beillesztheti egy táblázatkezelőbe. Így lehet exportálni a Managerből. Minden listán és minden beszámolón működik.

## Kötegelt műveletek

A `Batch Operations` legördülő menü a következőket kínálja:

| Művelet | Mit csinál |
|---|---|
| `Batch Create` | Sok rekordot hoz létre egy táblázat soraiból |
| `Batch Update` | Sok meglévő rekordot módosít egy táblázat soraiból |
| `Batch Recode` | Egy mezőt sok rekordon ugyanarra az értékre állít. A pénzbevételek és kifizetések sorainak másik könyvelési számlára való áthelyezéséhez lásd a `Find & recode` funkciót a [Pénzbevételek és kifizetések](/banking/receipts-and-payments/) útmutatóban |
| `Batch Delete` | Törli a bejelölt rekordokat |
| `Batch View` | Sok bizonylatot mutat egy oldalon, nyomtatáshoz |

::: warning Előbb készítsen mentést
A kötegelt műveletek egyszerre sok mindent megváltoztatnak, és nincs egyetlen lépésben elvégezhető visszavonás. Nagyobb köteg előtt készítsen [biztonsági mentést](/admin/backup/).
:::

### Kötegelt létrehozás

Ezzel importálhat ügyfeleket, beszállítókat, készletcikkeket, nyitó számlákat vagy bármi mást, ami táblázatban megvan.

1. A lapon válassza a `Batch Operations` → `Batch Create` pontot.
2. Kattintson a `Copy to clipboard` gombra. Ez kimásolja azokat az **oszlopfejléceket**, amelyeket a Manager vár.
3. Illessze be őket egy táblázatkezelőbe. Mezőnként egy fejlécet kap.
4. Töltsön ki rekordonként egy sort. Azokat az oszlopokat, amelyekre nincs szüksége, hagyja üresen.
5. Jelölje ki a fejléceket és a sorait, másolja ki őket, és illessze be a Manager szövegmezőjébe.
6. Kattintson a `Next` gombra. A Manager megmutatja, mit értett meg.
7. Ellenőrizze, majd kattintson a `Batch Create` gombra.

Tanácsok:

- Ahol egy oszlop másik rekordra hivatkozik, például a számlán az ügyfélre, beírhatja a rekord **nevét vagy azonosítóját**.
- Nem tudja biztosan, mit vár egy oszlop? Hozzon létre kézzel egy rekordot minden adattal kitöltve, majd nyissa meg a `Batch Update` műveletet, és másolja ki. Ez a sor lesz a mintája.
- A fejlécsort hagyja pontosan úgy, ahogyan a Managertől kapta.
- Először három sorral próbálja ki.
- A dátumokat és a számokat a `Settings` → `Date & Number Format` alatt beállított formátumban adja meg.

### Kötegelt frissítés

Ugyanez az oda-vissza út, csak meglévő adatokból kiindulva.

1. Válassza a `Batch Update` pontot. Ha csak néhány rekordot szeretne, előbb szűkítse a listát a `Search` mezővel vagy speciális lekérdezéssel.
2. A `Copy to clipboard` gomb a rekordokat minden mezőjükkel együtt másolja ki, beleértve egy kulcsoszlopot is, amely az egyes rekordokat azonosítja.
3. Illessze be egy táblázatkezelőbe, és módosítsa, amit kell. **A kulcsoszlopot ne módosítsa és ne törölje**, és tartsa meg az összes többi oszlopot is, azokat is, amelyeken nem változtat. Azokat a sorokat, amelyeket nem szeretne módosítani, törölheti.
4. Másoljon vissza mindent, kattintson a `Next` gombra, nézze át, majd kattintson a `Batch Update` gombra.

Jellemző felhasználások: új eladási árak minden cikkhez; ellenőrzőszámla sok ügyfélhez; az `Also acts as delivery note` négyzet bejelölése minden korábbi számlán.

A `Batch Update` művelettel nem lehet rekordot felvenni, mert az új sornak nincs kulcsa. Ezekhez használja a `Batch Create` műveletet.

### Kötegelt újrakódolás

Egy mezőt egyetlen értékre állít minden kijelölt rekordon. Jellemző felhasználás: tranzakciók áthelyezése egyik könyvelési számláról a másikra, amikor két számlát összevon.

### Kötegelt törlés

Jelölje be a rekordokat, és erősítse meg. A [zárolás dátumával](/accountants/lock-date/) védett rekordok, valamint azok, amelyektől más rekordok függenek, nem törölhetők.

Jellemző felhasználások: egy kétszer vagy rossz számlára importált bankszámlakivonat eltávolítása, valamint a mintarekordok kitakarítása. Előbb használja a `Search` mezőt, hogy csak azok a sorok szerepeljenek a listán, amelyeket valóban törölni szeretne.

### Kötegelt nézet

A kijelölt bizonylatokat egymás után, egyetlen oldalon mutatja. Nyomtassa ki az oldalt, és ezzel mindet kinyomtatja: egy hónap számláit, egy bérszámfejtés bérelszámolásait, a nap szállítóleveleit. Ha az egészet egyetlen PDF-ben szeretné megkapni, nyomtasson, és válassza a számítógépe „Mentés PDF-ként” nyomtatóját.

::: example
Egy ügyfél nem fizet. Az `Sales Invoices` lapon keressen rá a nevére, válassza a `Batch View` pontot, jelölje be a lejárt számlákat, és nyomtasson belőlük egy sorozat másolatot, amelyet a fizetési felszólítással együtt küld el.
:::

## Klónozás és másolás más bizonylatba

A bizonylat megtekintő képernyőjén:

- A `Clone` gomb ugyanolyan fajtájú, azonos tartalmú új bizonylatot kezd.
- A `Copy to` gomb más fajtájú bizonylatot kezd belőle: árajánlatból rendelést, rendelésből számlát, számlából jóváírást, számlából pénzbevételt, bármely bizonylatból ismétlődő tranzakciót.

Egyik sem ment semmit, amíg a `Create` gombra nem kattint, így az új bizonylatot előbb módosíthatja.

A klón a hivatkozási szám kivételével mindent átmásol. A hivatkozási szám üresen indul, vagy bejelölt `Automatic reference` négyzettel, ha ez az űrlap alapértéke, így a klón soha nem ismétli meg az eredeti számát. Mentés előtt ellenőrizze a dátumot.

A `Copy to` csak azokat a bizonylatfajtákat sorolja fel, amelyeknek a lapja be van kapcsolva. Ha a cikkek értékesítési bizonylatból beszerzési bizonylatba kerülnek át, vagy fordítva, ellenőrizze az új bizonylaton az árakat és a könyvelési számlákat.

A beszámolókon is van `Clone` gomb. Ez a beszámoló beállításait másolja, nem a számadatait: klónozza az előző időszak beszámolóját, és írja át a dátumokat.

## Számolás a számmezőkben

Az űrlapok számmezői, például a `Qty`, az `Unit price` és az `Amount`, szám helyett számítást is elfogadnak. Írja be, hogy `3*12.5`, `1200/12` vagy `(40+25)*2`, és a Manager az eredményt használja. Használhatja a `+`, `-`, `*`, `/` jeleket és a zárójeleket, egyenlőségjelet viszont ne írjon.

Az űrlap összegei gépelés közben frissülnek. Ha a számítás nem teljes vagy nem érvényes, a mező hibásként van megjelölve, amíg ki nem javítja. A Manager csak az eredményt menti: amikor később szerkeszti a rekordot, a számot látja, nem a számítást.

## Mellékletek

A bizonylatok, valamint az olyan rekordok megtekintő képernyőjén, mint az ügyfelek, a beszállítók és a készletcikkek, fájlokat csatolhat: beszkennelt számlát, aláírt szerződést, egy nyugta fényképét.

- Hozzáadáshoz kattintson a megtekintő képernyő alján az `New Attachment` gombra, és válassza ki a fájlt, vagy húzza a fájlt erre a területre.
- A megnyitáshoz kattintson a melléklet nevére. Ha eltávolítja a rekordról, az a számítógépén lévő eredeti fájlt nem érinti.
- A cég jobb felső sarkában a `Attachments` pont minden csatolt fájlt felsorol azzal a rekorddal együtt, amelyhez tartozik. Átnevezéshez használja ott a `Edit` gombot.
- Amikor egy bizonylatot [e-mailben küld el](/customize/email/), a mellékleteit is elküldheti vele.

A csatolt fájlokat a Manager a cég többi adatától külön tárolja. Amikor [biztonsági mentést](/admin/backup/) készít, jelölje be a `Attachments` négyzetet, különben kimaradnak.

## Mappák

Egyes fájlok egyetlen tranzakcióhoz sem tartoznak: az éves adóbevallás, egy bérleti szerződés, egy biztosítási kötvény. A mappa arra való, hogy ezeket legyen hová csatolni.

Kapcsolja be a `Folders` lapot a `Customize` gombbal, kattintson az `New Folder` gombra, és a `Description` mezőben adjon neki leírást, például „2025-ös adóiratok”. Ezután nyissa meg a mappát a `View` gombbal, és csatoljon fájlokat ugyanúgy, mint bármely más rekordhoz.

A mappa nincs hatással a könyvelésére. Ha az egyes mappákról több adatot szeretne rögzíteni, vegyen fel egy mappákra helyezett [egyéni mezőt](/customize/custom-fields/), és jelenítse meg oszlopként.
