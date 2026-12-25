---
title: "Inbetalningar och betalningar"
description: "Registrera pengar som kommer in och går ut. Alla fält i formulären, med genomgång av de vanliga fallen."
sourceHash: "1afc8d0c0824"
---
En **inbetalning** (Manager kallar den ”Kvitto”) registrerar pengar som kommer in på ett bank- eller kontantkonto. En **betalning** registrerar pengar som lämnar ett sådant konto. Tillsammans täcker de det mesta som ett litet företag bokför.

De två formulären är spegelbilder av varandra, så den här guiden beskriver inbetalningen och anger var betalningen skiljer sig.

## Registrera en inbetalning

Öppna `Receipts` och klicka på `New Receipt`.

| Fält | Vad du anger |
|---|---|
| `Date` | Den dag då pengarna togs emot |
| `Reference` | Valfritt: ett kvittonummer eller referensen från kontoutdraget |
| `Paid by` | Vem som betalade: `Customer`, `Supplier` eller `Other`. Med `Other` kan du skriva in vilket namn som helst |
| `Received in` | Det bank- eller kontantkonto som pengarna kom in på |
| `Cleared` | Bara för konton som kan ha väntande transaktioner. Se [Bank- och kontantkonton](/banking/bank-accounts/) |
| `Description` | Valfri sammanfattning av hela inbetalningen |

Sedan kommer raderna. Varje rad anger vad en del av pengarna avsåg.

| Kolumn | Vad du anger |
|---|---|
| `Item` | Valfritt. En lagerartikel eller en icke-lagerartikel. Fyller i resten av raden |
| `Account` | Vad pengarna avsåg |
| `Description` | Valfri detalj |
| `Qty`, `Unit price` | Visas om du slår på de kolumnerna. Annars finns bara ett enda `Amount` |
| `Tax Code` | Visas när du har momskoder |
| `Project`, `Division` | Visas om du använder dem och kontot tillåter dem |

Klicka på `Add line` för att dela upp en inbetalning på flera konton. Klicka på `Create` när du är klar.

På en **betalning** blir `Paid by` till `Payee` och `Received in` blir till `Paid from`. Allt annat är likadant.

## Välja konto

Kontot svarar på frågan ”vad avsåg de här pengarna?”.

| Situation | Konto att välja |
|---|---|
| En kontantförsäljning | Ditt intäktskonto för försäljning, eller välj lagerartikeln |
| En kund som betalar en faktura | `Accounts receivable`, sedan kunden, sedan fakturan |
| Betalning av en leverantörs faktura | `Accounts payable`, sedan leverantören, sedan fakturan |
| Betalning av en räkning som du aldrig förde in som faktura | Kostnadskontot: hyra, el, drivmedel |
| Ägaren sätter in eller tar ut pengar | `Capital Accounts`, sedan ägaren |
| Utbetalning av lön till en medarbetare | `Employee clearing account`, sedan medarbetaren |
| Köp av utrustning | `Fixed assets, at cost`, sedan tillgången |
| Betalning av moms till staten | `Tax payable` |
| Ett lån som tas upp eller betalas tillbaka | Lånekontot |
| Mottagen bankränta, betalda bankavgifter | Ett intäktskonto, ett kostnadskonto |

Om du är osäker på om något över huvud taget är en intäkt eller en kostnad läser du [Sådant som varken är intäkter eller kostnader](/concepts/not-income-not-expense/).

Om du lämnar `Account` tomt hamnar beloppet på `Suspense` tills du kommer tillbaka och väljer ett konto.

## Moms på inbetalningar och betalningar

Belopp på inbetalningar och betalningar behandlas som **inklusive** moms om du inte anger något annat. Om du tog emot 110 och momskoden är 10 % anger du 110, och Manager räknar ut att 100 är intäkt och 10 är moms.

Kryssa i `Amounts are tax exclusive` om beloppen du skriver in är före moms.

Det här är tvärtom mot fakturor, där beloppen är exklusive moms om du inte kryssar i `Amounts are tax inclusive`. Se [Moms på transaktioner](/tax/tax-on-transactions/).

## Alternativ under raderna

| Alternativ | Vad det gör |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Lägger till de kolumnerna på raderna |
| `Amounts are tax exclusive` | Momsen läggs på ovanpå beloppen |
| `Fixed total` | Du anger den summa som faktiskt rörde sig på banken. Om raderna summerar till något annat hamnar skillnaden på `Suspense`. Praktiskt när du vet totalsumman men ännu inte har räknat ut fördelningen |
| `Custom title` | Ändrar rubriken på det utskrivna dokumentet |
| `Footers` | Lägger till text längst ner på det utskrivna dokumentet |

## Genomräknade exempel

### En kontantförsäljning

En kund köper varor för 55.00 inklusive 10 % moms och betalar kontant.

- `Received in`: Butikskassa. `Paid by`: `Other`.
- Rad: `Account` Försäljning, `Tax Code` 10 %, belopp 55.00.

Manager bokför 50.00 som försäljning och 5.00 som momsskuld.

En kontantförsäljning behöver inte betalas med sedlar och mynt. Det är varje försäljning där kunden betalar direkt, så att ingen faktura behövs. En butik med många små försäljningar kan föra in en enda inbetalning för hela dagskassan i stället för en per försäljning.

::: note Vad en kontantförsäljning inte gör
En inbetalning som går direkt till ett intäktskonto eller en artikel rör aldrig `Accounts receivable`. Den förbrukar därför inte ett tillgodohavande som kunden har hos dig, och den syns inte på kundens kontoutdrag, inte ens om du väljer kunden i `Paid by`. Om du behöver något av detta utfärdar du en försäljningsfaktura och registrerar inbetalningen mot den. Detsamma gäller när du köper av en leverantör med en vanlig betalning.
:::

### En kund betalar en faktura

Det snabba sättet: öppna fakturan, klicka på `Copy to` → `New Receipt`, välj bankkontot och klicka på `Create`. Se [Få betalt](/sales/getting-paid/).

### En betalning som täcker flera saker

Du betalar 1,340 till en järnhandel: 900 för material till ett uppdrag, 240 för verktyg och 200 för städmaterial.

- Tre rader, var och en med sitt eget konto och belopp.

Kontoutdraget visar ett uttag på 1,340 och det gör Manager också, samtidigt som dina kostnader är rätt fördelade.

### En återbetalning från en leverantör

- `Paid by`: `Supplier`, välj leverantören.
- Rad: samma kostnadskonto som det ursprungliga köpet bokfördes på. Återbetalningen minskar den kostnaden.

Om det ursprungliga köpet var en inköpsfaktura med en debetnota använder du i stället `Accounts payable` och leverantören. Se [Debetnotor](/purchases/debit-notes/).

### En betalning som avvisas

En kunds check kommer tillbaka obetald, eller så tar banken tillbaka en insättning. Se [Avvisade och återförda betalningar](/banking/bounced-payments/).

## Listorna

Listorna `Receipts` och `Payments` visar datum, när banken behandlade transaktionen, referens, vem som betalade eller fick betalt, bankkonto, beskrivning, använda konton och belopp. Använd `Search` för att hitta en transaktion på belopp, namn eller referens.

Överföringar mellan konton finns inte i de här listorna. De har en egen flik. Alla tre slagen visas tillsammans när du klickar på ett kontos saldo på fliken `Bank and Cash Accounts`.

## Flytta många rader till ett annat konto

`Find & recode`, längst ner på flikarna `Receipts` och `Payments`, ändrar kontot eller momskoden på många rader på en gång.

1. Klicka på `Find & recode`. Manager listar inbetalningsrader (eller betalningsrader), en per rad i listan, så att en rad i en uppdelad transaktion kan ändras utan att de övriga påverkas.
2. Skriv i sökrutan för att begränsa listan. Sökningen går på datum, bankkonto, beskrivning, konto och momskod.
3. Kryssa i de rader som ska ändras.
4. Välj längst ner det nya `Account`, den nya momskoden eller båda. Det du lämnar tomt förblir som det är.
5. Klicka på `Bulk Update`.

Rader med en artikel listas inte, eftersom artikeln bestämmer deras konto.

::: example Dela upp ett intäktskonto i tre
En cateringfirma har bokfört all försäljning på ett enda konto, ”Försäljning”. Ägaren vill nu se bröllop och privata tillställningar var för sig. Hon döper om ”Försäljning” till ”Företagscatering”, lägger upp två intäktskonton, letar upp inbetalningarna för bröllop i `Find & recode`, kryssar i dem och flyttar dem till ”Bröllop”. Sedan gör hon likadant med de privata tillställningarna.
:::

Det är också den snabba lösningen när en [bankregel](/banking/bank-rules/) har skickat importerade rader till fel konto, eller när din redovisningskonsult vid årets slut bestämmer att en hel grupp betalningar hör hemma på ett annat kostnadskonto.

## Inbetalningar och betalningar som du inte skriver in själv

- **Importerade kontoutdrag** skapar inbetalningar och betalningar åt dig. Se [Importera kontoutdrag](/banking/import-bank-statements/).
- **Återkommande** inbetalningar och betalningar, till exempel hyra, kan läggas upp en gång för alla. Se [Återkommande transaktioner](/customize/recurring-transactions/).
- **Kopiera till** från en faktura fyller i en inbetalning eller en betalning för den.
