---
title: "Mit könyvelnek az egyes tranzakciók"
description: "Referencia: a tartozik és követel tételek, amelyeket a Manager az egyes bizonylatfajtákból levezet, az adó, a készlet és a külföldi pénznem hatásával együtt."
sourceHash: "68c539744401"
---
A Manager bizonylatokat tárol, és azokból vezeti le a főkönyvet. Ez az oldal felsorolja, hogy az egyes bizonylatok mit könyvelnek. Használja arra, hogy előre lássa egy bizonylat hatását, megmagyarázzon egy számot, vagy amikor olyan szoftvert ír, amely az [API-n](/admin/api/) keresztül hoz létre bizonylatokat.

Jelölések:

- A **T** tartozik, a **K** követel tételt jelent.
- A könyvelés dátuma a bizonylat dátuma, hacsak nincs másként jelezve.
- „A sor számlája” a soron kiválasztott számlát jelenti, vagy azt a számlát, amely a soron szereplő cikkből következik.
- Az ellenőrzőszámlákra mindig az alszámlájukkal együtt történik a könyvelés: az ügyféllel, a beszállítóval, az alkalmazottal, az eszközzel és így tovább.
- Az összegeket a program a bizonylat árfolyamán számítja át alappénznemre (a Managerben: Bázis devizanem).

## Bizonylatok, amelyek semmit sem könyvelnek

Ezek szándékokat vagy fizikai mozgásokat rögzítenek. Számlaegyenlegre soha nincsenek hatással.

| Bizonylat | Hatás |
|---|---|
| Értékesítési árajánlat, beszerzési árajánlat | Nincs |
| Értékesítési rendelés | `Qty reserved` |
| Beszerzési megrendelés | `Qty on order` |
| Szállítólevél | `Qty on hand` csökken. `Qty to deliver` csökken, vagy `Qty to invoice` nő, ha az árut még nem számlázták ki |
| Áruátvétel | `Qty on hand` nő. `Qty to receive` csökken, vagy `Qty awaiting invoice` nő, ha az árut még nem számlázták ki |
| Készletátvitel | `Qty on hand` helyszínek között mozog |

Lásd: [A Manager által követett mennyiségek](/inventory/quantities/).

## Bank és készpénz

### Pénzbevétel

| | Számla |
|---|---|
| T | A bankszámla vagy készpénzszámla (a `Cash & cash equivalents` számlán belül), a végösszeggel |
| K | A sor számlája, minden sor nettó összegével |
| K | Az adókód számlája (rendszerint `Tax payable`), minden sor adójával |

További hatások:

- A készletcikket tartalmazó sor készpénzes eladás: lekönyveli az Értékesítési számla alatt bemutatott, az értékesítés költségére vonatkozó tételpárt is, és csökkenti a `Qty on hand` és a `Qty owned` értékét.
- A számla nélküli sor ide könyvel: `Suspense`.
- A `Fixed total` beállításnál a végösszeg és a sorok közötti eltérés ide kerül: `Suspense`.

### Kifizetés

| | Számla |
|---|---|
| T | A sor számlája, minden sor nettó összegével |
| T | Az adókód számlája, minden sor adójával |
| K | A bankszámla vagy készpénzszámla, a végösszeggel |

A készletcikket tartalmazó sor a `Inventory on hand` számla tartozik oldalára könyvel, és növeli a `Qty on hand` és a `Qty owned` értékét.

### Számlaközi átutalás

| | Számla |
|---|---|
| T | A bankszámla, amelyre a pénz érkezett |
| K | A bankszámla, amelyről a pénzt kifizették |

A program közvetlenül a két bankszámlára könyvel. A `Inter Account Transfers` számlát csak akkor használja, ha az átutalást külön kifizetésként és pénzbevételként rögzítik, és mindkettőt erre a számlára könyvelik: lásd [Számlák közötti átutalások](/banking/transfers/).

### Banki egyeztetés

Semmit sem könyvel. A kivonat egyenlegét veti össze a rendezett tranzakciókkal.

## Értékesítés

### Értékesítési számla

| | Számla |
|---|---|
| T | `Accounts receivable` (ügyfél, ez a számla), a végösszeggel |
| K | A sor számlája, minden sor nettó összegével. Készletcikknél: `Inventory - sales`, vagy a cikk egyéni bevételszámlája |
| K | Az adókód számlája, az adóval |

Minden készletcikket tartalmazó sornál ezenfelül:

| | Számla | Összeg |
|---|---|---|
| T | `Inventory - cost`, vagy a cikk egyéni költségszámlája | Mennyiség × a cikk egységköltsége a számla dátumán |
| K | `Inventory on hand` | Ugyanannyi |

Beállítások:

| Beállítás | Könyvelés |
|---|---|
| `Rounding` | A kerekítési különbözet ide: `Rounding expense` |
| `Withholding tax` | T `Withholding tax receivable` (ügyfél), K `Accounts receivable`, a visszatartott összeggel |

Mennyiségek: `Qty owned` csökken. `Qty to deliver` nő, vagy `Qty on hand` csökken, ha a `Also acts as delivery note` be van jelölve. Ha az árut a számla előtt szállították ki, a `Qty to invoice` csökken, a `Qty to deliver` pedig nem változik.

### Jóváírás

Az értékesítési számla fordítottja.

| | Számla |
|---|---|
| T | A sor számlája, a nettó összeggel |
| T | Az adókód számlája, az adóval |
| K | `Accounts receivable` (ügyfél; a kiválasztott számla, vagy automatikus párosítás) |

Készletcikkeknél: T `Inventory on hand`, K `Inventory - cost`, a jóváírás dátumán érvényes egységköltségen.

### Késedelmes fizetési díj

| | Számla |
|---|---|
| T | `Accounts receivable` (ügyfél, a számla) |
| K | `Late payment fees` |

### Számlázható idő

| Mikor | T | K |
|---|---|---|
| Rögzítéskor | `Billable time` (ügyfél) | `Billable time - movement` |
| Számlázáskor, a számla dátumán | `Billable time - movement` | `Billable time` (ügyfél) |
| | (a számla sora pedig a `Billable time - invoiced` számla követel oldalára könyvel) | |
| Leíráskor, a leírás dátumán | `Billable time - movement` | `Billable time` (ügyfél) |

### Visszatartott adó nyugta

| | Számla |
|---|---|
| T | `Withholding tax` |
| K | `Withholding tax receivable` (ügyfél) |

## Beszerzés

### Beszerzési számla

| | Számla |
|---|---|
| T | A sor számlája, a nettó összeggel. Készletcikknél: `Inventory on hand` |
| T | Az adókód számlája, az adóval |
| K | `Accounts payable` (beszállító, ez a számla), a végösszeggel |

Beállítások:

| Beállítás | Könyvelés |
|---|---|
| `Freight-in` | A fuvarköltség összege értékarányosan hozzáadódik a készletsorokhoz |
| `Withholding tax` | T `Accounts payable`, K `Withholding tax payable` (beszállító) |

Mennyiségek: `Qty owned` nő. `Qty to receive` nő, vagy `Qty on hand` nő, ha a `Also acts as goods receipt` be van jelölve. Ha az árut a számla előtt vették át, a `Qty awaiting invoice` csökken, a `Qty to receive` pedig nem változik.

### Terhelési értesítő

A beszerzési számla fordítottja: T `Accounts payable`; K a sor számlája vagy `Inventory on hand`; K adó.

### Költségelszámolás

| | Számla |
|---|---|
| T | A sor számlája, a nettó összeggel |
| T | Az adókód számlája, az adóval |
| K | A `Paid by` mezőtől függ: alkalmazott → `Employee clearing account`; tőkeszámla → `Capital Accounts`; költségelszámolási kifizető → `Expense claims` |

## Bérszámfejtés

### Bérelszámolás

| | Számla | Összeg |
|---|---|---|
| T | Minden bevételi tétel költségszámlája | Bevételek |
| K | Minden levonási tétel számlája | Levonások |
| K | `Employee clearing account` (alkalmazott) | Nettó fizetés = bevételek − levonások |
| T | Minden hozzájárulási tétel költségszámlája | Hozzájárulások |
| K | Minden hozzájárulási tétel kötelezettségszámlája | Hozzájárulások |

## Eszközök

### Értékcsökkenési tétel

| | Számla |
|---|---|
| T | `Fixed assets - depreciation`, vagy az eszköz egyéni költségszámlája |
| K | `Fixed assets, accumulated depreciation` (eszköz) |

### Amortizációs bejegyzés

| | Számla |
|---|---|
| T | `Intangible assets - amortization` |
| K | `Intangible assets, accumulated amortization` (eszköz) |

### Befektetett eszköz vagy immateriális eszköz kivezetése

Ez nem bizonylat: abból következik, hogy az eszköznél bejelöli a kivezetés (a Managerben: selejtezés) jelölőnégyzetét. A kivezetés dátumán:

| | Számla | Összeg |
|---|---|---|
| T | Halmozott értékcsökkenés (eszköz) | Halmozott értékcsökkenés |
| T | `Fixed assets - loss on disposal`, vagy a kiválasztott számla | Könyv szerinti érték |
| K | `Fixed assets, at cost` (eszköz) | Bekerülési érték |

Az eszköz bekerülési értékével szemben rögzített eladási bevétel, ha a dátuma a kivezetés napja vagy annál korábbi, csökkenti a kivezetés veszteségeként elszámolt összeget. Lásd: [Befektetett eszközök](/assets/fixed-assets/).

## Készlet

### Leltár veszteségleírása

| | Számla | Összeg |
|---|---|---|
| T | A kiválasztott leírási számla (alapértelmezés: a Leltár veszteségleírásai költségszámla) | Mennyiség × az aznapi egységköltség |
| K | `Inventory on hand` | Ugyanannyi |

### Gyártási megrendelés

| | Számla | Összeg |
|---|---|---|
| K | `Inventory on hand`, minden anyagra | Mennyiség × egységköltség |
| K | Minden hozzáadott, nem készlet jellegű költség számlája | A megadott összeg |
| T | `Inventory on hand`, a késztermékre | A fentiek összege |

### Egységköltség

A fentiekben minden „egységköltség” a cikknek az a `Settings` → `Inventory Unit Costs` alatti bejegyzése, amelynek a dátuma a tranzakció napja vagy az azt megelőző legkésőbbi nap. Ha nincs bejegyzés, a költség nulla. Lásd: [Készletértékelés](/inventory/costing/).

## Naplóbejegyzés

Pontosan a megadott tartozik és követel tételek, valamint az adósorok ott, ahol adókódot használnak. Ha a bejegyzés nem egyezik, a különbözet ide kerül: `Suspense`.

## Nyitóegyenlegek

Minden nyitóegyenleg a saját számlájára könyvel, az ellentétele pedig a `Retained earnings` számlára kerül. A nyitóegyenlegek minden dátumozott tranzakciót megelőznek. Lásd: [Nyitóegyenlegek](/accountants/starting-balances/).

## Adó

| A soron | Könyvelés |
|---|---|
| Adó nélküli összeg | A nettó összeg a sor számlájára; az adó hozzáadódik, és az adókód számlájára kerül |
| Adót tartalmazó összeg | Adó = összeg ÷ (100 + adókulcs) × adókulcs, az összegből kivéve; a maradék a sor számlájára |
| `Reverse charged` adókód | Az adó kétszer kerül könyvelésre, tartozik és követel tételként, így az egyenlege nulla |
| `Pass-through (100%)` adókód | A sor teljes összege az adókód számlájára |
| Több adókulcsból álló adókód | Minden összetevő a saját számlájára |

## Tételek, amelyeket a Manager a beszámolók készítésekor ad hozzá

Ezeket a program nem tárolja, és nem kötődnek bizonylathoz. Minden alkalommal újra kiszámítja őket, amikor egy beszámoló elkészül.

| Tétel | Mit csinál | Lásd |
|---|---|---|
| Az eredmény átvezetése a saját tőkébe | Minden bevétel- vagy költségszámlára könyvelt tétel a mérlegben a `Retained earnings` soron is megjelenik | [Évzárás](/accountants/year-end/) |
| Devizás átértékelés | Minden devizás egyenleget a beszámoló napján vagy az azt megelőzően érvényes legutolsó árfolyamon mutat ki; a különbözet ide: `Foreign exchange gains (losses)` | [Árfolyamnyereségek és -veszteségek](/currencies/gains-and-losses/) |
| Befektetések átértékelése | Minden befektetést a mennyiség × legutolsó piaci ár értéken mutat ki; a különbözet ide: `Investment gains (losses)` | [Befektetések](/assets/investments/) |
| Negatív készlet | Azoknak a cikkeknek az értékét, amelyeknek a tulajdonban lévő mennyisége nulla vagy negatív, átvezeti a `Inventory on hand` számláról a `Negative inventory clearing` számlára | [Készletproblémák](/inventory/troubleshooting/) |
| Számlák automatikus párosítása | Azokat a pénzbevételeket, kifizetéseket és jóváírásokat, amelyek nem neveznek meg számlát, az esedékesség sorrendjében számítja be a számlákba | [Befizetések fogadása](/sales/getting-paid/) |
| Pénzforgalmi szemlélet | Ha egy beszámoló a `Cash basis` módszert használja: eltávolítja minden számla bevételének, költségének és adójának a kifizetetlen hányadát | [A nyereség nem pénz](/concepts/profit-vs-cash/) |
| Részlegközi kölcsön | Kiegyenlíti az egyes részlegeket, ha egy tranzakció több részleget érint | [Részlegek és projektek](/accountants/divisions-and-projects/) |
