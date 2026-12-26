---
title: "Historija, ažuriranja i održavanje"
navTitle: "Historija i ažuriranja"
description: "Pogledajte ko je šta promijenio i kada, održavajte Manager ažurnim i razumijte brojeve verzija."
sourceHash: "0a3f02673854"
---
## Historija

Manager bilježi svaku promjenu napravljenu u poslovanju: svaki izrađeni, promijenjeni ili izbrisani zapis.

Otvorite poslovanje i kliknite na `History` gore desno. Potreban vam je potpuni pristup poslovanju.

| Kolona | Prikazuje |
|---|---|
| `Timestamp` | Kada |
| `User` | Ko. U desktop izdanju postoji jedan korisnik |
| `Description` | Koji zapis |
| `Action` | Izrađeno, ažurirano ili izbrisano |

Filtrirajte po korisniku, po vrsti zapisa ili po akciji. Kliknite na `View` u retku da vidite vrijednosti zapisa prije i poslije, pri čemu su stare vrijednosti precrtane.

Da vidite historiju samo jednog zapisa, otvorite zapis pomoću dugmeta `View` i kliknite na malo dugme `History` na dnu ekrana. Ono bez pretraživanja odgovara na pitanje „kada je ova faktura izrađena i ko ju je otada mijenjao?“.

Slanje emaila nije promjena u vašim poslovnim knjigama, pa ga nema na ekranu `History`. Poslani emailovi imaju vlastitu listu: pogledajte ispod.

Čemu služi:

- **Nešto se promijenilo, a ne znate zašto.** Pronađite zapis na ekranu `History` i pogledajte ko ga je promijenio i kakav je bio prije.
- **Nešto je izbrisano.** `History` pokazuje šta je zapis sadržavao, pa ga možete ponovo unijeti.
- **Promjenu treba poništiti.** Dugme `Undo` na dnu stranice historije vraća tamo prikazane promjene na prethodne vrijednosti. Ako je jedna akcija promijenila više zapisa, oni se vraćaju zajedno. Samo poništavanje ne može se poništiti, zato prvo pročitajte šta stranica navodi.
- **Pregled.** Vlasnik ili računovođa može pregledati šta je uneseno otkako je posljednji put gledao.

::: warning Prije nego što poništite
- `Undo` nije ograničeno na posljednju promjenu. Možete poništiti bilo koju stavku na listi, bilo kojim redoslijedom.
- Radi samo ako je zapis i dalje onakav kakvim ga je ta promjena ostavila. Ako je zapis u međuvremenu ponovo mijenjan, ne dešava se ništa: prvo poništite kasniju promjenu ili zapis uredite ručno.
- Stavka koju poništite nestaje s ekrana `History`.
- Zapisi upućuju jedan na drugi. Poništavanje izrade stalnog sredstva, na primjer, utiče na račun nabavke kojim je ono kupljeno. Kada od zapisa koji vraćate zavise drugi zapisi, prvo napravite [sigurnosnu kopiju](/admin/backup/).
:::

Historija je dio datoteke poslovanja, pa putuje sa sigurnosnim kopijama.

## Emailovi i prilozi

Pored `History`:

- `Emails` navodi svaki email poslan iz poslovanja, s njegovim statusom.
- `Attachments` navodi svaku datoteku priloženu bilo kojem zapisu, čim postoji barem jedna.

## Ažuriranje Managera

Manager se stalno poboljšava i nove verzije izlaze često. Ne treba vam svaka. Ažurirajte kada neko izdanje sadrži nešto što želite, ili svakih mjesec-dva da ostanete u toku.

### Brojevi verzija

Broj verzije čine datum i broj izgradnje: `26.5.15.3605` je verzija objavljena 15. maja 2026. Lista izdanja, s onim što se u svakom promijenilo, nalazi se na [www.manager.io/releases](https://www.manager.io/releases/).

Verzija koju koristite prikazana je sivom bojom na dnu svakog ekrana. U desktop izdanju nalazi se i pod `Help` → `About`. Navedite je kada tražite pomoć.

### Desktop izdanje

1. Napravite [sigurnosnu kopiju](/admin/backup/) svakog poslovanja.
2. Preuzmite aktuelnu verziju s [www.manager.io/download](https://www.manager.io/download/).
3. Instalirajte je preko stare. Ništa prethodno ne deinstalirajte. Na macOS-u prevucite novi Manager u Applications i dopustite da zamijeni staru kopiju.

Instalacija ne dira vaše podatke. Svako poslovanje se automatski ažurira kada ga prvi put otvorite.

### Serversko izdanje

Pogledajte [Serversko izdanje](/admin/server-edition/).

### Cloud izdanje

Uvijek radi na najnovijoj verziji. Ne morate ništa raditi.

::: warning Nema povratka
Kada novija verzija jednom otvori poslovanje, starija verzija ga više neće otvoriti. To je važno kada su u igri dva računara: ako vaš računovođa ažurira program i pošalje vam poslovanje nazad, i vi morate ažurirati prije nego što ga možete uvesti. Cloud izdanje je uvijek na najnovijoj verziji, zato ažurirajte svoje desktop izdanje prije nego što uvezete sigurnosnu kopiju preuzetu iz clouda.

Ako se ikada budete morali vratiti na stariju verziju, jedini način je da vratite sigurnosnu kopiju napravljenu prije ažuriranja.
:::

## Jezik i izgled

- Prekidač jezika na gornjoj traci mijenja za vas jezik Managerovih ekrana. Ne mijenja vaše podatke niti ono što se ispisuje vašim riječima. Manager postoji na sedamdesetak jezika.
- Prekidač tamnog načina rada nalazi se pored njega.

### Šta promjena jezika prevodi, a šta ne

Manager prevodi vlastite riječi: nazive kartica, oznake polja, dugmad, naslove izvještaja i nazive ugrađenih konta. Ne prevodi ništa što ste vi upisali: konta i grupe koje ste izradili, nazive artikala, opise, nazive dodatnih polja, podnožja.

Ugrađene oznake na ispisanim dokumentima prate jezik na kojem u tom trenutku radite. Da biste za jednog kupca izradili fakturu na francuskom, prebacite se na francuski, otvorite fakturu i ispišite je ili pošaljite emailom, a zatim se prebacite nazad.

Ako radite na dva jezika:

- Vlastitim kontima dajte nazive na oba jezika, na primjer „Donaciones | Donations“. Ugrađena konta prevode se umjesto vas.
- Opise, uslove plaćanja i podnožja pišite na jeziku osobe koja će čitati dokument.
- Prebacujte se s jednog jezika na drugi i pogledajte svoje dokumente na svakom od njih prije nego što ijedan pošaljete.

Na arapskom, divehiju, hebrejskom, kurdskom, paštu, perzijskom ili urduu cijeli ekran, kao i vaši dokumenti, idu zdesna nalijevo.

## Oslobađanje prostora na disku

Na ekranu `Businesses` uz svako poslovanje prikazana je veličina njegove datoteke. Kliknite na veličinu da dođete do funkcije `Vacuum`, koja ponovo izgrađuje datoteku i oslobađa prostor koji je ostao iza izbrisanih zapisa. Rijetko je potrebna.

## Datum zaključavanja

Da biste spriječili izmjene završenih perioda, pogledajte [Datum zaključavanja](/accountants/lock-date/).
