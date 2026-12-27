---
title: "Pristatymo aktai"
description: "Registruokite iš jūsų patalpų išvežamas prekes atskirai nuo sąskaitų faktūrų išrašymo."
sourceHash: "e7ca13e9f2eb"
---
Pristatymo akte išvardijamos klientui perduotos prekės. Jame yra kiekiai, bet nėra kainų. Jis keliauja kartu su prekėmis, ir klientas jį pasirašo.

Programoje Manager pristatymo aktas keičia tik atsargų kiekius. Jūsų apskaitos sąskaitų jis niekada nepaliečia.

## Ar man reikia pristatymo aktų?

| Jūsų situacija | Ar naudoti pristatymo aktus? |
|---|---|
| Parduodate paslaugas | Ne |
| Prekės išvežamos tada, kai išrašote sąskaitą faktūrą, arba beveik tuo pat metu | Ne. Vietoj to sąskaitose faktūrose pažymėkite `Also acts as delivery note` |
| Prekes išsiunčiate prieš išrašydami sąskaitą faktūrą arba po to ir turite žinoti, ką dar reikia pristatyti | Taip |
| Turite kelis sandėlius ir reikia užregistruoti, iš kurio prekės išvežtos | Taip |

::: warning Jei parduodate atsargų prekes, pasirinkite vieną iš dviejų būdų
Sąskaita faktūra už atsargų prekes pati savaime prekių iš jūsų lentynos programoje Manager nenuima. Ji užregistruoja, kad esate skolingi klientui prekes (`Qty to deliver`). Prekės iš `Qty on hand` išeina tada, kai įvedate pristatymo aktą arba kai sąskaitoje faktūroje pažymėta `Also acts as delivery note`.

Jei nedarote nei vieno, nei kito, `Qty on hand` niekada nesumažėja. Jei pristatymo aktų nenorite, pardavimo sąskaitų faktūrų lange `Form Defaults` pažymėkite `Also acts as delivery note`, kad ši parinktis būtų įjungta kiekvienoje naujoje sąskaitoje faktūroje.
:::

## Pristatymo akto sukūrimas

Įjunkite skirtuką `Delivery Notes`. Įprastas būdas yra kurti iš sąskaitos faktūros arba pardavimų užsakymo: atidarykite dokumentą ir pasirinkite `Copy to` → `New Delivery Note`.

| Laukas | Ką įvesti |
|---|---|
| `Delivery date` | Kada prekės išvežtos |
| `Reference` | Pristatymo akto numeris |
| `From` | Inventoriaus saugojimo vieta, iš kurios prekės išvežtos |
| `To` | Klientas |
| `Order number`, `Invoice number` | Sąsajos su pardavimų užsakymu ir pardavimo sąskaita faktūra |
| `Delivery address` | Iš kliento kortelės |
| Eilutės | `Item`, `Description`, `Qty` |

Ką verta žinoti apie formą:

- Laukas `Delivery address` užpildomas tik tada, jei kliento kortelėje įrašytas `Delivery address`. Sąskaitos faktūros pateikimo adreso Manager vietoj jo nenaudoja, todėl, jei laukas tuščias, adresą įveskite patys.
- Pristatymo aktas paima prekes iš vienos atsargų vietos. Jei prekės išvežamos iš dviejų vietų, reikia dviejų pristatymo aktų.
- Būtent pagal sąsają su pardavimų užsakymu Manager atlaisvina užsakymo `Qty reserved` ir nustato jo `Status`. Komanda `Copy to` sąsajas užpildo už jus. Jei pristatymo aktą įvedate nuo pradžių, užsakymą ir sąskaitą faktūrą pasirinkite patys.
- `Custom title` pakeičia dokumento pavadinimą, pavyzdžiui, į „Pakavimo lapas“.
- Iš kliento grįžtančios prekės: įveskite pristatymo aktą su neigiamu `Qty`, kuris papildo [kreditinę sąskaitą](/sales/credit-notes/), nebent kreditinėje sąskaitoje pažymėta `Also acts as delivery note`.

## Ką jis padaro

Kiekvienai akte nurodytai atsargų prekei:

- `Qty on hand` sumažėja.
- `Qty to deliver` sumažėja, jei klientui už prekes jau išrašyta sąskaita faktūra.
- `Qty to invoice` padidėja, jei dar neišrašyta. Jis vėl sumažėja, kai išrašote sąskaitą faktūrą.

`Qty owned` nesikeičia: nuosavybė klientui pereina kartu su sąskaita faktūra, o ne su pristatymu. Tai paaiškinta su pavyzdžiu, kurį galite išbandyti patys, vadove [Kiekiai, kuriuos seka Manager](/inventory/quantities/).

## Kaip pamatyti, ką dar reikia pristatyti

- Skirtukas `Customers`, stulpelis `Qty to deliver`: spustelėkite skaičių, kad pamatytumėte prekes.
- Skirtukas `Inventory Items`, stulpelis `Qty to deliver`: spustelėkite skaičių, kad pamatytumėte klientus.
- Skirtukas `Sales Orders`, stulpelis `Qty reserved`: prekės užsakymuose, pagal kuriuos nei išrašyta sąskaita faktūra, nei pristatytos prekės.

## Kaip pamatyti, už ką dar reikia išrašyti sąskaitą faktūrą

Prekes, kurias pristatėte prieš išrašydami sąskaitą faktūrą, lengva pamiršti. Manager jas laiko matomas:

- Skirtukas `Customers`, stulpelis `Qty to invoice`: spustelėkite skaičių, kad pamatytumėte prekes.
- Skirtukas `Inventory Items`, stulpelis `Qty to invoice`: spustelėkite skaičių, kad pamatytumėte klientus.
