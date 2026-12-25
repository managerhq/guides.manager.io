---
title: "Kontoplan"
description: "Så bygger du upp din lista över konton. Grupper, delsummor, kontona som Manager lägger till själv och hur uppställningen styr dina rapporter."
sourceHash: "ec0c81c82ef0"
---
Kontoplanen är listan över de konton som dina transaktioner sorteras in på. I Manager är den också uppställningen för fliken `Summary`, balansräkningen och resultaträkningen: ordningen du bestämmer här är den ordning de visas i.

Öppna den under `Settings` → `Chart of Accounts`.

## Två sidor

Skärmen har två paneler.

| Panel | Innehåller | Knappar |
|---|---|---|
| `Balance Sheet` | Tre fasta rubriker: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Dina intäkts- och kostnadsgrupper och konton | `New Group`, `New Account`, `New Total` |

Varje rad har en knapp `Edit` och pilar för att flytta den uppåt eller nedåt.

Det finns ingen ”kontotyp” att välja. Ett konto är en tillgång därför att du har lagt det under `Assets`. Det är en kostnad därför att du har lagt det i en kostnadsgrupp.

`Assets` och `Liabilities` kan inte byta namn. Det kan däremot `Equity`: klicka på `Edit` bredvid rubriken och kalla den till exempel ”Medlemmarnas kapital” för en förening eller ”Ändamålsbestämda medel” för en välgörenhetsorganisation.

## Planera innan du bygger

Kontoplanen avgör vad dina rapporter kan berätta för dig, så lägg några minuter på den innan du registrerar transaktioner.

- **Utgå från blanketterna du måste lämna in.** Om din deklaration frågar efter bilkostnader och resor var för sig, gör dem till separata konton. Det är mycket lättare att bokföra på konton som motsvarar blanketten än att dela upp ett konto när tidsfristen närmar sig.
- **Tänk på vad du kommer att vilja jämföra.** Skapa ett konto för varje siffra som du vill följa månad mot månad eller år mot år. Samla inte in detaljer som du aldrig kommer att använda.
- **Skapa konton som håller.** Ett konto som har transaktioner kan inte raderas. ”Evenemang” är ett bra konto. ”Välgörenhetsmiddag 2026” är det inte: det står kvar i dina rapporter flera år senare. Använd ett [projekt](/accountants/divisions-and-projects/) för engångsuppdrag, och skapa aldrig ett konto per kund.
- **Skriv ner vad som hör hemma var.** En rad per konto som säger vilka transaktioner som ska dit hjälper den som sköter bokföringen efter dig.

::: tip Prova i ett testföretag
Skapa ett andra företag, bygg kontoplanen där och registrera en handfull typiska transaktioner. Titta på `Summary` och rapporterna. Det är lättare att kasta ett testföretag än att organisera om en riktig bokföring.
:::

## Lägg till ett intäkts- eller kostnadskonto

1. Klicka på `New Account` på sidan `Profit and Loss Statement`.
2. Fyll i formuläret och klicka på `Create`.

| Fält | Vad det gör |
|---|---|
| `Name` | Vad kontot heter på skärmen och i rapporter |
| `Code` | Valfritt. Om du använder koder visas kontot som ”Kod - Namn” i listor |
| `Group` | Vilken grupp det ligger i. Ett konto utan grupp visas under `Uncategorized` |
| `Cash Flow Statement` | Om rörelserna räknas till den löpande verksamheten, investeringsverksamheten eller finansieringsverksamheten |
| `Autofill` → `Line description` | Text som läggs in på en rad när det här kontot väljs |
| `Autofill` → `Tax Code` | Momskod som läggs in på en rad när det här kontot väljs. Visas när du har en momskod |
| `Inactive` | Döljer kontot i listor utan att röra dess historik |

::: tip Börja med få konton
Skapa ett konto när du vill kunna se dess summa i en rapport. ”Personbilskostnader” är användbart. Ett separat konto för varje fordon är det sällan: använd [projekt eller avdelningar](/accountants/divisions-and-projects/) eller ett anpassat fält till det.
:::

## Grupper och summor på resultaträkningssidan

Grupper samlar konton under en rubrik med en delsumma. När du skapar en grupp anger du om den är en `Income group`, en `Expense group` eller en `Subgroup of` en annan grupp.

`New Total` lägger till en rad med en löpande summa mellan grupper. Så får du en resultaträkning i flera steg:

| Rad | Typ |
|---|---|
| Försäljning | Inkomstgrupp |
| Kostnad för sålda varor | Utgiftsgrupp |
| **Bruttoresultat** | Summa |
| Rörelsekostnader | Utgiftsgrupp |
| **Rörelseresultat** | Summa |
| Övriga intäkter | Inkomstgrupp |
| Finansiella kostnader | Utgiftsgrupp |
| **Nettovinst (förlust)** | Slutsumman, som alltid finns. Du kan byta namn på den |

## Lägg till ett balanskonto

Klicka på `New Account` på sidan `Balance Sheet`. Fälten är desamma. Använd egna balanskonton för sådant som Manager inte har någon särskild funktion för, till exempel ett lån, förutbetalda kostnader, upplupna kostnader eller en betald deposition.

Använd `New Group` för att skapa rubriker som ”Omsättningstillgångar” och ”Anläggningstillgångar”. Grupper kan ligga inuti grupper.

Innan du skapar ett balanskonto bör du kontrollera att Manager inte redan har en funktion för det:

| För | Använd detta i stället för ett vanligt konto |
|---|---|
| Bankkonton, kontanter, kreditkort | Fliken `Bank and Cash Accounts` |
| Pengar som kunder är skyldiga dig | `Customers` och `Sales Invoices` |
| Pengar som du är skyldig leverantörer | `Suppliers` och `Purchase Invoices` |
| Utrustning och fordon | `Fixed Assets` |
| Varulager | `Inventory Items` |
| Ägarnas insättningar och uttag | `Capital Accounts` |
| Många lån eller depositioner av samma slag | `Special Accounts` |
| Löner som du är skyldig personalen | `Employees` och `Payslips` |

Var och en av dem håller ett saldo per bankkonto, kund, tillgång eller person, vilket ett vanligt konto inte kan.

::: warning Skapa inte ett eget ”Kundfordringar”
Om du skapar ett vanligt konto med det namnet kan Manager inte koppla fakturor till kunder, åldersfördela det som är obetalt eller avräkna en förskottsbetalning eller överbetalning mot en faktura. Detsamma gäller ett hemgjort ”Leverantörsskulder”. Lägg till en kund eller en leverantör, så dyker det riktiga kontot upp.
:::

## Konton som Manager lägger till åt dig

När du börjar använda en funktion dyker de konton den behöver upp i kontoplanen. Du kan byta namn på dem, ge dem en kod och flytta dem till en annan grupp. Du kan inte radera dem så länge funktionen används. Ett inbyggt konto som har bytt namn visar fortfarande sitt ursprungliga namn, överstruket, bredvid det nya på den här skärmen, så att du alltid ser vad det är. Exempel:

| Konto | Dyker upp när |
|---|---|
| `Retained earnings` | Alltid |
| `Cash & cash equivalents` | Du lägger till ett bank- eller kontantkonto |
| `Accounts receivable` | Du lägger till en kund |
| `Accounts payable` | Du lägger till en leverantör |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Du lägger till en lagerartikel |
| `Tax payable` | Du lägger till en momskod med en sats |
| `Employee clearing account` | Du lägger till en medarbetare |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Du lägger till en anläggningstillgång |
| `Capital Accounts` | Du lägger till ett kapitalkonto |
| `Foreign exchange gains (losses)` | Du lägger till en utländsk valuta |

Hela listan finns i [Inbyggda konton](/reference/built-in-accounts/).

::: tip Ordna inbyggda konton i förväg
Ett inbyggt konto dyker upp först när dess funktion har en post. Om du vill placera det, byta namn på det och ge det en kod innan du börjar, lägg till en post nu: ett bankkonto, en kund, en anläggningstillgång. Kontot dyker upp och du kan ordna det.
:::

## Ordna kontona

Använd pilarna på varje rad för att flytta konton och grupper. Ordningen här är ordningen på `Summary` och i de finansiella rapporterna. Vanlig praxis är att visa tillgångar från mest till minst likvida (bank, fordringar, lager, anläggningstillgångar) och skulder från den som förfaller först till den som förfaller sist.

## Ändra kontoplanen senare

- **Att byta namn på eller flytta** ett konto är ofarligt när som helst. Rapporter för tidigare perioder använder det nya namnet och den nya platsen, eftersom huvudboken räknas fram på nytt varje gång.
- **Att slå ihop** två konton: det finns ingen knapp för det. Använd `Batch Recode` på flikarna som innehåller transaktioner, eller sök och koda om, för att flytta transaktioner från det ena kontot till det andra, och radera sedan det tomma. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).
- **Att radera** ett konto går bara när ingenting använder det. Markera det annars som `Inactive`.

## Färdiga kontoplaner

Om du helst inte vill börja från noll kan du titta under `Extensions` i det övre fältet. Där finns ett verktyg för att bygga kontoplaner, och vissa landspaket innehåller en kontoplan. Se [Tillägg](/customize/extensions/).
