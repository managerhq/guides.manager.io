---
title: "Rezervna kopija i vraćanje podataka"
description: "Napravite kopiju preduzeća koju možete da vratite posle greške, kvara računara ili krađe. Koliko često, gde je čuvati i kako iz nje vratiti podatke."
sourceHash: "2274e2bbb696"
---
Rezervna kopija je kopija jednog preduzeća u jednoj datoteci. Pomoću nje možete da vratite svoje poslovne knjige posle kvara diska, krađe laptopa ili greške koju ne možete da poništite. Bez nje možete da izgubite sve.

U desktop i serverskom izdanju **rezervne kopije su vaša odgovornost**. Niko ih ne pravi umesto vas.

## Pravljenje rezervne kopije

1. Otvorite preduzeće.
2. Kliknite na dugme `Backup` gore desno.
3. Izaberite opcije:

| Opcija | Šta radi |
|---|---|
| `Timestamp` | Dodaje današnji datum u naziv datoteke, na primer `Northwind (2026-03-31).manager`. Označite je, da rezervne kopije ne bi prepisivale jedna drugu |
| `Attachments` | Uključuje datoteke koje ste priložili uz zapise. Rezervna kopija je tada datoteka `.tar` koja sadrži preduzeće i njegove priloge |

4. Sačuvajte datoteku.

Rezervna kopija sadrži jedno preduzeće. Ako vodite više preduzeća, napravite rezervnu kopiju svakog.

::: warning Prilozi su odvojeni
Datoteka `.manager` sadrži sve vaše računovodstvene podatke: transakcije, podešavanja, istoriju i evidenciju poslatih e-poruka. Ona **ne** sadrži priložene datoteke, kao što su skenirani računi dobavljača. Ako koristite priloge, označite opciju `Attachments`, inače ih neće biti u rezervnoj kopiji.
:::

## Gde čuvati rezervne kopije

Rezervna kopija na istom disku na kojem je i original štiti vas od grešaka, ali ne i od gubitka računara. Kopije čuvajte na nekom drugom mestu:

- na spoljnom disku koji posle toga isključite iz računara,
- u servisu za skladištenje u oblaku,
- na drugom računaru.

Čuvajte više od jedne. Ako je nešto pošlo naopako pre tri nedelje, a vi ste to primetili tek danas, jučerašnja rezervna kopija ima isti problem.

## Koliko često

Merilo je jednostavno: pravite rezervne kopije dovoljno često da biste bili spremni, i u stanju, da ponovo unesete sve što je evidentirano posle poslednje rezervne kopije.

| Aktivnost | Rezervna kopija |
|---|---|
| Svakodnevni rad | Svakog dana kada unosite podatke, ili bar jednom nedeljno |
| Pre grupne operacije ili uvoza bankarskog izvoda | Svaki put |
| Pre ažuriranja Managera | Svaki put |
| Po završetku meseca ili godine | Tu rezervnu kopiju čuvajte trajno |

Jednostavna navika: označite opciju `Timestamp` i na kraju svakog radnog dana napravite rezervnu kopiju u fasciklu koju sinhronizuje vaš servis za skladištenje u oblaku.

## Vraćanje iz rezervne kopije

Vraćanje znači da rezervnu kopiju uvezete kao preduzeće.

1. Idite na ekran `Businesses`.
2. Kliknite na `Add Business` → `Import Business`.
3. Izaberite datoteku rezervne kopije: datoteku `.manager`, ili datoteku `.tar` ako sadrži priloge.
4. Kliknite na dugme `Import Business`.

Uvoz **nikada ne prepisuje** postojeće preduzeće. Ako preduzeće s istim nazivom već postoji, uvezeno se dodaje s brojem iza naziva, na primer „Northwind(1)“. Proverite da li je to ono koje želite, zatim uklonite staro i preimenujte novo.

Uvezeno preduzeće dobija naziv po datoteci. Rezervna kopija napravljena s opcijom `Timestamp` zato stiže s datumom u nazivu, na primer „Northwind (2026-03-31)“, pa znate koju kopiju gledate. Da biste uklonili datum, preimenujte datoteku pre uvoza ili posle uvoza upotrebite dugme `Rename`. To ne utiče na naziv odštampan na vašim dokumentima: on je u polju `Business Name`, u `Settings` → `Business Details`.

Otvorite uvezeno preduzeće i pogledajte ekran `Summary` pre nego što se oslonite na njega. Zatim se postarajte da se koristi samo jedna kopija. Dva preduzeća s gotovo istim nazivom lako dovode do unosa u pogrešno.

Vežbajte vraćanje jednom, pre nego što vam zatreba.

Rezervnu kopiju napravljenu novijom verzijom Managera starija verzija ne može da otvori. Prvo ažurirajte Manager.

## Poništavanje bez rezervne kopije

Za pojedinačnu grešku rezervna kopija vam možda uopšte nije potrebna:

- **Izmenite ili izbrišite** pogrešnu transakciju. Izveštaji se sami ispravljaju.
- **Istorija**, gore desno u preduzeću, navodi svaku izmenu, ko ju je napravio i kada, i pokazuje kako je zapis izgledao pre nje. Pogledajte [Istorija, ažuriranja i održavanje](/admin/history-and-updates/).
- **Uklonjeno preduzeće** nije izbrisano. Ono odlazi u korpu za otpatke, iz koje možete da ga vratite.

## Uklanjanje preduzeća

Na ekranu `Businesses` kliknite na `Remove Business`, izaberite preduzeće i potvrdite. Ono se premešta u korpu za otpatke.

Kliknite na ikonu korpe da biste videli uklonjena preduzeća. Odatle možete da upotrebite opciju `Restore Business`. Trajno brisanje je moguće tek kada preduzeće provede u korpi više od 30 dana.

## Cloud izdanje

U cloud izdanju rezervne kopije za vas čuva sam servis. I dalje možete da preuzmete sopstvenu pomoću dugmeta `Backup`, i pametno je da to uradite na kraju svake godine.

## Desktop: automatska kopija na drugoj lokaciji

Desktop izdanje čuva sva preduzeća u jednoj fascikli s podacima. Ako tu fasciklu premestite unutar fascikle koju sinhronizuje servis za skladištenje u oblaku, svaka izmena se automatski kopira van vašeg računara: pogledajte [Premeštanje preduzeća](/admin/moving-data/). To je koristan dodatak, a ne zamena za rezervne kopije s datumom, jer se sinhronizuje i greška.
