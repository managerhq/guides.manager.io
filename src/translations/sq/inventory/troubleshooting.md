---
title: "Problemet me stokun dhe si t'i rregulloni"
navTitle: "Problemet me stokun"
description: "Sasi negative, kosto zero e mallrave të shitura, një gjendje te Pastrim negativ i inventarit dhe sasi që nuk ulen kurrë."
sourceHash: "2d39c5898243"
---
Shumica e problemeve me stokun vijnë nga një prej tri shkaqeve: dokumente të regjistruara në radhë të gabuar, kutitë „vepron edhe si“, ose kosto për njësi të papërditësuara. Kjo faqe rendit simptomat dhe zgjidhjen për secilën.

## Sasia në stok nuk ulet kurrë (ose nuk rritet kurrë)

**Simptoma.** Keni muaj që shisni dhe `Qty on hand` nuk ka ndryshuar. `Qty to deliver` është e madhe.

**Shkaku.** Faturat tuaja të shitjeve nuk e kanë të shënuar `Also acts as delivery note`, dhe ju nuk regjistroni fletëdërgesa. Versioni në anën e blerjeve: `Qty to receive` është e madhe sepse faturat e blerjeve nuk e kanë të shënuar `Also acts as goods receipt`.

**Zgjidhja.**

1. Për të ardhmen, shënoni kutinë te `Form Defaults` në skedat `Sales Invoices` dhe `Purchase Invoices`.
2. Për faturat ekzistuese, përdorni `Batch Update` në ato skeda për ta shënuar kutinë në të gjitha njëherësh. Shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).

Shihni [Sasitë që ndjek Manager](/inventory/quantities/).

## Kostoja e mallrave të shitura është zero, ose fitimi duket tepër i lartë

**Simptoma.** `Inventory - cost` është zero ose shumë më e ulët se ç'duhet. `Inventory Profit Margin` tregon një marzh afër 100%.

**Shkaku.** Artikujt nuk kanë kosto për njësi, ose kostot për njësi janë të papërditësuara.

**Zgjidhja.** Ekzekutoni `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, pastaj `Apply Changes`. Shihni [Kostoja e stokut](/inventory/costing/).

## Sasia në zotërim ose Sasia në stok është negative

**Simptoma.** Një sasi është nën zero dhe shfaqet me të kuqe.

**Shkaku.** Sipas regjistrave tuaj, keni shitur ose dorëzuar më shumë sesa keni blerë ose pranuar ndonjëherë. Manager e lejon këtë, sepse në jetën reale shitja shpesh regjistrohet përpara blerjes. Arsyet e zakonshme:

| Arsyeja | Zgjidhja |
|---|---|
| Blerja nuk është regjistruar ende | Regjistrojeni |
| Blerja ka datë pas shitjes | Korrigjoni datën |
| Blerja është regjistruar nën një artikull tjetër | Ndryshoni blerjen dhe zgjidhni artikullin e duhur |
| Një shitje është regjistruar dy herë | Fshini dublikatën |
| Kishte mall përpara se të fillonit të përdornit Manager | Regjistroni një gjendje fillestare për artikullin |
| Njësitë nuk përputhen: blerë me kuti, shitur me copë | Përdorni vazhdimisht një njësi të vetme, ose konvertoni me një porosi prodhimi |

Klikoni mbi sasinë për të parë transaksionet sipas radhës së datave dhe për të gjetur ku u bë negative për herë të parë.

::: note Shitje me para në dorë të mallrave që nuk i keni ende
Një arkëtim i heq gjithmonë mallrat nga rafti menjëherë. Nëse merrni pagesën për diçka që nuk e keni në stok, artikulli bëhet negativ, dhe te `Qty to deliver` nuk shfaqet asgjë që t'ju kujtojë se klienti është ende në pritje. Mbani vetë shënim për atë që i detyroheni klientit. Ose regjistrojeni shitjen si faturë shitjeje pa `Also acts as delivery note`, dhe një arkëtim kundrejt asaj fature: mallrat shfaqen atëherë te `Qty to deliver` derisa t'i dorëzoni.
:::

## Një gjendje te „Pastrim negativ i inventarit“

**Simptoma.** Një llogari me emrin `Negative inventory clearing` tregon një gjendje në skedën `Summary`.

**Çfarë është.** Kur sasia në zotërim e një artikulli është zero ose negative, në raft nuk ka asgjë që llogaria `Inventory on hand` ta vlerësojë. Çdo shumë kostoje që mbetet ende e lidhur me artikullin shfaqet në vend të kësaj te `Negative inventory clearing`, në mënyrë që `Inventory on hand` të tregojë gjithmonë vetëm vlerën e mallit që e zotëroni vërtet.

Një gjendje atje do të thotë: këta artikuj kanë sasi zero ose më pak, dhe kostot e tyre nuk janë barazuar ende.

**Zgjidhja.**

1. Klikoni mbi gjendjen. Manager rendit artikujt përkatës.
2. Merruni me shkakun: zakonisht një blerje që mungon ose që është regjistruar me vonesë, si në tabelën më sipër.
3. Klikoni `Recalculate` për të ekzekutuar `Inventory Cost Correction`.

Sapo artikulli të ketë sërish mall dhe kostot e tij të jenë rillogaritur, gjendja mbyllet vetë.

Nëse mbetet një shumë e vogël për një artikull që nuk e mbani më në stok, në të njëjtin ekran ka një buton `New Journal Entry`. Ai përgatit një regjistrim që i kalon gjendjet e zgjedhura te `Inventory - cost`.

## Kostoja totale në skedën „Artikujt e stoku“ nuk përputhet me bilancin

**Kontrolloni.**

- `Negative inventory clearing`: shumat që janë atje nuk janë te `Inventory on hand`.
- Llogaritë e kontrollit të përshtatura: artikujt e caktuar në një llogari tjetër kontrolli janë në një rresht tjetër të bilancit.
- Datat: skeda tregon gjendjen e sotme; bilanci juaj mund të jetë për një datë tjetër.

`Reports` → `Inventory Value Summary` rakordon vlerën në çelje, lëvizjet dhe vlerën në mbyllje për çdo artikull.

## Kostoja mesatare e një artikulli duket e gabuar

Klikoni `Total cost` ose `Qty owned` të artikullit për të renditur çdo transaksion me shumën e tij.

| Çfarë shihni | Kuptimi |
|---|---|
| Një blerje me sasi dhe pa shumë, ose me shumë dhe pa sasi | Një rresht i regjistruar gabim. Ndryshoni dokumentin |
| Një blerje në valutë të huaj me një vlerë të çuditshme | Kursi i këmbimit në atë faturë është i gabuar |
| Një faturë blerjeje me çmime që e përfshijnë tatimin dhe pa kod tatimi | Tatimi është përfshirë në kosto |
| Shitje të kostuara me kosto për njësi shumë të ndryshme në data të afërta | Kostot për njësi janë shkruar me dorë, ose një korrigjim është vonuar. Ekzekutoni `Inventory Cost Correction` |

## Ndryshova një blerje të vjetër dhe kostos së mallrave të shitura nuk i ndodhi asgjë

Kostot për njësi përditësohen vetëm kur ekzekutoni `Inventory Cost Correction`. Ekzekutojeni.

Nëse periudha është e mbyllur, kostot për njësi brenda saj nuk do të ndryshohen. Shihni [Data e mbylljes](/accountants/lock-date/).

## Nuk mund të fshij një artikull stoku

Ai është përdorur në të paktën një dokument. Manager i rendit ato. Në vend të fshirjes, shënoni `Inactive` tek artikulli: ai zhduket nga listat, kurse historiku i tij mbetet.
