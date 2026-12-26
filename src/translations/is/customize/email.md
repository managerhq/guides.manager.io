---
title: "Tölvupóstur"
description: "Sendu reikninga, yfirlit og launaseðla beint úr Manager. Uppsetning póstþjóns og gerð sniðmáta."
sourceHash: "ade6c2793dca"
---
Þegar tölvupóstur hefur verið settur upp birtist hnappurinn `Email` á skjölum og skýrslum. Þegar þú smellir á hann opnast skeyti með skjalinu í viðhengi sem PDF, tilbúið til sendingar.

## Uppsetning

Farðu í `Settings` → `Email Settings` → `SMTP server`.

Veldu samskiptareglu í reitnum `Protocol`:

### SMTP

Notaðu póstþjón fyrir útsendan póst hjá þinni eigin tölvupóstþjónustu. Skeytin koma frá þínu eigin netfangi.

| Reitur | Hvað á að slá inn |
|---|---|
| Þjónn | Póstþjónn þjónustunnar fyrir útsendan póst, til dæmis `smtp.gmail.com` |
| `Port` | 465, 587 eða 25, eftir því sem þjónustan tilgreinir |
| `Username` | Yfirleitt fullt netfang þitt |
| `Password` | Lykilorðið að tölvupóstinum, eða forritslykilorð |
| `Email address` | Aðeins ef notandanafnið þitt er ekki netfang |

Á hjálparsíðum tölvupóstþjónustunnar eru þessar upplýsingar undir „SMTP-stillingar“.

Valkostir:

- `Send a copy of every email to this address`: þannig geymist afrit í þínu eigin pósthólfi.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: aðeins fyrir þinn eigin póstþjón með sjálfundirrituðu skilríki. Hafðu þetta óhakað fyrir Gmail, Outlook og aðrar þjónustur.

Þjónustan þín getur takmarkað hve mörg skeyti þú mátt senda á dag. Ef þú sendir mikið, eða vilt halda reikningum aðskildum frá einkapóstinum, skaltu nota sérstakt pósthólf eða póstmiðlunarþjónustu fyrir Manager.

::: warning Gmail, Yahoo, Outlook og tveggja þrepa innskráning
Þjónustur sem nota tveggja þrepa auðkenningu samþykkja ekki venjulega lykilorðið þitt hér. Búðu til **forritslykilorð** í öryggisstillingum tölvupóstreikningsins og notaðu það.
:::

### HTTP

Sendir í gegnum miðlunarþjónustu á vefnum í stað þíns eigin póstþjóns. Sláðu inn vefslóð þjónustunnar og netfang í `Reply-to` svo að svör berist þér. Manager rekur ókeypis opna þjónustu á `email.manager.io`. Þetta kemur sér vel þegar netið þitt lokar á SMTP eða þegar þú vilt ekki setja upp pósthólf.

### Prófaðu stillingarnar

Notaðu `Test email settings` áður en þú smellir á `Update`. Ef prófunin mistekst segir villuboðin yfirleitt hvers vegna: rangt lykilorð, rangt port eða þjónustan hafnar innskráningunni.

## Senda skjal

1. Opnaðu skjalið eða skýrsluna með `View`.
2. Smelltu á `Email`.
3. Reiturinn `To` er fylltur út eftir reitnum `Email` hjá viðskiptamanninum, birginum eða starfsmanninum. Ef þú vilt senda á fleiri en einn skaltu aðgreina netföngin með kommu eða semíkommu.
4. Farðu yfir reitinn `Subject` og skeytið. Þú getur breytt hvoru tveggja fyrir þennan eina póst.
5. Smelltu á `Send`.

Skjalið fylgir í viðhengi sem PDF. Forskoðun á PDF-skjalinu birtist við hliðina á skeytinu, svo þú sérð nákvæmlega hvað viðtakandinn fær.

Skeytið er sent sem sniðinn texti. Línuskil haldast og einfalt Markdown virkar: `**bold**` er sent sem feitletrun.

### Senda fylgiskjöl með

Skrár sem hengdar eru við færsluna geta farið með í sama tölvupósti. Hengdu þær fyrst við, á skoðunarskjá skjalsins: sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/). Á tölvupóstskjánum birtist þá hver skrá með gátreit við hliðina á PDF-skjalinu. Hakaðu við þær sem eiga að fylgja.

::: example
Þú sendir tilboð í uppsetningu á lýsingu í tölvupósti. Teikningin og samningsskilmálarnir eru hengd við tilboðið, svo þú hakar við hvort tveggja og viðskiptamaðurinn fær þrjár skrár: tilboðið, teikninguna og skilmálana.
:::

## Sniðmát

Til að þú þurfir ekki að skrifa sama skeytið í hvert sinn getur þú sett sjálfgefið efni og texta fyrir hverja tegund skjals.

Farðu í `Settings` → `Email Settings` → `Email Templates`. Þar er sniðmát fyrir tilboð, sölupantanir og sölureikninga, kreditreikninga, afhendingarseðla, viðskiptayfirlit viðskiptamanna, innkaupatilboð (sem Manager kallar „Verkbeiðni“), innkaupapantanir og innkaupareikninga, debetreikninga, innborganir, greiðslur og launaseðla. Hvert þeirra birtist í listanum þegar kveikt hefur verið á viðkomandi flipa.

Í hverju sniðmáti eru reitirnir `Subject` og `Message body`. Þú getur eftir sem áður breytt hvoru tveggja í hverjum pósti áður en þú sendir hann.

Einum staðgengli er skipt út þegar tölvupósturinn er búinn til: `{{reference}}`, sem er tilvísunarnúmer skjalsins. Skrifaðu hann nákvæmlega svona, án bila innan slaufusviganna. Hann virkar bæði í efninu og í skeytinu.

::: example Sniðmát fyrir sölureikning
**Efni:** Reikningur {{reference}} frá Northwind Traders

**Skeyti:**
Ágæti viðskiptavinur,

Reikningurinn þinn er í viðhengi. Greiðsluupplýsingar eru neðst á reikningnum.

Takk fyrir viðskiptin.
:::

Engir staðgenglar eru til fyrir nafn viðskiptamannsins eða fjárhæðina. Hafðu orðalagið almennt, eða bættu nafninu við handvirkt áður en þú sendir.

Það sem ekkert sniðmát er til fyrir, til dæmis fjárhagsskýrsla, byrjar með titil sinn sem efni og autt skeyti.

## Skrá yfir sendan tölvupóst

Hvert sent skeyti er skráð. Opnaðu `Emails` efst til hægri í fyrirtækinu til að sjá hvað var sent, hverjum og hvenær. Ef fleiri en einn notandi sendir tölvupóst er hægt að sía listann eftir notanda með fellilista. `View` sýnir skeytið eins og það var sent. Ekki er hægt að breyta sendum tölvupósti.

Skráin sýnir að Manager afhenti póstþjóninum skeytið. Hún segir ekki til um hvort viðtakandinn opnaði það.

## Að senda marga í einu

Enginn hnappur er til sem sendir alla reikninga í tölvupósti í einu. Til að senda yfirlit til allra viðskiptamanna opnar þú hvert yfirlit og sendir það. Ef þú vilt prenta mörg skjöl í einu sýnir `Batch View` þau á einni síðu: sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

## Ef tölvupóstur berst ekki

| Einkenni | Athugaðu |
|---|---|
| Prófunin mistekst með innskráningarvillu | Notandanafn, lykilorð, forritslykilorð |
| Prófunin mistekst með tengingarvillu | Heiti þjóns og port. Netið þitt eða netþjónustan getur lokað á portið: prófaðu 587 |
| Sent, en viðskiptamenn fá póstinn ekki | Ruslpósthólfið þeirra. Best skilar pósturinn sér þegar sent er frá netfangi á þínu eigin léni í gegnum þína eigin þjónustu |
| Enginn `Email` hnappur | Tölvupóststillingarnar hafa ekki verið vistaðar enn |
