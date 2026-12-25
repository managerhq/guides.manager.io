---
title: "Kapitalkonti"
description: "Hold styr på, hvad hver ejer har skudt ind i virksomheden, hævet og tjent."
sourceHash: "7187821dab87"
---
En kapitalkonto viser én ejers andel af virksomheden. Brug den til ejere af enkeltmandsvirksomheder, interessenter og deltagere i lignende ejerledede virksomheder.

::: owner
Virksomheden og dens ejer er adskilt i regnskabet, også selvom loven behandler dem som én. Når du flytter dine egne penge ind på virksomhedens bankkonto, har virksomheden ikke tjent dem: Den skylder dig dem. Når du hæver penge til dig selv, har virksomheden ikke brugt dem: Den har givet dig noget af din andel tilbage. En kapitalkonto er der, hvor begge dele registreres.
:::

## Opsætning

1. Slå `Capital Accounts` til under `Customize`.
2. Klik på `New Capital Account`, og indtast ejerens navn. Opret én for hver ejer.

Alle kapitalkonti lægges sammen i linjen `Capital Accounts` under egenkapital på balancen. Saldoen på hver enkelt står på fanen `Capital Accounts`.

Hvor mange du har brug for, afhænger af virksomheden: én for ejeren af en enkeltmandsvirksomhed, én for hver interessent i et interessentskab, én for hver begunstiget i en trust, én for hvert medlem af en fond.

Du kan omdøbe linjen på balancen, for eksempel til »Ejerens egenkapital« i en enkeltmandsvirksomhed. Redigér kontoen under `Settings` → `Chart of Accounts`.

Når en ejer træder ud, kan kapitalkontoen ikke slettes, fordi transaktioner henviser til den. Redigér den, og sæt flueben i `Inactive`.

## Registrér transaktioner med ejeren

| Hvad der skete | Registrér | Linje |
|---|---|---|
| Ejeren skyder penge ind i virksomheden | Indbetaling (i Manager: »Kvittering«) | `Capital Accounts` → ejeren |
| Ejeren hæver penge | Betaling | `Capital Accounts` → ejeren |
| Virksomheden betaler en privat regning for ejeren | Betaling | `Capital Accounts` → ejeren |
| Ejeren betaler en af virksomhedens omkostninger af egen lomme | [Udgiftsbilag](/purchases/expense-claims/) med ejeren som `Paid by` | Udgiftskontoen |
| Ejeren tager varer fra lageret til sig selv | [Lagerafskrivning](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → ejeren |
| En betaling er delvis privat, for eksempel en telefonregning | Betaling med to linjer | Udgiftskontoen for virksomhedens andel, `Capital Accounts` → ejeren for resten |

Ingen af disse er indtægter eller udgifter, så ingen af dem ændrer resultatet.

## Underkonti: se, hvad saldoen består af

Saldoen på en kapitalkonto er et enkelt tal. Vil du se, hvordan den er sammensat, så brug underkonti. Gå til `Settings` → `Capital subaccounts`, og opret for eksempel:

- Indskudt kapital
- Hævninger
- Andel af resultat

De samme underkonti gælder for alle kapitalkonti. Når du bogfører på `Capital Accounts`, vælger du så ejeren og underkontoen.

`Reports` → `Capital Accounts Summary` viser hver ejers primosaldo, bevægelser pr. underkonto og ultimosaldo.

## Resultat

Resultatet lægges ikke automatisk til kapitalkontiene. Det samler sig på `Retained earnings`.

- **Enkeltmandsvirksomhed:** Du kan lade det stå der. Egenkapitalen er `Capital Accounts` plus `Retained earnings`, og begge dele tilhører dig.
- **Interessentskab:** Fordel resultatet mellem interessenterne med en postering ved årets udgang. Så hober resultatet sig ikke op på `Retained earnings` år efter år, og du kan se, hvor meget af det der nu tilhører hver interessent.

| Konto | Debet | Kredit |
|---|--:|--:|
| Overført resultat | 60,000.00 | |
| Kapital konti → Interessent A → Andel af resultat | | 36,000.00 |
| Kapital konti → Interessent B → Andel af resultat | | 24,000.00 |

Se [Årsafslutning](/accountants/year-end/).

## Løn til ejeren

I mange lande kan ejeren af en enkeltmandsvirksomhed eller en interessent ikke være ansat i sin egen virksomhed, og de penge, vedkommende tager ud, er hævninger og ikke løn. Registrér dem på vedkommendes kapitalkonto. En selskabsdirektør, der er på lønningslisten, er en [medarbejder](/payroll/employees/). Spørg din revisor, hvad der gælder for dig.

## Selskaber

Et selskabs egenkapital består som regel af selskabskapital og overført resultat, ikke af kapitalkonti. Opret en konto »Selskabskapital« under `Equity` i kontoplanen. Til en direktørs eller kapitalejers mellemregningskonto bruger du en [særlig konto](/assets/special-accounts/) eller en gældskonto.
