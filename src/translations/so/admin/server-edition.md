---
title: "Daabacaadda server-ka"
description: "Manager ku shid kombiyuutarkaaga si kooxdaada oo dhami ay uga isticmaali karaan browser-yadooda. Rakibaadda, xulashooyinka iyo dayactirka."
sourceHash: "6dc7d03bb100"
---
Daabacaadda server-ku waa Manager oo ah bog web oo gaar ah, kuna shaqaynaya kombiyuutar aad adigu maamusho. Qof kasta oo kooxdaada ka tirsan wuxuu ku furaa browser, dhammaantoodna isku mar ayay ka shaqeeyaan isla ganacsiyada.

Haddii aad door bidayso inaadan server adigu maamulin, [daabacaadda cloud-ku](https://www.manager.cloud) waa isla shaygaas, oo lagu martigeliyo adiga dartaa.

## Waxa aad u baahan tahay

- Kombiyuutar shidnaada inta ay dadku helitaan u baahan yihiin: Windows, macOS ama Linux.
- Browser ku jira qalabka qof kasta.

Looma baahna keyd xog (database) ama barnaamij kale.

## Rakib oo bilow

1. Daabacaadda server-ka ee nidaamkaaga ku habboon ka soo deji [www.manager.io](https://www.manager.io/server-edition/) oo fur faylka la cadaadiyey (extract).
2. Bilow:
   - Windows: laba jeer guji `ManagerServer.exe`.
   - macOS ama Linux: ku socodsii `./ManagerServer` terminal.
3. Daaqad ayaa muujinaysa in server-ku shaqaynayo. Furnaan u daa. Xiriddeedu waxay joojisaa server-ka.
4. Isla kombiyuutarkaas, fur browser oo tag `http://localhost:5000`.

Marka ugu horraysa, magaca isticmaalaha `administrator` waa la sii buuxiyey, adiguna waxaad dooranaysaa eraygiisa sirta ah.

## U oggolow kuwa kale inay ku xirmaan

Dadka kale ee shabakaddaada ku jira waxay furaan `http://` oo ay ku xigto magaca ama cinwaanka kombiyuutarka server-ka iyo `:5000`, tusaale `http://office-pc:5000`.

- Firewall-ka kombiyuutarka server-ka ka oggolow xiriirrada soo galaya port-kaas.
- Qof kasta u samee isticmaale: eeg [Isticmaalayaasha iyo oggolaanshaha](/admin/users-and-permissions/).

## Xulashooyinka

Server-ka ku bilow xulashooyin si aad u beddesho sida uu u shaqeeyo.

| Xulasho | Waxa ay qabato | Tusaale |
|---|---|---|
| `--urls` | Waxay dejisaa cinwaanka iyo port-ka uu dhegaysanayo | `--urls http://*:8080` |
| `--path` | Waxay dejisaa galka xogta | `--path /srv/manager-data` |
| `--smtp` | Waxay isticmaalayaasha u oggolaanaysaa inay iimayl ku cusboonaysiiyaan erayada sirta ah ee ay illoobeen | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Waxaa jira sawir container (container image).

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Xogtu waxay ku jirtaa `/data` gudaha container-ka: ku hay volume, sida kor ku xusan, si ay uga badbaaddo cusboonaysiinta. Gudaha container-ka server-ku wuxuu dhegaystaa port-ka 8080.

## Ka helidda meel ka baxsan xafiiskaaga

Manager laftiisu ma sireeyo (encrypt) xiriirka. Ka hor intaadan ka dhigin mid internet-ka laga gaari karo, ka hor geli reverse proxy bixiya HTTPS, ama ka gaar VPN. Haddii weedhaasi aanay waxba kuu sheegayn, beddelkeeda isticmaal daabacaadda cloud-ka: haddii tan si khaldan loo sameeyo, xisaabaadkaaga ayaa bannaanka soo dhigmaya.

Sidoo kale isticmaale kasta u shid xaqiijinta dhowr-tallaabo ah (multi-factor authentication).

## Halka xogtu ku taal

Waxay ku jirtaa galka xogta, oo server-ku qoro marka uu bilaabmo. Sida caadiga ah waa `Manager.io` oo ku dhex jira galka Documents ee akoonka server-ka wada. Eeg [U wareeji ganacsi](/admin/moving-data/) si aad u ogaato waxa ku jira.

## Kaydi

Si joogto ah u kaydi **galka xogta oo dhan**: ganacsiyada, lifaaqyada iyo isticmaalayaasha. U koobiyee mashiin kale ama kaydin cloud ah. Ganacsiyada keli keli ah waxaa sidoo kale laga kaydin karaa browser-ka iyadoo la isticmaalayo `Backup`. Eeg [Kaydinta iyo soo celinta](/admin/backup/).

## Cusboonaysii

1. Kaydi galka xogta.
2. Jooji server-ka.
3. Faylasha barnaamijka ku beddel nooca cusub. Haddii aad Docker isticmaasho, soo jiid (pull) sawirka cusub oo container-ka dib u abuur.
4. Bilow server-ka.

Galkaaga xogtu wuu ka gooni yahay barnaamijka, lamana taabto. Ganacsiyada waa la casriyeeyaa marka ugu horraysa ee la furo. Kaddib dib uguma noqon kartid nooc ka da' weyn, waana sababta aad marka hore u kaydinayso.

## Erayga sirta ah ee maamulaha oo la illoobay

1. Jooji server-ka.
2. Galka xogta dhexdiisa, fur galka ``Users`` oo tirtir faylka magaciisu yahay `administrator`.
3. Bilow server-ka. Waxaa lagu weydiinayaa inaad samayso eray sir ah oo cusub oo maamulaha ah.

Server-ku habkan ayuu qoraa mar kasta oo uu bilaabmo.

## Ka guuridda desktop-ka ee loo guurayo server-ka

Ganacsi kasta: `Backup` oo desktop-ka ah, kadibna `Add Business` → `Import Business` (soo geli ganacsi) oo server-ka ah. Eeg [U wareeji ganacsi](/admin/moving-data/).
