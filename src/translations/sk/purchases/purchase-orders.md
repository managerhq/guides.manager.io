---
title: "Nákupné ponuky, objednávky a príjemky"
navTitle: "Objednávky a príjemky"
description: "Pýtajte si od dodávateľov ceny, zadávajte objednávky a evidujte príchod tovaru oddelene od faktúry."
sourceHash: "5aa6aea78fda"
---
Tieto tri doklady sprevádzajú nákupnú faktúru. Ani jeden z nich neovplyvňuje vaše účty.

| Doklad | Hovorí | Ovplyvňuje účty | Ovplyvňuje množstvá zásob |
|---|---|---|---|
| Nákupná ponuka | „Koľko by to stálo?“ alebo „Toto ponúkol dodávateľ“ | Nie | Nie |
| Nákupná objednávka | „Toto objednávame“ | Nie | `Qty on order` |
| Nákupná faktúra | „Dlhujeme dodávateľovi“ | Áno | Áno |
| Príjemka | „Tovar prišiel“ | Nie | Áno |

Používajte len to, čo potrebujete. Firma, ktorá nakupuje priamo v obchode, nepotrebuje ani jeden z nich.

## Reťaz dokladov

Každý doklad možno skopírovať do nasledujúceho cez `Copy to`:

1. Nákupná ponuka → `New Purchase Order`
2. Nákupná objednávka → `New Goods Receipt`, keď príde tovar
3. Nákupná objednávka → `New Purchase Invoice`, keď príde faktúra

Nový doklad je prepojený s tým, z ktorého vznikol.

`Copy to` funguje aj smerom z predaja do nákupu. Ak tovar kupujete až vtedy, keď si ho zákazník objedná, otvorte predajnú ponuku, predajnú objednávku alebo predajnú faktúru a použite `Copy to` → `New Purchase Order`. Riadky sa prenesú a vy vyberiete dodávateľa. Keď riadky pochádzajú od viacerých dodávateľov, skopírujte doklad raz pre každého z nich a vymažte riadky, ktoré sa ho netýkajú.

## Nákupné ponuky

Zapnite `Purchase Quotes`. Používajte ich na evidenciu ponúk od dodávateľov alebo na odoslanie dopytu.

Zaškrtnite `Request for quotation` a vznikne doklad, ktorý uvádza, čo chcete, bez cien. Ten pošlete dodávateľom.

Keď dodávateľ odpovie, buď dopyt upravte, zrušte zaškrtnutie `Request for quotation` a doplňte jeho ceny, alebo dopyt nechajte tak, ako je, a jeho ponuku zadajte ako druhú nákupnú ponuku. Pri druhom spôsobe vám zostane záznam o oboch.

| Stav | Kedy |
|---|---|
| `Active` | Otvorená |
| `Accepted` | Vznikla z nej nákupná objednávka alebo nákupná faktúra |
| `Cancelled` | Zaškrtli ste `Cancelled` |

## Nákupné objednávky

Zapnite `Purchase Orders`. Kliknite na `New Purchase Order`, zadajte dodávateľa a riadky a pošlite ju dodávateľovi cez `Email`, `PDF` alebo `Print`.

| Stĺpec | Význam |
|---|---|
| `Order Amount` | Hodnota objednávky |
| `Invoice Amount` | Súčet nákupných faktúr, ktoré sú s ňou prepojené |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` alebo `Invoiced` |
| `Qty on order` | Pri skladových položkách: čo ešte nebolo vyfakturované ani prijaté |
| `Status` | `Pending`, `Completed` alebo `Cancelled` |

Nákupná objednávka na skladové položky zvyšuje pri týchto položkách `Qty on order`. Vďaka tomu viete, že tovar je na ceste, skôr než ho omylom objednáte znova.

`Status` vám hovorí, či si objednávka ešte vyžaduje pozornosť:

- `Pending`, kým niektorá skladová položka na nej nebola vyfakturovaná ani prijatá.
- `Completed`, len čo bola každá skladová položka na nej buď vyfakturovaná, alebo prijatá, podľa toho, čo nastane skôr.
- `Cancelled`, ak ste zaškrtli `Cancelled`.

Stačí jedno alebo druhé, pretože odvtedy Manager sleduje tovar za dodávateľa, nie za objednávku. Tovar vyfakturovaný, ale ešte neprijatý sa zobrazuje v stĺpci `Qty to receive`. Tovar prijatý, ale ešte nevyfakturovaný sa zobrazuje v stĺpci `Qty awaiting invoice`. Oba stĺpce sú na kartách `Suppliers` a `Inventory Items`. Objednávka v stave `Completed` teda ešte môže čakať na tovar alebo na faktúru, a hľadať to treba práve tam. Dôvody nájdete v časti [Prečo to funguje takto](/inventory/quantities/#why-it-works-this-way).

Objednávka bez skladových položiek je v stave `Completed`, len čo súčet s ňou prepojených faktúr dosiahne hodnotu v stĺpci `Order Amount`. Ak má objednávka skladové položky aj iné riadky, `Status` sa riadi iba skladovými položkami, preto skontrolujte aj `Invoice Status`.

Riadky nákupnej objednávky môžu mať uvedený `Project`. Karta [Projekty](/accountants/divisions-and-projects/) zobrazuje nevyfakturované nákupné objednávky ako zazmluvnené náklady.

Pri objednávke, ktorá sa nezrealizuje, zaškrtnite `Cancelled`.

## Príjemky

Príjemka zaznamenáva, že tovar fyzicky prišiel. Obsahuje množstvá, ceny nie.

### Potrebujem príjemky?

| Vaša situácia | Používať príjemky? |
|---|---|
| Nedržíte zásoby | Nie |
| Tovar a faktúra prichádzajú spolu alebo takmer naraz | Nie. Na nákupných faktúrach zaškrtnite `Also acts as goods receipt` |
| Tovar prichádza pred faktúrou alebo po nej a potrebujete vedieť, čo ešte neprišlo | Áno |
| Máte viac skladov a potrebujete evidovať, kam tovar išiel | Áno |

::: warning Ak kupujete skladové položky, vyberte si jednu z dvoch možností
Nákupnou faktúrou na skladové položky sa tovar v Manageri stáva vaším, ale na policu sa vám ňou nedostane. Čaká v stĺpci `Qty to receive`, kým nezadáte príjemku alebo kým faktúra nemá zaškrtnuté `Also acts as goods receipt`.

Ak príjemky nechcete, zaškrtnite `Also acts as goods receipt` v časti `Form Defaults` pre nákupné faktúry.
:::

### Vytvorte príjemku

Zapnite `Goods Receipts`. Skopírujte ju z nákupnej objednávky alebo faktúry, alebo kliknite na `New Goods Receipt`.

| Pole | Čo zadať |
|---|---|
| `Date` | Kedy tovar prišiel |
| `Reference` | Vaše číslo alebo číslo dodacieho listu dodávateľa |
| `From` | Dodávateľ |
| `To` | Sklad, do ktorého tovar išiel |
| Prepojenia na objednávku a faktúru | Nákupná objednávka a nákupná faktúra |
| Riadky | `Item`, `Qty` |

Príjemka zvyšuje `Qty on hand`. Ak dodávateľ tovar už vyfakturoval, znižuje `Qty to receive`. Ak nie, zvyšuje `Qty awaiting invoice`, ktoré opäť klesne, keď zadáte nákupnú faktúru. Pozrite si [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

## Neúplné dodávky

Dodávateľ pošle 80 zo 100 objednaných kusov.

1. Príjemka na 80. `Qty on hand` stúpne o 80 a `Qty awaiting invoice` ukazuje 80, kým nezadáte faktúru.
2. Ak vyfakturuje všetkých 100, `Qty to receive` ukazuje 20, kým nepríde zvyšok.
3. Ak vyfakturuje iba 80, objednávka má stav `Partially Invoiced` a `Qty on order` ukazuje 20.
