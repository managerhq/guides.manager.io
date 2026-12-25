---
title: "Kraj godine i zadržana dobit"
navTitle: "Kraj godine"
description: "Manager nema knjiženje zaključka. Kako funkcioniše zadržana dobit, šta da uradite na kraju poslovne godine i kontrolna lista."
sourceHash: "44fa56712d7b"
---
U mnogim računovodstvenim sistemima godina se „zaključuje“: postupak prenosi dobit godine u zadržanu dobit i vraća konta prihoda i troškova na nulu. Manager nema takav postupak, jer mu nije potreban.

## Kako to funkcioniše

Svaki iznos proknjižen na konto prihoda ili troškova u istom trenutku se uračunava i u konto `Retained earnings` u bilansu stanja.

Dakle:

- **Bilans stanja uvek sadrži dobit do tog datuma.** Na bilo koji datum, `Retained earnings` čine sva dobit i gubitak ikada evidentirani do tog datuma, uvećani za sve što je direktno proknjiženo na konto `Retained earnings`.
- **Bilans uspeha samo sabira raspon datuma.** Za period od 1. januara do 31. decembra prikazuje tu godinu. Nova godina počinje od nule zato što zatražite druge datume.

::: owner
Zamislite automobil. Brojač ukupne kilometraže prikazuje svaki ikada pređeni kilometar: to je zadržana dobit. Dnevni brojač prikazuje kilometre od trenutka kada ste poslednji put odlučili da počnete brojanje: to je bilans uspeha. Početak nove godine je pritisak na dugme dnevnog brojača. Brojaču ukupne kilometraže ne dešava se ništa.
:::

Na tabu `Summary`, iznos `Net profit (loss)` na desnoj strani već je sadržan u kontu `Retained earnings` na levoj strani.

## Šta u Manageru znači „prelazak u novu godinu“

Samo jedno: promenite datume koje posmatrate.

1. Na tabu `Summary` kliknite na `Edit`.
2. Označite `Show balances for specified period`.
3. U polje `From` unesite prvi dan nove poslovne godine.
4. Kliknite na `Update`.

Za izveštaje napravite novi izveštaj ili kopirajte prošlogodišnji i promenite mu datume.

## Dobit godine odvojeno od ranijih godina

Bilans stanja prikazuje jedan iznos za `Retained earnings`. Da biste videli od čega se sastoji, upotrebite `Reports` → `Statement of Changes in Equity`. Za zadržanu dobit taj izveštaj prikazuje saldo na početku perioda, dobit ili gubitak perioda, ostale promene i saldo na kraju.

## Prenos dobiti vlasnicima

Šta se dešava sa dobiti zavisi od vrste preduzeća. Ništa od ovoga nije automatsko.

| Preduzeće | Šta se obično dešava | Kako |
|---|---|---|
| Preduzetnik | Dobit pripada vlasniku. Mnogi je ostavljaju na kontu `Retained earnings`; neki je prenose na vlasnikov račun kapitala | Nalog za knjiženje: duguje `Retained earnings`, potražuje `Capital Accounts` → vlasnik |
| Ortačko društvo | Dobit se deli među ortacima prema ugovoru | Nalog za knjiženje: duguje `Retained earnings`, potražuje račun kapitala svakog ortaka |
| Privredno društvo | Dobit ostaje na kontu `Retained earnings` dok se ne objavi dividenda | Nalog za knjiženje: duguje `Retained earnings`, potražuje konto „Obaveze za dividende“ |

Razrađeni primeri nalaze se u vodiču [Nalozi za knjiženje](/accountants/journal-entries/).

## Jednostavnija postavka za preduzetnike

Ako ste jedini vlasnik, sva dobit je vaša, kao i sve što je na kontu `Retained earnings`. Tada možete u potpunosti bez računa kapitala i bez prenosa na kraju godine.

1. Idite na `Settings` → `Chart of Accounts`, kliknite na `Edit` pored konta `Retained earnings` i preimenujte ga, na primer u „Kapital vlasnika“.
2. Kada unosite novac u preduzeće, evidentirajte uplatu na tom kontu. Kada podižete novac, evidentirajte isplatu na njemu.
3. Tim stavkama dajte ujednačen opis, na primer „Podizanja“ i „Uneta sredstva“.

Bilans stanja tada ima samo jedan red kapitala. Da biste videli koliko ste ove godine podigli, napravite `Statement of Changes in Equity` za tu godinu: promene na kontu sabiraju se po opisu, pa se sve stavke sa opisom „Podizanja“ pojavljuju kao jedan iznos pored dobiti godine.

Ovo odgovara samo preduzeću sa jednim vlasnikom. Kada postoje ortaci ili akcionari, morate znati udeo svakog od njih, a tome služe [računi kapitala](/assets/capital-accounts/).

## Kontrolna lista za kraj godine

| Korak | Vodič |
|---|---|
| Usaglasite svaki bankarski račun sa izvodom na datum kraja godine | [Bankarsko usaglašavanje](/banking/reconciliation/) |
| Raščistite `Suspense` i neraspoređene bankarske transakcije | [Privremeni račun](/accountants/suspense/) |
| Pregledajte `Aged Receivables`. Otpišite dugove koji neće biti plaćeni | [Kupci](/sales/customers/) |
| Pregledajte `Aged Payables`. Proverite da li ima faktura dobavljača koje još nisu unete | [Dobavljači](/purchases/suppliers/) |
| Popišite zalihe. Otpišite manjkove. Pokrenite `Inventory Cost Correction` | [Obračun troškova zaliha](/inventory/costing/) |
| Unesite amortizaciju za godinu | [Stalna imovina i amortizacija](/assets/fixed-assets/) |
| Unesite obračunate i unapred plaćene troškove | [Nalozi za knjiženje](/accountants/journal-entries/) |
| Unesite devizne kurseve na datum kraja godine, ako imate strane valute | [Podešavanje valuta](/currencies/setup/) |
| Uporedite `Tax payable` sa svojim poreskim prijavama | [Poreski izveštaji](/tax/tax-reports/) |
| Izradite bilans uspeha, bilans stanja i probni bilans | [Finansijski izveštaji](/reports/financial-statements/) |
| Napravite rezervnu kopiju i sačuvajte je | [Rezervna kopija i vraćanje podataka](/admin/backup/) |
| Podesite datum zatvaranja na datum kraja godine | [Datum zatvaranja](/accountants/lock-date/) |
| Pomerite period taba `Summary` na novu godinu | Gore |
