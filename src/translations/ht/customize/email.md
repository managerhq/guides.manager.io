---
title: "Imèl"
description: "Voye fakti, etadkont ak souch pewòl dirèkteman apati Manager. Kijan pou konfigire sèvè imèl la epi ekri modèl yo."
sourceHash: "ade6c2793dca"
---
Yon fwa imèl la konfigire, yon bouton `Email` parèt sou dokiman ak rapò yo. Lè ou klike sou li, yon mesaj louvri ak dokiman an atache an PDF, tou pare pou voye.

## Konfigirasyon

Ale nan `Settings` → `Email Settings` → `SMTP server`.

Chwazi yon `Protocol`:

### SMTP

Sèvi ak sèvè imèl sòtan founisè imèl pa ou a. Mesaj yo soti nan pwòp adrès ou.

| Chan | Sa pou ou antre |
|---|---|
| Sèvè | Sèvè imèl sòtan founisè ou a, pa egzanp `smtp.gmail.com` |
| `Port` | 465, 587 oswa 25, dapre sa founisè ou a endike |
| `Username` | Dabitid se adrès imèl ou an antye |
| `Password` | Modpas imèl ou, oswa yon modpas aplikasyon |
| `Email address` | Sèlman si non itilizatè ou a pa yon adrès imèl |

Paj èd founisè imèl ou a bay enfòmasyon sa yo anba «Reglaj SMTP».

Opsyon:

- `Send a copy of every email to this address`: sa ba ou yon tras nan pwòp bwat imèl ou.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: sèlman pou pwòp sèvè imèl ou ki gen yon sètifika ou siyen ou menm. Kite l san koche pou Gmail, Outlook ak lòt founisè yo.

Founisè ou a ka limite kantite mesaj ou ka voye pa jou. Si ou voye anpil, oswa si ou vle kenbe fakti yo apa de imèl pèsonèl ou, sèvi ak yon bwat imèl apa oswa yon sèvis rele imèl pou Manager.

::: warning Gmail, Yahoo, Outlook ak koneksyon an de etap
Founisè ki sèvi ak verifikasyon an de etap p ap aksepte modpas nòmal ou a isit la. Kreye yon **modpas aplikasyon** nan reglaj sekirite kont imèl ou a epi sèvi ak li.
:::

### HTTP

Li voye mesaj yo atravè yon sèvis rele sou wèb la olye pwòp sèvè imèl ou. Antre adrès sèvis la, ak yon adrès `Reply-to` pou repons yo rive jwenn ou. Manager gen yon sèvis piblik gratis nan `email.manager.io`. Sa itil lè rezo ou a bloke SMTP, oswa lè ou pa vle konfigire yon bwat imèl.

### Teste l

Sèvi ak `Test email settings` anvan ou klike sou `Update`. Si tès la echwe, dabitid mesaj la di poukisa: move modpas, move pò, oswa founisè a ki refize koneksyon an.

## Voye yon dokiman

1. Louvri dokiman an oswa rapò a ak `View`.
2. Klike sou `Email`.
3. `To` ranpli apati chan `Email` kliyan an, founisè a oswa anplwaye a. Pou voye bay plizyè moun, separe adrès yo ak vigil oswa pwen-vigil.
4. Verifye `Subject` la ak mesaj la. Ou ka chanje toude pou imèl sa a sèlman.
5. Klike sou `Send`.

Dokiman an atache an PDF. Yon apèsi PDF la parèt bò kote mesaj la, konsa ou wè egzakteman sa moun k ap resevwa l la ap jwenn.

Mesaj la voye kòm tèks ki fòmate. So liy yo rete, epi Markdown senp mache: `**bold**` voye an gra.

### Voye fichye jistifikatif ansanm ak li

Fichye ki atache nan anrejistreman an ka ale nan menm imèl la. Atache yo anvan, sou ekran afichaj dokiman an: gade [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/). Apre sa, ekran imèl la bay lis chak fichye ak yon kaz pou koche, akote PDF la. Koche sa ou vle mete yo.

::: example
Ou voye pa imèl yon pwofòma vant pou yon enstalasyon ekleraj. Plan an ak kondisyon kontra a atache nan pwofòma a, donk ou koche toude, epi kliyan an resevwa twa fichye: pwofòma a, plan an ak kondisyon yo.
:::

## Modèl

Pou ou pa tape menm mesaj la chak fwa, defini yon sijè ak yon mesaj pa defo pou chak kalite dokiman.

Ale nan `Settings` → `Email Settings` → `Email Templates`. Gen yon modèl pou pwofòma vant, kòmann vant ak fakti vant, nòt kredi, nòt livrezon, etadkont kliyan, pwofòma acha, bon kòmann ak fakti acha, nòt debi, resi, peman ak souch pewòl. Chak modèl parèt nan lis la depi tab li a aktive.

Chak modèl gen yon `Subject` ak yon `Message body`. Ou ka toujou chanje toude sou chak imèl anvan ou voye l.

Gen yon sèl ranplasan ki ranplase lè imèl la kreye: `{{reference}}`, nimewo referans dokiman an. Tape l egzakteman konsa, san espas anndan akolad yo. Li mache nan sijè a ak nan mesaj la.

::: example Yon modèl pou fakti vant
**Sijè:** Fakti {{reference}} Northwind Traders

**Mesaj:**
Chè kliyan,

Tanpri gade fakti ou a ki nan pyès jwenn nan. Detay pou peman an anba fakti a.

Mèsi paske ou fè biznis ak nou.
:::

Pa gen ranplasan pou non kliyan an ni pou montan an. Kenbe tèks la jeneral, oswa ajoute non an alamen anvan ou voye.

Tout sa ki pa gen modèl, tankou yon rapò finansye, kòmanse ak tit li kòm sijè epi ak yon mesaj vid.

## Jounal imèl ki voye yo

Chak mesaj ki voye anrejistre. Louvri `Emails` anwo adwat nan biznis la pou wè sa ki te voye, bay ki moun ak ki lè. Si plizyè itilizatè voye imèl, yon lis dewoulant filtre lis la pa itilizatè. `View` montre mesaj la jan li te voye a. Imèl ki voye deja pa ka modifye.

Jounal la montre Manager te renmèt mesaj la bay sèvè imèl la. Li pa di ou si moun ki resevwa l la te louvri l.

## Voye anpil an menm tan

Pa gen bouton pou «voye tout pa imèl» an gwo pou fakti yo. Pou voye etadkont bay tout kliyan yo, louvri chak etadkont epi voye l. Pou enprime an gwo, `Batch View` montre anpil dokiman sou yon sèl paj: gade [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/).

## Si imèl yo pa rive

| Sentòm | Sa pou ou verifye |
|---|---|
| Tès la echwe ak yon erè koneksyon nan kont lan | Non itilizatè, modpas, modpas aplikasyon |
| Tès la echwe ak yon erè koneksyon ak sèvè a | Non sèvè a ak pò a. Rezo ou a oswa founisè entènèt ou a ka bloke pò a: eseye 587 |
| Li voye, men kliyan yo pa resevwa l | Dosye spam yo. Lè ou voye apati yon adrès nan pwòp domèn ou atravè pwòp founisè ou, se sa ki bay pi bon rezilta |
| Pa gen bouton `Email` | Reglaj imèl yo poko anrejistre |
