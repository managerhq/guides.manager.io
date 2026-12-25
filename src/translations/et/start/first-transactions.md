---
title: "Sinu esimesed tehingud"
description: "Pooletunnine läbikäik. Lisa pangakonto, sisesta tasumine ja laekumine, esita kliendile arve, võta makse vastu ja loe tulemust vahekaardilt „Kokkuvõte“."
sourceHash: "a1d2e2c4a81c"
---
See läbikäik viib uue, tühja ettevõtte läbi toimingutest, mida enamik ettevõtteid teeb iga nädal. Soovi korral kasuta testettevõtet: loo ekraanil `Businesses` ettevõte nimega „Harjutus“ ja kustuta see hiljem. Vaata [Harjuta testettevõttes](/start/practice-business/).

## 1. Lülita vahekaardid sisse

Klõpsa nuppu `Customize` ja märgi `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` ja `Sales Invoices`. Klõpsa nuppu `Update`.

## 2. Lisa pangakonto

1. Ava vahekaart `Bank and Cash Accounts` ja klõpsa nuppu `New Bank or Cash Account`.
2. Kirjuta väljale `Name` nimi, millega sa seda kontot kutsud, näiteks „Ettevõtte arvelduskonto“.
3. Klõpsa nuppu `Create`.

Konto saldo on alguses null. Kui sinu tegelikul kontol on juba raha, annad sellest Managerile teada jaotises `Settings` → `Starting Balances`. Vaata [Algsaldod](/accountants/starting-balances/). Selles läbikäigus jäta saldo nulli.

Vaata nüüd vahekaarti `Summary`. Jaotisesse `Assets` on ilmunud uus rida: `Cash & cash equivalents`. Manager lisas selle konto sinu eest.

## 3. Sisesta raha, mille omanik ettevõttesse pani

Tühjalt kontolt ei saa midagi kulutada, seega sisesta kõigepealt omaniku raha.

1. Lülita nupu `Customize` abil sisse vahekaart `Capital Accounts`, ava see, klõpsa nuppu `New Capital Account`, sisesta omaniku nimi ja klõpsa nuppu `Create`.
2. Ava vahekaart `Receipts` ja klõpsa nuppu `New Receipt`.
3. Täida väli `Date`. Vali väljal `Received in` oma pangakonto.
4. Vali esimesel real väljal `Account` väärtus `Capital Accounts` ja seejärel omanik.
5. Sisesta summaks 5,000. Klõpsa nuppu `Create`.

Vahekaardil `Summary` on real `Cash & cash equivalents` 5,000.00 ja sama summa on real `Capital Accounts` jaotises `Equity`. Kasum on endiselt null: omaniku raha ei ole tulu.

## 4. Loo kulukonto ja maksa arve

Manageris ei ole valmis tulu- ja kulukontode loendit. Sa lood ise need kontod, mida sinu ettevõte vajab.

1. Ava `Settings` → `Chart of Accounts`.
2. Klõpsa poolel `Profit and Loss Statement` nupul `New Account`.
3. Pane kontole nimeks „Rent“ ja klõpsa nuppu `Create`. Loo samamoodi kontod „Müük“ ja „Kontoritarbed“.

Nüüd maksa rent:

1. Ava vahekaart `Payments` ja klõpsa nuppu `New Payment`.
2. Täida väli `Date` ja vali väljal `Paid from` pangakonto.
3. Vali väljal `Payee` väärtus `Other` ja kirjuta üürileandja nimi.
4. Vali real väljal `Account` konto `Rent` ja sisesta 800.
5. Klõpsa nuppu `Create`.

Vahekaart `Summary` näitab nüüd kulude all rida `Rent` summaga 800.00, netokahjumit 800.00 ja pangas 4,200.00.

## 5. Esita kliendile arve

1. Ava vahekaart `Customers`, klõpsa nuppu `New Customer`, sisesta nimi ja klõpsa nuppu `Create`.
2. Ava vahekaart `Sales Invoices` ja klõpsa nuppu `New Sales Invoice`.
3. Täida väli `Issue date` ja vali `Customer`.
4. Kirjuta real väljale `Description` kirjeldus, vali väljal `Account` konto `Sales`, sisesta väljale `Qty` 1 ja väljale `Unit price` 1,500.
5. Klõpsa nuppu `Create`.

Nüüd näed arvet sellisena, nagu klient seda näeb. Arve saatmiseks kasuta nuppu `Print`, `PDF` või `Email`.

Vaata vahekaarti `Summary`: real `Accounts receivable` on 1,500.00 ja real `Sales` on 1,500.00. Sul on kasumit 700.00 ja pangakonto saldo ei ole muutunud. Müük läheb arvesse arve kuupäevast, olenemata sellest, kas sulle on juba makstud.

Loendis `Sales Invoices` on selle arve veerus `Balance due` 1,500.00.

## 6. Võta makse vastu

1. Ava arve nupuga `View`.
2. Klõpsa nuppu `Copy to` ja seejärel `New Receipt`.
3. Manager täidab ise kliendi, konto `Accounts receivable`, arve ja veel tasumata summa. Vali väljal `Received in` pangakonto ja täida väli `Date`.
4. Klõpsa nuppu `Create`.

Arve staatus on nüüd `Paid in full`. Vahekaardil `Summary` on rida `Accounts receivable` jälle nullis ja pangas on 5,700.00. Kasum on endiselt 700.00, sest makse muutis vaid ühe vara (sulle võlgnetava summa) teiseks varaks (rahaks).

## 7. Loe tulemust

Sinu vahekaart `Summary` peaks näitama järgmist:

| Bilanss | | Kasumiaruanne | |
|---|--:|---|--:|
| Raha ja raha lähendid | 5,700.00 | Müük | 1,500.00 |
| Kapitalikontod | 5,000.00 | Rent | 800.00 |
| Aruandeaasta kasum (kahjum) | 700.00 | Netokasum (-kahjum) | 700.00 |

`Retained earnings` on Manageris selle kasumi nimetus, mille ettevõte on endale jätnud. See võrdub alati kogu senise kasumiga, nii et bilanss on tasakaalus: varasid on 5,700, millest 5,000 tuli omanikult ja 700 on teenitud.

Klõpsa ükskõik millisel arvul. Iga arv avab tehingud, millest see koosneb.

## Mida sa õppisid

- Sissetulev raha on **laekumine**. Väljaminev raha on **tasumine**. Kumbki vajab panga- või kassakontot ja kontot, mis ütleb, mille eest raha liikus.
- **Müügiarve** kirjendab tulu arve esitamise päeval ja ühtlasi kliendi võla sinu ees. **Laekumine** kontole `Accounts receivable` kustutab selle võla.
- Mõne konto loob Manager. Tulu- ja kulukontod lood sa ise.
- Vahekaart `Summary` näitab alati hetkeseisu. Midagi ei ole vaja eraldi konteerida ega sulgeda.

## Kuhu edasi

- [Päris ettevõtte seadistamine](/start/setup-checklist/)
- [Panga- ja kassakontod](/banking/bank-accounts/)
- [Müügiarved](/sales/sales-invoices/)
- [Raamatupidamine kümne minutiga](/concepts/the-big-picture/), kui eespool kasutatud sõnad olid sulle uued
