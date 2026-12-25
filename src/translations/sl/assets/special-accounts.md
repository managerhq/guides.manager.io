---
title: "Razčlenitveni konti"
description: "Prilagodljivo mesto za posojila, varščine, zadržane zneske in vse drugo, za kar potrebujete veliko ločenih saldov."
sourceHash: "d98f10bb54f2"
---
Včasih potrebujete veliko kontov iste vrste, vsakega s svojim saldom, ki niso ne stranke, ne dobavitelji, ne zaposleni in ne bančni računi. Če bi za vsakega ustvarili ločen konto v kontnem načrtu, bi bila vaša bilanca stanja nepregledna. To rešujejo razčlenitveni konti.

Razčlenitveni konto deluje kot stranka ali dobavitelj: ima svoj saldo, vsi razčlenitveni konti ene vrste pa se seštejejo v eno postavko v bilanci stanja.

## Za kaj so uporabni

| Uporaba | Vsak razčlenitveni konto je | Nadzorni konto pod |
|---|---|---|
| Posojila, ki ste jih najeli | Eno posojilo | Obveznosti |
| Posojila, ki ste jih dali | En posojilojemalec | Sredstva |
| Varščine, ki jih hranite za stranke ali najemnike | Ena stranka ali najemnik | Obveznosti |
| Varščine, ki ste jih plačali | En najemodajalec ali dobavitelj | Sredstva |
| Zadržani zneski po pogodbah | Ena pogodba | Sredstva ali obveznosti |
| Denar, ki ga hranite v skrbništvu za stranke | Ena stranka | Obveznosti |
| Konti posojil direktorjev ali delničarjev | Ena oseba | Obveznosti ali sredstva |
| Darilne kartice in dobroimetje v trgovini | Ena kartica ali stranka | Obveznosti |

Razčlenitveni konti so samo konti bilance stanja. Za prihodke ali stroške jih ni mogoče uporabiti.

## Nastavitev

1. Zavihek `Special Accounts` vključite z gumbom `Customize`.
2. Odločite se, kam v bilanci stanja spadajo. Privzeto se vsak razčlenitveni konto sešteva v eno postavko z imenom `Special Accounts` pod sredstvi. Za obveznosti ali za ločevanje različnih vrst ustvarite lastne nadzorne konte: `Settings` → `Control Accounts`, za razčlenitvene konte, `New Control Account`, z imenom, kot je »Obveznosti iz posojil«, in ustrezno skupino bilance stanja. Glejte [Nadzorni konti](/accountants/control-accounts/).
3. Kliknite `New Special Account`.

| Polje | Kaj vnesete |
|---|---|
| `Name` | Na primer »Posojilo za opremo, First Bank« |
| `Code` | Neobvezno |
| `Currency` | Če se saldo vodi v tuji valuti |
| `Tax Code` | Privzeta davčna koda (na zaslonu »Davek«) za transakcije na kontu, če jo želite |
| `Division` | Če uporabljate oddelke |
| `Control account` | Nadzorni konto, v katerega se sešteva |

## Uporaba

V katerikoli vrstici prejema, plačila, računa ali temeljnice izberite nadzorni konto (na primer »Obveznosti iz posojil«) in nato razčlenitveni konto.

::: example Posojilo
1. Nadzorni konto »Obveznosti iz posojil« pod obveznostmi. V njem razčlenitveni konto »Posojilo za opremo, First Bank«.
2. Posojilo prispe: prejem 30,000 na »Obveznosti iz posojil« → »Posojilo za opremo, First Bank«.
3. Vsak mesec odplačate 900, od tega je 200 obresti: plačilo z dvema vrsticama, 700 na razčlenitveni konto in 200 na konto »Stroški obresti«.

Zavihek `Special Accounts` prikazuje saldo, ki ga še dolgujete.
:::

::: example Varščina stranke
1. Nadzorni konto »Prejete varščine strank« pod obveznostmi. Po en razčlenitveni konto za vsako stranko.
2. Varščina je prejeta: prejem na razčlenitveni konto.
3. Varščina je vrnjena: plačilo na razčlenitveni konto.
:::

::: example Denar v skrbništvu
Upravnica nepremičnin pobira najemnine za lastnike stavb, za katere skrbi. Pod obveznostmi ustvari nadzorni konto »Obveznosti za sredstva v skrbništvu« in po en razčlenitveni konto za vsako nepremičnino. Prejeta najemnina gre na razčlenitveni konto nepremičnine. Denar, ki ga nakaže lastniku ali porabi za nepremičnino, gre z njega. Bilanca stanja prikazuje eno postavko ne glede na to, koliko nepremičnin upravlja, zavihek `Special Accounts` pa prikazuje, koliko hrani za vsako.
:::

::: example Dobroimetje v trgovini
1. Nadzorni konto »Dobroimetje v trgovini« pod obveznostmi. Po en razčlenitveni konto za vsako darilno kartico ali stranko.
2. Darilna kartica je prodana za 400: prejem na razčlenitveni konto.
3. Stranka kupi nekaj za 500 in uporabi kartico: prejem z dvema vrsticama, 500 na vaš konto prodaje in −400 na razčlenitveni konto. Stranka plača preostalih 100.

Razčlenitveni konto je spet na nič, zato istega dobroimetja ni mogoče uporabiti dvakrat. Saldo stranke lahko poiščete na zavihku `Special Accounts`, tudi če kartico pozabi.
:::

Ko razčlenitvenega konta ne potrebujete več, na primer ko je posojilo odplačano, ga uredite in označite `Inactive`. Dokler se nanj sklicujejo transakcije, ga ni mogoče izbrisati.

## Razčlenitveni konto ali kaj drugega?

| Potrebujete | Uporabite |
|---|---|
| Eno ali dve posojili | Zadostuje navaden konto obveznosti v kontnem načrtu |
| Veliko saldov iste vrste | Razčlenitvene konte |
| Saldo za vsakega lastnika | [Kapitalske račune](/assets/capital-accounts/) |
| Saldo za vsako stranko za blago in storitve | [Stranke](/sales/customers/) |
| Predplačilo stranke za račun | Strankin lastni konto: glejte [Prejemanje plačil](/sales/getting-paid/) |
