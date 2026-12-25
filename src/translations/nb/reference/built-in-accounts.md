---
title: "Innebygde kontoer"
description: "Oppslag: alle kontoene Manager oppretter selv, hvor de står, hva som får dem til å dukke opp og hva de brukes til."
sourceHash: "1efad2ad0ded"
---
Manager legger til kontoer i [kontoplanen](/accountants/chart-of-accounts/) din etter hvert som du tar funksjoner i bruk. Du kan gi dem nytt navn, gi dem en kode og flytte dem til en annen gruppe. Du kan ikke slette dem så lenge funksjonen som trenger dem, er i bruk. De forsvinner når den ikke lenger er det.

## Balanse: eiendeler

| Konto | Dukker opp når | Inneholder |
|---|---|---|
| `Cash & cash equivalents` | Du legger til en bank- eller kontantkonto | Summen av alle bank- og kontantkontoer |
| `Accounts receivable` | Du legger til en kunde | Det kundene skylder deg |
| `Inventory on hand` | Du legger til en lagervare | Kostprisen på varene du eier |
| `Negative inventory clearing` | Du legger til en lagervare | Kost knyttet til varer der eid mengde er null eller negativ. Normalt tom |
| `Fixed assets, at cost` | Du legger til et anleggsmiddel | Det du betalte for anleggsmidlene |
| `Fixed assets, accumulated depreciation` | Du legger til et anleggsmiddel | Avskrivninger ført til nå (et negativt beløp) |
| `Intangible assets, at cost` | Du legger til en immateriell eiendel | Det du betalte for immaterielle eiendeler |
| `Intangible assets, accumulated amortization` | Du legger til en immateriell eiendel | Amortisering ført til nå |
| `Investments` | Du legger til en investering | Investeringer til markedsverdi |
| `Special Accounts` | Du legger til en spesiell konto | Summen av spesielle kontoer på standard kontrollkonto |
| `Billable time` | Du registrerer fakturerbar tid | Utført arbeid som ennå ikke er fakturert |
| `Billable expenses` | Du slår på fakturerbare utgifter | Kostnader som skal viderefaktureres til kunder |
| `Withholding tax receivable` | Du slår den på under `Settings` → `Withholding tax` | Skatt som kunder har holdt tilbake, i påvente av bekreftelser |
| `Withholding tax` | Du registrerer en kvittering for kildeskatt | Bekreftet kildeskatt som du kan kreve fradrag for |

## Balanse: gjeld

| Konto | Dukker opp når | Inneholder |
|---|---|---|
| `Accounts payable` | Du legger til en leverandør | Det du skylder leverandørene |
| `Tax payable` | Du legger til en skattekode med en sats, på standardkontoen | Innkrevd avgift minus betalt avgift: det du skylder skattemyndighetene |
| `Employee clearing account` | Du legger til en ansatt | Det du skylder de ansatte, eller de skylder deg |
| `Expense claims` | Du legger til en utleggsbetaler | Det du skylder personer som har lagt ut for bedriftens kostnader |
| `Withholding tax payable` | Du slår den på under `Settings` → `Withholding tax` | Skatt som du har holdt tilbake fra leverandører og skylder skattemyndighetene |
| `Interdivisional loan` | Du legger til en avdeling | Det avdelingene skylder hverandre. Går i null for bedriften samlet |

## Balanse: egenkapital

| Konto | Dukker opp når | Inneholder |
|---|---|---|
| `Retained earnings` | Alltid | Alt overskudd og underskudd til nå, pluss motposter til startsaldoer og direkte føringer |
| `Capital Accounts` | Du legger til en kapitalkonto | Eiernes andeler |
| `Inter Account Transfers` | Du legger til en bank- eller kontantkonto | En interimskonto for overføringer som er registrert som separate betalinger og innbetalinger (i Manager kalt «Kvitteringer»). Skal være null |
| `Suspense` | Alltid, men vises bare når den har en saldo | Beløp som Manager ikke kunne plassere. Skal være null |

## Resultatregnskap: inntekter

| Konto | Dukker opp når | Inneholder |
|---|---|---|
| `Inventory - sales` | Du legger til en lagervare | Salg av lagervarer |
| `Billable time - invoiced` | Du registrerer fakturerbar tid | Fakturert tid |
| `Billable time - movement` | Du registrerer fakturerbar tid | Registrert tid minus tid som er fakturert eller avskrevet |
| `Billable expenses - invoiced` | Du slår på fakturerbare utgifter | Viderefakturerte utgifter |
| `Late payment fees` | Du registrerer et forsinkelsesgebyr | Gebyrer belastet kunder |
| `Investment gains (losses)` | Du legger til en investering | Endring i investeringenes markedsverdi |

## Resultatregnskap: kostnader

| Konto | Dukker opp når | Inneholder |
|---|---|---|
| `Inventory - cost` | Du legger til en lagervare | Kostprisen på solgte lagervarer |
| Lageravskrivninger | Du registrerer en lageravskrivning | Kostprisen på avskrevne varer |
| `Billable expenses - cost` | Du slår på fakturerbare utgifter | Kostnaden for viderefakturerte utgifter |
| `Fixed assets - depreciation` | Du legger til et anleggsmiddel | Periodens avskrivninger |
| `Fixed assets - loss on disposal` | Du avhender et anleggsmiddel | Bokført verdi av avhendede anleggsmidler, minus salgssum |
| `Intangible assets - amortization` | Du legger til en immateriell eiendel | Periodens amortisering |
| `Intangible assets - loss on disposal` | Du avhender en immateriell eiendel | Bokført verdi av avhendede immaterielle eiendeler, minus salgssum |
| `Foreign exchange gains (losses)` | Du legger til en utenlandsk valuta | Valutagevinster og -tap, realiserte og urealiserte |
| `Rounding expense` | Du bruker `Rounding` på en salgsfaktura | Avrundingsdifferanser |

## Kontrollkontoer og egendefinerte varianter av dem

Mange av balansekontoene ovenfor er kontrollkontoer: én linje som summerer en reskontro. Du kan opprette flere av hvert slag under `Settings` → `Control Accounts` og knytte poster til dem. Når ingenting lenger bruker standardkontoen, forsvinner den. Se [Kontrollkontoer](/accountants/control-accounts/).

## Kontoer du oppretter selv

Alt annet: salgskontoene dine for tjenester, alle vanlige kostnader, lån, aksjekapital, påløpte kostnader og forskuddsbetalinger. Se [Kontoplan](/accountants/chart-of-accounts/).
