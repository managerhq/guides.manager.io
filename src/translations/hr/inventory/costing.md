---
title: "Obračun troška zaliha"
description: "Kako Manager utvrđuje koliko vas je stajala roba koju ste prodali. Prosječni trošak, jedinični troškovi i Ispravak troškova zaliha koji trebate pokretati."
sourceHash: "88594c6d35e8"
---
Kada prodate artikl, Manager mora znati koliko vas je taj artikl stajao da bi mogao prikazati dobit. Ako ste isti artikl s vremenom kupovali po različitim cijenama, koja cijena vrijedi?

## Prosječni trošak

Manager koristi **pomični ponderirani prosjek**. Svi komadi jednog artikla promatraju se kao jedna cjelina. Svaka kupnja toj cjelini dodaje svoju količinu i svoj trošak. Trošak jednog komada jednak je ukupnom trošku cjeline podijeljenom s njezinom količinom. Svaka prodaja iznosi komade po tom prosjeku.

::: example
Kupite 10 komada po 5.00, a zatim 10 po 7.00. Imate 20 komada koji su stajali 120.00, pa je prosjek 6.00. Prodate 8: njihov trošak je 48.00. Ostaje vam 12 komada po 6.00, u vrijednosti od 72.00.
:::

Isprobajte. Kupujte po različitim cijenama i prodajte te pratite prosjek.

<div data-widget="average-cost"></div>

Na što treba obratiti pozornost:

- Kupnja po novoj cijeni pomiče prosjek za sve što je na zalihama.
- Prodaja ne pomiče prosjek.
- Prodajna cijena nema nikakve veze s troškom.

## Gdje Manager čuva trošak: jedinični troškovi

Manager trošak po komadu za svaki artikl čuva kao popis s datumima, u izborniku `Settings` → `Inventory Unit Costs`. Svaki unos ima polja `Date`, `Inventory Item` i `Unit cost` u vašoj domaćoj valuti.

Kada artikl prodate, otpišete ili utrošite u proizvodnji, Manager traži jedinični trošak artikla **na datum transakcije ili prije njega** i uzima najnoviji. Unos vrijedi sve dok ga ne zamijeni unos s kasnijim datumom.

| Ako | Onda |
|---|---|
| Artikl ima jedinični trošak na datum prodaje ili prije njega | Trošak prodaje = količina × taj jedinični trošak |
| Artikl uopće nema jedinični trošak | Trošak prodaje = nula. Količine se i dalje mijenjaju. Dobit vam je precijenjena dok to ne ispravite |

## Ispravak troškova zaliha

Jedinični troškovi **ne** ažuriraju se automatski pri svakoj kupnji. Ažurirate ih pokretanjem funkcije `Inventory Cost Correction`.

Ona za svaki artikl redom po datumima prolazi kroz sve kupnje, prodaje, otpise i radne naloge, u svakoj točki izračunava pomični prosjek i rezultat uspoređuje s jediničnim troškovima koje imate. Zatim vam pokazuje što predlaže promijeniti.

### Pokretanje

1. Otvorite `Settings` → `Inventory Unit Costs` i kliknite `Inventory Cost Correction`. Ili na kartici `Inventory Items` kliknite `Recalculate` iznad stupca `Total cost`.
2. Manager za svaki artikl ispisuje jedinične troškove koje bi dodao, izmijenio ili izbrisao.
3. One koje prihvaćate ostavite označene i kliknite `Apply Changes`.

Izvještaji se odmah mijenjaju: trošak prodaje, dobit i vrijednost zaliha koriste nove jedinične troškove.

### Kada ga pokrenuti

- Prije nego što pogledate dobit za neko razdoblje: najmanje jednom mjesečno.
- Nakon unosa ili ispravka kupnji s datumom u prošlosti.
- Nakon unosa radnih naloga.
- Na kraju godine, prije zaključavanja razdoblja.

### Zašto nije automatski

Promjena jedne kupnje može promijeniti trošak svake kasnije prodaje tog artikla i svega što je od njega proizvedeno. Kada bi se to događalo potiho, pri svakom spremanju dokumenta, iznosi iz prošlosti mijenjali bi se bez upozorenja. Kada ispravak pokrećete sami, vi odlučujete kada će se brojke promijeniti.

Ispravak poštuje [datum zaključavanja](/accountants/lock-date/): jedinični troškovi u zaključanom razdoblju ostaju netaknuti.

### Jedinične troškove možete upisati i ručno

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Korisno je za obračun po standardnim troškovima ili da artiklu date prvi trošak na dan kada počinjete.

## Isti primjer s datumima

| Datum | Dokument | Količina | Vrijednost | Količina na zalihama | Ukupni trošak | Prosjek |
|---|---|--:|--:|--:|--:|--:|
| 1. ožujka | Ulazni račun, 10 po 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. ožujka | Ulazni račun, 10 po 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. ožujka | Izlazni račun, 8 po 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` za artikl stvara jedan jedinični trošak: 15. ožujka, 6.00. Prodaja od 15. ožujka tada se knjiži ovako:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca | 96.00 | |
| Prihodi od prodaje robe | | 96.00 |
| Troškovi prodane robe | 48.00 | |
| Raspoložive zalihe | | 48.00 |

Dok ispravak ne pokrenete, artikl nema jedinični trošak i posljednja dva retka iznose nula.

## Što ulazi u trošak

| Dokument | Učinak na trošak |
|---|---|
| Ulazni račun, isplatnica ili potraživanje za troškove s artiklom | Iznos retka, preračunat u domaću valutu po tečaju dokumenta, dodaje se na konto `Inventory on hand` |
| `Freight-in` na ulaznom računu | Prijevoz, carina i slični troškovi dodaju se artiklima na tom računu, raspoređeni razmjerno vrijednosti svakog retka |
| Redak kupnje s artiklom i praznim poljem `Qty` | Iznos se dodaje vrijednosti artikla, a količina se ne mijenja. Pogledajte [Prijevoz koji vam fakturira netko drugi](#freight-billed-by-someone-else) |
| Knjižna nota dobavljaču | Oduzima vraćeni iznos |
| Radni nalog | Trošak gotovog artikla jednak je utrošenom materijalu uvećanom za ostale troškove koje dodate. Pogledajte [Kompleti i radni nalozi](/inventory/kits-and-production/) |
| Početno stanje | Količina u vlasništvu × prosječni trošak koji upišete |

Porez koji možete odbiti nije dio troška.

### Primjer zavisnog troška transporta

Ulazni račun ima dva retka: artikl A za 600 i artikl B za 400. Prijevoz iznosi 100. Označite `Freight-in` i dodajte redak od 100.

- Trošak artikla A postaje 600 + 60 = 660.
- Trošak artikla B postaje 400 + 40 = 440.

### Prijevoz koji vam fakturira netko drugi

`Freight-in` radi samo kada je prijevoz na istom ulaznom računu kao i roba. Često nije tako: prijevoznik, otpremnik ili carinarnica ispostavljaju vam zaseban račun ili im platite odmah.

Te troškove sami dodajte artiklima. Na ulaznom računu ili isplatnici za prijevoz:

1. Dodajte redak i odaberite artikl kojem trošak pripada.
2. Obrišite polje `Qty` tako da ostane prazno.
3. Trošak upišite kao iznos, a u opisu navedite o čemu je riječ.

Iznos se dodaje vrijednosti artikla na kontu `Inventory on hand`. Količina se ne mijenja, pa prosječni trošak artikla raste. Dodajte po jedan redak za svaki artikl koji snosi dio troška.

::: example
Od dobavljača kupite 100 komada po 4.00. Dostavna služba vam za dostavu zaračuna 20.00. Na računu dostavne službe dodajte redak s artiklom, bez količine i s iznosom 20.00. Artikl sada ima 100 komada koji su stajali 420.00: prosjek je 4.20.
:::

Ista vrsta retka može se upotrijebiti i na računu samog dobavljača, umjesto opcije `Freight-in`, kada trošak ne treba rasporediti razmjerno vrijednosti. Teškom i jeftinom artiklu možda pripada veći dio prijevoza nego laganom i skupom. O raspodjeli odlučujete vi.

Ta dva dokumenta mogu imati različite datume. Dodatni trošak računa se od datuma dokumenta za prijevoz. Nakon toga pokrenite `Inventory Cost Correction`.

## Kada se trošak priznaje

Trošak prodaje knjiži se na **datum računa** (ili datum uplatnice, kod prodaje za gotovinu), a ne na datum isporuke. Prihod i njegov trošak završavaju u istom razdoblju.

## I početno stanje treba jedinični trošak

Početno stanje određuje količinu i vrijednost s kojima počinjete. Ono ne stvara jedinični trošak. Nakon unosa početnih stanja ili pokrenite `Inventory Cost Correction` kada budete imali nekoliko transakcija, ili za svaki artikl dodajte jedinični trošak s datumom početka rada, jednak njegovu početnom prosječnom trošku.

## Polje Metoda procjene

Svaki artikl ima polje `Valuation method` s izborom `First in, first out`, `Weighted average cost` i `Manual`. Ono bilježi kojom se metodom služite za taj artikl i može se prikazati kao stupac. `Inventory Cost Correction` izračunava pomični ponderirani prosjek.

Izvještaj `Inventory Costing Calculation Worksheet` može vrednovati vaše završne zalihe na određeni datum ili metodom „prvi ulaz, prvi izlaz” ili metodom ponderiranog prosjeka. To je pomoć pri izračunu i ne mijenja vaša konta.

## Za računovođe

::: accountant
- Sustav je kontinuiran (perpetualan). Nabava se kapitalizira na sintetički konto zaliha; trošak prodaje priznaje se na datum prodaje po jediničnom trošku koji vrijedi na taj datum.
- Jedinični trošak je vremenska serija matičnih podataka, a ne sloj na razini transakcije. Izmjena ili brisanje zapisa jediničnog troška iznova vrednuje svaki izlaz u njegovu razdoblju valjanosti.
- Ispravak kronološki prolazi kroz svaki artikl, vodi tekuću količinu i vrijednost, na svaki dan s izlazima postavlja jedinični trošak na vrijednost ÷ količina i sažima uzastopne jednake troškove. Postupak ponavlja kako bi lanci radnih naloga konvergirali.
- Izlazi koji bi količinu spustili ispod nule vrednuju se kada kasniji ulazi vrate količinu na vrijednost koja nije negativna.
- Pri izradi izvještaja svakom artiklu čija je količina u vlasništvu nula ili negativna, a preostala je neka vrijednost, ta se vrijednost prenosi na konto `Negative inventory clearing`. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).
- Izvještaj `Inventory Value Summary` trebao bi se slagati sa sintetičkim kontima zaliha u bilanci.
:::
