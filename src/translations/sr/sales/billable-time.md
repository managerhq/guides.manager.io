---
title: "Naplativo vreme i naplativi troškovi"
navTitle: "Naplativo vreme i troškovi"
description: "Beležite sate rada i troškove koje ste platili u ime kupca onako kako nastaju, a kasnije ih fakturišite u jednom koraku."
sourceHash: "ae06c467bf8b"
---
Ako naplaćujete po satu ili plaćate troškove za klijenta pa mu ih prefakturišete, treba vam mesto na kome se ti iznosi skupljaju dok ih ne fakturišete. Manager ima po jedno takvo mesto za svaku od te dve stvari.

## Naplativo vreme

### Podešavanje

Uključite tab `Billable Time` pomoću opcije `Customize`. Ako kupac ima uobičajenu cenu po satu, unesite je kod kupca u delu `Autofill` → `Billable Time` → `Hourly rate`.

### Beleženje vremena

Otvorite tab `Billable Time` i kliknite na `New Billable Time`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Dan kada je posao obavljen |
| `Customer` | Za koga je posao obavljen |
| `Description` | Šta je urađeno. Ovo postaje tekst u redu fakture |
| `Hourly rate` | Popunjava se iz podataka o kupcu |
| `Hours`, `Minutes` | Utrošeno vreme |
| `Status` | Na početku je `Uninvoiced`. Ne dirajte ga: fakturisanje ga menja umesto vas |

Naplativo vreme je evidencija rada koji treba naplatiti. To nije evidencija radnog vremena: nema vreme početka i završetka i ne prenosi se u obračun zarada.

Da biste zabeležili ko je obavio posao ili o kakvoj vrsti posla je reč, dodajte naplativom vremenu [prilagođena polja](/customize/custom-fields/), na primer ime zaposlenog ili spisak vrsta usluga. Ona se mogu prikazati kao kolone na tabu, gde po njima možete da pretražujete i sortirate.

### Fakturisanje

1. Otvorite tab `Customers`. Kolona `Uninvoiced` za svakog kupca prikazuje vrednost vremena koje još nije fakturisano.
2. Kliknite na iznos. Manager prikazuje spisak stavki.
3. Označite one koje želite da fakturišete i kliknite na `New Sales Invoice`.

Manager kreira fakturu sa po jednim redom za svaku stavku i menja status tih stavki u `Invoiced`. Svaka stavka sada pokazuje na kojoj je fakturi završila.

Ta faktura je obična faktura. Otvorite je preko opcije `Edit` da biste dodali druge redove, promenili cenu ili odobrili popust pre nego što je pošaljete. Krenite od spiska `Uninvoiced`, a ostale redove dodajte naknadno: na fakturi ne postoji dugme kojim bi se vreme uvuklo u nju.

### Kada naplaćujete manje nego što ste zabeležili

| Kada | Šta da uradite |
|---|---|
| Pre fakturisanja, a nikada ga nećete naplatiti | Izmenite stavku i postavite `Status` na `Written-off` |
| Pre fakturisanja, a naplatićete samo deo | Izmenite stavku i smanjite vreme ili cenu po satu |
| Tokom fakturisanja | Izmenite novu fakturu i snizite cenu ili u redu unesite `Discount` |
| Posle fakturisanja | [Knjižno odobrenje](/sales/credit-notes/) sa redom na kontu `Billable time - invoiced` i izabranom fakturom. Ako kupac jednostavno ne može da plati, umesto toga otpišite dug: pogledajte [Nalozi za knjiženje](/accountants/journal-entries/) |

### Statusi

| Status | Značenje |
|---|---|
| `Uninvoiced` | Zabeleženo i čeka fakturisanje |
| `Invoiced` | Nalazi se na izlaznoj fakturi |
| `Written-off` | Neće biti fakturisano. Izmenite stavku, postavite status i datum kada ste od naplate odustali |

### Kako utiče na vaša konta

::: accountant
Naplativo vreme se priznaje kao prihod kada je posao obavljen, a ne kada je fakturisan.

Kada se zabeleži stavka od 300:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obračunato vrijeme (imovina) | 300.00 | |
| Obračunato vreme - nefakturisano (prihod) | | 300.00 |

Kada se stavka fakturiše, to knjiženje se stornira na datum fakture, a red fakture se knjiži na potražnu stranu konta `Billable time - invoiced`:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja | 300.00 | |
| Obračunato vreme - fakturisano (prihod) | | 300.00 |
| Obračunato vreme - nefakturisano (prihod) | 300.00 | |
| Obračunato vrijeme (imovina) | | 300.00 |

Neto prihod iz ova dva koraka iznosi 300 i priznat je kada je posao obavljen. Konto `Billable time` u bilansu stanja predstavlja vaš nefakturisani rad u toku. Otpis stornira prvo knjiženje na datum otpisa.

Ako na fakturi promenite cenu, menja se samo red na kontu `Billable time - invoiced`. Storno uvek glasi na zabeleženih 300. Ako vreme fakturišete po 250, prihod na kraju iznosi 250: ranije priznatih 300, minus stornirano 300, plus fakturisano 250.
:::

Jednostavno rečeno: nefakturisano vreme se na tabu `Summary` prikazuje kao imovina i već se računa u prihod.

Izveštaj `Reports` → `Billable Time Summary` daje zbirove po kupcima.

## Naplativi troškovi

Naplativi trošak je trošak koji plaćate za kupca i koji ćete mu prefakturisati: kurirska služba, taksa za podnošenje dokumenata, materijal za njegov posao.

### Podešavanje

Idite na `Settings` → `Billable Expenses` i označite `Enabled`. Manager dodaje konto `Billable expenses`.

### Beleženje troška

Kada za taj trošak unosite isplatu, ulaznu fakturu ili potraživanje troškova, u redu kao konto izaberite `Billable expenses`, a zatim u polju `Customer` izaberite kupca.

U tom trenutku to nije vaš trošak. Iznos stoji u bilansu stanja kao iznos koji treba nadoknaditi.

Isto možete da uradite i u redu naloga za knjiženje. [Knjižno zaduženje](/purchases/debit-notes/) od dobavljača za trošak koji ste označili kao naplativ takođe ide na konto `Billable expenses` i na istog kupca. Prikazuje se kao negativan iznos koji treba preneti na kupca.

::: note Porez na trošak
- **Porez koji možete da odbijete** (PDV ili GST na vaše nabavke): u redu nabavke upotrebite poresku šifru kao i obično. Porez ide na vaš poreski konto, a naplativ postaje samo neto trošak.
- **Porez koji ne možete da odbijete**: ne koristite poresku šifru i unesite punu cenu. Porez je deo troška koji prenosite na kupca.
:::

### Fakturisanje

Trošak se pojavljuje u istoj koloni `Uninvoiced` na tabu `Customers`, zajedno sa naplativim vremenom. Kliknite na iznos, označite troškove i kliknite na `New Sales Invoice`.

::: accountant
Pri fakturisanju se red fakture knjiži na potražnu stranu konta `Billable expenses - invoiced` (prihod), a prvobitni trošak se prenosi sa konta imovine `Billable expenses` na konto `Billable expenses - cost` (trošak). Bilans uspeha tada u posebnim redovima prikazuje prefakturisani iznos i njegov trošak.
:::

Ako se na spisku nalazi negativan iznos iz knjižnog zaduženja, označite ga zajedno sa troškom na koji se odnosi. U suprotnom kupcu fakturišete pun trošak, a odobrenje dobavljača zadržavate za sebe.

### Marža i sniženje

Red fakture počinje od iznosa troška. Promenite cenu na fakturi ako dodajete maržu ili odlučite da deo troška snosite sami. Menja se samo iznos koji ide na konto `Billable expenses - invoiced`. Iznos koji se prenosi na konto `Billable expenses - cost` uvek je ono što ste platili, pa je razlika između ta dva konta vaš dobitak ili gubitak na prefakturisanim troškovima.

::: example
Platili ste 350 za materijal za kupca i fakturišete mu 400. Konto `Billable expenses - invoiced` pokazuje 400, konto `Billable expenses - cost` pokazuje 350, a dobitak je 50.
:::

### Trošak koji nećete nadoknaditi

| Kada | Šta da uradite |
|---|---|
| Pre fakturisanja | Izmenite isplatu ili ulaznu fakturu i u redu promenite konto `Billable expenses` u običan konto troškova. Iznos postaje vaš sopstveni trošak |
| Tokom fakturisanja | Snizite cenu ili u redu fakture unesite `Discount`. Popustom od 100% trošak poklanjate kupcu |
| Posle fakturisanja | [Knjižno odobrenje](/sales/credit-notes/) sa redom na kontu `Billable expenses - invoiced`. Ono smanjuje dug kupca, a trošak ostavlja kakav je bio. Sam konto `Billable expenses` ne možete izabrati na knjižnom odobrenju |

### Ručno unošenje troška na fakturu

Spisak `Uninvoiced` je siguran put. Ako prefakturisani iznos sami ukucate na fakturu, u redu kao konto izaberite `Billable expenses - invoiced`. Zatim recite Manageru kom trošku taj iznos pripada:

- **Trošak je već evidentiran.** Izmenite isplatu ili ulaznu fakturu. U redu sa kontom `Billable expenses` promenite polje `Invoice` sa `Uninvoiced` na tu izlaznu fakturu.
- **Trošak stiže kasnije.** Kada ga budete unosili, izaberite `Billable expenses`, kupca i tu izlaznu fakturu u polju `Invoice`.

::: warning
Ako ovo preskočite, trošak ostaje na kontu `Billable expenses` kao da tek treba da bude fakturisan. I imovina i dobitak su vam precenjeni sve dok ga ne povežete.
:::
