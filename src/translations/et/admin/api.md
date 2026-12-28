---
title: "API ja juurdepääsuload"
navTitle: "API"
description: "Luba teisel tarkvaral sinu Manageri andmeid lugeda ja kirjutada. Mida API teha suudab, kuidas programm sisse logib ja kust leida dokumentatsiooni."
sourceHash: "71ce3c43e84a"
---
Manageril on programmeerimisliides ehk API, mille kaudu saab muu tarkvara sinu andmetega töötada: veebipood koostab arveid, skript impordib tehinguid, aruandlustööriist loeb saldosid.

API-t vajad ainult siis, kui sina või sinu heaks töötav arendaja ühendab Manageri millegi muuga. Kõige rohkem on sellest kasu serveri- ja pilveversioonis, millele muu tarkvara pääseb ligi üle võrgu.

## Mida see teha suudab

Peaaegu kõike, mida vormidki:

- **Lugeda** loendeid ja üksikuid kirjeid: kliente, arveid, laekumisi, laoartikleid, seadeid.
- **Luua, muuta ja kustutada** neid.
- **Lugeda aruandeid** ja vaateid.
- **Laadida üles manuseid.**

Kasutajana sisse loginud programm saab teha seda, mida sellel kasutajal on lubatud teha: kasutaja, kes ei saa ekraanil laekumisi kustutada, ei saa neid kustutada ka API kaudu.

Perioodi lukustamise kuupäevaga on teisiti. Seda kontrollivad ekraanivormid, mitte API, seega saab programm lukustatud perioodi siiski kirjutada. Kui see on sulle oluline, lisa see kontroll oma programmi.

## Millised päringud välja näevad

Päringud on tavalised HTTPS-päringud, mis saadavad ja võtavad vastu JSON-it. Kirjeid tuvastatakse võtme järgi ning väljad, mis viitavad teistele kirjetele, näiteks klient arvel, sisaldavad selle kirje võtit.

Üldjoontes:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Sisselogimine.** Serveri- ja pilveversioonis saada iga päringuga Manageri kasutaja kasutajanimi ja salasõna, kasutades HTTP Basic autentimist. Loo programmi jaoks kasutaja ja anna talle ainult vajalik juurdepääs. Töölauaversioonis kasutajaid ei ole ja sisselogimist pole vaja.
- **Ettevõtte valimine.** Anna ettevõtte nimi päringuparameetris ``business`` või päises ``Manager-Business``. ``GET /api4/businesses`` loetleb ettevõtted ja selle jaoks ei ole ettevõtte nime vaja.

Kui saadad päringuid kiiremini, kui server neid vastu võtab, vastab ta olekukoodiga 429 ja palub sekundi pärast uuesti proovida.

## Dokumentatsioon

Igal toimingul on oma spetsifikatsioon, kus on loetletud iga kirje väljad OpenAPI vormingus, mida enamik arendustööriistu lugeda oskab. Spetsifikatsioonid on avaldatud aadressil [www.manager.io](https://www.manager.io/extend/).

Sinu enda paigaldus pakub samu spetsifikatsioone sinu kasutatava versiooni kohta aadressil ``/openapi/<operation>.json``. Täpsed teed ja väljanimed leiad neist: need genereeritakse tarkvarast endast ja on alati ajakohased.

## Juurdepääsuload

Juurdepääsuluba on vanem viis, kuidas programm sisse logib: see on salavõti, mis kuulub ühele ettevõttele ning asendab kasutajanime ja salasõna. Praegune API aadressil ``/api4`` juurdepääsulubasid ei aktsepteeri. Kasuta uute lahenduste puhul kasutajanime ja salasõna.

Kui sul on programm, mis juba kasutab luba:

1. Ava ettevõte ja mine `Settings` → `Access Tokens`.
2. Klõpsa `New Access Token` ja anna loale nimi, mis ütleb, milleks see on, näiteks „Veebipood“.
3. Ava luba. Ekraanil on aadress, kuhu päringud saata, ja salavõti. Salavõtit näidatakse ainult üks kord: kopeeri see kohe ja hoia kindlas kohas.

Anna igale programmile oma luba, siis saad ühe tühistada nii, et teised jäävad kehtima. Juurdepääsu äravõtmiseks kustuta luba.

::: warning Hoia luba nagu salasõna
Igaüks, kellel on salavõti, saab sinu raamatupidamist lugeda ja muuta. Ära saada seda e-postiga, ära pane seda veebilehele ega lisa koodihoidlasse. Sama kehtib programmi jaoks loodud kasutaja salasõna kohta.
:::

## Nõuandeid arendajatele

- **Arenda koopia peal.** Impordi varukoopia teise ettevõttena ja suuna oma programm arenduse ajaks sellele.
- **Vaata kõigepealt päris kirjet.** Loo kirje ekraanil, loe see API kaudu ja kasuta tulemust mallina selle jaoks, mida ise saadad.
- **Nimed ja koodid.** Anna klientidele, artiklitele ja kontodele `Code`, kui vajad nende leidmiseks omaenda püsivat tunnust.
- **Ära tee pearaamatu kandeid.** Loo dokumente: müügiarve, laekumine. Manager tuletab raamatupidamiskanded nendest täpselt samamoodi nagu käsitsi sisestatud dokumentide puhul. Vaata [Mida iga tehing konteerib](/reference/postings/).
- **Hulgiimport ilma koodita.** Kui tegu on ühekordse impordiga, võib piisata tabelarvutuse vahekaardilt tehtavast toimingust `Batch Create`: vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).

## Laiendused kasutavad sama API-t

[Laiendus](/customize/extensions/) on Manageri sees kuvatav veebileht, mis kutsub ``/api4`` API-t sisselogitud kasutaja nimel. Kui soovid tööriista Manageri kasutajatele, mitte ühendust teise süsteemiga, kirjuta laiendus.

## Need juhendid on kättesaadavad tehisaru agentidele

Iga selle saidi juhend on avaldatud ka lihtsa Markdown-tekstina. Sisukord on aadressil [/llms.txt](/llms.txt) ja kõik juhendid ühes failis aadressil [/llms-full.txt](/llms-full.txt). Tehisaru abiline, kes aitab sind Manageriga või kirjutab liidestust, saab neid lugeda.
