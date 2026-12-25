---
title: "Palgalipikud"
description: "Seadista palgalipiku artiklid, koosta palgalipik, maksa töötajale ja maksa edasi see, mille kinni pidasid. Koos läbitöötatud näitega."
sourceHash: "594e5123bd7a"
---
Palgalipik näitab, kui palju töötaja palgaperioodil teenis, mis sellest maha võeti ja kui palju ta kätte saab. Sinu raamatupidamises kirjendab see palgakulu ning selle, mida võlgned töötajale, maksuhaldurile ja teistele.

Palgalipik raha ei liiguta. Töötajale maksmine on eraldi samm.

::: note Manager ei arvuta makse
Manager ei tea sinu riigi tulumaksutabeleid ega sotsiaalmaksete määrasid. Kinnipidamised arvutad sa ise või kasutad oma maksuhalduri kalkulaatorit ja sisestad summad. Vaata ülemisel ribal `Extensions`: mõne riigi jaoks on olemas palgaarvestuse lisamoodul.
:::

## 1. Seadista palgalipiku artiklid

Palgalipiku artiklid on ehituskivid: tasude, kinnipidamiste ja tööandja maksete liigid, mis sinu palgalipikutel esinevad. Seadista need üks kord kohas `Settings` → `Payslip Items`.

| Liik | Mis see on | Näited | Sina valid |
|---|---|---|---|
| Arvestatud tasud (Manageris „Tulud“) | See, mida töötaja teenib | Kuupalk, tunnitasu, ületunnitasu, preemia, komisjonitasu | Kulukonto, näiteks „Töötasu“ |
| Kinnipidamised (Manageris „Mahaarvamised“) | Võetakse töötaja palgast maha | Kinnipeetud tulumaks, töötaja pensionimakse, laenu tagasimakse | Tavaliselt kohustiste konto, näiteks „Palgamaksude võlg“ |
| Tööandja maksed (Manageris „Tasud“) | Maksad sina lisaks töötaja palgale | Tööandja pensionimakse, tööandja sotsiaalmaksed | Kulukonto ja kohustiste konto |

Loo kontod kõigepealt oma [kontoplaanis](/accountants/chart-of-accounts/). Tüüpilised kontod:

- Kulud: „Palgad ja töötasud“, „Tööandja pensionimaksed“
- Kohustised: „Palgamaksude võlg“, „Pensionimaksete võlg“

Artikkel, millel kontot ei ole, saadab oma summad kontole `Suspense`.

Mõned asjad, mis aitavad artiklite ja kontode üle otsustada:

- **Artiklid on see, mida näeb töötaja. Kontod on see, mida näed sina.** Mitu artiklit võivad jagada ühte kontot. „Põhipalk“, „Puhkusetasu“ ja „Ületunnitasu“ võivad kõik minna kontole „Palgad ja töötasud“ või igaüks oma kontole, kui tahad neid kasumiaruandes eraldi näha. Kontrolli, kas sinu maksuhaldur nõuab, et mõnda liiki tasud deklareeritaks eraldi.
- **Vali kinnipidamise konto selle järgi, kes raha saab.** Maks läheb maksuhaldurile ja ametiühingu liikmemaks ametiühingule, seega on need kohustiste kontod. Kinnipidamine, mille ettevõte endale jätab, näiteks töötajale antud laenu tagasimakse, läheb varakontole, kus laenu hoitakse. Vaata [Avansid ja laenud töötajatele](/payroll/employees/#advances-and-loans-to-staff).
- **Tööandja makse on ühtaegu kulu ja võlg.** Maksad selle lisaks töötaja palgale, seega on see kulu. Sa ei ole seda veel edasi maksnud, seega on see ka kohustis. Sellepärast on tööandja makse artiklil kaks kontot. Tööandja ja töötaja pensionimaksed võivad jagada ühte kohustiste kontot, sest mõlemad lähevad samasse fondi.
- **Vanad artiklid.** Märgi `Inactive` artiklil, mida sa enam ei kasuta. Varasematele palgalipikutele jääb see alles.

## 2. Koosta palgalipik

Lülita `Payslips` sisse nupu `Customize` alt. Klõpsa `New Payslip`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Palgapäev või palgaperioodi viimane päev |
| `Reference` | Valikuline |
| `Employee` | Kellele see on |
| `Description` | Näiteks „Märtsi palk“ |
| Jaotise `Earnings` read | `Item`, valikuline `Description`, `Units` ja määr (näiteks tunnid × tunnitasu; kuupalga puhul 1 × summa) |
| Jaotise `Deductions` read | `Item`, `Amount` |
| Jaotise `Contributions` read | `Item`, `Amount` |
| `Show totals for the period` | Trükib palgalipikule kogusummad aasta algusest. Sisesta kuupäev, millest alates kogusummasid arvestatakse |

Klõpsa `Create`. Palgalipikul on näha `Gross pay`, `Deduction`, `Net pay` ja `Contribution`.

- **Brutotasu** = arvestatud tasud kokku
- **Netotasu** = brutotasu − kinnipidamised. Selle saab töötaja kätte.
- **Tööandja maksed** netotasu ei muuda.

## 3. Läbitöötatud näide

Maria teenib 3,000 kuus. Pead kinni 450 tulumaksu ja 150 tema pensioni jaoks. Lisaks maksad sina tema pensioni jaoks 240.

| | Summa |
|---|--:|
| Arvestatud tasu: kuupalk | 3,000.00 |
| Kinnipidamine: tulumaks | 450.00 |
| Kinnipidamine: pension (töötaja) | 150.00 |
| **Netotasu** | **2,400.00** |
| Tööandja makse: pension (tööandja) | 240.00 |

Mida palgalipik sinu kontodega teeb:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Palgad ja töötasud | 3,000.00 | |
| Tööandja pensionimaksed | 240.00 | |
| Palgamaksude võlg | | 450.00 |
| Pensionimaksete võlg | | 390.00 |
| Töötasude võlg (Maria) | | 2,400.00 |

Sinu kuu palgakulu on 3,240. Võlgned Mariale 2,400, maksuhaldurile 450 ja pensionifondile 390.

## 4. Maksa töötajale

Tasumise alustamiseks on kolm võimalust. Kõik need lõpevad sama kandega.

| Olukord | Tee nii |
|---|---|
| Üks palgalipik ühele töötajale | Ava palgalipik ja klõpsa `Copy to` → `New Payment`. Rida täidetakse kontoga `Employee clearing account`, töötaja ja netotasuga. Vali pangakonto väljal `Paid from` |
| Kõik korraga, palgapäeval | Ava vahekaardil `Employees` `Amount to pay` ja klõpsa `New Payment`. Tasumisel on üks rida iga töötaja kohta, kellele võlgned, koos võlgnetava summaga. Väljale `Payee` sisesta näiteks „Palgad“ |
| Käsitsi | `Payments` → `New Payment`. `Paid from`: sinu pangakonto. Rida: `Account` `Employee clearing account`, seejärel töötaja. Summa: see, mida maksad |

Kui võlgned töötajale rohkem kui ühe palgalipiku eest või ka kuluaruannete (Manageris „Majanduskulude võlg“) eest, maksa kogu tema saldo ühe reaga. Klõpsa vahekaardil `Employees` saldol, et näha, millest see koosneb.

Tasumise kirjendamine ei saada raha. Tee lisaks pangaülekanded, kirjuta tšekid või täida palgaümbrikud.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Töötasude võlg (Maria) | 2,400.00 | |
| Raha ja raha lähendid | | 2,400.00 |

Maria saldo on jälle null.

::: warning Ära kirjenda väljamakstud palka kuluna
Kulu kirjendas juba palgalipik. Kui ka tasumine läheb kontole „Töötasu“, on sinu palgakulu kahekordne ja `Employee clearing account` muudkui kasvab. Tasumised töötajatele lähevad kontole `Employee clearing account`.
:::

## 5. Maksa kinnipidamised edasi

Kui maksad maksuhaldurile, kirjenda tasumine kontole „Palgamaksude võlg“. Kui maksad pensionifondile, kirjenda tasumine kontole „Pensionimaksete võlg“. Need kontod peaksid pärast iga tasumist nulli tagasi jõudma.

## Korduvad palgalipikud

Kuupalgaga töötajatele, kelle palgalipik on iga kuu sama, seadista korduv palgalipik kohas `Settings` → `Recurring Transactions`. Vaata [Korduvad tehingud](/customize/recurring-transactions/).

## Palgalipikute saatmine

Kasuta palgalipiku vaatamise ekraanil nuppe `Print`, `PDF` või `Email`. Terve palgaarvestuse korraga trükkimiseks kasuta vahekaardil `Payslips` funktsiooni `Batch View`.

## Projektid ja osakonnad

Arvestatud tasude ridadele saab määrata väljad `Project` ja `Division`, nii et palgakulu saab siduda konkreetse töö või üksusega.

## Sagedased küsimused

**Töötajale maksti vale summa.** Paranda palgalipik. Tema saldo näitab vahet, mille tasaarvestad järgmise tasumisega.

**Puhkusetasu, haigusraha, hüvitised.** Loo arvestatud tasu artikkel iga liigi kohta, mida tahad palgalipikutel ja aruandes `Payslip Summary` eraldi näha.

**Soodustused, mida maksustatakse, aga ei maksta välja rahas.** Lisa need arvestatud tasu artiklina ja võta sama summa kinnipidamise artikliga maha, nii et netotasu ei muutu, aga maksude jaoks on kogusummad õiged.

**Töövõtjad.** Töövõtja, kes esitab sulle arve, on tarnija, mitte töötaja.
