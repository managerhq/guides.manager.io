---
title: "Viðbætur"
description: "Viðbætur sem setja upp skatta landsins þíns, byggja upp lyklaramma, útvega útlitsþemu fyrir skjöl og fleira."
sourceHash: "388f8d754fd8"
---
Viðbætur bæta við Manager því sem er ekki innbyggt fyrir alla: skattauppsetningu og skattskýrslum fyrir einstök lönd, tilbúnum lyklarömmum, útliti skjala og verkfærum fyrir tiltekin verk.

## Finna og opna viðbót

Smelltu á `Extensions` á efstu stikunni. Í skránni sérðu hvað er í boði, flokkað eftir svæðum og miðað við tungumálið þitt.

Þar finnur þú meðal annars:

| Tegund | Dæmi |
|---|---|
| Uppsetningarverkfæri | Verkfæri sem byggir upp lyklaramma; verkfæri sem afritar uppsetningu úr einu fyrirtæki í annað |
| Útlit | Útlitsþemu fyrir skjöl |
| Landapakkar | Skattkóðar (á skjánum „VSK%“), skattskýrslur og hjálpartól fyrir launavinnslu í tilteknum löndum, þar á meðal Ástralíu, Bretlandi, Írlandi, Nýja-Sjálandi, Hollandi, Suður-Afríku, Sameinuðu arabísku furstadæmunum, Sádi-Arabíu, Barein, Óman og Gana |
| Samfélagið | Viðbætur sem aðrir notendur hafa skrifað |

Smelltu á viðbót til að opna hana. Hún opnast í hliðarglugga við hliðina á því sem þú ert að vinna í.

::: tip Byrjaðu hér við uppsetningu
Ef til er pakki fyrir landið þitt skaltu keyra hann áður en þú stofnar skattkóða handvirkt. Það sparar tíma og tryggir að skýrsluflokkarnir verði réttir.
:::

## Hvað viðbót getur gert

Viðbót er lítil vefsíða sem vinnur með gögn fyrirtækisins í gegnum forritaskil Manager. Hún kemur fram sem **þú**: hún getur aðeins séð og breytt því sem þinn eigin notandi hefur heimild til. Hún getur ekki veitt sjálfri sér meiri aðgang.

Það þýðir líka að viðbót getur breytt gögnunum þínum. Taktu [öryggisafrit](/admin/backup/) áður en þú keyrir viðbót sem gerir breytingar.

## Sérsniðnir hnappar

Sérsniðinn hnappur setur viðbót á tiltekinn skjá, þannig að hún er aðeins einum smelli frá þar sem þú þarft á henni að halda.

Farðu í `Settings` → `Custom Buttons` og smelltu á `New Custom Button`.

| Reitur | Hvað á að slá inn |
|---|---|
| `Name` | Textinn á hnappinum |
| Uppruni | Annaðhvort ytri vefslóð sem byrjar á https eða HTML-kóði síðunnar sjálfrar |
| `Placement` | Skjárinn sem hnappurinn birtist á, til dæmis skoðunarskjár sölureiknings |

## Að skrifa þína eigin

Ef þú getur skrifað vefsíðu getur þú skrifað viðbót. Hún talar við Manager í gegnum sömu skil og lýst er í [Forritaskilin (API)](/admin/api/). Leiðbeiningar fyrir forritara eru á [www.manager.io](https://www.manager.io/extend/).

## Eldri skriftuviðbætur

Fyrirtæki sem notuðu eldri gerð viðbóta finna þær undir `Settings` → `Obsolete Features`. Þeim er haldið við svo gamlar skrár virki áfram og þær á ekki að nota í neitt nýtt.
