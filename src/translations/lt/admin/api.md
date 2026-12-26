---
title: "API ir prieigos žetonai"
navTitle: "API"
description: "Leiskite kitoms programoms skaityti ir rašyti jūsų Manager duomenis. Ką gali API, kaip gauti prieigos žetoną ir kur rasti žinyną."
sourceHash: "c3dd9efe36f1"
---
Manager turi programavimo sąsają (API), per kurią su jūsų duomenimis gali dirbti kitos programos: internetinė parduotuvė, kurianti sąskaitas faktūras, scenarijus, importuojantis operacijas, ataskaitų įrankis, skaitantis likučius.

API jums reikalinga tik tada, jei jūs patys arba jums dirbantis programuotojas jungiate Manager su kuo nors kitu. Naudingiausia ji serverio ir debesijos leidimuose, kuriuos kitos programos gali pasiekti per tinklą.

## Ką ji gali

Beveik viską, ką galima padaryti formose:

- **Skaityti** sąrašus ir pavienius įrašus: klientus, sąskaitas faktūras, įplaukas, atsargų prekes, nustatymus.
- **Kurti, atnaujinti ir naikinti** juos.
- **Skaityti ataskaitas** ir rodinius.
- **Įkelti priedus.**

Jai galioja tos pačios taisyklės kaip ir ekranams. Ji paiso užrakinimo datos ir naudotojų teisių, o įrašas, kuris būtų atmestas ekrane, atmetamas ir per API.

## Prieigos žetonai

Programa prisistato prieigos žetonu: tai paslaptis, atstojanti naudotojo vardą ir slaptažodį.

1. Atverkite įmonę ir eikite į `Settings` → `Access Tokens`.
2. Spustelėkite `New Access Token` ir suteikite žetonui pavadinimą, iš kurio aišku, kam jis skirtas, pavyzdžiui, „Internetinė parduotuvė“.
3. Atverkite žetoną. Ekrane rodomas adresas, kuriuo reikia siųsti užklausas, ir paslaptis. Paslaptis parodoma tik vieną kartą: nukopijuokite ją iš karto ir laikykite saugiai.

Kiekvienai programai sukurkite atskirą žetoną, kad galėtumėte atšaukti vieną, nepaveikdami kitų. Norėdami atšaukti prieigą, panaikinkite žetoną.

::: warning Su žetonu elkitės kaip su slaptažodžiu
Kiekvienas, turintis paslaptį, gali skaityti ir keisti jūsų apskaitą. Nesiųskite jos el. paštu, nedėkite į tinklalapį ir neįrašykite į kodo saugyklą.
:::

## Žinynas

Ekrane `Access Tokens` mygtukas `API` atveria jūsų pačių diegimo žinyną. Jame išvardytos visos operacijos ir kiekvieno įrašo laukai OpenAPI formatu, kurį skaito dauguma programuotojų įrankių.

Specifikacijos taip pat skelbiamos svetainėje [www.manager.io](https://www.manager.io/extend/).

## Kaip atrodo užklausos

Užklausos yra įprastos HTTPS užklausos, kuriomis siunčiami ir gaunami JSON duomenys. Prieigos žetono paslaptis siunčiama su kiekviena užklausa antraštėje `X-API-KEY`. Įrašai identifikuojami raktu, o laukuose, nurodančiuose kitus įrašus, pavyzdžiui, klientą sąskaitoje faktūroje, laikomas to įrašo raktas.

Bendrais bruožais:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Tikslių savo versijos kelių ir laukų pavadinimų ieškokite žinyne: jie generuojami iš pačios programos, todėl visada atitinka esamą būklę.

Jei siunčiate užklausas greičiau, nei serveris sutinka priimti, jis atsako būsena 429 ir paprašo pakartoti po sekundės.

## Patarimai programuotojams

- **Kurkite su kopija.** Importuokite atsarginę kopiją kaip antrą įmonę ir kurdami nukreipkite savo programą į ją.
- **Pirmiausia pažiūrėkite į tikrą įrašą.** Sukurkite jį ekrane, perskaitykite per API ir rezultatą naudokite kaip šabloną tam, ką siunčiate.
- **Pavadinimai ir kodai.** Jei jums reikia savo pastovaus identifikatoriaus, pagal kurį ieškotumėte klientų, prekių ir sąskaitų, užpildykite jų lauką `Code`.
- **Neregistruokite didžiosios knygos įrašų.** Kurkite dokumentus: pardavimo sąskaitą faktūrą, įplauką. Apskaitos įrašus Manager iš jų išveda pats, lygiai taip pat kaip iš ranka įvestų dokumentų. Žr. [Kokius įrašus sukuria kiekviena operacija](/reference/postings/).
- **Masinis importas be kodo.** Jei tai vienkartinis importas, gali visiškai pakakti funkcijos `Batch Create` ir skaičiuoklės: žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).

## Plėtiniai naudoja tą pačią API

[Plėtinys](/customize/extensions/) yra Manager viduje rodomas tinklalapis, kuris kreipiasi į šią API prisijungusio naudotojo vardu. Jei norite sukurti įrankį žmonėms, dirbantiems su Manager, o ne jungtį su kita sistema, rašykite plėtinį.

## Šie vadovai prieinami DI agentams

Kiekvienas šios svetainės vadovas skelbiamas ir kaip paprastas Markdown tekstas: rodyklė yra adresu [/llms.txt](/llms.txt), o viskas viename faile – adresu [/llms-full.txt](/llms-full.txt). Juos gali perskaityti DI asistentas, padedantis jums dirbti su Manager arba rašantis integraciją.
