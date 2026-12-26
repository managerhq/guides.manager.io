---
title: "Ponavljajuće transakcije"
description: "Podesite prodajne fakture, račune nabavke, platne liste i unose u dnevnik koji se ponavljaju i kreirajte ih u svakom periodu s nekoliko klikova."
sourceHash: "1a0ba54e5fab"
---
Neke transakcije su iste svakog mjeseca: zakupnina, faktura za paušalnu naknadu, plata, otplata kredita. Ponavljajuća transakcija je predložak s rasporedom. Kada neka dospije, Manager vas podsjeti i kreira dokument umjesto vas.

## Šta se može ponavljati

Prodajne ponude, prodajne narudžbe, prodajne fakture, narudžbenice, računi nabavke, priznanice, isplate, prijenosi između računa, platne liste i unosi u dnevnik. Svaka vrsta je dostupna kada je njena kartica uključena.

## Kreiranje

**Iz postojećeg dokumenta** (najlakše): otvorite dokument pomoću `View`, kliknite na `Copy to` i odaberite `New Recurring Sales Invoice` ili odgovarajuću stavku. Manager kopira sadržaj, a vi dodajete raspored.

**Od početka:** idite na `Settings` → `Recurring Transactions`, odaberite vrstu i kliknite na dugme `New Recurring …`.

### Raspored

| Polje | Značenje |
|---|---|
| Sledeći datum izdanja | Koji datum treba nositi sljedeći dokument |
| `Every` | Koliko često: broj mjeseci, sedmica ili dana. Za godišnje ponavljanje unesite 12 mjeseci |
| Dan u mjesecu | Za mjesečne rasporede: isti dan svakog mjeseca ili posljednji dan |
| Završava | `Until further notice` ili na određeni datum |

Ostatak obrasca isti je kao kod običnog dokumenta: kupac ili dobavljač, redovi, iznosi, šifre poreza. Ponavljajuće prodajne fakture imaju i rok plaćanja u danima.

## Kako se kreiraju

Ponavljajuće transakcije se **ne kreiraju neprimjetno**. Manager čeka vašu potvrdu, tako da se ništa ne knjiži u vaše knjige niti šalje kupcu bez vašeg znanja.

1. Kada stigne sljedeći datum predloška, pored odgovarajuće kartice pojavi se broj, a na kartici obavijest da ponavljajuće transakcije čekaju.
2. Kliknite na obavijest da vidite listu onih koje čekaju.
3. Označite one koje želite kreirati i kliknite na `Batch Create`.

Svaki dokument:

- nosi datum predviđen rasporedom,
- dobija sljedeći automatski referentni broj i
- od tada je običan dokument. Njegovo uređivanje ne mijenja predložak.

Sljedeći datum predloška zatim se pomjera unaprijed za jedan interval.

::: tip Nadoknađivanje zaostatka
Ako Manager niste otvarali tri mjeseca, mjesečni predložak kasni tri perioda. Svako `Batch Create` kreira jedan period, pa ga ponavljajte dok više ništa ne bude na čekanju.
:::

## Izmjena ili zaustavljanje

Idite na `Settings` → `Recurring Transactions`, otvorite predložak i uredite ga. Izmjene vrijede za dokumente kreirane od tog trenutka. Da biste ga zaustavili, postavite datum završetka ili izbrišite predložak. Na već kreirane dokumente to ne utiče.

Da biste preskočili jedan period, na primjer kada kupac pauzira pretplatu na mjesec dana, uredite predložak i pomjerite sljedeći datum izdavanja na prvi naredni datum za koji želite dokument.

Da biste promijenili samo jedan dokument, prvo ga kreirajte, a zatim uredite sam dokument.

## Ono što se pomalo mijenja

Ako se iznos svaki put mijenja, kao kod računa za struju, ponavljajuća transakcija i dalje štedi posao: kreirajte je s liste na čekanju, a zatim uredite iznos na dokumentu.

## Ideje

| Ponavljajuća transakcija | Za šta |
|---|---|
| Prodajna faktura | Zakupnina koju naplaćujete zakupcima, paušalne naknade, pretplate, ugovori o održavanju |
| Račun nabavke | Zakupnina, lizing, rate osiguranja, pretplate na softver |
| Isplata | Otplate kredita, trajni nalozi |
| Platna lista | Zaposlenici s fiksnom platom |
| Unos u dnevnik | Postepeno razgraničavanje unaprijed plaćenog troška iz mjeseca u mjesec, mjesečno obračunato razgraničenje |
| Prijenos između računa | Redovan prijenos na štedni račun ili račun rezerve za porez |
