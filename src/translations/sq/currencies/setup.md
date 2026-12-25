---
title: "Konfigurimi i valutave"
description: "Caktoni valutën bazë, shtoni valutat e huaja dhe futni kurset e këmbimit."
sourceHash: "679d68fe80f9"
---
Konfigurimet e valutave ndodhen te `Settings` → `Currencies`. Ato kanë tri pjesë: `Base Currency`, `Foreign Currencies` dhe `Exchange Rates`.

## Valuta bazë

Valuta në të cilën janë librat dhe raportet tuaja. Zakonisht është valuta e vendit ku ushtroni veprimtarinë dhe ku paguani tatime.

Hapni `Base Currency` dhe plotësoni:

| Fusha | Shembull |
|---|---|
| `Code` | USD |
| `Name` | Dollar amerikan |
| Simboli para vlerës | $ |
| Simboli pas vlerës | (bosh) |
| Shifra dhjetore | 2 |

::: warning Caktojeni një herë
Zgjidheni valutën bazë para se të futni transaksione dhe mos e ndryshoni më pas. Ndryshimi i mëvonshëm i kodit ose i shifrave dhjetore nuk konverton asnjë vlerë.
:::

## Valutat e huaja

Hapni `Foreign Currencies` dhe klikoni `New Foreign Currency` për çdo valutë me të cilën punoni. Fushat janë të njëjta si për valutën bazë.

Shënojeni një valutë si `Inactive` kur të mos e përdorni më.

Shtimi i valutës së parë të huaj krijon llogarinë `Foreign exchange gains (losses)` dhe bën që fushat e valutës të shfaqen te llogaritë bankare, klientët, furnitorët, punonjësit dhe llogaritë e veçanta.

## Kurset e këmbimit

Hapni `Exchange Rates` dhe klikoni `New Exchange Rate`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Data nga e cila vlen kursi |
| `Currency` | Valuta e huaj |
| `Exchange rate` | Sa njësi të valutës bazë vlen një njësi e valutës së huaj |

Formulari shkruan, për shembull, `1 EUR = [ ] USD`. Nëse kursin e keni në drejtimin e kundërt, përdorni butonin pranë fushës për ta kthyer, që të shkruajë `1 USD = [ ] EUR`.

### Si përdoren kurset

- Një kurs vlen **nga data e tij deri te kursi tjetër** që futni për atë valutë. Nuk ju duhet një kurs për çdo ditë.
- Kur një dokumenti i duhet një kurs, Manager merr më të fundit në datën e dokumentit ose para saj.
- Kur një raport vlerëson një gjendje në valutë të huaj, ai merr më të fundit në datën e raportit ose para saj.

### Sa shpesh të futen kurset

| Situata juaj | Futni kurset |
|---|---|
| Pak transaksione në valutë të huaj në vit | Në datën e çdo transaksioni dhe në fund të vitit |
| Tregti e rregullt me jashtë | Të paktën çdo muaj, në fund të muajit |
| Gjendje bankare në valutë të huaj që kanë peshë në rezultatet tuaja | Sa herë që nxirrni raporte |

Futni gjithmonë një kurs për **datën e fundit të vitit**, që bilanci t'i vlerësojë gjendjet në valutë të huaj me kursin e mbylljes.

::: warning Një kurs që mungon do të thotë 1
Nëse Manager nuk gjen asnjë kurs për një valutë, ai përdor 1: një euro llogaritet si një dollar. Asgjë nuk ju paralajmëron. Nëse një gjendje në valutë të huaj duket krejt e gabuar, kontrolloni që valuta të ketë kurse këmbimi.
:::

### Marrja e kurseve

Shkoni te `Settings` → `Web Services` dhe aktivizoni shërbimin e kurseve të këmbimit. Pranë fushave të kursit të këmbimit shfaqet atëherë një buton rifreskimi, i cili e merr kursin për atë datë.

### Kontrolli i kurseve në dokumente

Çdo dokument e ruan kursin me të cilin është regjistruar. Lista `Exchange Rates` ka një kolonë `Transactions`, që tregon sa transaksione bien në periudhën e secilit kurs. Klikojeni për të krahasuar kursin e vetë çdo transaksioni me kursin në tabelë dhe për t'i përditësuar në grup, nëse kurset i keni futur me vonesë.

## Shënoni kush dhe çfarë është në valutë të huaj

Te secila nga këto, zgjidhni valutën në fushën `Currency`:

- [Llogaritë bankare dhe arkat](/banking/bank-accounts/)
- [Klientët](/sales/customers/)
- [Furnitorët](/purchases/suppliers/)
- [Punonjësit](/payroll/employees/)
- [Llogaritë e veçanta](/assets/special-accounts/)

Lëreni bosh për valutën bazë.

::: warning Zgjidheni valutën para transaksionit të parë
Caktojeni valutën e një klienti, furnitori ose llogarie bankare kur e krijoni. Ndryshimi i mëvonshëm e riinterpreton çdo vlerë ekzistuese të asaj kartele si të shprehur në valutën e re.
:::

Një klient që faturohet në dy valuta ka nevojë për dy kartela klienti, nga një për secilën valutë.

## Gjendjet fillestare

Nëse filloni me gjendje në valutë të huaj, futeni kursin për çdo valutë te `Settings` → `Starting Balances` → `Exchange Rates`. Ai i konverton gjendjet fillestare në valutë të huaj dhe është kursi që përdoret derisa të futni një kurs me datë. Shihni [Gjendjet fillestare](/accountants/starting-balances/).
