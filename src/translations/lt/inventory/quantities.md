---
title: "Kiekiai, kuriuos seka Manager"
navTitle: "Kiekių rūšys"
description: "„Turimas kiekis“, „Priklausantis kiekis“, „Kiekis pristatyti“, „Kiekis apmokėti“, „Reikalingas kiekis“, „Rezervuotas kiekis“ ir kiti. Ką kiekvienas reiškia, kas jį keičia, ir simuliatorius, kuriuo galite tai išbandyti."
sourceHash: "41f0388ef16c"
---
Dauguma atsargų apskaitos sistemų kiekvienai prekei saugo vieną skaičių: kiek jos yra. Manager saugo kelis, nes į klausimą „kiek turime?“ galima sąžiningai atsakyti ne vienaip.

Tarkime, vakar klientui išrašėte sąskaitą faktūrą už 10 kėdžių, o kėdės vis dar stovi jūsų sandėlyje ir laukia kurjerio. Kiek kėdžių turite? Dešimt jų ten stovi. Nė viena iš jų nėra jūsų. Manager parodo abu faktus.

## Du klausimai

**Kam tai priklauso?** Nuosavybė keičiasi **sąskaitomis faktūromis**. Pirkimo sąskaita faktūra prekes padaro jūsų. Pardavimo sąskaita faktūra jas padaro kliento. Nuosavybė yra tai, kas svarbu jūsų apskaitai: atsargų vertė jūsų balanse yra to, kas jums priklauso, vertė.

**Kur tai yra?** Buvimo vieta keičiasi **prekių įplaukomis ir pristatymo aktais**. Prekių įplauka padeda prekes į jūsų lentyną. Pristatymo aktas jas iš ten paima. Šiuose dokumentuose nėra pinigų ir jie niekada nepaliečia jūsų sąskaitų.

Skirtumas tarp šių dviejų klausimų duoda dar du skaičius: prekės, kurios jums priklauso, bet dar neatvyko, ir prekės jūsų lentynoje, kurios jums nebepriklauso.

Skirtumas gali būti ir priešingas, kai prekės juda anksčiau už sąskaitą faktūrą: prekės jūsų lentynoje, kurios dar nėra jūsų, ir prekės, kurios jau išvyko, bet vis dar yra jūsų. Tai duoda dar du skaičius.

## Kiekio stulpeliai

Skirtuke `Inventory Items` spustelėkite `Edit columns`, kad juos parodytumėte.

| Stulpelis | Reikšmė | Kaip apskaičiuojama |
|---|---|---|
| `Qty on hand` | Fiziškai yra pas jus | Gautos prekės atėmus pristatytas prekes |
| `Qty to receive` | Jums išrašyta sąskaita faktūra, bet prekės dar neatvyko | Pirkimo sąskaitos faktūros atėmus prekių įplaukas |
| `Qty awaiting invoice` | Prekės atvyko, bet tiekėjas jums dar neišrašė sąskaitos faktūros | Prekių įplaukos atėmus pirkimo sąskaitas faktūras |
| `Qty to deliver` | Išrašėte sąskaitą faktūrą, bet prekių dar neperdavėte | Pardavimo sąskaitos faktūros atėmus pristatymo aktus |
| `Qty to invoice` | Prekes perdavėte, bet sąskaitos faktūros dar neišrašėte | Pristatymo aktai atėmus pardavimo sąskaitas faktūras |
| `Qty owned` | Kas jums priklauso | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Pažadėta pardavimų užsakymuose, pagal kuriuos dar neišrašyta sąskaita faktūra ir prekės nepristatytos | Iš pardavimų užsakymų |
| `Qty available` | Ką dar galėtumėte pažadėti naujam klientui | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Pirkimų užsakymuose, pagal kuriuos dar negauta sąskaita faktūra ir prekės negautos | Iš pirkimų užsakymų |
| `Qty to be available` | Ką galėsite parduoti, kai atvyks viskas, kas yra pakeliui | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Atsargų lygis, kurį norite išlaikyti | Prekėje nustatytas pakartotinio užsakymo taškas |
| `Qty to order` | Kiek reikia pirkti, kad grįžtumėte prie pageidaujamo lygio | `Qty desired` − `Qty to be available`, kai tai daugiau už nulį |

`Qty to deliver` ir `Qty to invoice` yra dvi vieno likučio, vedamo kiekvienam klientui, pusės: pardavimo sąskaitos faktūros atėmus pristatymo aktus. Kai klientui išrašyta sąskaitų faktūrų už daugiau, nei pristatėte, skirtumas yra `Qty to deliver`. Kai pristatėte daugiau, nei išrašėte sąskaitų faktūrų, skirtumas yra `Qty to invoice`. Tos pačios prekės atveju klientas niekada neturi abiejų.

`Qty to receive` ir `Qty awaiting invoice` taip pat veikia kiekvieno tiekėjo atveju.

Kadangi likutis vedamas kiekvienam klientui ir kiekvienam tiekėjui atskirai, vienas kito nepanaikina. Jei vienam klientui esate skolingi 10 kėdžių, o kitam pristatėte 4 kėdes neišrašę sąskaitos faktūros, prekės eilutėje rodoma `Qty to deliver` 10 ir `Qty to invoice` 4.

Formulė, kurią verta įsiminti, kai sąskaita faktūra visada būna pirmesnė:

**Priklausantis kiekis = Turimas kiekis + Reikalingas kiekis − Kiekis pristatyti**

Visa formulė, kai prekės juda ir anksčiau už sąskaitą faktūrą:

**Priklausantis kiekis = Turimas kiekis + Reikalingas kiekis − Sąskaitos laukiantis kiekis − Kiekis pristatyti + Kiekis apmokėti**

## Išbandykite

Registruokite vienos prekės dokumentus ir stebėkite skaičius.

Pavyzdys prasideda nuo keturių svarbiausių dokumentų ir keturių svarbiausių kiekių. Spustelėkite pirkimo sąskaitą faktūrą, prekių įplauką, pardavimo sąskaitą faktūrą ir pristatymo aktą, tada išbandykite juos kita tvarka: pristatykite prieš išrašydami sąskaitą faktūrą arba gaukite prekes anksčiau, nei tiekėjas jums išrašys sąskaitą faktūrą. `Qty to invoice` ir `Qty awaiting invoice` pavyzdyje atsiranda tada, kai jų pirmą kartą prireikia.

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

### Kai prekės juda anksčiau už sąskaitą faktūrą

Ankstesnėje lentelėje daroma prielaida, kad sąskaita faktūra būna pirmesnė. Kai pirmiau juda prekės, keičiasi kitas poros kiekis:

| Dokumentas | Kas keičiasi |
|---|---|
| Pristatymo aktas prekėms, už kurias sąskaita faktūra dar neišrašyta | `Qty to invoice` +q, o `Qty to deliver` nesikeičia |
| Pardavimo sąskaita faktūra už jau pristatytas prekes | `Qty to invoice` −q, o `Qty to deliver` nesikeičia |
| Prekių įplauka prekėms, už kurias sąskaita faktūra dar negauta | `Qty awaiting invoice` +q, o `Qty to receive` nesikeičia |
| Pirkimo sąskaita faktūra už jau gautas prekes | `Qty awaiting invoice` −q, o `Qty to receive` nesikeičia |

Stulpeliai „Priklauso“ ir „Turima“ keičiasi taip, kaip ankstesnėje lentelėje.

Manager sąskaitas faktūras ir prekių judėjimą gretina pagal klientą ir prekę arba pagal tiekėją ir prekę, o ne dokumentą su dokumentu. Pardavimo sąskaitoje faktūroje nebūtina nurodyti pristatymo akto ir nė vienas iš jų neprivalo būti susietas su pardavimų užsakymu.

Vienas dokumentas gali padaryti po dalį kiekvieno. Jei klientui išrašyta sąskaita faktūra už 6 kėdes, kurios vis dar yra pas jus, ir pristatote 10, `Qty to deliver` sumažėja 6, o `Qty to invoice` padidėja 4.

### Kaip užsakymai atlaisvinami

Užsakymo eilutė nebelaikoma rezervuota arba užsakyta, kai tik pagal ją **arba** išrašoma sąskaita faktūra, **arba** pristatomos prekės, žiūrint, kas įvyksta pirmiau. Nuo tada kiekis sekamas pagal klientą arba tiekėją, o ne pagal užsakymą, arba jo tiesiog nebelieka:

| Kas įvyko pirmiau | Kur patenka kiekis |
|---|---|
| Pardavimo sąskaita faktūra | `Qty to deliver`, kol pristatysite |
| Pristatymo aktas | `Qty to invoice`, kol išrašysite sąskaitą faktūrą |
| Pirkimo sąskaita faktūra | `Qty to receive`, kol atvyks prekės |
| Prekių įplauka | `Qty awaiting invoice`, kol tiekėjas jums išrašys sąskaitą faktūrą |

Todėl užsakymui užbaigti pakanka bet kurio iš jų. Kad ir kuri pusė dar laukia, yra kiekis, kuris jums apie ją nuolat primena.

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

Tas pats pardavimas, kai prekės išvyksta pirmiau. 1–4 žingsniai tokie patys kaip pirmiau.

| Žingsnis | Dokumentas | Turima | Pristatytina | Fakturuotina | Priklauso | Rezervuota |
|---|---|--:|--:|--:|--:|--:|
| 4 | Pardavimų užsakymas 8 vienetams | 20 | 0 | 0 | 20 | 8 |
| 5 | Pristatymo aktas, 8 vienetai, susietas su užsakymu | 12 | 0 | 8 | 20 | 0 |
| 6 | Pardavimo sąskaita faktūra už 8 vienetus | 12 | 0 | 0 | 12 | 0 |

Po 5 žingsnio kėdės išvyko, užsakymas nieko neberezervuoja, o jums vis dar priklauso 20: aštuonios, rodomos stulpelyje `Qty to invoice`, yra jūsų, kol išrašysite už jas sąskaitą faktūrą.

## Detalizavimas

Kiekvienas kiekis yra nuoroda.

| Spustelėkite | Kad pamatytumėte |
|---|---|
| `Qty on hand` | Kiekį kiekvienoje atsargų vietoje, tada operacijas |
| `Qty owned` | Visas prekės operacijas su kaupiamąja suma |
| `Qty to deliver` | Kurie klientai laukia |
| `Qty to invoice` | Kurie klientai turi prekių, už kurias dar neišrašėte sąskaitos faktūros |
| `Qty to receive` | Kurie tiekėjai dar turi pristatyti |
| `Qty awaiting invoice` | Kurie tiekėjai jums dar turi išrašyti sąskaitą faktūrą |
| `Qty reserved` | Pardavimų užsakymus |
| `Qty on order` | Pirkimų užsakymus |

## Pakartotinis užsakymas

Prekėje pažymėkite `Reorder point` ir įveskite `Qty desired`. Į sąrašą pridėkite stulpelį `Qty to order`. Surikiuokite pagal jį ir turėsite pirkinių sąrašą, kuriame jau atsižvelgta į pakeliui esančias ir jau pažadėtas atsargas.

## Kodėl tai veikia būtent taip

Verta žinoti trijų Manager skaičiavimo pasirinkimų priežastis.

### Užsakymui pakanka vieno iš dviejų

Gali atrodyti, kad užsakymas turėtų likti atviras, kol pagal jį ir išrašyta sąskaita faktūra, ir pristatytos prekės. Manager jį paleidžia po pirmojo iš šių dviejų įvykių dėl šių priežasčių:

- **Ne visi naudoja abu dokumentus.** Jei pažymite `Also acts as delivery note` arba pristatymų apskritai nesekate, taisyklė, laukianti abiejų, kiekvieną užsakymą paliktų atvirą amžinai.
- **Su užsakymu turi būti susietas tik vienas dokumentas.** Antroji pusė randama pagal klientą ir prekę, todėl ji įskaičiuojama net tada, kai niekas joje nepasirinko užsakymo.
- **Niekas neprarandama.** Dar laukianti pusė nepamirštama, ji perkeliama: pardavimo atveju į `Qty to deliver` arba `Qty to invoice`, pirkimo atveju į `Qty to receive` arba `Qty awaiting invoice`. Šie skaičiai lieka, kol įvedamas antrasis dokumentas.

Taigi užsakymas atsako į vieną klausimą: ar jame yra kas nors, dėl ko dar niekas nieko nepadarė? Ką dar esate skolingi klientui arba ką klientas dar skolingas jums, yra klausimas apie klientą, ir būtent ten Manager į jį atsako.

### Sąskaitos faktūros ir pristatymai gretinami pagal prekę, o ne po vieną

Dešimt tos pačios rūšies kėdžių yra tarpusavyje pakeičiamos. Jei klientui per tris reisus pristatėte 10 kėdžių ir mėnesio pabaigoje už jas išrašote vieną sąskaitą faktūrą, nesvarbu, kuri sąskaitos faktūros eilutė atitinka kurį reisą: kai pristatyta 10 ir sąskaita faktūra išrašyta už 10, nieko neįvykdyta nelieka.

Todėl pardavimo sąskaitoje faktūroje nebūtina nurodyti jos pristatymo aktų ir todėl bendra sąskaita faktūra už daug mažų pristatymų išrašoma be papildomų veiksmų.

### Kiekvienas klientas ir kiekvienas tiekėjas skaičiuojamas atskirai

Prekių, kurias esate skolingi vienam klientui, nepadengia prekės, kurias pristatėte kam nors kitam. Jei šie du kiekiai būtų sudedami, 10 kėdžių, kurias dar esate skolingi vienam klientui, ir 10 kėdžių, pristatytų kitam be sąskaitos faktūros, atrodytų taip, lyg nieko daryti nereikia, nors reikia padaryti du dalykus. Tas pats galioja ir tiekėjams.

## Neigiamas „Turimas kiekis“

Manager leidžia, kad `Qty on hand` taptų mažesnis už nulį, ir rodo jį raudonai. Tai reiškia, kad pagal tai, ką įvedėte, išvyko daugiau, nei atvyko. Įprastos priežastys: neįvesta prekių įplauka, pirkimas, įvestas po pardavimo, arba pirkimo sąskaita faktūra be `Also acts as goods receipt`. Žr. [Atsargų problemos](/inventory/troubleshooting/).
