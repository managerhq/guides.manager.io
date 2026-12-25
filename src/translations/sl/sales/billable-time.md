---
title: "Zaračunljiv delovni čas in plačljivi stroški"
navTitle: "Zaračunljiv čas in stroški"
description: "Opravljene ure in stroške, plačane v imenu stranke, beležite sproti in jih pozneje zaračunajte v enem koraku."
sourceHash: "ae06c467bf8b"
---
Če zaračunavate po urah ali za stranko plačujete stroške in ji jih nato zaračunate, potrebujete mesto, kjer se ti zneski zbirajo, dokler ne izdate računa. Manager ima za vsako od obojega svoje mesto.

## Zaračunljiv delovni čas

### Nastavitev

Zavihek `Billable Time` vklopite z gumbom `Customize`. Če ima stranka običajno urno postavko, jo vnesite pri stranki v `Autofill` → `Billable Time` → `Hourly rate`.

### Beleženje časa

Odprite zavihek `Billable Time` in kliknite `New Billable Time`.

| Polje | Kaj vnesete |
|---|---|
| `Date` | Dan, ko je bilo delo opravljeno |
| `Customer` | Za koga je bilo opravljeno |
| `Description` | Kaj je bilo narejeno. To postane besedilo v vrstici računa |
| `Hourly rate` | Izpolni se iz podatkov o stranki |
| `Hours`, `Minutes` | Porabljeni čas |
| `Status` | Na začetku je `Uninvoiced`. Pustite ga pri miru: ob izdaji računa se spremeni sam |

Zaračunljiv delovni čas je evidenca dela, ki ga boste zaračunali. Ni ura za evidentiranje delovnega časa: nima časa začetka in konca in se ne prenaša na plačilne liste.

Če želite zabeležiti, kdo je delo opravil ali za kakšno vrsto dela je šlo, zaračunljivemu delovnemu času dodajte [nastavljiva polja](/customize/custom-fields/), na primer ime zaposlenega ali seznam vrst storitev. Prikažejo se lahko kot stolpci na zavihku, kjer lahko po njih iščete in razvrščate.

### Izdaja računa

1. Odprite zavihek `Customers`. Stolpec `Uninvoiced` za vsako stranko prikaže vrednost časa, ki še ni zaračunan.
2. Kliknite znesek. Manager izpiše vnose.
3. Označite tiste, ki jih želite zaračunati, in kliknite `New Sales Invoice`.

Manager ustvari račun z eno vrstico za vsak vnos in tem vnosom spremeni status v `Invoiced`. Pri vsakem vnosu je zdaj prikazan račun, na katerem je.

Račun je navaden račun. Preden ga pošljete, kliknite `Edit`, če želite dodati druge vrstice, spremeniti ceno ali dati popust. Začnite s seznamom `Uninvoiced` in druge vrstice dodajte pozneje: na računu ni gumba, s katerim bi vanj prenesli čas.

### Če zaračunate manj, kot ste zabeležili

| Kdaj | Kaj naredite |
|---|---|
| Pred izdajo računa, ne boste ga nikoli zaračunali | Uredite vnos in polje `Status` nastavite na `Written-off` |
| Pred izdajo računa, zaračunali boste del | Uredite vnos in zmanjšajte čas ali postavko |
| Med izdajo računa | Uredite novi račun in znižajte ceno ali v vrstici vnesite `Discount` |
| Po izdaji računa | [Dobropis](/sales/credit-notes/) z vrstico na konto `Billable time - invoiced` in izbranim računom. Če stranka preprosto ne more plačati, dolg raje odpišite: glejte [Temeljnice](/accountants/journal-entries/) |

### Statusi

| Status | Pomen |
|---|---|
| `Uninvoiced` | Zabeleženo in čaka na zaračunanje |
| `Invoiced` | Na izdanem računu |
| `Written-off` | Ne bo zaračunano. Uredite vnos, nastavite status in datum, ko ste zaračunanje opustili |

### Kaj naredi v vaših knjigah

::: accountant
Zaračunljiv delovni čas se pripozna kot prihodek, ko je delo opravljeno, ne ko je zaračunano.

Ko zabeležite vnos v znesku 300:

| Konto | V breme | V dobro |
|---|--:|--:|
| Zaračunljiv delovni čas (sredstvo) | 300.00 | |
| Zaračunljiv delovni čas - spremembe (prihodki) | | 300.00 |

Ko ga zaračunate, se ta knjižba na datum računa stornira, vrstica računa pa se knjiži v dobro konta `Billable time - invoiced`:

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov | 300.00 | |
| Delovne ure - zaračunane (prihodki) | | 300.00 |
| Zaračunljiv delovni čas - spremembe (prihodki) | 300.00 | |
| Zaračunljiv delovni čas (sredstvo) | | 300.00 |

Čisti prihodek obeh korakov skupaj je 300 in je pripoznan takrat, ko je bilo delo opravljeno. Postavka `Billable time` v bilanci stanja je vaše opravljeno, a še nezaračunano delo. Odpis stornira prvo knjižbo na datum odpisa.

Če na računu spremenite ceno, se spremeni samo vrstica `Billable time - invoiced`. Storno je vedno v zabeleženem znesku 300. Če čas zaračunate po 250, prihodek na koncu znaša 250: prej pripoznanih 300, minus 300 storna, plus 250 zaračunanega.
:::

Preprosto povedano: nezaračunan čas je na zavihku `Summary` prikazan kot sredstvo in že šteje kot prihodek.

Poročilo `Reports` → `Billable Time Summary` prikaže seštevke po strankah.

## Plačljivi stroški

Plačljivi strošek je strošek, ki ga plačate za stranko in ji ga boste zaračunali naprej: kurirska dostava, taksa za vlogo, material za njen posel.

### Nastavitev

Pojdite na `Settings` → `Billable Expenses` in označite `Enabled`. Manager doda konto `Billable expenses`.

### Vnos stroška

Ko za ta strošek vnesete plačilo, prejeti račun ali zahtevek za povračilo stroškov (v Managerju »plačani izdatek«), v vrstici za konto izberite `Billable expenses` in nato v polju `Customer` izberite stranko.

Ta znesek v tem trenutku ni vaš strošek. V bilanci stanja je izkazan kot znesek, ki ga boste dobili povrnjenega.

Enako lahko naredite v vrstici temeljnice. Tudi [bremepis](/purchases/debit-notes/) dobavitelja za strošek, ki ste ga označili kot plačljivega, knjižite na `Billable expenses` in isto stranko. Prikaže se kot negativen znesek, ki ga prenesete na stranko.

::: note Davek od stroška
- **Davek, ki ga lahko uveljavljate kot odbitek** (DDV ali GST od vaših nabav): v vrstici nabave uporabite davčno kodo kot običajno. Davek gre na vaš davčni konto, plačljiv pa postane samo neto strošek.
- **Davek, ki ga ne morete uveljavljati kot odbitek**: ne izberite davčne kode in vnesite polno ceno. Davek je del stroška, ki ga prenesete na stranko.
:::

### Izdaja računa

Strošek se prikaže v istem stolpcu `Uninvoiced` na zavihku `Customers`, skupaj z zaračunljivim delovnim časom. Kliknite znesek, označite stroške in kliknite `New Sales Invoice`.

::: accountant
Ob izdaji računa se vrstica računa knjiži v dobro konta `Billable expenses - invoiced` (prihodki), prvotni strošek pa se s konta sredstev `Billable expenses` prenese na konto `Billable expenses - cost` (stroški). Izkaz poslovnega izida tako prikaže zaračunani znesek in njegov strošek v ločenih vrsticah.
:::

Če je na seznamu negativen znesek iz bremepisa, ga označite skupaj s stroškom, na katerega se nanaša. Sicer stranki zaračunate celoten strošek, dobaviteljevo dobroimetje pa obdržite.

### Pribitek in znižanje

Vrstica računa se začne z zneskom stroška. Ceno na računu spremenite, če dodate maržo ali se odločite, da boste del stroška krili sami. Spremeni se samo znesek, ki gre na konto `Billable expenses - invoiced`. Znesek, prenesen na konto `Billable expenses - cost`, je vedno to, kar ste plačali, zato je razlika med kontoma vaš dobiček ali izguba pri zaračunavanju stroškov naprej.

::: example
Za material za stranko ste plačali 350 in ji ga zaračunate po 400. Konto `Billable expenses - invoiced` prikaže 400, konto `Billable expenses - cost` prikaže 350, dobiček pa je 50.
:::

### Strošek, ki ga ne boste dobili povrnjenega

| Kdaj | Kaj naredite |
|---|---|
| Pred izdajo računa | Uredite plačilo ali prejeti račun in konto v vrstici spremenite iz `Billable expenses` v običajen konto stroškov. Znesek postane vaš lastni strošek |
| Med izdajo računa | Znižajte ceno ali v vrstici računa vnesite `Discount`. S 100-odstotnim popustom strošek podarite |
| Po izdaji računa | [Dobropis](/sales/credit-notes/) z vrstico na konto `Billable expenses - invoiced`. To zmanjša dolg stranke, strošek pa pusti, kot je bil. Samega konta `Billable expenses` na dobropisu ne morete izbrati |

### Ročni vnos stroška na račun

Varna pot je seznam `Uninvoiced`. Če zaračunani strošek na račun vtipkate sami, v vrstici za konto izberite `Billable expenses - invoiced`. Nato Managerju povejte, h kateremu strošku spada:

- **Strošek je bil že vnesen.** Uredite plačilo ali prejeti račun. V vrstici `Billable expenses` spremenite polje `Invoice` iz `Uninvoiced` v ta izdani račun.
- **Strošek pride pozneje.** Ko ga vnesete, izberite `Billable expenses`, stranko in v polju `Invoice` ta izdani račun.

::: warning
Če to izpustite, strošek ostane na kontu `Billable expenses`, kot da bi ga bilo treba še zaračunati. Vaša sredstva in vaš dobiček so precenjeni, dokler ga ne povežete.
:::
