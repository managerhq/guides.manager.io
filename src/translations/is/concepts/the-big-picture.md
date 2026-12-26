---
title: "Bókhald á tíu mínútum"
navTitle: "Bókhald á tíu mínútum"
description: "Öll hugmyndin að baki bókhaldi á einni síðu, fyrir þá sem hafa aldrei lært það. Með litlu bakaríi sem þú getur rekið á eigin spýtur."
sourceHash: "d15c51860822"
---
Þú þarft ekki að vera bókari til að nota Manager. Þú þarft hins vegar að hafa grófa mynd af því hvað tölurnar á skjánum þýða, því Manager sýnir þér þær frá fyrsta degi. Þessi síða gefur þér þá mynd.

## Hverju bókhald svarar

Bókhald svarar tveimur spurningum:

1. **Hvar stendur fyrirtækið núna?** Hvað á það og hverjir eiga kröfu á það?
2. **Hvernig gekk því á tilteknu tímabili?** Aflaði það meira en það eyddi?

Hvor spurning á sína skýrslu. Sú fyrri er **efnahagsreikningurinn**. Sú síðari er **rekstrarreikningurinn**. Í Manager eru báðar á fyrsta skjánum sem þú sérð, flipanum `Summary`, hlið við hlið.

## Fimm tegundir lykla

Allt sem þú skráir er flokkað á **bókhaldslykla**, sem hér eru kallaðir lyklar. Lykill er einfaldlega hrúga með nafni, eins og „peningar í banka“ eða „leiga“. Hver lykill tilheyrir einni af fimm tegundum:

| Tegund | Hvað hún geymir | Dæmi | Skýrsla |
|---|---|---|---|
| **Eignir** | Það sem fyrirtækið á | Peningar í banka, peningar sem viðskiptamenn skulda þér, birgðir, búnaður | Efnahagsreikningur |
| **Skuldir** | Það sem fyrirtækið skuldar öðrum | Ógreiddir reikningar frá birgjum, lán, skattur sem innheimtur er fyrir ríkið | Efnahagsreikningur |
| **Eigið fé** | Það sem eftir stendur handa eigendunum | Fé sem eigendurnir lögðu inn, að viðbættum hagnaði sem haldið er eftir í fyrirtækinu | Efnahagsreikningur |
| **Tekjur** | Það sem fyrirtækið aflaði | Sala, vaxtatekjur | Rekstrarreikningur |
| **Gjöld** | Það sem fyrirtækið notaði til að afla teknanna | Leiga, laun, kostnaðarverð seldra vara | Rekstrarreikningur |

## Eina reglan

Allt sem fyrirtækið á kom einhvers staðar frá. Annaðhvort lánaði einhver það, eigendurnir lögðu það til eða fyrirtækið aflaði þess. Þess vegna gildir þetta alltaf:

**Eignir = Skuldir + Eigið fé**

Þessi setning kallast bókhaldsjafnan. Hún er ástæðan fyrir því að efnahagsreikningur „stemmir“. Þú þarft ekki að sjá til þess að hún gildi: ef hver atburður er rétt skráður getur hún ekki verið röng.

Hagnaðurinn tilheyrir eigendunum, svo **hagnaður er hluti af eigin fé**. Þegar fyrirtækið aflar 100 vaxa eignir þess um 100 og eigið fé sömuleiðis. Þetta er tengingin milli skýrslnanna tveggja.

## Hver atburður snertir tvo lykla

Þar sem jafnan verður alltaf að gilda getur ekkert breyst á aðeins einum stað. Ef peningar berast í bankann er alltaf ástæða fyrir því: viðskiptamaður greiddi, lán barst, eigandinn lagði inn fé. Það að skrá báðar hliðar hvers atburðar kallast **tvíhliða bókhald**.

Hliðarnar tvær bera skrýtin nöfn, **debet** og **kredit**. Líttu á þær í bili sem „vinstri hlið“ og „hægri hlið“. Næstu leiðbeiningar, [Debet og kredit](/concepts/debits-and-credits/), útskýra þær almennilega.

## Prófaðu: rektu bakarí

Smelltu á atburðina hér að neðan í hvaða röð sem er. Fylgstu með tvennu: færslunni sem er skráð og súlunum tveimur sem eru alltaf jafnlangar.

Dæmið byrjar smátt, með fimm atburðum. Þegar þú hefur áttað þig á því skaltu nota hnappinn „+ Bæta við“ efst í því til að fá inn skýrslurnar tvær, síðan sölu í reikning og lántöku og loks birgðir.

<div data-widget="ledger"></div>

Hlutir sem vert er að prófa:

Í einföldu útgáfunni:

- Smelltu á `Owner puts in 10,000`. Handbært fé er 10,000 og einskis var aflað. **Peningar sem koma inn eru ekki það sama og tekjur.**
- Smelltu á `Buy an oven for 3,000`. Súlurnar breyta ekki um lengd. **Kaup á einhverju sem endist eru ekki gjöld.** Þau skipta einni eign út fyrir aðra.
- Smelltu á `Sell 400 of bread for cash` og síðan á `Pay 600 rent`. Tekjur láta hlið eigendanna vaxa, gjöld láta hana minnka.

Þegar þú hefur bætt skýrslunum tveimur við skaltu endurtaka þessa smelli og fylgjast með á hvorri skýrslunni hver atburður lendir.

Þegar þú hefur bætt við reikningsviðskiptum og lánum:

- Smelltu á `Borrow 5,000 from the bank`. Handbært fé eykst en hagnaður ekki. Lántaka er ekki heldur tekjur.
- Smelltu á `Invoice a café 1,200 for cakes`. Hagnaður eykst þótt engir peningar hafi borist. **Þú aflar tekna þegar salan fer fram, ekki þegar þú færð greitt.**
- Smelltu á `The café pays 1,200`. Handbært fé eykst. Hagnaður breytist ekki.
- Smelltu á `Owner takes out 500`. Handbært fé minnkar. Hagnaður breytist ekki. **Peningar sem eigandinn tekur út eru ekki gjöld.**

Þegar þú hefur bætt við birgðum:

- Smelltu á `Buy 800 of flour on credit`. Engin gjöld enn: hveitið er eign í hillunni hjá þér.
- Smelltu á `Invoice a café 1,200 for cakes`. Í þetta sinn færir salan líka hráefni fyrir 500 úr hillunni yfir á gjöld, svo hagnaður eykst um 700 en ekki 1,200.

::: manager Svona lítur þetta út í Manager
Þú slærð aldrei inn færslur eins og þessar hér að ofan. Þú fyllir út innborgun, greiðslu, sölureikning eða innkaupareikning og Manager býr til færsluna. `Cash & cash equivalents`, `Accounts receivable` og `Accounts payable` hjá bakaríinu eru lyklar sem Manager stofnar fyrir þig. Sjá [Svona færir Manager bókhaldið fyrir þig](/concepts/documents-not-journals/).
:::

## Sama dæmið í töflu

Ef þú vilt frekar lesa en smella er hér ein leið í gegnum mánuðinn hjá bakaríinu.

| Atburður | Eignir | Skuldir | Eigið fé | Hagnaður til þessa |
|---|--:|--:|--:|--:|
| Eigandinn leggur inn 10,000 | 10,000 | 0 | 10,000 | 0 |
| 5,000 tekin að láni í bankanum | 15,000 | 5,000 | 10,000 | 0 |
| Ofn keyptur á 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Hveiti keypt í reikning fyrir 800 | 15,800 | 5,800 | 10,000 | 0 |
| Reikningur á kaffihús upp á 1,200 (kökurnar kostuðu 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kaffihúsið greiðir 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| 600 greiddar í leigu | 15,900 | 5,800 | 10,100 | 100 |

Í hverri línu eru eignir jafnar skuldum að viðbættu eigin fé.

## Það sem þú þarft að muna

- **Efnahagsreikningurinn** er ljósmynd tekin á einum degi. **Rekstrarreikningurinn** er kvikmynd af tímabili.
- Eignir = Skuldir + Eigið fé, alltaf.
- Hagnaður er sá vöxtur eigin fjár sem fyrirtækið aflaði sjálft.
- Handbært fé og hagnaður eru sitt hvað. [Hagnaður er ekki það sama og handbært fé](/concepts/profit-vs-cash/) útskýrir hvers vegna.
