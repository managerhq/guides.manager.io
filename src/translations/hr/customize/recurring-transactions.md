---
title: "Ponavljajuće transakcije"
description: "Postavite izlazne i ulazne račune, obračunske liste i temeljnice koji se ponavljaju i kreirajte ih u svakom razdoblju u nekoliko klikova."
sourceHash: "1a0ba54e5fab"
---
Neke su transakcije svaki mjesec iste: najamnina, račun za paušalnu naknadu, plaća, otplata kredita. Ponavljajuća transakcija je predložak s rasporedom. Kad dospije, Manager vas podsjeti i kreira dokument umjesto vas.

## Što se može ponavljati

Ponude, narudžbe kupaca, izlazni računi, narudžbe dobavljačima, ulazni računi, uplatnice, isplatnice, prebacivanja novčanih sredstava, obračunske liste i temeljnice. Svaka je vrsta dostupna čim se uključi njezina kartica.

## Kreiranje

**Iz postojećeg dokumenta** (najlakše): otvorite dokument gumbom `View`, kliknite `Copy to` i odaberite `New Recurring Sales Invoice` ili odgovarajuću stavku. Manager kopira sadržaj, a vi dodajete raspored.

**Od početka:** idite na `Settings` → `Recurring Transactions`, odaberite vrstu i kliknite gumb `New Recurring …`.

### Raspored

| Polje | Značenje |
|---|---|
| Sljedeći datum izdavanja | Datum koji treba nositi sljedeći dokument |
| `Every` | Koliko često: broj mjeseci, tjedana ili dana. Za godišnje ponavljanje unesite 12 mjeseci |
| Dan u mjesecu | Za mjesečne rasporede: isti dan svakog mjeseca ili zadnji dan |
| Završava | `Until further notice` ili na određeni datum |

Ostatak obrasca jednak je običnom dokumentu: kupac ili dobavljač, retci, iznosi, porezne stope. Ponavljajući izlazni računi imaju i rok plaćanja u danima.

## Kako se kreiraju

Ponavljajuće transakcije **ne kreiraju se bez vašeg znanja**. Manager čeka vašu potvrdu, tako da se ništa ne proknjiži u vaše knjige niti pošalje kupcu a da vi to ne znate.

1. Kad stigne sljedeći datum predloška, pokraj odgovarajuće kartice pojavi se broj, a na kartici obavijest da ponavljajuće transakcije čekaju.
2. Kliknite obavijest da vidite popis transakcija koje čekaju.
3. Označite one koje želite kreirati i kliknite `Batch Create`.

Svaki dokument:

- nosi datum predviđen rasporedom,
- dobiva sljedeći automatski referentni broj i
- od tada je običan dokument. Njegovo uređivanje ne mijenja predložak.

Sljedeći datum predloška zatim se pomiče za jedan interval unaprijed.

::: tip Nadoknađivanje zaostatka
Ako Manager niste otvarali tri mjeseca, mjesečni predložak zaostaje tri razdoblja. Svako `Batch Create` kreira jedno razdoblje, pa ponavljajte dok više ništa ne čeka.
:::

## Promjena ili zaustavljanje

Idite na `Settings` → `Recurring Transactions`, otvorite predložak i uredite ga. Promjene vrijede za dokumente kreirane od tada nadalje. Da biste ga zaustavili, postavite datum završetka ili izbrišite predložak. To ne utječe na već kreirane dokumente.

Da biste preskočili jedno razdoblje, na primjer kad kupac pauzira pretplatu na mjesec dana, uredite predložak i pomaknite sljedeći datum izdavanja na idući datum za koji želite dokument.

Da biste promijenili samo jedan dokument, najprije ga kreirajte, a zatim uredite sam dokument.

## Ono što se pomalo mijenja

Ako se iznos svaki put mijenja, kao kod računa za struju, ponavljajuća transakcija ipak štedi posao: kreirajte je s popisa transakcija koje čekaju, a zatim na dokumentu ispravite iznos.

## Ideje

| Ponavljajući dokument | Za što |
|---|---|
| Izlazni račun | Najamnina koju naplaćujete najmoprimcima, paušalne naknade, pretplate, ugovori o održavanju |
| Ulazni račun | Najamnina, leasing, rate osiguranja, pretplate na softver |
| Isplatnica | Otplate kredita, trajni nalozi |
| Obračunska lista | Zaposlenici s fiksnom plaćom |
| Temeljnica | Prijenos unaprijed plaćenog troška u rashode iz mjeseca u mjesec, mjesečni obračunati trošak |
| Prebacivanje novčanih sredstava | Redoviti prijenos na štedni račun ili račun pričuve za porez |
