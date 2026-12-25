---
title: "Kapitalikontod"
description: "Jälgi, kui palju on iga omanik ettevõttesse pannud, sealt välja võtnud ja teeninud."
sourceHash: "7187821dab87"
---
Kapitalikonto kirjendab ühe omaniku osa ettevõttes. Kasuta seda füüsilisest isikust ettevõtjate, osanike ja muude sarnaste omanike juhitavate ettevõtete liikmete puhul.

::: owner
Ettevõte ja selle omanik on raamatupidamises eraldi, isegi kui seadus käsitleb neid ühena. Kui kannad oma raha ettevõtte pangakontole, ei ole ettevõte seda teeninud: ta võlgneb selle sulle. Kui võtad raha endale välja, ei ole ettevõte seda kulutanud: ta on andnud osa sinu osast tagasi. Kapitalikonto on koht, kus kirjendatakse mõlemad.
:::

## Seadistamine

1. Lülita vahekaart `Capital Accounts` sisse valiku `Customize` alt.
2. Klõpsa nuppu `New Capital Account` ja sisesta omaniku nimi. Lisa iga omaniku jaoks üks konto.

Kõik kapitalikontod kokku moodustavad bilansis omakapitali all rea `Capital Accounts`. Iga konto saldo on vahekaardil `Capital Accounts`.

Kui mitut kontot vajad, sõltub ettevõttest: üks füüsilisest isikust ettevõtja jaoks, üks iga osaniku jaoks ühingus, üks iga kasusaaja jaoks usaldusfondis, üks iga liikme jaoks fondis.

Bilansirea võid ümber nimetada, näiteks füüsilisest isikust ettevõtja puhul nimeks „Omaniku kapital“. Muuda kontot menüüs `Settings` → `Chart of Accounts`.

Kui omanik lahkub, ei saa tema kapitalikontot kustutada, sest tehingud viitavad sellele. Muuda kontot ja märgi `Inactive`.

## Omaniku tehingute kirjendamine

| Mis juhtus | Kirjenda | Rida |
|---|---|---|
| Omanik paneb ettevõttesse raha | Laekumine | `Capital Accounts` → omanik |
| Omanik võtab raha välja | Tasumine | `Capital Accounts` → omanik |
| Ettevõte tasub omaniku eest isikliku arve | Tasumine | `Capital Accounts` → omanik |
| Omanik tasub ettevõtte kulu oma taskust | [Kuluaruanne](/purchases/expense-claims/) (Manageris „Majanduskulude võlg“), kus väljal `Paid by` on omanik | Kulukonto |
| Omanik võtab laokaupa endale | [Lao mahakandmine](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → omanik |
| Makse on osaliselt isiklik, näiteks telefoniarve | Kahe reaga tasumine | Kulukonto ettevõtte osa jaoks, `Capital Accounts` → omanik ülejäänu jaoks |

Ükski neist ei ole tulu ega kulu, seega ei muuda ükski neist kasumit.

## Alamkontod: millest saldo koosneb

Kapitalikonto saldo on üksainus arv. Et näha, millest see koosneb, kasuta alamkontosid. Ava `Settings` → `Capital subaccounts` ja loo näiteks:

- Sissemaksed
- Väljavõtted
- Kasumiosa

Samad alamkontod kehtivad iga kapitalikonto kohta. Kui teed kande kontole `Capital Accounts`, valid seejärel omaniku ja alamkonto.

`Reports` → `Capital Accounts Summary` näitab iga omaniku algsaldot, liikumisi alamkontode kaupa ja lõppsaldot.

## Kasum

Kasumit ei lisata kapitalikontodele automaatselt. See koguneb kontole `Retained earnings`.

- **Füüsilisest isikust ettevõtja:** võid selle sinna jätta. Omakapital on `Capital Accounts` pluss `Retained earnings` ja mõlemad kuuluvad sulle.
- **Ühing mitme osanikuga:** jaga kasum aasta lõpus osanike vahel pearaamatu kandega. See ei lase kasumil aasta-aastalt kontole `Retained earnings` kuhjuda ja näitab, kui suur osa sellest kuulub nüüd igale osanikule.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Aruandeaasta kasum (kahjum) | 60,000.00 | |
| Kapitalikontod → Osanik A → Kasumiosa | | 36,000.00 |
| Kapitalikontod → Osanik B → Kasumiosa | | 24,000.00 |

Vaata [Aastalõpp](/accountants/year-end/).

## Omaniku palk

Paljudes riikides ei saa füüsilisest isikust ettevõtja ega osanik olla oma ettevõtte töötaja ning raha, mille ta võtab, on omaniku väljavõte, mitte palk. Kirjenda see tema kapitalikontole. Äriühingu juhatuse liige, kes saab palka palgaarvestuse kaudu, on [töötaja](/payroll/employees/). Küsi oma raamatupidajalt, kumb sinu puhul kehtib.

## Äriühingud

Äriühingu omakapital koosneb tavaliselt osa- või aktsiakapitalist ja jaotamata kasumist, mitte kapitalikontodest. Loo kontoplaanis grupi `Equity` alla konto „Osakapital“. Juhatuse liikme või osaniku laenukonto jaoks kasuta [erikontot](/assets/special-accounts/) või kohustise kontot.
