---
title: "Valūtas kursa peļņa un zaudējumi"
description: "No kurienes rodas skaitlis kontā „Valūtas maiņas ieguvumi (zaudējumi)”, ar ko realizētā peļņa atšķiras no nerealizētās un kā to pārbaudīt."
sourceHash: "4ab156596423"
---
Ja jums ir atlikumi ārvalstu valūtā, jūsu peļņas vai zaudējumu aprēķinā ir rinda `Foreign exchange gains (losses)`. Jūs tajā nekad neko negrāmatojat. Šajā lapā izskaidrots, kā Manager šo skaitli iegūst.

## Aprēķins

Katru reizi, kad pārskats tiek sagatavots kādam datumam, Manager katram bankas kontam, klientam, piegādātājam, darbiniekam un īpašajam kontam ārvalstu valūtā dara šādi:

1. Saskaita atlikumu **ārvalstu valūtā** līdz pārskata datumam.
2. Saskaita, kādā vērtībā šis atlikums ir reģistrēts **pamatvalūtā**, izmantojot kursu, ar kādu katrs darījums tika ievadīts.
3. Pārrēķina ārvalstu valūtas atlikumu pēc **slēgšanas kursa**: pēdējā valūtas kursa pārskata datumā vai pirms tā.
4. Starpība starp 3. un 2. soli ir peļņa vai zaudējumi.

Bilancē atlikums tiek rādīts slēgšanas kursa vērtībā. Peļņa vai zaudējumi nonāk kontā `Foreign exchange gains (losses)`.

Periodam peļņas vai zaudējumu aprēķins rāda šī skaitļa **izmaiņu** starp dienu pirms perioda sākuma un perioda pēdējo dienu.

::: example
Eiro bankas kontā ir 5,000 EUR. Eiro ienāca, kad kurss bija 1.08, tāpēc grāmatvedībā tie ir uzskaitīti 5,400 USD vērtībā.

| Pārskata datums | Slēgšanas kurss | Vērtība bilancē | Peļņa (zaudējumi) līdz datumam |
|---|--:|--:|--:|
| 31. marts | 1.10 | 5,500 | 100 |
| 30. aprīlis | 1.07 | 5,350 | (50) |

Aprīļa peļņas vai zaudējumu aprēķins rāda 150 zaudējumus: izmaiņu no +100 uz −50.
:::

## Realizēta un nerealizēta

| | Nozīme |
|---|---|
| **Nerealizēta** | Atlikums joprojām ir atvērts. Peļņa pastāv uz papīra un mainīsies ar nākamo kursu |
| **Realizēta** | Atlikums ir nokārtots vai konvertēts. Peļņa ir galīga |

Peļņas vai zaudējumu aprēķins šīs abas daļas **neatdala**. `Foreign exchange gains (losses)` ir kopsumma.

Lai redzētu realizēto daļu, izmantojiet `Reports` → `Realized Currency Gains and Losses`. Tajā ir uzskaitīti norēķini ar kolonnām `Acquisition cost`, `Settlement amount` un `Realized Gain`. Nerealizētā daļa ir peļņas vai zaudējumu aprēķina skaitlis mīnus šī pārskata kopsumma.

::: accountant
Realizētās peļņas pārskats apvieno visus atlikumus **pa valūtām**, nevis pa kontiem, un katru šī kopuma samazinājumu novērtē pēc kopuma vidējā kursa. Tāpēc pārskaitījums starp diviem kontiem vienā un tajā pašā ārvalstu valūtā nav realizācija. Ja jūsu nodokļu noteikumi prasa citu metodi, piemēram, „pirmais iekšā, pirmais ārā” pa rēķiniem, aprēķiniet to ārpus programmas Manager.
:::

## Svarīgākais kurss: slēgšanas kurss

Katra ārvalstu valūtas atlikuma vērtība bilancē ir atkarīga no pēdējā valūtas kursa pārskata datumā vai pirms tā. Ja jūsu pēdējais eiro kurss ir no janvāra un jūs sagatavojat jūnija bilanci, eiro tiek novērtēti pēc janvāra kursa.

Pirms perioda beigu pārskatu sagatavošanas ievadiet kursu perioda beigu datumam. Skatiet [Valūtu iestatīšana](/currencies/setup/).

Ja kursa nav vispār, Manager izmanto sākuma valūtas kursu, bet, ja nav arī tā, tad 1.

## Kāpēc skaitlis mainās, lai gan es neko nemainu

Tāpēc, ka tas katru reizi tiek aprēķināts no jauna. Pievienojot jaunu valūtas kursu, mainās slēgšanas kurss visiem pārskatiem, kuru datums ir šajā dienā vai vēlāk. Tā ir iecerēts: tā atlikumi saglabā pašreizējo vērtību.

Pagājuša perioda pārskati nemainās, ja vien nepievienojat vai nerediģējat kursu, kura datums ir šajā periodā vai pirms tā, vai nerediģējat šī perioda darījumus. Lai to nepieļautu, izmantojiet [bloķēšanas datumu](/accountants/lock-date/).

## Atlikuma pārbaude

1. Cilnē `Summary` noklikšķiniet uz kontroles konta, piemēram, `Accounts receivable`.
2. Noklikšķiniet uz ārvalstu klienta atlikuma.
3. Darījumu sarakstā katra summa ir redzama klienta valūtā un pamatvalūtā, bet pārvērtēšana ir atsevišķā rindā.

Ārvalstu valūtas atlikums nulle ar pamatvalūtas atlikumu, kas nav nulle, ir normāla parādība: šī pamatvalūtas summa ir nokārtoto darījumu realizētā peļņa vai zaudējumi.

## Biežākās problēmas

| Pazīme | Iespējamais cēlonis |
|---|---|
| Milzīga peļņa vai zaudējumi | Valūtai nav valūtas kursa (tāpēc izmantots 1), kurss ievadīts otrādi vai dokuments saglabāts ar nepareizu kursu |
| Pilnībā apmaksātam rēķinam joprojām ir neliels atlikums | Kvītī (cilne „Ieņēmumi”) nebija valūtas summas, tāpēc izmantots kurss no tabulas. Rediģējiet kvīti un ievadiet summu ārvalstu valūtā |
| Ārvalstu valūtas bankas konta atlikums programmā Manager atšķiras no bankas atlikuma | Salīdziniet **ārvalstu** valūtā. Vērtība pamatvalūtā nekad nesakritīs ne ar ko, ko rāda banka |
| Peļņa parādās kontā, kurš, jūsuprāt, ir pamatvalūtā | Tā laukā `Currency` ir norādīta valūta. Pārbaudiet ierakstu |

## Vai man kādreiz jāgrāmato pārvērtēšanas žurnāla ieraksts?

Nē. Un negrāmatojiet to „drošības pēc”: Manager tik un tā piemērotu savu pārvērtēšanu, un peļņa tiktu ieskaitīta divreiz.
