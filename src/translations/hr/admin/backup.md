---
title: "Sigurnosna kopija i vraćanje podataka"
description: "Napravite kopiju poslovanja koju možete vratiti nakon pogreške, kvara računala ili krađe. Koliko često, gdje je čuvati i kako vratiti podatke."
sourceHash: "2274e2bbb696"
---
Sigurnosna kopija je kopija jednog poslovanja u jednoj datoteci. Pomoću nje možete vratiti svoje poslovne knjige nakon kvara diska, krađe prijenosnog računala ili pogreške koju ne možete poništiti. Bez nje možete izgubiti sve.

Na izdanju za stolna računala i poslužiteljskom izdanju **za sigurnosne kopije odgovorni ste vi**. Ništa ih ne izrađuje umjesto vas.

## Izrada sigurnosne kopije

1. Otvorite poslovanje.
2. Kliknite `Backup` gore desno.
3. Odaberite mogućnosti:

| Mogućnost | Čemu služi |
|---|---|
| `Timestamp` | Dodaje današnji datum u naziv datoteke, na primjer `Northwind (2026-03-31).manager`. Označite je kako sigurnosne kopije ne bi prepisivale jedna drugu |
| `Attachments` | Uključuje datoteke koje ste priložili zapisima. Sigurnosna kopija tada je datoteka `.tar` koja sadrži poslovanje i njegove priloge |

4. Spremite datoteku.

Sigurnosna kopija sadrži jedno poslovanje. Ako vodite više poslovanja, napravite kopiju svakoga.

::: warning Prilozi se čuvaju odvojeno
Datoteka `.manager` sadrži sve vaše računovodstvene podatke: transakcije, postavke, povijest i evidenciju poslane e-pošte. **Ne** sadrži priložene datoteke, primjerice skenirane račune. Ako se služite prilozima, označite `Attachments`, inače ih u sigurnosnoj kopiji neće biti.
:::

## Gdje čuvati sigurnosne kopije

Sigurnosna kopija na istom disku na kojem je i izvornik štiti vas od pogrešaka, ali ne i od gubitka računala. Kopije čuvajte na drugom mjestu:

- na vanjskom disku koji nakon toga odspojite,
- na usluzi za pohranu u oblaku,
- na drugom računalu.

Čuvajte više od jedne. Ako je nešto pošlo po zlu prije tri tjedna, a primijetili ste to tek danas, jučerašnja sigurnosna kopija ima isti problem.

## Koliko često

Mjerilo je jednostavno: sigurnosne kopije izrađujte dovoljno često da biste bili voljni, i u stanju, ponovno unijeti sve što je evidentirano nakon posljednje kopije.

| Aktivnost | Sigurnosna kopija |
|---|---|
| Svakodnevni rad | Svakog dana kada unosite podatke ili barem jednom tjedno |
| Prije skupne operacije ili uvoza bankovnog izvoda | Svaki put |
| Prije ažuriranja Managera | Svaki put |
| Nakon završetka mjeseca ili godine | Tu kopiju čuvajte trajno |

Jednostavna rutina: označite `Timestamp` i na kraju svakog radnog dana spremite sigurnosnu kopiju u mapu koju sinkronizira vaša usluga za pohranu u oblaku.

## Vraćanje sigurnosne kopije

Vratiti podatke znači uvesti sigurnosnu kopiju kao poslovanje.

1. Idite na zaslon `Businesses`.
2. Kliknite `Add Business` → `Import Business`.
3. Odaberite datoteku sigurnosne kopije: datoteku `.manager` ili datoteku `.tar` ako sadrži priloge.
4. Kliknite `Import Business`.

Uvoz **nikada ne prepisuje** postojeće poslovanje. Ako poslovanje s istim nazivom već postoji, uvezeno se dodaje s brojem iza naziva, primjerice „Northwind(1)”. Provjerite je li to ono koje želite, zatim uklonite staro i preimenujte novo.

Uvezeno poslovanje dobiva naziv po datoteci. Sigurnosna kopija izrađena s mogućnošću `Timestamp` stoga stiže s datumom u nazivu, primjerice „Northwind (2026-03-31)”, pa znate koju kopiju gledate. Da biste uklonili datum, preimenujte datoteku prije uvoza ili nakon uvoza upotrijebite `Rename`. To ne utječe na naziv ispisan na vašim dokumentima: on je `Business Name` u `Settings` → `Business Details`.

Otvorite uvezeno poslovanje i pogledajte `Summary` prije nego što se na njega oslonite. Zatim se pobrinite da se upotrebljava samo jedna kopija. Uz dva poslovanja gotovo istog naziva lako je unijeti podatke u pogrešno.

Jednom uvježbajte vraćanje podataka, prije nego što vam zatreba.

Sigurnosnu kopiju izrađenu novijom verzijom Managera starija verzija ne može otvoriti. Najprije ažurirajte Manager.

## Poništavanje bez sigurnosne kopije

Za jednu pogrešku sigurnosna kopija možda vam uopće nije potrebna:

- **Uredite ili izbrišite** pogrešnu transakciju. Izvještaji se sami ispravljaju.
- **Povijest**, gore desno u poslovanju, navodi svaku promjenu, tko ju je napravio i kada, te pokazuje kako je zapis izgledao prije. Pogledajte [Povijest, ažuriranja i održavanje](/admin/history-and-updates/).
- **Uklonjeno poslovanje** nije izbrisano. Odlazi u smeće, odakle ga možete vratiti.

## Uklanjanje poslovanja

Na zaslonu `Businesses` kliknite `Remove Business`, odaberite poslovanje i potvrdite. Ono se premješta u smeće.

Kliknite ikonu smeća da biste vidjeli uklonjena poslovanja. Ondje možete odabrati `Restore Business`. Trajno brisanje moguće je tek kada je poslovanje u smeću dulje od 30 dana.

## Izdanje u oblaku

Na izdanju u oblaku sigurnosne kopije umjesto vas čuva usluga. Svoju i dalje možete preuzeti gumbom `Backup`, a pametno je to učiniti na kraju svake godine.

## Stolno računalo: automatska kopija na drugoj lokaciji

Izdanje za stolna računala sva poslovanja drži u jednoj mapi s podacima. Ako tu mapu premjestite u mapu koju sinkronizira usluga za pohranu u oblaku, svaka se promjena automatski kopira izvan vašeg računala: pogledajte [Premještanje poslovanja](/admin/moving-data/). To je koristan dodatak, a ne zamjena za sigurnosne kopije s datumom, jer se sinkronizira i pogreška.
