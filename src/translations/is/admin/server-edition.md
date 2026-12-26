---
title: "Netþjónsútgáfan"
description: "Keyrðu Manager á þinni eigin tölvu svo að allt samstarfsfólkið þitt geti notað hann í vafranum sínum. Uppsetning, valkostir og viðhald."
sourceHash: "6dc7d03bb100"
---
Netþjónsútgáfan er Manager sem lokað vefsvæði á tölvu sem þú ræður yfir. Allt samstarfsfólkið þitt opnar hana í vafra og vinnur í sömu fyrirtækjunum á sama tíma.

Ef þú vilt síður reka netþjón sjálfur er [skýjaútgáfan](https://www.manager.cloud) það sama, hýst fyrir þig.

## Það sem þú þarft

- Tölvu sem er í gangi á meðan fólk þarf aðgang: Windows, macOS eða Linux.
- Vafra í tæki hvers og eins.

Hvorki þarf gagnagrunn né annan hugbúnað.

## Uppsetning og ræsing

1. Sæktu netþjónsútgáfuna fyrir þitt stýrikerfi á [www.manager.io](https://www.manager.io/server-edition/) og afþjappaðu hana.
2. Ræstu hana:
   - Windows: tvísmelltu á `ManagerServer.exe`.
   - macOS eða Linux: keyrðu `./ManagerServer` í skipanalínu.
3. Gluggi sýnir að netþjónninn er í gangi. Hafðu hann opinn. Ef þú lokar honum stöðvast netþjónninn.
4. Opnaðu vafra á sömu tölvu og farðu á `http://localhost:5000`.

Í fyrsta skiptið er notendanafnið `administrator` þegar fyllt út og þú velur lykilorð þess.

## Að leyfa öðrum að tengjast

Aðrir á netinu þínu opna `http://` og þar á eftir heiti eða vistfang netþjónstölvunnar og `:5000`, til dæmis `http://office-pc:5000`.

- Leyfðu tengingar inn á þá gátt í eldvegg netþjónstölvunnar.
- Stofnaðu notanda fyrir hvern og einn: sjá [Notendur og aðgangsheimildir](/admin/users-and-permissions/).

## Valkostir

Ræstu netþjóninn með valkostum til að breyta því hvernig hann keyrir.

| Valkostur | Gerir | Dæmi |
|---|---|---|
| `--urls` | Stillir vistfangið og gáttina sem hlustað er á | `--urls http://*:8080` |
| `--path` | Stillir gagnamöppuna | `--path /srv/manager-data` |
| `--smtp` | Gerir notendum kleift að endurstilla gleymd lykilorð með tölvupósti | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Til er gámamynd.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Gögnin eru í `/data` inni í gámnum: geymdu þau á gagnabindi (volume), eins og hér að ofan, svo að þau lifi uppfærslur af. Inni í gámnum hlustar netþjónninn á gátt 8080.

## Aðgangur utan skrifstofunnar

Manager dulkóðar ekki tenginguna sjálfur. Áður en þú gerir hann aðgengilegan af internetinu skaltu setja hann á bak við öfugan staðgengilsþjón (reverse proxy) sem sér um HTTPS, eða tengjast honum í gegnum VPN. Ef þessi setning segir þér ekkert skaltu nota skýjaútgáfuna í staðinn: ef þetta er gert rangt stendur bókhaldið þitt opið.

Kveiktu líka á fjölþátta auðkenningu fyrir alla notendur.

## Hvar gögnin eru

Í gagnamöppunni, sem netþjónninn birtir þegar hann ræsist. Sjálfgefið er það `Manager.io` inni í Documents-möppu aðgangsins sem keyrir netþjóninn. Sjá [Að flytja fyrirtæki](/admin/moving-data/) um það hvað er í henni.

## Öryggisafritun

Taktu reglulega öryggisafrit af **allri gagnamöppunni**: fyrirtækjum, viðhengjum og notendum. Afritaðu hana á aðra vél eða í skýjageymslu. Einnig er hægt að taka öryggisafrit af einstökum fyrirtækjum í vafranum með `Backup`. Sjá [Öryggisafritun og endurheimt](/admin/backup/).

## Uppfærsla

1. Taktu öryggisafrit af gagnamöppunni.
2. Stöðvaðu netþjóninn.
3. Skiptu forritsskránum út fyrir nýju útgáfuna. Með Docker sækir þú nýju myndina og býrð gáminn til upp á nýtt.
4. Ræstu netþjóninn.

Gagnamappan þín er aðskilin frá forritinu og ekki er hreyft við henni. Fyrirtæki eru uppfærð þegar þau eru opnuð í fyrsta sinn. Eftir það getur þú ekki farið aftur í eldri útgáfu og þess vegna tekur þú öryggisafrit fyrst.

## Gleymt lykilorð kerfisstjóra

1. Stöðvaðu netþjóninn.
2. Opnaðu möppuna ``Users`` í gagnamöppunni og eyddu skránni sem heitir `administrator`.
3. Ræstu netþjóninn. Þú ert beðinn um að búa til nýtt lykilorð kerfisstjóra.

Netþjónninn birtir þessa aðferð í hvert sinn sem hann ræsist.

## Að flytja af skjáborði yfir á netþjón

Fyrir hvert fyrirtæki: `Backup` á skjáborðinu, síðan `Add Business` → `Import Business` á netþjóninum. Sjá [Að flytja fyrirtæki](/admin/moving-data/).
