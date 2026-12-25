---
title: "Finantsaruanded"
description: "Koosta kasumiaruanne, bilanss, rahavoogude aruanne ja omakapitali muutuste aruanne koos võrdlusveergudega."
sourceHash: "3a6493047119"
---
Finantsaruanded on aruanded, mille annad omanikele, pankadele ja maksuhaldurile. Need asuvad vahekaardil `Reports` pealkirja `Financial Statements` all.

## Kuidas aruanded Manageris töötavad

Aruanded salvestatakse nagu dokumendid.

1. Klõpsa aruande nime. Näed seda liiki aruandeid, mille oled varem loonud.
2. Klõpsa `New Report`.
3. Täida vorm ja klõpsa `Create`.

Aruanne arvutatakse iga kord avamisel uuesti, nii et see kajastab alati sinu praeguseid andmeid. Selle aasta versiooni tegemiseks ava eelmise aasta oma, klõpsa `Clone` ja muuda kuupäevi.

Manager salvestab aruande määratluse: selle kuupäevad, pealkirja, veerud ja valikud. Arve ta ei salvesta. Sellest järeldub kaks asja:

- Salvestatud aruande kustutamisega ei lähe midagi kaduma. Saad selle uuesti luua ja tulemuseks on samad arvud, sest tehingud on puutumata.
- Aruande saad seadistada terve aasta kohta juba aasta esimesel päeval. Iga kord, kui selle avad, näitab see aastat senise seisuga.

Aruande igal arvul saab klõpsata, et näha selle taga olevaid tehinguid. Aruande saad printida nupuga `Print`, teha sellest nupuga `PDF` PDF-faili, saata selle e-kirjaga nupuga `Email` või kopeerida nupuga `Copy to clipboard`, et kleepida see tabelarvutusse.

## Valikud, mis on enamikul aruannetel ühised

| Valik | Mida see teeb |
|---|---|
| `Title`, `Description` | Aruande päis |
| Veerud | Üks või mitu perioodi. Vaata allpool |
| `Accounting method` | `Accrual basis` või `Cash basis`. Vaata [Kasum ei ole raha](/concepts/profit-vs-cash/) |
| `Rounding` | Ümardab arvud, näiteks täisühikuteni või tuhandeteni |
| `Groups to collapse` | Näitab kontode gruppi ühe reana |
| `Show account codes` | Näitab koode kontode nimede kõrval |
| `Exclude zero balances` | Jätab tühjad kontod välja |
| `Footer` | Tekst aruande lõpus |

## Võrdlusveerud

Aruandel võib olla mitu veergu. Igal veerul on oma kuupäevad ja mõnes aruandes ka oma osakond.

Veeru lisamiseks klõpsa `Add comparative column`. Kasutusviisid:

| Soovid | Veerud |
|---|---|
| See aasta võrreldes eelmisega | Kaks veergu, kummalgi oma aasta kuupäevad |
| Kuude kaupa | Kaksteist veergu, üks iga kuu kohta |
| Filiaalide kaupa | Üks veerg iga [osakonna](/accountants/divisions-and-projects/) kohta, samad kuupäevad |
| Jooksev ja kumulatiivne | Üks veerg kuu kohta, teine aasta algusest tänaseni |

## Kasumiaruanne

Perioodi tulud miinus kulud. Igal veerul on algus- ja lõppkuupäev (`From` ja `To`), soovi korral nimi ja soovi korral osakond.

Selle ülesehitus, sealhulgas koondsummad nagu brutokasum, tuleb sinu [kontoplaani](/accountants/chart-of-accounts/) kasumiaruande poolelt.

Kuidas seda lugeda:

| Rida | Küsimus, millele see vastab |
|---|---|
| Müügitulu miinus müüdud kaupade kulu = brutokasum | Kas müüd kallimalt, kui kaup sulle maksma läheb? |
| Brutokasum miinus tegevuskulud | Kas see marginaal katab ettevõtte tegevuskulud? |
| `Net profit (loss)` | Mis järele jääb |

`Profit and Loss Statement by Group` näitab ühe grupi üksikasju. See on kasulik siis, kui põhiaruandes on see grupp kokku tõmmatud.

## Bilanss

Varad, kohustised ja omakapital kuupäeva seisuga. Igal veerul on üks kuupäev väljal `Date`.

`Layout` määrab paigutuse:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` sisaldab kogu kasumit kuni aruande kuupäevani. Eraldi „jooksva aasta kasumi“ rida ei ole: sellise jaotuse saad omakapitali muutuste aruandest.

`Balance Sheet by Group` näitab ühe grupi üksikasju.

## Rahavoogude aruanne

Selgitab kolmes osas, miks pangakonto saldo perioodi jooksul muutus:

| Osa | Tüüpiline sisu |
|---|---|
| Äritegevus | Klientidelt laekunud raha, tarnijatele ja töötajatele makstud raha, maksud |
| Investeerimistegevus | Seadmete ja investeeringute ost ja müük |
| Finantseerimistegevus | Saadud ja tagasi makstud laenud, omanike sissemaksed ja väljavõtted |

Aruannet on kahel kujul: `Direct method` loetleb laekunud ja välja makstud raha ning `Indirect method` alustab kasumist ja korrigeerib seda mitterahaliste kirjetega.

See, millisesse osasse konto liikumised kuuluvad, määratakse konto juures väljal `Cash Flow Statement`. Aruande grupid luuakse kohas `Settings` → `Cash Flow Statement Groups`.

## Omakapitali muutuste aruanne

Iga omakapitali konto kohta perioodi jooksul: saldo perioodi alguses, muutused, saldo perioodi lõpus. Konto `Retained earnings` puhul näitab see perioodi kasumit või kahjumit eraldi real. Siin näedki aasta kasumit varasemate aastate omast eraldi.

## Proovibilanss ja pearaamat

Pealkirja `General Ledger` all:

| Aruanne | Näitab |
|---|---|
| `Trial Balance` | Kõik kontod koos deebet- või kreeditsaldoga. Deebetite kogusumma võrdub kreeditite kogusummaga |
| `General Ledger Summary` | Iga konto kohta: algsaldo, deebetkäive, kreeditkäive, lõppsaldo |
| `General Ledger Transactions` | Kõik kanded, kõigi kontode või ühe konto kohta |

Just neid küsib raamatupidaja või audiitor.

## Aruanded arvudest, mis sul juba olemas on

Mõnikord vajad aruannet perioodi kohta, mida ei ole kunagi Managerisse sisestatud: pank küsib eelmise aasta kasumiaruannet või soovid varasemaid aastaid võrdlusveergudena. Kui tead kogusummasid, näiteks tabelarvutusest, ei pea sa iga tehingut sisestama.

1. Koosta üks pearaamatu kanne perioodi viimase päeva kuupäevaga.
2. Krediteeri iga tulukontot selle perioodi kogusummaga ja debiteeri iga kulukontot selle kogusummaga.
3. Tasakaalusta kanne kontoga `Retained earnings`: deebetisse, kui periood lõppes kasumiga.
4. Koosta selle perioodi kohta `Profit and Loss Statement`. Korda sama iga varasema perioodi puhul ja lisa need võrdlusveergudena.

Bilanssi see ei mõjuta, sest kasum on niikuinii konto `Retained earnings` osa. Vaata [Pearaamatu kanded](/accountants/journal-entries/).

## Eelarved ja prognoosid

Vahekaardil `Reports` on pealkirja `Forecasts` all kaks aruannet. Need töötavad erinevalt.

### Eelarve

Eelarve on ühe perioodi plaan, mida võrdled tegelikult toimunuga. See sisestatakse otse aruandesse.

1. Klõpsa `Profit and Loss Statement (Actual vs Budget)` ja seejärel `New Report`.
2. Täida algus- ja lõppkuupäeva väljad `From` ja `To`, vali `Accounting method` ning `Division`, kui eelarve on ühe osakonna kohta.
3. Lisa rida iga tulu- ja kulukonto kohta, millele eelarvet koostad, ning sisesta väljale `Amount` selle perioodi summa. Tulud sisesta positiivse arvuna ja kulud negatiivse arvuna.
4. Soovi korral märgi `Exclude zero balances` ja `Round decimals`. Klõpsa `Create`.

Aruanne näitab selle perioodi tegelikke ja eelarvestatud arve kõrvuti. Ühes aruandes on üks eelarve. Kui soovid eelarvet iga kuu kohta, loo esimene, tee sellest nupuga `Clone` koopia iga järgmise kuu jaoks ning muuda kuupäevi ja summasid.

Koosta kõigepealt oma [kontoplaan](/accountants/chart-of-accounts/): eelarvet saad teha ainult olemasolevatele kontodele.

### Prognoos

Prognoos arvutab algsumma ja kasvumäära põhjal tulud ja kulud tulevikku.

1. Ava `Settings` → `Forecasts` ja klõpsa `New Forecast`.
2. Sisesta väljale `Date` esimese prognoositud summa kuupäev ja vali väljal `Repeat`, kui tihti see kordub: alates valikust `Every day` kuni valikuni `Every year`, või `Never`, kui tegu on ühekordse summaga.
3. Kui summa kordub, täida väli `Growth`: protsent, mille võrra iga summa on eelmisest suurem. Languse jaoks kasuta negatiivset arvu.
4. Lisa rida iga konto kohta ja sisesta väljale `Amount` selle algsumma. Tulud on positiivsed, kulud negatiivsed.
5. Ava `Reports` → `Forecast Profit & Loss Statement` → `New Report` ja lisa veerg iga perioodi kohta, mida soovid näha. See aruanne ilmub siis, kui sul on mõni prognoos.

::: example
Prognoos kuupäevaga 1. aprill, kordus `Every month`, `Growth` 5% ja müügitulu 10,000 annab aprillis 10,000, mais 10,500 ja juunis 11,025.
:::

Mida tasub teada:

- **Iga prognoos läheb arvesse igas prognoosiaruandes.** Sa ei saa valida, milliseid prognoose aruanne kasutab. Prognoosi väljajätmiseks märgi sellel `Inactive`.
- Seda saab enda kasuks ära kasutada. Tee üks prognoos tulude kohta, mis kasvavad 5%, ja teine kulude kohta, mis kasvavad 2%, ning aruanne ühendab need.
- Vali `Repeat` nii, et see sobiks veergudega, mida kavatsed aruandes kasutada. Kuuveergude jaoks sisesta kuusummad, mille kordus on `Every month`.

Kui oled prognoosiga rahul, sisesta selle arvud eelarve aruandesse, et jälgida tegelikke tulemusi selle suhtes.

## Aruannete jagamine

Anna aruannetele selged pealkirjad ja lisa neisse periood. Kui saadad iga kuu sama aruannete komplekti, hoia igast liigist üks salvestatud aruanne ja klooni seda iga kuu.
