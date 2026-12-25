---
title: "Uplate i isplate"
description: "Evidentirajte novac koji ulazi i izlazi. Svako polje na obrascima, uz razrađene uobičajene slučajeve."
sourceHash: "1afc8d0c0824"
---
**Uplata** evidentira novac koji stiže na bankarski ili gotovinski račun. **Isplata** evidentira novac koji sa njega odlazi. Njih dve zajedno pokrivaju najveći deo onoga što malo preduzeće evidentira.

Ta dva obrasca su jedan drugom slika u ogledalu, pa ovaj vodič opisuje uplatu i napominje gde se isplata razlikuje.

## Evidentiranje uplate

Otvorite tab `Receipts` i kliknite na dugme `New Receipt`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Dan kada je novac primljen |
| `Reference` | Po želji: broj uplate ili referenca sa izvoda banke |
| `Paid by` | Ko je platio: `Customer`, `Supplier` ili `Other`. Uz izbor `Other` možete upisati bilo koje ime |
| `Received in` | Bankarski ili gotovinski račun na koji je novac legao |
| `Cleared` | Samo za račune koji mogu imati transakcije na čekanju. Pogledajte [Bankarski i gotovinski računi](/banking/bank-accounts/) |
| `Description` | Kratak opis cele uplate, po želji |

Zatim slede stavke. Svaka stavka govori na šta se odnosio deo novca.

| Kolona | Šta se unosi |
|---|---|
| `Item` | Po želji. Artikal sa zaliha ili van zaliha. Popunjava ostatak stavke |
| `Account` | Na šta se novac odnosio |
| `Description` | Pojedinosti, po želji |
| `Qty`, `Unit price` | Prikazuju se ako uključite te kolone. U suprotnom postoji samo jedno polje `Amount` |
| `Tax Code` | Prikazuje se kada imate poreske šifre |
| `Project`, `Division` | Prikazuju se ako ih koristite i ako ih konto dozvoljava |

Kliknite na `Add line` da biste jednu uplatu podelili na više konta. Kada završite, kliknite na `Create`.

Na **isplati** polje `Paid by` postaje `Payee`, a polje `Received in` postaje `Paid from`. Sve ostalo je isto.

## Izbor konta

Konto odgovara na pitanje „na šta se ovaj novac odnosio?“.

| Situacija | Konto koji birate |
|---|---|
| Gotovinska prodaja | Vaš konto prihoda od prodaje, ili izaberite artikal zaliha |
| Kupac plaća fakturu | `Accounts receivable`, zatim kupac, zatim faktura |
| Plaćanje fakture dobavljača | `Accounts payable`, zatim dobavljač, zatim faktura |
| Plaćanje računa koji nikada niste uneli kao fakturu | Konto troškova: zakupnina, struja, gorivo |
| Vlasnik ulaže novac ili ga podiže | `Capital Accounts`, zatim vlasnik |
| Isplata zarade zaposlenom | `Employee clearing account`, zatim zaposleni |
| Kupovina opreme | `Fixed assets, at cost`, zatim sredstvo |
| Plaćanje poreza državi | `Tax payable` |
| Primljen ili otplaćen kredit | Konto kredita |
| Primljena bankarska kamata, plaćene bankarske naknade | Konto prihoda, konto troškova |

Ako niste sigurni da li je nešto uopšte prihod ili trošak, pročitajte [Ono što nije ni prihod ni trošak](/concepts/not-income-not-expense/).

Ako polje `Account` ostavite prazno, iznos odlazi na konto `Suspense` dok se ne vratite i ne izaberete konto.

## Porez na uplatama i isplatama

Iznosi na uplatama i isplatama smatraju se iznosima **sa** porezom, osim ako ne navedete drugačije. Ako ste primili 110, a poreska šifra je 10%, unesite 110 i Manager će izračunati da je 100 prihod, a 10 porez.

Označite `Amounts are tax exclusive` ako su iznosi koje kucate iznosi pre poreza.

Kod faktura je obrnuto: tamo su iznosi bez poreza, osim ako ne označite `Amounts are tax inclusive`. Pogledajte [Porez na transakcijama](/tax/tax-on-transactions/).

## Opcije ispod stavki

| Opcija | Šta radi |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Dodaje te kolone u stavke |
| `Amounts are tax exclusive` | Porez se dodaje na iznose |
| `Fixed total` | Unosite ukupan iznos koji je zaista prošao kroz banku. Ako zbir stavki daje nešto drugo, razlika odlazi na konto `Suspense`. Korisno kada znate ukupan iznos, ali još niste razradili podelu |
| `Custom title` | Menja naslov na odštampanom dokumentu |
| `Footers` | Dodaje tekst na dnu odštampanog dokumenta |

## Razrađeni primeri

### Gotovinska prodaja

Kupac kupuje robu za 55.00, sa uključenim porezom od 10%, i plaća gotovinom.

- `Received in`: Kasa u prodavnici. `Paid by`: `Other`.
- Stavka: `Account` Prodaja, `Tax Code` 10%, iznos 55.00.

Manager evidentira 50.00 prodaje i 5.00 poreza koji dugujete.

Gotovinska prodaja ne mora biti plaćena novčanicama i kovanicama. To je svaka prodaja kod koje kupac plaća na licu mesta, pa faktura nije potrebna. Prodavnica sa mnogo malih prodaja može da unese jednu uplatu za ceo dnevni pazar umesto po jednu za svaku prodaju.

::: note Šta gotovinska prodaja izostavlja
Uplata koja ide pravo na konto prihoda ili na artikal nikada ne dotiče konto `Accounts receivable`. Zato ne troši preplatu koju kupac ima kod vas i ne pojavljuje se na kartici kupca, čak i ako kupca izaberete u polju `Paid by`. Ako vam treba jedno ili drugo, izdajte izlaznu fakturu i evidentirajte uplatu po njoj. Isto važi i za kupovinu od dobavljača običnom isplatom.
:::

### Kupac plaća fakturu

Brži način: otvorite fakturu, kliknite na `Copy to` → `New Receipt`, izaberite bankarski račun i kliknite na `Create`. Pogledajte [Naplata](/sales/getting-paid/).

### Jedna isplata koja pokriva više stvari

Gvožđari plaćate 1,340: 900 za materijal za jedan posao, 240 za alat i 200 za sredstva za čišćenje.

- Tri stavke, svaka sa svojim kontom i iznosom.

Izvod banke prikazuje jedno zaduženje od 1,340, a tako i Manager, dok su vaši troškovi ispravno razdvojeni.

### Povraćaj novca od dobavljača

- `Paid by`: `Supplier`, pa izaberite dobavljača.
- Stavka: isti konto troškova na koji je otišla prvobitna kupovina. Povraćaj umanjuje taj trošak.

Ako je prvobitna kupovina bila ulazna faktura sa knjižnim zaduženjem, upotrebite umesto toga `Accounts payable` i dobavljača. Pogledajte [Knjižna zaduženja](/purchases/debit-notes/).

### Uplata koja se vrati

Ček kupca se vrati nenaplaćen ili banka povuče uplatu. Pogledajte [Vraćene i stornirane uplate](/banking/bounced-payments/).

## Spiskovi

Spiskovi `Receipts` i `Payments` prikazuju datum, kada je transakcija realizovana, referencu, ko je platio ili kome je plaćeno, bankarski račun, opis, korišćena konta i iznos. Upotrebite polje `Search` da biste pronašli transakciju po iznosu, imenu ili referenci.

Interni transferi nisu na ovim spiskovima. Oni imaju svoj tab. Sve tri vrste pojavljuju se zajedno kada kliknete na saldo računa na tabu `Bank and Cash Accounts`.

## Premeštanje mnogo stavki na drugi konto

Opcija `Find & recode`, na dnu tabova `Receipts` i `Payments`, menja konto ili poresku šifru na mnogo stavki odjednom.

1. Kliknite na `Find & recode`. Manager prikazuje stavke uplata (ili stavke isplata), po jedan red za svaku stavku, tako da se jedna stavka podeljene transakcije može promeniti bez ostalih.
2. Kucajte u polje za pretragu da biste suzili spisak. Pretražuju se datum, bankarski račun, opis, konto i poreska šifra.
3. Označite stavke koje menjate.
4. Na dnu izaberite novi `Account`, novu poresku šifru ili oboje. Ono što ostavite prazno ostaje kako jeste.
5. Kliknite na `Bulk Update`.

Stavke sa artiklom nisu na spisku, jer njihov konto određuje artikal.

::: example Podela jednog konta prihoda na tri
Vlasnica keteringa je svaku prodaju evidentirala na jednom kontu „Prodaja“. Sada želi da odvojeno vidi venčanja i privatne proslave. Preimenuje „Prodaja“ u „Poslovni ketering“, dodaje dva konta prihoda, pronalazi uplate za venčanja u opciji `Find & recode`, označava ih i premešta na „Venčanja“. Zatim isto uradi za privatne proslave.
:::

To je i brzo rešenje kada [bankarsko pravilo](/banking/bank-rules/) pošalje uvezene stavke na pogrešan konto ili kada vaš računovođa na kraju godine odluči da cela grupa isplata pripada drugom kontu troškova.

## Uplate i isplate koje ne kucate

- **Uvezeni bankarski izvodi** prave uplate i isplate umesto vas. Pogledajte [Uvoz bankarskih izvoda](/banking/import-bank-statements/).
- **Ponavljajuće** uplate i isplate, kao što je zakupnina, mogu se podesiti jednom. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).
- **Kopiranje** iz fakture popunjava uplatu ili isplatu za nju.
