---
title: "Predajné ponuky a predajné objednávky"
navTitle: "Ponuky a objednávky"
description: "Pošlite ponuku, zmeňte ju na objednávku a potom na faktúru. Na čo jednotlivé doklady slúžia a čo znamenajú ich stavy."
sourceHash: "543675053929"
---
Ponuky a objednávky prichádzajú pred faktúrou. Ani jedna z nich nemá vplyv na vaše účty: zaznamenávajú zámery, nie predaj.

| Doklad | Hovorí | Vplyv na účty | Vplyv na množstvá zásob |
|---|---|---|---|
| Predajná ponuka | „Toľkoto by to stálo“ | Nie | Nie |
| Predajná objednávka | „Zákazník súhlasil s kúpou“ | Nie | Rezervuje zásoby |
| Predajná faktúra | „Zákazník nám dlhuje“ | Áno | Áno |
| Dodací list | „Tovar bol odovzdaný“ | Nie | Áno |

Používajte len tie, ktoré potrebujete. Mnohé firmy idú rovno na faktúru.

## Reťaz dokladov

Každý doklad sa dá zmeniť na nasledujúci cez `Copy to` na obrazovke jeho zobrazenia. Manager skopíruje zákazníka a riadky a prepojí nový doklad so starým.

1. Vytvorte ponuku. Odošlite ju.
2. Zákazník ju prijme: otvorte ponuku a zvoľte `Copy to` → `New Sales Order`.
3. Ste pripravení fakturovať: otvorte objednávku a zvoľte `Copy to` → `New Sales Invoice`.
4. Expedujete: otvorte faktúru alebo objednávku a zvoľte `Copy to` → `New Delivery Note`.

Dátumy a referenčné čísla sa nekopírujú, takže každý doklad dostane vlastné. Kroky môžete aj preskočiť: ponuku možno skopírovať priamo do faktúry.

## Predajné ponuky

Zapnite kartu `Sales Quotes`. Kliknite na `New Sales Quote`.

Formulár je podobný faktúre, s týmito rozdielmi:

| Pole | Význam |
|---|---|
| `Valid for` … `Days` | Ako dlho ponuka platí. Potom sa ponuka zobrazuje ako vypršaná |
| `Cancelled` | Zaškrtnite pri ponuke, ktorú zákazník odmietol alebo ktorú ste stiahli |
| `Hide total amount` | Pre ponuky, ktoré uvádzajú jednotkové ceny bez celkového súčtu |

Využitie nad rámec obyčajnej cenovej ponuky:

- **Ponuka pre niekoho, kto ešte nie je zákazníkom.** Pole `Customer` nechajte prázdne a meno a adresu napíšte do poľa `Billing address`. Vytlačia sa na obvyklom mieste. Ak z ponuky vznikne obchod, zákazníka vytvorte vtedy. Kým to neurobíte, meno sa pri kopírovaní ponuky do objednávky alebo faktúry neprenáša.
- **Výber z možností.** Každú možnosť uveďte vo vlastnom riadku a zaškrtnite `Hide total amount`, aby ponuka nesčítala alternatívy, z ktorých si zákazník vyberie len jednu.
- **Proforma faktúra, návrh alebo cenník.** Zaškrtnite `Custom title` a napíšte názov, ktorý má doklad niesť.
- **Aktualizované ceny pre opakovanú objednávku.** Otvorte skoršiu faktúru a zvoľte `Copy to` → `New Sales Quote`.

### Stav ponuky

Stav určuje Manager. Vy ho nenastavujete.

| Stav | Kedy |
|---|---|
| `Active` | Ponuka je otvorená a v lehote platnosti |
| `Accepted` | Bola z nej vytvorená predajná objednávka alebo predajná faktúra |
| `Expired` | Lehota platnosti uplynula bez objednávky alebo faktúry |
| `Cancelled` | Zaškrtli ste `Cancelled` |

Ponuka prejde do stavu `Accepted` len vďaka prepojeniu na objednávku alebo faktúru. Prepojenie vytvorí `Copy to`. Ak objednávku alebo faktúru píšete sami, vyberte ponuku v jej poli `Sales Quote`.

Ponuky v stave `Active` a `Expired` sú tie, ktoré čakajú na rozhodnutie. Udržiavajte zoznam pravdivý: keď zákazník povie nie, zaškrtnite `Cancelled` a ponuku nemažte, aby vám zostal záznam o tom, čo ste ponúkli.

## Predajné objednávky

Zapnite kartu `Sales Orders`. Kliknite na `New Sales Order` alebo objednávku skopírujte z ponuky.

Predajná objednávka zaznamenáva, že sa zákazník zaviazal. Najužitočnejšia je vtedy, keď medzi objednávkou a faktúrou uplynie nejaký čas: tovar treba vyrobiť alebo nakúpiť, alebo sa dodáva po častiach.

### Stĺpce objednávok

| Stĺpec | Význam |
|---|---|
| `Order Amount` | Hodnota objednávky |
| `Invoice Amount` | Súčet faktúr, ktoré sú s ňou prepojené |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` alebo `Invoiced` |
| `Qty reserved` | Pri skladových položkách: čo ešte nebolo vyfakturované ani dodané |
| `Status` | `Pending`, `Completed` alebo `Cancelled` |

`Status` vám hovorí, či si objednávka ešte vyžaduje pozornosť:

- `Pending`, kým niektorá skladová položka na nej nebola vyfakturovaná ani dodaná.
- `Completed`, len čo bola každá skladová položka na nej buď vyfakturovaná, alebo dodaná, podľa toho, čo nastane skôr.
- `Cancelled`, ak ste zaškrtli `Cancelled`.

Stačí jedno alebo druhé, pretože odvtedy Manager sleduje tovar za zákazníka, nie za objednávku. Tovar vyfakturovaný, ale ešte nedodaný sa zobrazuje v stĺpci `Qty to deliver`. Tovar dodaný, ale ešte nevyfakturovaný sa zobrazuje v stĺpci `Qty to invoice`. Oba stĺpce sú na kartách `Customers` a `Inventory Items`. Objednávka v stave `Completed` teda ešte môže čakať na dodávku alebo na faktúru, a hľadať to treba práve tam. Dôvody nájdete v časti [Prečo to funguje takto](/inventory/quantities/#why-it-works-this-way).

Objednávka bez skladových položiek je v stave `Completed`, len čo súčet s ňou prepojených faktúr dosiahne hodnotu v stĺpci `Order Amount`. Ak má objednávka skladové položky aj iné riadky, `Status` sa riadi iba skladovými položkami, preto skontrolujte aj `Invoice Status`.

Stavy objednávky nehovoria nič o platbe: tá sa sleduje na faktúre.

Pri objednávke, ktorá sa neuskutoční, zaškrtnite `Cancelled`.

### Objednávky a zásoby

Predajná objednávka na skladové položky ich rezervuje. Údaj `Qty reserved` pri položke stúpne a údaj `Qty available` klesne, takže vidíte, že tovar na polici je už prisľúbený. Keď k objednávke fakturujete alebo dodávate, rezervácia sa uvoľní a tovar prejde do `Qty to deliver` alebo `Qty to invoice`. Pozrite [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

### Fakturácia časti objednávky

Skopírujte objednávku do faktúry a odstráňte alebo znížte riadky, ktoré zatiaľ nefakturujete. Objednávka ukazuje stav `Partially Invoiced`. Zvyšok vyfakturujte neskôr rovnakým postupom. Každá faktúra si musí zachovať prepojenie na objednávku: pole `Sales Order` na faktúre.

Stĺpec `Invoice Status` porovnáva sumy, nie riadky. Objednávka je v stave `Invoiced`, len čo súčet s ňou prepojených faktúr dosiahne aspoň hodnotu v stĺpci `Order Amount`. Ak napokon vyfakturujete menej, než uvádzala objednávka, napríklad po zmene ceny, objednávka zostane v stave `Partially Invoiced`, kým ju neupravíte tak, aby sumy sedeli. Faktúra napísaná od začiatku a neprepojená s objednávkou sa nezapočítava vôbec.

### Dodávanie po častiach

Skopírujte objednávku do dodacieho listu na to, čo expedujete teraz. Neskôr skopírujte každý dodací list do faktúry, alebo na konci vyfakturujte objednávku ako celok. Dovtedy sa to, čo ste dodali, zobrazuje v údaji `Qty to invoice` zákazníka.

## Tipy

- Dajte ponukám, objednávkam a faktúram vlastné číselné rady. Na každej karte zapnite `Automatic reference` v časti `Form Defaults`.
- Ponuka, ktorú chcete prepracovať: použite `Clone`, zmeňte kópiu a na pôvodnej zaškrtnite `Cancelled`.
- Ponuky a objednávky sa môžu opakovať. Pozrite [Opakujúce sa transakcie](/customize/recurring-transactions/).
