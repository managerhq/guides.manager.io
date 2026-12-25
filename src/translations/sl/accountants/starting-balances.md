---
title: "Otvoritveni saldi"
description: "Kako obstoječe podjetje prenesete v Manager. Izbira začetnega datuma in vnos tega, kar ste na ta dan imeli in dolgovali."
sourceHash: "54928ee58f72"
---
Povsem novo podjetje nima česa prenašati: ta vodnik preskočite. Podjetje, ki že obstaja, ima na dan, ko začne uporabljati Manager, salde na bančnih računih, neplačane račune, zaloge, opremo in dolgove. To so njegovi otvoritveni saldi.

## Izberite začetni datum

Izberite dan, od katerega naprej bo vsaka transakcija vnesena v Manager. Najlažji je prvi dan poslovnega leta, ker lahko številke vzamete iz zaključne bilance stanja prejšnjega leta. Primeren je tudi prvi dan katerega koli meseca.

Vaši otvoritveni saldi so saldi **ob koncu prejšnjega dne**.

Manager nima polja za začetni datum. Otvoritveni saldi so preprosto postavljeni pred vsako datirano transakcijo. Začetnega datuma se držite tako, da ne vnašate običajnih transakcij z datumom pred njim.

## Kje se vnašajo otvoritveni saldi

Pojdite na `Settings` → `Starting Balances`. Zaslon prikaže razdelek za vsako vrsto konta, ki lahko ima otvoritveni saldo. Odprite razdelek in kliknite `New Starting Balance`.

| Razdelek | Kaj vnesete |
|---|---|
| `Bank and Cash Accounts` | Račun in njegov `Cleared balance`: saldo na bančnem izpisku ob začetku |
| `Sales Invoices` | Za račun, ki je bil pred začetkom delno plačan: račun in `Partial payment` |
| `Purchase Invoices` | Enako, za račune dobaviteljev |
| `Inventory Items` | Količine in `Average cost` za vsak artikel |
| `Fixed Assets` | `Acquisition cost` in `Accumulated depreciation` za vsako sredstvo |
| `Intangible Assets` | Nabavno vrednost in nabrano amortizacijo |
| `Investments` | Količino in `Market price` |
| `Employees` | Ali je saldo `Debit` ali `Credit`, in znesek |
| `Capital Accounts` | `Debit` ali `Credit` in znesek |
| `Special Accounts` | `Debit` ali `Credit` in znesek |
| `Balance Sheet Accounts` | Za konte, ki ste jih ustvarili sami: `Debit` ali `Credit` in znesek |
| `Exchange Rates` | Tečaj za vsako tujo valuto ob začetku |

Prihodkovni in stroškovni konti nimajo otvoritvenih saldov. Začnejo z ničlo.

::: tip V breme ali v dobro?
Sredstva imajo saldo v breme. Obveznosti in kapital imajo saldo v dobro. Posojilo, ki ga dolgujete, je torej v dobro. Plača, ki jo dolgujete zaposlenemu, je v dobro. Denar, ki ga zaposleni dolguje vam, je v breme.
:::

## Bančni računi

V polje `Cleared balance` vnesite saldo, ki ga bančni izpisek kaže ob koncu dne pred vašim začetnim datumom.

Če čekov, ki ste jih izdali, ali pologov, ki ste jih opravili, še ni bilo na izpisku, vnesite vsakega kot običajno plačilo ali prejem z datumom, ko je nastal, in ga pustite kot čakajočega. Glejte [Uskladitev bančnega računa](/banking/reconciliation/).

Za preverjanje poglejte zavihek `Bank and Cash Accounts`. `Cleared balance` mora biti enak izpisku, `Actual balance` pa saldu v vaših starih knjigah, pri čemer razliko pojasnita `Pending deposits` in `Pending withdrawals`.

## Stranke in dobavitelji

Enega samega »otvoritvenega salda« za stranko ni. Manager mora vedeti, kateri računi so neplačani, da je plačila mogoče povezati z njimi ter da so izpiski in poročila o starosti terjatev pravilni.

1. Vsak račun, ki je bil ob začetku neplačan, ustvarite na zavihku `Sales Invoices` z njegovim **prvotnim** datumom izdaje, rokom zapadlosti in številko.
2. Če je bil račun delno plačan, pojdite na `Settings` → `Starting Balances` → `Sales Invoices`, kliknite `New Starting Balance`, izberite račun in v polje `Partial payment` vnesite že prejeti znesek.

Enako storite za dobavitelje na zavihku `Purchase Invoices`.

Stranko, ki vam je plačala vnaprej ali ki ste ji dolgovali vračilo, vnesete kot dobropis.

::: warning Stari računi in letošnji dobiček
Račun z datumom pred vašim začetnim datumom nosi svoj prihodek na ta zgodnejši datum. Če vaš zavihek `Summary` prikazuje celotno obdobje, je ta prihodek vključen v znesek dobička. Da ga izpustite, obdobje povzetka nastavite na tekoče poslovno leto: na zavihku `Summary` kliknite `Edit`, označite `Show balances for specified period` in nastavite datuma. Glejte [Zavihek Povzetek](/reports/summary/).
:::

## Zaloge

Za vsak artikel pod `Settings` → `Starting Balances` → `Inventory Items`:

1. V polju `Inventory Item` izberite artikel.
2. Označite `Qty on hand` in vnesite količino na vsaki lokaciji.
3. Če ste kupili blago, ki še ni prispelo, označite `Qty to receive` in ga vnesite po dobaviteljih. Če ste prodali blago, ki ga še niste izročili, označite `Qty to deliver` in ga vnesite po strankah.
4. V polje `Average cost` vnesite povprečni strošek na enoto. Manager prikaže polji `Qty owned` in `Total cost`.

Nato artiklu dodajte strošek na enoto, da bodo vaše prve prodaje imele nabavno vrednost: glejte [Vrednotenje zalog](/inventory/costing/).

::: warning Tudi stari računi premikajo zalogo
Neplačan račun, ki ga vnesete s prvotnim datumom, še vedno upošteva svoje artikle na zalogi. Star izdani račun vzame svoje enote iz zaloge, star prejeti račun pa jih doda v zalogo, in to poleg otvoritvenega salda. Začetna količina artikla je zato količina **pred** temi računi:

- enote s starih neplačanih izdanih računov prištejte temu, kar ste prešteli, in
- enote s starih neplačanih prejetih računov izpustite.

Če je bilo blago že izročeno ali prejeto, na starem računu označite `Also acts as delivery note` oziroma `Also acts as goods receipt`. Nato preverite, ali je `Qty on hand` na zavihku `Inventory Items` enaka temu, kar je bilo na vaš začetni datum zares na polici.
:::

## Opredmetena sredstva

Vsako sredstvo najprej ustvarite na zavihku `Fixed Assets`. Nato pod `Starting Balances` → `Fixed Assets` vnesite njegov prvotni `Acquisition cost` in `Accumulated depreciation` do začetnega datuma. Razlika je njegova knjigovodska vrednost.

## Vse drugo v bilanci stanja

Posojila, dolgovani davki, vnaprej vračunani stroški, predplačila: ustvarite konto v kontnem načrtu in nato vnesite njegov saldo v razdelku `Balance Sheet Accounts`.

Pri kontu `Tax payable` je najpreprosteje, da to, kar ste ob začetku dolgovali davčnemu organu, vnesete kot saldo v dobro tega konta.

## Kako se uravnoteži

Vsak otvoritveni saldo svojo protiknjižbo samodejno knjiži na konto `Retained earnings`. Nikoli ne vnašate izravnalnega zneska in nič ni »neuravnoteženo«, dokler ste sredi dela.

Ko vnesete vse, je `Retained earnings` enak sredstvom, zmanjšanim za obveznosti in za kapital lastnikov ob začetku, in tak tudi mora biti.

## Preverite svoje delo

1. Odprite `Reports` → `Balance Sheet` in ustvarite poročilo z datumom dneva pred vašim začetnim datumom.
2. Vrstico za vrstico ga primerjajte z zaključno bilanco stanja iz vašega starega sistema.
3. Skupni znesek konta `Accounts receivable` primerjajte s starim seznamom neplačanih računov strank, znesek konta `Accounts payable` pa z neplačanimi računi dobaviteljev.

Če se `Retained earnings` razlikuje od starega sistema, nekaj manjka ali je vneseno na napačno stran ali pa stara bilanca stanja ni bila uravnotežena. Poiščite vzrok in popravite ta otvoritveni saldo. Ne knjižite popravka na konto `Retained earnings`, da bi številke na silo uskladili: to napako skrije in pusti napačen saldo na nekem drugem kontu.

## Če vaš stari sistem lahko izvozi bruto bilanco

Uporabite jo kot kontrolni seznam. Vsaka vrstica bilance stanja v njej mora prek enega od zgornjih razdelkov priti v Manager. Vrstice poslovnega izida v bruto bilanci ob koncu leta so že v zadržanem dobičku in se ne vnašajo.

Če začnete sredi leta in želite v Managerju imeti letošnje prihodke in stroške do tega dne, bodisi vnesite transakcije od začetka leta bodisi knjižite eno temeljnico z datumom dneva pred vašim začetnim datumom, v kateri so kumulativni zneski vsakega prihodkovnega in stroškovnega konta od začetka leta, uravnoteženi s kontom `Retained earnings`.
