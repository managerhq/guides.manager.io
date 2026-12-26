---
title: "Akaunti za udhibiti"
description: "Mistari ya taarifa ya hali ya kifedha inayojumlisha wateja wako, wasambazaji, akaunti za benki na leja ndogo nyingine, na jinsi ya kuigawa."
sourceHash: "9ddcd3f29660"
---
Akaunti ya udhibiti ni mstari mmoja kwenye taarifa ya hali ya kifedha unaowakilisha masalio mengi ya mmoja mmoja.

::: owner
`Accounts receivable` kwenye taarifa yako ya hali ya kifedha inasema wateja wanadaiwa na wewe jumla ya 12,400. Haisemi ni nani. Kichupo cha `Customers` ndicho kinasema: kila mteja ana salio lake, na masalio hayo yakijumlishwa ni 12,400. Mstari ulio kwenye taarifa ya hali ya kifedha ndio akaunti ya udhibiti. Orodha ya wateja iliyo nyuma yake huitwa leja ndogo.
:::

## Akaunti za udhibiti ambazo Manager huzitengeneza

| Leja ndogo (kichupo) | Akaunti ya udhibiti ya chaguo-msingi | Mahali inapokaa |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Rasilimali |
| `Customers` | `Accounts receivable` | Rasilimali |
| `Suppliers` | `Accounts payable` | Dhima |
| `Inventory Items` | `Inventory on hand` | Rasilimali |
| `Fixed Assets` | `Fixed assets, at cost` na `Fixed assets, accumulated depreciation` | Rasilimali |
| `Intangible Assets` | `Intangible assets, at cost` na `Intangible assets, accumulated amortization` | Rasilimali |
| `Investments` | `Investments` | Rasilimali |
| `Employees` | `Employee clearing account` | Dhima |
| `Capital Accounts` | `Capital Accounts` | Mtaji |
| `Special Accounts` | `Special Accounts` | Rasilimali |

Kila moja hutokea unapoongeza rekodi ya kwanza kwenye kichupo chake.

## Kutumia akaunti ya udhibiti kwenye muamala

Unapochagua akaunti ya udhibiti kwenye mstari, Manager hukuuliza unamaanisha akaunti ndogo ipi:

- `Accounts receivable` huuliza `Customer`, na kwa hiari `Invoice`.
- `Accounts payable` huuliza `Supplier`, na kwa hiari `Invoice`.
- `Fixed assets, at cost` huuliza `Fixed asset`.
- `Capital Accounts` huuliza akaunti ya mtaji.
- `Employee clearing account` huuliza `Employee`.

Ukiiacha akaunti ndogo tupu, Manager haiwezi kujua ni salio la nani la kubadilisha, na hupeleka kiasi hicho kwenye `Suspense`.

## Kwa nini unaweza kutaka zaidi ya moja

Chaguo-msingi hukupa mstari mmoja kwa kila leja ndogo. Wakati mwingine hiyo haitoshi:

| Hali | Akaunti za udhibiti maalum za kutengeneza |
|---|---|
| Kadi ya mkopo ni deni, si rasilimali | Akaunti ya udhibiti ya dhima “Kadi za mkopo” kwa ajili ya akaunti za benki |
| Unataka kila benki ioneshwe kwenye mstari wake | Akaunti moja ya udhibiti kwa kila benki |
| Mikopo kwa wahusika wenye uhusiano na kutoka kwao, inayotunzwa kama akaunti maalum | “Mikopo ya kupokea” chini ya rasilimali na “Mikopo ya kulipa” chini ya dhima |
| Magari na mitambo vioneshwe kila kimoja peke yake | “Magari, kwa gharama”, “Mitambo, kwa gharama”, na akaunti zinazoendana nazo za limbikizo la uchakavu |
| Malighafi na bidhaa zilizokamilika vioneshwe kila kimoja peke yake | Akaunti mbili za udhibiti za bidhaa ghalani |
| Wadaiwa wa biashara na wasio wa biashara | Akaunti mbili za udhibiti za wateja |
| Mishahara ya kulipa na mikopo ya wafanyakazi | Akaunti mbili za udhibiti za waajiriwa |

## Tengeneza akaunti ya udhibiti maalum

1. Nenda kwenye `Settings` → `Control Accounts`.
2. Chagua aina ya leja ndogo inayohusika.
3. Bofya `New Control Account`.
4. Weka `Name`, kwa hiari `Code`, kisha chagua `Group` kwenye taarifa ya hali ya kifedha inapostahili kukaa. Bofya `Create`.

## Ipangie rekodi

Mara angalau akaunti moja ya udhibiti maalum inapokuwepo kwa leja ndogo, kila rekodi ya leja ndogo hiyo huwa na sehemu ya `Control account` kwenye fomu yake.

1. Fungua rekodi kwa `Edit`: akaunti ya benki, mteja, rasilimali ya kudumu na kadhalika.
2. Chagua akaunti ya udhibiti kwenye `Control account`.
3. Bofya `Update`.

Ukiiacha sehemu hiyo tupu, rekodi hubaki kwenye akaunti ya udhibiti ya chaguo-msingi. Rasilimali za kudumu zina sehemu mbili, moja ya gharama na moja ya limbikizo la uchakavu.

Miamala yote ya rekodi hiyo, iliyopita na ijayo, huhamia kwenye akaunti mpya ya udhibiti mara moja. Ikiwa hakuna rekodi inayotumia tena akaunti ya udhibiti ya chaguo-msingi, hutoweka kwenye jedwali la akaunti. Bado ndiyo chaguo-msingi: rekodi mpya yenye sehemu tupu ya `Control account` huirudisha.

::: example Rasilimali za kudumu kwa makundi
Biashara inataka ardhi na majengo, magari na samani viwe kwenye mistari tofauti, kila kimoja na limbikizo lake la uchakavu.

1. Chini ya `Settings` → `Control Accounts`, tengeneza akaunti tatu za udhibiti za rasilimali za kudumu kwa gharama: “Ardhi na majengo”, “Magari” na “Samani”.
2. Tengeneza nyingine tatu za limbikizo la uchakavu: “Ardhi na majengo, limbikizo la uchakavu” na vivyo hivyo kwa zile mbili nyingine.
3. Ziweke zote sita kwenye kundi moja la taarifa ya hali ya kifedha, ili kila mstari wa gharama ukae pamoja na mstari wake wa uchakavu.
4. Hariri kila rasilimali kwenye kichupo cha `Fixed Assets` na uchague akaunti zake mbili za udhibiti.
:::

::: example Kadi ya mkopo
1. `Settings` → `Control Accounts`, aina akaunti za benki, `New Control Account`, jina “Kadi za mkopo”, kundi `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, jina “Visa ya Kampuni”, `Control account` “Kadi za mkopo”.
3. Rekodi manunuzi ya kadi kama malipo kutoka “Visa ya Kampuni”. Rekodi kulipa deni la kadi kama uhamisho wa fedha kati ya akaunti kutoka akaunti yako ya benki kwenda “Visa ya Kampuni”.

Salio la kadi sasa linaonekana chini ya dhima.
:::

## Usipoihitaji tena

Fungua akaunti ya udhibiti kwa `Edit` na uweke tiki kwenye `Inactive`. Hufichwa kwenye orodha za kuchagua na huhifadhi historia yake. Ni akaunti za udhibiti ulizozitengeneza wewe tu zinazoweza kufanywa zisitumike, si zile za ndani ya mfumo.
