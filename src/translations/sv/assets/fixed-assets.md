---
title: "Anläggningstillgångar och avskrivningar"
description: "Registrera utrustning, fordon och byggnader, fördela kostnaden över de år du använder dem och hantera försäljning eller utrangering."
sourceHash: "60f9b8881bfa"
---
En anläggningstillgång är något som företaget köper för att använda i flera år: ett fordon, en maskin, en dator, möbler, en byggnad. Anskaffningsvärdet är inte en kostnad för det år du köper tillgången. Det fördelas över nyttjandeperioden. Den del som belastar varje år kallas **avskrivning**.

::: owner
Du köper en skåpbil för 20,000 och räknar med att använda den i fem år. Om hela beloppet på 20,000 belastade årets resultat skulle det här året se förfärligt ut och de fyra följande alldeles för bra, trots att skåpbilen gjorde lika stor nytta varje år. Med avskrivning får varje år bära sin del.
:::

## De tre kontona

| Konto | Typ | Innehåller |
|---|---|---|
| `Fixed assets, at cost` | Tillgång | Vad du har betalat för tillgångarna |
| `Fixed assets, accumulated depreciation` | Tillgång (negativ) | Alla avskrivningar som har gjorts hittills |
| `Fixed assets - depreciation` | Kostnad | Periodens avskrivningar |

**Bokfört värde** = anskaffningsvärde − ackumulerade avskrivningar. Det är det värde tillgången tas upp till i balansräkningen.

## 1. Skapa tillgången

Aktivera `Fixed Assets` med `Customize`. Klicka på `New Fixed Asset`.

| Fält | Vad du anger |
|---|---|
| `Item code` | Valfritt: ett inventarienummer |
| `Item name` | Till exempel ”Skåpbil, ABC-123” |
| `Description` | Valfritt: serienummer, placering |
| `Depreciation rate` | Procent per år. Används av kalkylbladet för avskrivningar |
| `Division` | Om du använder avdelningar |
| Kontrollkonton | Om du har skapat egna, för anskaffningsvärde och för ackumulerade avskrivningar |
| `Custom depreciation expense account` | För att bokföra den här tillgångens avskrivningar på ett annat kostnadskonto |

Det finns inget fält för anskaffningsvärdet. Det kommer från den transaktion du köpte tillgången med.

## 2. Registrera köpet

På betalningen eller inköpsfakturan för tillgången:

1. Välj kontot `Fixed assets, at cost` på raden.
2. Välj tillgången i fältet `Fixed asset` som då visas.
3. Ange beloppet.

| Konto | Debet | Kredit |
|---|--:|--:|
| Anläggningstillgångar, till kostpris (Skåpbil) | 20,000.00 | |
| Kontantkonto och motsvarande | | 20,000.00 |

Tillgångens `Acquisition cost` visas nu på fliken `Fixed Assets`.

Att skapa tillgången bokför ingenting. Tills du registrerar köpet ligger den på fliken `Fixed Assets` utan anskaffningsvärde. Vilket dokument du använder beror på hur du betalade:

| Hur du köpte den | Registrera |
|---|---|
| Betalade direkt från ett bank- eller kontantkonto | Betalning |
| På kredit från en leverantör | [Inköpsfaktura](/purchases/purchase-invoices/) |
| Någon betalade ur egen ficka | [Kostnadsutlägg](/purchases/expense-claims/) |
| Med ett lån som betalades ut direkt till säljaren | [Journalpost](/accountants/journal-entries/): debitera `Fixed assets, at cost` → tillgången, kreditera lånekontot |

::: note Amorteringar på lånet hör inte till tillgången
När ett lån betalar en tillgång skapar du först ett skuldkonto för lånet. Amorteringarna går till det lånekontot och räntan till ett kostnadskonto. De ändrar inte tillgångens anskaffningsvärde, avskrivningar eller bokförda värde.
:::

Senare utgifter som förbättrar tillgången, till exempel en ny motor, läggs till på samma sätt. Reparationer och service är vanliga kostnader.

Om du ägde tillgången redan innan du började med Manager anger du dess anskaffningsvärde och avskrivningarna hittills under `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Registrera avskrivningar

Manager skriver inte av automatiskt. Du registrerar avskrivningarna själv, vanligen en gång om året eller en gång i månaden.

Aktivera `Depreciation Entries`. Klicka på `New Depreciation Entry`.

| Fält | Vad du anger |
|---|---|
| `Date` | Periodens sista dag |
| `Reference`, `Description` | Valfritt |
| Rader | `Fixed asset` och `Amount` för varje tillgång |

| Konto | Debet | Kredit |
|---|--:|--:|
| Anläggningstillgångar - avskrivningar | 4,000.00 | |
| Anläggningstillgångar, ackumulerade avskrivningar (Skåpbil) | | 4,000.00 |

Manager summerar det du registrerar. På fliken `Fixed Assets` klickar du på en tillgångs belopp under `Depreciation` för att se alla poster som har gjorts för den.

::: example Linjär avskrivning, månadsvis
En förpackningsmaskin kostar 10,500 och bör hålla i 10 år, det vill säga 120 månader. Varje månad registrerar du 10,500 ÷ 120 = 87.50.
:::

### Låt Manager räkna ut det

`Reports` → `Depreciation Calculation Worksheet` räknar ut beloppen åt dig.

1. Klicka på `New Report` och ange perioden.
2. För varje tillgång visas den avskrivning som rapporten räknar fram, den avskrivning du redan har registrerat för perioden och skillnaden.
3. Klicka på `New Depreciation Entry` i rapporten. Manager fyller i en avskrivningspost med skillnaderna, daterad periodens sista dag. Kontrollera beloppen, ändra dem du behöver och klicka på `Create`.

Kalkylbladet använder **degressiv avskrivning**: för varje period tillämpas tillgångens `Depreciation rate` på det bokförda värdet vid periodens början, i proportion till antalet dagar. Tillgångar som köps under perioden skrivs av från den dag du köpte dem.

Två saker att känna till:

- **Arbeta i datumordning.** Kalkylbladet utgår från varje tillgångs bokförda värde på periodens första dag. Om avskrivningen för en tidigare period inte har registrerats ännu är det bokförda värdet för högt, och då blir resultatet det också. Registrera tidigare perioder först.
- **Satsen gäller per 365 dagar.** En dags avskrivning är årssatsen ÷ 365, så ett skottår blir en aning högre än ett vanligt år.

### Två metoder i jämförelse

| Metod | Varje års avskrivning | Mönster |
|---|---|---|
| Linjär | Anskaffningsvärde × sats | Lika stor varje år, ned till noll |
| Degressiv | Bokfört värde × sats | Större i början, mindre senare, aldrig riktigt noll |

<div data-widget="depreciation"></div>

Om du använder linjär avskrivning, eller någon annan metod som dina skatteregler föreskriver, räknar du ut beloppen själv och skriver in dem i avskrivningsposten. Kalkylbladet är ett hjälpmedel, inget krav.

## Läs fliken Anläggningstillgångar

| Kolumn | Betydelse |
|---|---|
| `Acquisition cost` | Summan av det du har betalat |
| `Depreciation` | Ackumulerade avskrivningar |
| `Book value` | Anskaffningsvärde minus avskrivningar |
| `Status` | `Active` eller `Disposed` |

`Reports` → `Fixed Asset Summary` visar anskaffningsvärde, avskrivningar och bokfört värde för en period: ett anläggningsregister.

## 4. Sälj eller utrangera en tillgång

När en tillgång säljs, utrangeras, går förlorad eller skänks bort tar du bort den ur balansräkningen. Annars fortsätter anskaffningsvärde och ackumulerade avskrivningar att växa med tillgångar som du inte längre har.

Gör det i den här ordningen:

1. **Gör avskrivningar** fram till avyttringsdatumet, om det är din princip att göra så.
2. **Om du sålde tillgången: registrera försäljningen först.** Registrera en inbetalning (Manager kallar den ”Kvitto”), eller en försäljningsfaktura om köparen betalar senare, daterad senast på avyttringsdatumet. Välj kontot `Fixed assets, at cost` på raden och därefter tillgången, och ange försäljningspriset. Det minskar det värde tillgången står till i din bokföring.
3. **Markera den som avyttrad.** Redigera tillgången, markera `Disposed fixed asset`, ange `Date of disposal` och klicka på `Update`.

På avyttringsdatumet tar Manager bort det som finns kvar för tillgången på `Fixed assets, at cost` och på `Fixed assets, accumulated depreciation` och för skillnaden till kostnadskontot `Fixed assets - loss on disposal`. Vill du använda ett annat konto väljer du det i fältet `Account` som visas bredvid datumet.

Eftersom försäljningspriset redan har dragits av från tillgången är det belopp som hamnar på `Fixed assets - loss on disposal` det bokförda värdet minus försäljningspriset: din förlust på försäljningen. Om du sålde för mer än det bokförda värdet blir det en negativ kostnad, alltså en vinst. Om du utrangerade tillgången utan att få något för den blir det hela det bokförda värdet.

::: example
Skåpbilen kostade 20,000 och har ackumulerade avskrivningar på 12,000, så dess bokförda värde är 8,000. Du säljer den för 9,500.

Inbetalningen:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontantkonto och motsvarande | 9,500.00 | |
| Anläggningstillgångar, till kostpris (Skåpbil) | | 9,500.00 |

Avyttringen, som Manager gör:

| Konto | Debet | Kredit |
|---|--:|--:|
| Anläggningstillgångar, ackumulerade avskrivningar (Skåpbil) | 12,000.00 | |
| Anläggningstillgångar, till kostpris (Skåpbil) | | 10,500.00 |
| Anläggningstillgångar - förlust vid avyttring | | 1,500.00 |

En kredit på 1,500 på ett kostnadskonto: en vinst på försäljningen på 1,500.
:::

::: warning Registrera försäljningen innan du markerar rutan
En avyttrad tillgång kan inte längre väljas på nya transaktioner, och bara belopp som är daterade senast på avyttringsdatumet räknas med i avyttringen. Om du redan har avyttrat tillgången kan du antingen ta bort markeringen i rutan, registrera försäljningen och markera rutan igen, eller registrera inbetalningen direkt mot `Fixed assets - loss on disposal`. Resultatet blir detsamma i båda fallen.
:::

`Reports` → `Fixed Asset Summary` visar hela förloppet för en period. För varje tillgång visas köp under `Acquisition cost`, en försäljning som har registrerats enligt ovan under `Consideration received` och de belopp som togs bort vid avyttringen under `Profit (loss)`. En försäljning som har registrerats direkt mot `Fixed assets - loss on disposal` syns inte i den här rapporten, eftersom den inte bokfördes på tillgången.

En avyttrad tillgång ligger kvar på fliken `Fixed Assets` med statusen `Disposed`, och dess historik bevaras.

## Skriva av hela anskaffningsvärdet första året

Vissa skatteregler låter dig dra av hela anskaffningsvärdet för en tillgång det år du köper den. Skapa ändå tillgången och registrera köpet enligt ovan. Registrera sedan en avskrivningspost för hela anskaffningsvärdet. Tillgången står kvar i ditt register med ett bokfört värde på noll, och det är så det ska vara: du äger den fortfarande, och om du säljer den senare är försäljningspriset en vinst.

Om sådana regler kräver att tillgången används ett visst antal år håller du reda på det med [anpassade fält](/customize/custom-fields/) på anläggningstillgångar, till exempel det datum tillgången togs i bruk, den metod som användes och det datum perioden löper ut. När fälten visas som kolumner blir fliken `Fixed Assets` ett register som du kan kontrollera innan du avyttrar något.

## Inventarier av mindre värde

De flesta företag sätter en gräns under vilken ett inköp helt enkelt är en kostnad, även om det håller i flera år: en häftapparat, en stol. Dina skatteregler kan redan ha bestämt den gränsen åt dig.
