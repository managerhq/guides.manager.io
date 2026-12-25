---
title: "Rregullat bankare"
description: "Mësojini Manager-it t'i kategorizojë për ju transaksionet bankare të importuara, duke gjetur fjalë në përshkrimet e tyre."
sourceHash: "aab639849be3"
---
Një rregull bankar thotë: „kur një transaksion i importuar duket kështu, kategorizoje ashtu“. Pas disa muajsh krijimi rregullash, pjesa më e madhe e çdo importi kategorizohet vetë.

Rregullat zbatohen vetëm për transaksionet e importuara dhe të pakategorizuara. Ato nuk i ndryshojnë kurrë transaksionet që i keni futur me dorë ose që i keni kategorizuar tashmë.

## Krijoni një rregull

Mënyra më e lehtë është nga lista e të pakategorizuarave: pranë një transaksioni që nuk ka rregull përputhës, përdorni butonin për të krijuar një rregull. Manager e plotëson përshkrimin për ju.

Mund të shkoni edhe te `Settings` → `Bank Rules`. Aty ka dy lista: `Receipt Rules` për paratë që hyjnë dhe `Payment Rules` për paratë që dalin. Klikoni `New Receipt Rule` ose `New Payment Rule`.

### Kushtet

Që rregulli të përputhet, duhet të plotësohen të gjitha kushtet.

| Kushti | Kuptimi |
|---|---|
| `If bank account is:` | Rregulli zbatohet vetëm për këtë llogari. Lëreni bosh për çdo llogari |
| `... and amount is` | `Any amount`, `Exactly`, `More than` ose `Less than` një shifër |
| `... and description contains` | Një ose më shumë fjalë a shprehje. Përshkrimi i transaksionit duhet t'i përmbajë të gjitha. Shkronjat e mëdha dhe të vogla nuk kanë rëndësi |

Një rregull ka nevojë për të paktën një fjalë përshkrimi. Një rregull pa asnjë fjalë nuk përputhet kurrë.

### Rezultati

| Fusha | Kuptimi |
|---|---|
| `Paid by` ose `Payee` | Klienti, furnitori ose një emër tjetër që do të vendoset në transaksion |
| Rreshtat | Një ose më shumë rreshta, secili me një `Account` ose `Item` dhe, sipas dëshirës, me `Description`, `Tax Code` dhe `Division` |

Për ta ndarë një transaksion, shtoni më shumë se një rresht. Çdo rresht merr ose një `Exact amount`, ose një `Percentage`. Përqindjet zbatohen mbi atë që mbetet pasi të jenë zbritur vlerat e sakta.

## Shembuj

**Qiraja për pronarin e lokalit**

- Përshkrimi përmban: `ACME PROPERTY`
- Rreshti: llogaria `Rent`

**Komisionet bankare, që janë gjithmonë të vogla**

- Përshkrimi përmban: `FEE`
- Vlera është: `Less than` 50
- Rreshti: llogaria `Bank charges`

**Një faturë telefoni që është 30% private**

- Përshkrimi përmban: `TELCO MOBILE`
- Rreshti 1: llogaria `Telephone`, `Percentage` 70
- Rreshti 2: llogaria `Capital Accounts` → pronari → tërheqjet, `Percentage` 30

**Një klient i rregullt që paguan me transfertë**

- Përshkrimi përmban: `BLUE HARBOUR CAFE`
- Paguar nga: klienti Blue Harbour Café
- Rreshti: llogaria `Accounts receivable` → Blue Harbour Café

Manager pastaj i kalon paratë te fatura më e vjetër e papaguar e atij klienti. Shihni [Arkëtimi i pagesave](/sales/getting-paid/).

## Kur përputhen më shumë se një rregull

Manager përdor më specifikun: rregullin fjalët e përshkrimit të të cilit janë gjithsej më të gjatat. Kështu, një rregull për `FUEL STATION MAIN ST` fiton ndaj një rregulli për `FUEL`.

## Zbatoni rregullat

1. Te `Bank and Cash Accounts`, klikoni numrin nën `Uncategorized Receipts` ose `Uncategorized Payments`.
2. Rreshtat që kanë një rregull përputhës tregojnë llogarinë e sugjeruar.
3. Nëse një sugjerim është i gabuar sepse rregulli është i gabuar, klikoni `Edit Bank Rule` në atë rresht dhe korrigjojeni rregullin.
4. Shënoni rreshtat me të cilët jeni dakord, ose shënojini të gjithë.
5. Klikoni `Batch Update`.

Transaksionet që i kategorizoni me dorë me `Edit` dalin menjëherë nga lista, prandaj ajo që shënoni është zakonisht vetëm ajo që u përputh me rregullat.

## Këshilla për rregulla të mira

- **Përdorni tekstin më të shkurtër që është unik.** Përshkrimet e bankës shpesh përmbajnë data dhe numra reference që ndryshojnë. Kërkoni `NETFLIX`, jo `NETFLIX.COM 0412 REF 88213`.
- **Përdorni kushtin e vlerës për të dalluar** dy gjëra nga i njëjti përfitues, si një abonim mujor dhe një vjetor.
- **Vendoseni emrin në rregull.** Transaksionet e importuara vijnë pa klient ose furnitor. Një rregull është mënyra më e lehtë për të plotësuar `Paid by` ose `Payee`.
- **Lërini jashtë rastet e vetme.** Një transaksion që nuk do të përsëritet kategorizohet më shpejt me `Edit` sesa me një rregull që nuk do ta përdorni kurrë për herë të dytë.
- **Shqyrtojini sugjerimet para se t'i zbatoni.** Një rregull që përputhet me `SHELL` do të përputhet edhe me „SHELLEY CONSULTING“.
- **Pastroni.** Rregullat për furnitorët që nuk i përdorni më shënojini si joaktive.
