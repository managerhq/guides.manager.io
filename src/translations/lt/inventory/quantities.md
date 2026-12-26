---
title: "Kiekiai, kuriuos seka Manager"
navTitle: "Kiekių rūšys"
description: "„Turimas kiekis“, „Priklausantis kiekis“, „Kiekis pristatyti“, „Reikalingas kiekis“, „Rezervuotas kiekis“ ir kiti. Ką kiekvienas reiškia, kas jį keičia, ir simuliatorius, kuriuo galite tai išbandyti."
sourceHash: "7a78d14c9cc2"
---
Dauguma atsargų apskaitos sistemų kiekvienai prekei saugo vieną skaičių: kiek jos yra. Manager saugo kelis, nes į klausimą „kiek turime?“ galima sąžiningai atsakyti ne vienaip.

Tarkime, vakar klientui išrašėte sąskaitą faktūrą už 10 kėdžių, o kėdės vis dar stovi jūsų sandėlyje ir laukia kurjerio. Kiek kėdžių turite? Dešimt jų ten stovi. Nė viena iš jų nėra jūsų. Manager parodo abu faktus.

## Du klausimai

**Kam tai priklauso?** Nuosavybė keičiasi **sąskaitomis faktūromis**. Pirkimo sąskaita faktūra prekes padaro jūsų. Pardavimo sąskaita faktūra jas padaro kliento. Nuosavybė yra tai, kas svarbu jūsų apskaitai: atsargų vertė jūsų balanse yra to, kas jums priklauso, vertė.

**Kur tai yra?** Buvimo vieta keičiasi **prekių įplaukomis ir pristatymo aktais**. Prekių įplauka padeda prekes į jūsų lentyną. Pristatymo aktas jas iš ten paima. Šiuose dokumentuose nėra pinigų ir jie niekada nepaliečia jūsų sąskaitų.

Skirtumas tarp šių dviejų klausimų duoda dar du skaičius: prekės, kurios jums priklauso, bet dar neatvyko, ir prekės jūsų lentynoje, kurios jums nebepriklauso.

## Kiekio stulpeliai

Skirtuke `Inventory Items` spustelėkite `Edit columns`, kad juos parodytumėte.

| Stulpelis | Reikšmė | Kaip apskaičiuojama |
|---|---|---|
| `Qty on hand` | Fiziškai yra pas jus | Gautos prekės atėmus pristatytas prekes |
| `Qty to receive` | Jums išrašyta sąskaita faktūra, bet prekės dar neatvyko | Pirkimo sąskaitos faktūros atėmus prekių įplaukas |
| `Qty to deliver` | Išrašėte sąskaitą faktūrą, bet prekių dar neperdavėte | Pardavimo sąskaitos faktūros atėmus pristatymo aktus |
| `Qty owned` | Kas jums priklauso | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Pažadėta pardavimų užsakymuose, pagal kuriuos dar neišrašyta sąskaita faktūra ir prekės nepristatytos | Iš pardavimų užsakymų |
| `Qty available` | Ką dar galėtumėte pažadėti naujam klientui | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Pirkimų užsakymuose, pagal kuriuos dar negauta sąskaita faktūra ir prekės negautos | Iš pirkimų užsakymų |
| `Qty to be available` | Ką galėsite parduoti, kai atvyks viskas, kas yra pakeliui | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Atsargų lygis, kurį norite išlaikyti | Prekėje nustatytas pakartotinio užsakymo taškas |
| `Qty to order` | Kiek reikia pirkti, kad grįžtumėte prie pageidaujamo lygio | `Qty desired` − `Qty to be available`, kai tai daugiau už nulį |

Formulė, kurią verta įsiminti:

**Priklausantis kiekis = Turimas kiekis + Reikalingas kiekis − Kiekis pristatyti**

## Išbandykite

Registruokite vienos prekės dokumentus ir stebėkite skaičius.

Pavyzdys prasideda nuo keturių svarbiausių dokumentų ir keturių svarbiausių kiekių. Spustelėkite pirkimo sąskaitą faktūrą, prekių įplauką, pardavimo sąskaitą faktūrą ir pristatymo aktą, tada išbandykite juos kita tvarka: pristatykite prieš išrašydami sąskaitą faktūrą arba išrašykite sąskaitą faktūrą prieš atvykstant prekėms.

Kai tai bus aišku, pavyzdžio viršuje esančiu mygtuku „+ Pridėti“ įtraukite sąskaitas faktūras, kurios atsargas perkelia vienu veiksmu, tada užsakymus, tada pakartotinį užsakymą.

<div data-widget="inventory-qty"></div>

## Ką keičia kiekvienas dokumentas

`q` yra eilutėje nurodytas kiekis. Brūkšnys reiškia, kad niekas nesikeičia.

| Dokumentas | Priklauso | Turima | Gautina | Pristatytina | Rezervuota | Užsakyta |
|---|---|---|---|---|---|---|
| Pirkimų užsakymas | – | – | – | – | – | +q |
| Pirkimo sąskaita faktūra | +q | – | +q | – | – | −q, jei susieta su užsakymu |
| Pirkimo sąskaita faktūra su `Also acts as goods receipt` | +q | +q | – | – | – | −q, jei susieta |
| Prekių įplauka | – | +q | −q | – | – | −q, jei susieta ir sąskaita faktūra dar negauta |
| Debetinis dokumentas (grąžinimas tiekėjui) | −q | – | −q | – | – | – |
| Debetinis dokumentas su `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Pardavimų užsakymas | – | – | – | – | +q | – |
| Pardavimo sąskaita faktūra | −q | – | – | +q | −q, jei susieta su užsakymu | – |
| Pardavimo sąskaita faktūra su `Also acts as delivery note` | −q | −q | – | – | −q, jei susieta | – |
| Pristatymo aktas | – | −q | – | −q | −q, jei susietas ir sąskaita faktūra dar neišrašyta | – |
| Kreditinė sąskaita (kliento grąžinimas) | +q | – | – | −q | – | – |
| Kreditinė sąskaita su `Also acts as delivery note` | +q | +q | – | – | – | – |
| Įplauka su preke eilutėje (pardavimas už grynuosius) | −q | −q | – | – | – | – |
| Mokėjimas arba avanso apyskaita su preke (pirkimas už grynuosius) | +q | +q | – | – | – | – |
| Atsargų nurašymas | −q | −q | – | – | – | – |
| Atsargų pervedimas | – | −q vienoje vietoje, +q kitoje | – | – | – | – |
| Gamybos užsakymas | Gatavas gaminys +, medžiagos − | Tas pats | – | – | – | – |

Pardavimai ir pirkimai už grynuosius prekes perkelia iš karto: kai klientas išeina su prekėmis, etapo „pristatytina“ nėra.

### Kaip užsakymai atlaisvinami

Užsakymo eilutė nebelaikoma rezervuota arba užsakyta, kai tik pagal ją **arba** išrašoma sąskaita faktūra, **arba** pristatomos prekės, žiūrint, kas įvyksta pirmiau. Nuo tada kiekis sekamas stulpelyje `Qty to deliver` arba `Qty to receive` arba jo tiesiog nebelieka.

Kad tai veiktų, sąskaita faktūra arba pristatymo aktas turi būti susieti su užsakymu. Taip yra, kai juos sukuriate iš užsakymo mygtuku `Copy to` arba pasirenkate užsakymą jų formoje.

## Žymimasis langelis, kuris viską lemia

Pardavimo sąskaitoje faktūroje: `Also acts as delivery note`.
Pirkimo sąskaitoje faktūroje: `Also acts as goods receipt`.

| | Langelis pažymėtas | Langelis nepažymėtas |
|---|---|---|
| Pardavimo sąskaita faktūra | Prekės iš `Qty on hand` išimamos dabar | Prekės lieka turimos ir rodomos stulpelyje `Qty to deliver`, kol įvesite pristatymo aktą |
| Pirkimo sąskaita faktūra | Prekės prie `Qty on hand` pridedamos dabar | Prekės rodomos stulpelyje `Qty to receive`, kol įvesite prekių įplauką |

Tai kiekvieno dokumento pasirinkimas, o ne įmonės ar prekės nustatymas. Manager nežiūri, ar įjungti skirtukai `Delivery Notes` ir `Goods Receipts`.

::: warning Dažniausia atsargų apskaitos klaida
Jei langelio niekada nepažymite ir niekada neįvedate pristatymo aktų ar prekių įplaukų, `Qty on hand` lieka toks, koks buvo pradžioje, o `Qty to deliver` ir `Qty to receive` auga be galo. `Qty owned` vis tiek teisingas.

Nuspręskite, kaip dirbate, ir nustatykite tai lange `Form Defaults`:

- **Prekės juda kartu su sąskaita faktūra:** pardavimo sąskaitų faktūrų ir pirkimo sąskaitų faktūrų lange `Form Defaults` pažymėkite abu langelius.
- **Prekės juda atskirai:** langelius palikite nepažymėtus ir naudokite skirtukus `Delivery Notes` ir `Goods Receipts`.
:::

## Išnagrinėtas pavyzdys

Parduodate kėdes. Atsargų nėra.

| Žingsnis | Dokumentas | Turima | Gautina | Pristatytina | Priklauso | Rezervuota | Užsakyta |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Pirkimų užsakymas 20 vienetų | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Pirkimo sąskaita faktūra už 20 vienetų, susieta su užsakymu | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Prekių įplauka, 20 vienetų | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Pardavimų užsakymas 8 vienetams | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Pardavimo sąskaita faktūra už 8 vienetus, susieta su užsakymu | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Pristatymo aktas, 8 vienetai | 12 | 0 | 0 | 12 | 0 | 0 |

Po 4 žingsnio `Qty available` yra 12: dvidešimt lentynoje, aštuoni pažadėti. Po 5 žingsnio jis vis dar 12: dvidešimt lentynoje, aštuoni priklauso klientui.

## Detalizavimas

Kiekvienas kiekis yra nuoroda.

| Spustelėkite | Kad pamatytumėte |
|---|---|
| `Qty on hand` | Kiekį kiekvienoje atsargų vietoje, tada operacijas |
| `Qty owned` | Visas prekės operacijas su kaupiamąja suma |
| `Qty to deliver` | Kurie klientai laukia |
| `Qty to receive` | Kurie tiekėjai dar turi pristatyti |
| `Qty reserved` | Pardavimų užsakymus |
| `Qty on order` | Pirkimų užsakymus |

## Pakartotinis užsakymas

Prekėje pažymėkite `Reorder point` ir įveskite `Qty desired`. Į sąrašą pridėkite stulpelį `Qty to order`. Surikiuokite pagal jį ir turėsite pirkinių sąrašą, kuriame jau atsižvelgta į pakeliui esančias ir jau pažadėtas atsargas.

## Neigiamas „Turimas kiekis“

Manager leidžia, kad `Qty on hand` taptų mažesnis už nulį, ir rodo jį raudonai. Tai reiškia, kad pagal tai, ką įvedėte, išvyko daugiau, nei atvyko. Įprastos priežastys: neįvesta prekių įplauka, pirkimas, įvestas po pardavimo, arba pirkimo sąskaita faktūra be `Also acts as goods receipt`. Žr. [Atsargų problemos](/inventory/troubleshooting/).
