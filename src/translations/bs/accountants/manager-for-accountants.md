---
title: "Manager za računovođe"
description: "Po čemu se Manager razlikuje ako već poznajete dvojno knjigovodstvo. Glavna knjiga, kontrolni računi, kraj godine i stvari koje će vas iznenaditi."
sourceHash: "4dc3ee6ed1d7"
---
Ako ste koristili druge računovodstvene programe, veći dio Managera bit će vam poznat. Nekoliko rješenja ipak je dovoljno drugačije da ih vrijedi upoznati prije nego što počnete. Ova stranica ih nabraja i upućuje na detalje.

## Glavna knjiga se izvodi, ne čuva se

Manager čuva dokumente: priznanice, isplate, fakture, platne liste, unose u dnevnik. Ne čuva knjiženja u glavnoj knjizi. Glavna knjiga se stvara iz dokumenata svaki put kada je neki iznos potreban.

Posljedice:

- **Nema koraka knjiženja, nema paketa, nema neproknjiženog stanja.** Sačuvan dokument je u glavnoj knjizi.
- **Izmjene ponovo knjiže prošlost.** Promjena stare fakture, konta na koji je vezan artikal zalihe, kontrolnog računa kupca ili stope neke šifre poreza mijenja glavnu knjigu za svaku transakciju na koju utiče, i to na izvorne datume.
- **Brisanje ne ostavlja storno knjiženje.** Revizorski trag je ekran `History`, koji bilježi svako kreiranje, izmjenu i brisanje s vrijednostima prije i poslije, a ne niz storno knjiženja.
- **Cjelovitost perioda je vaša briga.** Koristite [datum zaključavanja](/accountants/lock-date/) čim se o periodu izvijesti.

## Nema zaključka godine

Konta bilansa uspjeha nikada se ne zaključuju u korist kapitala. Svako knjiženje na konto bilansa uspjeha istog se trenutka računa i u konto `Retained earnings` u bilansu stanja. Bilans stanja na bilo koji datum zato prikazuje zadržanu dobit zajedno s rezultatom do tog datuma i uvijek je u ravnoteži.

Bilans uspjeha jednostavno sabira konta prihoda i rashoda između dva datuma. Nova godina počinje od nule zato što odaberete nove datume. Pogledajte [Kraj godine](/accountants/year-end/).

## Pomoćne knjige su kontrolni računi, automatski

Kupci, dobavljači, bankovni računi, zaposlenici, artikli na zalihi, stalna sredstva, investicije, konta kapitala i posebni računi su pomoćne knjige. Svaka se zbraja u kontrolni račun koji Manager kreira kada se doda prvi zapis: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` i tako dalje.

- Na kontrolni račun ne možete knjižiti a da ne navedete analitički konto. Red na kontu `Accounts receivable` traži kupca. Ako analitički konto nedostaje, iznos odlazi na konto `Suspense`.
- Pomoćna knjiga se uvijek slaže sa svojim kontrolnim računom, jer su to isti podaci.
- Možete kreirati dodatne kontrolne račune i dodijeliti im pojedine kupce, bankovne račune ili sredstva, na primjer da biste kreditnu karticu prikazali kao obavezu. Pogledajte [Kontrolni računi](/accountants/control-accounts/).

## Kontni plan je na početku gotovo prazan

Nema gotovog kontnog plana ni polja „vrsta“ konta. Priroda konta proizlazi iz mjesta na koje ga stavite: na strani bilansa stanja pod `Assets`, `Liabilities` ili `Equity`, ili na strani bilansa uspjeha u grupu prihoda ili rashoda. Izgled bilansa uspjeha gradite sami, pomoću grupa i međuzbirova. Pogledajte [Kontni plan](/accountants/chart-of-accounts/).

Šifre konta nisu obavezne.

## Prolazni konto umjesto grešaka pri provjeri

Manager radije sačuva nepotpun dokument i označi ga nego da odbije čuvanje. Red bez konta, neuravnotežen unos u dnevnik ili nekategorisan uvoz iz banke knjiži neobjašnjeni iznos na prolazni konto `Suspense`, koji se na kartici `Summary` pojavljuje samo kada ima saldo. Pogledajte [Prolazni konto](/accountants/suspense/).

## Knjige po obračunskoj osnovi, gotovinska osnova na zahtjev

Knjige se uvijek vode po obračunskoj osnovi. Gotovinska osnova je opcija izvještavanja (`Accounting method`) u finansijskim i poreznim izvještajima, a izračunava se u hodu tako što se svaka faktura priznaje srazmjerno plaćenom iznosu. Jedne knjige daju oba pogleda. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/).

## Plaćanja se raspoređuju automatski, osim ako odredite drugačije

Priznanica proknjižena na konto `Accounts receivable` za nekog kupca, bez odabrane fakture, primjenjuje se na fakture tog kupca počevši od najranijeg datuma dospijeća. Isto vrijedi za dobavljače. Da biste to promijenili, odaberite fakturu u redu. Pogledajte [Naplata](/sales/getting-paid/).

## Strana valuta se preračunava u izvještajima, nikada unosom

Salda u stranoj valuti (bankovni računi, kupci, dobavljači, zaposlenici, posebni računi) preračunavaju se po posljednjem kursu na datum izvještaja ili prije njega, svaki put kada se izvještaj pokrene. Razlika odlazi na konto `Foreign exchange gains (losses)`. Nikada ne knjižite unos u dnevnik za preračunavanje. Realizovani i nerealizovani iznosi nisu razdvojeni u bilansu uspjeha; realizovani dio daje poseban izvještaj. Pogledajte [Kursni dobici i gubici](/currencies/gains-and-losses/).

## Zalihe: stalno praćenje, uz korak obračuna troškova koji sami pokrećete

Zalihe se prate stalno. Nabavke duguju konto `Inventory on hand`. Prodaje knjiže trošak prodaje na datum fakture po cijeni po jedinici koja vrijedi na taj datum. Te cijene po jedinici ne održavaju se automatski: pokrećete `Inventory Cost Correction`, koja iz historije transakcija izračunava pomični ponderisani prosjek i ažurira ih. Dok to ne uradite, prodaje artikla bez cijene po jedinici knjiže trošak nula. Pogledajte [Obračun troška zaliha](/inventory/costing/).

Količine se prate u dvije dimenzije, vlasništvu i fizičkoj lokaciji, tako da se vidi roba koja je fakturisana, a nije isporučena. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Amortizacija se unosi, ne obračunava se po rasporedu

Nema automatskog obračuna amortizacije. Radni izvještaj izračunava iznose degresivnom metodom i može kreirati unos umjesto vas; sve ostalo unosite kao iznos. Pogledajte [Stalna sredstva i amortizacija](/assets/fixed-assets/).

## Početna stanja nemaju datum

Početna stanja unose se pod `Settings` → `Starting Balances`. Nalaze se ispred svake datirane transakcije i svako ima protustavku na kontu `Retained earnings`, pa nema početnog unosa u dnevnik koji treba uravnotežiti. Potraživanja i obaveze unose se kao pojedinačne neplaćene fakture. Pogledajte [Početna stanja](/accountants/starting-balances/).

## Rad s klijentima

- Klijent koji koristi desktop izdanje može vam poslati datoteku sigurnosne kopije. Uvezete je, radite i pošaljete sigurnosnu kopiju nazad. Podatke u isto vrijeme treba unositi samo jedno od vas.
- U serverskom ili cloud izdanju klijent vas dodaje kao korisnika. Pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).
- Skupne izmjene rade se tako što se lista kopira u tabelarni program, uredi i zalijepi nazad. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).

## Kratki pregled

| Želite | Idite na |
|---|---|
| Vidjeti probni bilans | `Reports` → `Trial Balance` |
| Vidjeti glavnu knjigu za jedan konto | Kliknite njegov saldo na kartici `Summary`, ili `Reports` → `General Ledger Transactions` |
| Proknjižiti korekciju | `Journal Entries` |
| Vidjeti šta neki dokument knjiži | [Šta knjiži svaka transakcija](/reference/postings/) |
| Zaključati period | `Settings` → `Lock Date` |
| Vidjeti ko je šta promijenio | `History`, gore desno unutar poslovanja |
