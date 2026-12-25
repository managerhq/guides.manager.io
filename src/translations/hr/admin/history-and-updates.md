---
title: "Povijest, ažuriranja i održavanje"
navTitle: "Povijest i ažuriranja"
description: "Pogledajte tko je što promijenio i kada, održavajte Manager ažurnim i saznajte što znače brojevi verzija."
sourceHash: "0a3f02673854"
---
## Povijest

Manager bilježi svaku promjenu u poslovanju: svaki izrađeni, promijenjeni ili izbrisani zapis.

Otvorite poslovanje i kliknite `History` gore desno. Potreban vam je potpuni pristup poslovanju.

| Stupac | Prikazuje |
|---|---|
| `Timestamp` | Kada |
| `User` | Tko. Na izdanju za stolna računala postoji jedan korisnik |
| `Description` | Koji zapis |
| `Action` | Izrađen, ažuriran ili izbrisan |

Filtrirajte po korisniku, vrsti zapisa ili akciji. U retku kliknite `View` da biste vidjeli vrijednosti zapisa prije i poslije, pri čemu su stare vrijednosti precrtane.

Da biste vidjeli povijest samo jednog zapisa, otvorite zapis gumbom `View` i kliknite mali gumb `History` na dnu zaslona. Bez pretraživanja odgovara na pitanje „kada je ovaj račun izrađen i tko ga je otad mijenjao?”.

Slanje e-pošte nije promjena u vašim poslovnim knjigama, pa ga nema na zaslonu `History`. Poslana e-pošta ima vlastiti popis: pogledajte u nastavku.

Čemu služi:

- **Nešto se promijenilo, a ne znate zašto.** Pronađite zapis na zaslonu `History` i pogledajte tko ga je promijenio i kakav je bio prije.
- **Nešto je izbrisano.** `History` pokazuje što je zapis sadržavao, pa ga možete ponovno unijeti.
- **Promjenu treba poništiti.** Gumb `Undo` na dnu stranice povijesti vraća ondje prikazane promjene na prethodne vrijednosti. Ako je jedna akcija promijenila više zapisa, vraćaju se zajedno. Samo poništavanje ne može se poništiti, zato najprije pročitajte što stranica navodi.
- **Pregled.** Vlasnik ili računovođa može prijeći preko svega što je uneseno otkako je zadnji put gledao.

::: warning Prije poništavanja
- `Undo` nije ograničen na posljednju promjenu. Možete poništiti bilo koju stavku na popisu, bilo kojim redom.
- Djeluje samo ako je zapis još uvijek onakav kakvim ga je ta promjena ostavila. Ako je zapis otad ponovno mijenjan, ne događa se ništa: najprije poništite kasniju promjenu ili zapis uredite ručno.
- Stavka koju poništite nestaje sa zaslona `History`.
- Zapisi upućuju jedni na druge. Poništavanje izrade osnovnog sredstva, na primjer, utječe na ulazni račun kojim je ono kupljeno. Kada o zapisu koji vraćate ovise drugi zapisi, najprije napravite [sigurnosnu kopiju](/admin/backup/).
:::

Povijest je dio datoteke poslovanja, pa putuje sa sigurnosnim kopijama.

## E-pošta i prilozi

Pokraj gumba `History`:

- `Emails` navodi svaku poruku e-pošte poslanu iz poslovanja, s njezinim statusom.
- `Attachments` navodi svaku datoteku priloženu bilo kojem zapisu, čim postoji barem jedna.

## Ažuriranje Managera

Manager se neprestano poboljšava i nove verzije izlaze često. Ne treba vam svaka. Ažurirajte kada izdanje sadrži nešto što želite ili svakih mjesec-dva kako biste ostali u toku.

### Brojevi verzija

Broj verzije sastoji se od datuma i broja izgradnje: `26.5.15.3605` je verzija objavljena 15. svibnja 2026. Popis izdanja, s promjenama u svakom od njih, nalazi se na [www.manager.io/releases](https://www.manager.io/releases/).

Verzija koju upotrebljavate prikazana je sivom bojom na dnu svakog zaslona. U izdanju za stolna računala nalazi se i u `Help` → `About`. Navedite je kada tražite pomoć.

### Izdanje za stolna računala

1. Napravite [sigurnosnu kopiju](/admin/backup/) svakog poslovanja.
2. Preuzmite aktualnu verziju s [www.manager.io/download](https://www.manager.io/download/).
3. Instalirajte je preko stare. Prije toga ništa ne deinstalirajte. Na macOS-u povucite novi Manager u mapu Applications i dopustite da zamijeni staru kopiju.

Instalacija ne dira vaše podatke. Svako se poslovanje automatski nadograđuje kada ga prvi put otvorite.

### Poslužiteljsko izdanje

Pogledajte [Poslužiteljsko izdanje](/admin/server-edition/).

### Izdanje u oblaku

Uvijek radi na najnovijoj verziji. Ne morate učiniti ništa.

::: warning Povratka nema
Nakon što novija verzija otvori poslovanje, starija ga verzija više neće otvoriti. To je važno kada su u igri dva računala: ako vaš računovođa ažurira program i pošalje vam poslovanje natrag, i vi morate ažurirati prije nego što ga možete uvesti. Izdanje u oblaku uvijek je na najnovijoj verziji, stoga ažurirajte svoje izdanje za stolna računala prije nego što uvezete sigurnosnu kopiju preuzetu iz oblaka.

Ako se ikada morate vratiti na stariju verziju, jedini je način vratiti sigurnosnu kopiju izrađenu prije ažuriranja.
:::

## Jezik i izgled

- Izbornik jezika na gornjoj traci mijenja jezik Managerovih zaslona za vas. Ne mijenja vaše podatke ni ono što se ispisuje vašim riječima. Manager je dostupan na sedamdesetak jezika.
- Prekidač za tamni način rada nalazi se pokraj njega.

### Što promjena jezika prevodi, a što ne

Manager prevodi vlastite riječi: nazive kartica, oznake polja, gumbe, naslove izvještaja i nazive ugrađenih konta. Ne prevodi ništa što ste upisali vi: konta i grupe koje ste izradili, nazive artikala, opise, nazive prilagođenih polja, podnožja.

Ugrađene oznake na ispisanim dokumentima prate jezik na kojem u tom trenutku radite. Da biste jednom kupcu izradili račun na francuskom, prebacite se na francuski, otvorite račun i ispišite ga ili pošaljite e-poštom, a zatim se vratite na svoj jezik.

Ako radite na dva jezika:

- Vlastitim kontima dajte nazive na oba jezika, na primjer „Donaciones | Donations”. Ugrađena konta prevode se umjesto vas.
- Opise, uvjete plaćanja i podnožja pišite na jeziku osobe koja će dokument čitati.
- Prebacujte se s jednog jezika na drugi i pregledajte svoje dokumente na svakome prije nego što ih pošaljete.

Uz arapski, divehi, hebrejski, kurdski, paštunski, perzijski ili urdu cijeli zaslon, kao i vaši dokumenti, teče zdesna nalijevo.

## Oslobađanje prostora na disku

Na zaslonu `Businesses` uz svako poslovanje prikazana je veličina njegove datoteke. Kliknite veličinu da biste došli do funkcije `Vacuum`, koja iznova izgrađuje datoteku i oslobađa prostor koji je ostao iza izbrisanih zapisa. Rijetko je potrebna.

## Datum zaključavanja

Kako spriječiti promjene u završenim razdobljima, pogledajte u vodiču [Datum zaključavanja](/accountants/lock-date/).
