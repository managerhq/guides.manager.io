---
title: "Nákupné ponuky, objednávky a príjemky"
navTitle: "Objednávky a príjemky"
description: "Pýtajte si od dodávateľov ceny, zadávajte objednávky a evidujte príchod tovaru oddelene od faktúry."
sourceHash: "a1ae255f2e3c"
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
| `Qty on order` | Pri skladových položkách: čo má ešte prísť |
| `Delivery Status` | `Pending`, kým `Qty on order` nie je nula, potom `Delivered` |

Nákupná objednávka na skladové položky zvyšuje pri týchto položkách `Qty on order`. Vďaka tomu viete, že tovar je na ceste, skôr než ho omylom objednáte znova.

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

Príjemka zvyšuje `Qty on hand` a znižuje `Qty to receive`. Pozrite si [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

## Neúplné dodávky

Dodávateľ pošle 80 zo 100 objednaných kusov.

1. Príjemka na 80. `Qty on hand` stúpne o 80.
2. Ak vyfakturuje všetkých 100, `Qty to receive` ukazuje 20, kým nepríde zvyšok.
3. Ak vyfakturuje iba 80, objednávka má stav `Partially Invoiced` a `Qty on order` ukazuje 20.
