---
title: "Računovodstvo v desetih minutah"
navTitle: "Računovodstvo v desetih minutah"
description: "Celotna zamisel knjigovodstva na eni strani, za ljudi, ki se ga niso nikoli učili. Z majhno pekarno, ki jo lahko vodite sami."
sourceHash: "d15c51860822"
---
Za uporabo Managerja vam ni treba biti računovodja. Potrebujete pa grobo predstavo o tem, kaj pomenijo številke na zaslonu, saj vam jih Manager kaže od prvega dne. Ta stran vam to predstavo da.

## Na kaj odgovarja knjigovodstvo

Vodenje poslovnih knjig odgovarja na dve vprašanji:

1. **Kje je podjetje ta trenutek?** Kaj ima in kdo ima do tega pravico?
2. **Kako je poslovalo v nekem obdobju?** Ali je zaslužilo več, kot je porabilo?

Vsako vprašanje ima svoje poročilo. Prvo je **bilanca stanja**. Drugo je **izkaz poslovnega izida**. V Managerju sta obe na prvem zaslonu, ki ga vidite, na zavihku `Summary`, drugo ob drugem.

## Pet vrst kontov

Vse, kar vnesete, se razvrsti na **konte**. Konto je preprosto poimenovan kupček, na primer »denar na banki« ali »najemnina«. Vsak konto spada v eno od petih vrst:

| Vrsta | Kaj vsebuje | Primeri | Poročilo |
|---|---|---|---|
| **Sredstva** | Kar podjetje ima | Denar na banki, denar, ki vam ga dolgujejo stranke, zaloge, oprema | Bilanca stanja |
| **Obveznosti** | Kar podjetje dolguje drugim | Neplačani računi dobaviteljev, posojila, davek, pobran za državo | Bilanca stanja |
| **Kapital** | Kar ostane lastnikom | Denar, ki so ga vložili lastniki, in dobiček, zadržan v podjetju | Bilanca stanja |
| **Prihodki** | Kar je podjetje zaslužilo | Prodaja, prejete obresti | Izkaz poslovnega izida |
| **Stroški** (odhodki) | Kar je podjetje porabilo, da je to zaslužilo | Najemnina, plače, nabavna vrednost prodanega blaga | Izkaz poslovnega izida |

## Edino pravilo

Vse, kar podjetje ima, je od nekod prišlo. Ali je to nekdo posodil, ali so to zagotovili lastniki, ali pa je podjetje to zaslužilo. Zato vedno velja:

**Sredstva = Obveznosti + Kapital**

Ta stavek se imenuje računovodska enačba. Zaradi nje je bilanca stanja »uravnotežena«. Ni vam treba skrbeti, da bi držala: če je vsak dogodek pravilno zabeležen, ne more biti napačna.

Dobiček pripada lastnikom, zato je **dobiček del kapitala**. Ko podjetje zasluži 100, se njegova sredstva povečajo za 100 in prav toliko kapital. To je vez med obema poročiloma.

## Vsak dogodek se dotakne dveh kontov

Ker mora enačba vedno držati, se nič ne more spremeniti samo na enem mestu. Če na banko pride denar, za to vedno obstaja razlog: stranka je plačala, prišlo je posojilo, lastnik je vložil sredstva. Beleženje obeh strani vsakega dogodka se imenuje **dvostavno knjigovodstvo**.

Strani imata nenavadni imeni, **breme** in **dobro**. Za zdaj ju imejte za »levo stran« in »desno stran«. Naslednji vodnik, [Breme in dobro](/concepts/debits-and-credits/), ju razloži podrobno.

## Preizkusite: vodite pekarno

Klikajte spodnje dogodke v poljubnem vrstnem redu. Opazujte dvoje: knjižbo, ki se zabeleži, in stolpca, ki ostaneta vedno enako dolga.

Primer se začne preprosto, s petimi dogodki. Ko vam je to jasno, z gumbom »+ Dodaj« na vrhu primera dodajte obe poročili, nato prodajo z odlogom plačila in posojila, nato zaloge.

<div data-widget="ledger"></div>

Kaj je vredno preizkusiti:

V preprosti različici:

- Kliknite `Owner puts in 10,000`. Denarja je 10,000, zasluženo pa ni bilo nič. **Denar, ki pride, ni isto kot prihodek.**
- Kliknite `Buy an oven for 3,000`. Stolpca ne spremenita dolžine. **Nakup nečesa, kar traja, ni strošek.** Eno sredstvo se zamenja za drugo.
- Kliknite `Sell 400 of bread for cash`, nato `Pay 600 rent`. Prihodek stran lastnikov poveča, strošek jo zmanjša.

Ko dodate obe poročili, te klike ponovite in opazujte, v katerem poročilu pristane posamezen dogodek.

Ko dodate prodajo z odlogom plačila in posojila:

- Kliknite `Borrow 5,000 from the bank`. Denar se poveča, dobiček pa ne. Tudi izposojeni denar ni prihodek.
- Kliknite `Invoice a café 1,200 for cakes`. Dobiček se poveča, čeprav denar še ni prišel. **Prihodek zaslužite, ko prodate, ne ko dobite plačilo.**
- Kliknite `The café pays 1,200`. Denar se poveča. Dobiček se ne spremeni.
- Kliknite `Owner takes out 500`. Denar se zmanjša. Dobiček se ne spremeni. **Denar, ki ga dvigne lastnik, ni strošek.**

Ko dodate zaloge:

- Kliknite `Buy 800 of flour on credit`. Stroška še ni: moka je sredstvo na vaši polici.
- Kliknite `Invoice a café 1,200 for cakes`. Tokrat prodaja prenese tudi 500 sestavin s police med stroške, zato se dobiček poveča za 700 in ne za 1,200.

::: manager Kako je to videti v Managerju
Knjižb, kakršne so zgornje, nikoli ne vpisujete. Izpolnite prejem, plačilo, izdani račun ali prejeti račun, Manager pa naredi knjižbo. Pekarnini konti `Cash & cash equivalents`, `Accounts receivable` in `Accounts payable` so konti, ki jih Manager ustvari namesto vas. Glejte [Kako Manager vodi knjige namesto vas](/concepts/documents-not-journals/).
:::

## Isti primer v preglednici

Če raje berete kot klikate, je tukaj ena od poti skozi pekarnin mesec.

| Dogodek | Sredstva | Obveznosti | Kapital | Dosedanji dobiček |
|---|--:|--:|--:|--:|
| Lastnik vloži 10,000 | 10,000 | 0 | 10,000 | 0 |
| Posojilo 5,000 pri banki | 15,000 | 5,000 | 10,000 | 0 |
| Nakup peči za 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Nakup moke za 800 z odlogom plačila | 15,800 | 5,800 | 10,000 | 0 |
| Račun kavarni za 1,200 (torte so stale 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kavarna plača 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Plačilo najemnine 600 | 15,900 | 5,800 | 10,100 | 100 |

V vsaki vrstici so sredstva enaka obveznostim in kapitalu skupaj.

## Kaj si velja zapomniti

- **Bilanca stanja** je fotografija na določen datum. **Izkaz poslovnega izida** je film nekega obdobja.
- Sredstva = Obveznosti + Kapital, vedno.
- Dobiček je povečanje kapitala, ki ga je podjetje zaslužilo samo.
- Denar in dobiček sta različni stvari. Zakaj, pojasni vodnik [Dobiček ni denar](/concepts/profit-vs-cash/).
