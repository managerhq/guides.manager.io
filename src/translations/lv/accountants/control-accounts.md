---
title: "Kontroles konti"
description: "Bilances rindas, kas summē jūsu klientus, piegādātājus, bankas kontus un citas palīggrāmatas, un kā tās sadalīt."
sourceHash: "9ddcd3f29660"
---
Kontroles konts ir viena bilances rinda, kas pārstāv daudzus atsevišķus atlikumus.

::: owner
Rinda `Accounts receivable` jūsu bilancē saka, ka klienti jums kopā ir parādā 12,400. Tā nesaka, kuri. To pasaka cilne `Customers`: katram klientam ir savs atlikums, un atlikumu summa ir 12,400. Bilances rinda ir kontroles konts. Klientu sarakstu, kas ir aiz tās, sauc par palīggrāmatu.
:::

## Kontroles konti, ko izveido Manager

| Palīggrāmata (cilne) | Noklusējuma kontroles konts | Kur tas atrodas |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aktīvi |
| `Customers` | `Accounts receivable` | Aktīvi |
| `Suppliers` | `Accounts payable` | Saistības |
| `Inventory Items` | `Inventory on hand` | Aktīvi |
| `Fixed Assets` | `Fixed assets, at cost` un `Fixed assets, accumulated depreciation` | Aktīvi |
| `Intangible Assets` | `Intangible assets, at cost` un `Intangible assets, accumulated amortization` | Aktīvi |
| `Investments` | `Investments` | Aktīvi |
| `Employees` | `Employee clearing account` | Saistības |
| `Capital Accounts` | `Capital Accounts` | Pašu kapitāls |
| `Special Accounts` | `Special Accounts` | Aktīvi |

Katrs no tiem parādās, kad attiecīgajā cilnē pievienojat pirmo ierakstu.

## Kontroles konta izmantošana darījumā

Kad rindā izvēlaties kontroles kontu, Manager jautā, kuru apakškontu domājat:

- `Accounts receivable` prasa norādīt lauku `Customer` un, ja vēlaties, lauku `Invoice`.
- `Accounts payable` prasa norādīt lauku `Supplier` un, ja vēlaties, lauku `Invoice`.
- `Fixed assets, at cost` prasa norādīt lauku `Fixed asset`.
- `Capital Accounts` prasa norādīt kapitāla kontu.
- `Employee clearing account` prasa norādīt lauku `Employee`.

Ja apakškontu atstājat tukšu, Manager nevar noteikt, kura atlikums jāmaina, un summu iegrāmato kontā `Suspense`.

## Kāpēc var būt vajadzīgs vairāk nekā viens

Pēc noklusējuma katrai palīggrāmatai ir viena rinda. Reizēm ar to nepietiek:

| Situācija | Kādus pielāgotus kontroles kontus izveidot |
|---|---|
| Kredītkarte ir parāds, nevis aktīvs | Saistību kontroles konts „Kredītkartes” bankas kontiem |
| Vēlaties katru banku redzēt savā rindā | Viens kontroles konts katrai bankai |
| Aizdevumi saistītajām pusēm un aizņēmumi no tām, uzskaitīti kā īpašie konti | „Izsniegtie aizdevumi” aktīvos un „Saņemtie aizņēmumi” saistībās |
| Transportlīdzekļi un iekārtas parādīti atsevišķi | „Transportlīdzekļi, iegādes izmaksās”, „Iekārtas, iegādes izmaksās” un atbilstoši uzkrātā nolietojuma konti |
| Izejvielas un gatavā produkcija parādītas atsevišķi | Divi krājumu kontroles konti |
| Pircēju parādi un citi debitoru parādi | Divi klientu kontroles konti |
| Izmaksājamās algas un aizdevumi darbiniekiem | Divi darbinieku kontroles konti |

## Pielāgota kontroles konta izveide

1. Atveriet `Settings` → `Control Accounts`.
2. Izvēlieties, kāda veida palīggrāmatai tas paredzēts.
3. Noklikšķiniet uz `New Control Account`.
4. Ievadiet lauku `Name`, ja vēlaties, arī `Code`, un laukā `Group` izvēlieties bilances grupu, kurai konts pieder. Noklikšķiniet uz `Create`.

## Ierakstu piesaistīšana tam

Tiklīdz palīggrāmatai ir vismaz viens pielāgots kontroles konts, katra šīs palīggrāmatas ieraksta veidlapā ir lauks `Control account`.

1. Atveriet ierakstu ar `Edit`: bankas kontu, klientu, pamatlīdzekli un tā tālāk.
2. Laukā `Control account` izvēlieties kontroles kontu.
3. Noklikšķiniet uz `Update`.

Ja lauku atstājat tukšu, ieraksts paliek noklusējuma kontroles kontā. Pamatlīdzekļiem (ekrānā „Ilgtermiņa aktīvi”) ir divi lauki: viens iegādes izmaksām un viens uzkrātajam nolietojumam.

Visi ieraksta darījumi, gan pagātnes, gan nākotnes, uzreiz pāriet uz jauno kontroles kontu. Ja noklusējuma kontroles kontu vairs neizmanto neviens ieraksts, tas pazūd no kontu plāna. Tas joprojām ir noklusējuma konts: jauns ieraksts ar tukšu lauku `Control account` to atgriež.

::: example Pamatlīdzekļi pa kategorijām
Uzņēmums vēlas zemi un ēkas, transportlīdzekļus un mēbeles redzēt atsevišķās rindās, katru ar savu uzkrāto nolietojumu.

1. Sadaļā `Settings` → `Control Accounts` izveidojiet trīs kontroles kontus pamatlīdzekļiem iegādes izmaksās: „Zeme un ēkas”, „Transportlīdzekļi” un „Mēbeles”.
2. Izveidojiet vēl trīs uzkrātajam nolietojumam: „Zeme un ēkas, uzkrātais nolietojums” un tāpat pārējiem diviem.
3. Ielieciet visus sešus vienā bilances grupā, lai katra iegādes izmaksu rinda atrastos blakus savai nolietojuma rindai.
4. Rediģējiet katru aktīvu cilnē `Fixed Assets` un izvēlieties tā divus kontroles kontus.
:::

::: example Kredītkarte
1. `Settings` → `Control Accounts`, veids: bankas konti, `New Control Account`, nosaukums „Kredītkartes”, grupa `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nosaukums „Uzņēmuma Visa”, `Control account`: „Kredītkartes”.
3. Pirkumus ar karti reģistrējiet kā maksājumus no konta „Uzņēmuma Visa”. Kartes parāda dzēšanu reģistrējiet kā pārskaitījumu starp kontiem no sava bankas konta uz kontu „Uzņēmuma Visa”.

Tagad kartes atlikums ir redzams saistībās.
:::

## Kad konts vairs nav vajadzīgs

Atveriet kontroles kontu ar `Edit` un atzīmējiet `Inactive`. Tas tiek paslēpts izvēles sarakstos un saglabā savu vēsturi. Par neaktīviem var padarīt tikai jūsu izveidotos kontroles kontus, nevis iebūvētos.
