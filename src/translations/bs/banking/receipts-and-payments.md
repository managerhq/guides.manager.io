---
title: "Priznanice i isplate"
description: "Evidentirajte novac koji ulazi i novac koji izlazi. Svako polje na obrascima, uz razrađene najčešće slučajeve."
sourceHash: "1afc8d0c0824"
---
**Priznanica** evidentira novac koji stiže na bankovni ili gotovinski račun. **Isplata** evidentira novac koji s njega odlazi. Zajedno pokrivaju većinu onoga što mala firma evidentira. Na ekranu Managera kartica s priznanicama zove se „Računi“, a kartica s isplatama „Uplate“.

Ta dva obrasca su jedan drugom slika u ogledalu, pa ovaj vodič opisuje priznanicu i napominje gdje se isplata razlikuje.

## Evidentiranje priznanice

Otvorite `Receipts` i kliknite na `New Receipt`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Dan kada je novac primljen |
| `Reference` | Po želji: broj priznanice ili referenca s bankovnog izvoda |
| `Paid by` | Ko je platio: `Customer`, `Supplier` ili `Other`. Uz `Other` možete upisati bilo koje ime |
| `Received in` | Bankovni ili gotovinski račun na koji je novac stigao |
| `Cleared` | Samo za račune koji mogu imati transakcije na čekanju. Pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/) |
| `Description` | Kratak opis cijele priznanice, po želji |

Zatim slijede redovi. Svaki red kaže na šta se odnosio dio novca.

| Kolona | Šta unijeti |
|---|---|
| `Item` | Po želji. Artikal zaliha ili stavka koja se ne vodi na zalihama. Popunjava ostatak reda |
| `Account` | Na šta se novac odnosio |
| `Description` | Pojedinosti, po želji |
| `Qty`, `Unit price` | Prikazuju se ako uključite te kolone. Inače postoji samo jedno polje `Amount` |
| `Tax Code` | Prikazuje se čim imate šifre poreza |
| `Project`, `Division` | Prikazuju se ako ih koristite i ako ih konto dozvoljava |

Kliknite na `Add line` da jednu priznanicu podijelite na više konta. Kada završite, kliknite na `Create`.

Na **isplati** `Paid by` postaje `Payee`, a `Received in` postaje `Paid from`. Sve ostalo je isto.

## Izbor konta

Konto odgovara na pitanje „na šta se ovaj novac odnosio?“.

| Situacija | Konto koji treba odabrati |
|---|---|
| Gotovinska prodaja | Vaš konto prihoda od prodaje ili odaberite artikal zaliha |
| Kupac plaća fakturu | `Accounts receivable`, zatim kupac, zatim faktura |
| Plaćanje računa dobavljača | `Accounts payable`, zatim dobavljač, zatim račun |
| Plaćanje računa koji nikada niste unijeli kao račun nabavke | Konto rashoda: zakupnina, struja, gorivo |
| Vlasnik ulaže novac ili ga podiže | `Capital Accounts` (konta kapitala), zatim vlasnik |
| Isplata plate zaposleniku | `Employee clearing account`, zatim zaposlenik |
| Kupovina opreme | `Fixed assets, at cost`, zatim sredstvo |
| Plaćanje poreza državi | `Tax payable` |
| Primljeni ili otplaćeni kredit | Konto kredita |
| Primljena bankovna kamata, plaćene bankarske naknade | Konto prihoda, konto rashoda |

Ako niste sigurni da li je nešto uopšte prihod ili rashod, pročitajte [Ni prihod ni rashod](/concepts/not-income-not-expense/).

Ako polje `Account` ostavite prazno, iznos ide na konto `Suspense` (prolazni konto) dok se ne vratite i ne odaberete konto.

## Porez na priznanicama i isplatama

Iznosi na priznanicama i isplatama smatraju se iznosima **s uključenim** porezom, osim ako navedete drugačije. Ako ste primili 110, a šifra poreza je 10%, unesite 110 i Manager će izračunati da je 100 prihod, a 10 porez.

Označite `Amounts are tax exclusive` ako su iznosi koje kucate iznosi prije poreza.

To je suprotno od faktura, gdje iznosi ne uključuju porez osim ako označite `Amounts are tax inclusive`. Pogledajte [Porez na transakcijama](/tax/tax-on-transactions/).

## Opcije ispod redova

| Opcija | Šta radi |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Dodaje te kolone u redove |
| `Amounts are tax exclusive` | Porez se dodaje na iznose |
| `Fixed total` | Unosite ukupan iznos koji je stvarno prošao kroz banku. Ako zbir redova daje nešto drugo, razlika ide na konto `Suspense`. Korisno kada znate ukupan iznos, ali još niste utvrdili kako se dijeli |
| `Custom title` | Mijenja naslov na odštampanom dokumentu |
| `Footers` | Dodaje tekst na dno odštampanog dokumenta |

## Razrađeni primjeri

### Gotovinska prodaja

Kupac kupuje robu za 55.00, uključujući porez od 10%, i plaća gotovinom.

- `Received in`: Kasa u prodavnici. `Paid by`: `Other`.
- Red: `Account` Prodaja, `Tax Code` 10%, iznos 55.00.

Manager evidentira 50.00 prodaje i 5.00 obaveze za porez.

Gotovinska prodaja ne mora biti plaćena novčanicama i kovanicama. To je svaka prodaja kod koje kupac plaća odmah, pa faktura nije potrebna. Prodavnica s mnogo malih prodaja može unijeti jednu priznanicu za cijeli dnevni pazar umjesto po jedne za svaku prodaju.

::: note Šta gotovinska prodaja izostavlja
Priznanica koja ide direktno na konto prihoda ili na artikal nikada ne dotiče `Accounts receivable`. Zato ne troši preplatu koju kupac ima kod vas i ne pojavljuje se na izvodu kupca, čak ni ako kupca odaberete u polju `Paid by`. Ako vam treba jedno ili drugo, izdajte prodajnu fakturu i priznanicu evidentirajte po njoj. Isto važi i za kupovinu od dobavljača običnom isplatom.
:::

### Kupac plaća fakturu

Brzi način: otvorite fakturu, kliknite na `Copy to` → `New Receipt`, odaberite bankovni račun i kliknite na `Create`. Pogledajte [Naplata](/sales/getting-paid/).

### Jedna isplata koja pokriva više stvari

Željezariji plaćate 1,340: 900 za materijal za jedan posao, 240 za alat i 200 za sredstva za čišćenje.

- Tri reda, svaki sa svojim kontom i iznosom.

Bankovni izvod prikazuje jednu isplatu od 1,340, a tako i Manager, dok su vaši rashodi ispravno raspoređeni.

### Povrat novca od dobavljača

- `Paid by`: `Supplier`, pa odaberite dobavljača.
- Red: isti konto rashoda na koji je išla prvobitna kupovina. Povrat umanjuje taj rashod.

Ako je prvobitna kupovina bila račun nabavke s knjižnim terećenjem, umjesto toga upotrijebite `Accounts payable` i dobavljača. Pogledajte [Knjižna terećenja](/purchases/debit-notes/).

### Uplata koja bude vraćena

Ček kupca vrati se nenaplaćen ili banka povuče polog. Pogledajte [Vraćene i stornirane uplate](/banking/bounced-payments/).

## Liste

Liste `Receipts` i `Payments` prikazuju datum, kada je transakcija obrađena u banci, referencu, ko je platio ili kome je plaćeno, bankovni račun, opis, korištena konta i iznos. Pomoću polja `Search` pronađite transakciju po iznosu, imenu ili referenci.

Prijenosi između računa nisu na ovim listama. Oni imaju svoju karticu. Sve tri vrste pojavljuju se zajedno kada kliknete na saldo nekog računa na kartici `Bank and Cash Accounts`.

## Premještanje mnogo redova na drugi konto

`Find & recode`, na dnu kartica `Receipts` i `Payments`, mijenja konto ili šifru poreza na mnogo redova odjednom.

1. Kliknite na `Find & recode`. Manager prikazuje redove priznanica (ili redove isplata), po jedan red liste za svaki red transakcije, tako da se jedan red podijeljene transakcije može promijeniti bez ostalih.
2. Kucajte u polje za pretragu da suzite listu. Pretražuju se datum, bankovni račun, opis, konto i šifra poreza.
3. Označite redove koje želite promijeniti.
4. Na dnu odaberite novi `Account`, novu šifru poreza ili oboje. Ono što ostavite prazno ostaje kako jeste.
5. Kliknite na `Bulk Update`.

Redovi s artiklom ne prikazuju se, jer njihov konto određuje artikal.

::: example Podjela jednog konta prihoda na tri
Vlasnica keteringa svaku je prodaju evidentirala na jedan konto „Prodaja“. Sada želi odvojeno vidjeti vjenčanja i privatne događaje. Konto „Prodaja“ preimenuje u „Poslovni ketering“, dodaje dva konta prihoda, u `Find & recode` pronalazi priznanice od vjenčanja, označava ih i premješta na „Vjenčanja“. Zatim isto radi za privatne događaje.
:::

To je i brzo rješenje kada je [pravilo banke](/banking/bank-rules/) uvezene stavke poslalo na pogrešan konto ili kada vaš računovođa na kraju godine odluči da cijela grupa isplata pripada drugom kontu rashoda.

## Priznanice i isplate koje ne kucate

- **Uvezeni bankovni izvodi** izrađuju priznanice i isplate umjesto vas. Pogledajte [Uvoz bankovnih izvoda](/banking/import-bank-statements/).
- **Ponavljajuće** priznanice i isplate, kao što je zakupnina, mogu se podesiti jednom. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).
- **Kopiraj u** s fakture popunjava priznanicu ili isplatu za nju.
