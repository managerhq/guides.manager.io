---
title: "Årsafslutning og overført resultat"
description: "Manager har ingen afslutningspostering. Hvordan overført resultat fungerer, hvad du skal gøre ved udgangen af et regnskabsår, og en tjekliste."
navTitle: "Årsafslutning"
sourceHash: "44fa56712d7b"
---
I mange regnskabssystemer »lukker du året«: en rutine flytter årets resultat til overført resultat og nulstiller indtægts- og udgiftskonti. Manager har ingen sådan rutine, fordi der ikke er brug for den.

## Sådan fungerer det

Ethvert beløb, der bogføres på en indtægts- eller udgiftskonto, tælles i samme øjeblik også med i `Retained earnings` i balancen.

Altså:

- **Balancen indeholder altid resultatet til dato.** På en hvilken som helst dato er `Retained earnings` alt det overskud og underskud, der nogensinde er registreret frem til den dato, plus alt, hvad der er bogført direkte på `Retained earnings`.
- **Resultatopgørelsen lægger bare et datointerval sammen.** For 1. januar til 31. december viser den det år. Et nyt år begynder på nul, fordi du beder om andre datoer.

::: owner
Tænk på en bil. Kilometertælleren viser hver kilometer, bilen nogensinde har kørt: det er det overførte resultat. Triptælleren viser kilometerne, siden du sidst valgte at begynde at tælle: det er resultatopgørelsen. At begynde et nyt år er at trykke på triptællerens knap. Der sker ingenting med kilometertælleren.
:::

På fanen `Summary` er `Net profit (loss)` til højre allerede indeholdt i `Retained earnings` til venstre.

## Hvad »årsskifte« betyder i Manager

Én ting: du ændrer de datoer, du ser på.

1. Klik på `Edit` på fanen `Summary`.
2. Sæt flueben i `Show balances for specified period`.
3. Sæt `From` til den første dag i det nye regnskabsår.
4. Klik på `Update`.

Til rapporter opretter du en ny rapport eller kopierer sidste års og ændrer datoerne.

## Se årets resultat adskilt fra tidligere år

Balancen viser ét tal for `Retained earnings`. Vil du se, hvordan det er sammensat, så brug `Reports` → `Statement of Changes in Equity`. For det overførte resultat viser den saldoen ved periodens begyndelse, periodens overskud eller underskud, øvrige bevægelser og saldoen ved periodens udgang.

## Overførsel af overskud til ejerne

Hvad der sker med overskuddet, afhænger af virksomhedsformen. Intet af det sker automatisk.

| Virksomhed | Hvad der normalt sker | Hvordan |
|---|---|---|
| Enkeltmandsvirksomhed | Overskuddet tilhører ejeren. Mange lader det stå på `Retained earnings`; nogle flytter det til ejerens kapitalkonto | Postering: debitér `Retained earnings`, kreditér `Capital Accounts` → ejeren |
| Interessentskab | Overskuddet deles mellem interessenterne efter aftalen | Postering: debitér `Retained earnings`, kreditér hver interessents kapitalkonto |
| Selskab | Overskuddet bliver på `Retained earnings`, indtil der vedtages udbytte | Postering: debitér `Retained earnings`, kreditér en konto »Skyldigt udbytte« |

Gennemregnede eksempler findes i [Posteringer](/accountants/journal-entries/).

## En enklere opsætning for enkeltmandsvirksomheder

Er du den eneste ejer, er hele overskuddet dit, og det samme er alt, hvad der står på `Retained earnings`. Så kan du helt undvære kapitalkonti og overførsler ved årets udgang.

1. Gå til `Settings` → `Chart of Accounts`, klik på `Edit` ud for `Retained earnings`, og omdøb den, for eksempel til »Indehaverens egenkapital«.
2. Når du skyder penge ind i virksomheden, registrerer du indbetalingen (i Manager: »Kvittering«) på den konto. Når du tager penge ud, registrerer du betalingen på den.
3. Giv disse linjer en ensartet beskrivelse, såsom »Hævninger« og »Tilførte midler«.

Balancen har så en enkelt egenkapitallinje. Vil du se, hvor meget du har hævet i år, så opret en `Statement of Changes in Equity` for året: bevægelser på kontoen summeres efter beskrivelse, så alle linjer med beskrivelsen »Hævninger« vises som ét tal ved siden af årets resultat.

Det passer kun til en virksomhed med én ejer. Med interessenter eller aktionærer skal du kende hver persons andel, og det er det, [kapitalkonti](/assets/capital-accounts/) er til.

## Tjekliste til årsafslutningen

| Trin | Vejledning |
|---|---|
| Afstem hver bankkonto med kontoudtoget pr. balancedagen | [Bankafstemning](/banking/reconciliation/) |
| Få tømt `Suspense` og banktransaktioner uden kategori | [Kontoen »Til kontrolkonto«](/accountants/suspense/) |
| Gennemgå `Aged Receivables`. Afskriv fordringer, der ikke bliver betalt | [Kunder](/sales/customers/) |
| Gennemgå `Aged Payables`. Tjek, om der er leverandørfakturaer, som endnu ikke er indtastet | [Leverandører](/purchases/suppliers/) |
| Tæl lageret op. Afskriv svind. Kør `Inventory Cost Correction` | [Kostprisberegning for lager](/inventory/costing/) |
| Indtast årets afskrivninger | [Anlægsaktiver og afskrivninger](/assets/fixed-assets/) |
| Indtast skyldige omkostninger og forudbetalinger | [Posteringer](/accountants/journal-entries/) |
| Indtast valutakurser pr. balancedagen, hvis du har fremmedvalutaer | [Opsætning af valutaer](/currencies/setup/) |
| Afstem `Tax payable` med dine momsangivelser | [Momsrapporter](/tax/tax-reports/) |
| Udarbejd resultatopgørelse, balance og saldobalance | [Regnskabsopgørelser](/reports/financial-statements/) |
| Tag en backup, og gem den | [Backup og gendannelse](/admin/backup/) |
| Sæt låsedatoen til balancedagen | [Låsedato](/accountants/lock-date/) |
| Flyt perioden på `Summary` til det nye år | Ovenfor |
