---
title: "Kraj godine i zadržana dobit"
navTitle: "Kraj godine"
description: "Manager nema zaključno knjiženje. Kako funkcioniše zadržana dobit, šta uraditi na kraju finansijske godine i kontrolna lista."
sourceHash: "44fa56712d7b"
---
U mnogim računovodstvenim sistemima „zaključujete godinu“: postupak prenosi dobit godine u zadržanu dobit i vraća konta prihoda i rashoda na nulu. Manager nema takav postupak, jer mu nije potreban.

## Kako to funkcioniše

Svaki iznos proknjižen na konto prihoda ili rashoda istog se trenutka računa i u konto `Retained earnings` u bilansu stanja.

Dakle:

- **Bilans stanja uvijek uključuje dobit do tog dana.** Na bilo koji datum, `Retained earnings` je sva dobit i gubitak ikada evidentirani do tog datuma, uvećani za sve što je proknjiženo direktno na konto `Retained earnings`.
- **Bilans uspjeha samo sabira raspon datuma.** Za period od 1. januara do 31. decembra prikazuje tu godinu. Nova godina počinje od nule zato što zatražite druge datume.

::: owner
Zamislite automobil. Brojač kilometara pokazuje svaki ikada pređeni kilometar: to je zadržana dobit. Dnevni brojač pokazuje kilometre otkako ste posljednji put odlučili početi brojati: to je bilans uspjeha. Početak nove godine je pritisak na dugme dnevnog brojača. Brojaču kilometara se ništa ne dešava.
:::

Na kartici `Summary`, `Net profit (loss)` s desne strane već je sadržana u kontu `Retained earnings` s lijeve strane.

## Šta u Manageru znači „prelazak u novu godinu“

Jedno: promijenite datume koje gledate.

1. Na kartici `Summary` kliknite `Edit`.
2. Označite `Show balances for specified period`.
3. Postavite `From` na prvi dan nove finansijske godine.
4. Kliknite `Update`.

Za izvještaje kreirajte novi izvještaj, ili klonirajte prošlogodišnji i promijenite mu datume.

## Dobit godine odvojeno od ranijih godina

Bilans stanja prikazuje jedan iznos za `Retained earnings`. Da vidite od čega se sastoji, koristite `Reports` → `Statement of Changes in Equity`. Za zadržanu dobit prikazuje saldo na početku perioda, dobit ili gubitak perioda, ostale promjene i saldo na kraju.

## Prijenos dobiti vlasnicima

Šta će biti s dobiti zavisi od vrste firme. Ništa od ovoga nije automatsko.

| Firma | Šta se obično dešava | Kako |
|---|---|---|
| Samostalni preduzetnik | Dobit pripada vlasniku. Mnogi je ostave na kontu `Retained earnings`; neki je prenesu na vlasnikov konto kapitala | Unos u dnevnik: duguje `Retained earnings`, potražuje `Capital Accounts` (konta kapitala) → vlasnik |
| Ortačko društvo | Dobit se dijeli između ortaka prema ugovoru | Unos u dnevnik: duguje `Retained earnings`, potražuje konto kapitala svakog ortaka |
| Privredno društvo | Dobit ostaje na kontu `Retained earnings` dok se ne objavi dividenda | Unos u dnevnik: duguje `Retained earnings`, potražuje konto „Obaveze za dividende“ |

Razrađeni primjeri nalaze se u vodiču [Unosi u dnevnik](/accountants/journal-entries/).

## Jednostavnija postavka za samostalne preduzetnike

Ako ste jedini vlasnik, sva dobit je vaša, a tako i sve što je na kontu `Retained earnings`. Tada možete u potpunosti bez konta kapitala i prijenosa na kraju godine.

1. Idite na `Settings` → `Chart of Accounts`, kliknite `Edit` pored `Retained earnings` i preimenujte ga, na primjer u „Kapital vlasnika“.
2. Kada u firmu unesete novac, evidentirajte priznanicu na taj konto. Kada novac podignete, evidentirajte isplatu na njega.
3. Tim redovima dajte dosljedan opis, kao što su „Povlačenja“ i „Unesena sredstva“.

Bilans stanja tada ima samo jednu stavku kapitala. Da vidite koliko ste ove godine podigli, kreirajte `Statement of Changes in Equity` za tu godinu: promjene na kontu zbrajaju se po opisu, pa se svi redovi s opisom „Povlačenja“ pojavljuju kao jedan iznos pored dobiti godine.

Ovo odgovara samo firmi s jednim vlasnikom. Kada postoje ortaci ili dioničari, morate znati udio svake osobe, a upravo tome služe [konta kapitala](/assets/capital-accounts/).

## Kontrolna lista za kraj godine

| Korak | Vodič |
|---|---|
| Usaglasite svaki bankovni račun s njegovim izvodom na datum kraja godine | [Usaglašavanje bankovnog računa](/banking/reconciliation/) |
| Ispraznite `Suspense` i nekategorisane bankovne transakcije | [Prolazni konto](/accountants/suspense/) |
| Pregledajte `Aged Receivables`. Otpišite dugove koji neće biti plaćeni | [Kupci](/sales/customers/) |
| Pregledajte `Aged Payables`. Provjerite ima li računa dobavljača koji još nisu uneseni | [Dobavljači](/purchases/suppliers/) |
| Prebrojte zalihe. Otpišite manjkove. Pokrenite `Inventory Cost Correction` | [Obračun troška zaliha](/inventory/costing/) |
| Unesite amortizaciju za godinu | [Stalna sredstva i amortizacija](/assets/fixed-assets/) |
| Unesite obračunate i unaprijed plaćene troškove | [Unosi u dnevnik](/accountants/journal-entries/) |
| Unesite kurseve na datum kraja godine, ako imate strane valute | [Podešavanje valuta](/currencies/setup/) |
| Provjerite `Tax payable` prema svojim poreznim prijavama | [Porezni izvještaji](/tax/tax-reports/) |
| Izradite bilans uspjeha, bilans stanja i probni bilans | [Finansijski izvještaji](/reports/financial-statements/) |
| Napravite sigurnosnu kopiju i sačuvajte je | [Sigurnosna kopija i vraćanje podataka](/admin/backup/) |
| Postavite datum zaključavanja na datum kraja godine | [Datum zaključavanja](/accountants/lock-date/) |
| Pomjerite period kartice `Summary` na novu godinu | Gore |
