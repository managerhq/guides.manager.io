---
title: "Deebet ja kreedit"
description: "Mida need kaks sõna tähendavad, üks reegel, mis katab kõik juhud, ja viktoriin, mis aitab selle meelde jätta."
sourceHash: "a68ec4320b0d"
---
Deebet ja kreedit on iga kande kaks poolt. Need ajavad inimesi segadusse, sest igapäevakeeles kasutatakse neid sõnu teisiti („krediteerisime teie kontot“ kõlab nagu hea uudis). Raamatupidamises ei ole neil head ega halba tähendust. Need on lihtsalt **vasak** ja **parem**.

## Reegel

Kandes loetletakse kontod ja iga konto juurde pannakse summa kas deebet- või kreeditpoolele. Deebetite kogusumma peab võrduma kreeditite kogusummaga.

Kumb pool kontot suurendab, sõltub konto liigist:

| Konto liik | Suureneb | Väheneb |
|---|---|---|
| Vara | Deebetis | Kreeditis |
| Kulu | Deebetis | Kreeditis |
| Kohustis | Kreeditis | Deebetis |
| Omakapital | Kreeditis | Deebetis |
| Tulu | Kreeditis | Deebetis |

Üks viis seda meeles pidada: **varad ja kulud näitavad, kuhu raha läks, seega asuvad need deebetpoolel. Kohustised, omakapital ja tulud näitavad, kust raha tuli, seega asuvad need kreeditpoolel.**

<div data-widget="dc-rule"></div>

## Kust see reegel tuleb

Tabel ei ole suvaline. Alusta raamatupidamise põhivõrrandist:

Varad = Kohustised + Omakapital

Kasum kuulub omanikele, nii et seni, kuni seda pole omakapitali hulka arvatud, suurendavad tulud paremat poolt ja kulud vähendavad seda:

Varad = Kohustised + Omakapital + Tulud − Kulud

Vii kulud teisele poole:

**Varad + Kulud = Kohustised + Omakapital + Tulud**

Vasakul olevad kontoliigid suurenevad deebetis, mis tähendab „vasakut“. Paremal olevad liigid suurenevad kreeditis, mis tähendab „paremat“. Kuna igas kandes on deebetid ja kreeditid võrdsed, jäävad kaks poolt võrdseks pärast iga tehingut.

## Kande lugemine

Siin on 1,200 suurune maksetähtajaga müük kandena:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved | 1,200.00 | |
| Müük | | 1,200.00 |

Loe seda nii: „Klient võlgneb meile 1,200 rohkem (vara suurenes, seega deebet). Me teenisime 1,200 (tulu suurenes, seega kreedit).“

Ja kui klient maksab:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Raha ja raha lähendid | 1,200.00 | |
| Laekumata müügiarved | | 1,200.00 |

„Pangakonto saldo suurenes (vara deebetisse). Klient ei ole meile enam võlgu (vara kreeditisse, et seda vähendada).“

## Miks pangakonto väljavõte tundub olevat tagurpidi

Pangakonto väljavõte näitab raha, mille sa kontole paned, kreeditina. Sinu raamatupidamine näitab seda deebetina. Mõlemal on õigus. Väljavõte on kirjutatud panga vaatenurgast: sinu hoius on raha, mille pank sulle võlgneb, ehk panga kohustis, ja kohustised suurenevad kreeditis. Sinu raamatupidamises on sama raha vara.

## Harjuta

Kümme igapäevast sündmust. Vali iga sündmuse puhul konto, mida debiteeritakse, ja konto, mida krediteeritakse.

<div data-widget="dc-quiz"></div>

## Kas mul on seda Manageri kasutamiseks vaja?

Igapäevatöös ei ole. Kui sisestad rendi tasumise, teab Manager, et pangakonto väheneb ja kulu suureneb. Sina valid konto ja Manager määrab pooled.

Seda on vaja kolmes kohas:

- **Pearaamatu kanded**, kus sa sisestad deebetid ja kreeditid ise. Vaata [Pearaamatu kanded](/accountants/journal-entries/).
- Mõne konto **algsaldod**, mille puhul Manager küsib, kas saldo on deebetis või kreeditis. Varad on deebetis. Kohustised ja omakapital on kreeditis.
- **Pearaamatu lugemine.** Klõpsa vahekaardil `Summary` ükskõik millisel arvul ja Manager loetleb selle taga olevad tehingud koos veergudega `Debit` ja `Credit`.

::: tip Kiire kontroll
Kui sa pole kindel, kummale poole summa kuulub, küsi endalt, mis juhtus pangakontoga, sest see on lihtne: sissetulev raha on deebet, väljaminev raha on kreedit. Teine konto läheb vastaspoolele.
:::
