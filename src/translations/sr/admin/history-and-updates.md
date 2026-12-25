---
title: "Istorija, ažuriranja i održavanje"
navTitle: "Istorija i ažuriranja"
description: "Pogledajte ko je šta i kada izmenio, održavajte Manager ažurnim i saznajte šta znače brojevi verzija."
sourceHash: "0a3f02673854"
---
## Istorija

Manager beleži svaku izmenu napravljenu u preduzeću: svaki kreiran, izmenjen ili izbrisan zapis.

Otvorite preduzeće i kliknite na dugme `History` gore desno. Potreban vam je puni pristup preduzeću.

| Kolona | Prikazuje |
|---|---|
| `Timestamp` | Kada |
| `User` | Ko. U desktop izdanju postoji jedan korisnik |
| `Description` | Koji zapis |
| `Action` | Kreirano, ažurirano ili izbrisano |

Filtrirajte po korisniku, po vrsti zapisa ili po akciji. Kliknite na dugme `View` u redu da biste videli vrednosti zapisa pre i posle izmene, pri čemu su stare vrednosti precrtane.

Da biste videli istoriju samo jednog zapisa, otvorite zapis pomoću dugmeta `View` i kliknite na malo dugme `History` u dnu ekrana. Ono bez pretraživanja odgovara na pitanje „kada je ova faktura kreirana i ko ju je otada menjao?“.

Slanje e-poruke nije izmena u vašim poslovnim knjigama, pa ga nema na ekranu `History`. Poslate e-poruke imaju svoju listu: pogledajte u nastavku.

Čemu služi:

- **Nešto se promenilo, a ne znate zašto.** Pronađite zapis na ekranu `History` i pogledajte ko ga je izmenio i kakav je bio pre toga.
- **Nešto je izbrisano.** Ekran `History` pokazuje šta je zapis sadržao, pa možete ponovo da ga unesete.
- **Izmenu treba poništiti.** Dugme `Undo` u dnu stranice istorije vraća tamo prikazane izmene na prethodne vrednosti. Ako je jedna akcija izmenila više zapisa, oni se vraćaju zajedno. Samo poništavanje ne može da se poništi, zato prvo pročitajte šta je na stranici navedeno.
- **Pregled.** Vlasnik ili računovođa može da pređe sve što je uneto otkako je poslednji put gledao.

::: warning Pre nego što poništite
- Dugme `Undo` nije ograničeno na poslednju izmenu. Možete da poništite bilo koju stavku na listi, bilo kojim redosledom.
- Radi samo ako je zapis i dalje onakav kakvim ga je ta izmena ostavila. Ako je zapis u međuvremenu ponovo menjan, ne dešava se ništa: prvo poništite kasniju izmenu ili ručno izmenite zapis.
- Stavka koju poništite nestaje sa ekrana `History`.
- Zapisi upućuju jedni na druge. Poništavanje kreiranja stalne imovine, na primer, utiče na ulaznu fakturu kojom je ona kupljena. Kada od zapisa koji vraćate zavise drugi zapisi, prvo napravite [rezervnu kopiju](/admin/backup/).
:::

Istorija je deo datoteke preduzeća, pa putuje zajedno s rezervnim kopijama.

## E-poruke i prilozi

Pored dugmeta `History`:

- `Emails` navodi svaku e-poruku poslatu iz preduzeća, s njenim statusom.
- `Attachments` navodi svaku datoteku priloženu uz bilo koji zapis, čim postoji bar jedna.

## Ažuriranje Managera

Manager se neprestano unapređuje i nove verzije izlaze često. Ne treba vam svaka. Ažurirajte kada neko izdanje sadrži nešto što želite, ili na svakih mesec-dva da biste ostali u toku.

### Brojevi verzija

Broj verzije čine datum i broj izgradnje: `26.5.15.3605` je verzija objavljena 15. maja 2026. Lista izdanja, s onim što je u svakom izmenjeno, nalazi se na [www.manager.io/releases](https://www.manager.io/releases/).

Verzija koju koristite prikazana je sivom bojom u dnu svakog ekrana. U desktop izdanju nalazi se i u meniju `Help` → `About`. Navedite je kada tražite pomoć.

### Desktop izdanje

1. Napravite [rezervnu kopiju](/admin/backup/) svakog preduzeća.
2. Preuzmite aktuelnu verziju sa [www.manager.io/download](https://www.manager.io/download/).
3. Instalirajte je preko stare. Ništa prethodno ne deinstalirajte. Na macOS-u prevucite novi Manager u fasciklu Applications i dozvolite da zameni staru kopiju.

Instalacija ne dira vaše podatke. Svako preduzeće se automatski ažurira kada ga prvi put otvorite.

### Serversko izdanje

Pogledajte [Serversko izdanje](/admin/server-edition/).

### Cloud izdanje

Uvek radi na najnovijoj verziji. Ne treba ništa da radite.

::: warning Nema povratka
Kada novija verzija jednom otvori preduzeće, starija verzija ga više neće otvoriti. To je važno kada su u igri dva računara: ako vaš računovođa ažurira program i vrati vam preduzeće, i vi morate da ažurirate pre nego što možete da ga uvezete. Cloud izdanje je uvek na najnovijoj verziji, zato ažurirajte svoje desktop izdanje pre nego što uvezete rezervnu kopiju preuzetu iz clouda.

Ako ikada morate da se vratite na stariju verziju, jedini način je da vratite rezervnu kopiju napravljenu pre ažuriranja.
:::

## Jezik i izgled

- Prekidač za jezik na gornjoj traci menja jezik Managerovih ekrana za vas. Ne menja vaše podatke niti ono što se štampa vašim rečima. Manager postoji na oko sedamdeset jezika.
- Prekidač za tamni režim nalazi se pored njega.

### Šta promena jezika prevodi, a šta ne

Manager prevodi sopstvene reči: nazive tabova, oznake polja, dugmad, naslove izveštaja i nazive ugrađenih konta. Ne prevodi ništa što ste vi otkucali: konta i grupe koje ste kreirali, nazive stavki, opise, nazive prilagođenih polja, podnožja.

Ugrađene oznake na odštampanim dokumentima prate jezik na kojem u tom trenutku radite. Da biste za jednog kupca izradili fakturu na francuskom, prebacite se na francuski, otvorite fakturu i odštampajte je ili pošaljite e-poštom, a zatim se vratite na svoj jezik.

Ako radite na dva jezika:

- Sopstvenim kontima dajte nazive na oba jezika, na primer „Donaciones | Donations“. Ugrađena konta se prevode sama.
- Opise, uslove plaćanja i podnožja pišite na jeziku osobe koja će čitati dokument.
- Prebacujte se s jednog jezika na drugi i pogledajte svoje dokumente na svakom od njih pre nego što ijedan pošaljete.

Na arapskom, divehiju, hebrejskom, kurdskom, paštu, persijskom ili urduu ceo ekran, kao i vaši dokumenti, teku zdesna nalevo.

## Oslobađanje prostora na disku

Na ekranu `Businesses` uz svako preduzeće prikazana je veličina njegove datoteke. Kliknite na veličinu da biste došli do opcije `Vacuum`, koja iznova gradi datoteku i oslobađa prostor zaostao posle izbrisanih zapisa. Retko je potrebna.

## Datum zatvaranja

Kako da sprečite izmene u završenim periodima, pogledajte u vodiču [Datum zatvaranja](/accountants/lock-date/).
