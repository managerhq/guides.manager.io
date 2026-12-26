---
title: "Biðreikningurinn"
description: "Hvað biðreikningurinn er, hvað setur fjárhæðir á hann og hvernig þú tæmir hann."
sourceHash: "a7119c5a9774"
---
`Suspense` er þar sem Manager setur fjárhæð þegar það veit ekki hvar hún á heima. Hann gerir þér kleift að vista ókláraða vinnu án þess að bókhaldið fari úr jafnvægi.

Hann birtist á flipanum `Summary`, undir `Equity`, aðeins þegar staða er á honum. **Í fullfrágengnu bókhaldi er engin lína fyrir biðreikning.**

Þú getur ekki stofnað, endurnefnt, fært eða eytt lyklinum `Suspense` og hann er ekki í lyklarammanum. Hvar sem spjald sýnir `Suspense` í gráu í auðum lykilreit fer fjárhæðin þangað þar til þú velur eitthvað.

## Hvað setur fjárhæðir á biðreikning

| Orsök | Hvernig þú lagar það |
|---|---|
| Lína á innborgun, greiðslu eða reikningi er hvorki með neitt í `Account` né `Item` | Opnaðu skjalið og veldu lykilinn |
| Innlesnar bankafærslur sem eru ekki enn flokkaðar | Flokkaðu þær: sjá [Lesa inn bankayfirlit](/banking/import-bank-statements/) |
| Lína notar safnlykil en undirlykilinn vantar, til dæmis `Accounts receivable` án viðskiptamanns eða `Fixed assets, at cost` án eignar | Veldu viðskiptamanninn, birginn, eignina, starfsmanninn eða annan undirlykil |
| Dagbókarfærsla þar sem debet og kredit eru ekki jöfn | Leiðréttu færsluna |
| Innborgun eða greiðsla þar sem hakað er við `Fixed total` og línurnar leggjast ekki saman í samtöluna | Lagaðu línurnar eða samtöluna |
| Innborgun eða greiðsla þar sem enginn bankareikningur er valinn | Veldu reikninginn |
| Utanbirgðavara sem enginn lykill er stilltur á | Stilltu lykilinn á vörunni undir `Settings` → `Non-inventory Items` |
| Launaliður sem enginn lykill er stilltur á | Stilltu lykilinn undir `Settings` → `Payslip Items` |
| Útgjaldakrafa þar sem ekkert er valið í `Paid by` | Opnaðu kröfuna og veldu hver greiddi |

## Tæma hann

1. Smelltu á stöðuna á `Suspense` á flipanum `Summary`.
2. Manager sýnir allar færslur sem mynda hana.
3. Opnaðu hverja þeirra með `Edit` og kláraðu hana.

Þegar sú síðasta er löguð hverfur línan.

::: warning Ekki tæma biðreikninginn með dagbókarfærslu
Dagbókarfærsla sem flytur stöðuna annað lætur línuna hverfa en skilur allar gölluðu færslurnar eftir eins og þær voru. Þá eru bæði efnahagsreikningurinn og rekstrarreikningurinn rangir og miklu erfiðara að finna vandamálin. Lagaðu færslurnar sjálfar.
:::

::: tip Margar í einu
Ef tugir færslna eru á biðreikningi af sömu ástæðu, til dæmis hundruð innlesinna bankalína, skaltu ekki laga þær eina í einu. Notaðu [bókunarreglur banka](/banking/bank-rules/) fyrir innlesnar línur eða `Batch Update` fyrir allt annað. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).
:::

## Á ég einhvern tíma að bóka á biðreikning viljandi?

Stundum, í stuttan tíma. Ef fé berst og þú veist ekki enn fyrir hvað það er, er betra að skrá það án lykils en að giska: það liggur þá á `Suspense` þar sem þú getur ekki gleymt því. Farðu til baka og lagaðu það þegar þú veist meira.

Ekki nota hann sem varanlegan stað fyrir neitt, og tæmdu hann áður en þú útbýrð skýrslur fyrir skattframtal eða fyrir bókarann þinn.
