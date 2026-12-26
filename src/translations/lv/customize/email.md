---
title: "E-pasts"
description: "Sūtiet rēķinus, klientu izrakstus un algas lapas tieši no Manager. Pasta servera iestatīšana un veidņu rakstīšana."
sourceHash: "ade6c2793dca"
---
Kad e-pasts ir iestatīts, dokumentos un pārskatos parādās poga `Email`. Noklikšķinot uz tās, tiek atvērts ziņojums, kuram dokuments pievienots PDF formātā un kurš ir gatavs nosūtīšanai.

## Iestatīšana

Atveriet `Settings` → `Email Settings` → `SMTP server`.

Izvēlieties vērtību laukā `Protocol`:

### SMTP

Izmantojiet sava e-pasta pakalpojumu sniedzēja izejošā pasta serveri. Ziņojumi tiek sūtīti no jūsu pašu adreses.

| Lauks | Kas jāievada |
|---|---|
| Serveris | Jūsu pakalpojumu sniedzēja izejošā pasta serveris, piemēram, `smtp.gmail.com` |
| `Port` | 465, 587 vai 25, kā norādījis jūsu pakalpojumu sniedzējs |
| `Username` | Parasti jūsu pilnā e-pasta adrese |
| `Password` | Jūsu e-pasta parole vai lietotnes parole |
| `Email address` | Tikai tad, ja jūsu lietotājvārds nav e-pasta adrese |

E-pasta pakalpojumu sniedzēja palīdzības lapās šie dati atrodami sadaļā „SMTP iestatījumi”.

Iespējas:

- `Send a copy of every email to this address`: tā jums paliek ieraksts pašu pastkastē.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: tikai jūsu pašu pasta serverim ar pašparakstītu sertifikātu. Gmail, Outlook un citiem pakalpojumu sniedzējiem atstājiet to neatzīmētu.

Pakalpojumu sniedzējs var ierobežot dienā nosūtāmo ziņojumu skaitu. Ja sūtāt daudz vai vēlaties turēt rēķinus atsevišķi no personīgā pasta, izmantojiet programmai Manager atsevišķu pastkasti vai pasta retranslācijas pakalpojumu.

::: warning Gmail, Yahoo, Outlook un divpakāpju pieteikšanās
Pakalpojumu sniedzēji, kas izmanto divpakāpju verifikāciju, šeit nepieņems jūsu parasto paroli. Sava e-pasta konta drošības iestatījumos izveidojiet **lietotnes paroli** un izmantojiet to.
:::

### HTTP

Ziņojumi tiek sūtīti nevis caur jūsu pašu pasta serveri, bet caur retranslācijas pakalpojumu tīmeklī. Ievadiet pakalpojuma adresi un adresi laukā `Reply-to`, lai atbildes nonāktu pie jums. Manager uztur bezmaksas publisku pakalpojumu adresē `email.manager.io`. Tas noder, ja jūsu tīkls bloķē SMTP vai ja nevēlaties iestatīt pastkasti.

### Pārbaude

Pirms noklikšķināt uz `Update`, izmantojiet `Test email settings`. Ja pārbaude neizdodas, ziņojumā parasti ir norādīts iemesls: nepareiza parole, nepareizs ports vai pakalpojumu sniedzējs noraida pieteikšanos.

## Dokumenta nosūtīšana

1. Atveriet dokumentu vai pārskatu ar `View`.
2. Noklikšķiniet uz `Email`.
3. Lauks `To` tiek aizpildīts no klienta, piegādātāja vai darbinieka lauka `Email`. Lai sūtītu vairākiem adresātiem, atdaliet adreses ar komatiem vai semikoliem.
4. Pārbaudiet lauku `Subject` un ziņojumu. Abus varat mainīt tieši šim e-pasta ziņojumam.
5. Noklikšķiniet uz `Send`.

Dokuments tiek pievienots PDF formātā. Blakus ziņojumam ir redzams PDF priekšskatījums, tāpēc redzat tieši to, ko saņems adresāts.

Ziņojums tiek nosūtīts kā formatēts teksts. Rindu pārtraukumi tiek saglabāti, un darbojas vienkāršs Markdown: `**bold**` tiek nosūtīts treknrakstā.

### Pavadošo failu nosūtīšana kopā ar dokumentu

Ierakstam pievienotos failus var nosūtīt tajā pašā e-pasta ziņojumā. Vispirms pievienojiet tos dokumenta skatīšanas ekrānā: skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/). Pēc tam e-pasta ekrānā blakus PDF ir uzskaitīts katrs fails ar izvēles rūtiņu. Atzīmējiet tos, kas jāiekļauj.

::: example
Jūs pa e-pastu sūtāt pārdošanas piedāvājumu apgaismojuma ierīkošanai. Piedāvājumam ir pievienots rasējums un līguma noteikumi, tāpēc atzīmējat abus, un klients saņem trīs failus: piedāvājumu, rasējumu un noteikumus.
:::

## Veidnes

Lai katru reizi nebūtu jāraksta viens un tas pats ziņojums, katram dokumentu veidam iestatiet noklusējuma tēmu un ziņojumu.

Atveriet `Settings` → `Email Settings` → `Email Templates`. Veidnes ir paredzētas pārdošanas piedāvājumiem, pasūtījumiem un rēķiniem, kredītrēķiniem (ekrānā „Kredīta Piezīmes”), piegādes pavadzīmēm (ekrānā „Piegādes piezīme”), klientu izrakstiem, pirkuma piedāvājumiem, pasūtījumiem un rēķiniem, debeta piezīmēm, kvītīm (cilne „Ieņēmumi”), maksājumiem un algas lapām. Katra veidne parādās sarakstā, tiklīdz ir ieslēgta attiecīgā cilne.

Katrai veidnei ir `Subject` un `Message body`. Abus joprojām varat mainīt katrā e-pasta ziņojumā pirms nosūtīšanas.

E-pasta ziņojuma izveides brīdī tiek aizstāts viens vietturis: `{{reference}}`, dokumenta atsauces numurs. Rakstiet to tieši tā, bez atstarpēm figūriekavās. Tas darbojas gan tēmā, gan ziņojumā.

::: example Pārdošanas rēķina veidne
**Tēma:** Rēķins {{reference}} no Northwind Traders

**Ziņojums:**
Cienījamais klient!

Pielikumā nosūtām jūsu rēķinu. Maksājuma rekvizīti norādīti rēķina apakšā.

Paldies par sadarbību.
:::

Klienta vārdam vai summai vietturu nav. Rakstiet tekstu vispārīgi vai pirms nosūtīšanas pierakstiet vārdu ar roku.

Dokumentam bez veidnes, piemēram, finanšu pārskatam, tēmā sākumā ir tā nosaukums, bet ziņojums ir tukšs.

## Nosūtīto e-pasta ziņojumu žurnāls

Katrs nosūtītais ziņojums tiek reģistrēts. Atveriet `Emails` uzņēmuma augšējā labajā stūrī, lai redzētu, kas, kam un kad ir nosūtīts. Ja e-pastu sūta vairāki lietotāji, ar nolaižamo sarakstu var filtrēt pēc lietotāja. `View` parāda ziņojumu tādu, kāds tas tika nosūtīts. Nosūtītos e-pasta ziņojumus nevar rediģēt.

Žurnāls rāda, ka Manager ir nodevis ziņojumu pasta serverim. Tas neparāda, vai adresāts ziņojumu ir atvēris.

## Daudzu ziņojumu nosūtīšana uzreiz

Rēķiniem nav pogas, kas ļautu „nosūtīt visiem” uzreiz. Lai nosūtītu paziņojumus visiem klientiem, atveriet katru paziņojumu un nosūtiet to. Drukāšanai vairumā `Batch View` parāda daudzus dokumentus vienā lapā: skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).

## Ja e-pasta ziņojumi nepienāk

| Pazīme | Pārbaudiet |
|---|---|
| Pārbaude neizdodas ar pieteikšanās kļūdu | Lietotājvārdu, paroli, lietotnes paroli |
| Pārbaude neizdodas ar savienojuma kļūdu | Servera nosaukumu un portu. Jūsu tīkls vai interneta pakalpojumu sniedzējs var bloķēt portu: izmēģiniet 587 |
| Nosūtīts, bet klienti nesaņem | Viņu mēstuļu mapi. Vislabāk ziņojumi tiek piegādāti, ja sūtāt no sava domēna adreses caur savu pakalpojumu sniedzēju |
| Nav pogas `Email` | E-pasta iestatījumi vēl nav saglabāti |
