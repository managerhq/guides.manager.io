---
title: "Kreditnotaer og tilbagebetalinger"
description: "Nedsæt det, en kunde skylder, ved returvarer, fejl eller rabatter, og betal penge tilbage."
sourceHash: "d6652e82c708"
---
En kreditnota er det modsatte af en faktura. Den nedsætter det, kunden skylder dig, og nedsætter din indtægt med samme beløb. Brug en kreditnota, når:

- kunden returnerer varer,
- du har opkrævet for meget,
- du aftaler en rabat efter faktureringen, eller
- en faktura ikke skulle have været udstedt, og kunden allerede har fået den.

Slå `Credit Notes` til under `Customize`.

## Opret en kreditnota

Den hurtigste måde er fra fakturaen: åbn den, og vælg `Copy to` → `New Credit Note`. Manager kopierer kunden og linjerne og knytter kreditnotaen til fakturaen. Fjern de linjer, der ikke skal krediteres, og ret antal eller priser.

Du kan også klikke på `New Credit Note` på fanen `Credit Notes`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Issue date` | Krediteringens dato |
| `Reference` | Kreditnotaens nummer |
| `Customer` | Hvem der krediteres |
| `Sales Invoice` | Den faktura, kreditnotaen vedrører. Lad feltet stå på `Automatic`, så Manager bruger krediteringen på kundens ældste fakturaer |
| Linjer | Det, der krediteres: samme vare eller konto, antal og pris som på fakturaen |
| `Amounts are tax inclusive` | Som på fakturaen |
| `Also acts as delivery note` | Til returnerede lagervarer: varerne går tilbage på lager med denne kreditnota |

Indtast antal og beløb som positive tal. En kreditnota betyder allerede »minus«.

::: tip Et prisnedslag, hvor intet kommer retur
Hvis du giver nedslag på en lagervare, og kunden beholder varerne, skal du lade `Qty` stå tomt på linjen og indtaste nedslagets beløb som `Unit price`. Uden antal nedsætter kreditnotaen indtægten og lader lageret være.
:::

Hvis du bruger følgesedler og ikke sætter flueben ved `Also acts as delivery note`, skal du registrere de returnerede varer med en [følgeseddel](/sales/delivery-notes/), der har et negativt `Qty`.

## Hvad den gør

En kreditnota på 200 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Salg | 200.00 | |
| Skyldig moms | 20.00 | |
| Tilgodehavender (kunden) | | 220.00 |

- Hvis fakturaen er ubetalt, falder dens restbeløb med 220.
- Hvis fakturaen allerede var betalt, har kunden nu 220 til gode på sin konto. Kundens status bliver `Overpaid`.

For lagervarer kommer de returnerede varer tilbage i `Inventory on hand`, og vareforbruget tilbageføres.

## Betal pengene tilbage

Hvis kunden har penge til gode og vil have dem udbetalt i stedet for at gemme dem til næste gang, skal du registrere en betaling:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, og vælg kunden.
3. Linje: `Account` `Accounts receivable`, derefter kunden. Beløb: det, du betaler tilbage.
4. `Create`.

Kundens saldo er igen nul. Indtast beløbet som et positivt tal. Hvis tilbagebetalingen hører til én bestemt faktura, skal du vælge den i `Invoice`; ellers lader du feltet stå på `Automatic`.

::: warning Betalingen flytter kun penge
En tilbagebetaling til `Accounts receivable` nedsætter hverken din indtægt eller din moms og lægger ikke varer tilbage på lager. Det gør kreditnotaen. Hvis kunden skal have penge tilbage på grund af en returnering eller en for høj opkrævning, skal du først udstede kreditnotaen og derefter udbetale det tilgodehavende, den skaber.
:::

## Tilbagebetaling af et kontantsalg

Et salg, der er registreret med en indbetaling (i Manager: »Kvittering«) og uden faktura, er aldrig gået over `Accounts receivable`, så en kreditnota har ikke noget at nedsætte. Tilbagefør salget på samme måde, som det blev registreret: med en indbetaling, med negative tal.

1. Åbn den oprindelige indbetaling, og klik på `Clone`, eller start en `New Receipt`.
2. Behold én linje for hver ting, der betales tilbage, med samme `Item` eller `Account` og samme `Tax Code` som ved salget.
3. Gør `Qty` negativt for varer, der kommer retur. Hvis der ikke er en kolonne til `Qty`, skal du sætte flueben ved `Column` → `Qty`. Ved et nedslag, hvor intet returneres, lader du `Qty` stå tomt og indtaster beløbet som et negativt tal.
4. `Create`. Indbetalingen har en negativ total: pengene forlader bankkontoen, og indtægt og moms falder.

::: warning Betal ikke varesalg tilbage med en betaling
På en betaling betyder en lagervare, at du køber den. En tilbagebetaling, der indtastes på den måde, behandles som et køb: den tilbagefører hverken salget eller dets kostpris, og den ændrer varens gennemsnitlige kostpris. En indbetaling med negativt antal behandles som et omvendt salg. Varerne kommer tilbage i `Inventory on hand`, og vareforbruget tilbageføres.
:::

Hvis kontantkøberen også er oprettet som kunde og hellere vil have beløbet stående til gode på sin konto end have pengene tilbage, kan du udstede en kreditnota i stedet.

## Hvad skal du bruge?

| Situation | Gør sådan |
|---|---|
| Fakturaen har en fejl og er ikke sendt | Redigér fakturaen |
| Fakturaen er sendt, og en del af den skal tilbageføres | Kreditnota på den del |
| Fakturaen er sendt og er helt forkert | Kreditnota på hele beløbet og derefter en ny, korrekt faktura |
| Et kontantsalg uden faktura skal betales tilbage | En negativ indbetaling. Se [Tilbagebetaling af et kontantsalg](#refunding-a-cash-sale) |
| Kunden har ved en fejl betalt for meget | Ingen kreditnota. Det overskydende beløb står allerede til gode hos dig. Betal det tilbage med en betaling, eller lad det stå til næste faktura |
| En kunde betaler aldrig | Kreditnota, hvis dine momsregler giver dig ret til at få momsen tilbage; ellers en [postering](/accountants/journal-entries/) for tab på debitorer |
