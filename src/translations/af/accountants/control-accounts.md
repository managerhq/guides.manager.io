---
title: "Kontrolerekeninge"
description: "Die balansstaatlyne wat jou kliënte, verskaffers, bankrekeninge en ander hulpgrootboeke saamtel, en hoe om hulle te verdeel."
sourceHash: "9ddcd3f29660"
---
'n Kontrolerekening is een lyn op die balansstaat wat vir baie individuele saldo's staan.

::: owner
`Accounts receivable` op jou balansstaat sê dat kliënte jou altesaam 12,400 skuld. Dit sê nie wie nie. Die oortjie `Customers` sê dit wel: elke kliënt het sy eie saldo, en die saldo's tel op tot 12,400. Die lyn op die balansstaat is die kontrolerekening. Die lys van kliënte daaragter word 'n hulpgrootboek genoem.
:::

## Die kontrolerekeninge wat Manager skep

| Hulpgrootboek (oortjie) | Verstekkontrolerekening | Waar dit sit |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Bates |
| `Customers` | `Accounts receivable` | Bates |
| `Suppliers` | `Accounts payable` | Laste |
| `Inventory Items` | `Inventory on hand` | Bates |
| `Fixed Assets` | `Fixed assets, at cost` en `Fixed assets, accumulated depreciation` | Bates |
| `Intangible Assets` | `Intangible assets, at cost` en `Intangible assets, accumulated amortization` | Bates |
| `Investments` | `Investments` | Bates |
| `Employees` | `Employee clearing account` | Laste |
| `Capital Accounts` | `Capital Accounts` | Eienaarsbelang |
| `Special Accounts` | `Special Accounts` | Bates |

Elkeen verskyn wanneer jy die eerste rekord op sy oortjie byvoeg.

## Om 'n kontrolerekening op 'n transaksie te gebruik

Wanneer jy 'n kontrolerekening op 'n lyn kies, vra Manager watter subrekening jy bedoel:

- `Accounts receivable` vra na die `Customer` en, opsioneel, die `Invoice`.
- `Accounts payable` vra na die `Supplier` en, opsioneel, die `Invoice`.
- `Fixed assets, at cost` vra na die `Fixed asset`.
- `Capital Accounts` vra na die kapitaalrekening.
- `Employee clearing account` vra na die `Employee`.

As jy die subrekening leeg laat, kan Manager nie weet wie se saldo om te verander nie en boek dit die bedrag na `Suspense`.

## Waarom jy dalk meer as een wil hê

Die verstek gee jou een lyn per hulpgrootboek. Soms is dit nie genoeg nie:

| Situasie | Pasgemaakte kontrolerekeninge om te skep |
|---|---|
| 'n Kredietkaart is 'n skuld, nie 'n bate nie | 'n Kontrolerekening “Kredietkaarte” onder laste, vir bankrekeninge |
| Jy wil elke bank op sy eie lyn sien | Een kontrolerekening per bank |
| Lenings aan en van verwante partye, wat as spesiale rekeninge gehou word | “Lenings ontvangbaar” onder bates en “Lenings betaalbaar” onder laste |
| Voertuie en masjinerie afsonderlik getoon | “Voertuie teen kosprys”, “Masjinerie teen kosprys”, en ooreenstemmende rekeninge vir opgehoopte waardevermindering |
| Grondstowwe en klaarprodukte afsonderlik getoon | Twee kontrolerekeninge vir voorraad |
| Handels- en niehandelsdebiteure | Twee kontrolerekeninge vir kliënte |
| Lone betaalbaar en personeellenings | Twee kontrolerekeninge vir werknemers |

## Skep 'n pasgemaakte kontrolerekening

1. Gaan na `Settings` → `Control Accounts`.
2. Kies die soort hulpgrootboek waarvoor dit bedoel is.
3. Klik op `New Control Account`.
4. Voer 'n `Name` in, opsioneel 'n `Code`, en kies die `Group` op die balansstaat waar dit hoort. Klik op `Create`.

## Wys rekords daaraan toe

Sodra daar ten minste een pasgemaakte kontrolerekening vir 'n hulpgrootboek bestaan, het elke rekord in daardie hulpgrootboek 'n veld `Control account` op sy vorm.

1. Maak die rekord met `Edit` oop: die bankrekening, kliënt, vaste bate en so meer.
2. Kies die kontrolerekening in `Control account`.
3. Klik op `Update`.

As jy die veld leeg laat, bly die rekord op die verstekkontrolerekening. Vaste bates het twee velde, een vir koste en een vir opgehoopte waardevermindering.

Al die rekord se transaksies, verlede en toekomstig, skuif dadelik na die nuwe kontrolerekening. As geen rekord die verstekkontrolerekening meer gebruik nie, verdwyn dit uit die tabel van rekeninge. Dit bly steeds die verstek: 'n nuwe rekord met 'n leë `Control account`-veld bring dit terug.

::: example Vaste bates volgens kategorie
'n Besigheid wil grond en geboue, motorvoertuie en meubels op afsonderlike lyne hê, elk met sy eie opgehoopte waardevermindering.

1. Skep onder `Settings` → `Control Accounts` drie kontrolerekeninge vir vaste bates teen kosprys: “Grond en geboue”, “Motorvoertuie” en “Meubels”.
2. Skep nog drie vir opgehoopte waardevermindering: “Grond en geboue, opgehoopte waardevermindering” en dieselfde vir die ander twee.
3. Plaas al ses in dieselfde balansstaatgroep, sodat elke kostelyn by sy waardeverminderingslyn sit.
4. Wysig elke bate op die oortjie `Fixed Assets` en kies sy twee kontrolerekeninge.
:::

::: example 'n Kredietkaart
1. `Settings` → `Control Accounts`, soort bankrekeninge, `New Control Account`, naam “Kredietkaarte”, groep `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, naam “Company Visa”, `Control account` “Kredietkaarte”.
3. Teken kaartaankope aan as betalings uit “Company Visa”. Teken die afbetaling van die kaart aan as 'n tussenrekening-oorplasing van jou bankrekening na “Company Visa”.

Die kaart se saldo verskyn nou onder laste.
:::

## Wanneer jy een nie meer nodig het nie

Maak die kontrolerekening met `Edit` oop en merk `Inactive`. Dit word uit aftreklyste versteek en behou sy geskiedenis. Net kontrolerekeninge wat jy self geskep het, kan onaktief gemaak word, nie die ingeboudes nie.
