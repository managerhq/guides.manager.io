---
title: "Naplativo vrijeme i naplativi troškovi"
navTitle: "Naplativo vrijeme i troškovi"
description: "Bilježite odrađene sate i troškove plaćene u ime kupca kako nastaju, a kasnije ih fakturirajte u jednom koraku."
sourceHash: "ae06c467bf8b"
---
Ako naplaćujete po satu ili plaćate troškove za klijenta pa mu ih prefakturirate, trebate mjesto na kojem ćete te iznose prikupljati dok ih ne fakturirate. Manager ima po jedno za svako od toga.

## Naplativo vrijeme

### Postavljanje

Uključite `Billable Time` klikom na `Customize`. Ako kupac ima uobičajenu satnicu, unesite je kod kupca pod `Autofill` → `Billable Time` → `Hourly rate`.

### Bilježenje vremena

Otvorite `Billable Time` i kliknite `New Billable Time`.

| Polje | Što unijeti |
|---|---|
| `Date` | Dan kada je posao obavljen |
| `Customer` | Za koga je obavljen |
| `Description` | Što je učinjeno. To postaje tekst retka na računu |
| `Hourly rate` | Popunjava se iz podataka o kupcu |
| `Hours`, `Minutes` | Utrošeno vrijeme |
| `Status` | Na početku je `Uninvoiced`. Ne dirajte ga: fakturiranje ga mijenja umjesto vas |

Naplativo vrijeme je evidencija rada koji treba naplatiti. Nije evidencija radnog vremena: nema vrijeme početka i završetka i ne ulazi u obračun plaća.

Da biste zabilježili tko je obavio posao ili o kakvom je poslu riječ, dodajte naplativom vremenu [prilagođena polja](/customize/custom-fields/), na primjer ime zaposlenika ili popis vrsta usluga. Mogu se prikazati kao stupci na kartici, gdje po njima možete pretraživati i sortirati.

### Fakturiranje

1. Otvorite karticu `Customers`. Stupac `Uninvoiced` za svakog kupca prikazuje vrijednost još nefakturiranog vremena.
2. Kliknite iznos. Manager navodi unose.
3. Označite one koje želite fakturirati i kliknite `New Sales Invoice`.

Manager izrađuje račun s po jednim retkom za svaki unos i tim unosima mijenja status u `Invoiced`. Svaki unos sada prikazuje račun na kojem se nalazi.

Taj je račun običan račun. Kliknite `Edit` da biste prije slanja dodali druge retke, promijenili cijenu ili odobrili popust. Krenite od popisa `Uninvoiced`, a ostale retke dodajte naknadno: na računu nema gumba kojim biste uvukli vrijeme.

### Naplata manjeg iznosa od zabilježenog

| Kada | Što učiniti |
|---|---|
| Prije fakturiranja, nikada ga nećete naplatiti | Uredite unos i postavite `Status` na `Written-off` |
| Prije fakturiranja, naplatit ćete dio | Uredite unos i smanjite vrijeme ili satnicu |
| Tijekom fakturiranja | Uredite novi račun i snizite cijenu ili u redak unesite `Discount` |
| Nakon fakturiranja | [Odobrenje](/sales/credit-notes/) s retkom na konto `Billable time - invoiced`, uz odabrani račun. Ako kupac jednostavno ne može platiti, umjesto toga otpišite dug: pogledajte [Temeljnice](/accountants/journal-entries/) |

### Statusi

| Status | Značenje |
|---|---|
| `Uninvoiced` | Zabilježeno i čeka fakturiranje |
| `Invoiced` | Nalazi se na izlaznom računu |
| `Written-off` | Neće se naplatiti. Uredite unos, postavite status i datum kada ste od njega odustali |

### Što čini u vašem knjigovodstvu

::: accountant
Naplativo vrijeme priznaje se kao prihod kada je posao obavljen, a ne kada je fakturiran.

Kada se zabilježi unos od 300:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Naplaćeno vrijeme (imovina) | 300.00 | |
| Naplaćeno vrijeme - promjene (prihod) | | 300.00 |

Kada se fakturira, to se knjiženje stornira s datumom računa, a redak računa knjiži se u korist konta `Billable time - invoiced`:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca | 300.00 | |
| Rok dospijeća - naplaćeno (prihod) | | 300.00 |
| Naplaćeno vrijeme - promjene (prihod) | 300.00 | |
| Naplaćeno vrijeme (imovina) | | 300.00 |

Neto prihod kroz oba koraka iznosi 300 i priznat je kada je posao obavljen. `Billable time` u bilanci je vaš nefakturirani rad u tijeku. Otpis stornira prvo knjiženje s datumom otpisa.

Ako na računu promijenite cijenu, mijenja se samo stavka `Billable time - invoiced`. Storno je uvijek na zabilježenih 300. Fakturirate li vrijeme po 250, prihod na kraju iznosi 250: ranije priznatih 300, minus storniranih 300, plus fakturiranih 250.
:::

Jednostavnim riječima: nefakturirano vrijeme prikazuje se kao imovina na vašoj kartici `Summary` i već se računa kao prihod.

`Reports` → `Billable Time Summary` daje zbrojeve po kupcu.

## Naplativi troškovi

Naplativi trošak je trošak koji plaćate za kupca i koji ćete mu prefakturirati: kurirska dostava, pristojba za podnošenje dokumenata, materijal za njegov posao.

### Postavljanje

Idite na `Settings` → `Billable Expenses` i označite `Enabled`. Manager dodaje konto `Billable expenses`.

### Bilježenje troška

Kada evidentirate isplatnicu, ulazni račun ili potraživanje za troškove za taj trošak, u stavci kao konto odaberite `Billable expenses`, a zatim u polju `Customer` odaberite kupca.

Taj trošak u ovom trenutku nije vaš rashod. Stoji u bilanci kao nešto što treba nadoknaditi.

Isto možete učiniti i u stavci temeljnice. [Knjižna nota dobavljaču](/purchases/debit-notes/) za trošak koji ste označili kao naplativ također ide na `Billable expenses` i istog kupca. Prikazuje se kao negativan iznos koji treba prenijeti na kupca.

::: note Porez na trošak
- **Porez koji možete odbiti** (PDV ili GST na vaše nabave): koristite poreznu stopu u stavci nabave kao i obično. Porez ide na vaš porezni konto, a naplativ postaje samo neto trošak.
- **Porez koji ne možete odbiti**: ne koristite poreznu stopu i unesite punu cijenu. Porez je dio troška koji prenosite na kupca.
:::

### Fakturiranje

Trošak se pojavljuje u istom stupcu `Uninvoiced` na kartici `Customers`, uz naplativo vrijeme. Kliknite iznos, označite troškove i kliknite `New Sales Invoice`.

::: accountant
Pri fakturiranju redak računa knjiži se u korist konta `Billable expenses - invoiced` (prihod), a izvorni trošak prenosi se s konta imovine `Billable expenses` na `Billable expenses - cost` (rashod). Račun dobiti i gubitka tada prikazuje prefakturirani iznos i njegov trošak u zasebnim stavkama.
:::

Ako popis sadrži negativan iznos iz knjižne note dobavljaču, označite ga zajedno s troškom na koji se odnosi. U suprotnom kupcu fakturirate puni trošak, a odobrenje dobavljača zadržavate za sebe.

### Marža i sniženje

Redak računa počinje s iznosom troška. Promijenite cijenu na računu ako dodajete maržu ili odlučite dio troška snositi sami. Mijenja se samo iznos koji ide na `Billable expenses - invoiced`. Iznos prenesen na `Billable expenses - cost` uvijek je ono što ste platili, pa je razlika između tih dvaju konta vaša dobit ili gubitak na prefakturiranim troškovima.

::: example
Platili ste 350 za materijal za kupca i fakturirate mu 400. `Billable expenses - invoiced` prikazuje 400, `Billable expenses - cost` prikazuje 350, a dobit je 50.
:::

### Trošak koji nećete nadoknaditi

| Kada | Što učiniti |
|---|---|
| Prije fakturiranja | Uredite isplatnicu ili ulazni račun i promijenite konto u stavci iz `Billable expenses` u običan konto troškova. Trošak postaje vaš vlastiti rashod |
| Tijekom fakturiranja | Snizite cijenu ili u redak računa unesite `Discount`. Popustom od 100% trošak u cijelosti poklanjate |
| Nakon fakturiranja | [Odobrenje](/sales/credit-notes/) s retkom na konto `Billable expenses - invoiced`. Ono smanjuje ono što kupac duguje, a trošak ostavlja kakav je bio. Sam konto `Billable expenses` ne možete odabrati na odobrenju |

### Ručno stavljanje troška na račun

Popis `Uninvoiced` siguran je put. Ako prefakturirani iznos sami upisujete na račun, u stavci kao konto odaberite `Billable expenses - invoiced`. Zatim Manageru recite kojem trošku pripada:

- **Trošak je već evidentiran.** Uredite isplatnicu ili ulazni račun. U stavci s kontom `Billable expenses` promijenite `Invoice` iz `Uninvoiced` u taj izlazni račun.
- **Trošak dolazi kasnije.** Kada ga evidentirate, odaberite `Billable expenses`, kupca i taj izlazni račun u polju `Invoice`.

::: warning
Ako to preskočite, trošak ostaje na kontu `Billable expenses` kao da ga tek treba fakturirati. I vaša imovina i vaša dobit precijenjene su dok ga ne povežete.
:::
