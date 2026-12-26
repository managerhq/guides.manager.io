---
title: "Bankas konta saskaņošana"
description: "Pārliecinieties, ka jūsu ieraksti sakrīt ar bankas izrakstu, un atrodiet starpību, ja tie nesakrīt."
sourceHash: "27eb22e19144"
---
Saskaņošana nozīmē pārbaudīt, vai atlikums programmā Manager sakrīt ar atlikumu jūsu bankas izrakstā tajā pašā datumā. Tā atklāj trūkstošus darījumus, dublikātus, nepareizas summas un darījumus nepareizajā kontā. Veiciet to katram kontam katru reizi, kad saņemat izrakstu.

## Pamatdoma

Jūsu grāmatvedība un bankas ieraksti apraksta vienu un to pašu kontu ar vienu atšķirību: **laiku**. Jūs reģistrējat maksājumu dienā, kad to veicat. Banka to reģistrē dienā, kad tas tiek apstrādāts.

Manager to risina ar katra darījuma izpildes datumu (skatiet [Bankas un skaidras naudas konti](/banking/bank-accounts/)):

- **Izpildīto darījumu atlikums datumā** = viss, ko banka līdz šim datumam bija apstrādājusi. Tas ir skaitlis, kuram jāsakrīt ar izrakstu.
- **Neizpildīti** darījumi ir jūsu grāmatvedībā, bet vēl nav izrakstā.

Pavingrinieties ar tālāk doto piemēru. Sākumā grāmatvedībā ir viena kļūda. Kad esat to izlabojis, ar pogu „+ Pievienot” augšā izmēģiniet nepareizi ierakstītu summu un pēc tam čeku, kuru banka vēl nav apstrādājusi.

<div data-widget="reconciliation"></div>

## Konta saskaņošana

Ieslēdziet cilni `Bank Reconciliations`, izmantojot `Customize`.

1. Atveriet cilni `Bank Reconciliations` un noklikšķiniet uz `New Bank Reconciliation`.
2. Ievadiet:
   - `Date`: bankas izraksta beigu datums.
   - `Bank account`: konts.
   - `Statement balance`: izrakstā norādītais beigu atlikums.
3. Noklikšķiniet uz `Create`.

Manager salīdzina izraksta atlikumu ar visu to konta darījumu kopsummu, kuri bija izpildīti šajā datumā vai agrāk.

| `Status` | Nozīme |
|---|---|
| `Reconciled` | Abi sakrīt. Viss ir izdarīts |
| `Not reconciled` | Tie atšķiras. Kolonnā `Discrepancy` redzams, par cik |

Atsevišķas rindas nav jāatzīmē. Ja kopsummas izraksta datumā sakrīt, konts ir saskaņots.

Noklikšķiniet saskaņošanai uz `View`, lai redzētu aprēķinu, ko varat izdrukāt savai uzskaitei:

| Rinda | Nozīme |
|---|---|
| `Closing balance as per bank statement` | Skaitlis, ko ievadījāt |
| `Pending deposit`, `Pending withdrawal` | Pa vienai rindai katram darījumam, kas līdz šim datumam bija jūsu grāmatvedībā, bet ko banka vēl nebija apstrādājusi |
| `Adjusted closing balance as per bank statement` | Izraksta atlikums pēc šiem neizpildītajiem darījumiem |
| `Closing balance as per balance sheet` | Konta atlikums jūsu grāmatvedībā šajā datumā |
| `Discrepancy` | Starpība starp pēdējiem diviem. Nulle, ja konts ir saskaņots |

## Starpības meklēšana

Noklikšķiniet uz summas kolonnā `Discrepancy`. Manager izved jūs cauri pārbaudei:

1. Tas parāda jūsu ievadīto beigu atlikumu un iepriekšējās saskaņošanas beigu atlikumu, ja tāda ir. Pārliecinieties, ka esat tos ievadījis pareizi.
2. Tas parāda darījumus, kas joprojām nav izpildīti. Pārbaudiet, vai kāds no tiem patiesībā nebija nonācis bankā līdz izraksta datumam. Ja tā ir, noklikšķiniet uz `Edit` un ievadiet izpildes datumu.
3. Tas parāda darījumus, kas izpildīti kopš iepriekšējās saskaņošanas, ar pogām `New Receipt` un `New Payment` trūkstošajām rindām. Šo darījumu neto kustībai jābūt vienādai ar starpību starp abiem beigu atlikumiem.

Salīdziniet sarakstu ar izrakstu.

| Ko atrodat | Risinājums |
|---|---|
| Izrakstā ir rinda, kuras nav programmā Manager | Ievadiet trūkstošo kvīti (cilne „Ieņēmumi”) vai maksājumu. Visbiežāk tās ir bankas komisijas un procenti |
| Programmā Manager ir darījums, kura nav izrakstā | Ja tas vēl nav nonācis bankā, rediģējiet to un laukā `Cleared` izvēlieties `On a later date` bez datuma, lai tas būtu neizpildīts. Ja tam nevajadzētu būt, dzēsiet to |
| Viens un tas pats darījums divreiz | Dzēsiet vienu |
| Cita summa | Izlabojiet summu programmā Manager |
| Pareiza summa, nepareizs konts | Rediģējiet darījumu un izvēlieties pareizo bankas kontu |
| Izpildes datums ir pēc izraksta datuma vai pirms tā, lai gan izrakstā ir citādi | Izlabojiet izpildes datumu |

Noderīgi paņēmieni:

- **Starpība ir vienāda ar viena darījuma summu:** šis darījums trūkst vai ir dublēts.
- **Starpība ir divreiz lielāka par kāda darījuma summu:** kvīts ievadīta kā maksājums vai otrādi.
- **Starpība dalās ar 9:** divi cipari ir samainīti vietām, piemēram, 540 ierakstīts kā 450.
- **Saraksts ir garš:** Manager piedāvā ievadīt beigu atlikumu datumam perioda vidū. Nolasiet šīs dienas atlikumu no izraksta un ievadiet to. Puse, kas sakrīt, tagad ir saskaņota, un jums jāpārbauda tikai otra puse. Atkārtojiet, un drīz jāskata vairs tikai dažas dienas, nevis mēnesis.
- **Starpība pastāv jau kopš agrāka izraksta:** vispirms saskaņojiet agrāko datumu. Virzieties uz priekšu no pēdējā datuma, kurā konts bija saskaņots.

Kad cēlonis ir novērsts, statuss pats mainās uz `Reconciled`. Saskaņošana nav jārediģē.

## Čeki un iemaksas ceļā

Čeks, kas izrakstīts 28. jūnijā un ko banka apstrādā 3. jūlijā, ir pareizs abās vietās:

- Jūsu grāmatvedībā nauda aizgāja 28. jūnijā. Jūnija peļņas vai zaudējumu aprēķins un 30. jūnija bilance to ietver.
- 30. jūnija izrakstā tā nav. Tā izpildes datums ir 3. jūlijs, tāpēc 30. jūnija saskaņošana to neietver.

Tāpēc kontam jābūt atzīmētam `Can have pending transactions`: tas katram darījumam dod izpildes datumu, kas ir nošķirts no paša darījuma datuma.

## Cik bieži

Vismaz reizi mēnesī katram bankas kontam un kredītkartei. Ja izrakstus importējat katru nedēļu, `Cleared balance` salīdzināšana ar atlikumu bankā katru reizi aizņem dažas sekundes.

## Pēc saskaņošanas

Cilnē `Bank and Cash Accounts` datums ir redzams kolonnā `Last Bank Reconciliation`. Kad viss periods ir saskaņots un pārbaudīts, apsveriet iespēju iestatīt [bloķēšanas datumu](/accountants/lock-date/).
