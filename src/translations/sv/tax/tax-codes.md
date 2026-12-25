---
title: "Momskoder"
description: "Ställ in försäljningsskatt, moms eller GST. Skattesatser, sammansatta skatter, omvänd skattskyldighet och kontot där momsen samlas."
sourceHash: "c373a0837853"
---
Om du tar ut försäljningsskatt, moms eller GST, eller kan få tillbaka skatten på det du köper, talar du om det för Manager med momskoder. En momskod är en namngiven skattesats som du sätter på en rad i en transaktion. Manager räknar sedan ut momsen och håller löpande reda på vad du är skyldig skattemyndigheten.

Om du inte är registrerad för någon sådan skatt hoppar du över det här avsnittet. Utan momskoder visas inte momsfälten.

::: tip Se först om det finns en färdig inställning
Öppna `Extensions` i det övre fältet. För många länder finns ett paket som skapar rätt momskoder, och ibland rapporter för momsdeklarationen, åt dig. Se [Tillägg](/customize/extensions/).
:::

## Hur moms fungerar i din bokföring

Moms som du tar ut av kunder är inte din intäkt. Du tar in den åt staten. Moms som du betalar till leverantörer är inte din kostnad, om du får dra av den. Båda går till ett enda konto i balansräkningen, `Tax payable`:

- Moms på försäljning ökar det du är skyldig.
- Moms på inköp minskar det.
- Saldot är det du ska betala till skattemyndigheten, eller det som den ska betala tillbaka till dig.

## Skapa en momskod

Gå till `Settings` → `Tax Codes` och klicka på `New Tax Code`.

| Fält | Vad du anger |
|---|---|
| `Name` | Det du ser när du väljer koden, till exempel ”GST 10%” eller ”Moms 20% normalskattesats” |
| `Label` | Valfritt. Det som skrivs ut på dokument i stället för namnet |
| Momssats | `Zero (0%)`, `Pass-through (100%)` eller `Custom %` |
| `Rate` | För `Custom %`: procentsatsen |
| `Account` | Dit momsen bokförs. Låt det stå kvar som `Tax payable` om du inte behöver separata konton |
| `Reverse charged` | Se nedan |
| `Custom sales invoice title`, `Custom credit note title` | Om fakturor som använder koden till exempel måste ha rubriken ”Skattefaktura” |
| `Inactive` | Döljer en kod som du inte längre använder |

### Vilka koder behöver jag?

Skapa en för varje behandling som din momsdeklaration kräver att du redovisar separat. En vanlig uppsättning:

| Kod | Skattesats | För |
|---|---|---|
| Normalskattesats | Ditt lands skattesats | De flesta försäljningar och inköp |
| Reducerad skattesats | En lägre skattesats | Varor och tjänster som beskattas med en reducerad skattesats |
| Nollskattesats | `Zero (0%)` | Skattepliktigt med 0 %, till exempel export. Redovisas ändå |
| Undantagen | `Zero (0%)` | Omsättning som är undantagen från skatteplikt, om deklarationen frågar efter summan |

En kod med nollskattesats beräknar ingen moms, men transaktionen visas i momsrapporterna. En rad helt utan momskod kommer inte med i momsrapporterna. Det är skillnaden mellan ”skattepliktigt med 0%” och ”har inget med moms att göra”.

## Flera skattesatser i en kod

På vissa håll tas två skatter ut på samma försäljning, till exempel en federal och en delstatlig skatt. Välj `Custom %`, sedan `Multiple rates`, och lägg till en rad för varje del med dess `Name`, `Rate` och `Account`. Skattesatserna läggs ihop, och rapporterna visar varje del.

Varje del beräknas för sig på radbeloppet. Om en skatt tas ut ovanpå en annan anger du den effektiva skattesatsen för den delen.

Om delarna betalas till olika myndigheter, eller på olika datum, ger du varje del ett eget skuldkonto. `Summary` visar då vad du är skyldig varje myndighet, och du betalar var och en med en betalning till dess eget konto.

::: example Skatt till delstat, county och kollektivtrafikdistrikt
En försäljning beskattas med 4 % av delstaten, 1.5 % av countyt och 0.75 % av ett kollektivtrafikdistrikt. En kod, ”Försäljningsskatt 6.25%”, har tre delar som bokförs på ”Skuld delstatlig försäljningsskatt”, ”Skuld countyskatt” och ”Skuld kollektivtrafikskatt”.

Försäljning som levereras utanför countyt belastas inte med countyskatten. För den skapar du en andra kod, ”Försäljningsskatt 4.75%”, med bara delarna för delstaten och kollektivtrafiken, som bokförs på samma två konton.
:::

Skapa en kod för varje kombination av delar som kan förekomma. När skattesatsen för en del ändras skapar du nya koder med den nya skattesatsen och behåller samma konton.

## Genomgång (100%)

Med `Pass-through (100%)` är hela radbeloppet moms. Använd den när du betalar enbart moms utan något nettobelopp, till exempel importmoms som betalas till tullen eller till en speditör.

## Omvänd skattskyldighet

Vid omvänd skattskyldighet köper du något utan att säljaren tar ut moms och måste själv redovisa momsen, som om du vore både säljare och köpare. Det är vanligt för tjänster som köps från utlandet.

Kryssa i `Reverse charged` på en kod med `Custom %`. Manager beräknar då momsen och bokför den två gånger, en gång som moms att betala och en gång som avdragsgill moms. De två tar ut varandra på `Tax payable`, beloppet du betalar till leverantören är oförändrat, och båda siffrorna visas i dina momsrapporter.

::: example Programvara köpt från utlandet för 1,000, med 5 % omvänd skattskyldighet
| Konto | Debet | Kredit |
|---|--:|--:|
| Datorkostnader | 1,000.00 | |
| Moms ing/utg | 50.00 | |
| Moms ing/utg | | 50.00 |
| Leverantörsskulder | | 1,000.00 |

Du betalar leverantören 1,000. Beloppet 50 redovisas både som moms på försäljning och som moms på inköp för den här koden.
:::

En kod med nollskattesats skulle ge samma saldo, men momsdeklarationer brukar fråga efter båda siffrorna. Det är det en kod för omvänd skattskyldighet är till för.

## Schablonbeskattning

I ett system med schablonsats tar du ut normalskattesatsen av kunderna men betalar en lägre procentsats till skattemyndigheten, och du drar inte av moms på inköp. Mellanskillnaden får du behålla som intäkt.

Lägg upp detta som en kod med `Multiple rates` och två delar:

| Del | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Den moms som kunden ser | Till exempel ”GST” | 10 | Ditt momskonto |
| Den del du behåller | Lämna tomt | -3 | Samma momskonto |

Kunden debiteras 10 %. Bara 7 % stannar på momskontot. Övriga 3 % läggs till på intäktskontot på raden.

::: example En försäljning på 100 med den här koden
| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar | 110.00 | |
| Försäljning | | 103.00 |
| Moms ing/utg | | 7.00 |
:::

Båda delarna beräknas på beloppet före moms. Om ditt system anger sin procentsats som en andel av summan inklusive moms räknar du först om den. I ett sådant system använder du ingen momskod på inköp: registrera dem med momsen inräknad i kostnaden.

## Separata momskonton

Som standard bokförs alla koder på `Tax payable`. Om du behöver separata saldon, till exempel för två olika skatter som betalas till två myndigheter, skapar du skuldkonton i din [kontoplan](/accountants/chart-of-accounts/) och väljer dem i `Account` på momskoden.

## Låt momskoderna fyllas i av sig själva

Du vill sällan välja momskod för hand på varje rad.

| Ange standardvärdet på | Var | Effekt |
|---|---|---|
| Ett konto | `Settings` → `Chart of Accounts` → kontot → `Autofill` → `Tax Code` | När du väljer kontot på en rad fylls koden i |
| En lagerartikel eller icke-lagerartikel | Artikeln → `Autofill` → `Tax Code` | När du väljer artikeln fylls koden i |

## Ändra en skattesats

När staten ändrar en skattesats **skapar du en ny momskod** för den nya skattesatsen och markerar den gamla som `Inactive`. Ändra inte skattesatsen på den befintliga koden: då räknas momsen om på alla tidigare transaktioner som har använt den.

En inaktiv kod erbjuds inte längre när du väljer momskod på en rad. Tidigare transaktioner behåller den, och du kan ta bort krysset i `Inactive` om koden börjar användas igen. En kod som har använts kan inte raderas. Om du byter namn på den gamla koden, till exempel till ”GST 10% (till 2025)”, blir gamla rapporter lättare att läsa.

## Nästa steg

- [Moms på transaktioner](/tax/tax-on-transactions/): belopp inklusive och exklusive moms.
- [Momsrapporter](/tax/tax-reports/): siffrorna till din deklaration och betalning av momsen.
