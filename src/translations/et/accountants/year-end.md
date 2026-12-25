---
title: "Aastalõpp ja jaotamata kasum"
navTitle: "Aastalõpp"
description: "Manageris ei ole lõpetamiskannet. Kuidas jaotamata kasum toimib, mida majandusaasta lõpus teha, ja kontrollnimekiri."
sourceHash: "44fa56712d7b"
---
Paljudes raamatupidamissüsteemides „lõpetatakse aasta“: eraldi toiming kannab aasta kasumi jaotamata kasumisse ning nullib tulu- ja kulukontod. Manageris sellist toimingut ei ole, sest seda ei ole vaja.

## Kuidas see toimib

Iga tulu- või kulukontole konteeritud summa läheb samal hetkel arvesse ka bilansi real `Retained earnings`. See on Manageri jaotamata kasumi konto, kuigi ekraanil kannab see teistsugust nime.

Seega:

- **Bilanss sisaldab alati senist kasumit.** Mis tahes kuupäeval on `Retained earnings` kogu selle kuupäevani kirjendatud kasum ja kahjum, millele lisandub kõik, mis on konteeritud otse kontole `Retained earnings`.
- **Kasumiaruanne lihtsalt liidab kokku kuupäevavahemiku.** Vahemiku 1. jaanuar kuni 31. detsember kohta näitab see seda aastat. Uus aasta algab nullist, sest küsid teisi kuupäevi.

::: owner
Mõtle autole. Läbisõidumõõdik näitab kõiki kunagi sõidetud kilomeetreid: see on jaotamata kasum. Teekonnamõõdik näitab kilomeetreid alates hetkest, mil otsustasid lugemist alustada: see on kasumiaruanne. Uue aasta alustamine on teekonnamõõdiku nupu vajutamine. Läbisõidumõõdikuga ei juhtu midagi.
:::

Vahekaardil `Summary` on paremal asuv `Net profit (loss)` juba vasakul asuva rea `Retained earnings` sees.

## Mida tähendab Manageris „uude aastasse üleminek“

Üht asja: muuda kuupäevi, mida vaatad.

1. Klõpsa vahekaardil `Summary` nuppu `Edit`.
2. Märgi ruut `Show balances for specified period`.
3. Määra perioodi alguskuupäeva väljale `From` uue majandusaasta esimene päev.
4. Klõpsa `Update`.

Aruannete jaoks loo uus aruanne või klooni eelmise aasta oma ja muuda selle kuupäevi.

## Aasta kasumi nägemine varasematest aastatest eraldi

Bilanss näitab üht rea `Retained earnings` summat. Et näha, millest see koosneb, kasuta aruannet `Reports` → `Statement of Changes in Equity`. Jaotamata kasumi kohta näitab see saldot perioodi alguses, perioodi kasumit või kahjumit, muid liikumisi ja saldot perioodi lõpus.

## Kasumi kandmine omanikele

See, mis kasumiga juhtub, sõltub ettevõtte liigist. Miski sellest ei toimu automaatselt.

| Ettevõte | Mis tavaliselt juhtub | Kuidas |
|---|---|---|
| Füüsilisest isikust ettevõtja | Kasum kuulub omanikule. Paljud jätavad selle kontole `Retained earnings`; mõned kannavad selle omaniku kapitalikontole | Pearaamatu kanne: deebet `Retained earnings`, kreedit `Capital Accounts` → omanik |
| Seltsing | Kasum jaotatakse osanike vahel vastavalt lepingule | Pearaamatu kanne: deebet `Retained earnings`, kreedit iga osaniku kapitalikonto |
| Äriühing | Kasum jääb kontole `Retained earnings`, kuni kuulutatakse välja dividend | Pearaamatu kanne: deebet `Retained earnings`, kreedit konto „Väljamaksmata dividendid“ |

Näited on juhendis [Pearaamatu kanded](/accountants/journal-entries/).

## Lihtsam lahendus füüsilisest isikust ettevõtjale

Kui oled ainuomanik, kuulub kogu kasum sulle ja samuti kõik, mis on kontol `Retained earnings`. Siis saad kapitalikontodeta ja aastalõpu ümberkanneteta üldse hakkama.

1. Ava `Settings` → `Chart of Accounts`, klõpsa konto `Retained earnings` kõrval nuppu `Edit` ja nimeta see ümber, näiteks „Omaniku kapital“.
2. Kui paned ettevõttesse raha, kirjenda laekumine sellele kontole. Kui võtad raha välja, kirjenda tasumine sellele kontole.
3. Anna neile ridadele ühtne kirjeldus, näiteks „Omaniku väljamaksed“ ja „Omaniku sissemaksed“.

Bilansis on siis üksainus omakapitali rida. Et näha, kui palju oled sel aastal välja võtnud, koosta aasta kohta `Statement of Changes in Equity`: konto liikumised summeeritakse kirjelduse järgi, nii et kõik read kirjeldusega „Omaniku väljamaksed“ kuvatakse ühe summana aasta kasumi kõrval.

See sobib ainult ühe omanikuga ettevõttele. Kui on osanikke või aktsionäre, pead teadma iga isiku osa, ja selleks ongi [kapitalikontod](/assets/capital-accounts/).

## Aastalõpu kontrollnimekiri

| Samm | Juhend |
|---|---|
| Võrdle iga pangakonto saldot väljavõttega aastalõpu kuupäeva seisuga | [Panga saldeerimine](/banking/reconciliation/) |
| Tee tühjaks `Suspense` ja kategoriseeri kategoriseerimata pangatehingud | [Selgitamata summade konto](/accountants/suspense/) |
| Vaata üle `Aged Receivables`. Kanna maha võlad, mida ei tasuta | [Kliendid](/sales/customers/) |
| Vaata üle `Aged Payables`. Kontrolli, kas mõni tarnija arve on veel sisestamata | [Tarnijad](/purchases/suppliers/) |
| Inventeeri laovaru. Kanna puudujäägid maha. Käivita `Inventory Cost Correction` | [Laoartiklite omahind](/inventory/costing/) |
| Sisesta aasta kulum | [Põhivarad ja kulum](/assets/fixed-assets/) |
| Sisesta viitvõlad ja ettemaksed | [Pearaamatu kanded](/accountants/journal-entries/) |
| Sisesta vahetuskursid aastalõpu kuupäeva seisuga, kui sul on välisvaluutasid | [Valuutade seadistamine](/currencies/setup/) |
| Võrdle kontot `Tax payable` oma maksudeklaratsioonidega | [Maksuaruanded](/tax/tax-reports/) |
| Koosta kasumiaruanne, bilanss ja proovibilanss | [Finantsaruanded](/reports/financial-statements/) |
| Tee varukoopia ja hoia see alles | [Varundamine ja taastamine](/admin/backup/) |
| Määra perioodi lukustamise kuupäevaks aastalõpu kuupäev | [Perioodi lukustamise kuupäev](/accountants/lock-date/) |
| Vii vahekaardi `Summary` periood uude aastasse | Ülal |
