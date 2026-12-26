---
title: "API un piekļuves marķieri"
navTitle: "API"
description: "Ļaujiet citām programmām lasīt un rakstīt jūsu Manager datus. Ko API spēj, kā iegūt piekļuves marķieri un kur atrodama dokumentācija."
sourceHash: "c3dd9efe36f1"
---
Programmai Manager ir programmēšanas saskarne jeb API, kas ļauj citām programmām strādāt ar jūsu datiem: interneta veikals var veidot rēķinus, skripts var importēt darījumus, pārskatu rīks var nolasīt atlikumus.

API jums vajadzīgs tikai tad, ja jūs pats vai izstrādātājs, kas strādā jūsu uzdevumā, savienojat Manager ar kaut ko citu. Visnoderīgākais tas ir servera un mākoņa izdevumā, jo tos citas programmas var sasniegt tīklā.

## Ko tas spēj

Gandrīz visu, ko var izdarīt veidlapās:

- **Lasīt** sarakstus un atsevišķus ierakstus: klientus, rēķinus, kvītis (cilne „Ieņēmumi”), inventāra vienības, iestatījumus.
- **Izveidot, mainīt un dzēst** tos.
- **Lasīt pārskatus** un skatus.
- **Augšupielādēt pielikumus.**

Uz API attiecas tie paši noteikumi, kas uz ekrāniem. Tas ievēro bloķēšanas datumu un lietotāju atļaujas, un ieraksts, kas tiktu noraidīts ekrānā, tiek noraidīts arī caur API.

## Piekļuves marķieri

Programma sevi identificē ar piekļuves marķieri: tas ir noslēpums, kas aizstāj lietotājvārdu un paroli.

1. Atveriet uzņēmumu un dodieties uz `Settings` → `Access Tokens`.
2. Noklikšķiniet uz pogas `New Access Token` un piešķiriet marķierim nosaukumu, kas pasaka, kam tas paredzēts, piemēram, „Interneta veikals”.
3. Atveriet marķieri. Ekrānā redzama adrese, uz kuru sūtīt pieprasījumus, un noslēpums. Noslēpums tiek parādīts tikai vienu reizi: nokopējiet to tūlīt un glabājiet drošā vietā.

Katrai programmai piešķiriet savu marķieri, lai vienu varētu atsaukt, neietekmējot pārējos. Lai atsauktu piekļuvi, izdzēsiet marķieri.

::: warning Izturieties pret marķieri kā pret paroli
Ikviens, kam ir noslēpums, var lasīt un mainīt jūsu grāmatvedību. Nesūtiet to pa e-pastu, neievietojiet tīmekļa lapā un nesaglabājiet koda repozitorijā.
:::

## Dokumentācija

Ekrānā `Access Tokens` poga `API` atver jūsu instalācijas dokumentāciju. Tajā uzskaitītas visas darbības un katra ieraksta lauki OpenAPI formātā, ko prot nolasīt vairums izstrādātāju rīku.

Specifikācijas ir publicētas arī vietnē [www.manager.io](https://www.manager.io/extend/).

## Kā izskatās pieprasījumi

Pieprasījumi ir parasti HTTPS pieprasījumi, kas sūta un saņem JSON. Piekļuves marķiera noslēpums tiek sūtīts ar katru pieprasījumu galvenē `X-API-KEY`. Ierakstus identificē atslēga, un lauki, kas atsaucas uz citiem ierakstiem, piemēram, klients rēķinā, satur attiecīgā ieraksta atslēgu.

Vispārīgi:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Precīzus ceļus un lauku nosaukumus savai versijai skatiet dokumentācijā: tā tiek ģenerēta no pašas programmas un vienmēr ir aktuāla.

Ja sūtāt pieprasījumus ātrāk, nekā serveris tos pieņem, tas atbild ar statusu 429 un lūdz pēc sekundes mēģināt vēlreiz.

## Padomi izstrādātājiem

- **Izstrādājiet uz kopijas.** Importējiet dublējumu kā otru uzņēmumu un izstrādes laikā vērsiet savu programmu uz to.
- **Vispirms apskatiet īstu ierakstu.** Izveidojiet to ekrānā, nolasiet caur API un izmantojiet rezultātu kā paraugu tam, ko sūtīsiet.
- **Nosaukumi un kodi.** Ja jums vajadzīgs pašam savs, nemainīgs identifikators, pēc kura meklēt klientus, vienības un kontus, aizpildiet tiem lauku `Code`.
- **Neveiciet grāmatojumus virsgrāmatā (ekrānā „Galvenā grāmata”) tieši.** Veidojiet dokumentus: pārdošanas rēķinu, kvīti. Manager no tiem pats izveido grāmatojumus, tieši tāpat kā no dokumentiem, kas ievadīti ar roku. Skatiet [Ko grāmato katrs darījums](/reference/postings/).
- **Masveida imports bez koda.** Ja vajadzīgs vienreizējs imports, var pietikt ar funkciju `Batch Create` no izklājlapas: skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).

## Paplašinājumi izmanto to pašu API

[Paplašinājums](/customize/extensions/) ir tīmekļa lapa, kas tiek rādīta programmā Manager un izsauc šo API kā lietotājs, kurš ir pieteicies. Ja jums vajadzīgs rīks cilvēkiem, kas strādā ar Manager, nevis savienojums ar citu sistēmu, rakstiet paplašinājumu.

## Šie ceļveži ir pieejami mākslīgā intelekta aģentiem

Katrs šīs vietnes ceļvedis ir publicēts arī kā vienkāršs Markdown teksts. Satura rādītājs ir adresē [/llms.txt](/llms.txt), bet viss vienā failā atrodams adresē [/llms-full.txt](/llms-full.txt). Mākslīgā intelekta asistents, kas jums palīdz darbā ar Manager vai raksta integrāciju, var tos izlasīt.
