---
title: "Mokestis operacijose"
description: "Mokesčio kodo priskyrimas eilutei, sumos su mokesčiu ir be mokesčio ir kuo žymimasis langelis skiriasi įvairiuose dokumentuose."
sourceHash: "faf4d62d41a2"
---
Kai turite bent vieną [mokesčio kodą](/tax/tax-codes/), jūsų operacijų eilutėse atsiranda stulpelis `Tax Code`. Pasirinkite eilutėje kodą, ir Manager apskaičiuos tos eilutės mokestį.

## Su mokesčiu ar be mokesčio

Kaina gali būti nurodyta **be** mokesčio („100 plius mokestis“) arba **su** mokesčiu („110 su mokesčiu“). Jūs nurodote Manager, kurios rūšies skaičių įvedate.

<div data-widget="tax"></div>

Skaičiavimas, kai suma yra 110, o tarifas 10%:

| Jūs įvedate | Reikšmė | Mokestis | Suma be mokesčio | Iš viso |
|---|---|--:|--:|--:|
| 110, be mokesčio | 110 be mokesčio | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, su mokesčiu | 110 su mokesčiu | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Mokestis apskaičiuojamas ir apvalinamas kiekvienoje eilutėje.

## Skirtinguose dokumentuose žymimasis langelis skiriasi

Čia žmonės dažnai suklysta.

| Dokumentas | Sumos laikomos | Kad pakeistumėte, pažymėkite |
|---|---|---|
| Pardavimo pasiūlymai, užsakymai ir sąskaitos faktūros; kreditinės sąskaitos | **Be** mokesčio | `Amounts are tax inclusive` |
| Pirkimo pasiūlymai, užsakymai ir sąskaitos faktūros; debetiniai dokumentai | **Be** mokesčio | `Amounts are tax inclusive` |
| Avanso apyskaitos | **Be** mokesčio | `Amounts are tax inclusive` |
| Įplaukos ir mokėjimai | **Su** mokesčiu | `Amounts are tax exclusive` |
| Žurnalo įrašai | **Su** mokesčiu, visada | – |

Paaiškinimas: sąskaita faktūra paprastai sudaroma iš kainų be mokesčio. Įplauka arba mokėjimas prasideda nuo sumos, kuri iš tikrųjų pajudėjo banke, o į ją mokestis įskaičiuotas.

Jei visada dirbate vienu būdu, nustatykite žymimąjį langelį to skirtuko nustatymuose `Form Defaults`.

::: warning Prekių kainos neperskaičiuojamos
Atsargų arba ne atsargų prekės kortelėje išsaugota pardavimo arba pirkimo kaina įrašoma tokia, kokia yra. Pažymėjus langelį arba nuėmus žymą, ji neperskaičiuojama. Nuspręskite, ar jūsų prekių kainos yra su mokesčiu, ir atitinkamai nustatykite žymimąjį langelį.
:::

## Kas užregistruojama

Suma be mokesčio įrašoma į eilutėje nurodytą sąskaitą. Mokestis įrašomas į mokesčio kodo sąskaitą, paprastai `Tax payable`.

Pardavimas už 100 plius 10% mokestis:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos | 110.00 | |
| Pardavimai | | 100.00 |
| Mokėtinas mokestis | | 10.00 |

Pirkimas už 100 plius 10% mokestis:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Remontas | 100.00 | |
| Mokėtinas mokestis | 10.00 | |
| Mokėtinos sumos | | 110.00 |

Po abiejų operacijų sąskaitos `Tax payable` likutis lygus nuliui: surinkote 10 ir sumokėjote 10.

## Eilutės, kuriose mokesčio kodo naudoti nereikia

- **Sąskaitos faktūros apmokėjimas.** Įplaukos arba mokėjimo eilutė, priskirta sąskaitai `Accounts receivable` arba `Accounts payable`, mokesčio kodo neturi. Mokestis jau buvo apskaitytas sąskaitoje faktūroje.
- **Pinigai, kurie nėra pardavimas ar pirkimas:** pervedimai, paskolos, savininko pinigai, darbo užmokestis.
- **Mokėjimas mokesčių administratoriui.** Tai mokėjimas į sąskaitą `Tax payable` be mokesčio kodo.
- **Pirkimai, kurių mokesčio atskaityti negalite.** Įveskite visą sumą be mokesčio kodo, kad mokestis taptų savikainos dalimi.

## Iš dalies asmeninės išlaidos

Kai dalis pirkinio skirta savininko asmeniniam naudojimui, tos dalies mokesčio paprastai atskaityti negalima. Padalykite pirkimą į dvi eilutes: verslo dalį su mokesčio kodu ir asmeninę dalį kartu su jos mokesčiu, be mokesčio kodo, priskirtą savininkui.

::: example Degalai už 110 su 10% mokesčiu, pusė jų – asmeniniams poreikiams
Įvedama mokėjime, kur sumos yra su mokesčiu:

| Eilutė | Sąskaita | Suma | Mokesčio kodas |
|---|---|--:|---|
| Verslo dalis | Transporto išlaidos | 55.00 | GST 10% |
| Asmeninė dalis | Savininko kapitalo sąskaita, kaip savininko išėmimas | 55.00 | Nėra |

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Transporto išlaidos | 50.00 | |
| Mokėtinas mokestis | 5.00 | |
| Investuotojų sąskaitos (savininkas) | 55.00 | |
| Pinigų ir pinigų ekvivalentai | | 110.00 |

Iš 10 mokesčio atskaitoma tik 5, o mokesčių ataskaitose rodomas pirkimas už 50.
:::

Taip pat galima padalyti pirkimo sąskaitą faktūrą arba avanso apyskaitą. Kokia dalis leidžiama, klauskite savo buhalterio.

## Mokestis žurnalo įrašuose

Jei žurnalo įrašo eilutė turi būti rodoma mokesčių ataskaitose, priskirkite jai mokesčio kodą. Suma laikoma suma su mokesčiu, ir Manager mokestį išskiria. Lauke `For tax purposes, this is` nurodykite, ar tai laikoma pardavimu, ar pirkimu.

## Skirtingi tarifai viename dokumente

Kiekviena eilutė turi savo mokesčio kodą, todėl vienoje sąskaitoje faktūroje gali būti eilučių su standartiniu, lengvatiniu ir nuliniu tarifu.

## Mokesčio stulpelis spausdintuose dokumentuose

Dokumente pažymėkite `Show tax amount column`, kad būtų spausdinamas kiekvienos eilutės mokestis. Kiekvieno mokesčio kodo sumos spausdinamos apačioje.

## Mokestis pinigų principu

Jei mokestį deklaruojate tada, kai gaunate apmokėjimą, o ne tada, kai išrašote sąskaitą faktūrą, viską vis tiek įvedate taip pat. Mokesčių ataskaitų lauke `Accounting method` pasirinkite `Cash basis`. Žr. [Mokesčių ataskaitos](/tax/tax-reports/).
