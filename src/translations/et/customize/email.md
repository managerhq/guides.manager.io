---
title: "E-post"
description: "Saada arveid, väljavõtteid ja palgalipikuid otse Managerist. Meiliserveri seadistamine ja mallide kirjutamine."
sourceHash: "ade6c2793dca"
---
Kui e-post on seadistatud, ilmub dokumentidele ja aruannetele nupp `Email`. Sellel klõpsates avaneb kiri, millele dokument on PDF-ina juba lisatud ja mille võib kohe ära saata.

## Seadistamine

Ava `Settings` → `Email Settings` → `SMTP server`.

Vali `Protocol`:

### SMTP

Kasuta oma e-posti teenusepakkuja väljuva posti serverit. Kirjad lähevad välja sinu enda aadressilt.

| Väli | Mida sisestada |
|---|---|
| Server | Sinu teenusepakkuja väljuva posti server, näiteks `smtp.gmail.com` |
| `Port` | 465, 587 või 25, nagu teenusepakkuja ette näeb |
| `Username` | Tavaliselt sinu täielik e-posti aadress |
| `Password` | Sinu e-posti salasõna või rakenduse salasõna |
| `Email address` | Ainult siis, kui kasutajanimi ei ole e-posti aadress |

Teenusepakkuja abilehtedel leiad need andmed jaotisest „SMTP seaded“.

Valikud:

- `Send a copy of every email to this address`: nii jääb igast kirjast jälg sinu enda postkasti.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: ainult sinu enda meiliserveri jaoks, millel on iseallkirjastatud sertifikaat. Gmaili, Outlooki ja teiste teenusepakkujate puhul jäta see märkimata.

Teenusepakkuja võib piirata, mitu kirja päevas saad saata. Kui saadad palju kirju või tahad arved isiklikust postist lahus hoida, kasuta Manageri jaoks eraldi postkasti või meilide edastusteenust.

::: warning Gmail, Yahoo, Outlook ja kaheastmeline sisselogimine
Teenusepakkujad, kes kasutavad kaheastmelist kinnitamist, ei võta siin vastu sinu tavalist salasõna. Loo oma e-posti konto turvaseadetes **rakenduse salasõna** ja kasuta seda.
:::

### HTTP

Saadab kirjad sinu enda meiliserveri asemel veebipõhise edastusteenuse kaudu. Sisesta teenuse aadress ja `Reply-to` aadress, et vastused jõuaksid sinuni. Manager pakub tasuta avalikku teenust aadressil `email.manager.io`. Sellest on abi, kui sinu võrk blokeerib SMTP või kui sa ei taha postkasti seadistada.

### Testimine

Enne nupu `Update` klõpsamist kasuta nuppu `Test email settings`. Kui test ebaõnnestub, ütleb teade tavaliselt ka põhjuse: vale salasõna, vale port või teenusepakkuja keeldub sisselogimisest.

## Dokumendi saatmine

1. Ava dokument või aruanne nupuga `View`.
2. Klõpsa nuppu `Email`.
3. Väli `To` täidetakse kliendi, tarnija või töötaja väljalt `Email`. Mitmele inimesele saatmiseks eralda aadressid koma või semikooloniga.
4. Kontrolli välja `Subject` ja kirja teksti. Mõlemat saad selle ühe kirja jaoks muuta.
5. Klõpsa nuppu `Send`.

Dokument lisatakse kirjale PDF-ina. Kirja kõrval kuvatakse PDF-i eelvaade, nii et näed täpselt, mida saaja kätte saab.

Kiri saadetakse vormindatud tekstina. Reavahetused säilivad ja lihtne Markdown toimib: `**bold**` saadetakse paksus kirjas.

### Lisafailide kaasasaatmine

Kirje juurde lisatud failid saab saata sama kirjaga. Lisa need kõigepealt dokumendi vaatekuval: vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/). Seejärel on e-kirja kuval PDF-i kõrval iga fail koos märkeruuduga. Märgi need, mida tahad kaasa saata.

::: example
Saadad e-postiga valgustuse paigaldamise hinnapakkumuse. Joonis ja lepingutingimused on hinnapakkumuse juurde lisatud, seega märgid mõlemad ja klient saab kolm faili: hinnapakkumuse, joonise ja tingimused.
:::

## Mallid

Et sa ei peaks iga kord sama teksti tippima, määra igale dokumendiliigile vaiketeema ja vaiketekst.

Ava `Settings` → `Email Settings` → `Email Templates`. Mall on olemas hinnapakkumiste, müügitellimuste ja müügiarvete, müügi-kreeditarvete, saatelehtede, kliendi väljavõtete (Manageris „Müügireskontro“), ostukalkulatsioonide, ostutellimuste ja ostuarvete, ostu-kreeditarvete, laekumiste, tasumiste ja palgalipikute jaoks. Iga mall ilmub loendisse siis, kui selle vahekaart on sisse lülitatud.

Igal mallil on `Subject` ja `Message body`. Mõlemat saad iga kirja puhul enne saatmist veel muuta.

Kirja loomisel asendatakse üks kohatäide: `{{reference}}` ehk dokumendi number. Tipi see täpselt nii, ilma tühikuteta looksulgude sees. See toimib nii teemas kui ka kirja tekstis.

::: example Müügiarve mall
**Teema:** Arve {{reference}} ettevõttelt Northwind Traders

**Kiri:**
Lugupeetud klient

Saadame teile arve, mille leiate manusest. Makseandmed on arve allosas.

Täname, et olete meie klient.
:::

Kliendi nime ega summa jaoks kohatäiteid ei ole. Hoia sõnastus üldine või lisa nimi enne saatmist käsitsi.

Kõik, millel malli ei ole, näiteks finantsaruanne, saab teemaks oma pealkirja ja kirja tekst jääb tühjaks.

## Saadetud kirjade logi

Iga saadetud kiri salvestatakse. Ava ettevõtte ülaosas paremal `Emails`, et näha, mida, kellele ja millal saadeti. Kui kirju saadab mitu kasutajat, saab loendit rippmenüüst kasutaja järgi filtreerida. `View` näitab kirja sellisena, nagu see saadeti. Saadetud kirju ei saa muuta.

Logi näitab, et Manager andis kirja meiliserverile üle. See ei ütle, kas saaja kirja avas.

## Paljude kirjade saatmine korraga

Arvete jaoks ei ole nuppu, mis saadaks kõik korraga. Kõigile klientidele väljavõtete saatmiseks ava iga väljavõte ja saada see. Hulgi printimiseks näitab `Batch View` palju dokumente ühel lehel: vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).

## Kui kirjad ei jõua kohale

| Sümptom | Mida kontrollida |
|---|---|
| Test ebaõnnestub sisselogimisveaga | Kasutajanimi, salasõna, rakenduse salasõna |
| Test ebaõnnestub ühendusveaga | Serveri nimi ja port. Sinu võrk või internetiteenuse pakkuja võib pordi blokeerida: proovi 587 |
| Kiri on saadetud, kuid kliendid ei saa seda kätte | Nende rämpspostikaust. Kõige paremini jõuavad kohale kirjad, mis on saadetud sinu enda domeeni aadressilt sinu enda teenusepakkuja kaudu |
| Nuppu `Email` ei ole | E-posti seadeid ei ole veel salvestatud |
