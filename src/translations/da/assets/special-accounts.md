---
title: "Særlige konti"
description: "Et fleksibelt sted til lån, deposita, tilbageholdte beløb og alt andet, hvor du har brug for mange separate saldi."
sourceHash: "d98f10bb54f2"
---
Nogle gange har du brug for mange konti af samme slags, hver med sin egen saldo, som hverken er kunder, leverandører, medarbejdere eller bankkonti. Hvis du oprettede en særskilt konto i kontoplanen for hver af dem, ville din balance blive uoverskuelig. Det løser særlige konti.

En særlig konto fungerer som en kunde eller en leverandør: Den har sin egen saldo, og alle særlige konti af samme slags lægges sammen i én linje på balancen.

## Hvad de er gode til

| Anvendelse | Hver særlig konto er | Samlekonto under |
|---|---|---|
| Lån, du har optaget | Ét lån | Passiver |
| Lån, du har ydet | Én låntager | Aktiver |
| Deposita, du har modtaget fra kunder eller lejere | Én kunde eller lejer | Passiver |
| Deposita, du har betalt | Én udlejer eller leverandør | Aktiver |
| Tilbageholdte beløb på kontrakter | Én kontrakt | Aktiver eller passiver |
| Penge, du forvalter for klienter | Én klient | Passiver |
| Mellemregningskonti med direktører eller kapitalejere | Én person | Passiver eller aktiver |
| Gavekort og tilgodebeviser | Ét kort eller én kunde | Passiver |

Særlige konti er udelukkende balancekonti. De kan ikke bruges til indtægter eller udgifter.

## Opsætning

1. Slå `Special Accounts` til under `Customize`.
2. Beslut, hvor de hører hjemme på balancen. Som standard indgår alle særlige konti i én linje, der hedder `Special Accounts`, under aktiver. Til gæld, som Manager viser under passiver, eller for at adskille forskellige slags opretter du egne samlekonti: `Settings` → `Control Accounts`, for særlige konti, `New Control Account`, med et navn som »Lånegæld« og den rigtige gruppe på balancen. Se [Samlekonti](/accountants/control-accounts/).
3. Klik på `New Special Account`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Name` | For eksempel »Lån til udstyr, First Bank« |
| `Code` | Valgfrit |
| `Currency` | Hvis saldoen føres i fremmedvaluta |
| `Tax Code` | En standardmomskode for transaktioner på kontoen, hvis der er nogen |
| `Division` | Hvis du bruger afdelinger |
| `Control account` | Den samlekonto, den indgår i |

## Brug den

På en linje på en indbetaling (i Manager: »Kvittering«), en betaling, en faktura eller en postering vælger du samlekontoen (for eksempel »Lånegæld«) og derefter den særlige konto.

::: example Et lån
1. Samlekontoen »Lånegæld« under passiver. Den særlige konto »Lån til udstyr, First Bank« under den.
2. Lånet kommer ind: en indbetaling på 30,000 til »Lånegæld« → »Lån til udstyr, First Bank«.
3. Hver måned betaler du 900 tilbage, hvoraf 200 er renter: en betaling med to linjer, 700 til den særlige konto og 200 til en konto »Renteudgifter«.

Fanen `Special Accounts` viser den saldo, du stadig skylder.
:::

::: example En kundes depositum
1. Samlekontoen »Modtagne deposita fra kunder« under passiver. Én særlig konto pr. kunde.
2. Depositum modtaget: en indbetaling til den særlige konto.
3. Depositum betalt tilbage: en betaling til den særlige konto.
:::

::: example Penge, der forvaltes for andre
En ejendomsadministrator opkræver husleje for ejerne af de ejendomme, hun administrerer. Hun opretter en samlekonto »Skyldige klientmidler« under passiver og én særlig konto for hver ejendom. Modtaget husleje går til ejendommens særlige konto. Penge, der betales videre til ejeren eller bruges på ejendommen, tages fra den. Balancen viser én linje, uanset hvor mange ejendomme hun administrerer, og fanen `Special Accounts` viser, hvad der forvaltes for hver enkelt.
:::

::: example Tilgodebeviser
1. Samlekontoen »Tilgodebeviser« under passiver. Én særlig konto for hvert gavekort eller hver kunde.
2. Et gavekort sælges for 400: en indbetaling til den særlige konto.
3. Kunden køber noget for 500 og bruger kortet: en indbetaling med to linjer, 500 til din salgskonto og −400 til den særlige konto. Kunden betaler de resterende 100.

Den særlige konto er tilbage på nul, så det samme tilgodehavende kan ikke bruges to gange. Du kan slå en kundes saldo op på fanen `Special Accounts`, også selvom kunden har glemt kortet.
:::

Når en særlig konto ikke skal bruges mere, for eksempel et lån, der er betalt tilbage, så redigér den, og sæt flueben i `Inactive`. Den kan ikke slettes, så længe transaktioner henviser til den.

## Særlig konto eller noget andet?

| Du har brug for | Brug |
|---|---|
| Et eller to lån | En almindelig gældskonto i kontoplanen er nok |
| Mange saldi af samme slags | Særlige konti |
| En saldo pr. ejer | [Kapitalkonti](/assets/capital-accounts/) |
| En saldo pr. kunde for varer og ydelser | [Kunder](/sales/customers/) |
| En forudbetaling fra en kunde til en faktura | Kundens egen konto: se [Sådan får du dine penge](/sales/getting-paid/) |
