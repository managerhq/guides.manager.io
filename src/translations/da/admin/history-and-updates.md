---
title: "Historik, opdateringer og vedligeholdelse"
navTitle: "Historik og opdateringer"
description: "Se, hvem der har ændret hvad og hvornår, hold Manager opdateret, og forstå versionsnumrene."
sourceHash: "0a3f02673854"
---
## Historik

Manager registrerer hver ændring, der foretages i en virksomhed: hver post, der oprettes, ændres eller slettes.

Åbn virksomheden, og klik på `History` øverst til højre. Du skal have fuld adgang til virksomheden.

| Kolonne | Viser |
|---|---|
| `Timestamp` | Hvornår |
| `User` | Hvem. I desktopudgaven er der én bruger |
| `Description` | Hvilken post |
| `Action` | Oprettet, opdateret eller slettet |

Filtrér efter bruger, efter posttype eller efter handling. Klik på `View` i en række for at se postens værdier før og efter, med de gamle værdier streget over.

Vil du kun se historikken for én post, skal du åbne posten med `View` og klikke på den lille knap `History` nederst på skærmen. Den besvarer spørgsmålet »hvornår blev denne faktura oprettet, og hvem har ændret den siden?« uden at du skal søge.

At sende en e-mail er ikke en ændring i dit regnskab, så det står ikke i `History`. Sendte e-mails har deres egen liste: se nedenfor.

Anvendelser:

- **Noget er ændret, og du ved ikke hvorfor.** Find posten i `History`, og se, hvem der ændrede den, og hvordan den så ud før.
- **Noget er blevet slettet.** `History` viser, hvad det indeholdt, så du kan indtaste det igen.
- **En ændring skal føres tilbage.** Knappen `Undo` nederst på en historikside fører de ændringer, der vises dér, tilbage til de tidligere værdier. Hvis én handling ændrede flere poster, føres de tilbage samlet. En fortrydelse kan ikke selv fortrydes, så læs først, hvad siden viser.
- **Gennemgang.** En ejer eller revisor kan løbe igennem, hvad der er indtastet, siden de sidst kiggede.

::: warning Før du fortryder
- `Undo` er ikke begrænset til den seneste ændring. Du kan fortryde en hvilken som helst linje på listen, i vilkårlig rækkefølge.
- Det virker kun, hvis posten stadig er, som den ændring efterlod den. Er posten blevet ændret igen siden, sker der ingenting: fortryd den senere ændring først, eller ret posten i hånden.
- En linje, du fortryder, forsvinder fra `History`.
- Poster henviser til hinanden. Fortryder du for eksempel oprettelsen af et anlægsaktiv, påvirker det den købsfaktura, det blev købt på. Når andre poster afhænger af den, du fører tilbage, skal du først lave en [backup](/admin/backup/).
:::

Historikken er en del af virksomhedsfilen, så den følger med i backups.

## E-mails og vedhæftede filer

Ved siden af `History`:

- `Emails` viser hver e-mail, der er sendt fra virksomheden, med dens status.
- `Attachments` viser hver fil, der er vedhæftet en post, så snart der findes mindst én.

## Opdatering af Manager

Manager forbedres løbende, og der kommer ofte nye versioner. Du behøver ikke dem alle. Opdatér, når en udgivelse indeholder noget, du gerne vil have, eller hver eller hver anden måned for at følge med.

### Versionsnumre

Et versionsnummer består af en dato og et buildnummer: `26.5.15.3605` er den version, der blev udgivet den 15. maj 2026. Listen over udgivelser, med hvad der er ændret i hver, findes på [www.manager.io/releases](https://www.manager.io/releases/).

Den version, du kører, vises med gråt nederst på hver skærm. I desktopudgaven står den også under `Help` → `About`. Oplys den, når du beder om hjælp.

### Desktopudgaven

1. Lav en [backup](/admin/backup/) af hver virksomhed.
2. Hent den aktuelle version på [www.manager.io/download](https://www.manager.io/download/).
3. Installér den oven på den gamle. Afinstallér ikke noget først. På macOS trækker du den nye Manager til Programmer og lader den erstatte den gamle kopi.

Installationen rører ikke dine data. Hver virksomhed bringes automatisk ajour, første gang du åbner den.

### Serverudgaven

Se [Serverudgaven](/admin/server-edition/).

### Cloududgaven

Kører altid den nyeste version. Du skal ikke gøre noget.

::: warning Du kan ikke gå tilbage
Når en nyere version først har åbnet en virksomhed, kan en ældre version ikke åbne den. Det har betydning, når to computere er involveret: hvis din revisor opdaterer og sender din virksomhed tilbage, skal du også opdatere, før du kan importere den. Cloududgaven kører altid den nyeste version, så opdatér din desktopudgave, før du importerer en backup, der er taget fra cloududgaven.

Skulle du nogensinde blive nødt til at gå tilbage til en ældre version, er den eneste udvej at gendanne en backup, der er lavet før opdateringen.
:::

## Sprog og udseende

- Sprogvælgeren på den øverste bjælke skifter sproget på Managers skærmbilleder for dig. Den ændrer ikke dine data eller det, der udskrives med dine egne ord. Manager findes på omkring halvfjerds sprog.
- Kontakten til mørk tilstand sidder ved siden af.

### Hvad et sprogskift oversætter, og hvad det ikke oversætter

Manager oversætter sine egne ord: fanenavne, feltnavne, knapper, rapporttitler og navnene på indbyggede konti. Den oversætter ikke noget, du selv har skrevet: de konti og grupper, du har oprettet, varenavne, beskrivelser, navne på brugerdefinerede felter, sidefødder.

De indbyggede betegnelser på udskrevne dokumenter følger det sprog, du arbejder i på det pågældende tidspunkt. Vil du lave en faktura på fransk til en enkelt kunde, skal du skifte til fransk, åbne fakturaen og udskrive den eller sende den som e-mail og derefter skifte tilbage.

Hvis du arbejder på to sprog:

- Navngiv dine egne konti på begge, for eksempel »Donaciones | Donations«. Indbyggede konti bliver oversat for dig.
- Skriv beskrivelser, betalingsbetingelser og sidefødder på det sprog, som modtageren af dokumentet læser.
- Skift frem og tilbage, og se på dine dokumenter på hvert sprog, før du sender nogen af dem.

Med arabisk, dhivehi, hebraisk, kurdisk, pashto, persisk eller urdu løber hele skærmen, og dine dokumenter, fra højre mod venstre.

## Frigør diskplads

På skærmen `Businesses` vises størrelsen på hver virksomheds fil. Klik på størrelsen for at komme til `Vacuum`, som genopbygger filen og frigør plads, som slettede poster har efterladt. Det er sjældent nødvendigt.

## Låsedato

Vil du forhindre, at afsluttede perioder bliver ændret, så se [Låsedato](/accountants/lock-date/).
