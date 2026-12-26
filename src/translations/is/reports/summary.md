---
title: "Flipinn Samantekt"
description: "Hvernig þú lest fyrsta skjá hvers fyrirtækis, stillir tímabilið sem hann nær yfir og notar hann til að finna vandamál."
sourceHash: "8e867a6b164a"
---
`Summary` er fyrsti flipi hvers fyrirtækis. Hann sýnir tvö helstu fjárhagsyfirlitin þín hlið við hlið, alltaf uppfærð:

| Vinstra megin: `Balance Sheet` | Hægra megin: `Profit and Loss Statement` |
|---|---|
| Það sem reksturinn á og skuldar | Það sem hann aflaði og eyddi |
| `Assets`, `Liabilities`, `Equity` | Tekjur, gjöld (á skjánum „Útgjöld“), `Net profit (loss)` |
| Staða á tilteknum degi | Samtala yfir tímabil |

Lyklarnir og röð þeirra koma úr [lyklarammanum](/accountants/chart-of-accounts/) þínum.

## Að lesa hann

Byrjaðu á fimm tölum.

| Skoðaðu | Það segir þér |
|---|---|
| `Net profit (loss)` | Hvort reksturinn skilaði hagnaði eða tapi á tímabilinu |
| `Cash & cash equivalents` | Hve mikla peninga þú átt |
| `Accounts receivable` | Hve mikið viðskiptamenn skulda þér |
| `Accounts payable` | Hve mikið þú skuldar birgjum |
| Samtals `Equity` | Það sem eftir stæði handa eigendunum ef allt væri selt og hver skuld greidd á bókfærðu verði |

Tvennt sem sýnir að bókhaldið er í lagi:

- Eignir = Skuldir + Eigið fé. Þetta gildir alltaf í Manager.
- Engin lína heitir `Suspense`. Ef slík lína er til er eitthvað ófrágengið: sjá [Biðreikningurinn](/accountants/suspense/).

Ef orðin eru þér ný skaltu lesa [Bókhald á tíu mínútum](/concepts/the-big-picture/).

## Hver tala er tengill

Smelltu á hvaða stöðu sem er til að sjá úr hverju hún er samsett.

- `Accounts receivable` → listi yfir viðskiptamenn með stöðu → reikningar og greiðslur eins viðskiptamanns → skjalið.
- Gjaldalykill → allar færslur sem eru bókaðar á hann.
- `Retained earnings` → tekju- og gjaldabókanirnar á bak við hann.

Hnappurinn `Transactions` sýnir allar bókanir í fyrirtækinu.

## Að stilla tímabilið

Nýtt fyrirtæki sýnir allt sem hefur nokkurn tíma verið skráð. Það er í lagi fyrsta árið. Eftir það myndi rekstrarhliðin sýna öll árin samanlögð, og því stillir þú tímabil.

1. Smelltu á `Edit`, við hliðina á titlinum, á flipanum `Summary`.
2. Hakaðu við `Show balances for specified period`.
3. Fylltu út `From`: fyrsta dag yfirstandandi reikningsárs.
4. Láttu `To` standa á deginum í dag eða veldu dagsetningu. Með deginum í dag er skjárinn alltaf uppfærður og færslum sem eru dagsettar fram í tímann er sleppt þar til dagur þeirra rennur upp.
5. Smelltu á `Update`.

Efnahagsreikningurinn er þá sýndur miðað við dagsetninguna í `To` og rekstrarreikningurinn nær yfir tímabilið frá `From` til `To`.

Í byrjun hvers reikningsárs kemur þú hingað aftur og færir dagsetninguna í `From` fram. Meira þarf ekki til að byrja nýtt ár í Manager: sjá [Áramót](/accountants/year-end/).

::: tip Fluttir þú úr öðru kerfi?
Ef þú skráðir gamla ógreidda reikninga sem eru dagsettir fyrir upphafsdaginn þinn skaltu stilla tímabilið strax. Annars eru tekjurnar af þessum gömlu reikningum taldar með í hagnaðinum sem er sýndur.
:::

## Aðrir valkostir á spjaldinu Breyta

| Valkostur | Hvað hann gerir |
|---|---|
| `Show balances on cash basis` | Sleppir ógreiddum reikningum, þannig að tekjur og gjöld teljast þegar greitt er. Aðeins til birtingar. Sjá [Hagnaður er ekki það sama og handbært fé](/concepts/profit-vs-cash/) |
| `Show account codes` | Sýnir númer hvers lykils við hliðina á heiti hans |
| `Exclude zero balances` | Felur lykla sem ekkert er á |
| `Groups to collapse` | Sýnir valda flokka sem eina línu hvern, svo skjárinn verði styttri |

## Óráðstafað eigið fé og hagnaður

`Retained earnings` vinstra megin inniheldur þegar það sem `Net profit (loss)` sýnir hægra megin. Hagnaður tilheyrir eigendunum og er því hluti af eigin fé frá þeirri stundu sem hans er aflað. Í Manager er ekkert skref sem „flytur“ hann við áramót.

## Samantekt er ekki skýrsla sem þú sendir

Hún er vinnuskjár. Ef þú þarft yfirlit til að prenta, senda í tölvupósti eða afhenda banka skaltu nota flipann `Reports`: sjá [Reikningsskil](/reports/financial-statements/).

## Að fela tölur

Tvö lítil tákn efst á vinnusvæðinu koma sér vel þegar einhver horfir yfir öxlina á þér eða þú ert að deila skjánum: annað dregur flipalistann saman, hitt felur fjárhæðir.
