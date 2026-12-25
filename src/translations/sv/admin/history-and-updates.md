---
title: "Historik, uppdateringar och underhåll"
navTitle: "Historik och uppdateringar"
description: "Se vem som ändrade vad och när, håll Manager uppdaterat och förstå versionsnumren."
sourceHash: "0a3f02673854"
---
## Historik

Manager registrerar varje ändring som görs i ett företag: varje post som skapas, ändras eller raderas.

Öppna företaget och klicka på `History` uppe till höger. Du behöver full åtkomst till företaget.

| Kolumn | Visar |
|---|---|
| `Timestamp` | När |
| `User` | Vem. I skrivbordsversionen finns det en enda användare |
| `Description` | Vilken post |
| `Action` | Skapad, uppdaterad eller raderad |

Filtrera på användare, på typ av post eller på åtgärd. Klicka på `View` på en rad för att se postens värden före och efter, med de gamla värdena överstrukna.

Vill du se historiken för en enda post öppnar du posten med `View` och klickar på den lilla knappen `History` längst ner på skärmen. Den svarar på frågan ”när skapades den här fakturan, och vem har ändrat den sedan dess?” utan att du behöver söka.

Att skicka ett e-postmeddelande är ingen ändring i din bokföring, så det finns inte med i `History`. Skickad e-post har en egen lista: se nedan.

Användningsområden:

- **Något har ändrats och du vet inte varför.** Leta upp posten i `History` och se vem som ändrade den och hur den såg ut innan.
- **Något har raderats.** `History` visar vad posten innehöll, så att du kan registrera den igen.
- **En ändring behöver backas.** Knappen `Undo` längst ner på en historiksida återställer ändringarna som visas där till de tidigare värdena. Om en åtgärd ändrade flera poster återställs de tillsammans. En ångring kan inte själv ångras, så läs först vad sidan listar.
- **Granskning.** En ägare eller redovisningskonsult kan gå igenom vad som har registrerats sedan de senast tittade.

::: warning Innan du ångrar
- `Undo` är inte begränsat till den senaste ändringen. Du kan ångra vilken rad som helst i listan, i vilken ordning som helst.
- Det fungerar bara om posten fortfarande ser ut som den ändringen lämnade den. Om posten har ändrats igen sedan dess händer ingenting: ångra den senare ändringen först, eller redigera posten för hand.
- En rad som du ångrar försvinner från `History`.
- Poster hänvisar till varandra. Om du till exempel ångrar att en anläggningstillgång skapades påverkas inköpsfakturan som den köptes med. När andra poster är beroende av den du återställer gör du först en [säkerhetskopia](/admin/backup/).
:::

Historiken är en del av företagsfilen och följer därför med i säkerhetskopior.

## E-post och bifogade filer

Bredvid `History`:

- `Emails` listar alla e-postmeddelanden som har skickats från företaget, med status.
- `Attachments` listar alla filer som har bifogats till någon post, så snart det finns minst en.

## Uppdatera Manager

Manager förbättras hela tiden, och nya versioner kommer ofta. Du behöver inte varenda en. Uppdatera när en version innehåller något du vill ha, eller varje eller varannan månad för att hålla dig aktuell.

### Versionsnummer

Ett versionsnummer består av ett datum och ett byggnummer: `26.5.15.3605` är versionen som släpptes den 15 maj 2026. Listan över versioner, med vad som ändrades i var och en, finns på [www.manager.io/releases](https://www.manager.io/releases/).

Versionen du kör visas i grått längst ner på varje skärm. I skrivbordsversionen finns den också under `Help` → `About`. Ange den när du ber om hjälp.

### Skrivbordsversionen

1. Gör en [säkerhetskopia](/admin/backup/) av varje företag.
2. Ladda ner den aktuella versionen från [www.manager.io/download](https://www.manager.io/download/).
3. Installera den över den gamla. Avinstallera ingenting först. På macOS drar du nya Manager till Program och låter den ersätta den gamla kopian.

Dina data berörs inte av installationen. Varje företag uppdateras automatiskt första gången du öppnar det.

### Serverversionen

Se [Serverversionen](/admin/server-edition/).

### Molnversionen

Kör alltid den senaste versionen. Du behöver inte göra något.

::: warning Du kan inte gå tillbaka
När en nyare version väl har öppnat ett företag kan en äldre version inte öppna det. Det spelar roll när två datorer är inblandade: om din redovisningskonsult uppdaterar och skickar tillbaka ditt företag måste du också uppdatera innan du kan importera det. Molnversionen har alltid den senaste versionen, så uppdatera din skrivbordsversion innan du importerar en säkerhetskopia som hämtats från molnet.

Om du någon gång måste gå tillbaka till en äldre version är den enda vägen att återställa en säkerhetskopia som gjordes före uppdateringen.
:::

## Språk och utseende

- Språkväljaren i det övre fältet byter språk på Managers skärmar för dig. Den ändrar inte dina data eller det som skrivs ut med dina egna ord. Manager finns på ungefär sjuttio språk.
- Växlingsknappen för mörkt läge sitter bredvid.

### Vad ett språkbyte översätter och inte översätter

Manager översätter sina egna ord: fliknamn, fältetiketter, knappar, rapportrubriker och namnen på inbyggda konton. Det översätter ingenting som du själv har skrivit: kontona och grupperna du har skapat, artikelnamn, beskrivningar, namn på anpassade fält, sidfötter.

De inbyggda etiketterna på utskrivna dokument följer det språk du arbetar på i det ögonblicket. Vill du ta fram en faktura på franska till en kund byter du till franska, öppnar fakturan och skriver ut eller e-postar den, och byter sedan tillbaka.

Om du arbetar på två språk:

- Namnge dina egna konton på båda, till exempel ”Donaciones | Donations”. Inbyggda konton översätts åt dig.
- Skriv beskrivningar, betalningsvillkor och sidfötter på det språk som den som ska läsa dokumentet använder.
- Växla fram och tillbaka och titta på dina dokument på båda språken innan du skickar något.

Med arabiska, dhivehi, hebreiska, kurdiska, pashto, persiska eller urdu går hela skärmen, och dina dokument, från höger till vänster.

## Frigöra diskutrymme

På skärmen `Businesses` visas storleken på varje företags fil. Klicka på storleken för att komma till `Vacuum`, som bygger om filen och frigör utrymme som raderade poster har lämnat efter sig. Det behövs sällan.

## Låsdatum

Om du vill hindra att avslutade perioder ändras, se [Låsdatum](/accountants/lock-date/).
