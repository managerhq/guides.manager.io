---
title: "Financijski izvještaji"
description: "Kreirajte račun dobiti i gubitka, bilancu, izvještaj o novčanom toku i izvještaj o promjenama u kapitalu, s usporednim stupcima."
sourceHash: "3a6493047119"
---
Financijski izvještaji su izvještaji koje dajete vlasnicima, bankama i poreznoj upravi. Nalaze se na kartici `Reports` pod naslovom `Financial Statements`.

## Kako izvještaji rade u Manageru

Izvještaji se spremaju, kao i dokumenti.

1. Kliknite naziv izvještaja. Vidjet ćete izvještaje te vrste koje ste ranije kreirali.
2. Kliknite `New Report`.
3. Ispunite obrazac i kliknite `Create`.

Izvještaj se iznova izračunava svaki put kada ga otvorite, pa uvijek odražava vaše trenutačne podatke. Da biste napravili ovogodišnju inačicu, otvorite prošlogodišnju, kliknite `Clone` i promijenite datume.

Manager sprema definiciju izvještaja: njegove datume, naslov, stupce i opcije. Iznose ne sprema. Iz toga slijede dvije stvari:

- Brisanjem spremljenog izvještaja ništa se ne gubi. Možete ga ponovno kreirati i dobiti iste iznose jer su transakcije netaknute.
- Izvještaj za cijelu godinu možete postaviti već prvog dana godine. Svaki put kada ga otvorite, prikazuje godinu do tog trenutka.

Svaki iznos u izvještaju možete kliknuti da biste vidjeli transakcije koje stoje iza njega. Iz izvještaja možete odabrati `Print`, izraditi `PDF`, poslati ga pomoću `Email` ili odabrati `Copy to clipboard` pa ga zalijepiti u proračunsku tablicu.

## Opcije zajedničke većini izvještaja

| Opcija | Čemu služi |
|---|---|
| `Title`, `Description` | Zaglavlje izvještaja |
| Stupci | Jedno ili više razdoblja. Pogledajte u nastavku |
| `Accounting method` | `Accrual basis` ili `Cash basis`. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/) |
| `Rounding` | Zaokružuje iznose, primjerice na cijele jedinice ili tisuće |
| `Groups to collapse` | Prikazuje grupu konta kao jedan redak |
| `Show account codes` | Prikazuje šifre pokraj naziva konta |
| `Exclude zero balances` | Izostavlja prazna konta |
| `Footer` | Tekst na dnu |

## Usporedni stupci

Izvještaj može imati više stupaca. Svaki stupac ima svoje datume, a u nekim izvještajima i svoj odjel.

Kliknite `Add comparative column` da biste dodali stupac. Primjeri upotrebe:

| Želite | Stupci |
|---|---|
| Ovu godinu u usporedbi s prošlom | Dva stupca s datumima svake godine |
| Mjesec po mjesec | Dvanaest stupaca, po jedan za svaki mjesec |
| Podružnicu po podružnicu | Jedan stupac po [odjelu](/accountants/divisions-and-projects/), isti datumi |
| Tekuće i kumulativno | Jedan stupac za mjesec, jedan za godinu do danas |

## Račun dobiti i gubitka

Prihodi umanjeni za rashode u nekom razdoblju. Svaki stupac ima početni i završni datum (`From` i `To`), neobavezan naziv i neobavezan odjel.

Njegov izgled, uključujući međuzbrojeve poput bruto dobiti, proizlazi iz dijela vašeg [kontnog plana](/accountants/chart-of-accounts/) koji se odnosi na račun dobiti i gubitka.

Kako ga čitati:

| Redak | Pitanje na koje odgovara |
|---|---|
| Prodaja umanjena za trošak prodaje = bruto dobit | Prodajete li robu skuplje nego što vas je stajala? |
| Bruto dobit umanjena za troškove poslovanja | Pokriva li ta marža troškove vođenja tvrtke? |
| `Net profit (loss)` | Ono što ostaje |

`Profit and Loss Statement by Group` prikazuje pojedinosti jedne grupe, što je korisno kada je ta grupa u glavnom izvještaju sažeta.

## Bilanca

Imovina, obveze i kapital na određeni datum. Svaki stupac ima samo jedan datum, u polju `Date`.

`Layout` određuje raspored:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` uključuje svu dobit do datuma izvještaja. Ne postoji zaseban redak „dobit tekuće godine”: za tu raščlambu koristite Izvještaj o promjenama u kapitalu.

`Balance Sheet by Group` prikazuje pojedinosti jedne grupe.

## Izvještaj o novčanom toku

Objašnjava zašto se saldo banke promijenio tijekom razdoblja, u tri dijela:

| Dio | Uobičajeni sadržaj |
|---|---|
| Poslovne aktivnosti | Novac od kupaca, novac dobavljačima i zaposlenicima, porez |
| Investicijske aktivnosti | Kupnja i prodaja opreme i investicija |
| Financijske aktivnosti | Primljeni i otplaćeni zajmovi, uplate vlasnika i isplate vlasnicima |

Dolazi u dva oblika: `Direct method`, koji navodi primljeni i isplaćeni novac, i `Indirect method`, koji polazi od dobiti i usklađuje je za stavke koje nisu novac.

U koji dio ulazi promet nekog konta određuje se na samom kontu, u polju `Cash Flow Statement`. Grupe za ovaj izvještaj izrađuju se u `Settings` → `Cash Flow Statement Groups`.

## Izvještaj o promjenama u kapitalu

Za svaki konto kapitala u nekom razdoblju: stanje na početku, promjene, stanje na kraju. Za `Retained earnings` prikazuje dobit ili gubitak razdoblja kao zaseban redak. Ovdje vidite dobit godine odvojeno od dobiti ranijih godina.

## Probna bilanca i glavna knjiga

Pod naslovom `General Ledger`:

| Izvještaj | Prikazuje |
|---|---|
| `Trial Balance` | Svaki konto s njegovim dugovnim ili potražnim saldom. Zbroj dugovnih salda jednak je zbroju potražnih |
| `General Ledger Summary` | Za svaki konto: početno stanje, dugovni promet, potražni promet, završno stanje |
| `General Ledger Transactions` | Svako knjiženje, za sva konta ili za jedan |

To je ono što će tražiti računovođa ili revizor.

## Izvještaji iz iznosa koje već imate

Ponekad vam treba izvještaj za razdoblje koje nikad nije uneseno u Manager: banka traži prošlogodišnji račun dobiti i gubitka ili želite ranije godine kao usporedne stupce. Ako znate ukupne iznose, primjerice iz proračunske tablice, ne morate unositi svaku transakciju.

1. Kreirajte jednu temeljnicu s datumom posljednjeg dana razdoblja.
2. Svaki konto prihoda knjižite potražno za njegov ukupan iznos u razdoblju, a svaki konto rashoda dugovno za njegov ukupan iznos.
3. Temeljnicu uravnotežite preko konta `Retained earnings`: dugovno ako je razdoblje završilo s dobiti.
4. Kreirajte `Profit and Loss Statement` za to razdoblje. Ponovite za svako ranije razdoblje i dodajte ih kao usporedne stupce.

To ne utječe na bilancu jer je dobit ionako dio konta `Retained earnings`. Pogledajte [Temeljnice](/accountants/journal-entries/).

## Planovi i prognoze

Pod naslovom `Forecasts` na kartici `Reports` nalaze se dva izvještaja. Rade na različite načine.

### Plan

Plan je predviđanje za jedno razdoblje koje uspoređujete s onim što se doista dogodilo. Upisuje se u sam izvještaj.

1. Kliknite `Profit and Loss Statement (Actual vs Budget)`, zatim `New Report`.
2. Unesite početni i završni datum u polja `From` i `To`, odaberite opciju u polju `Accounting method` te `Division` ako je plan za jedan odjel.
3. Dodajte redak za svaki konto prihoda i rashoda koji planirate, s iznosom za razdoblje u polju `Amount`. Prihode unesite kao pozitivan broj, a rashode kao negativne brojeve.
4. Po želji označite `Exclude zero balances` i `Round decimals`. Kliknite `Create`.

Izvještaj prikazuje ostvarene i planirane iznose jedne pokraj drugih za to razdoblje. Jedan izvještaj sadrži jedan plan. Za plan po mjesecima kreirajte prvi, zatim ga za svaki sljedeći mjesec klonirajte pomoću `Clone` i promijenite datume i iznose.

Najprije izradite svoj [kontni plan](/accountants/chart-of-accounts/): planirati možete samo za konta koja postoje.

### Prognoza

Prognoza projicira prihode i rashode u budućnost na temelju početnog iznosa i stope rasta.

1. Otvorite `Settings` → `Forecasts` i kliknite `New Forecast`.
2. U polje `Date` unesite datum prvog iznosa prognoze, a u polju `Repeat` odaberite koliko se često ponavlja, od `Every day` do `Every year`, ili `Never` za jednokratan iznos.
3. Ako se ponavlja, unesite `Growth`: postotak za koji je svaki iznos veći od prethodnog. Za pad upišite negativan broj.
4. Dodajte redak za svaki konto s početnim iznosom u polju `Amount`. Prihodi su pozitivni, rashodi negativni.
5. Otvorite `Reports` → `Forecast Profit & Loss Statement` → `New Report` i dodajte stupac za svako razdoblje koje želite vidjeti. Ovaj se izvještaj pojavljuje kada imate prognozu.

::: example
Prognoza s datumom 1. travnja, `Every month`, `Growth` 5%, s prodajom od 10,000, daje 10,000 u travnju, 10,500 u svibnju i 11,025 u lipnju.
:::

Što treba znati:

- **Svaka prognoza ulazi u svaki izvještaj o prognozi.** Ne možete birati koje će prognoze izvještaj koristiti. Označite `Inactive` na prognozi da biste je izostavili.
- To možete iskoristiti. Izradite jednu prognozu za prihode koji rastu 5% i drugu za rashode koji rastu 2%, a izvještaj će ih spojiti.
- Uskladite `Repeat` sa stupcima koje namjeravate prikazati. Za mjesečne stupce unesite mjesečne iznose koji se ponavljaju `Every month`.

Kada ste zadovoljni prognozom, upišite njezine iznose u izvještaj o planu kako biste pratili ostvarene rezultate u odnosu na nju.

## Dijeljenje izvještaja

Dajte izvještajima jasne naslove i navedite razdoblje. Ako svaki mjesec šaljete isti komplet, zadržite po jedan spremljeni izvještaj svake vrste i klonirajte ga svaki mjesec.
