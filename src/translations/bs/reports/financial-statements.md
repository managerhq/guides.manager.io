---
title: "Finansijski izvještaji"
description: "Izradite bilans uspjeha, bilans stanja, izvještaj o novčanom toku i izvještaj o promjenama u kapitalu, s kolonama za poređenje."
sourceHash: "3a6493047119"
---
Finansijski izvještaji su izvještaji koje dajete vlasnicima, bankama i poreznim organima. Nalaze se na kartici `Reports` pod naslovom `Financial Statements`.

## Kako izvještaji rade u Manageru

Izvještaji se spremaju, kao i dokumenti.

1. Kliknite na naziv izvještaja. Vidjet ćete izvještaje te vrste koje ste ranije izradili.
2. Kliknite `New Report`.
3. Popunite obrazac i kliknite `Create`.

Izvještaj se iznova izračunava svaki put kada ga otvorite, pa uvijek odražava vaše trenutne podatke. Da napravite ovogodišnju verziju, otvorite prošlogodišnju, kliknite `Clone` i promijenite datume.

Manager sprema definiciju izvještaja: njegove datume, naslov, kolone i opcije. Iznose ne sprema. Iz toga slijede dvije stvari:

- Brisanjem spremljenog izvještaja ništa se ne gubi. Možete ga ponovo izraditi i dobiti iste iznose, jer transakcije ostaju netaknute.
- Izvještaj za cijelu godinu možete postaviti već prvog dana u godini. Svaki put kada ga otvorite, prikazuje godinu do tog trenutka.

Na svaki iznos u izvještaju možete kliknuti da vidite transakcije koje stoje iza njega. Izvještaj možete odštampati pomoću `Print`, napraviti `PDF`, poslati ga emailom pomoću `Email` ili ga pomoću `Copy to clipboard` zalijepiti u tabelu.

## Opcije zajedničke većini izvještaja

| Opcija | Čemu služi |
|---|---|
| `Title`, `Description` | Zaglavlje izvještaja |
| Kolone | Jedan ili više perioda. Pogledajte u nastavku |
| `Accounting method` | `Accrual basis` ili `Cash basis` (gotovinska osnova). Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/) |
| `Rounding` | Zaokružuje iznose, na primjer na cijele jedinice ili hiljade |
| `Groups to collapse` | Prikazuje grupu konta kao jedan red |
| `Show account codes` | Prikazuje šifre pored naziva konta |
| `Exclude zero balances` | Izostavlja prazna konta |
| `Footer` | Tekst na dnu |

## Kolone za poređenje

Izvještaj može imati više kolona. Svaka kolona ima svoje datume, a u nekim izvještajima i svoju diviziju.

Kliknite `Add comparative column` da dodate kolonu. Primjeri upotrebe:

| Želite | Kolone |
|---|---|
| Ovu godinu u poređenju s prošlom | Dvije kolone s datumima svake godine |
| Mjesec po mjesec | Dvanaest kolona, po jedna za svaki mjesec |
| Poslovnicu po poslovnicu | Po jedna kolona za svaku [diviziju](/accountants/divisions-and-projects/), isti datumi |
| Tekući i kumulativni iznos | Jedna kolona za mjesec, jedna za godinu do danas |

## Bilans uspjeha

Prihodi umanjeni za rashode u nekom periodu. Svaka kolona ima datume `From` i `To` (do), naziv po želji i diviziju po želji.

Njegov izgled, uključujući međuzbirove kao što je bruto dobit, proizlazi iz dijela vašeg [kontnog plana](/accountants/chart-of-accounts/) koji se odnosi na bilans uspjeha.

Kako ga čitati:

| Red | Pitanje na koje odgovara |
|---|---|
| Prodaja umanjena za trošak prodaje = bruto dobit | Prodajete li skuplje nego što vas roba košta? |
| Bruto dobit umanjena za poslovne rashode | Pokriva li ta marža troškove vođenja poslovanja? |
| `Net profit (loss)` | Ono što ostaje |

`Profit and Loss Statement by Group` prikazuje detalje jedne grupe, što je korisno kada je ta grupa u glavnom izvještaju sažeta.

## Bilans stanja

Imovina, obaveze i kapital na određeni datum. Svaka kolona ima samo jedan datum, `Date`.

`Layout` određuje raspored:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` uključuje svu dobit do datuma izvještaja. Ne postoji zaseban red „dobit tekuće godine“: za tu raščlambu koristite Izvještaj o promjenama u kapitalu.

`Balance Sheet by Group` prikazuje detalje jedne grupe.

## Izvještaj o novčanom toku

Objašnjava zašto se saldo u banci promijenio tokom nekog perioda, u tri dijela:

| Dio | Tipičan sadržaj |
|---|---|
| Poslovne aktivnosti | Novac od kupaca, novac dobavljačima i zaposlenima, porez |
| Investicijske aktivnosti | Kupovina i prodaja opreme i investicija |
| Finansijske aktivnosti | Primljeni i otplaćeni krediti, ulozi i povlačenja vlasnika |

Postoji u dva oblika: `Direct method`, koji navodi primljenu i isplaćenu gotovinu, i `Indirect method`, koji polazi od dobiti i koriguje je za stavke koje nisu gotovina.

U koji dio spadaju promjene na nekom kontu, postavlja se na samom kontu, u polju `Cash Flow Statement` (tako Manager naziva ovaj izvještaj). Grupe za ovaj izvještaj prave se u `Settings` → `Cash Flow Statement Groups`.

## Izvještaj o promjenama u kapitalu

Za svaki konto kapitala u nekom periodu: saldo na početku, promjene, saldo na kraju. Za `Retained earnings` prikazuje dobit ili gubitak perioda kao zaseban red. Tu vidite dobit tekuće godine odvojeno od dobiti ranijih godina.

## Probni bilans i glavna knjiga

Pod naslovom `General Ledger`:

| Izvještaj | Prikazuje |
|---|---|
| `Trial Balance` | Svaki konto s njegovim dugovnim ili potražnim saldom. Ukupan dugovni saldo jednak je ukupnom potražnom |
| `General Ledger Summary` | Za svaki konto: početno stanje, dugovni promet, potražni promet, završno stanje |
| `General Ledger Transactions` | Svako knjiženje, za sva konta ili za jedan |

To je ono što će tražiti računovođa ili revizor.

## Izvještaji iz iznosa koje već imate

Ponekad vam treba izvještaj za period koji nikada nije unesen u Manager: banka traži prošlogodišnji bilans uspjeha ili želite ranije godine kao kolone za poređenje. Ako znate ukupne iznose, na primjer iz tabele, ne morate unositi svaku transakciju.

1. Izradite jedan unos u dnevnik s datumom posljednjeg dana perioda.
2. Svaki konto prihoda knjižite na potražnu stranu s njegovim ukupnim iznosom za period, a svaki konto rashoda na dugovnu stranu s njegovim ukupnim iznosom.
3. Uravnotežite unos preko konta `Retained earnings`: na dugovnoj strani ako je u periodu ostvarena dobit.
4. Izradite `Profit and Loss Statement` za taj period. Ponovite za svaki raniji period i dodajte ih kao kolone za poređenje.

Na bilans stanja to ne utiče, jer je dobit ionako dio konta `Retained earnings`. Pogledajte [Unosi u dnevnik](/accountants/journal-entries/).

## Budžeti i prognoze

Pod naslovom `Forecasts` na kartici `Reports` nalaze se dva izvještaja. Rade na različite načine.

### Budžet

Budžet je plan za jedan period koji upoređujete s onim što se stvarno dogodilo. Upisuje se u sam izvještaj.

1. Kliknite `Profit and Loss Statement (Actual vs Budget)`, a zatim `New Report`.
2. Unesite `From` i `To`, odaberite `Accounting method` te `Division` ako je budžet za jednu diviziju.
3. Dodajte red za svaki konto prihoda i rashoda za koji pravite budžet, s njegovim iznosom za period u polju `Amount`. Prihode unesite kao pozitivan broj, a rashode kao negativne brojeve.
4. Po želji označite `Exclude zero balances` i `Round decimals`. Kliknite `Create`.

Izvještaj prikazuje stvarne i budžetirane iznose jedne pored drugih za taj period. Jedan izvještaj sadrži jedan budžet. Za budžet po mjesecima izradite prvi, a zatim ga za svaki naredni mjesec klonirajte pomoću `Clone` i promijenite datume i iznose.

Prvo sastavite svoj [kontni plan](/accountants/chart-of-accounts/): budžet možete praviti samo za konta koja postoje.

### Prognoza

Prognoza projektuje prihode i rashode u budućnost na osnovu početnog iznosa i stope rasta.

1. Idite na `Settings` → `Forecasts` i kliknite `New Forecast`.
2. U polje `Date` unesite datum prvog prognoziranog iznosa, a u polju `Repeat` odaberite koliko se često ponavlja, od `Every day` do `Every year`, ili `Never` za jednokratan iznos.
3. Ako se ponavlja, unesite `Growth`: procenat za koji je svaki iznos veći od prethodnog. Za pad upišite negativan broj.
4. Dodajte red za svaki konto s njegovim početnim iznosom u polju `Amount`. Prihodi su pozitivni, rashodi negativni.
5. Idite na `Reports` → `Forecast Profit & Loss Statement` → `New Report` i dodajte kolonu za svaki period koji želite vidjeti. Ovaj izvještaj se pojavljuje kada imate prognozu.

::: example
Prognoza s datumom 1. april, `Every month`, `Growth` 5%, s prodajom od 10,000, daje 10,000 u aprilu, 10,500 u maju i 11,025 u junu.
:::

Šta treba znati:

- **Svaka prognoza ulazi u svaki izvještaj o prognozi.** Ne možete birati koje će prognoze izvještaj koristiti. Označite `Inactive` na prognozi da je izostavite.
- To možete iskoristiti. Napravite jednu prognozu za prihode koji rastu 5% i drugu za rashode koji rastu 2%, a izvještaj će ih spojiti.
- Uskladite `Repeat` s kolonama koje namjeravate prikazati u izvještaju. Za mjesečne kolone unesite mjesečne iznose koji se ponavljaju `Every month`.

Kada ste zadovoljni prognozom, upišite njene iznose u izvještaj o budžetu da biste pratili stvarne rezultate u odnosu na nju.

## Dijeljenje izvještaja

Dajte izvještajima jasne naslove i navedite period. Ako svakog mjeseca šaljete isti paket, držite po jedan spremljeni izvještaj svake vrste i klonirajte ga svakog mjeseca.
