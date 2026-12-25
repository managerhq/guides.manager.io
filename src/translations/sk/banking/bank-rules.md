---
title: "Bankové pravidlá"
description: "Naučte Manager kategorizovať importované bankové transakcie za vás podľa slov v ich popise."
sourceHash: "aab639849be3"
---
Bankové pravidlo hovorí: „keď importovaná transakcia vyzerá takto, kategorizuj ju takto“. Po niekoľkých mesiacoch vytvárania pravidiel sa väčšina každého importu kategorizuje sama.

Pravidlá sa vzťahujú len na importované, nekategorizované transakcie. Nikdy nemenia transakcie, ktoré ste zadali ručne alebo ste ich už kategorizovali.

## Vytvorenie pravidla

Najjednoduchšie je to zo zoznamu nekategorizovaných transakcií: pri transakcii, ktorej nezodpovedá žiadne pravidlo, vytvorte pravidlo tlačidlom. Manager vyplní popis za vás.

Môžete tiež prejsť do `Settings` → `Bank Rules`. Sú tam dva zoznamy: `Receipt Rules` pre prijaté peniaze a `Payment Rules` pre zaplatené peniaze. Kliknite na `New Receipt Rule` alebo `New Payment Rule`.

### Podmienky

Aby pravidlo transakcii zodpovedalo, musia byť splnené všetky podmienky.

| Podmienka | Význam |
|---|---|
| `If bank account is:` | Pravidlo platí len pre tento účet. Ak má platiť pre ktorýkoľvek účet, nechajte prázdne |
| `... and amount is` | `Any amount`, `Exactly`, `More than` alebo `Less than` určitá suma |
| `... and description contains` | Jedno alebo viac slov či slovných spojení. Popis transakcie musí obsahovať každé z nich. Na veľkosti písmen nezáleží |

Pravidlo potrebuje aspoň jedno slovo z popisu. Pravidlo bez neho nezodpovedá nikdy ničomu.

### Výsledok

| Pole | Význam |
|---|---|
| `Paid by` alebo `Payee` | Zákazník, dodávateľ alebo iné meno, ktoré sa má v transakcii uviesť |
| Riadky | Jeden alebo viac riadkov, každý s poľom `Account` alebo `Item` a voliteľne s poľami `Description`, `Tax Code` a `Division` |

Ak chcete transakciu rozdeliť, pridajte viac riadkov. Každý riadok má buď pole `Exact amount`, alebo `Percentage`. Percentá sa počítajú z toho, čo zostane po odpočítaní presných súm.

## Príklady

**Nájomné prenajímateľovi**

- Popis obsahuje: `ACME PROPERTY`
- Riadok: účet `Rent`

**Bankové poplatky, ktoré sú vždy nízke**

- Popis obsahuje: `FEE`
- Suma je: `Less than` 50
- Riadok: účet `Bank charges`

**Účet za telefón, ktorý je z 30 % súkromný**

- Popis obsahuje: `TELCO MOBILE`
- Riadok 1: účet `Telephone`, `Percentage` 70
- Riadok 2: účet `Capital Accounts` → vlastník → osobné výbery, `Percentage` 30

**Stály zákazník, ktorý platí prevodom**

- Popis obsahuje: `BLUE HARBOUR CAFE`
- Zaplatené od: zákazník Blue Harbour Café
- Riadok: účet `Accounts receivable` → Blue Harbour Café

Manager potom peniaze priradí k najstaršej neuhradenej faktúre tohto zákazníka. Pozrite [Prijímanie platieb](/sales/getting-paid/).

## Keď zodpovedá viac pravidiel

Manager použije to najkonkrétnejšie: pravidlo, ktorého slová z popisu sú spolu najdlhšie. Pravidlo pre `FUEL STATION MAIN ST` má teda prednosť pred pravidlom pre `FUEL`.

## Použitie pravidiel

1. Na karte `Bank and Cash Accounts` kliknite na číslo v stĺpci `Uncategorized Receipts` alebo `Uncategorized Payments`.
2. Riadky, ktorým zodpovedá nejaké pravidlo, zobrazujú navrhnutý účet.
3. Ak je návrh nesprávny, lebo je nesprávne pravidlo, kliknite v riadku na `Edit Bank Rule` a pravidlo opravte.
4. Zaškrtnite riadky, s ktorými súhlasíte, alebo zaškrtnite všetky.
5. Kliknite na `Batch Update`.

Transakcie, ktoré kategorizujete ručne cez `Edit`, zo zoznamu hneď zmiznú, takže zaškrtávete spravidla len to, čomu zodpovedali pravidlá.

## Tipy na dobré pravidlá

- **Použite najkratší text, ktorý je jednoznačný.** Bankové popisy často obsahujú dátumy a referenčné čísla, ktoré sa menia. Hľadajte `NETFLIX`, nie `NETFLIX.COM 0412 REF 88213`.
- **Podmienkou na sumu rozlíšte** dve veci od toho istého príjemcu platby, napríklad mesačné a ročné predplatné.
- **Uveďte v pravidle meno.** Importované transakcie prichádzajú bez zákazníka či dodávateľa. Pravidlo je najjednoduchší spôsob, ako vyplniť pole `Paid by` alebo `Payee`.
- **Jednorazové transakcie vynechajte.** Transakciu, ktorá sa už nezopakuje, kategorizujete cez `Edit` rýchlejšie než pravidlom, ktoré druhý raz nepoužijete.
- **Návrhy pred použitím skontrolujte.** Pravidlo, ktoré hľadá `SHELL`, zachytí aj „SHELLEY CONSULTING“.
- **Upratujte.** Pravidlá pre dodávateľov, ktorých už nevyužívate, označte ako neaktívne.
