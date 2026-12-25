---
title: "Finansiella rapporter"
description: "Skapa resultaträkning, balansräkning, kassaflödesanalys och rapport över förändringar i eget kapital, med jämförelsekolumner."
sourceHash: "3a6493047119"
---
De finansiella rapporterna är de rapporter du lämnar till ägare, banker och skattemyndigheter. De finns på fliken `Reports` under `Financial Statements`.

## Så fungerar rapporter i Manager

Rapporter sparas, precis som dokument.

1. Klicka på ett rapportnamn. Du ser de rapporter av det slaget som du har skapat tidigare.
2. Klicka på `New Report`.
3. Fyll i formuläret och klicka på `Create`.

Rapporten räknas fram på nytt varje gång du öppnar den, så den speglar alltid dina aktuella data. För att göra årets version öppnar du förra årets, klickar på `Clone` och ändrar datumen.

Det Manager sparar är rapportens definition: datum, titel, kolumner och alternativ. Siffrorna sparas inte. Det får två följder:

- Du förlorar ingenting på att radera en sparad rapport. Du kan skapa den igen och få samma siffror, eftersom transaktionerna är orörda.
- Du kan lägga upp en rapport för hela året redan årets första dag. Varje gång du öppnar den visar den året hittills.

Varje siffra i en rapport går att klicka på för att se transaktionerna bakom den. Från en rapport kan du välja `Print`, skapa en `PDF`, skicka den med `Email` eller använda `Copy to clipboard` för att klistra in den i ett kalkylblad.

## Alternativ som de flesta rapporter har gemensamt

| Alternativ | Vad det gör |
|---|---|
| `Title`, `Description` | Rubriken på rapporten |
| Kolumner | En eller flera perioder. Se nedan |
| `Accounting method` | `Accrual basis` eller `Cash basis`. Se [Vinst är inte pengar](/concepts/profit-vs-cash/) |
| `Rounding` | Avrundar siffrorna, till exempel till hela enheter eller tusental |
| `Groups to collapse` | Visar en grupp av konton som en enda rad |
| `Show account codes` | Visar koder bredvid kontonamnen |
| `Exclude zero balances` | Utelämnar tomma konton |
| `Footer` | Text längst ned |

## Jämförelsekolumner

En rapport kan ha flera kolumner. Varje kolumn har sina egna datum och, i vissa rapporter, sin egen avdelning.

Klicka på `Add comparative column` för att lägga till en. Användningsområden:

| Du vill ha | Kolumner |
|---|---|
| I år mot förra året | Två kolumner med respektive års datum |
| Månad för månad | Tolv kolumner, en per månad |
| Filial för filial | En kolumn per [avdelning](/accountants/divisions-and-projects/), samma datum |
| Perioden och ackumulerat | En kolumn för månaden, en för året hittills |

## Resultaträkning

Intäkter minus kostnader för en period. Varje kolumn har datumen `From` och `To`, ett valfritt namn och en valfri avdelning.

Uppställningen, med delsummor som bruttovinst, kommer från resultaträkningssidan av din [kontoplan](/accountants/chart-of-accounts/).

Så läser du den:

| Rad | Frågan den besvarar |
|---|---|
| Försäljning minus kostnad för sålda varor = bruttovinst | Säljer du för mer än vad varorna kostar dig? |
| Bruttovinst minus rörelsekostnader | Täcker den marginalen kostnaden för att driva företaget? |
| `Net profit (loss)` | Det som blir kvar |

`Profit and Loss Statement by Group` visar detaljerna i en grupp, vilket är praktiskt när gruppen är hopfälld i huvudrapporten.

## Balansräkning

Tillgångar, skulder och eget kapital en viss dag. Varje kolumn har ett enda datum i `Date`.

`Layout` styr uppställningen:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` innehåller allt resultat fram till rapportdatumet. Det finns ingen separat rad för ”årets resultat”: för den uppdelningen använder du rapporten över förändringar i eget kapital, som i Manager heter ”Kontoutdrag, förändringar eget kapital”.

`Balance Sheet by Group` visar detaljerna i en grupp.

## Kassaflödesanalys

Förklarar varför banksaldot har ändrats under en period, i tre avsnitt:

| Avsnitt | Typiskt innehåll |
|---|---|
| Löpande verksamhet | Pengar från kunder, pengar till leverantörer och personal, skatt |
| Investeringsverksamhet | Köp och försäljning av utrustning och investeringar |
| Finansieringsverksamhet | Upptagna och återbetalda lån, ägarnas insättningar och uttag |

Den finns i två varianter: `Direct method`, som listar in- och utbetalningar, och `Indirect method`, som utgår från resultatet och justerar för poster som inte är pengar.

Vilket avsnitt ett kontos rörelser hamnar i ställs in på kontot, i fältet `Cash Flow Statement`. Grupper för analysen skapas under `Settings` → `Cash Flow Statement Groups`.

## Kontoutdrag, förändringar eget kapital

För varje konto i eget kapital under en period: saldo vid periodens början, förändringar, saldo vid periodens slut. För `Retained earnings` visas periodens vinst eller förlust på en egen rad. Det är här du ser årets resultat skilt från tidigare års.

## Råbalans och huvudboken

Under `General Ledger`:

| Rapport | Visar |
|---|---|
| `Trial Balance` | Varje konto med sitt debet- eller kreditsaldo. Summa debet är lika med summa kredit |
| `General Ledger Summary` | För varje konto: ingående saldo, debet, kredit, utgående saldo |
| `General Ledger Transactions` | Varje bokning, för alla konton eller ett enda |

Det här är vad en redovisningskonsult eller revisor kommer att be om.

## Rapporter utifrån siffror du redan har

Ibland behöver du en rapport för en period som aldrig har registrerats i Manager: en bank ber om förra årets resultaträkning, eller så vill du ha tidigare år som jämförelsekolumner. Om du känner till summorna, till exempel från ett kalkylblad, behöver du inte registrera varje transaktion.

1. Skapa en journalpost daterad den sista dagen i perioden.
2. Kreditera varje intäktskonto med dess summa för perioden och debitera varje kostnadskonto med dess summa.
3. Balansera posten mot `Retained earnings`: i debet om perioden gav vinst.
4. Skapa rapporten `Profit and Loss Statement` för den perioden. Upprepa för varje tidigare period och lägg till dem som jämförelsekolumner.

Balansräkningen påverkas inte, eftersom resultatet ändå ingår i `Retained earnings`. Se [Journalposter](/accountants/journal-entries/).

## Budgetar och prognoser

Under `Forecasts` på fliken `Reports` finns två rapporter. De fungerar på olika sätt.

### Budget

En budget är en plan för en period som du jämför med det som verkligen hände. Den skrivs in i själva rapporten.

1. Klicka på `Profit and Loss Statement (Actual vs Budget)` och sedan på `New Report`.
2. Ange `From` och `To`, välj `Accounting method` och en avdelning i `Division` om budgeten gäller en enda avdelning.
3. Lägg till en rad för varje intäkts- och kostnadskonto som du budgeterar, med periodens belopp i `Amount`. Ange intäkter som positiva tal och kostnader som negativa tal.
4. Kryssa i `Exclude zero balances` och `Round decimals` om du vill. Klicka på `Create`.

Rapporten visar verkliga och budgeterade siffror sida vid sida för den perioden. En rapport rymmer en budget. För en budget per månad skapar du den första, använder sedan `Clone` för varje följande månad och ändrar datum och belopp.

Bygg din [kontoplan](/accountants/chart-of-accounts/) först: du kan bara budgetera för konton som finns.

### Prognos

En prognos räknar fram intäkter och kostnader i framtiden utifrån ett startbelopp och en tillväxttakt.

1. Gå till `Settings` → `Forecasts` och klicka på `New Forecast`.
2. Ange datumet för det första prognosbeloppet i `Date` och välj hur ofta det upprepas i `Repeat`, från `Every day` till `Every year`, eller `Never` för ett enstaka belopp.
3. Om det upprepas anger du `Growth`: den procentsats med vilken varje belopp är större än det föregående. Använd ett negativt tal för en nedgång.
4. Lägg till en rad för varje konto med dess startbelopp i `Amount`. Intäkter är positiva, kostnader är negativa.
5. Gå till `Reports` → `Forecast Profit & Loss Statement` → `New Report` och lägg till en kolumn för varje period du vill se. Den här rapporten visas när du har en prognos.

::: example
En prognos daterad 1 april, `Every month`, `Growth` 5 %, med en försäljning på 10,000, ger 10,000 i april, 10,500 i maj och 11,025 i juni.
:::

Bra att veta:

- **Varje prognos räknas med i varje prognosrapport.** Du kan inte välja vilka en rapport använder. Kryssa i `Inactive` på en prognos för att utelämna den.
- Det kan du dra nytta av. Gör en prognos för intäkter som växer med 5 % och en annan för kostnader som växer med 2 %, så slår rapporten ihop dem.
- Anpassa `Repeat` efter de kolumner du tänker ta fram. För månadskolumner anger du månadsbelopp som upprepas med `Every month`.

När du är nöjd med en prognos skriver du in dess siffror i en budgetrapport för att följa upp det verkliga utfallet mot den.

## Dela rapporter

Ge rapporterna tydliga titlar och ta med perioden. Om du skickar samma paket varje månad behåller du en sparad rapport av varje slag och klonar den varje månad.
