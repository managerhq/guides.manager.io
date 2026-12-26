---
title: "Ripoti za kodi na kulipa kodi"
description: "Pata tarakimu za ritani yako ya kodi, zikague, na urekodi malipo kwa mamlaka ya kodi."
navTitle: "Ripoti za kodi"
sourceHash: "b35b156167b0"
---
Mwishoni mwa kila kipindi cha kodi unahitaji mambo mawili: tarakimu za kuweka kwenye ritani, na rekodi ya malipo au ya marejesho.

## Ripoti

Ziko kwenye kichupo cha `Reports` chini ya kichwa `Tax Codes`, mara unapokuwa na kasma ya kodi.

| Ripoti | Huonyesha | Itumie kwa |
|---|---|---|
| `Tax Summary` | Kwa kila kasma ya kodi: kodi iliyokusanywa kwenye mauzo, kodi iliyolipwa kwenye manunuzi, na kiasi halisi | Tarakimu kuu za ritani |
| `Tax Audit` | Kwa kila kasma ya kodi: mauzo na manunuzi halisi pamoja na kodi, na uwezo wa kuingia ndani hadi kwenye kila muamala | Kukagua tarakimu na kujibu maswali kuzihusu |
| `Tax Totals` | Kwa kila kasma ya kodi na kipengele: jumla kabla ya kodi, kodi, jumla pamoja na kodi | Ritani zinazotaka mauzo yanayotozwa kodi |
| `Tax Transactions` | Kila mstari uliotozwa kodi katika kipindi | Orodha kamili, kwa ajili ya kupitia au kuhamisha |
| `Tax Reconciliation` | Akaunti za kodi: salio la mwanzo, kodi inayotokana na kasma za kodi, malipo na marejesho, salio la mwisho | Kuthibitisha kwamba taarifa ya hali ya kifedha inakubaliana na ritani zako |
| `Taxable Sales per Customer` | Mauzo yanayotozwa kodi yakiwa yamepangwa kwa mteja | Ritani zinazoorodhesha wateja |
| `Taxable Purchases per Supplier` | Manunuzi yanayotozwa kodi yakiwa yamepangwa kwa msambazaji | Ritani zinazoorodhesha wasambazaji |

## Unda ripoti

1. Bofya jina la ripoti, kisha `New Report`.
2. Ingiza kipindi katika `From` na `To`.
3. Chagua `Accounting method`:
   - `Accrual basis`: kodi huhesabiwa kwenye tarehe ya ankara.
   - `Cash basis`: kodi huhesabiwa ankara inapolipwa, kwa uwiano wa kiasi kilicholipwa.
4. Bofya `Create`.

Ripoti huhifadhiwa. Kipindi kijacho, fungua ripoti ya kipindi kilichopita, bofya `Clone` na ubadilishe tarehe.

## Kagua kabla ya kuwasilisha

1. **Safisha akaunti ya `Suspense`** na uipangie akaunti miamala yote ya benki iliyoingizwa. Chochote ambacho hakijapangiwa akaunti hakina kasma ya kodi.
2. **Fungua `Tax Audit`** na upitie miamala ya kila kasma. Tafuta manunuzi yenye kasma ya aina ya mauzo, na viasi vikubwa au usivyovifahamu.
3. **Tafuta kasma zinazokosekana.** Bofya salio la akaunti ya mapato kwenye `Summary` na ukague kwamba kila mstari unaopaswa kuwa na kodi unayo.
4. **Linganisha.** Katika `Tax Reconciliation` salio la mwisho la `Tax payable` linapaswa kuwa kiasi unachokaribia kulipa, pamoja na chochote ambacho hakijalipwa cha vipindi vilivyotangulia.

## Rekodi malipo

Unapoilipa mamlaka ya kodi:

1. `Payments` → `New Payment`.
2. `Paid from`: akaunti yako ya benki. `Payee`: `Other`, mamlaka ya kodi.
3. Mstari: `Account` `Tax payable`. Kiasi: ulicholipa. **Bila kasma ya kodi.**

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Kodi inayopaswa kulipwa | 1,850.00 | |
| Fedha taslimu na usawa | | 1,850.00 |

Marejesho kutoka kwa mamlaka ya kodi ni stakabadhi kwenda `Tax payable` kwa namna ile ile.

Baada ya malipo, `Tax payable` inapaswa kuonyesha tu kodi iliyotokea tangu mwisho wa kipindi ulichokilipia.

## Ukaribishaji wa namba na marekebisho

Ritani mara nyingi hukaribishwa hadi namba kamili. Ukilipa 1,850 na vitabu vinasema 1,850.37, ile 0.37 hubaki kwenye `Tax payable`. Iondoe kwa ingizo dogo la jono kwenda akaunti ya gharama au ya mapato.

Adhabu na riba zinazotozwa na mamlaka ya kodi si kodi: zirekodi kwenye akaunti ya gharama, si kwenye `Tax payable`.

## Funga kipindi

Baada ya kuwasilisha, weka [tarehe ya kufunga](/accountants/lock-date/) kuwa siku ya mwisho ya kipindi, ili tarakimu ulizoripoti zisiweze kubadilika.

## Ritani za nchi mahususi

Ritani za baadhi ya nchi zina visanduku ambavyo havilingani kimoja kwa kimoja na kasma za kodi. Angalia `Extensions` kwenye upau wa juu kwa ajili ya nchi yako: kadhaa hutoa karatasi ya kazi au ritani katika mpangilio rasmi. Tazama [Viendelezi](/customize/extensions/).
