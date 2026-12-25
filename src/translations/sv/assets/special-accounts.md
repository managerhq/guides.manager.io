---
title: "Specialkonton"
description: "En flexibel plats för lån, depositioner, innehållna belopp och allt annat som du behöver många separata saldon för."
sourceHash: "d98f10bb54f2"
---
Ibland behöver du många konton av samma slag, vart och ett med sitt eget saldo, som varken är kunder, leverantörer, medarbetare eller bankkonton. Att skapa ett separat konto i kontoplanen för vart och ett skulle göra balansräkningen rörig. Specialkonton löser det.

Ett specialkonto fungerar som en kund eller leverantör: det har ett eget saldo, och alla specialkonton av ett slag summeras till en rad i balansräkningen.

## Vad de är bra för

| Användning | Varje specialkonto är | Kontrollkonto under |
|---|---|---|
| Lån du har tagit | Ett lån | Skulder |
| Lån du har lämnat | En låntagare | Tillgångar |
| Depositioner som du förvaltar åt kunder eller hyresgäster | En kund eller hyresgäst | Skulder |
| Depositioner du har betalat | En hyresvärd eller leverantör | Tillgångar |
| Innehållna belopp enligt kontrakt | Ett kontrakt | Tillgångar eller skulder |
| Klientmedel | En klient | Skulder |
| Avräkningskonton för styrelseledamöter eller aktieägare | En person | Skulder eller tillgångar |
| Presentkort och tillgodokvitton | Ett kort eller en kund | Skulder |

Specialkonton är enbart balanskonton. De kan inte användas för intäkter eller kostnader.

## Kom igång

1. Aktivera `Special Accounts` med `Customize`.
2. Bestäm var de hör hemma i balansräkningen. Som standard summeras alla specialkonton till en rad som heter `Special Accounts` under tillgångar. För skulder, eller för att hålla isär olika slag, skapar du egna kontrollkonton: `Settings` → `Control Accounts`, för specialkonton, `New Control Account`, med ett namn som ”Låneskulder” och rätt grupp i balansräkningen. Se [Kontrollkonton](/accountants/control-accounts/).
3. Klicka på `New Special Account`.

| Fält | Vad du anger |
|---|---|
| `Name` | Till exempel ”Maskinlån, First Bank” |
| `Code` | Valfritt |
| `Currency` | Om saldot förs i en utländsk valuta |
| `Tax Code` | En standardmomskod för transaktioner på kontot, om det finns någon |
| `Division` | Om du använder avdelningar |
| `Control account` | Det kontrollkonto som specialkontot summeras till |

## Använd det

På en rad i en inbetalning, betalning, faktura eller journalpost väljer du kontrollkontot (till exempel ”Låneskulder”) och därefter specialkontot.

::: example Ett lån
1. Kontrollkontot ”Låneskulder” under skulder. Specialkontot ”Maskinlån, First Bank” i det.
2. Lånet betalas ut: inbetalning på 30,000 mot ”Låneskulder” → ”Maskinlån, First Bank”.
3. Varje månad betalar du 900, varav 200 är ränta: betalning med två rader, 700 mot specialkontot och 200 mot ett konto för ”Räntekostnader”.

Fliken `Special Accounts` visar det saldo som återstår att betala.
:::

::: example En kunds deposition
1. Kontrollkontot ”Mottagna kunddepositioner” under skulder. Ett specialkonto per kund.
2. Depositionen tas emot: inbetalning mot specialkontot.
3. Depositionen betalas tillbaka: betalning mot specialkontot.
:::

::: example Klientmedel
En fastighetsförvaltare tar in hyror åt ägarna till de fastigheter hon sköter. Hon skapar kontrollkontot ”Skuld för klientmedel” under skulder och ett specialkonto för varje fastighet. Mottagna hyror går till fastighetens specialkonto. Pengar som betalas vidare till ägaren, eller används för fastigheten, tas därifrån. Balansräkningen visar en enda rad hur många fastigheter hon än förvaltar, och fliken `Special Accounts` visar vad som förvaltas för var och en.
:::

::: example Tillgodokvitton
1. Kontrollkontot ”Tillgodokvitton” under skulder. Ett specialkonto för varje presentkort eller kund.
2. Ett presentkort säljs för 400: inbetalning mot specialkontot.
3. Kunden köper något för 500 och använder kortet: en inbetalning med två rader, 500 mot ditt försäljningskonto och −400 mot specialkontot. Kunden betalar de återstående 100.

Specialkontot är tillbaka på noll, så samma tillgodohavande kan inte användas två gånger. Du kan slå upp en kunds saldo på fliken `Special Accounts` även om kunden har glömt kortet.
:::

När ett specialkonto har spelat ut sin roll, till exempel ett lån som är återbetalt, redigerar du det och markerar `Inactive`. Det kan inte raderas så länge transaktioner hänvisar till det.

## Specialkonto eller något annat?

| Du behöver | Använd |
|---|---|
| Ett eller två lån | Ett vanligt skuldkonto i kontoplanen räcker |
| Många saldon av samma slag | Specialkonton |
| Ett saldo per ägare | [Kapitalkonton](/assets/capital-accounts/) |
| Ett saldo per kund för varor och tjänster | [Kunder](/sales/customers/) |
| En förskottsbetalning från en kund för en kommande faktura | Kundens eget konto: se [Få betalt](/sales/getting-paid/) |
