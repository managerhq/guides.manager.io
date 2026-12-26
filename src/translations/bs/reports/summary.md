---
title: "Kartica „Sažetak“"
description: "Kako čitati prvi ekran svakog poslovanja, postaviti period koji obuhvata i koristiti ga za pronalaženje problema."
sourceHash: "8e867a6b164a"
---
`Summary` je prva kartica svakog poslovanja. Prikazuje vaša dva glavna finansijska izvještaja jedan pored drugog, uvijek ažurna:

| Lijevo: `Balance Sheet` | Desno: `Profit and Loss Statement` |
|---|---|
| Šta firma ima i šta duguje | Šta je zaradila i potrošila |
| `Assets`, `Liabilities`, `Equity` | Prihodi, rashodi, `Net profit (loss)` |
| Stanje na određeni datum | Zbir za neki period |

Konta i njihov redoslijed dolaze iz vašeg [kontnog plana](/accountants/chart-of-accounts/).

## Kako je čitati

Počnite s pet brojeva.

| Pogledajte | Govori vam |
|---|---|
| `Net profit (loss)` | Da li je firma u periodu zaradila ili izgubila novac |
| `Cash & cash equivalents` | Koliko novca imate |
| `Accounts receivable` | Koliko vam kupci duguju |
| `Accounts payable` | Koliko dugujete dobavljačima |
| Ukupno `Equity` | Šta bi ostalo vlasnicima kada bi se sve prodalo i svaki dug platio po knjigovodstvenoj vrijednosti |

Dvije provjere da su knjige u redu:

- Imovina = Obaveze + Kapital. U Manageru to uvijek vrijedi.
- Nema reda `Suspense`. Ako ga ima, nešto je nedovršeno: pogledajte [Prolazni konto](/accountants/suspense/).

Ako su vam ovi izrazi novi, pročitajte [Računovodstvo za deset minuta](/concepts/the-big-picture/).

## Svaki broj je link

Kliknite na bilo koji saldo da vidite od čega se sastoji.

- `Accounts receivable` → lista kupaca sa saldom → fakture i uplate jednog kupca → dokument.
- Konto rashoda → svaka transakcija proknjižena na njega.
- `Retained earnings` → knjiženja prihoda i rashoda koja stoje iza tog iznosa.

Dugme `Transactions` prikazuje svako knjiženje u poslovanju.

## Postavite period

Novo poslovanje prikazuje sve što je ikada uneseno. To je u redu za prvu godinu. Nakon toga bi strana bilansa uspjeha prikazivala sve godine zbrojene zajedno, pa zato postavljate period.

1. Na kartici `Summary` kliknite `Edit`, pored naslova.
2. Označite `Show balances for specified period`.
3. U polje `From` unesite prvi dan vaše tekuće poslovne godine.
4. Polje `To` (do) ostavite na današnjem danu ili odaberite datum. S današnjim danom ekran je uvijek ažuran, a transakcije s datumom u budućnosti izostavljaju se dok njihov dan ne dođe.
5. Kliknite `Update`.

Bilans stanja se tada prikazuje na datum iz polja `To`, a bilans uspjeha obuhvata period od datuma `From` do datuma `To`.

Na početku svake poslovne godine vratite se i pomjerite datum `From` unaprijed. To je sve što je potrebno za početak nove godine u Manageru: pogledajte [Kraj godine](/accountants/year-end/).

::: tip Prešli ste s drugog sistema?
Ako ste unijeli stare neplaćene fakture s datumom prije vašeg datuma početka, odmah postavite period. U suprotnom je prihod s tih starih faktura uključen u prikazanu dobit.
:::

## Ostale opcije na obrascu „Uredi“

| Opcija | Čemu služi |
|---|---|
| `Show balances on cash basis` | Izostavlja neplaćene fakture, pa se prihodi i rashodi računaju kada su plaćeni. Samo za prikaz. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/) |
| `Show account codes` | Prikazuje šifru svakog konta pored njegovog naziva |
| `Exclude zero balances` | Sakriva konta na kojima nema ničega |
| `Groups to collapse` | Prikazuje odabrane grupe kao po jedan red, za kraći ekran |

## Zadržana dobit i neto dobit

`Retained earnings` na lijevoj strani već uključuje iznos `Net profit (loss)` prikazan na desnoj. Dobit pripada vlasnicima, pa je dio kapitala od trenutka kada je ostvarena. Manager nema korak koji je na kraju godine „prenosi“.

## Sažetak nije izvještaj koji šaljete

To je radni ekran. Za izvještaj koji ćete odštampati, poslati emailom ili dati banci koristite karticu `Reports`: pogledajte [Finansijski izvještaji](/reports/financial-statements/).

## Sakrivanje iznosa

Dvije male ikone pri vrhu radnog prostora pomažu kada vam neko gleda preko ramena ili kada dijelite ekran: jedna sažima listu kartica, a druga sakriva finansijske iznose.
