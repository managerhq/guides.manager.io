---
title: "E-mail"
description: "Küldjön számlákat, kimutatásokat és bérelszámolásokat közvetlenül a Managerből. A levelezőszerver beállítása és a sablonok megírása."
sourceHash: "ade6c2793dca"
---
Ha az e-mail be van állítva, a bizonylatokon és a beszámolókon megjelenik az `Email` gomb. Ha rákattint, megnyílik egy küldésre kész üzenet, amelyhez a bizonylat PDF-ként van csatolva.

## Beállítás

Nyissa meg a `Settings` → `Email Settings` → `SMTP server` menüpontot.

Válassza ki a `Protocol` értékét:

### SMTP

Saját e-mail-szolgáltatója kimenő levelezőszerverét használja. Az üzenetek az Ön saját címéről érkeznek.

| Mező | Mit írjon be |
|---|---|
| Szerver | A szolgáltatója kimenő levelezőszervere, például `smtp.gmail.com` |
| `Port` | 465, 587 vagy 25, a szolgáltatója előírása szerint |
| `Username` | Általában a teljes e-mail-címe |
| `Password` | Az e-mail-fiókja jelszava vagy egy alkalmazásjelszó |
| `Email address` | Csak akkor, ha a felhasználóneve nem e-mail-cím |

Ezeket az adatokat az e-mail-szolgáltatója súgóoldalain az „SMTP-beállítások” címszó alatt találja.

Lehetőségek:

- `Send a copy of every email to this address`: így minden elküldött levélről marad példány a saját postafiókjában.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: csak saját, önaláírt tanúsítványt használó levelezőszerverhez. A Gmail, az Outlook és más szolgáltatók esetén hagyja bejelöletlenül.

A szolgáltatója korlátozhatja, hogy naponta hány üzenetet küldhet. Ha sokat küld, vagy külön szeretné tartani a számlákat a személyes levelezésétől, használjon a Managerhez külön postafiókot vagy levéltovábbító szolgáltatást.

::: warning Gmail, Yahoo, Outlook és a kétlépcsős bejelentkezés
A kétlépcsős azonosítást használó szolgáltatók itt nem fogadják el a szokásos jelszavát. Hozzon létre **alkalmazásjelszót** az e-mail-fiókja biztonsági beállításaiban, és azt használja.
:::

### HTTP

Nem a saját levelezőszerverén, hanem egy webes továbbító szolgáltatáson keresztül küld. Adja meg a szolgáltatás címét, valamint egy `Reply-to` címet, hogy a válaszok eljussanak Önhöz. A Manager ingyenes nyilvános szolgáltatást üzemeltet az `email.manager.io` címen. Akkor hasznos, ha a hálózata blokkolja az SMTP-t, vagy ha nem szeretne postafiókot beállítani.

### Tesztelés

Mielőtt a `Update` gombra kattintana, használja az `Test email settings` gombot. Ha a teszt sikertelen, az üzenet általában megmondja az okát: hibás jelszó, hibás port, vagy a szolgáltató elutasítja a bejelentkezést.

## Bizonylat küldése

1. Nyissa meg a bizonylatot vagy a beszámolót a `View` gombbal.
2. Kattintson az `Email` gombra.
3. A `To` mezőt a Manager az ügyfél, a beszállító vagy az alkalmazott `Email` mezőjéből tölti ki. Ha több címzettnek küldi, a címeket vesszővel vagy pontosvesszővel válassza el.
4. Ellenőrizze a `Subject` mezőt és az üzenetet. Erre az egy e-mailre mindkettőt módosíthatja.
5. Kattintson a `Send` gombra.

A bizonylat PDF-ként kerül a levélhez. Az üzenet mellett megjelenik a PDF előnézete, így pontosan azt látja, amit a címzett megkap.

Az üzenet formázott szövegként megy el. A sortörések megmaradnak, és az egyszerű Markdown is működik: a `**bold**` félkövérként érkezik meg.

### Kísérő fájlok küldése

A rekordhoz csatolt fájlok ugyanabban az e-mailben elküldhetők. Előbb csatolja őket a bizonylat megtekintő képernyőjén: lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/). Az e-mail képernyője ezután a PDF mellett minden fájlt felsorol egy-egy jelölőnégyzettel. Jelölje be azokat, amelyeket mellékelni szeretne.

::: example
Egy világítástechnikai kivitelezésre szóló értékesítési árajánlatot küld e-mailben. A rajz és a szerződési feltételek az árajánlathoz vannak csatolva, ezért mindkettőt bejelöli, és az ügyfél három fájlt kap: az árajánlatot, a rajzot és a feltételeket.
:::

## Sablonok

Hogy ne kelljen minden alkalommal ugyanazt az üzenetet begépelnie, minden bizonylatfajtához megadhat alapértelmezett tárgyat és üzenetet.

Nyissa meg a `Settings` → `Email Settings` → `Email Templates` menüpontot. Sablon tartozik az értékesítési árajánlatokhoz, rendelésekhez és számlákhoz, a jóváírásokhoz, a szállítólevelekhez, az ügyfélkimutatásokhoz, a beszerzési árajánlatokhoz, megrendelésekhez és számlákhoz, a terhelési értesítőkhöz, a pénzbevételekhez, a kifizetésekhez és a bérelszámolásokhoz. Mindegyik akkor jelenik meg a listában, ha a hozzá tartozó lap be van kapcsolva.

Minden sablonnak van egy `Subject` és egy `Message body` mezője. Küldés előtt mindkettőt módosíthatja az adott e-mailben.

Az e-mail létrehozásakor a Manager egyetlen helyőrzőt cserél ki: ez a `{{reference}}`, vagyis a bizonylat hivatkozási száma. Pontosan így írja be, a kapcsos zárójeleken belül szóköz nélkül. A tárgyban és az üzenetben egyaránt működik.

::: example Sablon értékesítési számlához
**Tárgy:** A Northwind Traders {{reference}} számú számlája

**Üzenet:**
Tisztelt Ügyfelünk!

Mellékelten küldjük számláját. A fizetési adatokat a számla alján találja.

Köszönjük, hogy minket választott.
:::

Az ügyfél nevéhez és az összeghez nincs helyőrző. Fogalmazzon általánosan, vagy küldés előtt írja be kézzel a nevet.

Aminek nincs sablonja, például egy pénzügyi beszámolónak, annak a tárgya a címe lesz, az üzenete pedig üres.

## Az elküldött e-mailek naplója

A Manager minden elküldött üzenetet rögzít. Nyissa meg a cég jobb felső sarkában az `Emails` pontot, és megnézheti, mit, kinek és mikor küldtek el. Ha több felhasználó küld e-mailt, egy legördülő listával felhasználó szerint szűrheti a listát. A `View` gomb az üzenetet úgy mutatja, ahogyan elment. Az elküldött e-mailek nem szerkeszthetők.

A napló azt mutatja, hogy a Manager átadta az üzenetet a levelezőszervernek. Azt nem árulja el, hogy a címzett megnyitotta-e.

## Sok levél küldése egyszerre

A számlákhoz nincs tömeges „küldés mindenkinek” gomb. Ha minden ügyfélnek kimutatást szeretne küldeni, nyissa meg egyenként a kimutatásokat, és küldje el őket. Tömeges nyomtatáshoz a `Batch View` sok bizonylatot mutat egy oldalon: lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).

## Ha az e-mailek nem érkeznek meg

| Tünet | Mit ellenőrizzen |
|---|---|
| A teszt bejelentkezési hibával meghiúsul | Felhasználónév, jelszó, alkalmazásjelszó |
| A teszt kapcsolódási hibával meghiúsul | A szerver neve és a port. Lehet, hogy a hálózata vagy az internetszolgáltatója blokkolja a portot: próbálja meg az 587-est |
| Elment, de az ügyfelek nem kapják meg | A levélszemét mappájuk. A legjobb kézbesítési arányt az adja, ha a saját domainje címéről, a saját szolgáltatóján keresztül küld |
| Nincs `Email` gomb | Az e-mail-beállítások még nincsenek elmentve |
