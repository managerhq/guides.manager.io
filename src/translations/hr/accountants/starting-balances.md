---
title: "Početna stanja"
description: "Kako postojeću tvrtku prenijeti u Manager. Odabir početnog datuma i unos onoga što ste toga dana imali i dugovali."
sourceHash: "54928ee58f72"
---
Posve nova tvrtka nema što prenijeti: preskočite ovaj vodič. Tvrtka koja već posluje ima na dan kad počne koristiti Manager salda na bankovnim računima, neplaćene račune, zalihe, opremu i dugove. To su njezina početna stanja.

## Odaberite početni datum

Odaberite dan od kojega će se svaka transakcija unositi u Manager. Najlakše je uzeti prvi dan poslovne godine jer iznose možete preuzeti iz zaključne bilance prethodne godine. Može i prvi dan bilo kojeg mjeseca.

Vaša početna stanja su salda **na kraju prethodnog dana**.

Manager nema polje za početni datum. Početna stanja jednostavno se smještaju ispred svake datirane transakcije. Početnog datuma držite se tako da ne unosite obične transakcije s ranijim datumom.

## Gdje se unose početna stanja

Idite na `Settings` → `Starting Balances`. Zaslon prikazuje odjeljak za svaku vrstu računa koja može imati početno stanje. Otvorite odjeljak i kliknite `New Starting Balance`.

| Odjeljak | Što unosite |
|---|---|
| `Bank and Cash Accounts` | Račun i njegov `Cleared balance`: saldo na bankovnom izvodu na početku |
| `Sales Invoices` | Za račun koji je prije početka djelomično plaćen: račun i `Partial payment` |
| `Purchase Invoices` | Isto, za račune dobavljača |
| `Inventory Items` | Količine i `Average cost` za svaki artikl |
| `Fixed Assets` | `Acquisition cost` i `Accumulated depreciation` za svako sredstvo |
| `Intangible Assets` | Trošak nabave i akumuliranu amortizaciju |
| `Investments` | Količinu i `Market price` |
| `Employees` | Je li saldo `Debit` ili `Credit`, i iznos |
| `Capital Accounts` | `Debit` ili `Credit`, i iznos |
| `Special Accounts` | `Debit` ili `Credit`, i iznos |
| `Balance Sheet Accounts` | Za konta koja ste sami otvorili: `Debit` ili `Credit`, i iznos |
| `Exchange Rates` | Tečaj svake strane valute na početku |

Konta prihoda i troškova nemaju početna stanja. Ona kreću od nule.

::: tip Duguje ili potražuje?
Imovina je dugovni saldo. Obveze i kapital su potražni saldo. Kredit koji dugujete zato je potražni. Plaća koju dugujete zaposleniku je potražna. Novac koji zaposlenik duguje vama je dugovni.
:::

## Bankovni računi

U polje `Cleared balance` unesite saldo s bankovnog izvoda na kraju dana koji prethodi vašem početnom datumu.

Ako čekovi koje ste izdali ili pologi koje ste uplatili još nisu bili na izvodu, svaki unesite kao običnu isplatnicu ili uplatnicu, s datumom kad je nastao, i ostavite ga na čekanju. Pogledajte [Bankovna usklada](/banking/reconciliation/).

Za provjeru pogledajte karticu `Bank and Cash Accounts`. `Cleared balance` treba biti jednak izvodu, a `Actual balance` saldu u vašim starim knjigama, pri čemu razliku čine `Pending deposits` i `Pending withdrawals`.

## Kupci i dobavljači

Za kupca ne postoji jedno jedino „početno stanje”. Manager mora znati koji su računi neplaćeni kako bi se uplate mogle povezati s njima i kako bi izvodi otvorenih stavaka i izvještaji o starosti potraživanja bili točni.

1. Svaki račun koji je na početku bio neplaćen kreirajte na kartici `Sales Invoices` s njegovim **izvornim** datumom izdavanja, datumom dospijeća i referencom.
2. Ako je račun bio djelomično plaćen, idite na `Settings` → `Starting Balances` → `Sales Invoices`, kliknite `New Starting Balance`, odaberite račun i u polje `Partial payment` unesite već primljeni iznos.

Isto učinite za dobavljače na kartici `Purchase Invoices`.

Kupac koji vam je platio unaprijed, ili kojemu ste dugovali povrat, unosi se kao odobrenje.

::: warning Stari računi i ovogodišnja dobit
Račun s datumom prije vašeg početnog datuma nosi svoj prihod na taj raniji datum. Ako vaša kartica `Summary` prikazuje cijelo razdoblje, taj je prihod uključen u iznos dobiti. Da ga izostavite, postavite razdoblje sažetka na tekuću poslovnu godinu: na kartici `Summary` kliknite `Edit`, označite `Show balances for specified period` i postavite datume. Pogledajte [Kartica Sažetak](/reports/summary/).
:::

## Zalihe

Za svaki artikl, pod `Settings` → `Starting Balances` → `Inventory Items`:

1. Odaberite `Inventory Item`.
2. Označite `Qty on hand` i unesite količinu na svakoj lokaciji.
3. Ako ste kupili robu koja još nije stigla, označite `Qty to receive` i unesite je po dobavljačima. Ako ste prodali robu koju još niste predali, označite `Qty to deliver` i unesite je po kupcima.
4. Unesite `Average cost` po jedinici. Manager prikazuje `Qty owned` i `Total cost`.

Zatim artiklu dodajte jedinični trošak kako bi vaše prve prodaje imale trošak: pogledajte [Obračun troška zaliha](/inventory/costing/).

::: warning I stari računi pomiču zalihe
Neplaćeni račun koji unesete s izvornim datumom i dalje računa svoje artikle. Stari izlazni račun skida svoje jedinice sa zaliha, a stari ulazni račun stavlja svoje jedinice na zalihe, povrh početnog stanja. Početna količina artikla zato je količina **prije** tih računa:

- onome što ste prebrojili dodajte jedinice sa starih neplaćenih izlaznih računa, i
- izostavite jedinice sa starih neplaćenih ulaznih računa.

Ako je roba već bila predana ili zaprimljena, na starom računu označite `Also acts as delivery note` ili `Also acts as goods receipt`. Zatim provjerite odgovara li `Qty on hand` na kartici `Inventory Items` onome što je na vaš početni datum stvarno bilo na polici.
:::

## Osnovna sredstva

Svako sredstvo najprije kreirajte na kartici `Fixed Assets`. Zatim pod `Starting Balances` → `Fixed Assets` unesite njegov izvorni `Acquisition cost` i `Accumulated depreciation` do početnog datuma. Razlika je njegova knjigovodstvena vrijednost.

## Sve ostalo u bilanci

Krediti, porezne obveze, obračunati troškovi, plaćeni predujmovi: otvorite konto u kontnom planu, a zatim unesite njegov saldo pod `Balance Sheet Accounts`.

Za konto `Tax payable` najjednostavnije je ono što ste na početku dugovali poreznoj upravi unijeti kao potražni saldo tog konta.

## Kako se sve uravnotežuje

Svako početno stanje automatski knjiži svoju protustavku na konto `Retained earnings`. Nikad ne unosite iznos za uravnoteženje i ništa nije „izvan ravnoteže” dok ste na pola posla.

Kad sve unesete, konto `Retained earnings` jednak je imovini umanjenoj za obveze i za kapital vlasnika na početku, a tako i treba biti.

## Provjerite što ste unijeli

1. Otvorite `Reports` → `Balance Sheet` i kreirajte izvještaj s datumom dana koji prethodi vašem početnom datumu.
2. Usporedite ga stavku po stavku sa zaključnom bilancom iz starog sustava.
3. Usporedite ukupni iznos konta `Accounts receivable` sa starim popisom neplaćenih računa kupaca, a konta `Accounts payable` s neplaćenim računima dobavljača.

Ako se konto `Retained earnings` razlikuje od starog sustava, nešto nedostaje ili je uneseno na pogrešnu stranu, ili stara bilanca nije bila u ravnoteži. Pronađite uzrok i ispravite to početno stanje. Nemojte knjižiti ispravak na konto `Retained earnings` da biste iznose silom uskladili: time se pogreška prikriva, a neki drugi konto ostaje netočan.

## Ako vaš stari sustav može izvesti probnu bilancu

Koristite je kao kontrolni popis. Svaka stavka bilance u njoj mora završiti u Manageru kroz jedan od gore navedenih odjeljaka. Stavke računa dobiti i gubitka u probnoj bilanci na kraju godine već su sadržane u zadržanoj dobiti i ne unose se.

Ako počinjete usred godine i želite u Manageru imati ovogodišnje prihode i troškove do tog dana, unesite transakcije od početka godine ili proknjižite jednu temeljnicu s datumom dana koji prethodi vašem početnom datumu, s kumulativnim iznosima svakog konta prihoda i troškova od početka godine, uravnoteženu preko konta `Retained earnings`.
