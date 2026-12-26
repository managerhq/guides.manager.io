---
title: "Početna stanja"
description: "Kako postojeću firmu prenijeti u Manager. Izbor početnog datuma i unos onoga što ste tog dana imali i dugovali."
sourceHash: "54928ee58f72"
---
Potpuno nova firma nema šta prenositi: preskočite ovaj vodič. Firma koja već postoji ima salda u banci, neplaćene fakture, zalihe, opremu i dugove na dan kada počne koristiti Manager. To su njena početna stanja.

## Odaberite početni datum

Odaberite dan od kojeg će se svaka transakcija unositi u Manager. Najlakše je uzeti prvi dan finansijske godine, jer iznose možete preuzeti iz zaključnog bilansa stanja prethodne godine. Može poslužiti i prvi dan bilo kojeg mjeseca.

Vaša početna stanja su salda **na kraju prethodnog dana**.

Manager nema polje za početni datum. Početna stanja jednostavno se stavljaju ispred svake datirane transakcije. Početnog datuma se držite tako što ne unosite redovne transakcije s ranijim datumom.

## Gdje se unose početna stanja

Idite na `Settings` → `Starting Balances`. Ekran prikazuje po jedan odjeljak za svaku vrstu konta koja može imati početno stanje. Otvorite odjeljak i kliknite `New Starting Balance`.

| Odjeljak | Šta unosite |
|---|---|
| `Bank and Cash Accounts` | Račun i njegov `Cleared balance`: saldo na bankovnom izvodu na početku |
| `Sales Invoices` | Za fakturu koja je prije početka bila djelimično plaćena: faktura i `Partial payment` |
| `Purchase Invoices` | Isto, za račune dobavljača |
| `Inventory Items` | Količine i `Average cost` za svaki artikal |
| `Fixed Assets` | `Acquisition cost` i `Accumulated depreciation` za svako sredstvo |
| `Intangible Assets` | Trošak nabavke i akumuliranu amortizaciju |
| `Investments` | Količinu i `Market price` |
| `Employees` | Da li je saldo `Debit` ili `Credit`, i iznos |
| `Capital Accounts` (konta kapitala) | `Debit` ili `Credit`, i iznos |
| `Special Accounts` | `Debit` ili `Credit`, i iznos |
| `Balance Sheet Accounts` | Za konta koja ste sami kreirali: `Debit` ili `Credit`, i iznos |
| `Exchange Rates` | Kurs svake strane valute na početku |

Konta prihoda i rashoda nemaju početna stanja. Ona počinju od nule.

::: tip Duguje ili potražuje?
Imovina je dugovni saldo. Obaveze i kapital su potražni saldo. Zato je zajam koji dugujete potražni saldo. Plate koje dugujete zaposleniku su potražni saldo. Novac koji zaposlenik duguje vama je dugovni saldo.
:::

## Bankovni računi

U polje `Cleared balance` unesite saldo prikazan na bankovnom izvodu na kraju dana koji prethodi vašem početnom datumu.

Ako čekovi koje ste ispisali ili pologi koje ste uplatili još nisu bili na izvodu, unesite svaki kao redovnu isplatu ili priznanicu, s datumom kada je ispisan odnosno uplaćen, i ostavite ga na čekanju. Pogledajte [Usaglašavanje bankovnog računa](/banking/reconciliation/).

Za provjeru pogledajte karticu `Bank and Cash Accounts`. `Cleared balance` treba biti jednak izvodu, a `Actual balance` saldu u vašim starim knjigama, pri čemu razliku čine `Pending deposits` i `Pending withdrawals`.

## Kupci i dobavljači

Za kupca ne postoji jedno „početno stanje“. Manager mora znati koje su fakture neplaćene, kako bi se plaćanja mogla povezati s njima i kako bi izvodi kupaca i izvještaji o starosti potraživanja bili tačni.

1. Svaku fakturu koja je na početku bila neplaćena kreirajte na kartici `Sales Invoices` s njenim **izvornim** datumom izdavanja, datumom dospijeća i referencom.
2. Ako je faktura bila djelimično plaćena, idite na `Settings` → `Starting Balances` → `Sales Invoices`, kliknite `New Starting Balance`, odaberite fakturu i u polje `Partial payment` unesite već primljeni iznos.

Isto uradite za dobavljače pomoću `Purchase Invoices`.

Kupac koji vam je platio unaprijed, ili kojem ste dugovali povrat novca, unosi se kao knjižno odobrenje.

::: warning Stare fakture i ovogodišnja dobit
Faktura s datumom prije vašeg početnog datuma nosi svoj prihod na taj raniji datum. Ako vaša kartica `Summary` prikazuje cijelo razdoblje, taj prihod je uključen u iznos dobiti. Da biste ga izostavili, postavite period Sažetka na tekuću finansijsku godinu: na kartici `Summary` kliknite `Edit`, označite `Show balances for specified period` i postavite datume. Pogledajte [Kartica „Sažetak“](/reports/summary/).
:::

## Zalihe

Za svaki artikal, pod `Settings` → `Starting Balances` → `Inventory Items`:

1. Odaberite `Inventory Item`.
2. Označite `Qty on hand` i unesite količinu na svakoj lokaciji.
3. Ako ste kupili robu koja još nije stigla, označite `Qty to receive` i unesite je po dobavljaču. Ako ste prodali robu koju još niste predali, označite `Qty to deliver` i unesite je po kupcu.
4. Unesite `Average cost` po jedinici. Manager prikazuje `Qty owned` i `Total cost`.

Zatim dodajte cijenu po jedinici za artikal, kako bi vaše prve prodaje dobile trošak: pogledajte [Obračun troška zaliha](/inventory/costing/).

::: warning I stare fakture pomjeraju zalihe
Neplaćena faktura koju unesete s izvornim datumom i dalje računa svoje artikle zaliha. Stara prodajna faktura skida svoje jedinice sa zaliha, a stari račun nabavke dodaje svoje jedinice na zalihe, povrh početnog stanja. Zato je početna količina artikla količina **prije** tih faktura:

- onome što ste prebrojali dodajte jedinice sa starih neplaćenih prodajnih faktura, i
- izostavite jedinice sa starih neplaćenih računa nabavke.

Ako je roba već bila predana ili primljena, na staroj fakturi označite `Also acts as delivery note` ili `Also acts as goods receipt`. Zatim provjerite da li je `Qty on hand` na kartici `Inventory Items` jednak onome što je na vaš početni datum stvarno bilo na polici.
:::

## Stalna sredstva

Prvo kreirajte svako sredstvo na kartici `Fixed Assets`. Zatim pod `Starting Balances` → `Fixed Assets` unesite njegov izvorni `Acquisition cost` i `Accumulated depreciation` do početnog datuma. Razlika je njegova knjigovodstvena vrijednost.

## Sve ostalo u bilansu stanja

Zajmovi, porezni dug, obračunati troškovi, unaprijed plaćeni troškovi: kreirajte konto u kontnom planu, a zatim unesite njegov saldo pod `Balance Sheet Accounts`.

Za konto `Tax payable` najjednostavnije je ono što ste na početku dugovali poreznoj upravi unijeti kao potražni saldo tog konta.

## Kako se sve uravnotežuje

Svako početno stanje automatski knjiži svoju protustavku na konto `Retained earnings`. Nikada ne unosite iznos za izravnanje i ništa nije „van ravnoteže“ dok ste na pola posla.

Kada sve unesete, konto `Retained earnings` jednak je imovini umanjenoj za obaveze i za kapital vlasnika na početku, a tako i treba biti.

## Provjerite svoj rad

1. Otvorite `Reports` → `Balance Sheet` i kreirajte izvještaj s datumom dana koji prethodi vašem početnom datumu.
2. Uporedite ga red po red sa zaključnim bilansom stanja iz vašeg starog sistema.
3. Uporedite zbir konta `Accounts receivable` s vašom starom listom neplaćenih faktura kupaca, a `Accounts payable` s neplaćenim računima dobavljača.

Ako se konto `Retained earnings` razlikuje od starog sistema, nešto nedostaje ili je uneseno na pogrešnu stranu, ili stari bilans stanja nije bio u ravnoteži. Pronađite uzrok i ispravite to početno stanje. Nemojte knjižiti korekciju na konto `Retained earnings` da biste iznose natjerali da se slože: to prikriva grešku i ostavlja neki drugi konto pogrešnim.

## Ako vaš stari sistem može izvesti probni bilans

Koristite ga kao kontrolnu listu. Svaka stavka bilansa stanja u njemu mora dospjeti u Manager kroz jedan od gore navedenih odjeljaka. Stavke bilansa uspjeha u probnom bilansu na kraju godine već su sadržane u zadržanoj dobiti i ne unose se.

Ako počinjete usred godine i želite da ovogodišnji prihodi i rashodi do tog dana budu u Manageru, ili unesite transakcije od početka godine, ili proknjižite jedan unos u dnevnik s datumom dana koji prethodi vašem početnom datumu, sa zbirovima svakog konta prihoda i rashoda od početka godine, uravnotežen kontom `Retained earnings`.
