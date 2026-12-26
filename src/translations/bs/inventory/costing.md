---
title: "Obračun troška zaliha"
description: "Kako Manager utvrđuje koliko vas je koštala roba koju ste prodali. Prosječan trošak, jedinični troškovi i ispravka troškova zaliha koju trebate pokretati."
sourceHash: "88594c6d35e8"
---
Kada prodate artikal, Manager mora znati koliko vas je taj artikal koštao da bi mogao prikazati dobit. Ako ste isti artikal tokom vremena kupovali po različitim cijenama, koja cijena važi?

## Prosječan trošak

Manager koristi **pomični ponderisani prosjek**. Svi komadi jednog artikla posmatraju se kao jedna cjelina. Svaka kupovina toj cjelini dodaje svoju količinu i svoj trošak. Trošak jednog komada je ukupan trošak cjeline podijeljen s njenom količinom. Svaka prodaja iznosi komade po tom prosjeku.

::: example
Kupite 10 komada po 5.00, a zatim 10 po 7.00. Imate 20 komada koji su koštali 120.00, pa je prosjek 6.00. Prodate 8: njihov trošak je 48.00. Ostaje vam 12 komada po 6.00, u vrijednosti od 72.00.
:::

Isprobajte. Kupujte po različitim cijenama i prodajte, pa pratite prosjek.

<div data-widget="average-cost"></div>

Obratite pažnju:

- Kupovina po novoj cijeni pomjera prosjek za sve što je na zalihi.
- Prodaja ne pomjera prosjek.
- Prodajna cijena nema nikakve veze s troškom.

## Gdje Manager čuva trošak: jedinični troškovi

Manager trošak po komadu svakog artikla čuva kao listu s datumima, u `Settings` → `Inventory Unit Costs`. Svaki unos ima polja `Date`, `Inventory Item` i `Unit cost` u vašoj osnovnoj valuti.

Kada artikal prodate, otpišete ili utrošite u proizvodnji, Manager traži jedinični trošak artikla **na datum transakcije ili prije njega** i koristi najnoviji. Unos važi sve dok ga ne zamijeni unos s kasnijim datumom.

| Ako | Onda |
|---|---|
| Artikal ima jedinični trošak na datum prodaje ili prije njega | Trošak prodaje = količina × taj jedinični trošak |
| Artikal uopšte nema jedinični trošak | Trošak prodaje = nula. Količine se i dalje mijenjaju. Vaša dobit je precijenjena dok to ne ispravite |

## Ispravka troškova zaliha

Jedinični troškovi se **ne** ažuriraju automatski pri svakoj kupovini. Ažurirate ih tako što pokrenete `Inventory Cost Correction`.

Ona za svaki artikal hronološki prolazi kroz svaku kupovinu, prodaju, otpis i nalog za proizvodnju, u svakoj tački izračunava pomični prosjek i rezultat poredi s jediničnim troškovima koje imate. Zatim vam pokaže šta predlaže da se promijeni.

### Kako je pokrenuti

1. Idite na `Settings` → `Inventory Unit Costs` i kliknite `Inventory Cost Correction`. Ili na kartici `Inventory Items` kliknite `Recalculate` iznad kolone `Total cost`.
2. Manager za svaki artikal navodi jedinične troškove koje bi napravio, ažurirao ili izbrisao.
3. Ostavite označene one koje prihvatate i kliknite `Apply Changes`.

Vaši izvještaji se odmah mijenjaju: trošak prodaje, dobit i vrijednost zaliha koriste nove jedinične troškove.

### Kada je pokrenuti

- Prije nego što pogledate dobit za neki period: najmanje jednom mjesečno.
- Nakon unosa ili ispravke kupovina s datumom u prošlosti.
- Nakon unosa naloga za proizvodnju.
- Na kraju godine, prije zaključavanja perioda.

### Zašto nije automatska

Promjena jedne kupovine može promijeniti trošak svake kasnije prodaje tog artikla i svega što je od njega proizvedeno. Kada bi se to radilo neprimjetno, pri svakom spremanju dokumenta, iznosi iz prošlosti bi se mijenjali bez upozorenja. Kada je pokrećete sami, vi odlučujete kada se brojke mijenjaju.

Ispravka poštuje [datum zaključavanja](/accountants/lock-date/): jedinični troškovi u zaključanom periodu se ne diraju.

### Jedinične troškove možete zadati i ručno

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Korisno za obračun po standardnim troškovima, ili da artiklu date prvi trošak na dan kada počinjete.

## Isti primjer s datumima

| Datum | Dokument | Kol | Vrijednost | Količina u vlasništvu | Ukupan trošak | Prosjek |
|---|---|--:|--:|--:|--:|--:|
| 1. mart | Račun nabavke, 10 po 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. mart | Račun nabavke, 10 po 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. mart | Prodajna faktura, 8 po 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` pravi jedan jedinični trošak za artikal: 15. mart, 6.00. Prodaja od 15. marta tada se knjiži ovako:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja | 96.00 | |
| Prodaja zalihe | | 96.00 |
| Trošak zalihe | 48.00 | |
| Lager | | 48.00 |

Dok je ne pokrenete, artikal nema jedinični trošak i posljednja dva reda su nula.

## Šta ulazi u trošak

| Dokument | Uticaj na trošak |
|---|---|
| Račun nabavke, isplata ili zahtjev za nadoknadu troškova s artiklom | Dodaje iznos reda, preračunat u osnovnu valutu po kursu dokumenta, na konto `Inventory on hand` |
| `Freight-in` na računu nabavke | Dodaje prijevoz, carinu i slične troškove artiklima na zalihi s tog računa, raspoređene srazmjerno vrijednosti svakog reda |
| Red nabavke s artiklom i praznim poljem `Qty` | Dodaje iznos vrijednosti artikla, a ne mijenja količinu. Pogledajte [Prijevoz koji fakturiše neko drugi](#freight-billed-by-someone-else) |
| Knjižno terećenje | Umanjuje trošak za vraćeni iznos |
| Nalog za proizvodnju | Trošak gotovog proizvoda je utrošeni materijal plus svi drugi troškovi koje dodate. Pogledajte [Setovi i nalozi za proizvodnju](/inventory/kits-and-production/) |
| Početno stanje | Količina u vlasništvu × prosječan trošak koji unesete |

Porez koji možete odbiti nije dio troška.

### Primjer za opciju „Špedicija u“

Račun nabavke ima dva reda: artikal A za 600 i artikal B za 400. Prijevoz je 100. Označite `Freight-in` i dodajte red od 100.

- Trošak artikla A postaje 600 + 60 = 660.
- Trošak artikla B postaje 400 + 40 = 440.

### Prijevoz koji fakturiše neko drugi

`Freight-in` funkcioniše samo kada je prijevoz na istom računu nabavke kao i roba. Često nije: prijevoznik, carinski posrednik ili carina fakturišu vam zasebno, ili im plaćate odmah.

Te troškove sami dodajte artiklima. Na računu nabavke ili isplati za prijevoz:

1. Dodajte red i odaberite artikal na zalihi kojem trošak pripada.
2. Obrišite sadržaj polja `Qty`, tako da ostane prazno.
3. Unesite trošak kao iznos, a u opisu navedite o čemu se radi.

Iznos se dodaje vrijednosti artikla na kontu `Inventory on hand`. Količina se ne mijenja, pa prosječan trošak artikla raste. Dodajte po jedan red za svaki artikal na koji se trošak odnosi.

::: example
Od dobavljača kupite 100 komada po 4.00. Kurirska služba vam za dostavu fakturiše 20.00. Na računu kurirske službe dodajte red s artiklom, bez količine i s iznosom 20.00. Artikal sada ima 100 komada koji su koštali 420.00: prosjek je 4.20.
:::

Ista vrsta reda može se koristiti i na računu samog dobavljača, umjesto opcije `Freight-in`, kada trošak ne treba rasporediti srazmjerno vrijednosti. Teškom, jeftinom artiklu možda pripada veći dio prijevoza nego lakom, skupom. O raspodjeli odlučujete vi.

Ta dva dokumenta mogu imati različite datume. Dodatni trošak se računa od datuma dokumenta za prijevoz. Nakon toga pokrenite `Inventory Cost Correction`.

## Kada se trošak priznaje

Trošak prodaje se knjiži na **datum fakture** (ili na datum priznanice, kod gotovinske prodaje), a ne na datum isporuke. Prihod i njegov trošak završavaju u istom periodu.

## I početnom stanju treba jedinični trošak

Početno stanje zadaje količinu i vrijednost s kojima počinjete. Ono ne pravi jedinični trošak. Nakon unosa početnih stanja ili pokrenite `Inventory Cost Correction` kada budete imali nekoliko transakcija, ili za svaki artikal dodajte jedinični trošak s datumom vašeg početka, jednak njegovom početnom prosječnom trošku.

## Polje „Metoda vrednovanja“

Svaki artikal ima polje `Valuation method` s izborima `First in, first out`, `Weighted average cost` i `Manual`. Ono bilježi koju metodu koristite za artikal i može se prikazati kao kolona. `Inventory Cost Correction` računa pomični ponderisani prosjek.

Izvještaj `Inventory Costing Calculation Worksheet` može vrednovati vaše završne zalihe na određeni datum ili po metodi „prvo ušlo, prvo izašlo“ ili po ponderisanom prosjeku. To je pomoć pri obračunu i ne mijenja vaša konta.

## Za računovođe

::: accountant
- Zalihe se vode po perpetualnom sistemu. Nabavke se kapitalizuju na kontrolni račun zaliha; trošak prodaje se priznaje na datum prodaje po jediničnom trošku koji važi na taj datum.
- Jedinični trošak je vremenska serija u matičnim podacima, a ne sloj na nivou transakcije. Izmjena ili brisanje zapisa o jediničnom trošku ponovo obračunava trošak svakog izlaza u njegovom vremenskom rasponu.
- Ispravka prolazi kroz svaki artikal hronološki, vodi tekuću količinu i vrijednost, na svaki dan s izlazima postavlja jedinični trošak na vrijednost ÷ količina i spaja uzastopne jednake troškove. Ponavlja se u iteracijama da bi lanci naloga za proizvodnju konvergirali.
- Izlazi koji bi količinu spustili ispod nule dobijaju trošak kada kasniji ulazi vrate količinu na nenegativnu vrijednost.
- U trenutku izrade izvještaja, svakom artiklu čija je količina u vlasništvu nula ili negativna, a ima preostalu vrijednost, ta vrijednost se prenosi na konto `Negative inventory clearing`. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).
- `Inventory Value Summary` treba da se slaže s kontrolnim računima zaliha u bilansu stanja.
:::
