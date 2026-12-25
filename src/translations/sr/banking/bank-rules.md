---
title: "Bankarska pravila"
description: "Naučite Manager da umesto vas kategoriše uvezene bankarske transakcije, prepoznavanjem reči u njihovim opisima."
sourceHash: "aab639849be3"
---
Bankarsko pravilo kaže: „kada uvezena transakcija izgleda ovako, kategoriši je onako“. Posle nekoliko meseci pravljenja pravila, najveći deo svakog uvoza kategoriše se sam. Na ekranu Manager bankarska pravila naziva „Bankarska podešavanja“.

Pravila se primenjuju samo na uvezene, nekategorisane transakcije. Nikada ne menjaju transakcije koje ste uneli ručno ili koje ste već kategorisali.

## Pravljenje pravila

Najlakše je sa spiska nekategorisanih transakcija: pored transakcije za koju ne postoji odgovarajuće pravilo upotrebite dugme za pravljenje pravila. Manager umesto vas popunjava opis.

Možete otići i na `Settings` → `Bank Rules`. Tamo su dva spiska: `Receipt Rules` za novac koji ulazi i `Payment Rules` za novac koji izlazi. Kliknite na `New Receipt Rule` ili `New Payment Rule`.

### Uslovi

Da bi pravilo odgovaralo transakciji, svi uslovi moraju biti ispunjeni.

| Uslov | Značenje |
|---|---|
| `If bank account is:` | Pravilo važi samo za ovaj račun. Ostavite prazno da važi za svaki račun |
| `... and amount is` | `Any amount`, `Exactly`, `More than` ili `Less than` u odnosu na zadati iznos |
| `... and description contains` | Jedna ili više reči ili izraza. Opis transakcije mora da sadrži svaki od njih. Velika i mala slova se ne razlikuju |

Pravilu je potrebna bar jedna reč iz opisa. Pravilo bez ijedne nikada ne odgovara nijednoj transakciji.

### Rezultat

| Polje | Značenje |
|---|---|
| `Paid by` ili `Payee` | Kupac, dobavljač ili drugo ime koje se upisuje u transakciju |
| Stavke | Jedna ili više stavki, svaka sa poljem `Account` ili `Item` i, po želji, poljima `Description`, `Tax Code` i `Division` |

Da biste podelili transakciju, dodajte više od jedne stavke. Svaka stavka dobija ili `Exact amount` ili `Percentage`. Procenti se primenjuju na ono što ostane kada se oduzmu tačni iznosi.

## Primeri

**Zakupnina zakupodavcu**

- Opis sadrži: `ACME PROPERTY`
- Stavka: konto `Rent`

**Bankarske naknade, koje su uvek male**

- Opis sadrži: `FEE`
- Iznos je: `Less than` 50
- Stavka: konto `Bank charges`

**Telefonski račun koji je 30% privatan**

- Opis sadrži: `TELCO MOBILE`
- Stavka 1: konto `Telephone`, `Percentage` 70
- Stavka 2: konto `Capital Accounts` → vlasnik → podizanja, `Percentage` 30

**Stalni kupac koji plaća prenosom**

- Opis sadrži: `BLUE HARBOUR CAFE`
- Platio/la: kupac Blue Harbour Café
- Stavka: konto `Accounts receivable` → Blue Harbour Café

Manager tada novac vezuje za najstariju neplaćenu fakturu tog kupca. Pogledajte [Naplata](/sales/getting-paid/).

## Kada odgovara više od jednog pravila

Manager koristi najodređenije: pravilo čije su reči iz opisa ukupno najduže. Tako pravilo za `FUEL STATION MAIN ST` ima prednost nad pravilom za `FUEL`.

## Primena pravila

1. Na tabu `Bank and Cash Accounts` kliknite na broj u koloni `Uncategorized Receipts` ili `Uncategorized Payments`.
2. Redovi za koje postoji odgovarajuće pravilo prikazuju predloženi konto.
3. Ako je predlog pogrešan zato što je pogrešno pravilo, kliknite na `Edit Bank Rule` u tom redu i ispravite pravilo.
4. Označite redove sa kojima se slažete ili označite sve.
5. Kliknite na `Batch Update`.

Transakcije koje ručno kategorišete pomoću dugmeta `Edit` odmah nestaju sa spiska, pa je ono što označavate obično samo ono što su prepoznala pravila.

## Saveti za dobra pravila

- **Koristite najkraći tekst koji je jedinstven.** Bankarski opisi često sadrže datume i brojeve referenci koji se menjaju. Tražite `NETFLIX`, a ne `NETFLIX.COM 0412 REF 88213`.
- **Koristite uslov za iznos da biste razlikovali** dve stvari od istog primaoca, kao što su mesečna i godišnja pretplata.
- **Upišite ime u pravilo.** Uvezene transakcije stižu bez kupca ili dobavljača. Pravilo je najlakši način da se popuni polje `Paid by` ili `Payee`.
- **Ne pravite pravila za jednokratne transakcije.** Transakciju koja se neće ponoviti brže ćete kategorisati pomoću dugmeta `Edit` nego pravilom koje nikada nećete upotrebiti drugi put.
- **Pregledajte predloge pre nego što ih primenite.** Pravilo koje prepoznaje `SHELL` prepoznaće i „SHELLEY CONSULTING“.
- **Počistite.** Pravila za dobavljače sa kojima više ne radite označite kao neaktivna.
