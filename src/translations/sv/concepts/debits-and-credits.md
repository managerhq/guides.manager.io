---
title: "Debet och kredit"
description: "Vad de två orden betyder, en regel som täcker alla fall och ett quiz som får den att fastna."
sourceHash: "a68ec4320b0d"
---
Debet och kredit är de två sidorna av varje bokföringspost. Många tycker att de är förvirrande eftersom vardagsspråket använder orden annorlunda (”vi har krediterat ditt konto” låter som goda nyheter). I bokföringen betyder de varken något bra eller något dåligt. De är bara **vänster** och **höger**.

## Regeln

En bokföringspost räknar upp konton och sätter ett belopp på debetsidan eller kreditsidan av vart och ett. Summan av debetbeloppen måste vara lika med summan av kreditbeloppen.

Vilken sida som får ett konto att växa beror på vilket slags konto det är:

| Slag av konto | Ökar i | Minskar i |
|---|---|---|
| Tillgång | Debet | Kredit |
| Kostnad | Debet | Kredit |
| Skuld | Kredit | Debet |
| Eget kapital | Kredit | Debet |
| Intäkt | Kredit | Debet |

Ett sätt att hålla det i huvudet: **tillgångar och kostnader är dit pengarna tog vägen, så de ligger på debetsidan. Skulder, eget kapital och intäkter är där pengarna kom ifrån, så de ligger på kreditsidan.**

<div data-widget="dc-rule"></div>

## Var regeln kommer ifrån

Tabellen är inte godtycklig. Utgå från balansekvationen:

Tillgångar = Skulder + Eget kapital

Vinsten tillhör ägarna, så tills den har räknats in i det egna kapitalet ökar intäkter den högra sidan och kostnader minskar den:

Tillgångar = Skulder + Eget kapital + Intäkter − Kostnader

Flytta kostnaderna till andra sidan:

**Tillgångar + Kostnader = Skulder + Eget kapital + Intäkter**

Kontoslagen till vänster ökar i debet, som betyder ”vänster”. Kontoslagen till höger ökar i kredit, som betyder ”höger”. Eftersom varje bokföringspost har lika mycket i debet som i kredit förblir de två sidorna lika efter varje transaktion.

## Läsa en bokföringspost

Här är en försäljning på 1,200 på kredit, som bokföringspost:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar | 1,200.00 | |
| Försäljning | | 1,200.00 |

Läs den så här: ”Kunden är skyldig oss 1,200 mer (en tillgång ökade, alltså debet). Vi har tjänat 1,200 (intäkterna ökade, alltså kredit).”

Och när kunden betalar:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontantkonto och motsvarande | 1,200.00 | |
| Kundfordringar | | 1,200.00 |

”Banksaldot ökade (debitera en tillgång). Kunden är inte längre skyldig oss något (kreditera en tillgång för att minska den).”

## Varför ditt kontoutdrag verkar bakvänt

Bankens kontoutdrag visar pengar som du sätter in som kredit. Din bokföring visar dem som debet. Båda har rätt. Kontoutdraget är skrivet ur bankens synvinkel: din insättning är pengar som banken är skyldig dig, en skuld för banken, och skulder ökar i kredit. I din bokföring är samma pengar en tillgång.

## Öva

Tio vardagliga händelser. Välj för var och en vilket konto som debiteras och vilket som krediteras.

<div data-widget="dc-quiz"></div>

## Behöver jag det här för att använda Manager?

Inte i det dagliga arbetet. När du registrerar en betalning av hyra vet Manager att bankkontot minskar och kostnaden ökar. Du väljer kontot, och programmet räknar ut sidorna.

På tre ställen behöver du det:

- **Journalposter**, där du själv skriver in debet och kredit. Se [Journalposter](/accountants/journal-entries/).
- **Ingångssaldon** för vissa konton, där Manager frågar om saldot är debet eller kredit. Tillgångar är debet. Skulder och eget kapital är kredit.
- **Läsa huvudboken.** Klicka på vilken siffra som helst på fliken `Summary`, så räknar Manager upp transaktionerna bakom den med kolumnerna `Debit` och `Credit`.

::: tip En snabb kontroll
Om du är osäker på vilken sida ett belopp hör hemma på frågar du dig vad som hände med bankkontot, för det är lätt: pengar in är debet, pengar ut är kredit. Det andra kontot får den motsatta sidan.
:::
