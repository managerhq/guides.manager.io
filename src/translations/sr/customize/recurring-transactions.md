---
title: "Ponavljajuće transakcije"
description: "Podesite fakture, račune dobavljača, platne liste i naloge za knjiženje koji se ponavljaju i kreirajte ih svakog perioda u nekoliko klikova."
sourceHash: "1a0ba54e5fab"
---
Neke transakcije su iste svakog meseca: zakupnina, faktura za paušalnu naknadu, plata, otplata kredita. Ponavljajuća transakcija je šablon sa rasporedom. Kada neka dospe, Manager vas podseti i kreira dokument umesto vas.

## Šta može da se ponavlja

Ponude kupcima, porudžbine kupaca, izlazne fakture, narudžbenice, ulazne fakture, uplate, isplate, interni transferi, platne liste i nalozi za knjiženje. Svaka vrsta je dostupna čim se uključi njen tab.

## Kreiranje ponavljajuće transakcije

**Iz postojećeg dokumenta** (najlakše): otvorite dokument pomoću `View`, kliknite na `Copy to` i izaberite `New Recurring Sales Invoice` ili odgovarajuću stavku. Manager kopira sadržaj, a vi dodajete raspored.

**Od početka:** idite na `Settings` → `Recurring Transactions`, izaberite vrstu i kliknite na dugme `New Recurring …`.

### Raspored

| Polje | Značenje |
|---|---|
| Novi datum izdavanja | Datum koji treba da nosi sledeći dokument |
| `Every` | Koliko često: broj meseci, nedelja ili dana. Za godišnje ponavljanje unesite 12 meseci |
| Dan u mesecu | Za mesečne rasporede: isti dan svakog meseca ili poslednji dan |
| Završetak | `Until further notice` ili određenog datuma |

Ostatak obrasca isti je kao kod običnog dokumenta: kupac ili dobavljač, redovi, iznosi, poreske šifre. Ponavljajuće izlazne fakture imaju i rok plaćanja u danima.

## Kako se kreiraju

Ponavljajuće transakcije se **ne kreiraju neprimetno**. Manager čeka vašu potvrdu, tako da se ništa ne knjiži u vaše knjige niti šalje kupcu bez vašeg znanja.

1. Kada nastupi sledeći datum šablona, pored odgovarajućeg taba pojavljuje se broj, a na tabu obaveštenje da ponavljajuće transakcije čekaju.
2. Kliknite na obaveštenje da biste videli listu transakcija na čekanju.
3. Označite one koje želite da kreirate i kliknite na `Batch Create`.

Svaki dokument:

- nosi datum predviđen rasporedom,
- dobija sledeći automatski referentni broj i
- od tog trenutka je običan dokument. Njegova izmena ne menja šablon.

Sledeći datum šablona tada se pomera unapred za jedan interval.

::: tip Nadoknađivanje zaostatka
Ako tri meseca niste otvarali Manager, mesečni šablon kasni tri perioda. Svaki klik na `Batch Create` kreira jedan period, pa ponavljajte postupak dok ništa ne ostane na čekanju.
:::

## Izmena ili zaustavljanje

Idite na `Settings` → `Recurring Transactions`, otvorite šablon i izmenite ga. Izmene važe za dokumente koji se kreiraju od tog trenutka. Da biste ga zaustavili, zadajte datum završetka ili obrišite šablon. To ne utiče na već kreirane dokumente.

Da biste preskočili jedan period, na primer kada kupac pauzira pretplatu na mesec dana, izmenite šablon i pomerite sledeći datum izdavanja (polje „Novi datum izdavanja“) na prvi naredni datum za koji želite dokument.

Da biste izmenili samo jedan dokument, najpre ga kreirajte, a zatim izmenite sam dokument.

## Stvari koje se pomalo menjaju

Ako se iznos svaki put menja, kao kod računa za struju, ponavljajuća transakcija vam ipak štedi posao: kreirajte je sa liste transakcija na čekanju, a zatim izmenite iznos na dokumentu.

## Ideje

| Ponavljajuća transakcija | Za šta |
|---|---|
| Izlazna faktura | Zakupnina koja se naplaćuje zakupcima, paušalne naknade, pretplate, ugovori o održavanju |
| Ulazna faktura | Zakupnina, lizing, rate osiguranja, pretplate na softver |
| Isplata | Otplate kredita, trajni nalozi |
| Platna lista | Zaposleni sa fiksnom platom |
| Nalog za knjiženje | Postepeno razgraničenje unapred plaćenog troška iz meseca u mesec, mesečno obračunavanje troška |
| Interni transfer | Redovan prenos na štedni račun ili račun rezerve za porez |
