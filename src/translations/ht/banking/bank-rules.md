---
title: "Règ labank"
description: "Montre Manager kijan pou l kategorize tranzaksyon labank ou enpòte yo pou ou, dapre mo ki nan deskripsyon yo."
sourceHash: "aab639849be3"
---
Yon règ labank di: «lè yon tranzaksyon ou enpòte sanble ak sa a, kategorize l konsa». Apre kèk mwa ou fin ap kreye règ, pifò nan chak enpòtasyon kategorize poukont li.

Règ yo aplike sèlman sou tranzaksyon ou enpòte ki poko kategorize. Yo pa janm chanje tranzaksyon ou te antre alamen oswa ou te deja kategorize.

## Kreye yon règ

Fason ki pi fasil la se apati lis tranzaksyon ki pa kategorize yo: bò kote yon tranzaksyon ki pa gen okenn règ ki koresponn ak li, sèvi ak bouton an pou kreye yon règ. Manager ranpli deskripsyon an pou ou.

Ou ka ale tou nan `Settings` → `Bank Rules`. Gen de lis: `Receipt Rules` pou lajan ki antre ak `Payment Rules` pou lajan ki soti. Klike sou `New Receipt Rule` oswa `New Payment Rule`.

### Kondisyon yo

Fòk tout kondisyon yo vre pou règ la aplike.

| Kondisyon | Sa li vle di |
|---|---|
| `If bank account is:` | Règ la aplike sou kont sa a sèlman. Kite l vid pou nenpòt kont |
| `... and amount is` | `Any amount`, `Exactly`, `More than` oswa `Less than` yon chif |
| `... and description contains` | Youn oswa plizyè mo oswa ekspresyon. Deskripsyon tranzaksyon an dwe genyen yo chak. Lèt majiskil ak lèt miniskil pa fè diferans |

Yon règ bezwen omwen yon mo nan deskripsyon an. Yon règ ki pa gen okenn pa janm aplike.

### Rezilta a

| Chan | Sa li vle di |
|---|---|
| `Paid by` oswa `Payee` | Kliyan an, founisè a oswa lòt non pou mete sou tranzaksyon an |
| Liy | Youn oswa plizyè liy, chak ak yon `Account` oswa yon `Item`, epi si ou vle `Description`, `Tax Code` ak `Division` |

Pou separe yon tranzaksyon an plizyè pati, ajoute plis pase yon liy. Chak liy pran swa yon `Exact amount` swa yon `Percentage`. Pousantaj yo aplike sou sa ki rete apre montan egzat yo fin retire.

## Egzanp

**Lwaye pou yon pwopriyetè**

- Deskripsyon an gen ladan: `ACME PROPERTY`
- Liy: kont `Rent`

**Frè labank, ki toujou piti**

- Deskripsyon an gen ladan: `FEE`
- Montan an: `Less than` 50
- Liy: kont `Bank charges`

**Yon bòdwo telefòn ki 30% pèsonèl**

- Deskripsyon an gen ladan: `TELCO MOBILE`
- Liy 1: kont `Telephone`, `Percentage` 70
- Liy 2: kont `Capital Accounts` → pwopriyetè a → prelèvman, `Percentage` 30

**Yon kliyan regilye ki peye pa transfè labank**

- Deskripsyon an gen ladan: `BLUE HARBOUR CAFE`
- Moun ki peye a: kliyan Blue Harbour Café
- Liy: kont `Accounts receivable` → Blue Harbour Café

Apre sa, Manager aplike lajan an sou fakti ki pi ansyen kliyan sa a poko peye. Gade [Resevwa peman](/sales/getting-paid/).

## Lè plis pase yon règ koresponn

Manager sèvi ak sa ki pi presi a: règ kote mo deskripsyon yo pi long lè ou mete yo ansanm. Kidonk yon règ pou `FUEL STATION MAIN ST` pase devan yon règ pou `FUEL`.

## Aplike règ yo

1. Nan `Bank and Cash Accounts`, klike sou chif ki anba `Uncategorized Receipts` oswa `Uncategorized Payments`.
2. Ranje ki gen yon règ ki koresponn ak yo montre kont règ la pwopoze a.
3. Si yon pwopozisyon pa bon paske règ la pa bon, klike sou `Edit Bank Rule` sou ranje a epi korije règ la.
4. Koche ranje ou dakò ak yo, oswa koche yo tout.
5. Klike sou `Batch Update`.

Tranzaksyon ou kategorize alamen ak `Edit` soti nan lis la touswit, kidonk nòmalman sa ou koche se sèlman sa règ yo te rekonèt.

## Konsèy pou bon règ

- **Sèvi ak tèks ki pi kout la, depi li inik.** Deskripsyon labank yo souvan gen dat ak nimewo referans ki chanje. Sèvi ak `NETFLIX`, pa ak `NETFLIX.COM 0412 REF 88213`.
- **Sèvi ak kondisyon sou montan an pou distenge** de bagay ki soti nan menm benefisyè a, tankou yon abònman chak mwa ak yon abònman chak ane.
- **Mete non an nan règ la.** Tranzaksyon ou enpòte rive san kliyan ni founisè. Yon règ se fason ki pi fasil pou ranpli `Paid by` oswa `Payee`.
- **Pa fè règ pou sa ki rive yon sèl fwa.** Yon tranzaksyon ki pa pral tounen ankò pi rapid pou kategorize ak `Edit` pase ak yon règ ou pa janm pral sèvi de fwa.
- **Verifye pwopozisyon yo anvan ou aplike yo.** Yon règ ki rekonèt `SHELL` ap rekonèt «SHELLEY CONSULTING» tou.
- **Fè netwayaj.** Make kòm inaktif règ ki pou founisè ou pa sèvi ak yo ankò.
