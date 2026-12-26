---
title: "Nodokļu kodi"
description: "Iestatiet pārdošanas nodokli, PVN vai GST. Likmes, saliktie nodokļi, apgrieztā nodokļa maksāšana un konts, kurā nodoklis uzkrājas."
sourceHash: "c373a0837853"
---
Ja piemērojat pārdošanas nodokli, PVN vai GST vai varat atgūt nodokli par to, ko pērkat, programmai Manager to norādāt ar nodokļu kodiem. Nodokļu kods ir likme ar nosaukumu, ko piešķirat darījuma rindai. Manager tad aprēķina nodokli un uzskaita, cik kopā esat parādā nodokļu administrācijai.

Ja neesat reģistrēts nevienam šādam nodoklim, izlaidiet šo sadaļu. Ja nodokļu kodu nav, nodokļu lauki netiek rādīti.

::: tip Vispirms pārbaudiet, vai nav gatava iestatījuma
Augšējā joslā atveriet `Extensions`. Daudzām valstīm ir pakotne, kas jūsu vietā izveido pareizos nodokļu kodus un dažkārt arī nodokļu deklarāciju pārskatus. Skatiet [Paplašinājumi](/customize/extensions/).
:::

## Kā nodoklis darbojas jūsu grāmatvedībā

Nodoklis, ko iekasējat no klientiem, nav jūsu ieņēmumi. Jūs to iekasējat valsts vārdā. Nodoklis, ko maksājat piegādātājiem, ja to varat atgūt, nav jūsu izdevumi. Abi nonāk vienā bilances kontā `Tax payable`:

- Nodoklis par pārdošanu palielina jūsu parādu.
- Nodoklis par pirkumiem to samazina.
- Atlikums ir summa, kas jums jāmaksā nodokļu administrācijai vai kas tai jāatmaksā jums.

## Nodokļu koda izveide

Atveriet `Settings` → `Tax Codes` un noklikšķiniet uz `New Tax Code`.

| Lauks | Kas jāievada |
|---|---|
| `Name` | Tas, ko redzēsiet, izvēloties kodu, piemēram, „GST 10%” vai „PVN 20% standarta likme” |
| `Label` | Nav obligāts. Tas, kas nosaukuma vietā tiek drukāts dokumentos |
| Nodokļu likme | `Zero (0%)`, `Pass-through (100%)` vai `Custom %` |
| `Rate` | Iespējai `Custom %`: procentu likme |
| `Account` | Kur nodoklis nonāk. Atstājiet `Tax payable`, ja vien jums nav vajadzīgi atsevišķi konti |
| `Reverse charged` | Skatiet tālāk |
| `Custom sales invoice title`, `Custom credit note title` | Ja rēķiniem ar šo kodu jābūt ar virsrakstu, piemēram, „Nodokļu rēķins” |
| `Inactive` | Paslēpj kodu, kuru vairs neizmantojat |

### Kuri kodi man ir vajadzīgi?

Izveidojiet pa vienam katram piemērošanas veidam, kas nodokļu deklarācijā jānorāda atsevišķi. Tipisks komplekts:

| Kods | Likme | Kam |
|---|---|---|
| Standarta likme | Jūsu valsts likme | Lielākajai daļai pārdošanas darījumu un pirkumu |
| Samazinātā likme | Zemāka likme | Precēm un pakalpojumiem, kam piemēro samazināto likmi |
| 0% likme | `Zero (0%)` | Ar nodokli apliekami ar 0% likmi, piemēram, eksports. Deklarācijā tomēr jānorāda |
| Atbrīvots | `Zero (0%)` | No nodokļa atbrīvotiem darījumiem, ja deklarācijā jānorāda to kopsumma |

Kods ar nulles likmi nodokli neaprēķina, taču darījums parādās nodokļu pārskatos. Rinda, kurai nodokļu koda nav vispār, nodokļu pārskatos netiek iekļauta. Tā ir atšķirība starp „apliekams ar 0% likmi” un „nav nekāda sakara ar nodokli”.

## Vairākas likmes vienā kodā

Dažviet vienam un tam pašam pārdošanas darījumam piemēro divus nodokļus, piemēram, federālo un štata nodokli. Izvēlieties `Custom %`, pēc tam `Multiple rates` un katrai sastāvdaļai pievienojiet rindu ar tās `Name`, `Rate` un `Account`. Likmes tiek saskaitītas, un pārskatos ir redzama katra sastāvdaļa.

Katra sastāvdaļa tiek aprēķināta no pašas rindas summas. Ja vienu nodokli piemēro virs otra, ievadiet šai sastāvdaļai efektīvo likmi.

Ja sastāvdaļas maksā dažādām iestādēm vai dažādos datumos, piešķiriet katrai sastāvdaļai savu saistību kontu. Tad `Summary` rāda, cik esat parādā katrai iestādei, un katrai maksājat ar maksājumu uz tās kontu.

::: example Štata, apgabala un sabiedriskā transporta nodoklis
Pārdošanas darījumam štats piemēro 4% nodokli, apgabals 1.5% un sabiedriskā transporta rajons 0.75%. Vienam kodam „Pārdošanas nodoklis 6.25%” ir trīs sastāvdaļas, kas tiek grāmatotas kontos „Maksājamais štata pārdošanas nodoklis”, „Maksājamais apgabala pārdošanas nodoklis” un „Maksājamais transporta nodoklis”.

Pārdošanas darījumiem ar piegādi ārpus apgabala apgabala nodokli nepiemēro. Tiem izveidojiet otru kodu „Pārdošanas nodoklis 4.75%” tikai ar štata un transporta sastāvdaļām, kas tiek grāmatotas tajos pašos divos kontos.
:::

Izveidojiet pa vienam kodam katrai sastāvdaļu kombinācijai, kas var tikt piemērota. Kad mainās vienas sastāvdaļas likme, izveidojiet jaunus kodus ar jauno likmi un saglabājiet tos pašus kontus.

## Iziet cauri (100%)

Ar `Pass-through (100%)` visa rindas summa ir nodoklis. Izmantojiet to, kad maksājat tikai nodokli bez neto summas, piemēram, importa PVN, ko maksājat muitai vai kravu ekspeditoram.

## Apgrieztā nodokļa maksāšana

Apgrieztās nodokļa maksāšanas gadījumā jūs kaut ko nopērkat, un pārdevējs nodokli nepiemēro, bet nodoklis jāaprēķina jums pašam, it kā jūs būtu gan pārdevējs, gan pircējs. Tas ir izplatīti pakalpojumiem, kas pirkti no ārvalstīm.

Kodam ar `Custom %` atzīmējiet `Reverse charged`. Manager tad aprēķina nodokli un iegrāmato to divreiz: vienreiz kā maksājamo nodokli un vienreiz kā atgūstamo nodokli. Kontā `Tax payable` abas summas savstarpēji dzēšas, piegādātājam maksājamā summa nemainās, un abi skaitļi parādās jūsu nodokļu pārskatos.

::: example Programmatūra, kas pirkta no ārvalstīm par 1,000, ar 5% apgriezto nodokļa maksāšanu
| Konts | Debits | Kredīts |
|---|--:|--:|
| Datoru izdevumi | 1,000.00 | |
| Apmaksājamais nodoklis | 50.00 | |
| Apmaksājamais nodoklis | | 50.00 |
| Apmaksājami konti | | 1,000.00 |

Piegādātājam jūs samaksājat 1,000. Šie 50 šim kodam tiek uzrādīti gan kā nodoklis par pārdošanu, gan kā nodoklis par pirkumiem.
:::

Kods ar nulles likmi atstātu tādu pašu atlikumu, taču nodokļu deklarācijās parasti prasa abus skaitļus. Tieši tam ir paredzēts apgrieztās nodokļa maksāšanas kods.

## Vienotās likmes režīmi

Vienotās likmes režīmā jūs klientiem piemērojat standarta likmi, bet nodokļu administrācijai maksājat mazāku procentu un nodokli par pirkumiem neatgūstat. Starpība paliek jums kā ieņēmumi.

Iestatiet to kā `Multiple rates` kodu ar divām sastāvdaļām:

| Sastāvdaļa | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Nodoklis, ko redz klients | Piemēram, „GST” | 10 | Jūsu nodokļu konts |
| Daļa, ko paturat | Atstājiet tukšu | -3 | Tas pats nodokļu konts |

Klientam tiek piemēroti 10%. Nodokļu kontā paliek tikai 7%. Atlikušie 3% tiek pieskaitīti rindas ieņēmumu kontam.

::: example Pārdošana par 100 ar šo kodu
| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi | 110.00 | |
| Pārdošana | | 103.00 |
| Apmaksājamais nodoklis | | 7.00 |
:::

Abas sastāvdaļas tiek aprēķinātas no summas bez nodokļa. Ja jūsu režīmā procents ir noteikts kā daļa no kopsummas ar nodokli, vispirms to pārrēķiniet. Šādā režīmā pirkumiem nodokļu kodu neizmantojiet: ievadiet tos ar izmaksās iekļautu nodokli.

## Atsevišķi nodokļu konti

Pēc noklusējuma katrs kods tiek grāmatots kontā `Tax payable`. Ja jums vajadzīgi atsevišķi atlikumi, piemēram, diviem dažādiem nodokļiem, ko maksā divām iestādēm, izveidojiet saistību kontus savā [kontu plānā](/accountants/chart-of-accounts/) un izvēlieties tos nodokļu koda laukā `Account`.

## Lai nodokļu kodi aizpildītos paši

Reti kad gribas nodokļu kodu izvēlēties ar roku katrā rindā.

| Kam iestatīt noklusējumu | Kur | Ietekme |
|---|---|---|
| Kontam | `Settings` → `Chart of Accounts` → konts → `Autofill` → `Tax Code` | Izvēloties kontu rindā, kods tiek ierakstīts automātiski |
| Inventāra vienībai vai precei, kas nav noliktavā | Vienība → `Autofill` → `Tax Code` | Izvēloties vienību, kods tiek ierakstīts automātiski |

## Likmes maiņa

Kad valsts maina likmi, **izveidojiet jaunu nodokļu kodu** jaunajai likmei un veco atzīmējiet kā `Inactive`. Nerediģējiet esošā koda likmi: tad nodoklis tiktu pārrēķināts visos agrākajos darījumos, kuros šis kods izmantots.

Neaktīvs kods vairs netiek piedāvāts, kad rindā izvēlaties nodokļu kodu. Agrākajos darījumos tas saglabājas, un atzīmi `Inactive` varat noņemt, ja kodu atkal sāk izmantot. Izmantotu kodu nevar izdzēst. Ja veco kodu pārdēvējat, piemēram, par „GST 10% (līdz 2025)”, vecos pārskatus ir vieglāk lasīt.

## Tālāk

- [Nodoklis darījumos](/tax/tax-on-transactions/): summas ar nodokli un bez nodokļa.
- [Nodokļu pārskati](/tax/tax-reports/): skaitļi jūsu deklarācijai un nodokļa samaksa.
