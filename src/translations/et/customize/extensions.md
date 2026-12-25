---
title: "Laiendused"
description: "Lisad, mis seadistavad sinu riigi maksud, koostavad kontoplaani, pakuvad dokumendikujundusi ja palju muud."
sourceHash: "388f8d754fd8"
---
Laiendused lisavad Managerile seda, mis ei ole kõigi jaoks sisse ehitatud: riigipõhised maksuseadistused ja deklaratsioonid, valmis kontoplaanid, dokumendikujundused ja tööriistad kindlate tööde jaoks.

## Laienduse leidmine ja avamine

Klõpsa ülaribal `Extensions`. Kataloogis on saadaolevad laiendused piirkondade kaupa rühmitatuna ja sinu keele järgi valituna.

Sealt leiad muu hulgas:

| Liik | Näited |
|---|---|
| Seadistustööriistad | Kontoplaani koostaja; tööriist, mis kopeerib seadistuse ühest ettevõttest teise |
| Välimus | Dokumendikujundused |
| Riigipaketid | Käibemaksu koodid, maksudeklaratsioonid ja palgaarvestuse abivahendid kindlate riikide jaoks, nende hulgas Austraalia, Ühendkuningriik, Iirimaa, Uus-Meremaa, Holland, Lõuna-Aafrika Vabariik, Araabia Ühendemiraadid, Saudi Araabia, Bahrein, Omaan ja Ghana |
| Kogukond | Teiste kasutajate kirjutatud laiendused |

Laienduse avamiseks klõpsa sellel. See avaneb paneelis sinu töö kõrval.

::: tip Seadistamisel alusta siit
Kui sinu riigi jaoks on pakett olemas, käivita see enne, kui hakkad käibemaksu koode käsitsi looma. See säästab aega ja aruandluskategooriad saavad õiged.
:::

## Mida laiendus teha saab

Laiendus on väike veebileht, mis töötab sinu ettevõtte andmetega Manageri programmeerimisliidese kaudu. See tegutseb **sinu nimel**: ta näeb ja saab muuta ainult seda, mida sinu enda kasutajal on lubatud. Endale rohkem õigusi anda ta ei saa.

See tähendab ka, et laiendus võib sinu andmeid muuta. Enne muudatusi tegeva laienduse käivitamist tee [varukoopia](/admin/backup/).

## Kohandatud nupud

Kohandatud nupp toob laienduse kindlale kuvale, nii et see on ühe klõpsu kaugusel seal, kus seda vajad.

Ava `Settings` → `Custom Buttons` ja klõpsa nuppu `New Custom Button`.

| Väli | Mida sisestada |
|---|---|
| `Name` | Nupu silt |
| Allikas | Kas väline veebiaadress, mis algab tähtedega https, või lehe enda HTML |
| `Placement` | Kuva, millel nupp ilmub, näiteks müügiarve vaade |

## Oma laienduse kirjutamine

Kui oskad kirjutada veebilehte, oskad kirjutada ka laiendust. See suhtleb Manageriga sama liidese kaudu, mida kirjeldab juhend [API](/admin/api/). Arendaja dokumentatsioon on aadressil [www.manager.io](https://www.manager.io/extend/).

## Vanemad skriptlaiendused

Ettevõtted, mis kasutasid varasemat liiki laiendusi, leiavad need jaotisest `Settings` → `Obsolete Features`. Need on alles selleks, et vanad failid töötaksid edasi, ja neid ei tohiks millegi uue jaoks kasutada.
