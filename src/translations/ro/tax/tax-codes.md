---
title: "Coduri de taxă"
description: "Configurați taxa pe vânzări, TVA sau GST. Cote, taxe compuse, taxare inversă și contul în care se adună taxa."
sourceHash: "c373a0837853"
---
Dacă percepeți taxă pe vânzări, TVA sau GST ori puteți recupera taxa aferentă cumpărărilor, îi spuneți acest lucru lui Manager prin coduri de taxă. Un cod de taxă este o cotă cu nume, pe care o puneți pe o linie a unei tranzacții. Manager calculează apoi taxa și ține un total la zi a ceea ce datorați autorității fiscale.

Dacă nu sunteți înregistrat pentru nicio astfel de taxă, săriți peste această secțiune. Fără coduri de taxă, câmpurile de taxă nu apar.

::: tip Verificați mai întâi dacă există o configurare gata făcută
Deschideți `Extensions` în bara de sus. Multe țări au un pachet care creează pentru dumneavoastră codurile de taxă potrivite și, uneori, rapoartele pentru declarația fiscală. Vedeți [Extensii](/customize/extensions/).
:::

## Cum funcționează taxa în contabilitatea dumneavoastră

Taxa pe care o percepeți de la clienți nu este venitul dumneavoastră. O colectați pentru stat. Taxa pe care o plătiți furnizorilor, dacă o puteți deduce, nu este cheltuiala dumneavoastră. Amândouă ajung într-un singur cont de bilanț, `Tax payable`:

- Taxa aferentă vânzărilor mărește ceea ce datorați.
- Taxa aferentă cumpărărilor micșorează această sumă.
- Soldul este ceea ce trebuie să plătiți autorității fiscale sau ceea ce aceasta trebuie să vă restituie.

## Crearea unui cod de taxă

Mergeți la `Settings` → `Tax Codes` și faceți clic pe `New Tax Code`.

| Câmp | Ce introduceți |
|---|---|
| `Name` | Ce veți vedea când îl alegeți, de exemplu „GST 10%” sau „TVA 20% standard” |
| `Label` | Opțional. Ce se tipărește pe documente în locul numelui |
| Cota taxei | `Zero (0%)`, `Pass-through (100%)` sau `Custom %` |
| `Rate` | Pentru `Custom %`: procentul |
| `Account` | Unde ajunge taxa. Lăsați `Tax payable`, dacă nu aveți nevoie de conturi separate |
| `Reverse charged` | Vedeți mai jos |
| `Custom sales invoice title`, `Custom credit note title` | Dacă facturile care folosesc acest cod trebuie să poarte, de exemplu, titlul „Factură fiscală” |
| `Inactive` | Ascunde un cod pe care nu îl mai folosiți |

### De ce coduri am nevoie?

Creați câte unul pentru fiecare regim pe care declarația fiscală vă cere să îl raportați separat. Un set tipic:

| Cod | Cotă | Pentru |
|---|---|---|
| Cotă standard | Cota din țara dumneavoastră | Majoritatea vânzărilor și cumpărărilor |
| Cotă redusă | O cotă mai mică | Bunuri și servicii taxate cu o cotă redusă |
| Cotă zero | `Zero (0%)` | Operațiuni taxabile cu 0%, cum ar fi exporturile. Se raportează totuși |
| Scutit | `Zero (0%)` | Operațiuni scutite, dacă declarația vă cere totalul lor |

Un cod cu cotă zero nu calculează nicio taxă, dar tranzacția apare în rapoartele de taxe. O linie fără niciun cod de taxă este lăsată în afara rapoartelor de taxe. Aceasta este diferența dintre „taxabil cu 0%” și „fără nicio legătură cu taxa”.

## Mai multe cote într-un singur cod

În unele locuri se percep două taxe pentru aceeași vânzare, de exemplu o taxă federală și una statală. Alegeți `Custom %`, apoi `Multiple rates` și adăugați câte o linie pentru fiecare componentă, completând `Name`, `Rate` și `Account`. Cotele se adună, iar rapoartele arată fiecare componentă.

Fiecare componentă este calculată separat, la suma de pe linie. Dacă o taxă se percepe peste o altă taxă, introduceți cota efectivă pentru acea componentă.

Dacă componentele se plătesc unor autorități diferite sau la date diferite, dați fiecărei componente propriul cont de datorii. `Summary` arată atunci ce datorați fiecărei autorități, iar pe fiecare o plătiți printr-o plată în contul ei.

::: example Taxă statală, de comitat și de tranzit
O vânzare este taxată cu 4% de stat, cu 1.5% de comitat și cu 0.75% de un district de transport. Un singur cod, „Taxă pe vânzări 6.25%”, are trei componente, înregistrate în „Taxă pe vânzări statală de plată”, „Taxă pe vânzări de comitat de plată” și „Taxă de tranzit de plată”.

Vânzările livrate în afara comitatului nu poartă taxa de comitat. Pentru acestea creați un al doilea cod, „Taxă pe vânzări 4.75%”, numai cu componentele statală și de tranzit, înregistrate în aceleași două conturi.
:::

Creați câte un cod pentru fiecare combinație de componente care se poate aplica. Când se schimbă cota unei componente, creați coduri noi cu noua cotă și păstrați aceleași conturi.

## Trecere (100%)

Cu `Pass-through (100%)`, toată suma de pe linie este taxă. Folosiți-o atunci când plătiți numai taxa, fără o sumă netă, cum ar fi TVA la import plătită vămii sau unei case de expediție.

## Taxare inversă

În regimul de taxare inversă cumpărați ceva fără să vi se perceapă taxa și trebuie să o evidențiați dumneavoastră, ca și cum ați fi atât vânzător, cât și cumpărător. Este un regim obișnuit pentru serviciile cumpărate din străinătate.

Bifați `Reverse charged` la un cod de tip `Custom %`. Manager calculează atunci taxa și o înregistrează de două ori, o dată ca taxă datorată și o dată ca taxă deductibilă. Cele două se anulează în `Tax payable`, suma pe care o plătiți furnizorului rămâne neschimbată, iar ambele cifre apar în rapoartele de taxe.

::: example Software cumpărat din străinătate cu 1,000, cu taxare inversă de 5%
| Cont | Debit | Credit |
|---|--:|--:|
| Cheltuieli cu tehnica de calcul | 1,000.00 | |
| TVA de plată | 50.00 | |
| TVA de plată | | 50.00 |
| Datorii furnizori | | 1,000.00 |

Îi plătiți furnizorului 1,000. Suma de 50 este raportată atât ca taxă aferentă vânzărilor, cât și ca taxă aferentă cumpărărilor pentru acest cod.
:::

Un cod cu cotă zero ar lăsa același sold, dar declarațiile fiscale cer de obicei ambele cifre. Pentru asta există un cod de taxare inversă.

## Regimuri forfetare

Într-un regim forfetar percepeți de la clienți cota standard, dar plătiți autorității fiscale un procent mai mic și nu deduceți taxa aferentă cumpărărilor. Diferența vă rămâne ca venit.

Configurați acest regim ca un cod de tip `Multiple rates` cu două componente:

| Componentă | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Taxa pe care o vede clientul | De exemplu „GST” | 10 | Contul dumneavoastră de taxe |
| Partea pe care o păstrați | Lăsați gol | -3 | Același cont de taxe |

Clientului i se percepe 10%. În contul de taxe rămâne numai 7%. Restul de 3% se adaugă la contul de venituri de pe linie.

::: example O vânzare de 100 cu acest cod
| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe | 110.00 | |
| Vânzări | | 103.00 |
| TVA de plată | | 7.00 |
:::

Ambele componente se calculează la suma fără taxă. Dacă regimul dumneavoastră își exprimă procentul ca parte din totalul cu taxa inclusă, convertiți-l mai întâi. Într-un astfel de regim nu folosiți un cod de taxă la cumpărări: introduceți-le cu taxa inclusă în cost.

## Conturi de taxe separate

În mod implicit, fiecare cod înregistrează în `Tax payable`. Dacă aveți nevoie de solduri separate, de exemplu pentru două taxe diferite plătite către două autorități, creați conturi de datorii în [planul de conturi](/accountants/chart-of-accounts/) și alegeți-le în câmpul `Account` al codului de taxă.

## Completarea automată a codurilor de taxă

Rareori doriți să alegeți manual un cod de taxă pe fiecare linie.

| Stabiliți valoarea implicită la | Unde | Efect |
|---|---|---|
| Un cont | `Settings` → `Chart of Accounts` → contul → `Autofill` → `Tax Code` | Alegerea contului pe o linie completează codul |
| Un articol de stoc sau din afara stocului | Articolul → `Autofill` → `Tax Code` | Alegerea articolului completează codul |

## Modificarea unei cote

Când statul modifică o cotă, **creați un cod de taxă nou** pentru noua cotă și marcați-l pe cel vechi ca `Inactive`. Nu editați cota codului existent: astfel s-ar recalcula taxa pe toate tranzacțiile din trecut care l-au folosit.

Un cod inactiv nu mai este oferit atunci când alegeți un cod de taxă pe o linie. Tranzacțiile din trecut îl păstrează, iar dumneavoastră puteți debifa `Inactive` dacă acel cod revine în uz. Un cod care a fost folosit nu poate fi șters. Redenumirea codului vechi, de exemplu în „GST 10% (până în 2025)”, face rapoartele vechi mai ușor de citit.

## Mai departe

- [Taxa pe tranzacții](/tax/tax-on-transactions/): sume cu taxa inclusă și sume fără taxă.
- [Rapoarte de taxe](/tax/tax-reports/): cifrele pentru declarația dumneavoastră și plata taxei.
