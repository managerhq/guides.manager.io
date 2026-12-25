---
title: "Tab Kratak Pregled"
description: "Kako da čitate prvi ekran svakog preduzeća, podesite period koji obuhvata i pomoću njega pronađete probleme."
sourceHash: "8e867a6b164a"
---
`Summary` je prvi tab svakog preduzeća. Prikazuje vaša dva glavna finansijska izveštaja jedan pored drugog, uvek ažurna:

| Levo: `Balance Sheet` | Desno: `Profit and Loss Statement` |
|---|---|
| Šta preduzeće ima i šta duguje | Šta je zaradilo i potrošilo |
| `Assets`, `Liabilities`, `Equity` | Prihodi, troškovi, `Net profit (loss)` |
| Stanje na određeni datum | Zbir za period |

Konta i njihov redosled potiču iz vašeg [kontnog okvira](/accountants/chart-of-accounts/).

## Kako se čita

Počnite od pet brojeva.

| Pogledajte | Govori vam |
|---|---|
| `Net profit (loss)` | Da li je preduzeće u periodu zaradilo ili izgubilo novac |
| `Cash & cash equivalents` | Koliko novca imate |
| `Accounts receivable` | Koliko vam kupci duguju |
| `Accounts payable` | Koliko dugujete dobavljačima |
| Ukupno `Equity` | Šta bi ostalo vlasnicima kada bi se sve prodalo i svaki dug platio po knjigovodstvenoj vrednosti |

Dve provere da su knjige u redu:

- Imovina = Obaveze + Kapital. U Manageru to uvek važi.
- Nema reda `Suspense`. Ako ga ima, nešto je nedovršeno: pogledajte [Privremeni račun](/accountants/suspense/).

Ako su vam ovi pojmovi novi, pročitajte [Računovodstvo za deset minuta](/concepts/the-big-picture/).

## Svaki broj je veza

Kliknite na bilo koji saldo da biste videli od čega se sastoji.

- `Accounts receivable` → lista kupaca sa saldima → fakture i uplate jednog kupca → dokument.
- Konto troškova → svaka transakcija knjižena na njega.
- `Retained earnings` → knjiženja prihoda i troškova koja stoje iza njega.

Dugme `Transactions` daje listu svih knjiženja u preduzeću.

## Podesite period

Novo preduzeće prikazuje sve što je ikada uneto. Za prvu godinu to je u redu. Posle toga bi strana bilansa uspeha prikazivala sve godine sabrane zajedno, pa zato podešavate period.

1. Na tabu `Summary` kliknite na `Edit`, pored naslova.
2. Označite `Show balances for specified period`.
3. U polje `From` unesite prvi dan tekuće poslovne godine.
4. Polje `To` (krajnji datum, na ekranu označen sa „Za“) ostavite na današnjem datumu ili izaberite neki datum. Sa današnjim datumom ekran je uvek aktuelan, a transakcije sa datumom u budućnosti izostavljaju se dok ne dođe njihov dan.
5. Kliknite na `Update`.

Bilans stanja se tada prikazuje na datum iz polja `To`, a bilans uspeha obuhvata period od datuma `From` do datuma `To`.

Na početku svake poslovne godine vratite se ovde i pomerite datum `From` unapred. To je sve što je potrebno da biste u Manageru započeli novu godinu: pogledajte [Kraj godine](/accountants/year-end/).

::: tip Prešli ste sa drugog sistema?
Ako ste uneli stare neplaćene fakture sa datumom pre početnog datuma, odmah podesite period. U suprotnom je prihod sa tih starih faktura uključen u prikazanu dobit.
:::

## Ostale opcije u obrascu Uređivanje

| Opcija | Čemu služi |
|---|---|
| `Show balances on cash basis` | Izostavlja neplaćene fakture, pa se prihodi i troškovi računaju kada su plaćeni. Samo za prikaz. Pogledajte [Dobit nije novac](/concepts/profit-vs-cash/) |
| `Show account codes` | Prikazuje šifru svakog konta pored njegovog naziva |
| `Exclude zero balances` | Sakriva konta na kojima nema ničega |
| `Groups to collapse` | Prikazuje izabrane grupe svaku u po jednom redu, za kraći ekran |

## Zadržana Dobit i neto dobit

Konto `Retained earnings` na levoj strani već uključuje iznos `Net profit (loss)` prikazan na desnoj. Dobit pripada vlasnicima, pa je deo kapitala od trenutka kada je ostvarena. Manager nema korak kojim se ona na kraju godine „prenosi“.

## Kratak Pregled nije izveštaj koji šaljete

To je radni ekran. Za izveštaj koji ćete odštampati, poslati e-poštom ili predati banci koristite tab `Reports`: pogledajte [Finansijski izveštaji](/reports/financial-statements/).

## Sakrivanje iznosa

Dve male ikone pri vrhu radne površine pomažu kada vam neko gleda preko ramena ili kada delite ekran: jedna skuplja listu tabova, a druga sakriva finansijske iznose.
