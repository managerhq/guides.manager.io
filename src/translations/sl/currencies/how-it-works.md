---
title: "Kako deluje večvalutno poslovanje"
description: "Zamisli, na katerih temeljijo tuje valute v Managerju, in račun v evrih, s katerim lahko eksperimentirate."
sourceHash: "e65e509fb28f"
---
Če vedno poslujete samo v eni valuti, to poglavje preskočite. Če imate bančni račun v drugi valuti ali stranke oziroma dobavitelje, ki račune izdajajo in plačujejo v drugi valuti, berite naprej.

## Tri zamisli

### 1. Ena valuta poslovanja

Vaše poslovne knjige se vodijo v eni valuti, vaši **valuti poslovanja**. V njej so vsa poročila. Vsak znesek v drugi valuti se za poslovne knjige preračuna v valuto poslovanja.

### 2. Saldi, ki obstajajo v tuji valuti

Nekatere stvari imajo saldo, ki je v resnici v drugi valuti: na evrskem bančnem računu so evri, in stranka, ki ji račune izdajate v evrih, vam dolguje evre. Manager hrani **znesek v tuji valuti** in njegovo **vrednost v valuti poslovanja** drugega ob drugem.

V tuji valuti so lahko:

- bančni in gotovinski računi
- stranke
- dobavitelji
- zaposleni
- razčlenitveni konti

Vse drugo je vedno v valuti poslovanja: vaši konti prihodkov in stroškov, zaloge, opredmetena sredstva, kapitalski računi in drugi konti bilance stanja.

### 3. Menjalni tečaji se spreminjajo, zato se spreminjajo vrednosti

Evro, ki vam ga nekdo dolguje, je vsak dan vreden drugačno število dolarjev. Zato:

- Ko se transakcija zgodi, se preračuna po **tečaju tistega dne** in njena vrednost v valuti poslovanja je s tem določena.
- Ko pogledate poročilo, je vsak še odprt saldo v tuji valuti prikazan po **zadnjem tečaju na datum poročila ali pred njim**.
- Razlika je **tečajni dobiček ali izguba**.

Manager to prevrednotenje opravi sam, vsakič ko odprete poročilo. Nikoli ga ne knjižite sami.

## Preizkusite

Vaše poslovne knjige so v ameriških dolarjih. Stranki izdate račun za 1,000 evrov. Primer se začne z dvema menjalnima tečajema: na dan, ko izdate račun, in na dan, ko prejmete plačilo. Premikajte ju.

Nato z gumbom »+ Dodaj« na vrhu primera dodajte poročilo ob koncu meseca vmes, za tem pa še račun, ki ostane neplačan.

<div data-widget="currency"></div>

Kaj lahko preizkusite:

- Tečaja nastavite na enako vrednost. Ni ne dobička ne izgube.
- Zvišajte tečaj ob plačilu. Evri se spremenijo v več dolarjev, kot ste jih evidentirali kot prodajo: dobiček.
- Ko je dodano poročilo ob koncu meseca, zvišajte tečaj ob koncu januarja. Dolg je vreden več dolarjev: v januarju se pojavi dobiček, čeprav ni bilo še nič plačano. To je **nerealiziran** dobiček.
- Znova spremenite tečaj ob plačilu. Ko stranka plača, je dobiček določen s tem, kar je dejansko prispelo. To je **realiziran** dobiček.
- Ko je dodan neplačani račun, odstranite kljukico pri `The customer pays in February`. Dolg ostane odprt in se še naprej prevrednoti.

## Isti primer v številkah

| Datum | Dogodek | Tečaj (1 EUR =) | V poslovnih knjigah |
|---|---|--:|---|
| 10. jan. | Račun za 1,000 EUR | 1.10 USD | Terjatev in prodaja v višini 1,100 USD |
| 31. jan. | Konec meseca | 1.12 USD | Terjatev prikazana v višini 1,120 USD. Januarski dobiček: 20 |
| 15. feb. | Stranka plača; vaša banka znesek zamenja v 1,150 USD | 1.15 USD | Banka se poveča za 1,150 USD. Terjatev je zaprta. Februarski dobiček: 30 |

Skupni dobiček: 50, kar je 1,150 prejetih manj 1,100, evidentiranih kot prodaja.

## Kdo določi valuto dokumenta

Na večini dokumentov valute ne izbirate. Izhaja iz tega, za koga ali za kaj je dokument.

| Dokument | Njegova valuta je valuta |
|---|---|
| Prodajna ponudba, naročilo, izdani račun; dobropis | Stranke |
| Ponudba za nakup, naročilnica, prejeti račun; bremepis | Dobavitelja |
| Prejem, plačilo | Bančnega ali gotovinskega računa |
| Plačilna lista | Zaposlenega |
| Temeljnica, zahtevek za povračilo stroškov (v Managerju »plačani izdatek«) | Izberete jo na obrazcu |

Če želite torej nekomu izdati račun v evrih, ga ustvarite kot stranko v evrih.

## Kam gredo dobički in izgube

Na en konto v izkazu poslovnega izida: `Foreign exchange gains (losses)`. Manager ga doda, ko ustvarite prvo tujo valuto.

## Kaj morate storiti

1. Nastavite valuto poslovanja in dodajte tuje valute. Glejte [Nastavitev valut](/currencies/setup/).
2. Redno vnašajte menjalne tečaje: vsaj ob koncu vsakega meseca in ob koncu leta.
3. Bančnim računom, strankam in dobaviteljem določite njihovo valuto.
4. Transakcije vnašajte kot običajno. Glejte [Transakcije v tuji valuti](/currencies/transactions/).

Razumevanje zneskov dobičkov in izgub je opisano v vodniku [Tečajni dobički in izgube](/currencies/gains-and-losses/).
