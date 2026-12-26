---
title: "Itilizatè ak pèmisyon"
description: "Sou edisyon sèvè ak edisyon cloud, bay chak moun pwòp koneksyon pa l epi deside sa li ka wè ak sa li ka fè."
sourceHash: "51271923cc98"
---
Edisyon desktop la gen yon sèl itilizatè, ki ka fè tout bagay, epi li pa mande koneksyon. La a, tab `Users` la sèlman di ou aksè pou plizyè itilizatè mande edisyon sèvè oswa edisyon cloud.

Sou **edisyon sèvè ak edisyon cloud**, chak moun gen pwòp non itilizatè ak modpas pa l, epi se ou ki deside sa chak moun ka wè.

## De wòl

| Wòl | Li kapab |
|---|---|
| `Administrator` | Wè tout biznis. Ajoute epi retire biznis. Ajoute, modifye epi retire itilizatè |
| `Restricted user` (itilizatè limite) | Wè sèlman biznis ou ba li yo, epi anndan chak biznis sèlman sa ou pèmèt |

Kenbe kantite administratè yo piti.

Itilizatè ki gen non itilizatè «administrator» la entegre nan lojisyèl la. Li toujou egziste epi li toujou administratè. Lòt administratè, sa ou ajoute ou menm, gen menm pouvwa.

::: warning Administratè yo wè tout biznis
Si ou kenbe liv kontab plizyè kliyan ki pa gen rapò youn ak lòt sou yon sèl sèvè oswa yon sèl kont cloud, pa fè anplwaye yon kliyan administratè: yo ta wè lòt kliyan ou yo. Fè moun ki responsab yon biznis yon itilizatè limite (`Restricted user`), ba li biznis sa a sèlman, epi ba li `Full access` sou li.
:::

## Ajoute yon itilizatè

1. Klike sou `Users` nan ba anwo a.
2. Klike sou `New User`.

| Chan | Sa pou ou antre |
|---|---|
| `Name` | Non moun nan |
| `Email address` | Li nesesè pou reyinisyalize modpas pa imèl |
| `Username` | Sa moun nan tape pou li konekte. Li anrejistre an lèt miniskil |
| `Password` | Premye modpas li. Li ka chanje l |
| `Role` | `Administrator` oswa `Restricted user` (itilizatè limite; Manager montre menm mo «Wòl» la pou toude) |
| `Businesses` | Pou yon itilizatè limite: ki biznis li ka louvri |
| `Enforce multi-factor authentication` | Li egzije yon kòd ki soti nan yon aplikasyon otantifikasyon lè moun nan ap konekte |

3. Klike sou `Create`.

Yon itilizatè limite ou bay yon biznis ka louvri l, men li pa wè anyen anndan l toutotan ou pa fikse pèmisyon li yo.

Yon itilizatè pa oblije yon sèl moun. Yon ekip ki pataje menm travay ka pataje yon koneksyon, men lè sa a `History` pa ka di ou kilès nan yo ki fè yon chanjman.

## Fikse pèmisyon yo

Sou ekran `Users` la, klike sou yon biznis anba non itilizatè a. Oswa, anndan biznis la, ale nan `Settings` → `User Permissions`.

Chwazi `Access type` la:

| Kalite aksè | Sa li bay |
|---|---|
| `Full access` | Tout bagay nan biznis sa a, ansanm ak `Backup`, `History`, `Rename` ak `Customize` |
| `Custom access` | Sèlman sa ou koche |

Avèk `Custom access` ou koche **tab** youn pa youn, **rapò** youn pa youn ak **reglaj** youn pa youn. Pou chak tab ou chwazi yon nivo:

| Nivo | Itilizatè a kapab |
|---|---|
| `View` | Gade |
| `View, Create` | Gade epi ajoute |
| `View, Create, Update` | Gade, ajoute epi modifye |
| `View, Create, Update, Delete` | Tout bagay sou tab sa a |

Si ou bay aksè sou `Bank and Cash Accounts`, ou ka limite itilizatè a tou sou kèk kont an patikilye.

### Kilès ki ka fikse pèmisyon

Administratè yo, ak nenpòt itilizatè limite ki gen `Full access` sou biznis la. Yon itilizatè konsa jere biznis la nèt, ansanm ak pèmisyon lòt itilizatè li yo, anba `Settings` → `User Permissions`: klike sou `New User Permissions` epi tape `Username` moun nan egzakteman. Sa li pa ka fè, se kreye itilizatè oswa ba yo biznis. Se yon administratè sèlman ki ka fè sa.

Pèmisyon yo anrejistre anndan biznis la, sou non itilizatè a. Ou ka prepare yo anvan itilizatè a resevwa biznis la. Yo kòmanse aplike lè yon administratè ba li l.

Yon itilizatè ki gen `Custom access` pa ka louvri `User Permissions`. Si yon itilizatè ki gen tout aksè chanje pwòp aksè pa l pou mete `Custom access`, li pa ka remete l jan l te ye a. Se yon administratè ki pou fè sa.

### Egzanp

| Moun | Pèmisyon |
|---|---|
| Yon asistan lavant ki fè fakti | `Customers`: Gade, Kreye, Mizajou. `Sales Invoices` ak `Sales Quotes`: Gade, Kreye, Mizajou. Anyen ankò |
| Yon travayè depo | `Inventory Items`: Gade. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Gade, Kreye |
| Yon responsab pwodiksyon | `Inventory Items`: Gade. `Production Orders`: Gade, Kreye |
| Yon responsab rekouvreman k ap kouri dèyè peman | `Customers` ak `Sales Invoices`: Gade. `Receipts`: Gade, Kreye. `Credit Notes` ak `Late Payment Fees`: Gade, Kreye, Mizajou. Rapò sou laj kont a resevwa yo. Pa gen `Summary` |
| Yon moun ki okipe dosye pèsonèl la | `Employees` sèlman |
| Yon teni liv | Pifò tab ak Gade, Kreye, Mizajou, Efase. Rapò yo. Pa gen `Settings` → `Lock Date` |
| Kontab ou | `Full access` |
| Yon pwopriyetè ki vle gade sèlman | `Summary` ak rapò yo: Gade |

`View, Create` san `Update` bon pou anrejistreman ki pa dwe chanje yon fwa yo fin antre, tankou resi: moun nan ka ajoute youn, men li dwe mande yon lòt moun korije l. Tab ki sansib, tankou `Capital Accounts` ak `Payslips`, ka rete pou pwopriyetè yo sèlman.

Yon moun ki pa gen aksè sou yon tab pa wè tab la. Yon moun ki pa gen aksè sou `Summary` ak rapò yo pa ka wè benefis ou.

## Verifye sa yon itilizatè wè

Sou ekran `Users` la, `Impersonate` konekte ou kòm itilizatè sa a, pou ou ka wè egzakteman sa li wè. Dekonekte pou ou retounen sou pwòp kont pa ou.

## Koneksyon

Itilizatè yo ale sou adrès sèvè ou a oswa kont cloud ou a, yo antre non itilizatè yo, yo klike sou `Next`, apre sa yo antre modpas yo epi yo klike sou `Login`.

### Otantifikasyon ak plizyè faktè

Lè `Enforce multi-factor authentication` koche, itilizatè a wè yon kòd QR pwochen fwa l ap konekte. Li eskane l ak yon aplikasyon otantifikasyon sou telefòn li. Apati lè sa a, pou li konekte li bezwen tou kòd sis chif aplikasyon an bay la.

Aktive l omwen pou administratè yo.

### Modpas

- Itilizatè yo chanje pwòp modpas yo lè yo klike sou non yo nan ba anwo a.
- Yon administratè ka mete yon nouvo modpas pou nenpòt moun sou ekran `Users` la.
- Sou edisyon sèvè a, yon lyen `Forgot password?` parèt sou ekran koneksyon an si sèvè a konfigire pou voye imèl. Gade [Edisyon sèvè](/admin/server-edition/).

## Lè yon moun ale

Efase itilizatè li a sou ekran `Users` la, oswa chanje modpas li. Sa li te antre yo rete, epi `History` toujou montre non li bò kote yo.

## Kilès ki fè kisa

`History`, anwo adwat nan chak biznis, anrejistre chak kreyasyon, chak modifikasyon ak chak efasman, ak non itilizatè a ak lè a. Gade [Istorik, mizajou ak antretyen](/admin/history-and-updates/).

## Logo ou sou ekran koneksyon an

Sou ekran `Users` la, bouton imaj ki bò kote `New User` la pèmèt ou voye yon logo ki parèt sou paj koneksyon an. Fichye a dwe yon PNG ki pi piti pase 1 MB.

Gen yon sèl logo koneksyon pou tout enstalasyon an. Tout itilizatè tout biznis yo wè l, kidonk yon kabinè kontab ki ebèje kliyan li yo ka montre pwòp logo pa l la. Li pa gen anyen pou wè ak logo ki enprime sou dokiman yon biznis, ki fikse anba `Settings` → `Business Details`.

## Kliyan k ap gade pwòp fakti pa yo

Sa se yon lòt fonksyon: yon pòtay kliyan. Gade [Kliyan](/sales/customers/).
