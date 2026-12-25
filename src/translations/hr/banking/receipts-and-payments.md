---
title: "Uplatnice i isplatnice"
description: "Evidentirajte novac koji ulazi i izlazi. Sva polja na obrascima, uz razrađene najčešće slučajeve."
sourceHash: "1afc8d0c0824"
---
**Uplatnica** evidentira novac koji stiže na bankovni ili gotovinski račun. **Isplatnica** evidentira novac koji s njega odlazi. Zajedno pokrivaju većinu onoga što malo poduzeće evidentira.

Ta su dva obrasca zrcalna slika jedan drugoga, pa ovaj vodič opisuje uplatnicu i napominje u čemu se isplatnica razlikuje.

## Evidentiranje uplatnice

Otvorite karticu `Receipts` i kliknite `New Receipt`.

| Polje | Što unijeti |
|---|---|
| `Date` | Dan kada je novac primljen |
| `Reference` | Po želji: broj uplatnice ili referenca s bankovnog izvoda |
| `Paid by` | Tko je platio: `Customer`, `Supplier` ili `Other`. Uz `Other` možete upisati bilo koje ime |
| `Received in` | Bankovni ili gotovinski račun na koji je novac stigao |
| `Cleared` | Samo za račune koji mogu imati transakcije na čekanju. Pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/) |
| `Description` | Po želji: sažet opis cijele uplatnice |

Zatim slijede retci. Svaki redak kaže na što se odnosio pojedini dio novca.

| Stupac | Što unijeti |
|---|---|
| `Item` | Po želji. Artikl sa zaliha ili stavka izvan inventara. Popunjava ostatak retka |
| `Account` | Na što se novac odnosio |
| `Description` | Pojedinosti, po želji |
| `Qty`, `Unit price` | Prikazuju se ako uključite te stupce. Inače postoji samo jedno polje `Amount` |
| `Tax Code` | Prikazuje se kada imate porezne stope |
| `Project`, `Division` | Prikazuju se ako ih koristite i ako ih konto dopušta |

Kliknite `Add line` da biste jednu uplatnicu podijelili na više konta. Kada završite, kliknite `Create`.

Na **isplatnici** polje `Paid by` postaje `Payee`, a `Received in` postaje `Paid from`. Sve ostalo je isto.

## Odabir konta

Konto odgovara na pitanje „na što se ovaj novac odnosio?”.

| Situacija | Konto koji treba odabrati |
|---|---|
| Gotovinska prodaja | Vaš konto prihoda od prodaje ili odaberite artikl |
| Kupac plaća račun | `Accounts receivable`, zatim kupac, zatim račun |
| Plaćanje računa dobavljača | `Accounts payable`, zatim dobavljač, zatim račun |
| Plaćanje računa koji nikada niste unijeli kao ulazni račun | Konto troška: najam, struja, gorivo |
| Vlasnik ulaže novac ili ga podiže | `Capital Accounts`, zatim vlasnik |
| Isplata plaće zaposleniku | `Employee clearing account`, zatim zaposlenik |
| Kupnja opreme | `Fixed assets, at cost`, zatim osnovno sredstvo |
| Plaćanje poreza državi | `Tax payable` |
| Primljen ili otplaćen zajam | Konto zajma |
| Primljene bankovne kamate, plaćene bankovne naknade | Konto prihoda, konto troška |

Ako niste sigurni je li nešto uopće prihod ili trošak, pročitajte [Što nije ni prihod ni rashod](/concepts/not-income-not-expense/).

Ako polje `Account` ostavite prazno, iznos odlazi na konto `Suspense` dok se ne vratite i ne odaberete konto.

## Porez na uplatnicama i isplatnicama

Iznosi na uplatnicama i isplatnicama smatraju se iznosima **s uključenim** porezom, osim ako ne odredite drukčije. Ako ste primili 110, a porezna stopa je 10%, unesite 110 i Manager će izračunati da je 100 prihod, a 10 porez.

Označite `Amounts are tax exclusive` ako iznose upisujete bez poreza.

To je suprotno od računa, na kojima iznosi ne uključuju porez osim ako ne označite `Amounts are tax inclusive`. Pogledajte [Porez na transakcijama](/tax/tax-on-transactions/).

## Opcije ispod redaka

| Opcija | Što čini |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Dodaje te stupce recima |
| `Amounts are tax exclusive` | Porez se dodaje na iznose |
| `Fixed total` | Unosite ukupni iznos koji je stvarno prošao kroz banku. Ako je zbroj redaka drukčiji, razlika odlazi na konto `Suspense`. Korisno kada znate ukupni iznos, ali još niste razradili njegovu raspodjelu |
| `Custom title` | Mijenja naslov na ispisanom dokumentu |
| `Footers` | Dodaje tekst na dno ispisanog dokumenta |

## Razrađeni primjeri

### Gotovinska prodaja

Kupac kupuje robu za 55.00 s uključenim porezom od 10% i plaća gotovinom.

- `Received in`: Blagajna u trgovini. `Paid by`: `Other`.
- Redak: `Account` Prodaja, `Tax Code` 10%, iznos 55.00.

Manager evidentira 50.00 prodaje i 5.00 obveze za porez.

Gotovinska prodaja ne mora biti plaćena novčanicama i kovanicama. To je svaka prodaja pri kojoj kupac plaća odmah, pa račun nije potreban. Trgovina s mnogo malih prodaja može unijeti jednu uplatnicu za cjelodnevni utržak umjesto jedne po prodaji.

::: note Što gotovinska prodaja ne obuhvaća
Uplatnica koja ide izravno na konto prihoda ili na artikl nikada ne dotiče konto `Accounts receivable`. Zato ne troši pretplatu koju kupac ima kod vas i ne pojavljuje se na konto kartici kupca, čak ni ako kupca odaberete u polju `Paid by`. Ako vam treba jedno ili drugo, izdajte izlazni račun i uplatnicu evidentirajte po njemu. Isto vrijedi za kupnju od dobavljača običnom isplatnicom.
:::

### Kupac plaća račun

Brzi način: otvorite račun, kliknite `Copy to` → `New Receipt`, odaberite bankovni račun i kliknite `Create`. Pogledajte [Naplata](/sales/getting-paid/).

### Jedno plaćanje za više stvari

Željezariji plaćate 1,340: 900 za materijal za jedan posao, 240 za alat i 200 za sredstva za čišćenje.

- Tri retka, svaki sa svojim kontom i iznosom.

Bankovni izvod prikazuje jednu isplatu od 1,340, a tako i Manager, dok su vaši troškovi ispravno raspodijeljeni.

### Povrat novca od dobavljača

- `Paid by`: `Supplier`, odaberite dobavljača.
- Redak: isti konto troška na koji je knjižena izvorna kupnja. Povrat umanjuje taj trošak.

Ako je izvorna kupnja bila ulazni račun s knjižnom notom dobavljaču, umjesto toga upotrijebite `Accounts payable` i dobavljača. Pogledajte [Knjižne note dobavljaču](/purchases/debit-notes/).

### Plaćanje koje je odbijeno

Kupčev ček vraćen je nenaplaćen ili banka povuče već proknjiženi polog. Pogledajte [Odbijene i stornirane uplate](/banking/bounced-payments/).

## Popisi

Popisi `Receipts` i `Payments` prikazuju datum, kada je transakcija provedena, referencu, tko je platio ili kome je plaćeno, bankovni račun, opis, korištena konta i iznos. Pomoću polja `Search` pronađite transakciju po iznosu, imenu ili referenci.

Prebacivanja novčanih sredstava nisu na tim popisima. Ona imaju vlastitu karticu. Sve tri vrste prikazuju se zajedno kada na kartici `Bank and Cash Accounts` kliknete saldo računa.

## Premještanje više redaka na drugi konto

Naredba `Find & recode`, na dnu kartica `Receipts` i `Payments`, mijenja konto ili poreznu stopu u mnogo redaka odjednom.

1. Kliknite `Find & recode`. Manager prikazuje popis redaka uplatnica (ili redaka isplatnica), svaki redak dokumenta zasebno, tako da se jedan redak podijeljene transakcije može promijeniti bez ostalih.
2. Upišite tekst u polje za pretraživanje da biste suzili popis. Pretražuju se datum, bankovni račun, opis, konto i porezna stopa.
3. Označite retke koje želite promijeniti.
4. Na dnu odaberite novo polje `Account`, novu poreznu stopu ili oboje. Ono što ostavite prazno ostaje kako jest.
5. Kliknite `Bulk Update`.

Retci s artiklom nisu na popisu jer njihov konto određuje artikl.

::: example Podjela jednog konta prihoda na tri
Vlasnica ugostiteljske tvrtke svaku je prodaju evidentirala na jedan konto „Prodaja”. Sada želi zasebno vidjeti vjenčanja i privatna događanja. Konto „Prodaja” preimenuje u „Poslovni catering”, dodaje dva konta prihoda, u `Find & recode` pronalazi uplatnice za vjenčanja, označava ih i premješta na „Vjenčanja”. Zatim isto učini za privatna događanja.
:::

To je i brz popravak kada je [pravilo banke](/banking/bank-rules/) uvezene retke poslalo na pogrešan konto ili kada vaš računovođa na kraju godine odluči da cijela skupina isplatnica pripada drugom kontu troška.

## Uplatnice i isplatnice koje ne unosite ručno

- **Uvezeni bankovni izvodi** izrađuju uplatnice i isplatnice umjesto vas. Pogledajte [Uvoz bankovnih izvoda](/banking/import-bank-statements/).
- **Ponavljajuće** uplatnice i isplatnice, na primjer za najam, mogu se postaviti jednom. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).
- **Kopiraj u** s računa popunjava uplatnicu ili isplatnicu za taj račun.
