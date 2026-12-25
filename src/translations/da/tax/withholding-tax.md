---
title: "Tilbageholdt skat"
description: "Når kunder skal tilbageholde en del af det, de skylder dig, og betale den til staten, eller du skal gøre det samme over for leverandører."
sourceHash: "342a3184fd9f"
---
I nogle lande skal den, der betaler en faktura, tilbageholde en procentdel og betale den til skattemyndighederne på leverandørens vegne. Leverandøren modtager færre penge og får et bevis, så skatten kan modregnes som et tilgodehavende. Det kaldes tilbageholdt skat, også kendt som kildeskat.

Det er noget andet end moms, omsætningsafgift eller GST, som håndteres med [momskoder](/tax/tax-codes/). Hvis tilbageholdt skat ikke findes, dér hvor du er, kan du springe denne side over.

Det er også noget andet end skat, der trækkes i medarbejdernes løn. Den er et fradrag på [lønsedlen](/payroll/payslips/).

Manager håndterer begge retninger.

| Retning | Hvem tilbageholder | Indstilling |
|---|---|---|
| Tilgodehavende | Dine kunder tilbageholder af det, de betaler dig | `Withholding tax receivable` |
| Skyldig | Du tilbageholder af det, du betaler leverandører | `Withholding tax payable` |

## Slå det til

Gå til `Settings` → `Withholding tax`, og sæt flueben i den ene eller i begge. Hver af dem tilføjer sin konto i balancen og et afkrydsningsfelt `Withholding tax` på fakturaer.

Tilbageholdt skat registreres kun på fakturaer. En indbetaling (i Manager: »Kvittering«) eller betaling har ikke noget sådant afkrydsningsfelt, så et salg med tilbageholdt skat skal indtastes som en salgsfaktura, også selv om det betales med det samme.

## Når kunder tilbageholder skat hos dig

### På fakturaen

Sæt flueben i `Withholding tax` på en salgsfaktura, og indtast en `Rate` i procent eller et `Amount`.

En `Rate` beregnes af fakturaens total, inklusive eventuel moms, omsætningsafgift eller GST på den. Hvis din regel er en anden, for eksempel en procentdel af beløbet før moms eller forskellige satser for forskellige linjer, skal du selv regne tallet ud og indtaste det som et `Amount`.

Fakturaens total er uændret. Den tilbageholdte del tages ud af det, kunden skylder dig, og flyttes til en særskilt saldo, der også føres pr. kunde: `Withholding tax receivable`.

::: example
Faktura på 1,000. Kunden skal tilbageholde 10 %.

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender (kunde) | 900.00 | |
| Tilbageholdt skat - overskydende (kunde) | 100.00 | |
| Salg | | 1,000.00 |

Kunden betaler dig 900, og fakturaen er betalt fuldt ud.
:::

Fanen `Customers` har en kolonne `Withholding tax receivable`, der viser, hvad hver kunde har tilbageholdt og endnu ikke har dokumenteret med et bevis.

En [kreditnota](/sales/credit-notes/) har det samme afkrydsningsfelt `Withholding tax`. Brug det, når du krediterer en faktura, hvor der blev tilbageholdt skat, så det tilbageholdte beløb også nedsættes.

### Når beviset kommer

Kunden giver dig et bevis for, at de 100 er betalt til skattemyndighederne.

Den hurtigste vej går fra fanen `Customers`: klik på kundens tal i kolonnen `Withholding tax receivable` og derefter på `New Receipt`. Kunden er udfyldt. Indtast `Date`, `Amount` og en `Description`, for eksempel bevisets nummer.

Eller slå fanen `Withholding Tax Receipts` til med `Customize`, og klik på `New Withholding Tax Receipt`. Fanen viser alle de beviser, du har registreret.

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilbageholdt skat | 100.00 | |
| Tilbageholdt skat - overskydende (kunde) | | 100.00 |

`Withholding tax` er et aktiv: skat, der allerede er betalt på dine vegne, og som du kan modregne i din egen skat. Kontoen vises, når du har registreret din første kvittering for tilbageholdt skat.

### Når du bruger tilgodehavendet på din selvangivelse

Modregningen sker på selvangivelsen, ikke i Manager. Bagefter udligner du det beløb, du har modregnet, med en [postering](/accountants/journal-entries/), der krediterer `Withholding tax`. Hvad der skal debiteres, afhænger af, hvis skat der er betalt:

| Skatten er | Debitér |
|---|---|
| En skat for virksomheden, for eksempel selskabsskat | Den skatteudgiftskonto eller skattegældskonto, som den nedbringer |
| Ejerens personlige indkomstskat, som i en enkeltmandsvirksomhed eller et interessentskab | Ejerens kapitalkonto, som hævninger |

| Konto | Debet | Kredit |
|---|--:|--:|
| Skat af årets resultat | 100.00 | |
| Tilbageholdt skat | | 100.00 |

Din revisor kan fortælle dig, hvad der gælder for dig.

## Når du tilbageholder skat hos leverandører

### På købsfakturaen

Indtast købsfakturaen med hele omkostningen og med de sædvanlige konti og momskoder. Sæt derefter flueben i `Withholding tax`, og indtast satsen eller beløbet. Den tilbageholdte skat er ikke din udgift: udgiften bliver stående med det fulde beløb, og kun det, du skylder leverandøren, bliver mindre.

::: example
En leverandørs faktura på 2,000. Du skal tilbageholde 5 %.

| Konto | Debet | Kredit |
|---|--:|--:|
| Konsulenthonorarer | 2,000.00 | |
| Skyldige poster (kreditorer) (leverandør) | | 1,900.00 |
| Tilbageholdelse skat betalbar (leverandør) | | 100.00 |

Du betaler leverandøren 1,900.
:::

Fanen `Suppliers` har en kolonne `Withholding tax payable`.

### Betaling til skattemyndighederne

Klik på leverandørens tal i kolonnen `Withholding tax payable` på fanen `Suppliers` og derefter på `New Payment`. Betalingen åbnes med en linje for `Withholding tax payable`, hvor leverandøren og det skyldige beløb allerede er udfyldt. Vælg bankkontoen, og gem.

Du kan også starte fra `Payments`: vælg kontoen `Withholding tax payable` på linjen og derefter leverandøren.

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilbageholdelse skat betalbar (leverandør) | 100.00 | |
| Kontanter og lignende | | 100.00 |

Det ændrer ikke på, hvad du skylder leverandøren. Betal de resterende 1,900 til leverandøren som sædvanligt.

Hvis du skal give leverandørerne et bevis eller opliste dem på en angivelse, viser skærmen bag hvert tal i kolonnen `Withholding tax payable` alle de beløb, der er tilbageholdt og betalt for den pågældende leverandør.

## Ting, du skal undersøge lokalt

Satser, hvilke betalinger der er omfattet, om procentsatsen beregnes før eller efter moms, og hvordan beviserne ser ud, afhænger alt sammen af dit land. Spørg din revisor eller skattemyndighederne, og indtast et `Amount` i stedet for en `Rate`, når beregningen ikke er en simpel procentdel af fakturaen.
