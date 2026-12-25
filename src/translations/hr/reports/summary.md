---
title: "Kartica Sažetak"
description: "Kako čitati prvi zaslon svake tvrtke, postaviti razdoblje koje obuhvaća i pomoću njega pronaći probleme."
sourceHash: "8e867a6b164a"
---
`Summary` je prva kartica svake tvrtke. Prikazuje vaša dva glavna financijska izvještaja jedan pokraj drugoga, uvijek ažurna:

| Lijevo: `Balance Sheet` | Desno: `Profit and Loss Statement` |
|---|---|
| Što tvrtka ima i što duguje | Što je zaradila i potrošila |
| `Assets`, `Liabilities`, `Equity` | Prihodi, rashodi, `Net profit (loss)` |
| Stanje na određeni datum | Zbroj za neko razdoblje |

Konta i njihov redoslijed proizlaze iz vašeg [kontnog plana](/accountants/chart-of-accounts/).

## Kako ga čitati

Počnite s pet brojeva.

| Pogledajte | Govori vam |
|---|---|
| `Net profit (loss)` | Je li tvrtka u razdoblju zaradila ili izgubila novac |
| `Cash & cash equivalents` | Koliko novca imate |
| `Accounts receivable` | Koliko vam kupci duguju |
| `Accounts payable` | Koliko dugujete dobavljačima |
| Ukupno `Equity` | Što bi ostalo vlasnicima kada bi se sve prodalo i svaki dug platio po knjigovodstvenoj vrijednosti |

Dvije provjere da su knjige uredne:

- Imovina = Obveze + Kapital. U Manageru to vrijedi uvijek.
- Nema retka `Suspense`. Ako ga ima, nešto je nedovršeno: pogledajte [Prijelazni konto](/accountants/suspense/).

Ako su vam ti pojmovi novi, pročitajte [Računovodstvo u deset minuta](/concepts/the-big-picture/).

## Svaki je broj poveznica

Kliknite bilo koji saldo da biste vidjeli od čega se sastoji.

- `Accounts receivable` → popis kupaca sa saldom → računi i uplate jednog kupca → dokument.
- Konto rashoda → svaka transakcija knjižena na njega.
- `Retained earnings` → knjiženja prihoda i rashoda koja stoje iza nje.

Gumb `Transactions` navodi svako knjiženje u tvrtki.

## Postavljanje razdoblja

Nova tvrtka prikazuje sve što je ikad uneseno. Za prvu godinu to je u redu. Nakon toga bi strana računa dobiti i gubitka prikazivala sve godine zbrojene, pa zato postavljate razdoblje.

1. Na kartici `Summary` kliknite `Edit`, pokraj naslova.
2. Označite `Show balances for specified period`.
3. U polje `From`, početni datum razdoblja, unesite prvi dan svoje tekuće poslovne godine.
4. Polje `To`, završni datum razdoblja, ostavite na današnjem danu ili odaberite datum. Uz današnji dan zaslon je uvijek aktualan, a transakcije s budućim datumom izostavljaju se dok njihov dan ne dođe.
5. Kliknite `Update`.

Bilanca se tada prikazuje na datum iz polja `To`, a račun dobiti i gubitka obuhvaća razdoblje između datuma u poljima `From` i `To`.

Na početku svake poslovne godine vratite se i pomaknite datum u polju `From` unaprijed. To je sve što je potrebno za početak nove godine u Manageru: pogledajte [Kraj godine](/accountants/year-end/).

::: tip Prešli ste s drugog sustava?
Ako ste unijeli stare neplaćene račune s datumom prije svojeg početnog datuma, odmah postavite razdoblje. U protivnom prihod s tih starih računa ulazi u prikazanu dobit.
:::

## Ostale opcije na obrascu za uređivanje

| Opcija | Čemu služi |
|---|---|
| `Show balances on cash basis` | Izostavlja neplaćene račune, pa se prihodi i rashodi računaju kada su plaćeni. Samo za prikaz. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/) |
| `Show account codes` | Prikazuje šifru svakog konta pokraj njegova naziva |
| `Exclude zero balances` | Skriva konta na kojima nema ničega |
| `Groups to collapse` | Prikazuje odabrane grupe svaku kao jedan redak, radi kraćeg zaslona |

## Zadržana dobit i neto dobit

`Retained earnings` na lijevoj strani već uključuje stavku `Net profit (loss)` prikazanu na desnoj. Dobit pripada vlasnicima, pa je dio kapitala od trenutka kada je ostvarena. Manager nema korak kojim se ona na kraju godine „prenosi”.

## Sažetak nije izvještaj koji šaljete

To je radni zaslon. Za izvještaj koji ćete ispisati, poslati e-poštom ili dati banci koristite karticu `Reports`: pogledajte [Financijski izvještaji](/reports/financial-statements/).

## Skrivanje iznosa

Dvije male ikone pri vrhu radnog područja pomažu kada vam netko gleda preko ramena ili kada dijelite zaslon: jedna sažima popis kartica, a druga skriva financijske iznose.
