---
title: "Zavihek Povzetek"
description: "Kako brati prvi zaslon vsakega podjetja, nastaviti obdobje, ki ga zajema, in z njim odkrivati težave."
sourceHash: "8e867a6b164a"
---
`Summary` je prvi zavihek vsakega podjetja. Drugega ob drugem prikazuje vaša glavna računovodska izkaza, vedno ažurna:

| Levo: `Balance Sheet` | Desno: `Profit and Loss Statement` |
|---|---|
| Kaj podjetje ima in kaj dolguje | Kaj je zaslužilo in porabilo |
| `Assets`, `Liabilities`, `Equity` | Prihodki, stroški, `Net profit (loss)` |
| Stanje na določen datum | Seštevek v obdobju |

Konti in njihov vrstni red izhajajo iz vašega [kontnega načrta](/accountants/chart-of-accounts/).

## Kako ga brati

Začnite s petimi številkami.

| Poglejte | Pove vam |
|---|---|
| `Net profit (loss)` | Ali je podjetje v obdobju ustvarilo dobiček ali izgubo |
| `Cash & cash equivalents` | Koliko denarja imate |
| `Accounts receivable` | Koliko vam dolgujejo stranke |
| `Accounts payable` | Koliko dolgujete dobaviteljem |
| Seštevek skupine `Equity` | Kaj bi ostalo lastnikom, če bi vse prodali in vse dolgove poplačali po knjigovodski vrednosti |

Dva preizkusa, da so poslovne knjige v redu:

- Sredstva = Obveznosti + Kapital. V Managerju to vedno velja.
- Vrstice `Suspense` ni. Če je, nekaj ni dokončano: glejte [Konto nerazvrščenih knjižb](/accountants/suspense/).

Če so vam ti izrazi novi, preberite [Računovodstvo v desetih minutah](/concepts/the-big-picture/).

## Vsaka številka je povezava

Kliknite kateri koli saldo, da vidite, iz česa je sestavljen.

- `Accounts receivable` → seznam strank s saldi → računi in plačila ene stranke → dokument.
- Konto stroškov → vse transakcije, knjižene nanj.
- `Retained earnings` → knjižbe prihodkov in stroškov, ki stojijo za njim.

Gumb `Transactions` izpiše vse knjižbe v podjetju.

## Nastavite obdobje

Novo podjetje prikazuje vse, kar je bilo kdaj vneseno. Za prvo leto je to v redu. Pozneje bi stran izkaza poslovnega izida prikazovala vsa leta sešteta skupaj, zato nastavite obdobje.

1. Na zavihku `Summary` kliknite `Edit` ob naslovu.
2. Označite `Show balances for specified period`.
3. V polje `From` vnesite prvi dan tekočega poslovnega leta.
4. Polje `To` pustite na današnjem dnevu ali izberite datum. Z današnjim dnem je zaslon vedno ažuren, transakcije s prihodnjim datumom pa so izpuščene, dokler ne pride njihov dan.
5. Kliknite `Update`.

Bilanca stanja je nato prikazana na datum v polju `To`, izkaz poslovnega izida pa zajema obdobje od datuma `From` do datuma `To`.

Na začetku vsakega poslovnega leta se vrnite in datum `From` pomaknite naprej. To je vse, kar je v Managerju treba storiti za začetek novega leta: glejte [Zaključek leta](/accountants/year-end/).

::: tip Ste prešli z drugega sistema?
Če ste vnesli stare neplačane račune z datumom pred datumom začetka, obdobje nastavite takoj. Sicer so prihodki s teh starih računov vključeni v prikazani dobiček.
:::

## Druge možnosti v obrazcu Uredi

| Možnost | Kaj naredi |
|---|---|
| `Show balances on cash basis` | Izpusti neplačane račune, tako da se prihodki in stroški upoštevajo ob plačilu. Samo za prikaz. Glejte [Dobiček ni denar](/concepts/profit-vs-cash/) |
| `Show account codes` | Ob nazivu vsakega konta prikaže njegovo šifro |
| `Exclude zero balances` | Skrije konte, na katerih ni ničesar |
| `Groups to collapse` | Izbrane skupine prikaže vsako v eni vrstici, da je zaslon krajši |

## Prehodni konto kapitala in čisti dobiček

`Retained earnings` na levi že vključuje `Net profit (loss)`, prikazan na desni. Dobiček pripada lastnikom, zato je del kapitala od trenutka, ko je zaslužen. Manager nima koraka, ki bi ga ob koncu leta »prenesel«.

## Povzetek ni poročilo, ki bi ga pošiljali

Je delovni zaslon. Za izkaz, ki ga želite natisniti, poslati po elektronski pošti ali izročiti banki, uporabite zavihek `Reports`: glejte [Računovodski izkazi](/reports/financial-statements/).

## Skrivanje zneskov

Dve majhni ikoni pri vrhu delovnega območja prideta prav, kadar vam kdo gleda čez ramo ali kadar delite zaslon: ena strne seznam zavihkov, druga prikrije finančne zneske.
