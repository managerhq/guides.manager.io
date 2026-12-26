---
title: "El. paštas"
description: "Siųskite sąskaitas faktūras, klientų ataskaitas ir algalapius tiesiai iš Manager. Pašto serverio nustatymas ir šablonų rašymas."
sourceHash: "ade6c2793dca"
---
Kai el. paštas nustatytas, dokumentuose ir ataskaitose atsiranda mygtukas `Email`. Jį spustelėjus atidaromas laiškas su dokumentu, pridėtu PDF formatu ir paruoštu siųsti.

## Nustatymas

Eikite į `Settings` → `Email Settings` → `SMTP server`.

Lauke `Protocol` pasirinkite protokolą:

### SMTP

Naudokite savo el. pašto paslaugų teikėjo siunčiamo pašto serverį. Laiškai siunčiami iš jūsų adreso.

| Laukas | Ką įvesti |
|---|---|
| Serveris | Jūsų teikėjo siunčiamo pašto serveris, pavyzdžiui, `smtp.gmail.com` |
| `Port` | 465, 587 arba 25, kaip nurodo jūsų teikėjas |
| `Username` | Paprastai visas jūsų el. pašto adresas |
| `Password` | Jūsų el. pašto slaptažodis arba programos slaptažodis |
| `Email address` | Tik jei jūsų naudotojo vardas nėra el. pašto adresas |

El. pašto teikėjo pagalbos puslapiuose šie duomenys pateikiami skyriuje „SMTP nustatymai“.

Parinktys:

- `Send a copy of every email to this address`: taip kiekvieno laiško kopija lieka jūsų pašto dėžutėje.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: tik nuosavam pašto serveriui su savarankiškai pasirašytu sertifikatu. Naudodami Gmail, Outlook ir kitus teikėjus, palikite nepažymėtą.

Teikėjas gali riboti, kiek laiškų galite išsiųsti per dieną. Jei siunčiate daug arba norite atskirti sąskaitas faktūras nuo asmeninio pašto, programai Manager naudokite atskirą pašto dėžutę arba laiškų persiuntimo paslaugą.

::: warning Gmail, Yahoo, Outlook ir dviejų veiksmų prisijungimas
Teikėjai, naudojantys dviejų veiksmų patvirtinimą, čia nepriims jūsų įprasto slaptažodžio. Savo el. pašto paskyros saugos nustatymuose sukurkite **programos slaptažodį** ir naudokite jį.
:::

### HTTP

Laiškai siunčiami ne per jūsų pašto serverį, o internetu per persiuntimo paslaugą. Įveskite paslaugos adresą ir adresą lauke `Reply-to`, kad atsakymai pasiektų jus. Manager teikia nemokamą viešą paslaugą adresu `email.manager.io`. Tai praverčia, kai jūsų tinklas blokuoja SMTP arba kai nenorite kurti pašto dėžutės.

### Patikrinkite

Prieš spustelėdami `Update`, pasinaudokite mygtuku `Test email settings`. Jei patikrinimas nepavyksta, pranešime paprastai nurodoma priežastis: neteisingas slaptažodis, neteisingas prievadas arba teikėjas atmeta prisijungimą.

## Dokumento siuntimas

1. Atidarykite dokumentą arba ataskaitą mygtuku `View`.
2. Spustelėkite `Email`.
3. Laukas `To` užpildomas iš kliento, tiekėjo arba darbuotojo lauko `Email`. Jei siunčiate keliems gavėjams, adresus atskirkite kableliais arba kabliataškiais.
4. Patikrinkite lauką `Subject` ir laiško tekstą. Šiam vienam laiškui galite pakeisti abu.
5. Spustelėkite `Send`.

Dokumentas pridedamas PDF formatu. Šalia laiško rodoma PDF peržiūra, todėl tiksliai matote, ką gaus gavėjas.

Laiškas siunčiamas kaip formatuotas tekstas. Eilučių lūžiai išlieka, veikia ir paprastas Markdown: `**bold**` išsiunčiamas paryškintu šriftu.

### Kartu siunčiami papildomi failai

Prie įrašo prisegtus failus galima išsiųsti tame pačiame laiške. Pirmiausia prisekite juos dokumento peržiūros ekrane: žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/). Tada el. laiško ekrane šalia PDF rodomas kiekvienas failas su žymimuoju langeliu. Pažymėkite tuos, kuriuos norite pridėti.

::: example
El. paštu siunčiate pardavimo pasiūlymą dėl apšvietimo įrengimo. Brėžinys ir sutarties sąlygos prisegti prie pasiūlymo, todėl pažymite abu, ir klientas gauna tris failus: pasiūlymą, brėžinį ir sąlygas.
:::

## Šablonai

Kad nereikėtų kaskart rašyti to paties laiško, kiekvienai dokumentų rūšiai nustatykite numatytąją antraštę ir tekstą.

Eikite į `Settings` → `Email Settings` → `Email Templates`. Yra šablonai pardavimo pasiūlymams, užsakymams ir sąskaitoms faktūroms, kreditinėms sąskaitoms, pristatymo aktams, klientų ataskaitoms, pirkimo pasiūlymams, užsakymams ir sąskaitoms faktūroms, debetiniams dokumentams, įplaukoms, mokėjimams ir algalapiams. Kiekvienas šablonas atsiranda sąraše, kai įjungiamas atitinkamas skirtukas.

Kiekviename šablone yra laukai `Subject` ir `Message body`. Prieš siųsdami kiekvieną laišką vis tiek galite pakeisti abu.

Kuriant laišką pakeičiama viena vietos rezervavimo žymė: `{{reference}}`, dokumento numeris. Įrašykite ją tiksliai taip, be tarpų riestiniuose skliaustuose. Ji veikia ir antraštėje, ir tekste.

::: example Pardavimo sąskaitos faktūros šablonas
**Antraštė:** Sąskaita faktūra {{reference}} iš Northwind Traders

**Tekstas:**
Gerbiamas kliente,

siunčiame jūsų sąskaitą faktūrą. Mokėjimo duomenys nurodyti sąskaitos faktūros apačioje.

Dėkojame, kad bendradarbiaujate su mumis.
:::

Vietos rezervavimo žymių kliento vardui ar sumai nėra. Formuluokite tekstą bendrai arba prieš siųsdami įrašykite vardą ranka.

Jei kam nors šablono nėra, pavyzdžiui, finansinei ataskaitai, laiško antraštė bus jos pavadinimas, o tekstas – tuščias.

## Išsiųstų laiškų žurnalas

Kiekvienas išsiųstas laiškas užregistruojamas. Įmonės lango viršuje dešinėje atidarykite `Emails` ir pamatysite, kas, kam ir kada buvo išsiųsta. Jei laiškus siunčia keli naudotojai, sąrašą galima filtruoti pagal naudotoją išskleidžiamajame sąraše. `View` parodo laišką tokį, koks jis buvo išsiųstas. Išsiųstų laiškų redaguoti negalima.

Žurnalas rodo, kad Manager perdavė laišką pašto serveriui. Jis neparodo, ar gavėjas laišką atidarė.

## Daugelio laiškų siuntimas iš karto

Mygtuko, kuris vienu kartu išsiųstų visas sąskaitas faktūras, nėra. Jei norite išsiųsti klientų ataskaitas visiems klientams, atidarykite kiekvieną ataskaitą ir išsiųskite ją. Masiniam spausdinimui skirta `Batch View`: ji parodo daug dokumentų viename puslapyje, žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).

## Jei laiškai nepasiekia gavėjų

| Požymis | Ką patikrinti |
|---|---|
| Patikrinimas nepavyksta dėl prisijungimo klaidos | Naudotojo vardą, slaptažodį, programos slaptažodį |
| Patikrinimas nepavyksta dėl ryšio klaidos | Serverio pavadinimą ir prievadą. Prievadą gali blokuoti jūsų tinklas arba interneto paslaugų teikėjas: pabandykite 587 |
| Išsiųsta, bet klientai negauna | Jų šlamšto aplanką. Geriausiai laiškai pristatomi, kai siunčiate iš savo domeno adreso per savo teikėją |
| Nėra mygtuko `Email` | El. pašto nustatymai dar neišsaugoti |
