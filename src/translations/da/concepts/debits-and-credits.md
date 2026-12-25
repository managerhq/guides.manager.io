---
title: "Debet og kredit"
description: "Hvad de to ord betyder, én regel, der dækker alle tilfælde, og en quiz, så det sidder fast."
sourceHash: "a68ec4320b0d"
---
Debet og kredit er de to sider af enhver postering. Mange synes, de er forvirrende, fordi dagligsproget bruger ordene anderledes (»vi har krediteret din konto« lyder som en god nyhed). I bogføring betyder de hverken noget godt eller noget dårligt. De er kun **venstre** og **højre**.

## Reglen

En postering nævner en række konti og sætter et beløb i debet- eller kreditsiden på hver af dem. Summen af debetbeløbene skal være lig med summen af kreditbeløbene.

Hvilken side der får en konto til at vokse, afhænger af kontotypen:

| Kontotype | Stiger med en | Falder med en |
|---|---|---|
| Aktiv | Debet | Kredit |
| Udgift | Debet | Kredit |
| Forpligtelse | Kredit | Debet |
| Egenkapital | Kredit | Debet |
| Indtægt | Kredit | Debet |

En måde at huske det på: **aktiver og udgifter er der, hvor pengene gik hen, så de står i debetsiden. Forpligtelser, egenkapital og indtægter er der, hvor pengene kom fra, så de står i kreditsiden.**

<div data-widget="dc-rule"></div>

## Hvor reglen kommer fra

Tabellen er ikke tilfældig. Begynd med regnskabsligningen:

Aktiver = Forpligtelser + Egenkapital

Overskuddet tilhører ejerne, så indtil det bliver regnet med i egenkapitalen, lægger indtægter til på højre side, og udgifter trækker fra:

Aktiver = Forpligtelser + Egenkapital + Indtægter − Udgifter

Flyt udgifterne over på den anden side:

**Aktiver + Udgifter = Forpligtelser + Egenkapital + Indtægter**

Kontotyperne til venstre stiger med en debet, som betyder »venstre«. Typerne til højre stiger med en kredit, som betyder »højre«. Fordi hver postering har lige meget i debet og kredit, bliver de to sider ved med at være lige store efter hver transaktion.

## Sådan læser du en postering

Her er et salg på 1,200 på kredit, vist som en postering:

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender | 1,200.00 | |
| Salg | | 1,200.00 |

Læs det sådan: »Kunden skylder os 1,200 mere (et aktiv er steget, altså debet). Vi har tjent 1,200 (en indtægt er steget, altså kredit).«

Og når kunden betaler:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontanter og lignende | 1,200.00 | |
| Tilgodehavender | | 1,200.00 |

»Banksaldoen er steget (debet på et aktiv). Kunden skylder os ikke længere noget (kredit på et aktiv for at bringe det ned).«

## Hvorfor dit kontoudtog ser ud til at vende forkert

Dit kontoudtog fra banken viser penge, du sætter ind, som en kredit. Dit regnskab viser dem som en debet. Begge dele er rigtige. Kontoudtoget er skrevet fra bankens side: din indbetaling er penge, som banken skylder dig, altså en forpligtelse for banken, og forpligtelser stiger med en kredit. I dit regnskab er de samme penge et aktiv.

## Øv dig

Ti dagligdags hændelser. Vælg for hver af dem den konto, der debiteres, og den konto, der krediteres.

<div data-widget="dc-quiz"></div>

## Skal jeg kunne det her for at bruge Manager?

Til det daglige arbejde: nej. Når du registrerer en betaling af husleje, ved Manager, at bankkontoen falder, og at udgiften stiger. Du vælger kontoen, og programmet finder selv ud af siderne.

Du har brug for det tre steder:

- **Posteringer**, hvor du selv skriver debet og kredit. Se [Posteringer](/accountants/journal-entries/).
- **Udgangsbalancer** for nogle konti, hvor Manager spørger, om saldoen er en debet eller en kredit. Aktiver er debet. Forpligtelser og egenkapital er kredit.
- **Når du læser hovedbogen.** Klik på et hvilket som helst tal på fanen `Summary`, så viser Manager de transaktioner, der ligger bag, med kolonnerne `Debit` og `Credit`.

::: tip En hurtig kontrol
Er du i tvivl om, hvilken side et beløb hører hjemme i, så spørg, hvad der skete med bankkontoen, for den er nem: penge ind er en debet, penge ud er en kredit. Den anden konto får den modsatte side.
:::
