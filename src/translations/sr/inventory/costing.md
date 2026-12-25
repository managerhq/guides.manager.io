---
title: "Obračun troškova zaliha"
description: "Kako Manager utvrđuje koliko vas je koštala roba koju ste prodali. Prosečna cena, jedinični troškovi i alat Корекција трошкова залиха koji treba da pokrećete."
sourceHash: "88594c6d35e8"
---
Kada prodate artikal, Manager mora da zna koliko vas je taj artikal koštao da bi mogao da prikaže dobit. Ako ste isti artikal tokom vremena kupovali po različitim cenama, koja cena važi?

## Prosečna cena

Manager koristi **pokretni ponderisani prosek**. Svi komadi jednog artikla posmatraju se kao jedna celina. Svaka kupovina toj celini dodaje svoju količinu i svoju nabavnu vrednost. Trošak jednog komada je ukupna nabavna vrednost celine podeljena njenom količinom. Svaka prodaja iznosi komade po tom proseku.

::: example
Kupite 10 komada po 5.00, a zatim 10 po 7.00. Imate 20 komada koji su koštali 120.00, pa je prosek 6.00. Prodate 8: njihova nabavna vrednost je 48.00. Ostaje vam 12 komada po 6.00, u vrednosti od 72.00.
:::

Isprobajte. Kupujte po različitim cenama i prodajte, i pratite prosek.

<div data-widget="average-cost"></div>

Obratite pažnju na sledeće:

- Kupovina po novoj ceni pomera prosek za sve što je na zalihama.
- Prodaja ne pomera prosek.
- Prodajna cena nema nikakve veze sa nabavnom vrednošću.

## Gde Manager čuva nabavnu vrednost: jedinični troškovi

Manager čuva trošak po jedinici svake stavke kao listu sa datumima, u `Settings` → `Inventory Unit Costs`. Svaki unos ima `Date`, `Inventory Item` i `Unit cost` u vašoj osnovnoj valuti.

Kada stavku prodate, otpišete ili utrošite u proizvodnji, Manager traži jedinični trošak te stavke **na datum transakcije ili pre njega** i koristi najnoviji. Unos važi sve dok ga ne zameni unos sa kasnijim datumom.

| Ako | Onda |
|---|---|
| Stavka ima jedinični trošak na datum prodaje ili pre njega | Nabavna vrednost prodate robe = količina × taj jedinični trošak |
| Stavka uopšte nema jedinični trošak | Nabavna vrednost prodate robe = nula. Količine se i dalje menjaju. Vaša dobit je precenjena dok to ne ispravite |

## Корекција трошкова залиха

Jedinični troškovi se **ne** ažuriraju automatski pri svakoj kupovini. Ažurirate ih tako što pokrenete `Inventory Cost Correction`.

Ona za svaku stavku prolazi kroz sve kupovine, prodaje, otpise i naloge za proizvodnju po redosledu datuma, izračunava pokretni prosek u svakoj tački i upoređuje rezultat sa jediničnim troškovima koje imate. Zatim vam prikazuje šta predlaže da se promeni.

### Kako se pokreće

1. Idite na `Settings` → `Inventory Unit Costs` i kliknite na `Inventory Cost Correction`. Ili na tabu `Inventory Items` kliknite na `Recalculate` iznad kolone `Total cost`.
2. Manager prikazuje, stavku po stavku, jedinične troškove koje bi kreirao, ažurirao ili obrisao.
3. Ostavite označene one koje prihvatate i kliknite na `Apply Changes`.

Vaši izveštaji se odmah menjaju: nabavna vrednost prodate robe, dobit i vrednost zaliha koriste nove jedinične troškove.

### Kada je treba pokrenuti

- Pre nego što pogledate dobit za neki period: najmanje jednom mesečno.
- Posle unosa ili ispravke kupovina sa datumom u prošlosti.
- Posle unosa naloga za proizvodnju.
- Na kraju godine, pre zaključavanja perioda.

### Zašto nije automatska

Izmena jedne kupovine može da promeni nabavnu vrednost svake kasnije prodaje te stavke, kao i svega što je od nje proizvedeno. Kada bi se to radilo neprimetno, pri svakom čuvanju dokumenta, iznosi iz prošlosti bi se menjali bez upozorenja. Kada je pokrećete sami, vi odlučujete kada se brojke menjaju.

Ona poštuje [datum zatvaranja](/accountants/lock-date/): jedinični troškovi u zaključanom periodu ostaju netaknuti.

### Jedinične troškove možete da zadate i ručno

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Korisno je za obračun po standardnim troškovima, ili da biste stavci dali prvi trošak na dan kada počinjete.

## Isti primer sa datumima

| Datum | Dokument | Kol. | Vrednost | Količina na stanju | Ukupna cena | Prosek |
|---|---|--:|--:|--:|--:|--:|
| 1. mar. | Ulazna faktura, 10 po 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. mar. | Ulazna faktura, 10 po 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. mar. | Izlazna faktura, 8 po 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` kreira jedan jedinični trošak za stavku: 15. mart, 6.00. Prodaja od 15. marta se tada knjiži ovako:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja | 96.00 | |
| Prodaja - robe | | 96.00 |
| Roba - troškovi | 48.00 | |
| Zalihe na stanju | | 48.00 |

Dok je ne pokrenete, stavka nema jedinični trošak i poslednja dva reda su nula.

## Šta ulazi u nabavnu vrednost

| Dokument | Uticaj na nabavnu vrednost |
|---|---|
| Ulazna faktura, isplata ili potraživanje troškova sa stavkom | Dodaje iznos reda, preračunat u osnovnu valutu po deviznom kursu dokumenta, na konto `Inventory on hand` |
| `Freight-in` na ulaznoj fakturi | Dodaje prevoz, carinu i slične troškove stavkama zaliha na toj fakturi, raspoređene srazmerno vrednosti svakog reda |
| Red kupovine sa stavkom i praznim poljem `Qty` | Dodaje iznos vrednosti stavke, a količinu ne menja. Pogledajte [Prevoz koji fakturiše neko drugi](#freight-billed-by-someone-else) |
| Knjižno zaduženje | Oduzima vraćeni iznos |
| Nalog za proizvodnju | Cena koštanja gotovog proizvoda je utrošeni materijal plus svi drugi troškovi koje dodate. Pogledajte [Kompleti i nalozi za proizvodnju](/inventory/kits-and-production/) |
| Početno stanje | Količina u vlasništvu × prosečna cena koju unesete |

Porez koji možete da povratite nije deo nabavne vrednosti.

### Primer zavisnih troškova nabavke

Ulazna faktura ima dva reda: stavku A za 600 i stavku B za 400. Prevoz je 100. Označite `Freight-in` i dodajte red od 100.

- Nabavna vrednost stavke A postaje 600 + 60 = 660.
- Nabavna vrednost stavke B postaje 400 + 40 = 440.

### Prevoz koji fakturiše neko drugi

`Freight-in` radi samo kada je prevoz na istoj ulaznoj fakturi kao i roba. Često nije tako: prevoznik, carinski agent ili carina fakturišu vam odvojeno, ili im plaćate na licu mesta.

Te troškove sami dodajte stavkama. Na ulaznoj fakturi ili isplati za prevoz:

1. Dodajte red i izaberite stavku zaliha kojoj trošak pripada.
2. Obrišite sadržaj polja `Qty`, tako da bude prazno.
3. Unesite trošak kao iznos, a u opisu navedite o čemu se radi.

Iznos se dodaje vrednosti stavke na kontu `Inventory on hand`. Količina se ne menja, pa prosečna cena stavke raste. Dodajte po jedan red za svaku stavku koja snosi deo troška.

::: example
Od dobavljača kupite 100 komada po 4.00. Kurirska služba vam fakturiše 20.00 za isporuku. Na fakturi kurirske službe dodajte red sa stavkom, bez količine i sa iznosom 20.00. Stavka sada ima 100 komada koji su koštali 420.00: prosek je 4.20.
:::

Ista vrsta reda može da se koristi i na fakturi samog dobavljača, umesto opcije `Freight-in`, kada trošak ne treba da se rasporedi srazmerno vrednosti. Teškom, jeftinom artiklu može da pripadne veći deo prevoza nego lakom, skupom. Podelu određujete vi.

Ta dva dokumenta mogu da imaju različite datume. Dodatni trošak se računa od datuma dokumenta za prevoz. Posle toga pokrenite `Inventory Cost Correction`.

## Kada se priznaje nabavna vrednost prodate robe

Nabavna vrednost prodate robe evidentira se na **datum fakture** (ili na datum uplate, kod prodaje za gotovinu), a ne na datum isporuke. Prihod i njegova nabavna vrednost padaju u isti period.

## I početnom stanju je potreban jedinični trošak

Početno stanje zadaje količinu i vrednost sa kojima počinjete. Ono ne kreira jedinični trošak. Posle unosa početnih stanja ili pokrenite `Inventory Cost Correction` kada budete imali nekoliko transakcija, ili za svaku stavku dodajte jedinični trošak sa datumom početka rada, jednak njenoj početnoj prosečnoj ceni.

## Polje Метод процене

Svaka stavka ima polje `Valuation method` sa izborima `First in, first out`, `Weighted average cost` i `Manual`. Ono beleži koji metod koristite za tu stavku i može da se prikaže kao kolona. `Inventory Cost Correction` izračunava pokretni ponderisani prosek.

Izveštaj `Inventory Costing Calculation Worksheet` može da proceni vaše krajnje zalihe na određeni datum ili po metodu FIFO ili po ponderisanom proseku. To je pomoćno sredstvo za obračun i ne menja vaša konta.

## Za računovođe

::: accountant
- Zalihe se vode po perpetualnom sistemu. Kupovine se kapitalizuju na kontrolnom računu zaliha; nabavna vrednost prodate robe priznaje se na datum prodaje po jediničnom trošku koji važi na taj datum.
- Jedinični trošak je vremenska serija matičnih podataka, a ne sloj na nivou transakcije. Izmena ili brisanje zapisa o jediničnom trošku ponovo obračunava svaki izlaz u periodu njegovog važenja.
- Korekcija prolazi kroz svaku stavku hronološki, vodi tekuću količinu i vrednost, na svaki dan sa izlazima postavlja jedinični trošak na vrednost ÷ količina i spaja uzastopne jednake troškove. Radi iterativno, tako da lanci naloga za proizvodnju konvergiraju.
- Izlazi koji bi količinu spustili ispod nule obračunavaju se tek kada kasniji ulazi vrate količinu na nenegativnu.
- U trenutku izrade izveštaja, kod svake stavke čija je količina u vlasništvu nula ili negativna, a ima preostalu vrednost, ta vrednost se prenosi na `Negative inventory clearing`. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).
- `Inventory Value Summary` treba da se slaže sa kontrolnim računima zaliha u bilansu stanja.
:::
