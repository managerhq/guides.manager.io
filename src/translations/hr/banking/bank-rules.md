---
title: "Pravila banke"
description: "Naučite Manager da umjesto vas kategorizira uvezene bankovne transakcije prema riječima u njihovim opisima."
sourceHash: "aab639849be3"
---
Pravilo banke kaže: „kada uvezena transakcija izgleda ovako, kategoriziraj je onako”. Nakon nekoliko mjeseci izrade pravila veći dio svakog uvoza kategorizira se sam.

Pravila se primjenjuju samo na uvezene, nekategorizirane transakcije. Nikada ne mijenjaju transakcije koje ste unijeli ručno ili ste ih već kategorizirali.

## Izrada pravila

Najlakše je krenuti s popisa nekategoriziranih transakcija: uz transakciju za koju ne postoji odgovarajuće pravilo upotrijebite gumb za izradu pravila. Manager umjesto vas upisuje opis.

Možete otići i na `Settings` → `Bank Rules`. Ondje su dva popisa: `Receipt Rules` za novac koji ulazi i `Payment Rules` za novac koji izlazi. Kliknite `New Receipt Rule` ili `New Payment Rule`.

### Uvjeti

Da bi se pravilo primijenilo, moraju biti ispunjeni svi uvjeti.

| Uvjet | Značenje |
|---|---|
| `If bank account is:` | Pravilo vrijedi samo za taj račun. Ostavite prazno za bilo koji račun |
| `... and amount is` | `Any amount`, `Exactly`, `More than` ili `Less than` u odnosu na zadani iznos |
| `... and description contains` | Jedna ili više riječi ili izraza. Opis transakcije mora sadržavati svaki od njih. Velika i mala slova nisu važna |

Pravilo mora imati barem jednu riječ iz opisa. Pravilo bez ijedne nikada se ne primjenjuje.

### Rezultat

| Polje | Značenje |
|---|---|
| `Paid by` ili `Payee` | Kupac, dobavljač ili drugo ime koje se upisuje na transakciju |
| Retci | Jedan ili više redaka, svaki s poljem `Account` ili `Item` te, po želji, s poljima `Description`, `Tax Code` i `Division` |

Da biste transakciju podijelili, dodajte više redaka. Svaki redak ima ili `Exact amount` ili `Percentage`. Postoci se primjenjuju na ono što ostane nakon što se oduzmu točni iznosi.

## Primjeri

**Najamnina najmodavcu**

- Opis sadrži: `ACME PROPERTY`
- Redak: konto `Rent`

**Bankovne naknade, koje su uvijek male**

- Opis sadrži: `FEE`
- Iznos je: `Less than` 50
- Redak: konto `Bank charges`

**Račun za telefon koji je 30% privatan**

- Opis sadrži: `TELCO MOBILE`
- Redak 1: konto `Telephone`, `Percentage` 70
- Redak 2: konto `Capital Accounts` → vlasnik → isplate vlasniku, `Percentage` 30

**Stalni kupac koji plaća bankovnom doznakom**

- Opis sadrži: `BLUE HARBOUR CAFE`
- Platio/la: kupac Blue Harbour Café
- Redak: konto `Accounts receivable` → Blue Harbour Café

Manager zatim novac raspoređuje na najstariji neplaćeni račun tog kupca. Pogledajte [Naplata](/sales/getting-paid/).

## Kada odgovara više pravila

Manager koristi najodređenije: pravilo čije su riječi iz opisa ukupno najdulje. Zato pravilo za `FUEL STATION MAIN ST` ima prednost pred pravilom za `FUEL`.

## Primjena pravila

1. Na kartici `Bank and Cash Accounts` kliknite broj u stupcu `Uncategorized Receipts` ili `Uncategorized Payments`.
2. U recima za koje postoji odgovarajuće pravilo prikazuje se predloženi konto.
3. Ako je prijedlog pogrešan zato što je pravilo pogrešno, kliknite `Edit Bank Rule` u tom retku i ispravite pravilo.
4. Označite retke s kojima se slažete ili označite sve.
5. Kliknite `Batch Update`.

Transakcije koje ručno kategorizirate pomoću gumba `Edit` odmah nestaju s popisa, pa obično označavate samo ono što su prepoznala pravila.

## Savjeti za dobra pravila

- **Koristite najkraći tekst koji je jedinstven.** Bankovni opisi često sadrže datume i brojeve referenci koji se mijenjaju. Tražite `NETFLIX`, a ne `NETFLIX.COM 0412 REF 88213`.
- **Uvjetom iznosa razlikujte** dvije stvari od istog primatelja, na primjer mjesečnu i godišnju pretplatu.
- **Upišite ime u pravilo.** Uvezene transakcije stižu bez kupca ili dobavljača. Pravilo je najlakši način da se popuni polje `Paid by` ili `Payee`.
- **Izostavite jednokratne transakcije.** Transakciju koja se neće ponoviti brže je kategorizirati pomoću gumba `Edit` nego pravilom koje nikada nećete upotrijebiti dvaput.
- **Pregledajte prijedloge prije nego što ih primijenite.** Pravilo koje traži `SHELL` prepoznat će i „SHELLEY CONSULTING”.
- **Počistite.** Pravila za dobavljače s kojima više ne poslujete označite kao neaktivna.
