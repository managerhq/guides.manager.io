---
title: "Erikontod"
description: "Paindlik koht laenude, tagatisrahade, kinnipeetud garantiisummade ja kõige muu jaoks, mille puhul vajad palju eraldi saldosid."
sourceHash: "d98f10bb54f2"
---
Mõnikord on vaja palju sama liiki kontosid, igaüks oma saldoga, mis ei ole ei kliendid, tarnijad, töötajad ega pangakontod. Kui looksid igaühe jaoks kontoplaanis eraldi konto, muutuks bilanss kirjuks. Erikontod lahendavad selle.

Erikonto toimib nagu klient või tarnija: sellel on oma saldo ja kõik ühte liiki erikontod moodustavad bilansis kokku ühe rea.

## Milleks need sobivad

| Kasutus | Iga erikonto on | Kontrollkonto asub grupis |
|---|---|---|
| Laenud, mille oled võtnud | Üks laen | Kohustised |
| Laenud, mille oled andnud | Üks laenuvõtja | Varad |
| Tagatisrahad, mida hoiad klientide või üürnike eest | Üks klient või üürnik | Kohustised |
| Tagatisrahad, mille oled maksnud | Üks üürileandja või tarnija | Varad |
| Lepingute alusel kinnipeetud garantiisummad | Üks leping | Varad või kohustised |
| Klientide nimel hoitav raha | Üks klient | Kohustised |
| Juhatuse liikmete või osanike laenukontod | Üks isik | Kohustised või varad |
| Kinkekaardid ja poekrediit | Üks kaart või klient | Kohustised |

Erikontod on ainult bilansikontod. Tulude ega kulude jaoks neid kasutada ei saa.

## Seadistamine

1. Lülita vahekaart `Special Accounts` sisse valiku `Customize` alt.
2. Otsusta, kuhu need bilansis kuuluvad. Vaikimisi koonduvad kõik erikontod varade all ühele reale nimega `Special Accounts`. Kohustiste jaoks või eri liikide lahushoidmiseks loo kohandatud kontrollkontod: `Settings` → `Control Accounts`, erikontode jaoks, `New Control Account`, nimega näiteks „Laenukohustised“ ja õige bilansigrupiga. Vaata [Kontrollkontod](/accountants/control-accounts/).
3. Klõpsa nuppu `New Special Account`.

| Väli | Mida sisestada |
|---|---|
| `Name` | Näiteks „Seadmelaen, First Bank“ |
| `Code` | Valikuline |
| `Currency` | Kui saldot peetakse välisvaluutas |
| `Tax Code` | Konto tehingute vaikimisi käibemaksu kood, kui see on olemas |
| `Division` | Kui kasutad osakondi |
| `Control account` | Kontrollkonto, mille alla see koondub |

## Kasutamine

Vali mis tahes laekumise, tasumise, arve või pearaamatu kande real kontrollkonto (näiteks „Laenukohustised“) ja seejärel erikonto.

::: example Laen
1. Kontrollkonto „Laenukohustised“ kohustiste all. Selle all erikonto „Seadmelaen, First Bank“.
2. Laen laekub: laekumine summas 30,000 kontole „Laenukohustised“ → „Seadmelaen, First Bank“.
3. Iga kuu maksad tagasi 900, millest 200 on intress: kahe reaga tasumine, 700 erikontole ja 200 kontole „Intressikulu“.

Vahekaart `Special Accounts` näitab veel võlgnetavat saldot.
:::

::: example Kliendi tagatisraha
1. Kontrollkonto „Klientide tagatisrahad“ kohustiste all. Iga kliendi jaoks üks erikonto.
2. Tagatisraha laekub: laekumine erikontole.
3. Tagatisraha tagastatakse: tasumine erikontole.
:::

::: example Teiste nimel hoitav raha
Kinnisvarahaldur kogub üüri nende hoonete omanike eest, mida ta haldab. Ta loob kohustiste alla kontrollkonto „Omanike nimel hoitavad vahendid“ ja iga kinnistu jaoks ühe erikonto. Laekunud üür läheb kinnistu erikontole. Omanikule edasi makstud või kinnistule kulutatud raha tuleb sealt välja. Bilanss näitab üht rida, ükskõik kui mitut kinnistut ta haldab, ja vahekaart `Special Accounts` näitab, kui palju igaühe jaoks hoitakse.
:::

::: example Poekrediit
1. Kontrollkonto „Poekrediit“ kohustiste all. Iga kinkekaardi või kliendi jaoks üks erikonto.
2. Kinkekaart müüakse 400 eest: laekumine erikontole.
3. Klient ostab midagi 500 eest ja kasutab kaarti: kahe reaga laekumine, 500 sinu müügikontole ja −400 erikontole. Klient maksab ülejäänud 100.

Erikonto on tagasi nullis, seega ei saa sama krediiti kaks korda kasutada. Kliendi saldot saad vaadata vahekaardilt `Special Accounts` isegi siis, kui ta kaardi maha unustab.
:::

Kui erikontot enam vaja ei ole, näiteks kui laen on tagasi makstud, muuda seda ja märgi `Inactive`. Kustutada seda ei saa, kuni tehingud sellele viitavad.

## Erikonto või midagi muud?

| Sul on vaja | Kasuta |
|---|---|
| Üht või kaht laenu | Piisab tavalisest kohustise kontost kontoplaanis |
| Palju sama liiki saldosid | Erikontosid |
| Saldot iga omaniku kohta | [Kapitalikontosid](/assets/capital-accounts/) |
| Saldot iga kliendi kohta kaupade ja teenuste eest | [Kliente](/sales/customers/) |
| Kliendi ettemaksu arve katteks | Kliendi enda kontot: vaata [Raha laekumine](/sales/getting-paid/) |
