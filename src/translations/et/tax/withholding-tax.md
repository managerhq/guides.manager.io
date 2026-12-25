---
title: "Kinnipeetav maks"
description: "Kui kliendid peavad osa sulle võlgnetavast summast kinni pidama ja riigile tasuma või kui sina pead sama tegema tarnijatega."
sourceHash: "342a3184fd9f"
---
Mõnes riigis peab arve tasuja teatud protsendi kinni pidama ja tasuma selle tarnija eest maksuhaldurile. Tarnija saab vähem raha ja tõendi, mille alusel ta saab kinnipeetud maksu oma maksukohustusest maha arvata. Manageri ekraanil on kinnipeetava maksu nimi „Kinnipeetav käibemaks“.

See ei ole sama mis müügimaks, käibemaks või GST, mida arvestatakse [käibemaksu koodidega](/tax/tax-codes/). Kui sinu asukohas kinnipeetavat maksu ei ole, jäta see leht vahele.

See ei ole ka sama mis töötajate palgast kinnipeetav maks, mis on kinnipidamine [palgalipikul](/payroll/payslips/).

Manager toetab mõlemat suunda.

| Suund | Kes kinni peab | Seade |
|---|---|---|
| Nõue | Sinu kliendid peavad maksu kinni sellest, mida nad sulle maksavad | `Withholding tax receivable` |
| Kohustis | Sina pead maksu kinni sellest, mida tarnijatele maksad | `Withholding tax payable` |

## Sisselülitamine

Ava `Settings` → `Withholding tax` ja märgi üks või mõlemad. Kumbki lisab oma bilansikonto ja arvetele märkeruudu `Withholding tax`.

Kinnipeetav maks kirjendatakse ainult arvetel. Laekumisel ja tasumisel sellist märkeruutu ei ole, seega tuleb kinnipidamisega müük sisestada müügiarvena, isegi kui see tasutakse kohe.

## Kui kliendid peavad sinult maksu kinni

### Arvel

Märgi müügiarvel `Withholding tax` ja sisesta `Rate` protsentides või `Amount`.

`Rate` rakendatakse arve kogusummale koos sellel oleva müügimaksu, käibemaksu või GST-ga. Kui sinu reegel on teistsugune, näiteks protsent maksueelsest summast või eri määrad eri ridadele, arvuta summa ise välja ja sisesta see väljale `Amount`.

Arve kogusumma ei muutu. Kinnipeetud osa võetakse välja summast, mille klient sulle võlgneb, ja tõstetakse eraldi saldosse, mida peetakse samuti klientide kaupa: `Withholding tax receivable`.

::: example
Arve summas 1,000. Klient peab kinni pidama 10%.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved (klient) | 900.00 | |
| Kinnipeetav käibemaks müügilt (klient) | 100.00 | |
| Müük | | 1,000.00 |

Klient maksab sulle 900 ja arve on täielikult tasutud.
:::

Vahekaardil `Customers` on veerg `Withholding tax receivable`, mis näitab, kui palju iga klient on kinni pidanud ja mille kohta tõendit veel ei ole.

[Müügi-kreeditarvel](/sales/credit-notes/) on sama märkeruut `Withholding tax`. Kasuta seda, kui krediteerid arvet, millelt maks kinni peeti, et väheneks ka kinnipeetud summa.

### Kui tõend saabub

Klient annab sulle tõendi selle kohta, et ta tasus need 100 maksuhaldurile.

Kõige kiirem on alustada vahekaardilt `Customers`: klõpsa veerus `Withholding tax receivable` kliendi summal ja seejärel nuppu `New Receipt`. Klient on juba täidetud. Sisesta `Date`, `Amount` ja `Description`, näiteks tõendi number.

Või lülita nupuga `Customize` sisse vahekaart `Withholding Tax Receipts` ja klõpsa nuppu `New Withholding Tax Receipt`. Sellel vahekaardil on kõik tõendid, mille oled kirjendanud.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Kinnipeetav käibemaks | 100.00 | |
| Kinnipeetav käibemaks müügilt (klient) | | 100.00 |

`Withholding tax` on vara: sinu eest juba tasutud maks, mille saad oma maksukohustusest maha arvata. Konto ilmub siis, kui oled kirjendanud oma esimese kinnipeetava maksu tõendi.

### Kui kasutad kinnipeetud maksu oma maksudeklaratsioonis

Kinnipeetud maks arvatakse maha maksudeklaratsioonis, mitte Manageris. Pärast seda kanna mahaarvatud summa välja [pearaamatu kandega](/accountants/journal-entries/), mis krediteerib kontot `Withholding tax`. Mida debiteerida, sõltub sellest, kelle maksu sellega tasuti:

| Maks on | Deebet |
|---|---|
| Ettevõtte maks, näiteks ettevõtte tulumaks | Maksukulu või maksukohustise konto, mida see vähendab |
| Omaniku isiklik tulumaks, nagu füüsilisest isikust ettevõtja või täisühingu puhul | Omaniku kapitalikonto, väljamaksena omanikule |

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Tulumaksukulu | 100.00 | |
| Kinnipeetav käibemaks | | 100.00 |

Kumb kehtib sinu puhul, seda ütleb sulle raamatupidaja.

## Kui sina pead tarnijatelt maksu kinni

### Ostuarvel

Sisesta ostuarve täies maksumuses, tavaliste kontode ja käibemaksu koodidega. Seejärel märgi `Withholding tax` ja sisesta määr või summa. Kinnipidamine ei ole sinu kulu: kulu jääb täissummasse ja väheneb ainult see, mida tarnijale võlgned.

::: example
Tarnija arve summas 2,000. Sa pead kinni pidama 5%.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Konsultatsioonitasud | 2,000.00 | |
| Maksmata ostuarved (tarnija) | | 1,900.00 |
| Tasumisele kuuluv kinnipeetav käibemaks (tarnija) | | 100.00 |

Tarnijale maksad 1,900.
:::

Vahekaardil `Suppliers` on veerg `Withholding tax payable`.

### Tasumine maksuhaldurile

Klõpsa vahekaardil `Suppliers` veerus `Withholding tax payable` tarnija summal ja seejärel nuppu `New Payment`. Tasumine avaneb reaga, millel konto `Withholding tax payable`, tarnija ja võlgnetav summa on juba täidetud. Vali pangakonto ja salvesta.

Alustada võid ka vahekaardilt `Payments`: vali real konto `Withholding tax payable` ja seejärel tarnija.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Tasumisele kuuluv kinnipeetav käibemaks (tarnija) | 100.00 | |
| Raha ja raha lähendid | | 100.00 |

See ei muuda summat, mille tarnijale võlgned. Ülejäänud 1,900 maksa talle nagu tavaliselt.

Kui pead tarnijatele andma tõendi või loetlema nad deklaratsioonis, näitab veeru `Withholding tax payable` iga summa taga olev kuva kõiki selle tarnija kohta kinnipeetud ja tasutud summasid.

## Mida kohapeal kontrollida

Määrad, see, milliseid makseid kinnipidamine puudutab, kas protsenti rakendatakse enne või pärast müügimaksu ja milline tõend välja näeb, sõltuvad kõik sinu riigist. Küsi oma raamatupidajalt või maksuhaldurilt ning sisesta välja `Rate` asemel `Amount`, kui arvutus ei ole lihtne protsent arve summast.
