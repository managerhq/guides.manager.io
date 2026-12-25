---
title: "Indbyggede konti"
description: "Opslag: alle de konti, Manager selv opretter, hvor de står, hvad der får dem til at dukke op, og hvad de bruges til."
sourceHash: "1efad2ad0ded"
---
Manager føjer konti til din [kontoplan](/accountants/chart-of-accounts/), efterhånden som du tager funktioner i brug. Du kan omdøbe dem, give dem et kontonummer og flytte dem til en anden gruppe. Du kan ikke slette dem, så længe den funktion, der har brug for dem, er i brug. De forsvinder, når den ikke længere er det.

## Balance: aktiver

| Konto | Dukker op, når | Indeholder |
|---|---|---|
| `Cash & cash equivalents` | Du tilføjer en bank- eller kontantkonto | Summen af alle bank- og kontantkonti |
| `Accounts receivable` | Du tilføjer en kunde | Det, kunderne skylder dig |
| `Inventory on hand` | Du tilføjer en lagervare | Kostprisen for det lager, du ejer |
| `Negative inventory clearing` | Du tilføjer en lagervare | Kostpris knyttet til varer, hvor det antal, du ejer, er nul eller negativt. Normalt tom |
| `Fixed assets, at cost` | Du tilføjer et anlægsaktiv | Det, du har betalt for anlægsaktiverne |
| `Fixed assets, accumulated depreciation` | Du tilføjer et anlægsaktiv | De afskrivninger, der er foretaget til dato (et negativt beløb) |
| `Intangible assets, at cost` | Du tilføjer et immaterielt aktiv | Det, du har betalt for de immaterielle aktiver |
| `Intangible assets, accumulated amortization` | Du tilføjer et immaterielt aktiv | De afskrivninger, der er foretaget til dato |
| `Investments` | Du tilføjer en investering | Investeringer til markedsværdi |
| `Special Accounts` | Du tilføjer en særlig konto | Summen af de særlige konti på standardsamlekontoen |
| `Billable time` | Du registrerer fakturerbar tid | Udført arbejde, der endnu ikke er faktureret |
| `Billable expenses` | Du slår fakturerbare udgifter til | Udgifter, der skal viderefaktureres til kunder |
| `Withholding tax receivable` | Du slår den til under `Settings` → `Withholding tax` | Skat, som kunder har tilbageholdt, og som afventer dokumentation |
| `Withholding tax` | Du registrerer en kvittering for kildeskat | Dokumenteret tilbageholdt skat, som du kan modregne |

## Balance: forpligtelser

| Konto | Dukker op, når | Indeholder |
|---|---|---|
| `Accounts payable` | Du tilføjer en leverandør | Det, du skylder leverandørerne |
| `Tax payable` | Du tilføjer en momskode med en sats, på standardkontoen | Opkrævet moms minus betalt moms: det, du skylder skattemyndighederne |
| `Employee clearing account` | Du tilføjer en medarbejder | Det, du skylder medarbejderne, eller de skylder dig |
| `Expense claims` | Du tilføjer en betaler af udgiftsbilag | Det, du skylder personer, som har lagt ud for virksomhedens udgifter |
| `Withholding tax payable` | Du slår den til under `Settings` → `Withholding tax` | Skat, som du har tilbageholdt hos leverandører og skylder skattemyndighederne |
| `Interdivisional loan` | Du tilføjer en afdeling | Det, afdelingerne skylder hinanden. Går i nul for virksomheden som helhed |

## Balance: egenkapital

| Konto | Dukker op, når | Indeholder |
|---|---|---|
| `Retained earnings` | Altid | Alt overskud og underskud til dato plus modposter til udgangsbalancer og direkte bogføringer |
| `Capital Accounts` | Du tilføjer en kapitalkonto | Ejernes andele |
| `Inter Account Transfers` | Du tilføjer en bank- eller kontantkonto | En mellemregningskonto til overførsler, der er registreret som en betaling og en indbetaling (i Manager: »Kvittering«) hver for sig. Bør være nul |
| `Suspense` | Altid, men vises kun, når den har en saldo | Beløb, som Manager ikke kunne placere. Bør være nul |

## Resultatopgørelse: indtægter

| Konto | Dukker op, når | Indeholder |
|---|---|---|
| `Inventory - sales` | Du tilføjer en lagervare | Salg af lagervarer |
| `Billable time - invoiced` | Du registrerer fakturerbar tid | Faktureret tid |
| `Billable time - movement` | Du registrerer fakturerbar tid | Registreret tid minus tid, der er faktureret eller afskrevet |
| `Billable expenses - invoiced` | Du slår fakturerbare udgifter til | Viderefakturerede udgifter |
| `Late payment fees` | Du registrerer et rykkergebyr | Gebyrer opkrævet hos kunder |
| `Investment gains (losses)` | Du tilføjer en investering | Ændring i investeringernes markedsværdi |

## Resultatopgørelse: udgifter

| Konto | Dukker op, når | Indeholder |
|---|---|---|
| `Inventory - cost` | Du tilføjer en lagervare | Kostprisen for solgte lagervarer |
| Lagerafskrivninger | Du registrerer en lagerafskrivning | Kostprisen for afskrevet lager |
| `Billable expenses - cost` | Du slår fakturerbare udgifter til | Kostprisen for viderefakturerede udgifter |
| `Fixed assets - depreciation` | Du tilføjer et anlægsaktiv | Periodens afskrivninger |
| `Fixed assets - loss on disposal` | Du afhænder et anlægsaktiv | Den bogførte værdi af afhændede aktiver minus salgsprovenu |
| `Intangible assets - amortization` | Du tilføjer et immaterielt aktiv | Periodens afskrivninger |
| `Intangible assets - loss on disposal` | Du afhænder et immaterielt aktiv | Den bogførte værdi af afhændede immaterielle aktiver minus salgsprovenu |
| `Foreign exchange gains (losses)` | Du tilføjer en fremmedvaluta | Kursgevinster og kurstab, realiserede og urealiserede |
| `Rounding expense` | Du bruger `Rounding` på en salgsfaktura | Afrundingsdifferencer |

## Samlekonti og deres tilpassede udgaver

Mange af balancekontiene ovenfor er samlekonti: én linje, der viser summen af en reskontro. Du kan oprette flere af hver slags under `Settings` → `Control Accounts` og knytte poster til dem. Når intet længere bruger standardkontoen, forsvinder den. Se [Samlekonti](/accountants/control-accounts/).

## Konti, du selv opretter

Alt andet: dine salgskonti for tjenesteydelser, alle almindelige udgifter, lån, selskabskapital, periodeafgrænsningsposter og forudbetalinger. Se [Kontoplan](/accountants/chart-of-accounts/).
