---
title: "Sigurnosna kopija i vraćanje podataka"
description: "Napravite kopiju poslovanja koju možete vratiti nakon greške, kvara računara ili krađe. Koliko često, gdje je čuvati i kako vratiti podatke."
sourceHash: "2274e2bbb696"
---
Sigurnosna kopija je kopija jednog poslovanja u jednoj datoteci. Pomoću nje možete vratiti svoje poslovne knjige nakon kvara diska, krađe laptopa ili greške koju ne možete poništiti. Bez nje možete izgubiti sve.

U desktop i serverskom izdanju **sigurnosne kopije su vaša odgovornost**. Ništa ih ne pravi umjesto vas.

## Napravite sigurnosnu kopiju

1. Otvorite poslovanje.
2. Kliknite na `Backup` gore desno.
3. Odaberite opcije:

| Opcija | Šta radi |
|---|---|
| `Timestamp` | Dodaje današnji datum u naziv datoteke, na primjer `Northwind (2026-03-31).manager`. Označite je, da sigurnosne kopije ne bi prepisivale jedna drugu |
| `Attachments` | Uključuje datoteke koje ste priložili zapisima. Sigurnosna kopija je tada datoteka `.tar` koja sadrži poslovanje i njegove priloge |

4. Sačuvajte datoteku.

Sigurnosna kopija sadrži jedno poslovanje. Ako vodite više poslovanja, napravite kopiju svakog.

::: warning Prilozi su odvojeni
Datoteka `.manager` sadrži sve vaše računovodstvene podatke: transakcije, postavke, historiju i evidenciju poslanih emailova. **Ne** sadrži priložene datoteke, kao što su skenirani računi dobavljača. Ako koristite priloge, označite `Attachments`, inače ih neće biti u sigurnosnoj kopiji.
:::

## Gdje čuvati sigurnosne kopije

Sigurnosna kopija na istom disku na kojem je i original štiti vas od grešaka, ali ne i od gubitka računara. Kopije čuvajte na drugom mjestu:

- na vanjskom disku koji nakon toga isključite,
- u servisu za pohranu u oblaku,
- na drugom računaru.

Čuvajte više od jedne. Ako je nešto pošlo po zlu prije tri sedmice, a primijetili ste to tek danas, jučerašnja kopija ima isti problem.

## Koliko često

Mjerilo je jednostavno: pravite sigurnosne kopije toliko često da biste bili spremni, i u stanju, ponovo unijeti sve što je evidentirano od posljednje kopije.

| Aktivnost | Sigurnosna kopija |
|---|---|
| Svakodnevni rad | Svakog dana kada unosite podatke, ili barem jednom sedmično |
| Prije skupne operacije ili uvoza bankovnog izvoda | Svaki put |
| Prije ažuriranja Managera | Svaki put |
| Nakon završetka mjeseca ili godine | Tu kopiju čuvajte trajno |

Jednostavna rutina: označite `Timestamp` i na kraju svakog radnog dana napravite sigurnosnu kopiju u mapu koju sinhronizuje vaš servis za pohranu u oblaku.

## Vratite sigurnosnu kopiju

Vraćanje znači uvoz sigurnosne kopije kao poslovanja.

1. Idite na ekran `Businesses`.
2. Kliknite na `Add Business` → `Import Business`.
3. Odaberite datoteku sigurnosne kopije: datoteku `.manager`, ili datoteku `.tar` ako sadrži priloge.
4. Kliknite na `Import Business`.

Uvoz **nikada ne prepisuje** postojeće poslovanje. Ako poslovanje s istim nazivom već postoji, uvezeno se dodaje s brojem iza naziva, na primjer „Northwind(1)“. Provjerite da li je to ono koje želite, zatim uklonite staro i preimenujte novo.

Uvezeno poslovanje dobija naziv po datoteci. Sigurnosna kopija napravljena s opcijom `Timestamp` zato stiže s datumom u nazivu, na primjer „Northwind (2026-03-31)“, pa znate koju kopiju gledate. Da biste uklonili datum, preimenujte datoteku prije uvoza ili nakon uvoza upotrijebite `Rename`. To ne utiče na naziv koji se ispisuje na vašim dokumentima: on je u polju `Business Name` pod `Settings` → `Business Details`.

Otvorite uvezeno poslovanje i pogledajte `Summary` prije nego što se na njega oslonite. Zatim se pobrinite da se koristi samo jedna kopija. Dva poslovanja s gotovo istim nazivom lako dovedu do unosa u pogrešno.

Vraćanje podataka isprobajte jednom, prije nego što vam zatreba.

Sigurnosnu kopiju napravljenu novijom verzijom Managera starija verzija ne može otvoriti. Prvo ažurirajte Manager.

## Poništavanje bez sigurnosne kopije

Za pojedinačnu grešku sigurnosna kopija vam možda uopšte ne treba:

- **Uredite ili izbrišite** pogrešnu transakciju. Izvještaji se sami isprave.
- **Historija** (na ekranu „Istorija“), gore desno u poslovanju, navodi svaku promjenu, ko ju je napravio i kada, i pokazuje kako je zapis izgledao prije. Pogledajte [Historija, ažuriranja i održavanje](/admin/history-and-updates/).
- **Uklonjeno poslovanje** nije izbrisano. Ono odlazi u smeće, odakle ga možete vratiti.

## Uklanjanje poslovanja

Na ekranu `Businesses` kliknite na `Remove Business`, odaberite poslovanje i potvrdite. Ono se premješta u smeće.

Kliknite na ikonu smeća da vidite uklonjena poslovanja. Odatle možete upotrijebiti `Restore Business`. Trajno brisanje je moguće tek kada je poslovanje u smeću duže od 30 dana.

## Cloud izdanje

U cloud izdanju sigurnosne kopije za vas čuva sam servis. I dalje možete preuzeti vlastitu pomoću dugmeta `Backup`, i pametno je to uraditi na kraju svake godine.

## Desktop: automatska kopija na drugoj lokaciji

Desktop izdanje drži sva poslovanja u jednoj mapi s podacima. Ako tu mapu premjestite u mapu koju sinhronizuje servis za pohranu u oblaku, svaka promjena se automatski kopira izvan vašeg računara: pogledajte [Premještanje poslovanja](/admin/moving-data/). To je koristan dodatak, ali ne i zamjena za datirane sigurnosne kopije, jer se sinhronizuje i greška.
