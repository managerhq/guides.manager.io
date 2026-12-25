---
title: "Számlák közötti átutalások"
description: "Tegyen át pénzt a saját bank- és készpénzszámlái között úgy, hogy az ne tűnjön se bevételnek, se költségnek."
sourceHash: "5e8de1d3eefe"
---
Ha pénzt tesz át az egyik saját számlájáról a másikra, attól a vállalkozás se gazdagabb, se szegényebb nem lesz. Nem jelenhet meg bevételként az egyik számlán és költségként a másikon. A Managerben erre külön bizonylat szolgál: a számlaközi átutalás.

Jellemző átutalások:

- A kassza készpénzének befizetése a bankba
- A kézipénztár feltöltése
- Pénz áttétele megtakarítási számlára
- Hitelkártya-tartozás kiegyenlítése
- Pénz mozgatása egy devizaszámla és a fő számla között

## Átutalás rögzítése

Kapcsolja be a `Inter Account Transfers` lapot a `Customize` gombbal. Nyissa meg, és kattintson az `New Inter Account Transfer` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | Az a nap, amikor a pénz mozgott |
| `Reference` | Nem kötelező |
| `Description` | Nem kötelező |
| `Paid from` | Az a számla, amelyről a pénz távozott |
| `Amount` | Mennyi |
| `Received in` | Az a számla, amelyre a pénz érkezett |

Ha bármelyik számlának lehetnek függőben lévő tranzakciói, mindkét oldalnak saját `Cleared` mezője van, mert előfordulhat, hogy a pénz hétfőn hagyja el az egyik bankot, és szerdán érkezik meg a másikba.

Kattintson a `Create` gombra. Az egyik számla ugyanannyival csökken, amennyivel a másik nő.

Az átutalás nem jelenik meg sem a `Receipts`, sem a `Payments` lapon. A `Inter Account Transfers` lapon és a két számla tranzakciói között látható.

Az átutalás rögzítése nem mozgat pénzt. Az átutalást Önnek kell elvégeznie a banknál, vagy Önnek kell átvinnie a készpénzt.

## Különböző pénznemű számlák közötti átutalások

Ha a két számla pénzneme eltér, a `Received in` mező mellett megjelenik egy második `Amount` mező. Adja meg, mennyi távozott az első számláról, és mennyi érkezett a másodikra. A banktól kapott árfolyam a két összegből adódik.

Ha mindkét számla külföldi pénznemű, és a kettő egymástól is eltér, megjelenik egy `Exchange rate` mező is, hogy a Manager az alappénznemben értékelhesse az átutalást. Lásd [Külföldi pénznemű tranzakciók](/currencies/transactions/).

## Átutalások és importált bankszámlakivonatok

Ha mindkét számla kivonatait importálja, egy átutalás kétszer jelenik meg: kifizetésként az egyik számla kivonatán, és pénzbevételként a másikén. Ha az egyiket költségként, a másikat bevételként kategorizálná, mindkettő hibás lenne.

Mindkettőt a `Inter Account Transfers` könyvelési számlára kategorizálja, és mindkettőnél válassza ki a másik bankszámlát:

| Importált sor | Könyvelési számla | Ezután válassza |
|---|---|---|
| 2,000 összegű kifizetés a fő számláról | `Inter Account Transfers` | Megtakarítási számla |
| 2,000 összegű pénzbevétel a megtakarítási számlára | `Inter Account Transfers` | Fő számla |

A kettő kioltja egymást. A `Inter Account Transfers` elszámolószámla: a pénz áthalad rajta, és a végén nullán kell állnia.

Ha a két számla közül csak az egyiknek a kivonatait importálja, akkor inkább kézzel rögzítse az átutalást számlaközi átutalásként, az importált sort pedig hagyja ki, különben a másik számla soha nem kapja meg a maga oldalát.

::: warning Egyenleg a Számlaközi átutalások számlán
Ha a `Inter Account Transfers` számla egyenleget mutat az `Summary` lapon, egy átutalás egyik oldala hiányzik: egy kifizetést oda kategorizáltak, a hozzá tartozó pénzbevételt viszont nem, vagy az összegek eltérnek. Kattintson az egyenlegre, hogy lássa a tranzakciókat, és megtalálja a pár nélkülit.
:::

Ezt egy [banki szabály](/banking/bank-rules/) is elvégezheti Ön helyett. Például: a leírás tartalmazza a `TRANSFER TO SAVINGS` szöveget, a könyvelési számla `Inter Account Transfers`.
