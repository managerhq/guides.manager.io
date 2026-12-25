---
title: "Debet og kredit"
description: "Hva de to ordene betyr, én regel som dekker alle tilfeller, og en quiz som får det til å sitte."
sourceHash: "a68ec4320b0d"
---
Debet og kredit er de to sidene av enhver postering. Mange synes de er forvirrende fordi dagligspråket bruker ordene annerledes («vi har kreditert kontoen din» høres ut som gode nyheter). I bokføring betyr de verken noe godt eller noe dårlig. De er bare **venstre** og **høyre**.

## Regelen

En postering lister opp kontoer og setter et beløp på debetsiden eller kreditsiden av hver. Summen av debetbeløpene må være lik summen av kreditbeløpene.

Hvilken side som får en konto til å øke, avhenger av typen konto:

| Type konto | Øker med | Går ned med |
|---|---|---|
| Eiendel | Debet | Kredit |
| Utgift | Debet | Kredit |
| Gjeld | Kredit | Debet |
| Egenkapital | Kredit | Debet |
| Inntekt | Kredit | Debet |

En måte å huske det på: **eiendeler og utgifter er der pengene gikk, så de står på debetsiden. Gjeld, egenkapital og inntekter er der pengene kom fra, så de står på kreditsiden.**

<div data-widget="dc-rule"></div>

## Hvor regelen kommer fra

Tabellen er ikke tilfeldig. Start med regnskapsligningen:

Eiendeler = Gjeld + Egenkapital

Overskuddet tilhører eierne, så inntil det er regnet inn i egenkapitalen, legger inntekter til på høyre side, og utgifter trekker fra:

Eiendeler = Gjeld + Egenkapital + Inntekter − Utgifter

Flytt utgiftene over på den andre siden:

**Eiendeler + Utgifter = Gjeld + Egenkapital + Inntekter**

Kontotypene til venstre øker med debet, som betyr «venstre». Kontotypene til høyre øker med kredit, som betyr «høyre». Fordi hver postering har like mye i debet som i kredit, forblir de to sidene like etter hver transaksjon.

## Slik leser du en postering

Her er et salg på 1,200 på kreditt, som en postering:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer | 1,200.00 | |
| Salg | | 1,200.00 |

Les den slik: «Kunden skylder oss 1,200 mer (en eiendel økte, altså debet). Vi tjente 1,200 (inntekten økte, altså kredit).»

Og når kunden betaler:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontanter og kontantekvivalenter | 1,200.00 | |
| Kundefordringer | | 1,200.00 |

«Banksaldoen økte (debet på en eiendel). Kunden skylder oss ikke lenger noe (kredit på en eiendel for å redusere den).»

## Hvorfor kontoutskriften din virker bakvendt

Kontoutskriften fra banken viser penger du setter inn, som kredit. Regnskapet ditt viser dem som debet. Begge deler er riktig. Kontoutskriften er skrevet fra bankens side: innskuddet ditt er penger banken skylder deg, altså gjeld for banken, og gjeld øker med kredit. I ditt regnskap er de samme pengene en eiendel.

## Øv

Ti hverdagslige hendelser. Velg for hver av dem kontoen som debiteres, og kontoen som krediteres.

<div data-widget="dc-quiz"></div>

## Trenger jeg dette for å bruke Manager?

I det daglige arbeidet, nei. Når du registrerer en betaling for husleie, vet Manager at bankkontoen går ned og utgiften opp. Du velger kontoen, og programmet finner ut av sidene.

Du trenger det på tre steder:

- **Posteringer**, der du selv skriver inn debet og kredit. Se [Posteringer](/accountants/journal-entries/).
- **Startsaldoer** for noen kontoer, der Manager spør om saldoen er debet eller kredit. Eiendeler er debet. Gjeld og egenkapital er kredit.
- **Når du leser hovedboken.** Klikk på et hvilket som helst tall på fanen `Summary`, så lister Manager opp transaksjonene bak det med kolonnene `Debit` og `Credit`.

::: tip En rask kontroll
Er du usikker på hvilken side et beløp hører hjemme på, kan du spørre hva som skjedde med bankkontoen, for den er lett: penger inn er debet, penger ut er kredit. Den andre kontoen får motsatt side.
:::
