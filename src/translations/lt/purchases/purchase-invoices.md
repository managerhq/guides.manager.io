---
title: "Pirkimo sąskaitos faktūros"
description: "Įveskite tiekėjų atsiųstas sąskaitas faktūras, kad išlaidos būtų pripažintos tinkamą dieną ir žinotumėte, kiek esate skolingi."
sourceHash: "508da6b0f6c5"
---
Pirkimo sąskaita faktūra yra tiekėjo sąskaita faktūra, kurią apmokėsite vėliau. Ją sukuriate ne jūs, o tiekėjas. Į programą Manager ją įvedate tam, kad jūsų apskaitoje būtų matomos išlaidos ir skola.

::: note Sumokėjote iš karto? Pirkimo sąskaitos faktūros nereikia
Jei mokate pirkdami, nėra skolos, kurią reikėtų registruoti. Vietoj sąskaitos faktūros įveskite mokėjimą ir jo eilutėje pasirinkite išlaidų sąskaitą arba prekę: žr. [Sąskaitos pasirinkimas](/banking/receipts-and-payments/#choosing-the-account). Išimtis – pirkimas su išskaičiuojamuoju mokesčiu: jam sąskaita faktūra būtina, net jei sumokama iš karto.
:::

Skirtukus `Suppliers` ir `Purchase Invoices` įjunkite spustelėję `Customize`.

## Pirkimo sąskaitos faktūros įvedimas

Atidarykite `Purchase Invoices` ir spustelėkite `New Purchase Invoice`.

| Laukas | Ką įvesti |
|---|---|
| `Issue date` | Tiekėjo sąskaitoje faktūroje nurodyta data |
| `Due date` | `Immediate`, `Net` ir dienų skaičius arba `By` ir data |
| `Reference` | Tiekėjo sąskaitos faktūros numeris |
| `Supplier` | Iš ko sąskaita faktūra gauta |
| `Purchase Quote`, `Purchase Order` | Neprivalomos sąsajos |
| `Description` | Neprivaloma |

Eilutės:

| Stulpelis | Ką įvesti |
|---|---|
| `Item` | Atsargų prekė arba ne atsargų prekė, jei jas naudojate. Ne atsargų prekės tinka ir pirkimams: tam, ką perkate reguliariai, skiltyje `Settings` → `Non-inventory Items` nurodykite prekės pirkimų apskaitos sąskaitą ir kainą, ir ją pasirinkus eilutė užpildoma |
| `Account` | Kas buvo nupirkta: išlaidų sąskaita arba turto sąskaita, pavyzdžiui, `Fixed assets, at cost` |
| `Description` | Neprivaloma papildoma informacija |
| `Qty`, `Unit price` | Kiekis ir vieneto kaina |
| `Discount` | Jei nuolaidos stulpelis įjungtas |
| `Tax Code` | Eilutės mokestis, jei galite jį atskaityti |
| `Project`, `Division` | Jei juos naudojate |

Parinktys po eilutėmis:

| Parinktis | Ką ji daro |
|---|---|
| `Amounts are tax inclusive` | Jūsų įvestos kainos yra su mokesčiu |
| `Freight-in` | Prideda gabenimo ir panašias išlaidas prie sąskaitoje faktūroje esančių atsargų prekių savikainos. Žr. [Atsargų savikainos skaičiavimas](/inventory/costing/). Jei už gabenimą sąskaitą faktūrą išrašo ne prekių tiekėjas, o kas nors kitas, žr. [Kai už gabenimą sąskaitą faktūrą išrašo kas nors kitas](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Jei mokėdami šiam tiekėjui privalote išskaičiuoti mokestį |
| `Also acts as goods receipt` | Atsargų prekėms: prekės atvyko kartu su šia sąskaita faktūra. Žr. [Kiekiai, kuriuos seka Manager](/inventory/quantities/) |
| `Closed invoice` | Paslepia sąskaitą faktūrą sąrašuose, kuriuose pasirenkama sąskaita faktūra |

Spustelėkite `Create`.

::: warning Tiekėjo numeriai arba savi, bet ne abu
Lauke `Reference` galite įrašyti tiekėjo sąskaitos faktūros numerį arba pažymėti `Automatic reference` ir leisti programai Manager numeruoti sąskaitas faktūras. Automatinis numeravimas paima didžiausią jau panaudotą numerį ir prideda vienetą, todėl užtenka vieno tiekėjo sąskaitos faktūros numerio, pavyzdžiui, 884213, kad kitas automatinis numeris būtų 884214. Pasirinkite vieną būdą ir jo laikykitės.
:::

Jei sąskaita faktūra panaši į anksčiau įvestą, atidarykite ankstesnę ir spustelėkite `Clone`. Jei buvote pateikę pirkimų užsakymą, atidarykite jį ir naudokite `Copy to` → `New Purchase Invoice`. Žr. [Pirkimo pasiūlymai, užsakymai ir prekių įplaukos](/purchases/purchase-orders/).

::: tip Pridėkite originalą
Išsaugoję, peržiūros ekrane pridėkite nuskaitytą tiekėjo sąskaitą faktūrą arba jos nuotrauką. Visada galėsite ją rasti, o jūsų buhalteris ją matys neklausinėdamas.
:::

## Kaip ji paveikia jūsų sąskaitas

Sąskaita faktūra už remontą, 500 plius 10% mokestis:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Priežiūros ir remonto išlaidos | 500.00 | |
| Mokėtinas mokestis | 50.00 | |
| Mokėtinos sumos (tiekėjas) | | 550.00 |

Jūsų sumokėtas mokestis sumažina jūsų skolą mokesčių administratoriui, todėl jis įrašomas į sąskaitos `Tax payable` debetą.

Jei eilutėje yra atsargų prekė, suma patenka ne į išlaidas, o į `Inventory on hand`. Išlaidomis ji tampa tada, kai prekės parduodamos.

## Kurią sąskaitą pasirinkti

| Už ką sąskaita faktūra | Sąskaita |
|---|---|
| Einamosios išlaidos: nuoma, elektra, telefonas, remontas | Išlaidų sąskaita |
| Perparduoti skirtos prekės, kurias apskaitote kaip atsargas | Eilutėje pasirinkite atsargų prekę |
| Įranga, transporto priemonės, baldai | `Fixed assets, at cost`, tada turto vienetas. Pirmiausia sukurkite turto vienetą skirtuke `Fixed Assets` |
| Tai, ką perrašysite klientui | `Billable expenses`, tada klientas. Žr. [Apmokamas laikas ir išlaidos](/sales/billable-time/) |
| Išlaidos, apimančios būsimus mėnesius, pavyzdžiui, metinis draudimas | Turto sąskaita „Išankstiniai apmokėjimai“, kas mėnesį dalimis nurašoma į išlaidas [žurnalo įrašu](/accountants/journal-entries/) |

## Būsenos

Tokios pačios kaip pardavimo sąskaitų faktūrų, tik iš jūsų pusės:

| Būsena | Reikšmė |
|---|---|
| `Coming due` | Neapmokėta, terminas dar nesuėjęs |
| `Overdue` | Neapmokėta, apmokėjimo terminas praėjęs |
| `Paid in full` | Nebeliko ką mokėti |
| `Overpaid` | Sumokėjote daugiau nei sąskaitos faktūros suma |

Apmokėjimas aprašytas vadove [Mokėjimai tiekėjams](/purchases/paying-suppliers/).

### Sąskaita faktūra, kurios būsena „Permoka“

`Overpaid` prie sąskaitos faktūros reiškia, kad jai priskirta daugiau nei jos bendra suma. Spustelėkite sąskaitos faktūros lauką `Balance due`, kad pamatytumėte visas jai pritaikytas operacijas. Priežastis dažniausiai būna viena iš šių:

| Priežastis | Sprendimas |
|---|---|
| Mokėjime įvesta neteisinga suma | Redaguokite mokėjimą |
| Mokėjimas priskirtas ne tai sąskaitai faktūrai | Redaguokite mokėjimą ir pasirinkite tinkamą sąskaitą faktūrą |
| Iš tikrųjų sumokėjote per daug | Redaguokite mokėjimą ir padalykite jį į dvi eilutes: vieną sąskaitos faktūros sumai, pasirinkę tą sąskaitą faktūrą, kitą permokai, lauke `Invoice` palikę `Automatic`. Permoka skiriama kitoms tiekėjo neapmokėtoms sąskaitoms faktūroms, pradedant nuo anksčiausio apmokėjimo termino, arba lieka kaip kreditas kitai sąskaitai faktūrai |
| Debetinis dokumentas gautas jau apmokėjus sąskaitą faktūrą | Arba susigrąžinkite pinigus ir įplauką priskirkite tai sąskaitai faktūrai, arba redaguokite debetinį dokumentą ir išvalykite jo lauką `Purchase Invoice`, kad kreditas būtų laikomas kitai sąskaitai faktūrai |

Pasakykite tiekėjui, ko norite: kad grąžintų pinigus ar kad kreditas liktų jūsų sąskaitoje.

## Kai jūsų suma nuo tiekėjo sumos skiriasi centu

Manager nuolaidą ir mokestį apskaičiuoja kiekvienai eilutei atskirai ir kiekvieną eilutę suapvalina. Kai kurie tiekėjai pirmiausia susumuoja eilutes, o tada vieną kartą pritaiko nuolaidą arba mokestį. Šių dviejų būdų rezultatai gali skirtis centu ar dviem.

::: example
Dvi eilutės, 11.55 ir 24.59, su 3% nuolaida.

- Kiekvienai eilutei atskirai: 11.20 + 23.85 = **35.05**
- Nuo bendros sumos: 36.14 × 0.97 = 35.0558, suapvalinus **35.06**
:::

Jūsų sąskaita faktūra turi sutapti su tiekėjo, kitaip jo ataskaita ir jūsų `Accounts payable` niekada nesutaps. Tokiu atveju procentinės nuolaidos nenaudokite. Vietoj to:

- lauke `Unit price` įveskite kainas jau su nuolaida ir prie vienos iš jų pridėkite trūkstamą centą arba
- stulpelį `Discount` perjunkite į `Exact amount` ir įveskite nuolaidas, kurių suma atitinka tiekėjo skaičių.

Kuriai eilutei teks centas, nesvarbu.

Jei skirtumas atsiranda dėl mokesčio, pažymėkite `Amounts are tax inclusive` ir įveskite kainas su mokesčiu iš tiekėjo sąskaitos faktūros.

## Pasikartojančios sąskaitos faktūros

Nuomą, prenumeratas ir išperkamąją nuomą galima nustatyti kaip pasikartojančias pirkimo sąskaitas faktūras skiltyje `Settings` → `Recurring Transactions`. Žr. [Pasikartojančios operacijos](/customize/recurring-transactions/).

## Greitas daugelio sąskaitų faktūrų įvedimas

Skirtuke `Purchase Invoices` esanti funkcija `Batch Create` leidžia įklijuoti eilutes iš skaičiuoklės. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).
