---
title: "Temaer og sidefødder"
description: "Ændr udseendet af fakturaer og andre dokumenter, og tilføj tekst som bankoplysninger og betingelser nederst på dem."
sourceHash: "6bffc3093548"
---
Tre ting bestemmer, hvordan et udskrevet dokument ser ud:

| Hvad | Bestemmer | Indsats |
|---|---|---|
| Virksomhedsoplysninger | Dit navn, din adresse og dit logo øverst | Et minut |
| Sidefødder | Tekst nederst: betalingsoplysninger, betingelser, bemærkninger | Nogle få minutter |
| Temaer | Hele layoutet | Mere. Kræver HTML eller hjælp |

De fleste virksomheder har kun brug for de to første.

## Virksomhedsoplysninger

`Settings` → `Business Details`. Indtast dit navn og din adresse, og tilføj dit logo i `Image`. De vises på alle dokumenter.

## Sidefødder

En sidefod er en tekstblok, der udskrives nederst på et dokument. På skærmen kalder Manager sidefødderne »Fodnoter«. Typiske sidefødder:

- Bankkontooplysninger til betaling
- Betalingsbetingelser og regler for rykkergebyrer
- En tak for handlen
- Lovpligtig tekst, som dit land kræver på fakturaer

### Opret en sidefod

1. Gå til `Settings` → `Footers`.
2. Vælg dokumenttypen: salgsfakturaer, salgstilbud, indkøbsordrer, lønsedler og så videre. Hver type har sin egen liste.
3. Klik på `New Footer`.
4. Indtast et `Name` til eget brug, og skriv teksten i `Content`.

`Content` kan være almindelig tekst eller HTML. Formularen viser de flettekoder, du kan indsætte: pladsholdere, der erstattes med værdier fra dokumentet, når det udskrives.

Almindelig tekst beholder sine linjeskift. Med HTML styrer du selv udseendet:

| Du vil have | Indhold |
|---|---|
| Betingelser med lille grå skrift | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| En tom boks til en underskrift | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Brug en sidefod til tekst, der er den samme på alle dokumenter, såsom bankoplysninger og betingelser. Brug et [brugerdefineret felt](/customize/custom-fields/) til noget, der ændrer sig fra dokument til dokument. Læg formateret tekst i en sidefod, ikke i en beskrivelse eller et brugerdefineret tekstfelt: de udskrives, som de er skrevet, så HTML vises dér som kode.

### Brug en sidefod

Vælg den i feltet `Footers` på et dokument. Du kan vælge mere end én: de udskrives efter hinanden.


Hvis en sidefod skal med på alle nye dokumenter af den type, skal du angive den i `Form Defaults` på fanen: åbn `Sales Invoices`, klik på `Form Defaults`, vælg sidefoden, og klik på `Update`.

### Billeder i sidefødder

Hvis du vil indsætte et billede, for eksempel en underskrift eller en QR-kode til betaling, skal det være indlejret i sidefodens HTML som et Base64-kodet `<img>`-tag.

## Titler

Hver dokumenttype har et afkrydsningsfelt `Custom title`. Sæt flueben i det for at erstatte standardoverskriften: »Momsfaktura« i stedet for »Faktura«, »Proforma« for et tilbud.

## Temaer

Et tema erstatter dokumenternes standardlayout med dit eget design.

### Hent et færdigt tema

Åbn `Extensions` på den øverste bjælke, og find udvidelsen med temaer. Den tilbyder design, som du kan installere uden at skrive noget selv. Se [Udvidelser](/customize/extensions/).

### Lav dit eget

1. Gå til `Settings` → `Themes`, og klik på `New Theme`.
2. Giv det et `Name`.
3. `Template` indeholder designet. Et nyt tema starter med et fungerende skelet.

Et tema er en komplet HTML-side med sine egne typografier og sit eget script. Når et dokument vises, indlæser siden dokumentets data og stiller dem op. Kommentarerne i skelettet beskriver dataene og foreslår, at du giver skelettet til en AI-assistent sammen med en beskrivelse af det design, du ønsker. Det er en praktisk måde at få et tema på uden at lære HTML.

Temaer fra ældre versioner, skrevet i skabelonsproget Liquid (de kan kendes på koder som `{{ business.name }}`), virker stadig, men nye temaer bør bruge det nuværende format.

### Anvend et tema

- På et enkelt dokument: sæt flueben i `Custom theme`, og vælg temaet.
- På alle nye dokumenter af en type: angiv det i `Form Defaults` på den pågældende fane.

Et tema har ingen forhåndsvisning. Hold et dokument, der bruger temaet, åbent i en anden browserfane, og genindlæs det efter hver ændring.

## Hvad der vises på dokumentet

Mange ting på et udskrevet dokument styres af afkrydsningsfelter på selve dokumentet, ikke af temaet:

| Afkrydsningsfelt | Virkning |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Viser de kolonner |
| `Show tax amount column` | Viser momsen pr. linje |
| `Show item images` | Viser varens billede på hver linje |
| `Hide` → `Due date`, `Balance due` | Udelader dem |
| `Total amount in base currency` | Tilføjer en sum i din egen valuta på fakturaer i fremmedvaluta |
| `Hide item name on printed documents` (på varen) | Udskriver kun varenummeret |

Angiv dem, du altid vil have, i `Form Defaults`.

Dato- og talformater kommer fra `Settings` → `Date & Number Format`.
