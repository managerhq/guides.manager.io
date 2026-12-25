---
title: "Kraj godine i zadržana dobit"
navTitle: "Kraj godine"
description: "Manager nema zaključno knjiženje. Kako funkcionira zadržana dobit, što učiniti na kraju poslovne godine i kontrolni popis."
sourceHash: "44fa56712d7b"
---
U mnogim računovodstvenim sustavima godina se „zaključuje”: postupak prenosi dobit godine u zadržanu dobit i vraća konta prihoda i troškova na nulu. Manager nema takav postupak jer mu ne treba.

## Kako to funkcionira

Svaki iznos knjižen na konto prihoda ili troškova u istom se trenutku uračunava i u konto `Retained earnings` u bilanci.

Dakle:

- **Bilanca uvijek uključuje dobit do tog dana.** Na bilo koji datum konto `Retained earnings` sadrži svu dobit i gubitak ikad evidentirane do tog datuma, uvećane za sve što je izravno knjiženo na konto `Retained earnings`.
- **Račun dobiti i gubitka samo zbraja raspon datuma.** Za razdoblje od 1. siječnja do 31. prosinca prikazuje tu godinu. Nova godina kreće od nule zato što zatražite druge datume.

::: owner
Zamislite automobil. Brojač kilometara pokazuje svaki kilometar koji je ikad prijeđen: to je zadržana dobit. Dnevni brojač pokazuje kilometre otkako ste posljednji put odlučili početi brojiti: to je račun dobiti i gubitka. Početak nove godine je pritisak na gumb dnevnog brojača. S brojačem kilometara ne događa se ništa.
:::

Na kartici `Summary` stavka `Net profit (loss)` zdesna već je sadržana u stavci `Retained earnings` slijeva.

## Što u Manageru znači „prelazak u novu godinu”

Jedno: promijenite datume koje gledate.

1. Na kartici `Summary` kliknite `Edit`.
2. Označite `Show balances for specified period`.
3. U polje `From`, početni datum razdoblja, postavite prvi dan nove poslovne godine.
4. Kliknite `Update`.

Za izvještaje kreirajte novi izvještaj ili klonirajte prošlogodišnji i promijenite mu datume.

## Dobit godine odvojeno od ranijih godina

Bilanca prikazuje jedan iznos na kontu `Retained earnings`. Da vidite od čega se sastoji, koristite `Reports` → `Statement of Changes in Equity`. Za zadržanu dobit on prikazuje saldo na početku razdoblja, dobit ili gubitak razdoblja, ostale promjene i saldo na kraju.

## Prijenos dobiti vlasnicima

Što se događa s dobiti ovisi o vrsti poslovnog subjekta. Ništa od toga nije automatsko.

| Poslovni subjekt | Što se obično događa | Kako |
|---|---|---|
| Obrtnik | Dobit pripada vlasniku. Mnogi je ostave na kontu `Retained earnings`; neki je prenesu na vlasnikov kapitalni račun | Temeljnica: duguje `Retained earnings`, potražuje `Capital Accounts` → vlasnik |
| Partnerstvo | Dobit se dijeli među partnerima prema ugovoru | Temeljnica: duguje `Retained earnings`, potražuje kapitalni račun svakog partnera |
| Trgovačko društvo | Dobit ostaje na kontu `Retained earnings` dok se ne izglasa dividenda | Temeljnica: duguje `Retained earnings`, potražuje konto „Obveze za dividende” |

Razrađeni primjeri nalaze se u vodiču [Temeljnice](/accountants/journal-entries/).

## Jednostavnije rješenje za obrtnike

Ako ste jedini vlasnik, sva je dobit vaša, a tako i sve što je na kontu `Retained earnings`. Tada možete posve bez kapitalnih računa i prijenosa na kraju godine.

1. Idite na `Settings` → `Chart of Accounts`, kliknite `Edit` pokraj konta `Retained earnings` i preimenujte ga, na primjer u „Vlasnički kapital”.
2. Kad u tvrtku uložite novac, evidentirajte uplatnicu na taj konto. Kad novac podignete, evidentirajte isplatnicu na njega.
3. Tim recima uvijek dajte isti opis, na primjer „Isplate vlasniku” i „Uplate vlasnika”.

Bilanca tada ima jednu jedinu stavku kapitala. Da vidite koliko ste ove godine podigli, kreirajte `Statement of Changes in Equity` za tu godinu: promjene na kontu zbrajaju se po opisu, pa se svi retci s opisom „Isplate vlasniku” pojavljuju kao jedan iznos pokraj dobiti godine.

To odgovara samo tvrtki s jednim vlasnikom. Uz partnere ili dioničare morate znati udio svake osobe, a tomu služe [kapitalni računi](/assets/capital-accounts/).

## Kontrolni popis za kraj godine

| Korak | Vodič |
|---|---|
| Uskladite svaki bankovni račun s njegovim izvodom na datum kraja godine | [Bankovna usklada](/banking/reconciliation/) |
| Ispraznite `Suspense` i riješite nekategorizirane bankovne transakcije | [Prijelazni konto](/accountants/suspense/) |
| Pregledajte `Aged Receivables`. Otpišite dugove koji neće biti plaćeni | [Kupci](/sales/customers/) |
| Pregledajte `Aged Payables`. Provjerite ima li računa dobavljača koji još nisu uneseni | [Dobavljači](/purchases/suppliers/) |
| Prebrojite zalihe. Otpišite manjkove. Pokrenite `Inventory Cost Correction` | [Obračun troška zaliha](/inventory/costing/) |
| Unesite amortizaciju za godinu | [Osnovna sredstva i amortizacija](/assets/fixed-assets/) |
| Unesite obračunate troškove i unaprijed plaćene troškove | [Temeljnice](/accountants/journal-entries/) |
| Unesite tečajeve na datum kraja godine, ako imate strane valute | [Postavljanje valuta](/currencies/setup/) |
| Usporedite `Tax payable` sa svojim poreznim prijavama | [Porezni izvještaji](/tax/tax-reports/) |
| Izradite račun dobiti i gubitka, bilancu i probnu bilancu | [Financijski izvještaji](/reports/financial-statements/) |
| Napravite sigurnosnu kopiju i sačuvajte je | [Sigurnosna kopija i vraćanje](/admin/backup/) |
| Postavite datum zaključavanja na datum kraja godine | [Datum zaključavanja](/accountants/lock-date/) |
| Pomaknite razdoblje kartice `Summary` na novu godinu | Gore |
