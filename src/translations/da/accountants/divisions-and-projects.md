---
title: "Afdelinger og projekter"
description: "To måder at se overskuddet for en del af virksomheden på. Afdelinger til faste dele såsom filialer, projekter til opgaver med en begyndelse og en afslutning."
sourceHash: "bb71ad9292a0"
---
Ét sæt bøger kan godt svare på »hvordan går det i filialen i Sydney?« eller »tjente vi penge på renoveringen for Smith?«. Manager har to værktøjer til det.

| | Afdelinger | Projekter |
|---|---|---|
| Til | Faste dele af virksomheden: filialer, afdelinger, fonde, produktlinjer | Opgaver med en begyndelse og en afslutning: en byggekontrakt, et arrangement, en opgave for en klient |
| Følger | Indtægter, udgifter og desuden aktiver og forpligtelser | Kun indtægter og udgifter |
| Oprettes under | `Settings` → `Divisions` | Fanen `Projects` |
| Giver dig | En resultatopgørelse og en balance pr. afdeling, side om side | Et overskudstal pr. projekt |

Du kan bruge begge dele samtidig.

## Afdelinger

### Opret dem

`Settings` → `Divisions` → `New Division`. Indtast et navn i `Name` og eventuelt en kode i `Code`.

Når en afdeling lukker, redigerer du den og sætter flueben i `Inactive`. Den tilbydes ikke længere på nye transaktioner og bliver stående i rapporter for tidligere perioder.

### Mærk transaktioner

Så snart der findes en afdeling, dukker feltet `Division` op to slags steder.

**På transaktionslinjer**, når kontoen på linjen er en indtægts- eller udgiftskonto, en balancekonto, du selv har oprettet, eller `Retained earnings`. Du vælger afdelingen for den linje.

**På stamdata**, for ting, der som helhed hører til én afdeling. Du angiver afdelingen én gang på posten, og hver transaktion for den følger med:

- bank- og kontantkonti
- kunder og leverandører
- medarbejdere
- anlægsaktiver og immaterielle aktiver
- lagervarer
- kapitalkonti og særlige konti
- betalere af udgiftsbilag

En post uden afdeling tilhører virksomheden som helhed. Dens saldo vises i opgørelser for hele virksomheden og ikke i nogen afdelings kolonne.

Vil du dele én omkostning mellem afdelinger, indtaster du den på flere linjer, én pr. afdeling, hver med sin del af beløbet.

::: tip Tilføj afdelinger til en eksisterende virksomhed
Du behøver ikke begynde forfra. Opret afdelingerne, redigér derefter hver bankkonto, kunde, leverandør, aktiv og anden post, og vælg dens afdeling. Deres tidligere transaktioner følger med.
:::

### Når afdelinger handler med hinanden

Hvis én afdelings bankkonto betaler en anden afdelings udgift, har den første afdeling lånt den anden penge. Manager holder hver afdeling i balance ved at bogføre forskellen på en konto, der hedder `Interdivisional loan`. Den vises i en afdelings balance og går i nul for virksomheden som helhed.

### Rapportér pr. afdeling

I `Profit and Loss Statement`, `Balance Sheet` og `Trial Balance` kan hver kolonne sættes til en afdeling. Tilføj en kolonne pr. afdeling for at sammenligne dem side om side, og lad `Division` stå tom i endnu en kolonne for at vise hele virksomheden. Se [Regnskabsopgørelser](/reports/financial-statements/).

En afdelings kolonne indeholder kun det, der er mærket med den afdeling. Indtægter og udgifter uden mærkning vises kun i kolonnen for hele virksomheden, så afdelingskolonnerne giver ikke nødvendigvis den samme sum.

`Reports` → `Division Exception Report` finder det, du har glemt at mærke. For en periode viser den de indtægts- og udgiftskonti, der har beløb uden afdeling. Klik på et beløb for at se transaktionerne, og åbn hver af dem med `Edit` for at tilføje afdelingen. Rapporten kan kun fortælle dig, at der mangler en afdeling, ikke at den valgte er den rigtige.

## Projekter

### Opret dem

Slå fanen `Projects` til med `Customize`. Klik på `New Project`, og indtast et navn i `Name`.

### Mærk transaktioner

Feltet `Project` dukker op på linjer i indbetalinger (i Manager: »Kvitteringer«), betalinger, salgs- og købsfakturaer, kredit- og debetnotaer, posteringer, udgiftsbilag, lønsedler, lagerafskrivninger og indkøbsordrer. Det tilbydes, når linjen er en indtægt eller en udgift. Linjer, der kun flytter penge mellem balancekonti, såsom betaling af en faktura, mærkes ikke. Indtægten eller udgiften blev allerede mærket på fakturaen, og hvis betalingen også blev mærket, ville den blive talt med to gange.

Tilføj ikke konti til din kontoplan for et projekt. Projekter slutter, og konti bliver stående i dine opgørelser for altid.

### Aflæs fanen Projekter

| Kolonne | Betydning |
|---|---|
| `Income` | Indtægter, der er mærket med projektet |
| `Expenses` | Udgifter, der er mærket med projektet |
| `Profit` | Indtægter minus udgifter. Klik på tallet for at få en resultatopgørelse for projektet |
| `Purchase Orders` | Indkøbsordrer for projektet, der endnu ikke er faktureret: omkostninger, du har forpligtet dig til |
| `Revised profit` | Overskud minus disse forpligtelser |

Når et projekt er afsluttet, sætter du flueben i `Inactive` på det. Det forsvinder fra lister og beholder sin historik.

## Hvad skal jeg bruge?

- Hvis du nogensinde vil have en **balance** for det, eller det kommer til at eksistere lige så længe som virksomheden: en afdeling.
- Hvis det slutter, og du kun vil vide, om det gav overskud: et projekt.
- Hvis du kun vil sætte en etiket på ting, for eksempel hvilken sælger der stod for et salg, så brug et [brugerdefineret felt](/customize/custom-fields/) i stedet.
