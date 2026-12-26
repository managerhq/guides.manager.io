---
title: "Die API en toegangstokens"
navTitle: "Die API"
description: "Laat ander sagteware jou Manager-data lees en skryf. Wat die API kan doen, hoe om 'n toegangstoken te kry, en waar die naslaandokumentasie is."
sourceHash: "c3dd9efe36f1"
---
Manager het 'n programmeerkoppelvlak, 'n API, waarmee ander sagteware met jou data kan werk: 'n aanlyn winkel wat fakture skep, 'n skrip wat transaksies invoer, 'n verslagdoeningsnutsding wat saldo's lees.

Jy het die API net nodig as jy, of 'n ontwikkelaar wat vir jou werk, Manager aan iets anders koppel. Dit is die nuttigste op die bediener- en wolk-edisie, wat ander sagteware oor die netwerk kan bereik.

## Wat dit kan doen

Byna alles wat die vorms kan:

- Lyste en enkele rekords **lees**: kliënte, fakture, kwitansies, voorraaditems, verstellings.
- Hulle **skep, bywerk en skrap**.
- **Verslae** en aansigte **lees**.
- **Aanhangsels oplaai.**

Dit volg dieselfde reëls as die skerms. Dit eerbiedig die sluitdatum en gebruikerstoestemmings, en 'n rekord wat op die skerm geweier sou word, word ook deur die API geweier.

## Toegangstokens

'n Program identifiseer homself met 'n toegangstoken: 'n geheim wat die plek van 'n gebruikersnaam en wagwoord inneem.

1. Maak die besigheid oop en gaan na `Settings` → `Access Tokens`.
2. Klik `New Access Token` en gee dit 'n naam wat sê waarvoor dit is, byvoorbeeld “Webwinkel”.
3. Maak die token oop. Die skerm wys die adres waarheen versoeke gestuur moet word, en die geheim. Die geheim word net een keer gewys: kopieer dit nou en bêre dit veilig.

Gee elke program sy eie token, sodat jy een kan intrek sonder om die ander te raak. Om toegang in te trek, skrap die token.

::: warning Behandel 'n token soos 'n wagwoord
Enigiemand wat die geheim het, kan jou boeke lees en verander. Moenie dit per e-pos stuur nie, moenie dit op 'n webblad sit nie, en moenie dit in 'n kodebewaarplek inboek nie.
:::

## Die naslaandokumentasie

Op die skerm `Access Tokens` maak die knoppie `API` die naslaandokumentasie vir jou eie installasie oop. Dit lys elke bewerking, met die velde wat elke rekord het, in die OpenAPI-formaat wat die meeste ontwikkelaarsnutsgoed kan lees.

Die spesifikasies word ook op [www.manager.io](https://www.manager.io/extend/) gepubliseer.

## Hoe versoeke lyk

Versoeke is gewone HTTPS-versoeke wat JSON stuur en ontvang. Die geheim van die toegangstoken word met elke versoek in die kopreël `X-API-KEY` gestuur. Rekords word met 'n sleutel geïdentifiseer, en velde wat na ander rekords verwys, soos die kliënt op 'n faktuur, bevat daardie rekord se sleutel.

In breë trekke:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Gebruik die naslaandokumentasie vir die presiese paaie en veldname van jou weergawe: dit word uit die sagteware self gegenereer en is altyd op datum.

As jy versoeke vinniger stuur as wat die bediener aanvaar, antwoord dit met status 429 en vra dit jou om ná 'n sekonde weer te probeer.

## Wenke vir ontwikkelaars

- **Bou teen 'n kopie.** Voer 'n rugsteun as 'n tweede besigheid in en rig jou program daarop terwyl jy ontwikkel.
- **Kyk eers na 'n regte rekord.** Skep een op die skerm, lees dit deur die API, en gebruik die resultaat as sjabloon vir wat jy stuur.
- **Name en kodes.** Gee kliënte, items en rekeninge 'n `Code` as jy 'n stabiele eie identifiseerder nodig het om hulle mee op te soek.
- **Moenie grootboekinskrywings boek nie.** Skep dokumente: 'n verkoopsfaktuur, 'n kwitansie. Manager lei die boekhouding daaruit af, net soos vir dokumente wat met die hand ingevoer is. Sien [Wat elke transaksie boek](/reference/postings/).
- **Bondelinvoer sonder kode.** As die taak 'n eenmalige invoer is, is `Batch Create` vanuit 'n sigblad dalk al wat jy nodig het: sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).

## Uitbreidings gebruik dieselfde API

'n [Uitbreiding](/customize/extensions/) is 'n webblad wat binne Manager gewys word en hierdie API as die aangemelde gebruiker aanroep. As jy 'n nutsding wil hê vir mense wat Manager gebruik, en nie 'n koppeling met 'n ander stelsel nie, skryf 'n uitbreiding.

## Hierdie gidse is beskikbaar vir KI-agente

Elke gids op hierdie webwerf word ook as gewone Markdown gepubliseer, met 'n indeks by [/llms.txt](/llms.txt) en alles in een lêer by [/llms-full.txt](/llms-full.txt). 'n KI-assistent wat jou met Manager help, of 'n integrasie skryf, kan dit lees.
