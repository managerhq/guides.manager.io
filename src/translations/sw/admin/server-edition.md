---
title: "Toleo la seva"
description: "Endesha Manager kwenye kompyuta yako mwenyewe ili timu yako yote iitumie kupitia vivinjari vyao. Usakinishaji, chaguo na utunzaji."
sourceHash: "6dc7d03bb100"
---
Toleo la seva ni Manager kama tovuti ya faragha kwenye kompyuta unayoidhibiti. Kila mtu kwenye timu yako huifungua katika kivinjari cha wavuti na kufanya kazi katika biashara zilezile kwa wakati mmoja.

Ikiwa hupendi kuendesha seva mwenyewe, [toleo la wingu](https://www.manager.cloud) ni kitu kilekile, kinachoendeshwa kwa niaba yako.

## Unachohitaji

- Kompyuta inayobaki ikiwa imewashwa muda wote watu wanapohitaji kuifikia: Windows, macOS au Linux.
- Kivinjari cha wavuti kwenye kifaa cha kila mtu.

Hakuna hifadhidata wala programu nyingine inayohitajika.

## Sakinisha na uwashe

1. Pakua toleo la seva la mfumo wako kutoka [www.manager.io](https://www.manager.io/server-edition/) na ulifungue kutoka kwenye faili iliyobanwa.
2. Liwashe:
   - Windows: bofya mara mbili `ManagerServer.exe`.
   - macOS au Linux: endesha `./ManagerServer` kwenye terminali.
3. Dirisha linaonyesha kwamba seva inafanya kazi. Liache wazi. Kulifunga husimamisha seva.
4. Kwenye kompyuta hiyohiyo, fungua kivinjari na uende `http://localhost:5000`.

Mara ya kwanza, jina la mtumiaji `administrator` huwa limeshajazwa na wewe unachagua nywila yake.

## Waruhusu wengine waunganishe

Watu wengine kwenye mtandao wako hufungua `http://` ikifuatiwa na jina au anuani ya kompyuta ya seva na `:5000`, kwa mfano `http://office-pc:5000`.

- Ruhusu miunganisho inayoingia kwenye poti hiyo katika ngome ya mtandao (firewall) ya kompyuta ya seva.
- Tengeneza mtumiaji kwa kila mtu: tazama [Watumiaji na ruhusa](/admin/users-and-permissions/).

## Chaguo

Washa seva pamoja na chaguo ili kubadilisha inavyofanya kazi.

| Chaguo | Kazi yake | Mfano |
|---|---|---|
| `--urls` | Huweka anuani na poti ya kusikiliza | `--urls http://*:8080` |
| `--path` | Huweka folda ya data | `--path /srv/manager-data` |
| `--smtp` | Huwawezesha watumiaji kuweka upya nywila walizosahau kwa barua pepe | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Kuna taswira ya kontena.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Data iko kwenye `/data` ndani ya kontena: iweke kwenye hifadhi ya kudumu (volume), kama hapo juu, ili isipotee wakati wa masasisho. Ndani ya kontena seva husikiliza kwenye poti 8080.

## Kufikia ukiwa nje ya ofisi yako

Manager yenyewe haisimbi muunganisho kwa njia fiche. Kabla ya kuifanya ifikike kutoka kwenye intaneti, iweke nyuma ya proksi ya kinyume (reverse proxy) inayotoa HTTPS, au ifikie kupitia VPN. Ikiwa sentensi hiyo haina maana yoyote kwako, tumia toleo la wingu badala yake: ukikosea hapa, hesabu zako zinabaki wazi kwa watu wa nje.

Pia washa uthibitishaji wa hatua nyingi kwa kila mtumiaji.

## Mahali data ilipo

Kwenye folda ya data, ambayo seva huionyesha inapowashwa. Kwa kawaida ni `Manager.io` ndani ya folda ya Documents ya akaunti inayoendesha seva. Tazama [Hamisha biashara](/admin/moving-data/) ili kujua kilichomo ndani.

## Hifadhi nakala rudufu

Hifadhi nakala rudufu ya **folda nzima ya data** mara kwa mara: biashara, viambatanisho na watumiaji. Inakili kwenda mashine nyingine au kwenye hifadhi ya wingu. Biashara moja moja zinaweza pia kuhifadhiwa kutoka kwenye kivinjari kwa `Backup`. Tazama [Kuhifadhi nakala rudufu na kurejesha](/admin/backup/).

## Sasisha

1. Hifadhi nakala rudufu ya folda ya data.
2. Simamisha seva.
3. Badilisha faili za programu kwa toleo jipya. Ukitumia Docker, vuta taswira mpya na utengeneze kontena upya.
4. Washa seva.

Folda yako ya data iko kando na programu na haiguswi. Biashara husasishwa zinapofunguliwa mara ya kwanza. Huwezi kurudi kwenye toleo la zamani baadaye, ndiyo sababu unahifadhi nakala rudufu kwanza.

## Nywila ya msimamizi iliyosahaulika

1. Simamisha seva.
2. Kwenye folda ya data, fungua folda ya ``Users`` na ufute faili iitwayo `administrator`.
3. Washa seva. Utaombwa utengeneze nywila mpya ya msimamizi.

Seva huonyesha utaratibu huu kila inapowashwa.

## Kuhama kutoka toleo la mezani kwenda seva

Kwa kila biashara: `Backup` kwenye toleo la mezani, kisha `Add Business` → `Import Business` kwenye seva. Tazama [Hamisha biashara](/admin/moving-data/).
