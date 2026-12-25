---
title: "Kreditnotor och återbetalningar"
description: "Minska det en kund är skyldig vid returer, fel eller rabatter, och betala tillbaka pengar."
sourceHash: "d6652e82c708"
---
En kreditnota är motsatsen till en faktura. Den minskar det kunden är skyldig dig och minskar dina intäkter med samma belopp. Använd en kreditnota när:

- kunden returnerar varor,
- du har tagit för mycket betalt,
- ni kommer överens om en rabatt efter faktureringen, eller
- en faktura inte borde ha utfärdats och kunden redan har fått den.

Slå på `Credit Notes` med `Customize`.

## Skapa en kreditnota

Snabbast är att utgå från fakturan: öppna den och välj `Copy to` → `New Credit Note`. Manager kopierar kunden och raderna och kopplar kreditnotan till fakturan. Ta bort de rader som inte ska krediteras och justera kvantiteter eller priser.

Du kan också klicka på `New Credit Note` på fliken `Credit Notes`.

| Fält | Vad du anger |
|---|---|
| `Issue date` | Krediteringens datum |
| `Reference` | Kreditnotans nummer |
| `Customer` | Vem som krediteras |
| `Sales Invoice` | Fakturan som kreditnotan gäller. Låt fältet visa `Automatic` om du vill att Manager ska räkna av krediten mot kundens äldsta fakturor |
| Rader | Det som krediteras: samma artikel eller konto, kvantitet och pris som på fakturan |
| `Amounts are tax inclusive` | Som på fakturan |
| `Also acts as delivery note` | För returnerade lagerartiklar: varorna går tillbaka in i lagret med den här kreditnotan |

Ange kvantiteter och belopp som positiva tal. En kreditnota betyder redan ”minus”.

::: tip En prissänkning utan att något kommer tillbaka
Om du ger ett prisavdrag på en lagerartikel och kunden behåller varorna lämnar du `Qty` tomt på den raden och anger avdragets belopp i `Unit price`. Utan kvantitet minskar kreditnotan intäkterna och lämnar lagret orört.
:::

Om du använder följesedlar och inte markerar `Also acts as delivery note` registrerar du de återlämnade varorna med en [följesedel](/sales/delivery-notes/) som har negativt värde i `Qty`.

## Vad den gör

En kreditnota på 200 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Försäljning | 200.00 | |
| Moms ing/utg | 20.00 | |
| Kundfordringar (kunden) | | 220.00 |

- Om fakturan är obetald sjunker beloppet som återstår att betala med 220.
- Om fakturan redan var betald har kunden nu ett tillgodohavande på 220. Kundens status blir `Overpaid`.

För lagerartiklar kommer de returnerade varorna tillbaka in i `Inventory on hand`, och kostnaden för sålda varor återförs.

## Betala tillbaka pengarna

Om kunden har ett tillgodohavande och vill ha pengarna tillbaka i stället för att spara det till nästa gång registrerar du en betalning:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, och välj kunden.
3. Rad: `Account` `Accounts receivable`, sedan kunden. Belopp: återbetalningen.
4. `Create`.

Kundens saldo går tillbaka till noll. Ange beloppet som ett positivt tal. Om återbetalningen hör till en viss faktura väljer du den i `Invoice`, annars låter du fältet stå på `Automatic`.

::: warning Betalningen flyttar bara pengar
En återbetalning mot `Accounts receivable` minskar varken dina intäkter eller din moms och lägger inte tillbaka varor i lagret. Det gör kreditnotan. Om kunden ska ha pengar tillbaka på grund av en retur eller ett för högt pris utfärdar du först kreditnotan och betalar sedan ut det tillgodohavande som den skapar.
:::

## Återbetala en kontantförsäljning

En försäljning som registrerades med en inbetalning (Manager kallar den ”Kvitto”) och utan faktura gick aldrig genom `Accounts receivable`, så en kreditnota har inget att minska. Återför försäljningen på samma sätt som den registrerades: med en inbetalning, med negativa tal.

1. Öppna den ursprungliga inbetalningen och klicka på `Clone`, eller börja med `New Receipt`.
2. Behåll en rad för varje sak som återbetalas, med samma `Item` eller `Account` och samma `Tax Code` som vid försäljningen.
3. Gör `Qty` negativ för varor som kommer tillbaka. Om kolumnen `Qty` saknas markerar du `Column` → `Qty`. Vid ett prisavdrag där inget returneras lämnar du `Qty` tomt och anger beloppet som ett negativt tal.
4. `Create`. Inbetalningen har en negativ summa: pengar lämnar bankkontot, och intäkter och moms minskar.

::: warning Återbetala inte artikelförsäljning med en betalning
På en betalning betyder en lagerartikel att du köper den. En återbetalning som registreras så behandlas som ett inköp: den återför varken försäljningen eller dess kostnad, och den ändrar artikelns genomsnittskostnad. En inbetalning med negativ kvantitet behandlas som en omvänd försäljning. Varorna går tillbaka till `Inventory on hand` och kostnaden för sålda varor återförs.
:::

Om kontantköparen också är upplagd som kund och hellre vill ha ett tillgodohavande än pengarna tillbaka kan du utfärda en kreditnota i stället.

## Vilket ska du använda

| Situation | Gör så här |
|---|---|
| Fakturan innehåller ett fel och har inte skickats | Redigera fakturan |
| Fakturan har skickats och en del av den ska återföras | Kreditnota för den delen |
| Fakturan har skickats och är helt fel | Kreditnota för hela beloppet, sedan en ny korrekt faktura |
| En kontantförsäljning utan faktura ska återbetalas | En negativ inbetalning. Se [Återbetala en kontantförsäljning](#refunding-a-cash-sale) |
| Kunden betalade för mycket av misstag | Ingen kreditnota. Överbetalningen är redan ett tillgodohavande. Betala tillbaka den med en betalning, eller låt den stå kvar till nästa faktura |
| En kund kommer aldrig att betala | Kreditnota om dina momsregler låter dig återfå momsen, annars en [journalpost](/accountants/journal-entries/) för kundförlust |
