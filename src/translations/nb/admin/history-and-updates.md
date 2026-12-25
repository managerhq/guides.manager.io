---
title: "Historikk, oppdateringer og vedlikehold"
navTitle: "Historikk og oppdateringer"
description: "Se hvem som endret hva og når, hold Manager oppdatert, og forstå versjonsnumrene."
sourceHash: "0a3f02673854"
---
## Historikk

Manager registrerer hver endring som gjøres i en bedrift: hver post som opprettes, endres eller slettes.

Åpne bedriften og klikk på `History` øverst til høyre. Du må ha full tilgang til bedriften.

| Kolonne | Viser |
|---|---|
| `Timestamp` | Når |
| `User` | Hvem. I skrivebordsutgaven er det én bruker |
| `Description` | Hvilken post |
| `Action` | Opprettet, oppdatert eller slettet |

Filtrer på bruker, på posttype eller på handling. Klikk på `View` på en rad for å se postens verdier før og etter, med de gamle verdiene gjennomstreket.

For å se historikken til bare én post åpner du posten med `View` og klikker på den lille knappen `History` nederst i skjermbildet. Den svarer på «når ble denne fakturaen opprettet, og hvem har endret den siden?» uten at du må lete.

Å sende en e-post er ikke en endring i regnskapet, så det står ikke i `History`. Sendt e-post har sin egen liste: se nedenfor.

Bruksområder:

- **Noe er endret, og du vet ikke hvorfor.** Finn posten i `History` og se hvem som endret den, og hva den var før.
- **Noe er slettet.** `History` viser hva det inneholdt, slik at du kan registrere det på nytt.
- **En endring må reverseres.** Knappen `Undo` nederst på en historikkside tilbakestiller endringene som vises der, til de forrige verdiene. Hvis én handling endret flere poster, tilbakestilles de samlet. En angring kan ikke selv angres, så les først hva siden lister opp.
- **Gjennomgang.** En eier eller regnskapsfører kan se gjennom det som er registrert siden sist de kikket.

::: warning Før du angrer
- `Undo` er ikke begrenset til den siste endringen. Du kan angre en hvilken som helst oppføring i listen, i hvilken som helst rekkefølge.
- Det virker bare hvis posten fortsatt er slik den endringen etterlot den. Hvis posten er endret igjen etterpå, skjer det ingenting: angre den senere endringen først, eller rediger posten for hånd.
- En oppføring du angrer, forsvinner fra `History`.
- Poster viser til hverandre. Å angre opprettelsen av et anleggsmiddel påvirker for eksempel kjøpsfakturaen det ble kjøpt med (Manager kaller en kjøpsfaktura «Transport faktura»). Når andre poster er avhengige av den du tilbakestiller, tar du en [sikkerhetskopi](/admin/backup/) først.
:::

Historikken er en del av bedriftsfilen, så den følger med i sikkerhetskopiene.

## E-post og vedlegg

Ved siden av `History`:

- `Emails` lister opp hver e-post som er sendt fra bedriften, med status.
- `Attachments` lister opp hver fil som er lagt ved en post, så snart det finnes minst én.

## Oppdatere Manager

Manager forbedres fortløpende, og det kommer ofte nye versjoner. Du trenger ikke alle. Oppdater når en utgivelse inneholder noe du vil ha, eller hver måned eller annenhver måned for å holde deg à jour.

### Versjonsnumre

Et versjonsnummer er en dato og et byggnummer: `26.5.15.3605` er versjonen som ble gitt ut 15. mai 2026. Listen over utgivelser, med hva som er endret i hver, finner du på [www.manager.io/releases](https://www.manager.io/releases/).

Versjonen du kjører, vises i grått nederst i hvert skjermbilde. I skrivebordsutgaven står den også under `Help` → `About`. Oppgi den når du ber om hjelp.

### Skrivebordsutgaven

1. Ta en [sikkerhetskopi](/admin/backup/) av hver bedrift.
2. Last ned den gjeldende versjonen fra [www.manager.io/download](https://www.manager.io/download/).
3. Installer den over den gamle. Ikke avinstaller noe først. På macOS drar du den nye Manager til Programmer og lar den erstatte den gamle kopien.

Dataene dine berøres ikke av installasjonen. Hver bedrift oppdateres automatisk første gang du åpner den.

### Serverutgaven

Se [Serverutgaven](/admin/server-edition/).

### Skyutgaven

Kjører alltid den nyeste versjonen. Du trenger ikke å gjøre noe.

::: warning Du kan ikke gå tilbake
Når en nyere versjon har åpnet en bedrift, kan ikke en eldre versjon åpne den. Dette har betydning når to datamaskiner er involvert: hvis regnskapsføreren din oppdaterer og sender bedriften tilbake til deg, må du også oppdatere før du kan importere den. Skyutgaven har alltid den nyeste versjonen, så oppdater skrivebordsutgaven før du importerer en sikkerhetskopi som er tatt fra skyen.

Hvis du noen gang må tilbake til en eldre versjon, er den eneste utveien å gjenopprette en sikkerhetskopi som ble laget før oppdateringen.
:::

## Språk og utseende

- Språkvelgeren på topplinjen endrer språket i Managers skjermbilder for deg. Den endrer ikke dataene dine eller det som skrives ut med dine egne ord. Manager finnes på omtrent sytti språk.
- Bryteren for mørk modus står ved siden av.

### Hva et språkbytte oversetter og ikke oversetter

Manager oversetter sine egne ord: fanenavn, feltetiketter, knapper, rapporttitler og navnene på innebygde kontoer. Det oversetter ikke noe du selv har skrevet: kontoene og gruppene du har opprettet, varenavn, beskrivelser, navn på egendefinerte felt, bunntekster.

De innebygde etikettene på utskrevne dokumenter følger språket du arbeider i akkurat da. For å lage en faktura på fransk til én kunde bytter du til fransk, åpner fakturaen og skriver den ut eller sender den på e-post, og bytter så tilbake.

Hvis du arbeider på to språk:

- Gi dine egne kontoer navn på begge, for eksempel «Donaciones | Donations». Innebygde kontoer oversettes for deg.
- Skriv beskrivelser, betalingsbetingelser og bunntekster på språket til den som skal lese dokumentet.
- Bytt frem og tilbake og se på dokumentene dine på hvert språk før du sender noen av dem.

Med arabisk, dhivehi, hebraisk, kurdisk, pashto, persisk eller urdu går hele skjermbildet, og dokumentene dine, fra høyre mot venstre.

## Frigjøre diskplass

I skjermbildet `Businesses` viser hver bedrift størrelsen på filen sin. Klikk på størrelsen for å komme til `Vacuum`, som bygger filen opp på nytt og frigjør plass som slettede poster har etterlatt. Det er sjelden nødvendig.

## Låsedato

Vil du hindre at avsluttede perioder blir endret, se [Låsedato](/accountants/lock-date/).
