---
title: "Finansijski izveštaji"
description: "Napravite bilans uspeha, bilans stanja, izveštaj o novčanom toku i izveštaj o promenama na kapitalu, sa uporednim kolonama."
sourceHash: "3a6493047119"
---
Finansijski izveštaji su izveštaji koje dajete vlasnicima, bankama i poreskim organima. Nalaze se na tabu `Reports`, pod naslovom `Financial Statements`.

## Kako izveštaji rade u Manageru

Izveštaji se čuvaju, kao i dokumenti.

1. Kliknite na naziv izveštaja. Videćete izveštaje te vrste koje ste ranije napravili.
2. Kliknite na `New Report`.
3. Popunite obrazac i kliknite na `Create`.

Izveštaj se izračunava iznova svaki put kada ga otvorite, pa uvek odražava vaše trenutne podatke. Da biste napravili ovogodišnju verziju, otvorite prošlogodišnju, kliknite na `Clone` i promenite datume.

Manager čuva definiciju izveštaja: datume, naslov, kolone i opcije. Iznose ne čuva. Iz toga slede dve stvari:

- Brisanjem sačuvanog izveštaja ne gubite ništa. Možete ponovo da ga napravite i dobićete iste iznose, jer transakcije ostaju netaknute.
- Izveštaj za celu godinu možete da podesite već prvog dana godine. Svaki put kada ga otvorite, prikazuje godinu do tog trenutka.

Na svaki iznos u izveštaju možete da kliknete da biste videli transakcije iza njega. Iz izveštaja možete da izaberete `Print`, da napravite `PDF`, da ga pošaljete pomoću `Email` ili da izaberete `Copy to clipboard` i nalepite ga u program za tabele.

## Opcije zajedničke većini izveštaja

| Opcija | Čemu služi |
|---|---|
| `Title`, `Description` | Zaglavlje izveštaja |
| Kolone | Jedan ili više perioda. Pogledajte u nastavku |
| `Accounting method` | `Accrual basis` (obračunska osnova) ili `Cash basis` (gotovinska osnova). Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/) |
| `Rounding` | Zaokružuje iznose, na primer na cele jedinice ili hiljade |
| `Groups to collapse` | Prikazuje grupu konta kao jedan red |
| `Show account codes` | Prikazuje šifre pored naziva konta |
| `Exclude zero balances` | Izostavlja prazna konta |
| `Footer` | Tekst na dnu |

## Uporedne kolone

Izveštaj može da ima više kolona. Svaka kolona ima svoje datume, a u nekim izveštajima i svoj ogranak.

Kliknite na `Add comparative column` da biste dodali kolonu. Primene:

| Želite | Kolone |
|---|---|
| Ovu godinu u poređenju sa prošlom | Dve kolone sa datumima svake godine |
| Mesec po mesec | Dvanaest kolona, po jedna za svaki mesec |
| Poslovnicu po poslovnicu | Po jedna kolona za svaki [ogranak](/accountants/divisions-and-projects/), isti datumi |
| Tekući period i kumulativ | Jedna kolona za mesec, jedna za godinu do tog datuma |

## Bilans Uspeha

Prihodi umanjeni za troškove za jedan period. Svaka kolona ima datume `From` i `To` (početni i krajnji datum; krajnji je na ekranu označen sa „Za“), opcioni naziv i opcioni ogranak.

Njegov raspored, uključujući međuzbirove kao što je bruto dobit, potiče iz dela vašeg [kontnog okvira](/accountants/chart-of-accounts/) koji se odnosi na bilans uspeha.

Kako se čita:

| Red | Pitanje na koje odgovara |
|---|---|
| Prodaja umanjena za nabavnu vrednost prodate robe = bruto dobit | Da li prodajete po ceni višoj od one koju vas roba košta? |
| Bruto dobit umanjena za poslovne troškove | Da li ta marža pokriva troškove vođenja posla? |
| `Net profit (loss)` | Ono što ostane |

Izveštaj `Profit and Loss Statement by Group` prikazuje detalje jedne grupe, što je korisno kada je u glavnom izveštaju ta grupa skupljena u jedan red.

## Bilans Stanja

Imovina, obaveze i kapital na određeni datum. Svaka kolona ima samo jedno polje `Date`.

Opcija `Layout` određuje raspored:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

Konto `Retained earnings` uključuje svu dobit do datuma izveštaja. Ne postoji zaseban red „dobit tekuće godine“: za takvu podelu koristite Izveštaj o Promenama na Kapitalu.

Izveštaj `Balance Sheet by Group` prikazuje detalje jedne grupe.

## Izveštaj o Novčanom Toku

Objašnjava zašto se stanje na računima u banci promenilo tokom perioda, u tri odeljka:

| Odeljak | Tipičan sadržaj |
|---|---|
| Poslovne aktivnosti | Novac od kupaca, novac dobavljačima i zaposlenima, porez |
| Investicione aktivnosti | Kupovina i prodaja opreme i investicija |
| Finansijske aktivnosti | Primljeni i otplaćeni krediti, ulozi i lična podizanja vlasnika |

Postoji u dva oblika: `Direct method`, gde se navode primljeni i isplaćeni novac, i `Indirect method`, gde se polazi od dobiti i ona se koriguje za stavke koje nisu novac.

U koji odeljak ulazi promet nekog konta, podešava se na samom kontu, u polju `Cash Flow Statement`. Grupe za ovaj izveštaj prave se u `Settings` → `Cash Flow Statement Groups`.

## Izveštaj o Promenama na Kapitalu

Za svaki račun kapitala tokom perioda: stanje na početku, promene, stanje na kraju. Za konto `Retained earnings` prikazuje dobit ili gubitak perioda kao zaseban red. Ovde vidite dobit tekuće godine odvojeno od dobiti ranijih godina.

## Probni Bilans i glavna knjiga

Pod naslovom `General Ledger`:

| Izveštaj | Prikazuje |
|---|---|
| `Trial Balance` | Svaki konto sa njegovim dugovnim ili potražnim saldom. Zbir dugovnih salda jednak je zbiru potražnih |
| `General Ledger Summary` | Za svaki konto: početno stanje, dugovni promet, potražni promet, krajnje stanje |
| `General Ledger Transactions` | Svako knjiženje, za sva konta ili za jedan |

To je ono što će računovođa ili revizor tražiti.

## Izveštaji na osnovu iznosa koje već imate

Ponekad vam treba izveštaj za period koji nikada nije unet u Manager: banka traži prošlogodišnji bilans uspeha ili želite ranije godine kao uporedne kolone. Ako znate zbirove, na primer iz neke tabele, ne morate da unosite svaku transakciju.

1. Napravite jedan nalog za knjiženje sa datumom poslednjeg dana perioda.
2. Odobrite svaki konto prihoda njegovim zbirom za period, a zadužite svaki konto troškova njegovim zbirom.
3. Uravnotežite nalog preko konta `Retained earnings`: na dugovnoj strani ako je period završen sa dobiti.
4. Napravite izveštaj `Profit and Loss Statement` za taj period. Ponovite to za svaki raniji period i dodajte ih kao uporedne kolone.

Na bilans stanja to ne utiče, jer je dobit ionako deo konta `Retained earnings`. Pogledajte [Nalozi za knjiženje](/accountants/journal-entries/).

## Budžeti i prognoze

Pod naslovom `Forecasts` na tabu `Reports` nalaze se dva izveštaja. Oni rade na različite načine.

### Budžet

Budžet je plan za jedan period koji poredite sa onim što se zaista dogodilo. Unosi se u sam izveštaj.

1. Kliknite na `Profit and Loss Statement (Actual vs Budget)`, a zatim na `New Report`.
2. Unesite `From` i `To`, izaberite `Accounting method` i, ako je budžet namenjen jednom ogranku, `Division`.
3. Dodajte red za svaki konto prihoda i troškova za koji pravite budžet, sa njegovim iznosom za period u polju `Amount`. Prihode unesite kao pozitivan broj, a troškove kao negativne brojeve.
4. Po želji označite `Exclude zero balances` i `Round decimals`. Kliknite na `Create`.

Izveštaj prikazuje ostvarene i budžetirane iznose jedne pored drugih za taj period. Jedan izveštaj sadrži jedan budžet. Za budžet po mesecima napravite prvi, zatim za svaki sledeći mesec kliknite na `Clone` i promenite datume i iznose.

Najpre uredite svoj [kontni okvir](/accountants/chart-of-accounts/): budžet možete da pravite samo za konta koja postoje.

### Prognoza

Prognoza projektuje prihode i troškove u budućnost na osnovu početnog iznosa i stope rasta.

1. Idite na `Settings` → `Forecasts` i kliknite na `New Forecast`.
2. U polje `Date` unesite datum prvog prognoziranog iznosa, a u polju `Repeat` izaberite koliko često se ponavlja, od `Every day` do `Every year`, ili `Never` za jednokratan iznos.
3. Ako se ponavlja, unesite `Growth`: procenat za koji je svaki iznos veći od prethodnog. Za pad unesite negativan broj.
4. Dodajte red za svaki konto sa njegovim početnim iznosom u polju `Amount`. Prihodi su pozitivni, troškovi negativni.
5. Idite na `Reports` → `Forecast Profit & Loss Statement` → `New Report` i dodajte kolonu za svaki period koji želite da vidite. Ovaj izveštaj se pojavljuje kada imate bar jednu prognozu.

::: example
Prognoza sa datumom 1. april, `Every month`, `Growth` 5%, sa prodajom od 10,000, daje 10,000 u aprilu, 10,500 u maju i 11,025 u junu.
:::

Šta treba znati:

- **Svaka prognoza ulazi u svaki izveštaj o prognozi.** Ne možete da birate koje će prognoze izveštaj koristiti. Označite `Inactive` na prognozi da biste je izostavili.
- To možete da iskoristite. Napravite jednu prognozu za prihode koji rastu 5% i drugu za troškove koji rastu 2%, a izveštaj će ih spojiti.
- Uskladite `Repeat` sa kolonama koje nameravate da prikažete. Za mesečne kolone unesite mesečne iznose koji se ponavljaju `Every month`.

Kada ste zadovoljni prognozom, ukucajte njene iznose u izveštaj o budžetu da biste pratili ostvarene rezultate u odnosu na nju.

## Deljenje izveštaja

Dajte izveštajima jasne naslove i navedite period. Ako svakog meseca šaljete isti komplet, čuvajte po jedan sačuvani izveštaj svake vrste i kopirajte ga svakog meseca.
