---
title: "Debetiniai dokumentai"
description: "Užregistruokite tiekėjui mokėtinos sumos sumažėjimą dėl grąžintų prekių, per didelės kainos ar nuolaidų."
sourceHash: "c7f8e7cf32bd"
---
Debetinis dokumentas pirkimų pusėje atitinka kreditinę sąskaitą. Jis sumažina jūsų skolą tiekėjui ir sumažina užregistruotas išlaidas arba atsargas.

Dokumentą, kurį jums siunčia, tiekėjai paprastai vadina „kreditine sąskaita“, nes jų požiūriu tai ir yra kreditinė sąskaita. Programoje Manager jį įvedate kaip debetinį dokumentą.

Naudokite jį, kai:

- grąžinate prekes tiekėjui,
- tiekėjas paprašė per didelės kainos ir ją ištaiso arba
- tiekėjas suteikia nuolaidą jau išrašęs sąskaitą faktūrą.

Skirtuką `Debit Notes` įjunkite spustelėję `Customize`.

## Debetinio dokumento kūrimas

Iš pirkimo sąskaitos faktūros: `Copy to` → `New Debit Note`. Pašalinkite eilutes, kurių pakeitimas neliečia, o likusias pakoreguokite.

Arba spustelėkite `New Debit Note`.

| Laukas | Ką įvesti |
|---|---|
| `Issue date` | Tiekėjo kreditinio dokumento data |
| `Reference` | Tiekėjo dokumento numeris |
| `Supplier` | Iš ko dokumentas gautas |
| `Purchase Invoice` | Sąskaita faktūra, su kuria dokumentas susijęs, arba palikite `Automatic` |
| Eilutės | Tos pačios prekės arba apskaitos sąskaitos kaip ir sąskaitoje faktūroje, nurodant atšaukiamus kiekius ir kainas |
| `Also acts as goods receipt` | Grąžinamoms atsargų prekėms: su šiuo debetiniu dokumentu prekės išeina iš jūsų atsargų |

Įveskite teigiamus skaičius.

Jei naudojate prekių įplaukas ir grąžinamos prekės buvo gautos su prekių įplauka, galite palikti `Also acts as goods receipt` nepažymėtą ir prekių išvykimą užregistruoti prekių įplauka su neigiamu kiekiu.

Debetinis dokumentas skirtas jūsų pačių apskaitai. Tiekėjui jis paprastai nesiunčiamas.

## Ką jis padaro

Debetinis dokumentas 100 sumai plius 10% mokestis:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Mokėtinos sumos (tiekėjas) | 110.00 | |
| Išlaidų sąskaita arba Atsargos | | 100.00 |
| Mokėtinas mokestis | | 10.00 |

- Jei sąskaita faktūra neapmokėta, jos likutis sumažėja.
- Jei jau buvote sumokėję, tiekėjas lieka skolingas jums. Jo būsena tampa `Overpaid`. Kreditas panaudojamas kitai jo sąskaitai faktūrai.

Jei lauke `Purchase Invoice` pasirinkote apmokėtą sąskaitą faktūrą, kreditas lieka prie tos sąskaitos faktūros, o pati sąskaita faktūra rodo būseną `Overpaid`. Jei norite, kad kreditas atitektų kitai sąskaitai faktūrai, palikite lauke `Automatic`. Žr. [Pirkimo sąskaitos faktūros](/purchases/purchase-invoices/).

::: note Jei pirkta ne pagal sąskaitą faktūrą
Debetinis dokumentas sumažina `Accounts payable`. Jei pirkote paprastu mokėjimu, per `Accounts payable` niekas nebuvo įrašyta, todėl debetinio dokumento nenaudokite. Kai pinigai grįžta, užregistruokite įplauką į tą pačią išlaidų sąskaitą arba tai pačiai prekei kaip ir pirkimas.
:::

## Pinigų susigrąžinimas

Jei tiekėjas grąžina jums pinigus, o ne palieka kreditą:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, ir pasirinkite tiekėją.
3. Eilutė: `Accounts payable` → tiekėjas. Suma: grąžinta suma.
