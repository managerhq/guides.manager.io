---
title: "API a ak jeton aksè yo"
navTitle: "API a"
description: "Kite lòt lojisyèl li epi ekri done ou yo nan Manager. Sa API a ka fè, kijan yon pwogram konekte, epi ki kote dokimantasyon referans lan ye."
sourceHash: "71ce3c43e84a"
---
Manager gen yon koòdone pwogramasyon, yon API, ki pèmèt lòt lojisyèl travay ak done ou yo: yon boutik sou entènèt ki kreye fakti, yon eskrip ki enpòte tranzaksyon, yon zouti rapò ki li balans yo.

Ou bezwen API a sèlman si ou menm, oswa yon devlopè k ap travay pou ou, ap konekte Manager ak yon lòt bagay. Li pi itil sou edisyon sèvè ak edisyon cloud, paske lòt lojisyèl ka rive jwenn yo sou rezo a.

## Sa li ka fè

Prèske tout sa fòmilè yo ka fè:

- **Li** lis ak anrejistreman endividyèl: kliyan, fakti, resi, itèm envantè, reglaj.
- **Kreye, modifye epi efase** yo.
- **Li rapò** ak afichaj.
- **Voye pyès jwenn.**

Yon pwogram ki konekte sou non yon itilizatè ka fè sa itilizatè sa a gen dwa fè: yon itilizatè ki pa ka efase resi sou ekran an pa ka efase yo nan API a non plis.

Dat bloke a diferan. Se fòm ki sou ekran yo ki verifye l, se pa API a, kidonk yon pwogram ka toujou ekri nan yon peryòd ki bloke. Mete verifikasyon sa a nan pwogram ou an si sa enpòtan pou ou.

## Kijan demann yo ye

Demann yo se demann HTTPS òdinè ki voye epi resevwa JSON. Chak anrejistreman gen yon kle ki idantifye l, epi chan ki fè referans ak lòt anrejistreman, tankou kliyan ki sou yon fakti, genyen kle anrejistreman sa a.

An rezime:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Koneksyon.** Sou edisyon sèvè ak edisyon cloud, voye non itilizatè ak modpas yon itilizatè Manager ak chak demann, avèk otantifikasyon HTTP Basic. Kreye yon itilizatè pou pwogram nan epi ba li sèlman aksè li bezwen. Edisyon desktop la pa gen itilizatè epi li pa mande koneksyon.
- **Chwazi biznis la.** Bay non biznis la nan paramèt rekèt ``business`` oswa nan antèt ``Manager-Business``. ``GET /api4/businesses`` bay lis biznis yo, epi li pa bezwen non yon biznis.

Si ou voye demann pi vit pase sa sèvè a aksepte, li reponn ak estati 429 epi li mande ou eseye ankò apre yon segonn.

## Dokimantasyon referans lan

Chak operasyon gen pwòp espesifikasyon pa l, ki bay lis chan chak anrejistreman genyen, nan fòma OpenAPI, yon fòma pifò zouti devlopè ka li. Espesifikasyon yo pibliye sou [www.manager.io](https://www.manager.io/extend/).

Pwòp enstalasyon pa ou a bay menm espesifikasyon yo pou vèsyon w ap itilize a, nan ``/openapi/<operation>.json``. Sèvi ak yo pou jwenn chemen egzak ak non chan yo: se lojisyèl la menm ki pwodui yo, kidonk yo toujou ajou.

## Jeton aksè

Yon jeton aksè se yon fason ki pi ansyen pou yon pwogram konekte: yon sekrè ki pou yon sèl biznis epi ki ranplase yon non itilizatè ak yon modpas. API aktyèl la, nan ``/api4``, pa aksepte jeton aksè. Sèvi ak yon non itilizatè ak yon modpas pou nouvo travay.

Si ou gen yon pwogram ki deja sèvi ak yon jeton:

1. Louvri biznis la epi ale nan `Settings` → `Access Tokens`.
2. Klike sou `New Access Token` epi ba li yon non ki di pou kisa li la, tankou «Boutik entènèt».
3. Louvri jeton an. Ekran an montre adrès pou voye demann yo ak sekrè a. Sekrè a parèt yon sèl fwa: kopye l kounye a epi sere l yon kote ki an sekirite.

Bay chak pwogram pwòp jeton pa l, konsa ou ka retire youn san sa pa touche lòt yo. Pou retire aksè a, efase jeton an.

::: warning Trete yon jeton tankou yon modpas
Nenpòt moun ki gen sekrè a ka li epi chanje liv kontab ou yo. Pa voye l pa imèl, pa mete l nan yon paj wèb, epi pa anrejistre l nan yon depo kòd. Se menm bagay la pou modpas yon itilizatè ou te kreye pou yon pwogram.
:::

## Konsèy pou devlopè

- **Devlope sou yon kopi.** Enpòte yon bakòp kòm yon dezyèm biznis epi fè pwogram ou an travay sou li pandan w ap devlope.
- **Gade yon vrè anrejistreman anvan.** Kreye youn sou ekran an, li l atravè API a, epi sèvi ak rezilta a kòm modèl pou sa w ap voye.
- **Non ak kòd.** Bay kliyan, itèm ak kont yon `Code` si ou bezwen yon idantifyan pa ou ki pa chanje pou ou ka retwouve yo.
- **Pa pase ekriti nan gran liv la.** Kreye dokiman: yon fakti vant, yon resi. Manager tire kontablite a nan yo, egzakteman jan li fè l pou dokiman ou antre alamen. Gade [Sa chak tranzaksyon pase nan kont yo](/reference/postings/).
- **Enpòtasyon an gwo san kòd.** Si travay la se yon enpòtasyon ki fèt yon sèl fwa, `Batch Create` apati yon fèy kalkil ka sifi: gade [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/).

## Ekstansyon yo sèvi ak menm API a

Yon [ekstansyon](/customize/extensions/) se yon paj wèb ki parèt anndan Manager epi ki rele API ``/api4`` a sou non itilizatè ki konekte a. Si sa ou vle a se yon zouti pou moun k ap sèvi ak Manager, epi se pa yon koneksyon ak yon lòt sistèm, ekri yon ekstansyon.

## Gid sa yo disponib pou ajan AI

Chak gid sou sit sa a pibliye tou an Markdown senp, ak yon endèks nan [/llms.txt](/llms.txt) epi tout bagay nan yon sèl fichye nan [/llms-full.txt](/llms-full.txt). Yon asistan AI k ap ede ou ak Manager, oswa k ap ekri yon entegrasyon, ka li yo.
