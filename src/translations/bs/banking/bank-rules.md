---
title: "Pravila banke"
description: "Naučite Manager da umjesto vas kategorizira uvezene bankovne transakcije, prepoznavanjem riječi u njihovim opisima."
sourceHash: "aab639849be3"
---
Pravilo banke kaže: „kada uvezena transakcija izgleda ovako, kategoriziraj je onako“. Nakon nekoliko mjeseci izrade pravila najveći dio svakog uvoza kategorizira se sam.

Pravila se primjenjuju samo na uvezene, nekategorizirane transakcije. Nikada ne mijenjaju transakcije koje ste unijeli ručno ili koje ste već kategorizirali.

## Izrada pravila

Najlakše je krenuti s liste nekategoriziranih transakcija: pored transakcije za koju ne postoji odgovarajuće pravilo upotrijebite dugme za izradu pravila. Manager umjesto vas popunjava opis.

Možete otići i na `Settings` → `Bank Rules`. Tamo su dvije liste: `Receipt Rules` za novac koji ulazi i `Payment Rules` za novac koji izlazi. Kliknite na `New Receipt Rule` ili `New Payment Rule`.

### Uslovi

Da bi se pravilo primijenilo, moraju biti ispunjeni svi uslovi.

| Uslov | Značenje |
|---|---|
| `If bank account is:` | Pravilo važi samo za taj račun. Ostavite prazno da važi za svaki račun |
| `... and amount is` | `Any amount`, `Exactly`, `More than` ili `Less than` u odnosu na određeni iznos |
| `... and description contains` | Jedna ili više riječi ili fraza. Opis transakcije mora sadržavati svaku od njih. Velika i mala slova nisu bitna |

Pravilo mora imati barem jednu riječ iz opisa. Pravilo bez ijedne riječi nikada se ne primjenjuje.

### Rezultat

| Polje | Značenje |
|---|---|
| `Paid by` ili `Payee` | Kupac, dobavljač ili drugo ime koje se upisuje na transakciju |
| Redovi | Jedan ili više redova, svaki s poljem `Account` ili `Item` i, po želji, poljima `Description`, `Tax Code` i `Division` |

Da biste transakciju podijelili, dodajte više od jednog reda. Svaki red dobija ili `Exact amount` ili `Percentage`. Postoci se primjenjuju na ono što ostane nakon što se oduzmu tačni iznosi.

## Primjeri

**Zakupnina zakupodavcu**

- Opis sadrži: `ACME PROPERTY`
- Red: konto `Rent`

**Bankarske naknade, koje su uvijek male**

- Opis sadrži: `FEE`
- Iznos je: `Less than` 50
- Red: konto `Bank charges`

**Račun za telefon koji je 30% privatan**

- Opis sadrži: `TELCO MOBILE`
- Red 1: konto `Telephone`, `Percentage` 70
- Red 2: konto `Capital Accounts` (konta kapitala) → vlasnik → povlačenja, `Percentage` 30

**Stalni kupac koji plaća prijenosom na račun**

- Opis sadrži: `BLUE HARBOUR CAFE`
- Platio/la: kupac Blue Harbour Café
- Red: konto `Accounts receivable` → Blue Harbour Café

Manager zatim taj novac raspoređuje na najstariju neplaćenu fakturu tog kupca. Pogledajte [Naplata](/sales/getting-paid/).

## Kada odgovara više od jednog pravila

Manager koristi najodređenije: pravilo čije su riječi iz opisa ukupno najduže. Tako pravilo za `FUEL STATION MAIN ST` ima prednost nad pravilom za `FUEL`.

## Primjena pravila

1. Na kartici `Bank and Cash Accounts` kliknite na broj ispod `Uncategorized Receipts` ili `Uncategorized Payments`.
2. Redovi za koje postoji odgovarajuće pravilo prikazuju predloženi konto.
3. Ako je prijedlog pogrešan zato što je pogrešno pravilo, kliknite na `Edit Bank Rule` u tom redu i ispravite pravilo.
4. Označite redove s kojima se slažete ili označite sve.
5. Kliknite na `Batch Update`.

Transakcije koje ručno kategorizirate pomoću dugmeta `Edit` odmah nestaju s liste, pa je ono što označavate obično samo ono što su prepoznala pravila.

## Savjeti za dobra pravila

- **Koristite najkraći tekst koji je jedinstven.** Bankovni opisi često sadrže datume i referentne brojeve koji se mijenjaju. Tražite `NETFLIX`, a ne `NETFLIX.COM 0412 REF 88213`.
- **Koristite uslov za iznos da razlikujete** dvije stvari od istog primaoca, na primjer mjesečnu i godišnju pretplatu.
- **Upišite ime u pravilo.** Uvezene transakcije stižu bez kupca ili dobavljača. Pravilo je najlakši način da se popuni `Paid by` ili `Payee`.
- **Ne pravite pravila za jednokratne transakcije.** Transakciju koja se neće ponoviti brže ćete kategorizirati pomoću dugmeta `Edit` nego pravilom koje nikada nećete upotrijebiti dvaput.
- **Pregledajte prijedloge prije nego što ih primijenite.** Pravilo koje prepoznaje `SHELL` prepoznat će i „SHELLEY CONSULTING“.
- **Počistite.** Pravila za dobavljače s kojima više ne radite označite kao neaktivna.
