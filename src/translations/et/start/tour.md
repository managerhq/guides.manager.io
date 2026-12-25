---
title: "Programmis orienteerumine"
description: "Ekraani osad ja nupud, mis töötavad igal vahekaardil ühtemoodi."
sourceHash: "026399421cb0"
---
Manager näeb igal ekraanil välja ühesugune. Kui tead, kuidas üks vahekaart töötab, tunned neid kõiki.

## Ekraan „Ettevõtted“

See on esimene ekraan. Seal on sinu ettevõtete loend. Ettevõtte avamiseks klõpsa selle nimel.

Ülaservas:

| Element | Milleks see on |
|---|---|
| `Businesses` | Tagasi ettevõtete loendisse |
| `Users` | Inimesed, kes saavad sisse logida (serveri- ja pilveversioon) |
| `Extensions` | Lisad, sealhulgas riigipõhised maksuseadistused |
| `Support` | Kust abi saada |

Ülemisel ribal on ka keelevahetus ja tumeda režiimi lüliti. Serveri- ja pilveversioonis näitab see sinu nime ja nuppu `Logout`.

## Ettevõtte sees

| Ekraani osa | Mis seal on |
|---|---|
| Üleval vasakul | Ettevõtte nimi koos nupuga `Rename` |
| Üleval paremal | `Backup`, `History`, `Emails` ja `Attachments`, kui sul neid juba on |
| Vasak serv | Vahekaardid (Manager ise nimetab neid „Tabelid“). Arv vahekaardi kõrval näitab, mitu kirjet sellel on |
| Vahekaartide all | `Customize`, millega lülitatakse vahekaarte sisse ja välja |
| Parem pool | Vahekaart, millel sa parajasti töötad |
| Iga ekraani allserv | Kasutatava Manageri versioon, halli värviga |

Real, mis on selle vahekaardi kohal, millel sa töötad, on kaks väikest ikooni:

| Ikoon | Mida see teeb |
|---|---|
| Kolm kriipsu | Kahandab vasakul olevad vahekaardid ikoonideks, et väikesel ekraanil jääks rohkem ruumi. Vahekaardi nime nägemiseks vii kursor ikoonile. Nimede tagasitoomiseks klõpsa kriipsudel uuesti |
| Mask | Hägustab arvud vahekaardil `Summary` ja loendites juhuks, kui keegi näeb sinu ekraani: klient leti ääres, külaline sinu laua juures. Riba teatab: `Obscure mode is on. Financial figures are concealed.` Kui tahad lugeda ainult üht arvu, vii kursor sellele. Vorme, vaateid ja aruandeid ei hägustata |

Mõlemad valikud jätab meelde sinu brauser, neid ei salvestata ettevõttesse.

## Vahekaart on loend

Klõpsa mõnel vahekaardil, näiteks `Customers`, ja sulle kuvatakse loend. Kõik loendid töötavad ühtemoodi.

| Juhtelement | Kus | Mida see teeb |
|---|---|---|
| `New Customer`, `New Receipt`, … | Üleval paremal, sinine | Avab tühja vormi kirje lisamiseks |
| `Search` | Üleval paremal | Peidab read, mis ei sisalda seda, mida sa kirjutad |
| `Edit` | Iga rea alguses | Avab vormi kirje muutmiseks |
| `View` | Iga rea alguses | Näitab valmis dokumenti, mille saab trükkida või e-postiga saata |
| Veerupäised | Loendi ülaosas | Sortimiseks klõpsa |
| Sinised arvud | Loendi sees | Klõpsa, et näha, millest need koosnevad |
| `Edit columns` | All paremal | Vali, milliseid veerge loend näitab ja mis järjekorras |
| `Form Defaults` | All paremal | Määra väärtused, millega uued kirjed peaksid algama |
| `Batch Operations` | All paremal | Loo, muuda või kustuta palju kirjeid korraga |
| `Copy to clipboard` | All paremal | Kopeeri loend, et saaksid selle kleepida tabelarvutusprogrammi |

Nelja viimast käsitletakse juhendis [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).

## Vorm loob kirje või muudab seda

Vormil on väljad ülalt alla ja nupud allservas.

| Nupp | Mida see teeb |
|---|---|
| `Create` | Salvestab uue kirje |
| `Create & add another` | Salvestab kirje ja avab tühja vormi järgmise jaoks |
| `Update` | Salvestab olemasoleva kirje muudatused |
| `Delete` | Eemaldab kirje. Manager küsib enne: `Are you sure?` |

Mida vormide kohta teada tasub:

- **Märkeruudud toovad nähtavale lisavälju.** Paljud valikulised funktsioonid on märkeruudud. Märgi ruut ja ilmuvad selle funktsiooni väljad. Kui sa ei leia juhendis kirjeldatud välja, otsi sellenimelist märkeruutu.
- **Väljad ilmuvad alles siis, kui neid saab kasutada.** `Tax Code` kuvatakse alles pärast seda, kui oled loonud käibemaksu koodi. `Currency` kuvatakse alles pärast seda, kui oled lisanud välisvaluuta. `Division` kuvatakse alles pärast seda, kui oled loonud osakonna.
- **Read.** Sellistel dokumentidel nagu arved on read. Uue rea lisamiseks klõpsa nuppu `Add line`.
- **Kasutusel olevat asja ei saa kustutada.** Kui proovid kustutada klienti, kellel on arveid, siis Manager keeldub ja loetleb need arved.

## Vaade näitab valmis dokumenti

Klõpsa real nupul `View`, et näha dokumenti nii, nagu näeks seda sinu klient. Ülaservas on nupud:

| Nupp | Mida see teeb |
|---|---|
| `Edit` | Tagasi vormi juurde |
| `Clone` | Alustab uut sama liiki dokumenti sama sisuga |
| `Copy to` | Alustab selle dokumendi põhjal teist liiki dokumenti. Näiteks hinnapakkumusest saab müügitellimus ja seejärel müügiarve |
| `Print` | Trükib dokumendi |
| `PDF` | Laadib selle alla PDF-failina |
| `Email` | Saadab selle e-postiga PDF-ina. Kuvatakse pärast seda, kui oled seadistanud [e-posti](/customize/email/) |

Manager hoiab dokumendi sama lihtsana kui see, mida sa sisestasid. Veerg, mida ükski rida ei kasuta, jäetakse välja: arve, mille ridadel ei ole välja `Qty` täidetud, trükitakse ilma koguse ja ühiku hinna veeruta.

Iga kirje vaateekraanilt saad sellele lisada faile, näiteks tarnija arve skannitud koopia. Vaate allservas olev väike nupp `History` loetleb kõik selles kirjes tehtud muudatused. Vaata [Ajalugu](/admin/history-and-updates/).

## Sinised arvud on lingid

Manageris saab klõpsata peaaegu igal kogusummal. Vahekaardil `Summary` klõpsa saldol, et näha tehinguid, millest see koosneb. Vahekaardil `Customers` klõpsa kliendi veeru `Accounts receivable` arvul, et näha tema arveid ja makseid. Seda nimetatakse süvitsi vaatamiseks ja see on kiireim viis vastata küsimusele „kust see arv tuleb?“.

## Seaded

Vahekaart `Settings` on tähestiku järjekorras paanide kogum. Need, mida sa juba kasutad, on üleval. Need, mida sa pole veel kasutanud, on tuhmimad ja asuvad joone all. Mõni paan ilmub alles pärast seda, kui lülitad sisse vahekaardi, mille juurde see kuulub: näiteks `Inventory Kits` vajab vahekaarti `Inventory Items`. Kogu loend on juhendis [Kõik seaded](/reference/settings/).

## Abi saamine

- Otsi nendest juhenditest selle lehe ülaosas oleva otsingukastiga.
- Küsi [foorumis](https://forum.manager.io).
