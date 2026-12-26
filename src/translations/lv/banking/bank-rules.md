---
title: "Bankas noteikumi"
description: "Iemāciet programmai Manager kategorizēt importētos bankas darījumus jūsu vietā, meklējot vārdus to aprakstos."
sourceHash: "aab639849be3"
---
Bankas noteikums nosaka: „ja importēts darījums izskatās šādi, kategorizē to šādi”. Pēc dažiem mēnešiem, kuru laikā veidojat noteikumus, lielākā daļa katra importa kategorizējas pati.

Noteikumi attiecas tikai uz importētiem, nekategorizētiem darījumiem. Tie nekad nemaina darījumus, kurus esat ievadījis ar roku vai jau kategorizējis.

## Noteikuma izveide

Vieglāk to izdarīt no nekategorizēto darījumu saraksta: blakus darījumam, kuram neatbilst neviens noteikums, izmantojiet pogu noteikuma izveidei. Manager aprakstu aizpilda jūsu vietā.

Varat arī doties uz `Settings` → `Bank Rules`. Tur ir divi saraksti: `Receipt Rules` ienākošajai naudai un `Payment Rules` izejošajai naudai. Noklikšķiniet uz `New Receipt Rule` vai `New Payment Rule`.

### Nosacījumi

Lai noteikums atbilstu, jāizpildās visiem nosacījumiem.

| Nosacījums | Nozīme |
|---|---|
| `If bank account is:` | Noteikums attiecas tikai uz šo kontu. Atstājiet tukšu, lai tas attiektos uz jebkuru kontu |
| `... and amount is` | `Any amount`, `Exactly`, `More than` vai `Less than` un skaitlis |
| `... and description contains` | Viens vai vairāki vārdi vai frāzes. Darījuma aprakstā jābūt katram no tiem. Lielie un mazie burti netiek šķiroti |

Noteikumam vajadzīgs vismaz viens apraksta vārds. Noteikums bez neviena vārda neatbilst nekad.

### Rezultāts

| Lauks | Nozīme |
|---|---|
| `Paid by` vai `Payee` (tas ir maksājuma saņēmējs) | Klients, piegādātājs vai cits vārds, ko norādīt darījumā |
| Rindas | Viena vai vairākas rindas, katrā ir `Account` vai `Item` un pēc izvēles `Description`, `Tax Code` un `Division` |

Lai darījumu sadalītu, pievienojiet vairāk nekā vienu rindu. Katrai rindai norāda vai nu `Exact amount`, vai `Percentage`. Procentus rēķina no tā, kas paliek pēc precīzo summu atskaitīšanas.

## Piemēri

**Īre izīrētājam**

- Apraksts satur: `ACME PROPERTY`
- Rinda: konts `Rent`

**Bankas komisijas, kas vienmēr ir nelielas**

- Apraksts satur: `FEE`
- Summa ir: `Less than` 50
- Rinda: konts `Bank charges`

**Tālruņa rēķins, no kura 30% ir privāti**

- Apraksts satur: `TELCO MOBILE`
- 1. rinda: konts `Telephone`, `Percentage` 70
- 2. rinda: konts `Capital Accounts` → īpašnieks → izņēmumi, `Percentage` 30

**Pastāvīgs klients, kurš maksā ar pārskaitījumu**

- Apraksts satur: `BLUE HARBOUR CAFE`
- Maksājis: klients Blue Harbour Café
- Rinda: konts `Accounts receivable` → Blue Harbour Café

Pēc tam Manager attiecina naudu uz šī klienta vecāko neapmaksāto rēķinu. Skatiet [Maksājumu saņemšana](/sales/getting-paid/).

## Ja atbilst vairāki noteikumi

Manager izmanto konkrētāko: to noteikumu, kura apraksta vārdi kopā ir visgarākie. Tātad noteikums ar `FUEL STATION MAIN ST` uzvar noteikumu ar `FUEL`.

## Noteikumu piemērošana

1. Cilnē `Bank and Cash Accounts` noklikšķiniet uz skaitļa kolonnā `Uncategorized Receipts` vai `Uncategorized Payments`.
2. Rindās, kurām atbilst kāds noteikums, ir redzams ieteiktais konts.
3. Ja ieteikums ir nepareizs tāpēc, ka nepareizs ir noteikums, noklikšķiniet rindā uz `Edit Bank Rule` un izlabojiet noteikumu.
4. Atzīmējiet rindas, kurām piekrītat, vai atzīmējiet visas.
5. Noklikšķiniet uz `Batch Update`.

Darījumi, kurus kategorizējat ar roku, izmantojot `Edit`, no saraksta pazūd uzreiz, tāpēc parasti jūs atzīmējat tikai to, kam atbilduši noteikumi.

## Padomi labiem noteikumiem

- **Izmantojiet īsāko tekstu, kas ir unikāls.** Bankas aprakstos bieži ir datumi un atsauces numuri, kas mainās. Meklējiet `NETFLIX`, nevis `NETFLIX.COM 0412 REF 88213`.
- **Izmantojiet summas nosacījumu, lai atšķirtu** divas lietas no viena un tā paša saņēmēja, piemēram, mēneša abonementu un gada abonementu.
- **Ierakstiet noteikumā vārdu.** Importētie darījumi pienāk bez klienta vai piegādātāja. Ar noteikumu visvieglāk aizpildīt `Paid by` vai `Payee`.
- **Neveidojiet noteikumus vienreizējiem gadījumiem.** Darījumu, kas vairs neatkārtosies, ātrāk kategorizēt ar `Edit` nekā ar noteikumu, kuru otrreiz nekad neizmantosiet.
- **Pirms piemērošanas pārskatiet ieteikumus.** Noteikums, kas meklē `SHELL`, atbildīs arī darījumam „SHELLEY CONSULTING”.
- **Sakārtojiet sarakstu.** Noteikumus piegādātājiem, kurus vairs neizmantojat, atzīmējiet kā neaktīvus.
