---
title: "Øv i en testbedrift"
navTitle: "Øv i en testbedrift"
description: "Opprett en ekstra bedrift å eksperimentere i, slik at feil ikke koster noe. Hva du kan prøve, og hvordan du øver på en kopi av det virkelige regnskapet ditt."
sourceHash: "08933ee0bd37"
---
Den tryggeste måten å lære Manager på, eller å prøve en funksjon du ikke har brukt før, er i en bedrift som ikke betyr noe. Du kan ha så mange bedrifter du vil i alle utgavene, og hver av dem er en egen fil. Ingenting du gjør i én, påvirker en annen.

## Opprett en

**En tom testbedrift.** På skjermbildet `Businesses` klikker du på `Add Business` og deretter på `Create New Business`, og du gir den et navn du ikke kan forveksle med den virkelige, for eksempel «Test». Den starter tom, som enhver ny bedrift.

**En kopi av den virkelige bedriften din.** Bedre når du vil se hvordan en endring vil påvirke dine egne tall. Ta en [sikkerhetskopi](/admin/backup/) av den virkelige bedriften, importer den, og gi kopien nytt navn med en gang: se [Kopiere en bedrift](/admin/moving-data/#copy-a-business).

::: warning Vit hvilken du er i
Navnet øverst til venstre på skjermen er bedriften du arbeider i. Sjekk det før du registrerer noe, særlig når testbedriften er en kopi og ser ut som den virkelige.
:::

## Dette er verdt å prøve

- Slå på en fane du er usikker på, og se hva den tilfører, før du slår den på i den virkelige bedriften. Se [Velg fanene dine](/start/tabs/).
- Registrer én transaksjon og se på `Summary` hvilke kontoer som endret seg. Åpne deretter tallet for å se posteringen bak det.
- Se når innebygde kontoer dukker opp. Opprett et anleggsmiddel, registrer fakturerbar tid eller legg til en skattekode, og følg med på [kontoplanen](/accountants/chart-of-accounts/).
- Kryss av for `Show balances on cash basis` på `Summary` og sammenlign. Se [Fanen Sammendrag](/reports/summary/).
- Bygg en kontoplan med grupper før du bestemmer deg for den.
- Lag et [egendefinert felt](/customize/custom-fields/) eller et [tema](/customize/themes-and-footers/) og se på dokumentene det gir.
- Prøv ut en [masseoperasjon](/customize/lists-and-bulk-tools/) eller en import av kontoutskrift før du kjører den på virkelige data.
- Øv på å ta en sikkerhetskopi og gjenopprette den.

## Tips

- Se på `Summary` etter hvert steg. Det er den raskeste måten å lære hva hver type transaksjon gjør.
- Hold antallet transaksjoner lavt. Én faktura og én innbetaling (i Manager kalt «Kvittering») viser en virkning tydelig. Femti skjuler den.
- Slett en transaksjon igjen og se at tallene går tilbake.

## Når du er ferdig

Fjern testbedriften med `Remove Business` på skjermbildet `Businesses`, eller behold den til neste gang. Se [Fjerne en bedrift](/admin/backup/#removing-a-business).
