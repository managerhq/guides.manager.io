---
title: "Valutakursvinster och valutakursförluster"
description: "Var siffran i Valutakursvinster (förluster) kommer ifrån, realiserat jämfört med orealiserat, och hur du kontrollerar den."
sourceHash: "4ab156596423"
---
Om du har utländska saldon finns det i din resultaträkning en rad som heter `Foreign exchange gains (losses)`. Du bokför aldrig något på den. Den här sidan förklarar hur Manager kommer fram till siffran.

## Beräkningen

Varje gång en rapport tas fram per ett datum gör Manager följande för varje bankkonto, kund, leverantör, medarbetare och specialkonto i utländsk valuta:

1. Summerar saldot i den **utländska valutan** fram till rapportdatumet.
2. Summerar vad det saldot är bokfört till i **basvalutan**, med den kurs som varje transaktion fördes in till.
3. Räknar om det utländska saldot till **balansdagskursen**: den senaste valutakursen på eller före rapportdatumet.
4. Skillnaden mellan 3 och 2 är vinsten eller förlusten.

Balansräkningen visar saldot till värdet enligt balansdagskursen. Vinsten eller förlusten hamnar i `Foreign exchange gains (losses)`.

För en period visar resultaträkningen **förändringen** i den siffran mellan dagen före periodens början och periodens sista dag.

::: example
Ett eurokonto på banken innehåller 5,000 EUR. Eurona kom in när kursen var 1.08, så de är bokförda till 5,400 USD.

| Rapportdatum | Balansdagskurs | Värde i balansräkningen | Vinst (förlust) hittills |
|---|--:|--:|--:|
| 31 mars | 1.10 | 5,500 | 100 |
| 30 april | 1.07 | 5,350 | (50) |

Resultaträkningen för april visar en förlust på 150: förändringen från +100 till −50.
:::

## Realiserat och orealiserat

| | Betydelse |
|---|---|
| **Orealiserad** | Saldot är fortfarande öppet. Vinsten finns på papperet och ändras med nästa kurs |
| **Realiserad** | Saldot har reglerats eller växlats. Vinsten är slutlig |

Resultaträkningen skiljer **inte** på de två. `Foreign exchange gains (losses)` är summan av båda.

För att se den realiserade delen använder du `Reports` → `Realized Currency Gains and Losses`. Rapporten listar regleringar med `Acquisition cost`, `Settlement amount` och `Realized Gain`. Den orealiserade delen är siffran i resultaträkningen minus den här rapportens summa.

::: accountant
Rapporten över realiserade vinster och förluster lägger samman alla saldon **per valuta**, inte per konto, och värderar varje minskning av den samlade posten till postens genomsnittskurs. En överföring mellan två konton i samma utländska valuta är därför ingen realisering. Om dina skatteregler kräver en annan metod, till exempel först in, först ut per faktura, gör du beräkningen utanför Manager.
:::

## Den kurs som betyder mest: balansdagskursen

Värdet i balansräkningen för varje utländskt saldo beror på den senaste valutakursen på eller före rapportdatumet. Om din senaste eurokurs är från januari och du tar fram en balansräkning per juni värderas eurona till januarikursen.

Innan du tar fram rapporter för en periods slut anger du kursen för periodens sista dag. Se [Ställ in valutor](/currencies/setup/).

Om det inte finns någon kurs alls använder Manager i stället valutakursen för ingångssaldona, och om inte heller den finns används 1.

## Varför siffran ändras fast jag inte ändrar något

För att den räknas om varje gång. När du lägger till en ny valutakurs ändras balansdagskursen för varje rapport som är daterad på eller efter kursens datum. Det är meningen: det är så saldona hålls till aktuellt värde.

Rapporter för en gången period ändras inte om du inte lägger till eller redigerar en kurs som är daterad inom eller före den perioden, eller redigerar transaktioner i den. Använd [låsdatumet](/accountants/lock-date/) för att förhindra det.

## Kontrollera ett saldo

1. På `Summary` klickar du på kontrollkontot, till exempel `Accounts receivable`.
2. Klicka på den utländska kundens saldo.
3. Transaktionslistan visar varje belopp i kundens valuta och i basvalutan, och omvärderingen som en egen rad.

Ett utländskt saldo på noll med ett saldo i basvalutan som inte är noll är normalt: det beloppet i basvalutan är den realiserade vinsten eller förlusten på de reglerade transaktionerna.

## Vanliga problem

| Symtom | Trolig orsak |
|---|---|
| En jättelik vinst eller förlust | Ingen valutakurs för valutan (så 1 användes), en kurs som angavs åt fel håll eller ett dokument som sparades med fel kurs |
| En faktura som är betald i sin helhet visar fortfarande ett litet saldo | Inbetalningen hade inget valutabelopp, så tabellens kurs användes. Redigera inbetalningen och ange beloppet i utländsk valuta |
| Saldot på ett utländskt bankkonto i Manager skiljer sig från bankens | Jämför i den **utländska** valutan. Värdet i basvalutan kommer aldrig att stämma med något som banken visar |
| Vinster dyker upp på ett konto som du tror är i basvalutan | Dess fält `Currency` är ifyllt. Kontrollera posten |

## Ska jag någonsin bokföra en omvärdering med en journalpost?

Nej. Och bokför inte en ”för säkerhets skull”: Manager skulle ändå göra sin egen omvärdering, och vinsten skulle räknas två gånger.
