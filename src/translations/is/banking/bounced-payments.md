---
title: "Endursendar og bakfærðar greiðslur"
description: "Hvað á að gera þegar ávísun viðskiptamanns er endursend ógreidd eða bankinn tekur til baka innlögn sem þú hafðir þegar skráð."
navTitle: "Endursendar greiðslur"
sourceHash: "15e4fd83a520"
---
Þú skráðir innborgun frá viðskiptamanni. Síðan er ávísunin endursend ógreidd, eða bankinn bakfærir innlögnina. Viðskiptamaðurinn skuldar þér enn og bókhaldið þitt verður að sýna það.

Hverja af þremur lausnum þú notar ræðst af einni spurningu: **birtust peningarnir nokkurn tíma á bankayfirlitinu þínu?**

| Hvað gerðist í bankanum | Hvað á að gera í Manager |
|---|---|
| Ekkert enn. Ávísunin verður lögð fram aftur | Láttu innborgunina vera í bið |
| Ekkert. Ávísunin er verðlaus og komst aldrei á yfirlitið þitt | Eyddu innborguninni |
| Innlögnin birtist á yfirlitinu og var síðan tekin til baka | Skráðu bakfærsluna sem greiðslu |

## Láttu hana vera í bið

Notaðu þetta þegar vandinn er tímabundinn og bankinn mun taka við ávísuninni aftur.

Breyttu innborguninni, stilltu `Cleared` á `On a later date` og hafðu dagsetninguna auða. Innborgunin er nú `Pending`. Þegar ávísunin gengur loks í gegn skráirðu dagsetninguna.

Þetta virkar aðeins fyrir bankareikning þar sem hakað er við `Can have pending transactions`. Sjá [Banka- og reiðufjárreikningar](/banking/bank-accounts/).

## Eyddu innborguninni

Ávísun sem aldrei var innleyst jafngildir því að engin greiðsla hafi borist. Ef hún birtist aldrei á bankayfirlitinu þínu skaltu eyða innborguninni. Reikningurinn verður aftur ógreiddur.

::: warning Ekki fyrir staðgreiðslusölu
Ef innborgunin var staðgreiðslusala, án sölureiknings að baki, er innborgunin eina skráningin á sölunni og á þeim birgðum sem fóru út. Ef þú eyðir henni eyðirðu sölunni. Bakfærðu hana frekar, eins og lýst er hér að neðan.
:::

## Skráðu bakfærsluna

Ef bankinn skráði innlögnina og tók hana síðan til baka sýnir yfirlitið þitt tvær línur: peninga inn og peninga út. Bókhaldið þitt þarf báðar, annars [stemmir](/banking/reconciliation/) reikningurinn ekki.

Haltu upphaflegu innborguninni. Skráðu greiðslu fyrir peningana sem fóru út:

| Reitur | Hvað á að skrá |
|---|---|
| `Date` | Dagurinn þegar bankinn bakfærði innlögnina |
| `Paid from` | Bankareikningurinn |
| `Payee` | `Customer`, og veldu viðskiptamanninn |
| `Account` | `Accounts receivable`, síðan viðskiptamaðurinn, síðan sami reikningur og innborguninni var ráðstafað á |
| Fjárhæð | Fjárhæð ávísunarinnar |
| `Description` | Til dæmis „Ávísun 1234 endursend ógreidd“ |

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur (viðskiptamaðurinn) | 550.00 | |
| Banki (bankareikningurinn) | | 550.00 |

Reikningurinn er aftur ógreiddur og er sýndur sem gjaldfallinn ef eindagi hans er liðinn.

Ef þú lest inn bankayfirlit kemur bakfærslan af sjálfu sér sem óflokkuð greiðsla. Flokkaðu hana á sama hátt.

### Ef enginn reikningur var til

Við staðgreiðslusölu er enginn reikningur til að opna aftur og ef til vill enginn viðskiptamaður á skrá. Stofnaðu viðskiptamanninn og skráðu síðan greiðsluna á `Accounts receivable` og viðskiptamanninn, án reiknings. Salan og birgðahreyfingin standa óbreyttar og viðskiptamaðurinn skuldar þér nú peningana.

Þegar hann greiðir með fullgildum hætti skráirðu innborgun á `Accounts receivable` og viðskiptamanninn. Ef hann greiðir aldrei afskrifarðu stöðuna sem tapaða kröfu: sjá [Dagbókarfærslur](/accountants/journal-entries/#write-off-a-bad-debt).

## Gjald bankans

Gjald sem bankinn tekur af þér vegna endursendu ávísunarinnar er sérstök greiðsla: `Payee` er bankinn og lykillinn er gjaldalykillinn þinn fyrir bankakostnað.

Ef þú lætur viðskiptamanninn bera gjaldið skaltu gefa út sérstakan sölureikning fyrir því. Bættu því ekki við bakfærsluna.
