---
title: "Cilne „Kopsavilkums”"
description: "Kā lasīt katra uzņēmuma pirmo ekrānu, iestatīt periodu, ko tas aptver, un izmantot to problēmu atrašanai."
sourceHash: "8e867a6b164a"
---
`Summary` ir katra uzņēmuma pirmā cilne. Tā rāda jūsu divus galvenos finanšu pārskatus blakus, vienmēr ar jaunākajiem datiem:

| Pa kreisi: `Balance Sheet` | Pa labi: `Profit and Loss Statement` |
|---|---|
| Kas uzņēmumam ir un ko tas ir parādā | Ko tas nopelnīja un iztērēja |
| `Assets`, `Liabilities`, `Equity` | Ieņēmumi, izdevumi, `Net profit (loss)` |
| Stāvoklis noteiktā datumā | Kopsumma par periodu |

Konti un to secība izriet no jūsu [kontu plāna](/accountants/chart-of-accounts/).

## Kā to lasīt

Sāciet ar pieciem skaitļiem.

| Skatieties uz | Ko tas pasaka |
|---|---|
| `Net profit (loss)` | Vai uzņēmums periodā nopelnīja vai zaudēja naudu |
| `Cash & cash equivalents` | Cik daudz naudas jums ir |
| `Accounts receivable` | Cik daudz klienti ir parādā jums |
| `Accounts payable` | Cik daudz jūs esat parādā piegādātājiem |
| `Equity` kopsumma | Kas paliktu īpašniekiem, ja viss tiktu pārdots un visi parādi samaksāti pēc grāmatvedības vērtības |

Divas pārbaudes, vai grāmatvedība ir kārtībā:

- Aktīvi = saistības + pašu kapitāls. Programmā Manager tas vienmēr ir spēkā.
- Nav rindas `Suspense`. Ja tāda ir, kaut kas nav pabeigts: skatiet [Pagaidu konts „Aizkavēšanās”](/accountants/suspense/).

Ja šie vārdi jums ir jauni, izlasiet [Grāmatvedība desmit minūtēs](/concepts/the-big-picture/).

## Katrs skaitlis ir saite

Noklikšķiniet uz jebkura atlikuma, lai redzētu, no kā tas sastāv.

- `Accounts receivable` → klientu saraksts ar atlikumiem → viena klienta rēķini un maksājumi → dokuments.
- Izdevumu konts → visi tajā grāmatotie darījumi.
- `Retained earnings` → ieņēmumu un izdevumu grāmatojumi, kas to veido.

Poga `Transactions` parāda visus uzņēmuma grāmatojumus.

## Perioda iestatīšana

Jauns uzņēmums rāda visu, kas jebkad ievadīts. Pirmajam gadam tas der. Pēc tam peļņas vai zaudējumu puse rādītu visus gadus kopā, tāpēc jāiestata periods.

1. Cilnē `Summary` noklikšķiniet uz `Edit` blakus virsrakstam.
2. Atzīmējiet `Show balances for specified period`.
3. Ievadiet `From`: jūsu kārtējā finanšu gada pirmo dienu.
4. Laukā `To` atstājiet šodienu vai izvēlieties datumu. Ja atstājat šodienu, ekrāns vienmēr ir aktuāls, un darījumi ar nākotnes datumu netiek iekļauti, līdz pienāk to diena.
5. Noklikšķiniet uz `Update`.

Pēc tam bilance tiek rādīta uz `To` datumu, bet peļņas vai zaudējumu aprēķins aptver laiku no `From` līdz `To`.

Katra finanšu gada sākumā atgriezieties šeit un pārceliet `From` datumu uz priekšu. Tas ir viss, kas programmā Manager jādara, lai sāktu jaunu gadu: skatiet [Gada slēgšana](/accountants/year-end/).

::: tip Pārgājāt no citas sistēmas?
Ja ievadījāt vecus neapmaksātus rēķinus, kuru datums ir pirms jūsu sākuma datuma, iestatiet periodu uzreiz. Citādi šo veco rēķinu ieņēmumi tiks iekļauti parādītajā peļņā.
:::

## Citas rediģēšanas formas iespējas

| Iespēja | Ko tā dara |
|---|---|
| `Show balances on cash basis` | Izlaiž neapmaksātos rēķinus, tāpēc ieņēmumi un izdevumi tiek ieskaitīti tad, kad tie ir apmaksāti. Tikai attēlošanai. Skatiet [Peļņa nav nauda](/concepts/profit-vs-cash/) |
| `Show account codes` | Rāda katra konta kodu blakus tā nosaukumam |
| `Exclude zero balances` | Paslēpj kontus, kuros nekā nav |
| `Groups to collapse` | Rāda katru izvēlēto grupu kā vienu rindu, lai ekrāns būtu īsāks |

## Nesadalītā peļņa un tīrā peļņa

`Retained earnings` (nesadalītā peļņa) kreisajā pusē jau ietver labajā pusē redzamo `Net profit (loss)`. Peļņa pieder īpašniekiem, tāpēc tā ir pašu kapitāla daļa no brīža, kad tā nopelnīta. Programmā Manager nav soļa, kas to gada beigās „pārnestu”.

## Kopsavilkums nav pārskats, ko sūtīt citiem

Tas ir darba ekrāns. Ja vajadzīgs pārskats, ko izdrukāt, nosūtīt pa e-pastu vai iesniegt bankai, izmantojiet cilni `Reports`: skatiet [Finanšu pārskati](/reports/financial-statements/).

## Skaitļu paslēpšana

Divas mazas ikonas darba zonas augšdaļā noder, kad kāds skatās jums pār plecu vai kad kopīgojat ekrānu: viena sakļauj cilņu sarakstu, otra paslēpj finanšu skaitļus.
