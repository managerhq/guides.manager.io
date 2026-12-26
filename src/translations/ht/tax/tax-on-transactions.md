---
title: "Taks sou tranzaksyon"
description: "Mete yon kòd taks sou yon liy, montan ak taks ladan ak montan san taks, epi ki kote kaz pou koche a diferan selon dokiman an."
sourceHash: "faf4d62d41a2"
---
Depi ou gen omwen yon [kòd taks](/tax/tax-codes/), yon kolòn `Tax Code` parèt sou liy tranzaksyon ou yo. Chwazi yon kòd sou yon liy epi Manager kalkile taks la pou liy sa a.

## Ak taks ladan oswa san taks

Yon pri ka bay **anvan** taks («100 plis taks») oswa **ak taks ladan** («110 ak taks ladan»). Ou di Manager ki kalite chif w ap tape a.

<div data-widget="tax"></div>

Kalkil la, pou yon montan 110 a 10%:

| Ou tape | Sa li vle di | Taks | Nèt | Total |
|---|---|--:|--:|--:|
| 110, san taks | 110 anvan taks | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, ak taks ladan | 110 ak taks ladan | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Taks la kalkile epi awondi sou chak liy.

## Kaz pou koche a diferan selon dokiman an

Sa fè anpil moun twonpe.

| Dokiman | Montan yo konsidere kòm | Pou chanje sa, koche |
|---|---|---|
| Pwofòma vant, kòmann vant ak fakti vant; nòt kredi | **San** taks | `Amounts are tax inclusive` |
| Pwofòma acha, bon kòmann ak fakti acha; nòt debi | **San** taks | `Amounts are tax inclusive` |
| Reklamasyon depans | **San** taks | `Amounts are tax inclusive` |
| Resi ak peman | **Ak** taks ladan | `Amounts are tax exclusive` |
| Antre jounal | **Ak** taks ladan, toujou | – |

Rezon an: dabitid yon fakti bati apati pri anvan taks. Yon resi oswa yon peman kòmanse ak montan ki te vrèman deplase nan labank lan, ki gen taks ladan.

Si ou toujou travay menm jan an, defini kaz pou koche a nan `Form Defaults` pou tab sa a.

::: warning Pri itèm yo pa konvèti
Yon pri vant oswa yon pri acha ki anrejistre sou yon itèm envantè oswa yon itèm non-envantè ranpli jan li ye a. Lè ou koche oswa dekoche kaz la, sa pa rekalkile l. Deside si pri itèm ou yo gen taks ladan, epi mete kaz la an akò ak sa.
:::

## Sa ki anrejistre nan kont yo

Montan nèt la ale nan kont ki sou liy lan. Taks la ale nan kont kòd taks la, nòmalman `Tax payable`.

Yon vant 100 plis 10% taks:

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a resevwa | 110.00 | |
| Vant | | 100.00 |
| Taks peyab | | 10.00 |

Yon acha 100 plis 10% taks:

| Kont | Debi | Kredi |
|---|--:|--:|
| Reparasyon | 100.00 | |
| Taks peyab | 10.00 | |
| Kont a peye | | 110.00 |

Apre toude, `Tax payable` se zewo: ou te kolekte 10 epi ou te peye 10.

## Liy kote ou pa dwe sèvi ak yon kòd taks

- **Peman yon fakti.** Yon liy resi oswa peman ki ale nan `Accounts receivable` oswa `Accounts payable` pa gen kòd taks. Taks la te regle deja sou fakti a.
- **Lajan ki pa yon vant ni yon acha:** transfè, prè, lajan pwopriyetè a, salè.
- **Peman bay otorite fiskal la.** Se yon peman nan `Tax payable` san kòd taks.
- **Acha kote ou pa ka reklame taks la.** Antre tout montan an san kòd taks, konsa taks la vin fè pati pri koutan an.

## Depans ki an pati prive

Lè yon pati nan yon acha se pou izaj prive pwopriyetè a, dabitid taks ki sou pati sa a pa ka reklame. Separe acha a an de liy: pati biznis la ak kòd taks la, epi pati prive a, ak taks li ladan, san kòd taks epi anrejistre sou kont pwopriyetè a.

::: example Gaz pou 110 ak 10% taks ladan, mwatye ladan l prive
Li antre sou yon peman, kote montan yo gen taks ladan:

| Liy | Kont | Montan | Kòd taks |
|---|---|--:|---|
| Pati biznis | Depans veyikil a motè | 55.00 | GST 10% |
| Pati prive | Kont kapital pwopriyetè a, kòm prelèvman | 55.00 | Okenn |

| Kont | Debi | Kredi |
|---|--:|--:|
| Depans veyikil a motè | 50.00 | |
| Taks peyab | 5.00 | |
| Kont Kapital (pwopriyetè) | 55.00 | |
| Lajan ak ekivalan lajan | | 110.00 |

Se sèlman 5 nan 10 taks la ki reklame, epi rapò taks yo montre yon acha 50.
:::

Menm separasyon an mache sou yon fakti acha oswa yon reklamasyon depans. Mande kontab ou ki pati ki otorize.

## Taks sou antre jounal

Si yon liy antre jounal dwe parèt nan rapò taks yo, ba li yon kòd taks. Montan an konsidere kòm li gen taks ladan, epi Manager separe taks la. Sèvi ak `For tax purposes, this is` pou di si li konte kòm yon vant oswa yon acha.

## Plizyè to sou yon sèl dokiman

Chak liy gen pwòp kòd taks pa li, donk yon sèl fakti ka melanje liy nan to estanda, nan to redui ak nan to zewo.

## Kolòn taks la sou dokiman enprime

Koche `Show tax amount column` sou yon dokiman pou enprime taks la pou chak liy. Total pou chak kòd taks enprime anba.

## Taks sou baz trezori

Si ou rapòte taks lè yo peye ou, pa lè ou faktire, ou toujou antre tout bagay menm jan an. Chwazi `Cash basis` kòm `Accounting method` sou rapò taks yo. Gade [Rapò taks](/tax/tax-reports/).
