---
title: "API ja juurdepääsuload"
navTitle: "API"
description: "Luba teisel tarkvaral sinu Manageri andmeid lugeda ja kirjutada. Mida API teha suudab, kuidas saada juurdepääsuluba ja kust leida dokumentatsiooni."
sourceHash: "c3dd9efe36f1"
---
Manageril on programmeerimisliides ehk API, mille kaudu saab muu tarkvara sinu andmetega töötada: veebipood koostab arveid, skript impordib tehinguid, aruandlustööriist loeb saldosid.

API-t vajad ainult siis, kui sina või sinu heaks töötav arendaja ühendab Manageri millegi muuga. Kõige rohkem on sellest kasu serveri- ja pilveversioonis, millele muu tarkvara pääseb ligi üle võrgu.

## Mida see teha suudab

Peaaegu kõike, mida vormidki:

- **Lugeda** loendeid ja üksikuid kirjeid: kliente, arveid, laekumisi, laoartikleid, seadeid.
- **Luua, muuta ja kustutada** neid.
- **Lugeda aruandeid** ja vaateid.
- **Laadida üles manuseid.**

API järgib samu reegleid mis ekraanivormid. See arvestab perioodi lukustamise kuupäeva ja kasutajaõigusi ning kirje, mis lükataks tagasi ekraanil, lükatakse tagasi ka API kaudu.

## Juurdepääsuload

Programm tõendab end juurdepääsuloaga: see on salavõti, mis asendab kasutajanime ja salasõna.

1. Ava ettevõte ja mine `Settings` → `Access Tokens`.
2. Klõpsa `New Access Token` ja anna loale nimi, mis ütleb, milleks see on, näiteks „Veebipood“.
3. Ava luba. Ekraanil on aadress, kuhu päringud saata, ja salavõti. Salavõtit näidatakse ainult üks kord: kopeeri see kohe ja hoia kindlas kohas.

Anna igale programmile oma luba, siis saad ühe tühistada nii, et teised jäävad kehtima. Juurdepääsu äravõtmiseks kustuta luba.

::: warning Hoia luba nagu salasõna
Igaüks, kellel on salavõti, saab sinu raamatupidamist lugeda ja muuta. Ära saada seda e-postiga, ära pane seda veebilehele ega lisa koodihoidlasse.
:::

## Dokumentatsioon

Ekraanil `Access Tokens` avab nupp `API` sinu enda paigalduse API-dokumentatsiooni. Seal on loetletud kõik toimingud koos iga kirje väljadega OpenAPI vormingus, mida enamik arendustööriistu lugeda oskab.

Spetsifikatsioonid on avaldatud ka aadressil [www.manager.io](https://www.manager.io/extend/).

## Millised päringud välja näevad

Päringud on tavalised HTTPS-päringud, mis saadavad ja võtavad vastu JSON-it. Juurdepääsuloa salavõti saadetakse iga päringuga päises `X-API-KEY`. Kirjeid tuvastatakse võtme järgi ning väljad, mis viitavad teistele kirjetele, näiteks klient arvel, sisaldavad selle kirje võtit.

Üldjoontes:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Oma versiooni täpsed teed ja väljanimed leiad dokumentatsioonist: need genereeritakse tarkvarast endast ja on alati ajakohased.

Kui saadad päringuid kiiremini, kui server neid vastu võtab, vastab ta olekukoodiga 429 ja palub sekundi pärast uuesti proovida.

## Nõuandeid arendajatele

- **Arenda koopia peal.** Impordi varukoopia teise ettevõttena ja suuna oma programm arenduse ajaks sellele.
- **Vaata kõigepealt päris kirjet.** Loo kirje ekraanil, loe see API kaudu ja kasuta tulemust mallina selle jaoks, mida ise saadad.
- **Nimed ja koodid.** Anna klientidele, artiklitele ja kontodele `Code`, kui vajad nende leidmiseks omaenda püsivat tunnust.
- **Ära tee pearaamatu kandeid.** Loo dokumente: müügiarve, laekumine. Manager tuletab raamatupidamiskanded nendest täpselt samamoodi nagu käsitsi sisestatud dokumentide puhul. Vaata [Mida iga tehing konteerib](/reference/postings/).
- **Hulgiimport ilma koodita.** Kui tegu on ühekordse impordiga, võib piisata tabelarvutuse vahekaardilt tehtavast toimingust `Batch Create`: vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).

## Laiendused kasutavad sama API-t

[Laiendus](/customize/extensions/) on Manageri sees kuvatav veebileht, mis kutsub seda API-t sisselogitud kasutaja nimel. Kui soovid tööriista Manageri kasutajatele, mitte ühendust teise süsteemiga, kirjuta laiendus.

## Need juhendid on kättesaadavad tehisaru agentidele

Iga selle saidi juhend on avaldatud ka lihtsa Markdown-tekstina. Sisukord on aadressil [/llms.txt](/llms.txt) ja kõik juhendid ühes failis aadressil [/llms-full.txt](/llms-full.txt). Tehisaru abiline, kes aitab sind Manageriga või kirjutab liidestust, saab neid lugeda.
