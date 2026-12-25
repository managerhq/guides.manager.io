---
title: "Zamudne obresti in popusti za zgodnejše plačilo"
description: "Zaračunajte zamudne obresti strankam, ki plačajo prepozno, in nagradite tiste, ki plačajo prej."
sourceHash: "6f0ed76f5a3a"
---
## Zamudne obresti

Zamudne obresti so dodatna bremenitev za zapadel račun. V Managerju je vsak obračun obresti majhen samostojen dokument, ki poveča znesek, ki ga stranka dolguje po tem računu.

### Nastavitev

1. Zavihek `Late Payment Fees` vklopite z gumbom `Customize`.
2. Na vsakem računu, za katerega naj se obračunavajo obresti, označite `Late payment fees` in vnesite mesečni odstotek. Če želite, da to velja za vsak nov račun, nastavite možnost v `Form Defaults` za izdane račune.

### Obračun obresti

Manager obresti ne dodaja na tiho. Izračuna, katere so zapadle, in vas vpraša.

1. Odprite zavihek `Late Payment Fees`. Če so obresti zapadle, Manager prikaže obvestilo s številom čakajočih obračunov.
2. Odprite seznam čakajočih. Vsaka vrstica je zapadel račun z obrestmi, ki jih je izračunal Manager.
3. Označite tiste, ki jih želite zaračunati, in kliknite `New Late Payment Fee`.

Kako se obresti izračunajo:

- Prve obresti zapadejo dan po datumu zapadlosti računa.
- Vsake naslednje zapadejo en mesec po prejšnjih.
- Znesek je odprti znesek računa na tisti dan, pomnožen z mesečnim odstotkom.

::: example Obresti se obrestujejo
Na računu za 100.00 se obračunava 1.5 % na mesec. Dan po zapadlosti Manager predlaga obresti v znesku 1.50 in odprti znesek naraste na 101.50. Mesec dni pozneje račun še vedno ni plačan, zato naslednje obresti znašajo 1.5 % od 101.50, torej 1.52. Vsak obračun se izračuna od dolgovanega zneska skupaj s prejšnjimi obrestmi.
:::

Podrobnosti, ki jih je dobro poznati:

- **Naenkrat en obračun na račun.** Če račun zamuja več mesecev, seznam čakajočih prikaže samo njegov naslednji obračun. Ustvarite ga in seznam prikaže naslednjega. Ponavljajte, dokler ni nič več čakajočega. To je potrebno, ker je vsak obračun odvisen od prejšnjega.
- **Kratki meseci.** »En mesec pozneje« se ravna po koledarju. Obračunu z datumom 31. oktober sledi 30. november, nato 30. december.
- **Čas teče od zadnjega obračuna na računu**, tudi če ste ga vnesli ročno. Ročni obračun z današnjim datumom premakne naslednjega samodejnega na en mesec od danes.
- **Plačanemu računu se nič več ne pripiše.** Obresti se ustavijo, ko odprti znesek pade na nič.
- Račun z oznako `Closed invoice` ne ustvarja več obresti.

::: tip Poravnava za manj
Če se dogovorite za nižje obresti, da bi dobili plačan star račun, na zavihku `Late Payment Fees` zbrišite že obračunane obresti, dogovorjeni znesek vnesite ročno kot en obračun in na računu odstranite kljukico pri `Late payment fees`, da Manager ne bo predlagal novih.
:::

Obresti lahko vnesete tudi ročno: `New Late Payment Fee`, nato `Date`, `Customer`, `Sales Invoice` in `Amount`.

### Kaj naredi

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov (stranka, po tem računu) | 15.00 | |
| Zamudne obresti (prihodki) | | 15.00 |

Odprti znesek računa se poveča za obresti. Konto prihodkov `Late payment fees` v vaš kontni načrt doda Manager. V `Settings` → `Chart of Accounts` ga lahko preimenujete ali premaknete v drugo skupino.

## Popusti za zgodnejše plačilo

Popust za zgodnejše plačilo je ponudba: plačajte v določenem številu dni in plačali boste manj.

### Ponudite ga

Na računu označite `Early payment discount`. Popust vnesite kot odstotek ali znesek, število dni pa v polje `If paid within`.

Ponudba se izpiše na računu. V vaših knjigah se še nič ne spremeni, saj ne veste, ali jo bo stranka izkoristila.

Dnevi se štejejo od datuma izdaje računa. Odstotek se računa od skupnega zneska računa z davkom.

To ni isto kot stolpec `Discount` v vrsticah. Popust v vrstici zniža ceno za vse in takoj. Popust za zgodnejše plačilo je pogojen in velja za celoten račun.

### Ko ga stranka izkoristi

Stranka pravočasno plača znižani znesek. Vnesite prejem za znesek, ki ste ga dejansko prejeli.

Na računu zdaj ostane majhen odprti znesek: popust. Manager zazna, da je bil račun plačan v roku za popust, in ga uvrsti med čakajoče popuste na zavihku `Credit Notes`. Odprite seznam čakajočih, označite račun in kliknite `New Credit Note`. Dobropis zapre preostali znesek in zmanjša vaše prihodke za popust.

Stranka je do popusta upravičena le, če je do roka plačala vse razen popusta. Manjše delno plačilo ji popusta ne prinese.

::: example
Račun za 300.00 plus 10 % davka znaša skupaj 330.00 in ponuja 5 % popusta ob plačilu v 10 dneh. Popust znaša 16.50.

Stranka 8. dan plača 313.50. Na račun vnesete prejem 313.50, tako da ostane odprtih 16.50. Manager račun uvrsti med čakajoče popuste. Ukaz `New Credit Note` ustvari naslednje:

| Konto | V breme | V dobro |
|---|--:|--:|
| Prodaja | 15.00 | |
| Obveznosti za plačilo davka | 1.50 | |
| Konti prejemov (stranka, po tem računu) | | 16.50 |

Račun ima zdaj status `Paid in full`.
:::

Dobropis dobi datum dneva, ko ga ustvarite. Uporabi iste konte in davčne kode kot vrstice računa in popust sorazmerno razdeli mednje, tako da se zmanjšata tako prihodek kot davek.

::: warning Davek od popusta
V večini držav popust za zgodnejše plačilo zmanjša davčno osnovo in prav to naredi dobropis. Ponekod pa je treba davek še naprej plačati od polne cene. Če to velja za vas, uredite dobropis in iz njegovih vrstic odstranite davčno kodo, da celoten popust zmanjša prihodke. Katero pravilo velja, vprašajte svojega računovodjo.
:::

### Ko stranka plača prepozno

Dolguje vam celoten znesek. Če je kljub temu plačala znižani znesek, račun ostane delno neplačan. Razliko izterjajte ali pa zanjo ročno izdajte dobropis.
