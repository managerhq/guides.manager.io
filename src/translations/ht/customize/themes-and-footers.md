---
title: "Tèm ak pye paj"
description: "Chanje aparans fakti ak lòt dokiman yo, epi ajoute tèks tankou detay bankè ak kondisyon anba yo."
sourceHash: "6bffc3093548"
---
Twa bagay kontwole aparans yon dokiman enprime:

| Kisa | Sa li kontwole | Efò |
|---|---|---|
| Detay biznis la | Non ou, adrès ou ak logo ou anwo | Yon minit |
| Pye paj | Tèks anba: detay pou peman, kondisyon, nòt | Kèk minit |
| Tèm | Tout dispozisyon an | Plis. Li mande HTML, oswa èd |

Pifò biznis bezwen sèlman de premye yo.

## Detay biznis la

`Settings` → `Business Details`. Antre non ou ak adrès ou, epi ajoute logo ou nan `Image`. Yo parèt sou chak dokiman.

## Pye paj

Yon pye paj se yon blòk tèks ki enprime anba yon dokiman. Pye paj kouran:

- Detay kont labank pou peman
- Kondisyon peman ak règ sou frè pou reta
- Yon mo remèsiman
- Tèks legal peyi ou a egzije sou fakti yo

### Kreye yon pye paj

1. Ale nan `Settings` → `Footers`.
2. Chwazi kalite dokiman an: fakti vant, pwofòma vant, bon kòmann, souch pewòl elatriye. Chak kalite gen pwòp lis pa li.
3. Klike sou `New Footer`.
4. Antre yon `Name` pou pwòp referans ou ak `Content` la.

`Content` la ka tèks senp oswa HTML. Fòmilè a bay lis baliz fizyon ou ka mete ladan l: ranplasan ki ranplase ak valè ki soti nan dokiman an lè li enprime.

Tèks senp kenbe so liy li yo. HTML ba ou kontwòl sou aparans lan:

| Ou vle | Kontni |
|---|---|
| Kondisyon an ti lèt gri | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Yon bwat vid pou yon siyati | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Sèvi ak yon pye paj pou tèks ki menm sou chak dokiman, tankou detay bankè ak kondisyon. Sèvi ak yon [chan pèsonalize](/customize/custom-fields/) pou yon bagay ki chanje de yon dokiman a yon lòt. Mete tèks ki fòmate nan yon pye paj, pa nan yon deskripsyon ni nan yon chan pèsonalize tèks: sa yo enprime jan yo tape a, donk HTML ki ladan yo parèt kòm kòd.

### Sèvi ak yon pye paj

Sou yon dokiman, chwazi l nan chan `Footers` la. Ou ka chwazi plis pase youn: yo enprime youn apre lòt.


Pou gen yon pye paj sou chak nouvo dokiman kalite sa a, defini l nan `Form Defaults` nan tab la: louvri `Sales Invoices`, klike sou `Form Defaults`, chwazi pye paj la, klike sou `Update`.

### Imaj nan pye paj

Pou mete yon imaj, tankou yon siyati oswa yon kòd QR pou peman, fòk li entegre nan HTML pye paj la kòm yon baliz `<img>` an Base64.

## Tit

Chak kalite dokiman gen yon kaz pou koche `Custom title`. Koche l pou ranplase tit pa defo a: «Fakti fiskal» olye «Fakti», «Fakti pwofòma» pou yon pwofòma vant.

## Tèm

Yon tèm ranplase dispozisyon estanda dokiman yo ak pwòp konsepsyon pa ou.

### Jwenn yon tèm tou pare

Louvri `Extensions` nan ba anwo a epi chèche ekstansyon tèm yo. Li ofri modèl ou ka enstale san ou pa ekri anyen. Gade [Ekstansyon](/customize/extensions/).

### Kreye pa ou

1. Ale nan `Settings` → `Themes` epi klike sou `New Theme`.
2. Ba li yon `Name`.
3. `Template` kenbe konsepsyon an. Yon nouvo tèm kòmanse ak yon eskèlèt ki mache.

Yon tèm se yon paj HTML konplè ak pwòp estil ak eskrip pa li. Lè yon dokiman afiche, paj la chaje done dokiman an epi li dispoze yo. Kòmantè ki nan eskèlèt la dekri done yo epi yo sijere pou ou bay yon asistan IA eskèlèt la ansanm ak yon deskripsyon konsepsyon ou vle a, sa ki se yon fason pratik pou jwenn yon tèm san ou pa aprann HTML.

Tèm ki soti nan ansyen vèsyon yo, ki ekri nan langaj modèl Liquid (ou rekonèt yo ak baliz tankou `{{ business.name }}`), toujou mache, men nouvo tèm yo dwe sèvi ak fòma aktyèl la.

### Aplike yon tèm

- Sou yon sèl dokiman: koche `Custom theme` epi chwazi l.
- Sou chak nouvo dokiman yon kalite: defini l nan `Form Defaults` nan tab sa a.

Yon tèm pa gen apèsi pa li. Kenbe yon dokiman ki sèvi ak tèm nan louvri nan yon dezyèm onglè navigatè a epi aktyalize l apre chak chanjman.

## Sa ki parèt sou dokiman an

Anpil bagay sou yon dokiman enprime kontwole ak kaz pou koche ki sou dokiman an li menm, pa ak tèm nan:

| Kaz pou koche | Efè |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Li montre kolòn sa yo |
| `Show tax amount column` | Li montre taks la pou chak liy |
| `Show item images` | Li montre imaj itèm nan sou chak liy |
| `Hide` → `Due date`, `Balance due` | Li kite sa yo deyò |
| `Total amount in base currency` | Li ajoute yon total nan deviz prensipal ou sou fakti ki nan deviz etranje |
| `Hide item name on printed documents` (sou itèm nan) | Li enprime kòd itèm nan sèlman |

Defini sa ou toujou vle yo nan `Form Defaults`.

Fòma dat ak nimewo yo soti nan `Settings` → `Date & Number Format`.
