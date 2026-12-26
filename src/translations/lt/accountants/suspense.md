---
title: "Tranzitinė sąskaita"
description: "Kas yra tranzitinė sąskaita, dėl ko į ją patenka sumos ir kaip ją išvalyti."
sourceHash: "a7119c5a9774"
---
`Suspense` yra vieta, kur Manager padeda sumą, kai nežino, kam ji priklauso. Ji leidžia išsaugoti nebaigtą darbą nesuardant apskaitos balanso.

Ji rodoma skirtuke `Summary`, po antrašte `Equity`, tik tada, kai turi likutį. **Sutvarkytoje apskaitoje tranzitinės sąskaitos eilutės nėra.**

Sąskaitos `Suspense` negalite sukurti, pervadinti, perkelti ar ištrinti, ir sąskaitų plane ji nerodoma. Jei formos tuščiame sąskaitos lauke pilkai rodoma `Suspense`, ten suma ir pateks, kol ko nors nepasirinksite.

## Dėl ko sumos patenka į tranzitinę sąskaitą

| Priežastis | Kaip ištaisyti |
|---|---|
| Įplaukos, mokėjimo ar sąskaitos faktūros eilutėje nenurodytas nei laukas `Account`, nei laukas `Item` | Atverkite dokumentą ir pasirinkite sąskaitą |
| Importuotos banko operacijos, kurios dar nesuskirstytos | Suskirstykite jas: žr. [Banko išrašų importavimas](/banking/import-bank-statements/) |
| Eilutėje naudojama suminė sąskaita, bet trūksta subsąskaitos, pavyzdžiui, `Accounts receivable` be kliento arba `Fixed assets, at cost` be turto vieneto | Pasirinkite klientą, tiekėją, turto vienetą, darbuotoją ar kitą subsąskaitą |
| Žurnalo įrašas, kurio debeto ir kredito sumos skiriasi | Pataisykite įrašą |
| Įplauka arba mokėjimas, kuriame pažymėta `Fixed total`, o eilučių suma nesutampa su bendra suma | Pataisykite eilutes arba bendrą sumą |
| Įplauka arba mokėjimas, kuriame nepasirinkta banko sąskaita | Pasirinkite sąskaitą |
| Ne atsargų prekė ar paslauga, kuriai nenustatyta sąskaita | Nustatykite jos sąskaitą skiltyje `Settings` → `Non-inventory Items` |
| Algalapio įrašas, kuriam nenustatyta sąskaita | Nustatykite sąskaitą skiltyje `Settings` → `Payslip Items` |
| Avanso apyskaita, kurios lauke `Paid by` nieko nepasirinkta | Atverkite apyskaitą ir pasirinkite, kas mokėjo |

## Išvalykite ją

1. Skirtuke `Summary` spustelėkite sąskaitos `Suspense` likutį.
2. Manager išvardija visas operacijas, iš kurių jis susidaro.
3. Kiekvieną atverkite mygtuku `Edit` ir užbaikite.

Kai pataisoma paskutinė, eilutė dingsta.

::: warning Nevalykite tranzitinės sąskaitos žurnalo įrašu
Žurnalo įrašas, perkeliantis likutį kitur, eilutę panaikina, bet kiekvieną klaidingą operaciją palieka tokią, kokia buvo. Tada ir balansas, ir pelno (nuostolių) ataskaita yra neteisingi, o problemas rasti daug sunkiau. Taisykite pačias operacijas.
:::

::: tip Daug iš karto
Jei tranzitinėje sąskaitoje dėl tos pačios priežasties yra dešimtys operacijų, pavyzdžiui, šimtai importuotų banko eilučių, netaisykite jų po vieną. Importuotoms eilutėms naudokite [banko taisykles](/banking/bank-rules/), o visam kitam – funkciją `Batch Update`. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).
:::

## Ar kada nors verta tyčia registruoti sumą tranzitinėje sąskaitoje?

Kartais, trumpam. Jei gaunate pinigų ir dar nežinote, už ką jie, geriau juos užregistruoti be sąskaitos nei spėlioti: suma liks sąskaitoje `Suspense`, kur jos nepamiršite. Kai sužinosite, grįžkite ir pataisykite.

Nenaudokite jos kaip nuolatinės vietos kam nors laikyti ir išvalykite ją prieš rengdami ataskaitas mokesčių deklaracijai ar savo buhalteriui.
