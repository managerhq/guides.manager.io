---
title: "Naplativo vrijeme i naplativi troškovi"
navTitle: "Naplativo vrijeme i troškovi"
description: "Bilježite odrađene sate i troškove plaćene u ime kupca kako nastaju i kasnije ih fakturišite u jednom koraku."
sourceHash: "ae06c467bf8b"
---
Ako naplaćujete po satu ili plaćate troškove za klijenta pa mu ih zatim zaračunavate, treba vam mjesto na kojem ćete te iznose prikupljati dok ih ne fakturišete. Manager ima po jedno za svaku od te dvije stvari.

## Naplativo vrijeme

### Postavljanje

Karticu `Billable Time` uključite pomoću opcije `Customize`. Ako kupac ima uobičajenu satnicu, unesite je kod kupca pod `Autofill` → `Billable Time` → `Hourly rate`.

### Bilježenje vremena

Otvorite `Billable Time` i kliknite na `New Billable Time`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Dan kada je posao obavljen |
| `Customer` | Za koga je obavljen |
| `Description` | Šta je urađeno. Ovo postaje tekst u redu fakture |
| `Hourly rate` | Popunjava se iz podataka o kupcu |
| `Hours`, `Minutes` | Utrošeno vrijeme |
| `Status` | Na početku je `Uninvoiced`. Ne dirajte ga: fakturisanje ga mijenja umjesto vas |

Naplativo vrijeme je evidencija rada koji treba naplatiti. To nije evidencija radnog vremena: nema vrijeme početka i završetka i ne prenosi se u platne liste.

Da zabilježite ko je obavio posao ili o kojoj se vrsti posla radilo, dodajte naplativom vremenu [dodatna polja](/customize/custom-fields/), na primjer ime zaposlenika ili listu vrsta usluga. Mogu se prikazati kao kolone u kartici, gdje po njima možete pretraživati i sortirati.

### Fakturisanje

1. Otvorite karticu `Customers`. Kolona `Uninvoiced` za svakog kupca prikazuje vrijednost vremena koje još nije fakturisano.
2. Kliknite na iznos. Manager prikazuje listu unosa.
3. Označite one koje želite fakturisati i kliknite na `New Sales Invoice`.

Manager kreira fakturu s po jednim redom za svaki unos i tim unosima mijenja status u `Invoiced`. Svaki unos sada prikazuje fakturu na kojoj se nalazi.

Ta faktura je obična faktura. Prije slanja je možete otvoriti preko `Edit` da dodate druge redove, promijenite cijenu ili date popust. Krenite od liste `Uninvoiced`, a ostale redove dodajte naknadno: na fakturi nema dugmeta kojim bi se vrijeme uvuklo u nju.

### Naplata manjeg iznosa od zabilježenog

| Kada | Šta uraditi |
|---|---|
| Prije fakturisanja, nikada ga nećete fakturisati | Uredite unos i postavite `Status` na `Written-off` |
| Prije fakturisanja, fakturisat ćete dio | Uredite unos i smanjite vrijeme ili satnicu |
| Tokom fakturisanja | Uredite novu fakturu i snizite cijenu ili u redu unesite `Discount` |
| Nakon fakturisanja | [Knjižno odobrenje](/sales/credit-notes/) s redom na konto `Billable time - invoiced`, uz odabranu fakturu. Ako kupac jednostavno ne može platiti, umjesto toga otpišite dug: pogledajte [Unosi u dnevnik](/accountants/journal-entries/) |

### Statusi

| Status | Značenje |
|---|---|
| `Uninvoiced` | Zabilježeno i čeka fakturisanje |
| `Invoiced` | Nalazi se na prodajnoj fakturi |
| `Written-off` | Neće se fakturisati. Uredite unos, postavite status i datum kada ste od naplate odustali |

### Kako utiče na vaše knjige

::: accountant
Naplativo vrijeme priznaje se kao prihod kada je posao obavljen, a ne kada je fakturisan.

Kada se zabilježi unos od 300:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Naplativo vrijeme (imovina) | 300.00 | |
| Naplativo vrijeme - promet (prihod) | | 300.00 |

Kada se fakturiše, to knjiženje se stornira na datum fakture, a red fakture knjiži se na potražnu stranu konta `Billable time - invoiced`:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja | 300.00 | |
| Naplativo vrijeme - Fakturisano (prihod) | | 300.00 |
| Naplativo vrijeme - promet (prihod) | 300.00 | |
| Naplativo vrijeme (imovina) | | 300.00 |

Neto prihod kroz oba koraka iznosi 300 i priznat je kada je posao obavljen. `Billable time` u bilansu stanja predstavlja vaše nefakturisane radove u toku. Otpis stornira prvo knjiženje na datum otpisa.

Ako na fakturi promijenite cijenu, mijenja se samo red na kontu `Billable time - invoiced`. Storno je uvijek na zabilježenih 300. Ako vrijeme fakturišete po 250, prihod na kraju iznosi 250: ranije priznatih 300, minus storniranih 300, plus fakturisanih 250.
:::

Jednostavno rečeno: nefakturisano vrijeme prikazuje se kao imovina u kartici `Summary` i već se računa kao prihod.

`Reports` → `Billable Time Summary` daje zbirove po kupcu.

## Naplativi troškovi

Naplativi trošak je trošak koji plaćate za kupca i koji ćete mu zaračunati: kurirska služba, taksa za podnošenje dokumenata, materijal za njegov posao.

### Postavljanje

Idite na `Settings` → `Billable Expenses` i označite `Enabled`. Manager dodaje konto `Billable expenses`.

### Bilježenje troška

Kada za taj trošak evidentirate isplatu, račun nabavke ili zahtjev za nadoknadu troškova, u redu kao konto odaberite `Billable expenses`, a zatim odaberite kupca u polju `Customer`.

Taj trošak u ovom trenutku nije vaš rashod. On stoji u bilansu stanja kao iznos koji treba nadoknaditi.

Isto možete uraditi i u redu unosa u dnevnik. [Knjižno terećenje](/purchases/debit-notes/) od dobavljača za trošak koji ste označili kao naplativ također ide na `Billable expenses` i na istog kupca. Prikazuje se kao negativan iznos koji treba prenijeti na kupca.

::: note Porez na trošak
- **Porez koji možete odbiti** (PDV ili GST na vaše nabavke): u redu nabavke koristite šifru poreza kao i obično. Porez ide na vaš konto poreza, a naplativ postaje samo neto trošak.
- **Porez koji ne možete odbiti**: ne koristite šifru poreza i unesite punu cijenu. Porez je dio troška koji prenosite na kupca.
:::

### Fakturisanje

Trošak se pojavljuje u istoj koloni `Uninvoiced` u kartici `Customers`, zajedno s naplativim vremenom. Kliknite na iznos, označite troškove i kliknite na `New Sales Invoice`.

::: accountant
Pri fakturisanju red fakture knjiži se na potražnu stranu konta `Billable expenses - invoiced` (prihod), a prvobitni trošak prenosi se s konta imovine `Billable expenses` na konto `Billable expenses - cost` (rashod). Bilans uspjeha tada prikazuje prefakturisani iznos i njegov trošak u odvojenim redovima.
:::

Ako lista sadrži negativan iznos iz knjižnog terećenja, označite ga zajedno s troškom na koji se odnosi. U suprotnom kupcu fakturišete puni trošak, a odobrenje dobavljača zadržavate za sebe.

### Marža i sniženje

Red fakture počinje od iznosa troška. Promijenite cijenu na fakturi ako dodajete maržu ili odlučite dio troška snositi sami. Mijenja se samo iznos koji ide na `Billable expenses - invoiced`. Iznos koji se prenosi na `Billable expenses - cost` uvijek je ono što ste platili, pa je razlika između ta dva konta vaša dobit ili gubitak na prefakturisanim troškovima.

::: example
Platili ste 350 za materijal za kupca i fakturišete mu 400. `Billable expenses - invoiced` prikazuje 400, `Billable expenses - cost` prikazuje 350, a dobit je 50.
:::

### Trošak koji nećete nadoknaditi

| Kada | Šta uraditi |
|---|---|
| Prije fakturisanja | Uredite isplatu ili račun nabavke i u redu promijenite konto s `Billable expenses` na običan konto rashoda. Trošak postaje vaš vlastiti rashod |
| Tokom fakturisanja | Snizite cijenu ili u redu fakture unesite `Discount`. Popustom od 100% trošak poklanjate kupcu |
| Nakon fakturisanja | [Knjižno odobrenje](/sales/credit-notes/) s redom na konto `Billable expenses - invoiced`. Ono umanjuje dug kupca, a trošak ostavlja kakav je bio. Sam konto `Billable expenses` ne možete odabrati na knjižnom odobrenju |

### Ručno stavljanje troška na fakturu

Lista `Uninvoiced` je siguran put. Ako prefakturisani trošak sami upisujete na fakturu, u redu kao konto odaberite `Billable expenses - invoiced`. Zatim Manageru recite kojem trošku pripada:

- **Trošak je već evidentiran.** Uredite isplatu ili račun nabavke. U redu s kontom `Billable expenses` promijenite polje `Invoice` s `Uninvoiced` na tu prodajnu fakturu.
- **Trošak dolazi kasnije.** Kada ga budete evidentirali, odaberite `Billable expenses`, kupca i tu prodajnu fakturu u polju `Invoice`.

::: warning
Ako ovo preskočite, trošak ostaje na kontu `Billable expenses` kao da ga tek treba fakturisati. I vaša imovina i vaša dobit precijenjeni su dok ga ne povežete.
:::
