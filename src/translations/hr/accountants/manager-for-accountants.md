---
title: "Manager za računovođe"
description: "Po čemu se Manager razlikuje ako već poznajete dvojno knjigovodstvo. Glavna knjiga, sintetička konta, kraj godine i ono što će vas iznenaditi."
sourceHash: "4dc3ee6ed1d7"
---
Ako ste već radili s drugim računovodstvenim programima, većina Managera bit će vam poznata. Nekoliko je stvari ipak riješeno toliko drukčije da ih vrijedi znati prije nego što počnete. Ova ih stranica nabraja i upućuje na pojedinosti.

## Glavna knjiga se izvodi, ne pohranjuje

Manager pohranjuje dokumente: uplatnice, isplatnice, račune, obračunske liste, temeljnice. Knjiženja u glavnoj knjizi ne pohranjuje. Glavna knjiga nastaje iz dokumenata svaki put kad zatreba neki iznos.

Posljedice:

- **Nema koraka knjiženja, nema paketa, nema neproknjiženog stanja.** Spremljeni dokument je u glavnoj knjizi.
- **Izmjene ponovno knjiže prošlost.** Promjena starog računa, konta vezanog uz artikl, sintetičkog konta kupca ili postotka porezne stope mijenja glavnu knjigu za svaku zahvaćenu transakciju, na izvorne datume.
- **Brisanje ne ostavlja storno knjiženje.** Revizijski trag je zaslon `History`, koji bilježi svako kreiranje, izmjenu i brisanje s vrijednostima prije i poslije, a ne lanac storna.
- **Za cjelovitost razdoblja odgovarate vi.** Kad za neko razdoblje predate izvještaje, postavite [datum zaključavanja](/accountants/lock-date/).

## Nema zaključnih knjiženja na kraju godine

Konta računa dobiti i gubitka nikad se ne zatvaraju prijenosom na kapital. Svako knjiženje na konto računa dobiti i gubitka u istom se trenutku uračunava u konto `Retained earnings` u bilanci. Bilanca na bilo koji datum zato prikazuje zadržanu dobit zajedno s rezultatom do tog datuma i uvijek je u ravnoteži.

Račun dobiti i gubitka jednostavno zbraja konta prihoda i rashoda između dva datuma. Nova godina kreće od nule zato što odaberete nove datume. Pogledajte [Kraj godine](/accountants/year-end/).

## Analitičke evidencije automatski su sintetička konta

Kupci, dobavljači, bankovni računi, zaposlenici, artikli, osnovna sredstva, investicije, kapitalni računi i takozvana analitička konta vode se kao analitičke evidencije. Svaka se zbraja u sintetički konto koji Manager kreira kad se doda prvi zapis: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` i tako dalje.

- Na sintetički konto ne možete knjižiti a da ne navedete potkonto. Redak na kontu `Accounts receivable` traži kupca. Ako potkonto nedostaje, iznos odlazi na konto `Suspense`.
- Analitička evidencija uvijek se slaže sa svojim sintetičkim kontom jer su to isti podaci.
- Možete kreirati dodatna sintetička konta i dodijeliti im pojedine kupce, bankovne račune ili sredstva, na primjer da biste kreditnu karticu prikazali kao obvezu. Pogledajte [Sintetička konta](/accountants/control-accounts/).

## Kontni plan na početku je gotovo prazan

Nema predloška kontnog plana ni polja „vrsta konta”. Narav konta određuje mjesto na koje ga stavite: na strani bilance pod naslov `Assets`, `Liabilities` ili `Equity`, ili na strani računa dobiti i gubitka u grupu prihoda ili troškova. Izgled računa dobiti i gubitka slažete sami, pomoću grupa i međuzbrojeva. Pogledajte [Kontni plan](/accountants/chart-of-accounts/).

Šifre konta nisu obavezne.

## Prijelazni konto umjesto poruka o pogrešci

Manager će nepotpun dokument radije spremiti i označiti nego odbiti spremanje. Redak bez konta, neuravnotežena temeljnica ili nekategorizirana stavka uvezenog bankovnog izvoda knjiže neobjašnjeni iznos na konto `Suspense`, koji se na kartici `Summary` pojavljuje samo kad ima saldo. Pogledajte [Prijelazni konto](/accountants/suspense/).

## Knjige po nastanku događaja, novčana osnova na zahtjev

Knjige se uvijek vode po načelu nastanka događaja (obračunska osnova). Novčana osnova mogućnost je izvještavanja (`Accounting method`) na financijskim izvještajima i poreznim izvještajima, a izračunava se u hodu tako da se svaki račun priznaje razmjerno plaćenom iznosu. Jedne knjige daju oba pogleda. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/).

## Uplate se raspoređuju automatski, osim ako odredite drukčije

Uplatnica knjižena na konto `Accounts receivable` za nekog kupca, bez odabranog računa, raspoređuje se na račune tog kupca počevši od najranijeg datuma dospijeća. Isto vrijedi za dobavljače. Da to promijenite, odaberite račun u retku. Pogledajte [Naplata](/sales/getting-paid/).

## Strana valuta revalorizira se u izvještajima, nikad knjiženjem

Salda u stranoj valuti (bankovni računi, kupci, dobavljači, zaposlenici, analitička konta) preračunavaju se po posljednjem tečaju na datum izvještaja ili prije njega, svaki put kad se izvještaj izradi. Razlika odlazi na konto `Foreign exchange gains (losses)`. Temeljnicu za revalorizaciju nikad ne knjižite. Ostvareni i neostvareni iznosi u računu dobiti i gubitka nisu razdvojeni; ostvareni dio daje poseban izvještaj. Pogledajte [Tečajni dobici i gubici](/currencies/gains-and-losses/).

## Zalihe: stalno praćenje, uz obračun troška koji pokrećete sami

Zalihe se prate stalno, svakom transakcijom. Nabave terete konto `Inventory on hand`. Prodaje knjiže trošak prodaje na datum računa prema jediničnom trošku koji vrijedi na taj datum. Ti se jedinični troškovi ne održavaju automatski: pokrećete `Inventory Cost Correction`, koji iz povijesti transakcija izračunava pomični ponderirani prosjek i ažurira ih. Dok to ne učinite, prodaje artikla bez jediničnog troška knjiže trošak nula. Pogledajte [Obračun troška zaliha](/inventory/costing/).

Količine se prate u dvije dimenzije, vlasništvu i fizičkoj lokaciji, tako da se vidi roba koja je fakturirana, a nije isporučena. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Amortizacija se unosi, ne planira se

Nema automatskog obračuna amortizacije. Izvještaj u obliku radnog lista izračunava iznose degresivnom metodom i može za vas kreirati unos; sve ostalo unosite u iznosu. Pogledajte [Osnovna sredstva i amortizacija](/assets/fixed-assets/).

## Početna stanja nemaju datum

Početna stanja unose se pod `Settings` → `Starting Balances`. Nalaze se ispred svake datirane transakcije i svako od njih ima protustavku na kontu `Retained earnings`, pa nema početne temeljnice koju bi trebalo uravnotežiti. Potraživanja i obveze unose se kao pojedinačni neplaćeni računi. Pogledajte [Početna stanja](/accountants/starting-balances/).

## Rad s klijentima

- Klijent koji koristi izdanje za stolna računala može vam poslati datoteku sigurnosne kopije. Vi je uvezete, radite i pošaljete sigurnosnu kopiju natrag. Podatke u isto vrijeme smije unositi samo jedno od vas.
- U poslužiteljskom izdanju ili izdanju u oblaku klijent vas dodaje kao korisnika. Pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).
- Skupne izmjene rade se tako da se popis kopira u proračunsku tablicu, uredi i zalijepi natrag. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).

## Brzi pregled

| Želite | Idite na |
|---|---|
| Vidjeti probnu bilancu | `Reports` → `Trial Balance` |
| Vidjeti glavnu knjigu za jedan konto | Kliknite njegov saldo na kartici `Summary` ili `Reports` → `General Ledger Transactions` |
| Proknjižiti ispravak | `Journal Entries` |
| Vidjeti što neki dokument knjiži | [Što knjiži svaka transakcija](/reference/postings/) |
| Zaključati razdoblje | `Settings` → `Lock Date` |
| Vidjeti tko je što promijenio | `History`, gore desno unutar poslovanja |
