---
title: "Početna stanja"
description: "Kako da postojeće preduzeće prenesete u Manager. Izbor datuma početka i unos onoga što ste tog dana imali i dugovali."
sourceHash: "54928ee58f72"
---
Potpuno novo preduzeće nema šta da prenese: preskočite ovaj vodič. Preduzeće koje već postoji ima, na dan kada počne da koristi Manager, salda u banci, neplaćene fakture, zalihe, opremu i dugove. To su njegova početna stanja. Manager ih na ekranu naziva „Početni bilansi“.

## Izaberite datum početka

Izaberite dan od koga će se svaka transakcija unositi u Manager. Najlakši je prvi dan poslovne godine, jer iznose možete uzeti iz zaključnog bilansa stanja prethodne godine. Odgovara i prvi dan bilo kog meseca.

Vaša početna stanja su salda **na kraju prethodnog dana**.

Manager nema polje za datum početka. Početna stanja se jednostavno nalaze ispred svake datirane transakcije. Datuma početka se držite tako što ne unosite redovne transakcije sa ranijim datumom.

## Gde se unose početna stanja

Idite na `Settings` → `Starting Balances`. Ekran prikazuje po jedan odeljak za svaku vrstu računa koja može imati početno stanje. Otvorite odeljak i kliknite na `New Starting Balance`.

| Odeljak | Šta unosite |
|---|---|
| `Bank and Cash Accounts` | Račun i njegov `Cleared balance`: saldo na izvodu banke na početku |
| `Sales Invoices` | Za fakturu koja je pre početka delimično plaćena: fakturu i `Partial payment` |
| `Purchase Invoices` | Isto, za fakture dobavljača |
| `Inventory Items` | Količine i `Average cost` za svaku stavku |
| `Fixed Assets` | `Acquisition cost` i `Accumulated depreciation` za svako sredstvo |
| `Intangible Assets` | Trošak nabavke i akumuliranu amortizaciju |
| `Investments` | Količinu i `Market price` |
| `Employees` | Da li je saldo `Debit` ili `Credit`, i iznos |
| `Capital Accounts` | `Debit` ili `Credit`, i iznos |
| `Special Accounts` | `Debit` ili `Credit`, i iznos |
| `Balance Sheet Accounts` | Za konta koja ste sami otvorili: `Debit` ili `Credit`, i iznos |
| `Exchange Rates` | Kurs za svaku stranu valutu na početku |

Konta prihoda i troškova nemaju početna stanja. Ona počinju od nule.

::: tip Duguje ili potražuje?
Imovina je na dugovnoj strani. Obaveze i kapital su na potražnoj strani. Dakle, zajam koji dugujete je potražni saldo. Zarade koje dugujete zaposlenom su potražni saldo. Novac koji zaposleni duguje vama je dugovni saldo.
:::

## Bankarski računi

Saldo prikazan na izvodu banke na kraju dana koji prethodi vašem datumu početka unesite u polje `Cleared balance`.

Ako čekovi koje ste izdali ili uplate koje ste položili u banku još nisu bili na izvodu, svaki unesite kao običnu isplatu ili uplatu, sa datumom kada je nastao, i ostavite ga na čekanju. Pogledajte [Bankarsko usaglašavanje](/banking/reconciliation/).

Za proveru pogledajte tab `Bank and Cash Accounts`. `Cleared balance` treba da bude jednak izvodu, a `Actual balance` saldu u vašim starim knjigama, pri čemu razliku čine `Pending deposits` i `Pending withdrawals`.

## Kupci i dobavljači

Za kupca ne postoji jedno „početno stanje“. Manager mora da zna koje su fakture neplaćene, kako bi se uplate mogle povezati sa njima i kako bi izvodi i izveštaji o starosti potraživanja bili tačni.

1. Svaku fakturu koja je na početku bila neplaćena napravite na tabu `Sales Invoices`, sa njenim **izvornim** datumom izdavanja, rokom plaćanja i brojem.
2. Ako je faktura bila delimično plaćena, idite na `Settings` → `Starting Balances` → `Sales Invoices`, kliknite na `New Starting Balance`, izaberite fakturu i u polje `Partial payment` unesite već primljeni iznos.

Isto uradite za dobavljače, na tabu `Purchase Invoices`.

Kupac koji vam je platio unapred, ili kome ste dugovali povraćaj, unosi se kao knjižno odobrenje.

::: warning Stare fakture i ovogodišnja dobit
Faktura sa datumom pre vašeg datuma početka nosi svoj prihod na taj raniji datum. Ako vaš tab `Summary` prikazuje ceo period, taj prihod je uključen u iznos dobiti. Da biste ga izostavili, podesite period Kratkog pregleda na tekuću poslovnu godinu: na tabu `Summary` kliknite na `Edit`, označite `Show balances for specified period` i podesite datume. Pogledajte [Tab Kratak pregled](/reports/summary/).
:::

## Zalihe

Za svaku stavku, pod `Settings` → `Starting Balances` → `Inventory Items`:

1. Izaberite stavku u polju `Inventory Item`.
2. Označite `Qty on hand` i unesite količinu na svakoj lokaciji.
3. Ako ste kupili robu koja još nije stigla, označite `Qty to receive` (naziv na ekranu kaže „primljena“, ali je to količina koja tek treba da stigne) i unesite je po dobavljaču. Ako ste prodali robu koju još niste predali, označite `Qty to deliver` i unesite je po kupcu.
4. Unesite `Average cost` po jedinici. Manager prikazuje `Qty owned` (količinu u vašem vlasništvu) i `Total cost`.

Zatim za stavku dodajte jedinični trošak, kako bi vaše prve prodaje dobile trošak: pogledajte [Obračun troškova zaliha](/inventory/costing/).

::: warning I stare fakture pomeraju zalihe
Neplaćena faktura koju unesete sa izvornim datumom i dalje računa svoje stavke zaliha. Stara izlazna faktura skida svoje jedinice sa zaliha, a stara ulazna faktura dodaje svoje jedinice na zalihe, povrh početnog stanja. Zato je početna količina stavke ona količina koja je postojala **pre** tih faktura:

- onome što ste prebrojali dodajte jedinice sa starih neplaćenih izlaznih faktura i
- izostavite jedinice sa starih neplaćenih ulaznih faktura.

Ako je roba već bila predata ili primljena, na staroj fakturi označite `Also acts as delivery note` ili `Also acts as goods receipt`. Zatim proverite da li je `Qty on hand` na tabu `Inventory Items` jednaka onome što je na vaš datum početka zaista bilo na polici.
:::

## Stalna imovina

Najpre napravite svako sredstvo na tabu `Fixed Assets`. Zatim pod `Starting Balances` → `Fixed Assets` unesite njegov izvorni `Acquisition cost` i `Accumulated depreciation` do datuma početka. Razlika je njegova knjigovodstvena vrednost.

## Sve ostalo u bilansu stanja

Zajmovi, dugovani porez, obračunati troškovi, avansi: otvorite konto u kontnom okviru, a zatim unesite njegov saldo pod `Balance Sheet Accounts`.

Za konto `Tax payable` najjednostavnije je da ono što ste na početku dugovali poreskom organu unesete kao potražni saldo tog konta.

## Kako se sve uravnotežuje

Svako početno stanje automatski knjiži svoju protivstavku na konto `Retained earnings`. Nikada ne unosite iznos za uravnoteženje i ništa nije „van ravnoteže“ dok ste na pola posla.

Kada sve unesete, konto `Retained earnings` jednak je imovini umanjenoj za obaveze i za kapital vlasnika na početku, a tako i treba da bude.

## Proverite svoj rad

1. Otvorite `Reports` → `Balance Sheet` i napravite izveštaj sa datumom dana koji prethodi vašem datumu početka.
2. Uporedite ga, red po red, sa zaključnim bilansom stanja iz vašeg starog sistema.
3. Uporedite ukupan iznos računa `Accounts receivable` sa vašom starom listom neplaćenih faktura kupaca, a računa `Accounts payable` sa neplaćenim fakturama dobavljača.

Ako se konto `Retained earnings` razlikuje od starog sistema, nešto nedostaje ili je uneto na pogrešnu stranu, ili stari bilans stanja nije bio u ravnoteži. Pronađite uzrok i ispravite to početno stanje. Nemojte knjižiti korekciju na konto `Retained earnings` da biste iznose naterali da se slože: to sakriva grešku i ostavlja neki drugi konto netačnim.

## Ako vaš stari sistem može da izveze probni bilans

Upotrebite ga kao kontrolnu listu. Svaki red bilansa stanja u njemu mora dospeti u Manager kroz neki od gore navedenih odeljaka. Redovi bilansa uspeha u probnom bilansu na kraju godine već su sadržani u zadržanoj dobiti i ne unose se.

Ako počinjete usred godine i želite da u Manageru imate ovogodišnje prihode i troškove do tog dana, ili unesite transakcije od početka godine, ili proknjižite jedan nalog za knjiženje sa datumom dana koji prethodi vašem datumu početka, sa zbirovima svakog konta prihoda i troškova od početka godine, uz protivstavku na kontu `Retained earnings`.
