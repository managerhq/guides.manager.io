---
title: "Gebruikers en toestemmings"
description: "Gee op die bediener- en wolk-edisie elke persoon hul eie aanmelding en besluit wat hulle kan sien en doen."
sourceHash: "51271923cc98"
---
Die lessenaar-edisie het een gebruiker, wat alles kan doen, en geen aanmelding nie. Die oortjie `Users` sê daar net vir jou dat toegang vir meer as een gebruiker die bediener- of wolk-edisie vereis.

Op die **bediener- en wolk-edisie** het elke persoon sy eie gebruikersnaam en wagwoord, en jy besluit wat elkeen mag sien.

## Twee rolle

| Rol | Kan |
|---|---|
| `Administrator` | Elke besigheid sien. Besighede byvoeg en verwyder. Gebruikers byvoeg, verander en verwyder |
| `Restricted user` | Net die besighede sien wat jy toewys, en binne elkeen net wat jy toelaat |

Hou die aantal administrateurs klein.

Die gebruiker met die gebruikersnaam “administrator” is ingebou. Dit bestaan altyd en is altyd 'n administrateur. Ander administrateurs, wat jy self byvoeg, het dieselfde magte.

::: warning Administrateurs sien elke besigheid
As jy die boeke van verskeie onverwante kliënte op een bediener of wolkrekening hou, moenie 'n kliënt se personeel administrateurs maak nie: hulle sou jou ander kliënte sien. Maak die persoon in beheer van 'n besigheid 'n `Restricted user`, wys net daardie besigheid toe, en gee `Full access` daartoe.
:::

## Voeg 'n gebruiker by

1. Klik `Users` op die boonste balk.
2. Klik `New User`.

| Veld | Wat om in te voer |
|---|---|
| `Name` | Die persoon se naam |
| `Email address` | Nodig om 'n wagwoord per e-pos te herstel |
| `Username` | Wat hulle intik om aan te meld. Dit word in kleinletters gestoor |
| `Password` | Hul eerste wagwoord. Hulle kan dit verander |
| `Role` | `Administrator` of `Restricted user` |
| `Businesses` | Vir 'n beperkte gebruiker: watter besighede hulle kan oopmaak |
| `Enforce multi-factor authentication` | Vereis by aanmelding 'n kode uit 'n verifikasietoepassing |

3. Klik `Create`.

'n Beperkte gebruiker aan wie 'n besigheid toegewys is, kan dit oopmaak, maar sien niks daarbinne totdat jy sy toestemmings stel nie.

'n Gebruiker hoef nie een persoon te wees nie. 'n Span wat pligte deel, kan 'n aanmelding deel, maar dan kan `History` jou nie sê wie van hulle 'n verandering gemaak het nie.

## Stel toestemmings

Klik op die skerm `Users` op 'n besigheid onder die gebruiker se naam. Of gaan, binne die besigheid, na `Settings` → `User Permissions`.

Kies die `Access type`:

| Toegangstipe | Gee |
|---|---|
| `Full access` | Alles in daardie besigheid, insluitend `Backup`, `History`, `Rename` en `Customize` |
| `Custom access` | Net wat jy merk |

Met `Custom access` merk jy individuele **oortjies**, individuele **verslae** en individuele **verstellings**. Vir elke oortjie kies jy 'n vlak:

| Vlak | Die gebruiker kan |
|---|---|
| `View` | Kyk |
| `View, Create` | Kyk en byvoeg |
| `View, Create, Update` | Kyk, byvoeg en verander |
| `View, Create, Update, Delete` | Alles op daardie oortjie |

As jy toegang tot `Bank and Cash Accounts` gee, kan jy die gebruiker ook tot bepaalde rekeninge beperk.

### Wie toestemmings kan stel

Administrateurs, en enige beperkte gebruiker met `Full access` tot die besigheid. So 'n gebruiker bestuur die besigheid volledig, insluitend die toestemmings van sy ander gebruikers, onder `Settings` → `User Permissions`: klik `New User Permissions` en tik die persoon se `Username` presies in. Wat hulle nie kan doen nie, is om gebruikers te skep of besighede aan hulle toe te wys. Net 'n administrateur kan.

Toestemmings word binne die besigheid gestoor, teen die gebruikersnaam. Jy kan hulle voorberei voordat die besigheid aan die gebruiker gegee is. Hulle tree in werking wanneer 'n administrateur dit toewys.

'n Gebruiker met `Custom access` kan nie `User Permissions` oopmaak nie. As 'n gebruiker met volle toegang sy eie toegang na `Custom access` verander, kan hy dit nie terugverander nie. 'n Administrateur moet dit doen.

### Voorbeelde

| Persoon | Toestemmings |
|---|---|
| 'n Verkoopsassistent wat fakture uitreik | `Customers`: Sien, Skep, Werk by. `Sales Invoices` en `Sales Quotes`: Sien, Skep, Werk by. Niks anders nie |
| 'n Pakhuiswerker | `Inventory Items`: Sien. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Sien, Skep |
| 'n Produksiebestuurder | `Inventory Items`: Sien. `Production Orders`: Sien, Skep |
| 'n Kredietbeheerder wat betalings opvolg | `Customers` en `Sales Invoices`: Sien. `Receipts`: Sien, Skep. `Credit Notes` en `Late Payment Fees`: Sien, Skep, Werk by. Die verslag oor verouderde debiteure. Geen `Summary` nie |
| Iemand wat personeelrekords byhou | Net `Employees` |
| 'n Boekhouer | Die meeste oortjies met Sien, Skep, Werk by, Skrap. Verslae. Geen `Settings` → `Lock Date` nie |
| Jou rekenmeester | `Full access` |
| 'n Eienaar wat net wil kyk | `Summary` en verslae: Sien |

`View, Create` sonder `Update` pas by rekords wat nie verander behoort te word nadat hulle ingevoer is nie, soos kwitansies: die persoon kan een byvoeg, maar moet iemand anders vra om dit reg te stel. Sensitiewe oortjies, soos `Capital Accounts` en `Payslips`, kan aan die eienaars oorgelaat word.

Iemand wat geen toegang tot 'n oortjie het nie, sien nie die oortjie nie. Iemand sonder toegang tot `Summary` en die verslae kan nie jou wins sien nie.

## Kyk wat 'n gebruiker sien

Op die skerm `Users` meld `Impersonate` jou as daardie gebruiker aan, sodat jy presies kan sien wat hulle sien. Meld af om na jou eie rekening terug te keer.

## Aanmelding

Gebruikers gaan na die adres van jou bediener of wolkrekening, voer hul gebruikersnaam in, klik `Next`, voer dan hul wagwoord in en klik `Login`.

### Multifaktor-verifikasie

As `Enforce multi-factor authentication` gemerk is, word 'n QR-kode by die gebruiker se volgende aanmelding gewys. Hulle skandeer dit met 'n verifikasietoepassing op hul foon. Van dan af vereis aanmelding ook die sessyferkode uit die toepassing.

Skakel dit ten minste vir administrateurs aan.

### Wagwoorde

- Gebruikers verander hul eie wagwoord deur op hul naam op die boonste balk te klik.
- 'n Administrateur kan op die skerm `Users` vir enigiemand 'n nuwe wagwoord stel.
- Op die bediener-edisie verskyn 'n skakel `Forgot password?` op die aanmeldskerm as die bediener opgestel is om e-pos te stuur. Sien [Bediener-edisie](/admin/server-edition/).

## Wanneer iemand vertrek

Skrap hul gebruiker op die skerm `Users`, of verander hul wagwoord. Wat hulle ingevoer het, bly, en `History` wys steeds hul naam daarby.

## Wie het wat gedoen

`History`, regs bo in elke besigheid, teken elke skepping, verandering en skrapping aan met die gebruiker se naam en die tyd. Sien [Geskiedenis, opdaterings en instandhouding](/admin/history-and-updates/).

## Jou logo op die aanmeldskerm

Op die skerm `Users` laat die prentknoppie langs `New User` jou 'n logo oplaai wat op die aanmeldblad gewys word. Die lêer moet 'n PNG kleiner as 1 MB wees.

Daar is een aanmeldlogo vir die hele installasie. Elke gebruiker van elke besigheid sien dit, sodat 'n rekenmeesterspraktyk wat sy kliënte huisves, sy eie logo daar kan wys. Dit het niks te doen met die logo wat op 'n besigheid se dokumente gedruk word nie; dié word onder `Settings` → `Business Details` gestel.

## Kliënte wat na hul eie fakture kyk

Dit is 'n ander funksie: 'n kliënteportaal. Sien [Kliënte](/sales/customers/).
