---
title: "Manager za računovođe"
description: "Po čemu se Manager razlikuje ako već poznajete dvojno knjigovodstvo. Glavna knjiga, kontrolni računi, kraj godine i stvari koje će vas iznenaditi."
sourceHash: "4dc3ee6ed1d7"
---
Ako ste koristili druge računovodstvene programe, veći deo Managera biće vam poznat. Nekoliko rešenja ipak je toliko drugačije da ih vredi upoznati pre nego što počnete. Ova stranica ih nabraja i upućuje na detaljnija objašnjenja.

## Glavna knjiga se izvodi, ne čuva se

Manager čuva dokumente: uplate, isplate, fakture, platne liste, naloge za knjiženje. Ne čuva stavke glavne knjige. Glavna knjiga se formira iz dokumenata svaki put kada je potreban neki iznos.

Posledice:

- **Nema koraka knjiženja, nema paketa, nema neproknjiženog stanja.** Sačuvan dokument je u glavnoj knjizi.
- **Izmene ponovo knjiže istoriju.** Izmena stare fakture, konta vezanog za stavku zaliha, kontrolnog računa kupca ili stope poreske šifre menja glavnu knjigu za svaku transakciju na koju se odnosi, i to na izvorne datume.
- **Brisanje ne ostavlja storno stavku.** Revizorski trag je ekran `History`, koji beleži svako kreiranje, izmenu i brisanje, sa vrednostima pre i posle, a ne lanac storniranja.
- **Integritet perioda je vaša odgovornost.** Kada za neki period podnesete izveštaje, upotrebite [datum zatvaranja](/accountants/lock-date/).

## Nema zaključka godine

Konta bilansa uspeha nikada se ne zaključuju na kapital. Svako knjiženje na konto bilansa uspeha u istom trenutku se uračunava u konto `Retained earnings` u bilansu stanja. Bilans stanja na bilo koji datum zato prikazuje zadržanu dobit zajedno sa rezultatom do tog datuma i uvek je u ravnoteži.

Bilans uspeha jednostavno sabira konta prihoda i troškova između dva datuma. Nova godina počinje od nule zato što izaberete nove datume. Pogledajte [Kraj godine](/accountants/year-end/).

## Pomoćne knjige su kontrolni računi, automatski

Kupci, dobavljači, bankarski računi, zaposleni, stavke zaliha, stalna imovina, investicije, računi kapitala i posebni računi jesu pomoćne knjige. Svaka se zbirno prikazuje na kontrolnom računu koji Manager otvara kada se doda prvi zapis: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` i tako dalje.

- Na kontrolni račun ne možete knjižiti a da ne navedete analitički konto. Stavka na računu `Accounts receivable` traži kupca. Ako analitički konto nedostaje, iznos odlazi na konto `Suspense`.
- Pomoćna knjiga se uvek slaže sa svojim kontrolnim računom, jer su to isti podaci.
- Možete otvoriti dodatne kontrolne račune i dodeliti im pojedine kupce, bankarske račune ili sredstva, na primer da biste kreditnu karticu prikazali kao obavezu. Pogledajte [Kontrolni računi](/accountants/control-accounts/).

## Kontni okvir je na početku gotovo prazan

Nema gotovog kontnog okvira ni polja za „vrstu“ konta. Priroda konta proizlazi iz mesta na koje ga stavite: na strani bilansa stanja pod `Assets`, `Liabilities` ili `Equity`, ili na strani bilansa uspeha u grupu prihoda ili troškova. Izgled bilansa uspeha gradite sami, pomoću grupa i međuzbirova. Pogledajte [Kontni okvir](/accountants/chart-of-accounts/).

Šifre konta nisu obavezne.

## Privremeni račun umesto grešaka pri proveri

Manager će radije sačuvati nepotpun dokument i označiti ga nego odbiti da ga sačuva. Stavka bez konta, nalog za knjiženje koji nije u ravnoteži ili neraspoređena stavka uvezenog izvoda knjiže neobjašnjeni iznos na konto `Suspense`, koji se na tabu `Summary` pojavljuje samo kada ima saldo. Pogledajte [Privremeni račun](/accountants/suspense/).

## Knjige po obračunskoj osnovi, gotovinska osnova po potrebi

Knjige se uvek vode po obračunskoj osnovi. Gotovinska osnova je opcija izveštavanja (`Accounting method`) u finansijskim i poreskim izveštajima; izračunava se u trenutku izrade izveštaja tako što se svaka faktura priznaje srazmerno plaćenom iznosu. Jedne knjige daju oba prikaza. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/).

## Plaćanja se raspoređuju automatski, osim ako odredite drugačije

Uplata proknjižena na račun `Accounts receivable` za kupca, bez izabrane fakture, raspoređuje se na fakture tog kupca, počevši od one sa najranijim rokom plaćanja. Isto važi i za dobavljače. Da biste to promenili, izaberite fakturu na stavci. Pogledajte [Naplata](/sales/getting-paid/).

## Strana valuta se preračunava u izveštajima, nikada knjiženjem

Salda u stranoj valuti (bankarski računi, kupci, dobavljači, zaposleni, posebni računi) preračunavaju se po poslednjem deviznom kursu na datum izveštaja ili pre njega, svaki put kada se izveštaj izradi. Razlika odlazi na konto `Foreign exchange gains (losses)`. Nikada ne knjižite nalog za kursne razlike. Realizovani i nerealizovani iznosi nisu razdvojeni u bilansu uspeha; realizovani deo prikazuje poseban izveštaj. Pogledajte [Kursni dobici i gubici](/currencies/gains-and-losses/).

## Zalihe: stalno praćenje, uz obračun troškova koji sami pokrećete

Zalihe se prate neprekidno. Nabavke terete konto `Inventory on hand`. Prodaje knjiže trošak prodate robe na datum fakture, po jediničnom trošku koji važi na taj datum. Ti jedinični troškovi se ne održavaju automatski: vi pokrećete `Inventory Cost Correction`, alat koji iz istorije transakcija izračunava pokretni ponderisani prosek i ažurira ih. Dok to ne uradite, prodaja stavke koja nema jedinični trošak knjiži trošak nula. Pogledajte [Obračun troškova zaliha](/inventory/costing/).

Količine se prate u dve dimenzije, vlasništvo i fizička lokacija, tako da se vidi roba koja je fakturisana a nije isporučena. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Amortizacija se unosi, ne obračunava se po planu

Nema automatskog obračuna amortizacije. Jedan pomoćni izveštaj izračunava iznose degresivnom metodom i može da napravi unos umesto vas; sve ostalo unosite kao iznos. Pogledajte [Stalna imovina i amortizacija](/assets/fixed-assets/).

## Početna stanja nemaju datum

Početna stanja se unose pod `Settings` → `Starting Balances`. Ona stoje ispred svake datirane transakcije i svako od njih ima protivstavku na kontu `Retained earnings`, pa nema naloga za otvaranje koji bi trebalo uravnotežiti. Potraživanja i obaveze unose se kao pojedinačne neplaćene fakture. Pogledajte [Početna stanja](/accountants/starting-balances/).

## Rad sa klijentima

- Klijent koji koristi desktop izdanje može da vam pošalje datoteku rezervne kopije. Vi je uvezete, radite i pošaljete rezervnu kopiju nazad. Podatke u jednom trenutku treba da unosi samo jedno od vas.
- U serverskom ili cloud izdanju klijent vas dodaje kao korisnika. Pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).
- Grupne izmene se rade tako što se lista kopira u tabelarni program, izmeni i nalepi nazad. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).

## Brzi pregled

| Želite da | Idite na |
|---|---|
| Vidite probni bilans | `Reports` → `Trial Balance` |
| Vidite glavnu knjigu za jedan konto | Kliknite na njegov saldo na tabu `Summary`, ili `Reports` → `General Ledger Transactions` |
| Proknjižite korekciju | `Journal Entries` |
| Vidite šta neki dokument knjiži | [Šta knjiži svaka transakcija](/reference/postings/) |
| Zaključate period | `Settings` → `Lock Date` |
| Vidite ko je šta menjao | `History`, gore desno unutar preduzeća |
