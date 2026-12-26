---
title: "Fè bakòp epi restore"
description: "Fè yon kopi yon biznis pou ou ka restore l apre yon erè, yon òdinatè ki an pàn oswa yon vòl. Chak konbyen tan, ki kote pou kenbe l, epi kijan pou reprann li."
sourceHash: "2274e2bbb696"
---
Yon bakòp se yon kopi yon sèl biznis nan yon sèl fichye. Avèk li ou ka reprann liv kontab ou yo apre yon dis ki an pàn, yon òdinatè pòtab yo vòlè, oswa yon erè ou pa ka defèt. San li ou ka pèdi tout bagay.

Sou edisyon desktop ak edisyon sèvè, **bakòp yo se responsablite pa ou**. Pa gen anyen ki fè yo pou ou.

## Fè yon bakòp

1. Louvri biznis la.
2. Klike sou `Backup` anwo adwat.
3. Chwazi opsyon yo:

| Opsyon | Sa li fè |
|---|---|
| `Timestamp` | Li ajoute dat jodi a nan non fichye a, pa egzanp `Northwind (2026-03-31).manager`. Koche l, pou bakòp yo pa ekraze youn lòt |
| `Attachments` (pyès jwenn) | Li mete fichye ou te atache nan anrejistreman yo ladan l. Lè sa a bakòp la se yon fichye `.tar` ki gen biznis la ak pyès jwenn li yo |

4. Anrejistre fichye a.

Yon bakòp gen yon sèl biznis. Si ou kenbe plizyè biznis, fè bakòp chak grenn.

::: warning Pyès jwenn yo apa
Fichye `.manager` la gen tout done kontab ou yo: tranzaksyon, reglaj, istorik ak jounal imèl ki voye yo. Li **pa** gen fichye ki atache yo, tankou fakti ou eskane. Si ou sèvi ak pyès jwenn, koche `Attachments`, sinon yo pa nan bakòp ou a.
:::

## Ki kote pou kenbe bakòp yo

Yon bakòp ki sou menm dis ak orijinal la pwoteje ou kont erè, men li pa pwoteje ou si ou pèdi òdinatè a. Kenbe kopi yon lòt kote:

- yon dis ekstèn ou dekonekte apre sa,
- yon sèvis estokaj cloud,
- yon lòt òdinatè.

Kenbe plis pase youn. Si yon bagay te mal pase sa gen twa semèn epi se jodi a sèlman ou remake sa, bakòp ayè a gen menm pwoblèm nan.

## Chak konbyen tan

Tès la senp: fè bakòp ase souvan pou ou ta dakò, epi pou ou ta kapab, antre ankò tout sa ki anrejistre depi dènye bakòp la.

| Aktivite | Fè bakòp |
|---|---|
| Itilizasyon chak jou | Chak jou ou antre done, oswa omwen chak semèn |
| Anvan yon operasyon an gwo oswa yon enpòtasyon labank | Chak fwa |
| Anvan ou mete Manager ajou | Chak fwa |
| Apre ou fin fèmen yon mwa oswa yon ane | Kenbe bakòp sa a pou tout tan |

Yon woutin senp: koche `Timestamp`, epi nan fen chak jounen travay fè bakòp nan yon dosye sèvis estokaj cloud ou a senkwonize.

## Restore yon bakòp

Restore vle di enpòte bakòp la kòm yon biznis.

1. Ale sou ekran `Businesses` la.
2. Klike sou `Add Business` → `Import Business`.
3. Chwazi fichye bakòp la: yon fichye `.manager`, oswa yon fichye `.tar` si li gen pyès jwenn ladan l.
4. Klike sou `Import Business`.

Enpòtasyon an **pa janm ekraze** yon biznis ki deja egziste. Si gen yon biznis ki gen menm non an, sa ou enpòte a ajoute ak yon nimewo apre non li, tankou «Northwind(1)». Verifye se li menm ou vle a, apre sa retire ansyen an epi chanje non nouvo a.

Biznis ou enpòte a pran non fichye a. Kidonk yon bakòp ki fèt ak `Timestamp` rive ak dat la nan non li, tankou «Northwind (2026-03-31)», sa ki di ou ki kopi w ap gade. Pou retire dat la, chanje non fichye a anvan ou enpòte l, oswa sèvi ak `Rename` apre sa. Sa pa touche non ki enprime sou dokiman ou yo: non sa a se `Business Name` anba `Settings` → `Business Details`.

Louvri biznis ou enpòte a epi gade `Summary` anvan ou konte sou li. Apre sa asire ou se yon sèl kopi k ap sèvi. De biznis ki gen prèske menm non fè li fasil pou yon moun antre done nan move a.

Egzèse ou fè yon restorasyon yon fwa, anvan ou bezwen l.

Yon ansyen vèsyon Manager pa ka louvri yon bakòp yon vèsyon ki pi nouvo fè. Mete Manager ajou anvan.

## Defèt san bakòp

Pou yon sèl erè, ou ka pa bezwen bakòp ditou:

- **Modifye oswa efase** tranzaksyon ki pa bon an. Rapò yo korije tèt yo.
- **Istorik la**, anwo adwat nan biznis la, bay lis chak chanjman, ak ki moun ki fè l ak ki lè, epi li montre kijan yon anrejistreman te ye anvan. Gade [Istorik, mizajou ak antretyen](/admin/history-and-updates/).
- **Yon biznis ou retire** pa efase. Li ale nan yon korbèy, kote ou ka restore l.

## Retire yon biznis

Sou ekran `Businesses` la klike sou `Remove Business`, chwazi biznis la epi konfime. Li ale nan korbèy la.

Klike sou ikòn korbèy la pou wè biznis ou retire yo. Apati la ou ka fè `Restore Business`. Efase nèt posib sèlman lè yon biznis gen plis pase 30 jou nan korbèy la.

## Edisyon cloud la

Sou edisyon cloud la, se sèvis la ki kenbe bakòp pou ou. Ou toujou ka telechaje pa ou ak `Backup`, epi li saj pou ou fè sa nan fen chak ane.

## Desktop: yon kopi otomatik deyò lokal ou

Edisyon desktop la kenbe tout biznis yo nan yon sèl dosye done. Si ou deplase dosye sa a anndan yon dosye yon sèvis estokaj cloud senkwonize, chak chanjman kopye deyò òdinatè ou otomatikman: gade [Deplase yon biznis](/admin/moving-data/). Sa se yon plis ki itil, li pa ranplase bakòp ki gen dat, paske yon erè senkwonize tou.
