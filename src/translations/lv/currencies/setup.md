---
title: "Valūtu iestatīšana"
description: "Iestatiet pamatvalūtu, pievienojiet ārvalstu valūtas un ievadiet valūtas kursus."
sourceHash: "679d68fe80f9"
---
Valūtu iestatījumi atrodas sadaļā `Settings` → `Currencies`. Tur ir trīs daļas: `Base Currency`, `Foreign Currencies` un `Exchange Rates`.

## Pamatvalūta

Valūta, kurā ir jūsu grāmatvedība un pārskati. Parasti tā ir tās valsts valūta, kurā darbojaties un maksājat nodokļus.

Atveriet `Base Currency` un aizpildiet:

| Lauks | Piemērs |
|---|---|
| `Code` | USD |
| `Name` | ASV dolārs |
| Simbols pirms summas | $ |
| Simbols pēc summas | (tukšs) |
| Decimālzīmes | 2 |

::: warning Iestatiet to vienreiz
Izvēlieties pamatvalūtu, pirms ievadāt darījumus, un vēlāk to nemainiet. Ja kodu vai decimālzīmju skaitu maināt vēlāk, nekādas summas netiek pārrēķinātas.
:::

## Ārvalstu valūtas

Atveriet `Foreign Currencies` un noklikšķiniet uz `New Foreign Currency` katrai valūtai, ar kuru strādājat. Lauki ir tādi paši kā pamatvalūtai.

Kad valūtu vairs neizmantojat, atzīmējiet tai `Inactive`.

Pievienojot pirmo ārvalstu valūtu, tiek izveidots konts `Foreign exchange gains (losses)`, un bankas kontiem, klientiem, piegādātājiem, darbiniekiem un īpašajiem kontiem parādās valūtas lauki.

## Valūtas kursi

Atveriet `Exchange Rates` un noklikšķiniet uz `New Exchange Rate`.

| Lauks | Kas jāievada |
|---|---|
| `Date` | Datums, no kura kurss ir spēkā |
| `Currency` | Ārvalstu valūta |
| `Exchange rate` | Cik pamatvalūtas vienību ir vērta viena ārvalstu valūtas vienība |

Veidlapā ir rakstīts, piemēram, `1 EUR = [ ] USD`. Ja kurss jums ir zināms otrādi, ar pogu blakus laukam apgrieziet to, lai būtu rakstīts `1 USD = [ ] EUR`.

### Kā kursi tiek izmantoti

- Kurss ir spēkā **no tā datuma līdz nākamajam kursam**, ko ievadāt šai valūtai. Kurss nav vajadzīgs katrai dienai.
- Kad dokumentam vajadzīgs kurss, Manager ņem jaunāko kursu dokumenta datumā vai pirms tā.
- Kad pārskats novērtē ārvalstu valūtas atlikumu, tas ņem jaunāko kursu pārskata datumā vai pirms tā.

### Cik bieži ievadīt kursus

| Jūsu situācija | Ievadiet kursus |
|---|---|
| Daži darījumi ārvalstu valūtā gadā | Katra darījuma datumā un gada beigās |
| Regulāra ārējā tirdzniecība | Vismaz reizi mēnesī, mēneša beigās |
| Ārvalstu valūtas bankas kontu atlikumi, kas ir būtiski jūsu rezultātiem | Katru reizi, kad sagatavojat pārskatus |

Vienmēr ievadiet kursu sava **gada beigu datumam**, lai bilancē ārvalstu valūtas atlikumi tiktu novērtēti pēc slēgšanas kursa.

::: warning Trūkstošs kurss nozīmē 1
Ja Manager valūtai neatrod nevienu kursu, tas izmanto 1: viens eiro tiek skaitīts kā viens dolārs. Nekāds brīdinājums netiek rādīts. Ja ārvalstu valūtas atlikums izskatās pilnīgi nepareizs, pārbaudiet, vai valūtai ir valūtas kursi.
:::

### Kursu ielāde

Dodieties uz `Settings` → `Web Services` un ieslēdziet valūtas kursu pakalpojumu. Tad blakus valūtas kursa laukiem parādās atsvaidzināšanas poga, kas ielādē kursu attiecīgajam datumam.

### Dokumentu kursu pārbaude

Katrs dokuments glabā kursu, ar kuru tas tika saglabāts. Sarakstā `Exchange Rates` ir kolonna `Transactions`, kas rāda, cik darījumu ietilpst katra kursa periodā. Noklikšķiniet uz tās, lai salīdzinātu katra darījuma paša kursu ar tabulas kursu un atjauninātu tos visus kopā, ja kursus ievadījāt ar nokavēšanos.

## Norādiet, kas ir ārvalstu valūtā

Katram no šiem laukā `Currency` izvēlieties valūtu:

- [Bankas un skaidras naudas konti](/banking/bank-accounts/)
- [Klienti](/sales/customers/)
- [Piegādātāji](/purchases/suppliers/)
- [Darbinieki](/payroll/employees/)
- [Īpašie konti](/assets/special-accounts/)

Pamatvalūtai atstājiet to tukšu.

::: warning Izvēlieties valūtu pirms pirmā darījuma
Klienta, piegādātāja vai bankas konta valūtu iestatiet, kad to izveidojat. Ja to maināt vēlāk, katra šī ieraksta esošā summa tiek no jauna iztulkota kā summa jaunajā valūtā.
:::

Klientam, kuram rēķinus izraksta divās valūtās, vajadzīgi divi klienta ieraksti, pa vienam katrai valūtai.

## Sākuma atlikumi

Ja sākat ar atlikumiem ārvalstu valūtā, ievadiet kursu katrai valūtai sadaļā `Settings` → `Starting Balances` → `Exchange Rates`. Ar to tiek pārrēķināti ārvalstu valūtas sākuma atlikumi, un šo kursu izmanto, līdz ievadāt kursu ar datumu. Skatiet [Sākuma atlikumi](/accountants/starting-balances/).
