---
title: "Vahekaart „Kokkuvõte“"
description: "Kuidas lugeda iga ettevõtte esimest ekraani, määrata periood, mida see hõlmab, ja kasutada seda probleemide leidmiseks."
sourceHash: "8e867a6b164a"
---
`Summary` on iga ettevõtte esimene vahekaart. See näitab sinu kahte peamist finantsaruannet kõrvuti ja alati ajakohasena:

| Vasakul: `Balance Sheet` | Paremal: `Profit and Loss Statement` |
|---|---|
| Mis ettevõttel on ja mida ta võlgneb | Mida ta teenis ja kulutas |
| `Assets`, `Liabilities`, `Equity` | Tulud, kulud, `Net profit (loss)` |
| Seis ühel kuupäeval | Kogusumma perioodi jooksul |

Kontod ja nende järjekord tulevad sinu [kontoplaanist](/accountants/chart-of-accounts/).

## Kuidas seda lugeda

Alusta viiest arvust.

| Vaata | See ütleb sulle |
|---|---|
| `Net profit (loss)` | Kas ettevõte teenis perioodil kasumit või kahjumit |
| `Cash & cash equivalents` | Kui palju sul raha on |
| `Accounts receivable` | Kui palju kliendid sulle võlgnevad |
| `Accounts payable` | Kui palju sa tarnijatele võlgned |
| `Equity` kokku | Mis jääks omanikele, kui kõik müüdaks ja kõik võlad tasutaks bilansilises maksumuses |

Kaks kontrolli, et raamatupidamine on korras:

- Varad = kohustised + omakapital. Manageris kehtib see alati.
- Rida `Suspense` puudub. Kui see on olemas, on midagi lõpetamata: vaata [Selgitamata summade konto](/accountants/suspense/).

Kui need sõnad on sulle uued, loe juhendit [Raamatupidamine kümne minutiga](/concepts/the-big-picture/).

## Iga arv on link

Klõpsa mis tahes saldot, et näha, millest see koosneb.

- `Accounts receivable` → saldoga klientide loend → ühe kliendi arved ja maksed → dokument.
- Kulukonto → kõik sellele kirjendatud tehingud.
- `Retained earnings` → selle taga olevad tulu- ja kulukanded.

Nupp `Transactions` loetleb kõik ettevõtte kanded.

## Perioodi määramine

Uus ettevõte näitab kõike, mis on kunagi sisestatud. Esimesel aastal see sobib. Edaspidi näitaks kasumiaruande pool aga kõiki aastaid kokku liidetuna, seepärast määrad perioodi.

1. Klõpsa vahekaardil `Summary` pealkirja kõrval `Edit`.
2. Märgi ruut `Show balances for specified period`.
3. Sisesta alguskuupäeva väljale `From` oma jooksva majandusaasta esimene päev.
4. Jäta lõppkuupäeva väljale `To` tänane kuupäev või vali mõni muu kuupäev. Tänase kuupäevaga on ekraan alati ajakohane ja tulevikukuupäevaga tehingud jäävad välja, kuni nende päev kätte jõuab.
5. Klõpsa `Update`.

Bilanss kuvatakse seejärel välja `To` kuupäeva seisuga ning kasumiaruanne hõlmab ajavahemikku välja `From` kuupäevast välja `To` kuupäevani.

Iga majandusaasta alguses tule tagasi ja nihuta välja `From` kuupäev edasi. Rohkem ei ole uue aasta alustamiseks Manageris vaja teha: vaata [Aastalõpp](/accountants/year-end/).

::: tip Tulid üle teisest süsteemist?
Kui sisestasid vanu tasumata arveid, mille kuupäev on varasem kui sinu alguskuupäev, määra periood kohe. Muidu arvestatakse nende vanade arvete tulu kuvatava kasumi hulka.
:::

## Muud valikud muutmisvormil

| Valik | Mida see teeb |
|---|---|
| `Show balances on cash basis` | Jätab tasumata arved välja, nii et tulud ja kulud lähevad arvesse siis, kui need on tasutud. Mõjutab ainult kuvamist. Vaata [Kasum ei ole raha](/concepts/profit-vs-cash/) |
| `Show account codes` | Näitab iga konto koodi selle nime kõrval |
| `Exclude zero balances` | Peidab kontod, millel ei ole midagi |
| `Groups to collapse` | Näitab valitud gruppe igaüht ühe reana, et ekraan oleks lühem |

## „Aruandeaasta kasum (kahjum)“ ja netokasum

Vasakul olev `Retained earnings` sisaldab juba paremal näidatud summat `Net profit (loss)`. Kasum kuulub omanikele, seega on see omakapitali osa alates hetkest, mil see teenitakse. Manageris ei ole sammu, mis selle aasta lõpus „üle kannaks“.

## Kokkuvõte ei ole aruanne, mida saata

See on tööekraan. Aruande printimiseks, e-kirjaga saatmiseks või pangale andmiseks kasuta vahekaarti `Reports`: vaata [Finantsaruanded](/reports/financial-statements/).

## Arvude peitmine

Kaks väikest ikooni tööala ülaosa lähedal on abiks siis, kui keegi vaatab üle su õla või kui jagad oma ekraani: üks tõmbab vahekaartide loendi kokku, teine peidab finantsarvud.
