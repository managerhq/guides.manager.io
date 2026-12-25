---
title: "Grunderna i lagerhantering"
description: "Vad en lagerartikel är, hur du skapar en och vad som händer när du köper och säljer den."
sourceHash: "8b1343ea0c40"
---
En lagerartikel är något fysiskt som du köper eller tillverkar, lagerhåller och säljer. Manager håller reda på två saker om den: **hur många** du har och **vad de har kostat dig**.

Använd lagerartiklar när du behöver veta antal eller vinsten på varje produkt. Om du bara säljer tjänster, eller köper varor och förbrukar dem direkt, behöver du dem inte. För tjänster och avgifter som du fakturerar gång på gång använder du icke-lagerartiklar: se [Fakturor](/sales/sales-invoices/).

## Idén i ett enda stycke

Att köpa in varor till lagret är ingen kostnad. Du byter pengar mot varor, och varorna ligger i balansräkningen på `Inventory on hand`. När du säljer en artikel händer två saker: försäljningspriset blir en intäkt (`Inventory - sales`), och kostnaden för artikeln flyttas från `Inventory on hand` till ett kostnadskonto (`Inventory - cost`). Skillnaden är din bruttovinst på försäljningen.

## Skapa en artikel

Slå på `Inventory Items` med `Customize`. Öppna fliken och klicka på `New Inventory Item`.

| Fält | Vad det gör |
|---|---|
| `Item code` | Valfritt. Ett artikelnummer eller en SKU. Visas som ”nummer - namn”. Använd inte serienummer: då skulle varje enhet bli en egen artikel |
| `Item name` | Vad artikeln heter på dokument |
| `Unit Name` | Valfritt: styck, kartong, kg, meter. Skrivs ut efter antalet. En artikel har en enda enhet, så köp, sälj och räkna den i den enheten |
| `Valuation method` | En uppgift om vilken metod du använder. Se [Lagervärdering](/inventory/costing/) för hur Manager räknar ut kostnaden |
| `Division` | Om du använder avdelningar |
| `Control account` | Om du har skapat egna kontrollkonton för lager |
| `Reorder point` | Kryssa i för att ange `Qty desired`: den nivå du vill hålla. Manager talar då om hur många du ska beställa |
| `Custom income account` | Kryssa i för att bokföra försäljningen av artikeln på ett annat konto än `Inventory - sales` |
| `Custom expense account` | Kryssa i för att bokföra kostnaden för sålda varor på ett annat konto än `Inventory - cost` |
| `Autofill` → `Line description` | Text som läggs in på raden när artikeln väljs |
| `Autofill` → `Purchases` → `Unit price` | Ditt vanliga inköpspris |
| `Autofill` → `Sales` → `Unit price` | Ditt vanliga försäljningspris |
| `Autofill` → `Tax Code` | Den momskod som läggs in på raden |
| `Hide item name on printed documents` | Skriver bara ut artikelnumret |
| `Inactive` | Döljer en artikel som du inte längre säljer |

Om du senare ändrar en artikels förifyllda priser eller text påverkas bara nya dokument. Dokument som du redan har registrerat behåller sina uppgifter.

En ny artikel har inget antal. För varor som du redan har i lager anger du ett ingångssaldo: se [Ingångssaldon](/accountants/starting-balances/).

När du lägger upp din första artikel dyker fyra konton upp i kontoplanen:

| Konto | Typ | Innehåller |
|---|---|---|
| `Inventory on hand` | Tillgång | Kostnaden för det lager du äger |
| `Inventory - sales` | Intäkt | Försäljning av lagerartiklar |
| `Inventory - cost` | Kostnad | Kostnaden för de artiklar du har sålt |
| `Negative inventory clearing` | Tillgång | Oftast tomt. Se [Lagerproblem](/inventory/troubleshooting/) |

## Köpa in varor

Välj artikeln på raden i en inköpsfaktura (eller i en betalning, om du betalar direkt). Ange antalet och det pris du betalade.

Ett inköp av 10 enheter à 5.00:

| Konto | Debet | Kredit |
|---|--:|--:|
| Lagersaldo | 50.00 | |
| Leverantörsskulder | | 50.00 |

Ingen kostnad än.

## Sälja varor

Välj artikeln på raden i en försäljningsfaktura (Manager kallar den bara ”Faktura”) eller i en inbetalning, om det är en kontantförsäljning. Ange antalet och försäljningspriset.

En försäljning av 4 enheter à 12.00, som kostade 5.00 styck:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar | 48.00 | |
| Lager - försäljning | | 48.00 |
| Lager - kostnad | 20.00 | |
| Lagersaldo | | 20.00 |

Bruttovinst: 28.00. Det andra radparet skriver du aldrig in själv. Manager lägger till det och använder artikelns styckkostnad på försäljningsdagen.

::: warning Två saker du måste göra för att det ska fungera
**1. Tala om för Manager när varorna fysiskt kommer in och lämnar lagret.** En faktura ändrar vem som äger varorna. Den flyttar dem inte till eller från din hylla, om du inte kryssar i `Also acts as goods receipt` (inköpsfakturor) eller `Also acts as delivery note` (försäljningsfakturor) eller registrerar separata godsmottagningar och följesedlar. Se [De kvantiteter Manager håller reda på](/inventory/quantities/).

**2. Håll styckkostnaderna aktuella.** Kostnaden för en försäljning hämtas från artikelns styckkostnad, och styckkostnaderna uppdateras när du kör `Inventory Cost Correction`. Om en artikel saknar styckkostnad bokförs försäljningen av den med kostnaden noll. Se [Lagervärdering](/inventory/costing/).
:::

## Returer och byten

Varor som kommer tillbaka från en kund som du har fakturerat registrerar du med en [kreditnota](/sales/credit-notes/). Varor som du skickar tillbaka till en leverantör som har fakturerat dig registrerar du med en [debetnota](/purchases/debit-notes/).

När det inte finns någon faktura, eftersom varorna betalades direkt, kan du registrera ett byte i ett enda dokument. Ge varje artikel en egen rad och ange ett **negativt** antal för den artikel som lämnas tillbaka.

| Vem | Dokument | Positivt antal | Negativt antal |
|---|---|---|---|
| En kund byter en artikel | Inbetalning | Artikeln som kunden tar med sig | Artikeln som kunden lämnar tillbaka |
| Du byter en artikel hos en leverantör | Betalning | Artikeln du får | Artikeln du skickar tillbaka |

Använd samma pris och momskod på den returnerade artikeln som vid den ursprungliga försäljningen eller det ursprungliga inköpet. Summan blir prisskillnaden. En negativ summa betyder att pengarna går åt andra hållet: på en inbetalning betalar du tillbaka till kunden.

::: example
En kund som har betalat 195 kontant för en lampa lämnar tillbaka den och tar i stället en lampsats som kostar 87. Registrera en inbetalning med två rader: lampsats, antal 1, pris 87, och lampa, antal −1, pris 195. Summan blir −108, det belopp du lämnar tillbaka. Antalet lampor ökar med en och antalet lampsatser minskar med en.
:::

Använd en inbetalning för en kund och en betalning för en leverantör, inte tvärtom. En inbetalning behandlar sina rader som försäljning, så den returnerade artikeln återför intäkten och kostnaden för sålda varor. En betalning behandlar sina rader som inköp, så den returnerade artikeln tas ut ur `Inventory on hand` till det pris du anger.

## Läsa fliken Lagerartiklar

Listan börjar med de här kolumnerna:

| Kolumn | Betydelse |
|---|---|
| `Item name` | |
| `Qty owned` | Hur många du äger |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Vad det lager du äger har kostat dig. Kolumnens summa är ditt `Inventory on hand` |

Det finns många fler kvantitetskolumner. Lägg till dem med `Edit columns`. Alla förklaras i [De kvantiteter Manager håller reda på](/inventory/quantities/).

Klicka på en siffra för att se transaktionerna bakom den.

## En enkel uppsättning som fungerar

För en liten butik eller handlare som inte behöver följesedlar eller godsmottagningar:

1. Slå på `Inventory Items`, `Suppliers` och `Purchase Invoices`, samt `Customers` och `Sales Invoices` om du säljer på kredit.
2. Kryssa i `Also acts as goods receipt` under `Form Defaults` för inköpsfakturor. Kryssa i `Also acts as delivery note` under `Form Defaults` för försäljningsfakturor.
3. Skapa dina artiklar med försäljningspriser.
4. Registrera inköp och försäljning allteftersom de sker.
5. Kör `Inventory Cost Correction` en gång i månaden, eller innan du tittar på resultatet.
6. Inventera lagret då och då och skriv ned differensen. Se [Lagerplatser, överföringar och nedskrivningar](/inventory/locations-and-write-offs/).

## Rapporter

| Rapport | Visar |
|---|---|
| `Inventory Value Summary` | För varje artikel under en period: ingående värde, inköp, produktion, justeringar, kostnad för sålda varor, utgående värde |
| `Inventory Quantity Summary` | Samma sak i antal |
| `Inventory Profit Margin` | Försäljning, kostnad för sålda varor, vinst och marginal för varje artikel |
| `Inventory Price List` | Dina försäljningspriser |
| `Inventory Quantity by Location` | Antal på lager på varje lagerplats |
