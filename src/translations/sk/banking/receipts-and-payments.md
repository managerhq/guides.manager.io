---
title: "Príjmy a platby"
description: "Zaznamenávajte prichádzajúce a odchádzajúce peniaze. Všetky polia formulárov a podrobne rozobrané bežné prípady."
sourceHash: "1afc8d0c0824"
---
**Príjem** zaznamenáva peniaze, ktoré prišli na bankový alebo hotovostný účet. **Platba** zaznamenáva peniaze, ktoré z neho odišli. Spolu pokrývajú väčšinu toho, čo malá firma zaznamenáva.

Oba formuláre sú zrkadlovým obrazom jeden druhého, preto tento návod opisuje príjem a upozorňuje, v čom sa platba líši.

## Zaznamenanie príjmu

Otvorte kartu `Receipts` a kliknite na `New Receipt`.

| Pole | Čo zadať |
|---|---|
| `Date` | Deň, keď ste peniaze prijali |
| `Reference` | Nepovinné: číslo príjmového dokladu alebo referencia z bankového výpisu |
| `Paid by` | Kto zaplatil: `Customer`, `Supplier` alebo `Other`. Pri možnosti `Other` môžete napísať ľubovoľné meno |
| `Received in` | Bankový alebo hotovostný účet, na ktorý peniaze prišli |
| `Cleared` | Len pri účtoch, ktoré môžu mať čakajúce transakcie. Pozrite [Bankové a hotovostné účty](/banking/bank-accounts/) |
| `Description` | Nepovinné zhrnutie celého príjmu |

Potom nasledujú riadky. Každý riadok hovorí, za čo bola daná časť peňazí.

| Stĺpec | Čo zadať |
|---|---|
| `Item` | Nepovinné. Skladová alebo mimoskladová položka. Vyplní zvyšok riadka |
| `Account` | Za čo peniaze boli |
| `Description` | Nepovinné podrobnosti |
| `Qty`, `Unit price` | Zobrazujú sa, ak tieto stĺpce zapnete. Inak je tu len jedno pole `Amount` |
| `Tax Code` | Zobrazuje sa, keď máte daňové kódy |
| `Project`, `Division` | Zobrazujú sa, ak ich používate a účet ich umožňuje |

Kliknutím na `Add line` rozdelíte jeden príjem medzi viac účtov. Po dokončení kliknite na `Create`.

Pri **platbe** sa pole `Paid by` mení na `Payee` a pole `Received in` na `Paid from`. Všetko ostatné je rovnaké.

## Výber účtu

Účet odpovedá na otázku „za čo boli tieto peniaze?“.

| Situácia | Aký účet vybrať |
|---|---|
| Predaj za hotovosť | Váš výnosový účet tržieb, alebo vyberte skladovú položku |
| Zákazník uhrádza faktúru | `Accounts receivable`, potom zákazník a potom faktúra |
| Úhrada faktúry dodávateľa | `Accounts payable`, potom dodávateľ a potom faktúra |
| Úhrada účtu, ktorý ste nikdy nezadali ako faktúru | Nákladový účet: nájomné, elektrina, pohonné látky |
| Vlastník vkladá alebo vyberá peniaze | `Capital Accounts`, potom vlastník |
| Výplata mzdy zamestnancovi | `Employee clearing account`, potom zamestnanec |
| Nákup vybavenia | `Fixed assets, at cost`, potom majetok |
| Úhrada dane štátu | `Tax payable` |
| Prijatý alebo splatený úver | Účet úveru |
| Prijaté bankové úroky, zaplatené bankové poplatky | Výnosový účet, nákladový účet |

Ak si nie ste istí, či niečo vôbec je výnos alebo náklad, prečítajte si [Čo nie je výnos ani náklad](/concepts/not-income-not-expense/).

Ak pole `Account` necháte prázdne, suma pôjde na účet `Suspense`, kým sa k nej nevrátite a účet nevyberiete.

## Daň pri príjmoch a platbách

Sumy pri príjmoch a platbách sa považujú za sumy **vrátane** dane, ak neurčíte inak. Ak ste prijali 110 a daňový kód je 10 %, zadajte 110 a Manager vypočíta, že 100 je výnos a 10 je daň.

Ak zadávate sumy pred zdanením, zaškrtnite `Amounts are tax exclusive`.

Pri faktúrach je to naopak: tam sú sumy bez dane, ak nezaškrtnete `Amounts are tax inclusive`. Pozrite [Daň na transakciách](/tax/tax-on-transactions/).

## Možnosti pod riadkami

| Možnosť | Čo robí |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Pridá tieto stĺpce do riadkov |
| `Amounts are tax exclusive` | Daň sa pripočíta k sumám |
| `Fixed total` | Zadáte súčet, ktorý sa v banke skutočne pohol. Ak súčet riadkov vychádza inak, rozdiel pôjde na účet `Suspense`. Hodí sa, keď poznáte súčet, ale ešte ste nezistili jeho rozdelenie |
| `Custom title` | Zmení nadpis na vytlačenom doklade |
| `Footers` | Pridá text na spodok vytlačeného dokladu |

## Vzorové príklady

### Predaj za hotovosť

Zákazník kúpi tovar za 55.00 vrátane 10 % dane a zaplatí v hotovosti.

- `Received in`: Pokladňa v predajni. `Paid by`: `Other`.
- Riadok: `Account` Tržby, `Tax Code` 10 %, suma 55.00.

Manager zaznamená tržby 50.00 a daň na odvedenie 5.00.

Predaj za hotovosť nemusí byť zaplatený bankovkami a mincami. Je to každý predaj, pri ktorom zákazník platí na mieste, takže faktúra nie je potrebná. Predajňa s mnohými malými predajmi môže namiesto jedného príjmu za každý predaj zadať jeden príjem za celodennú tržbu.

::: note Čo predaj za hotovosť vynecháva
Príjem, ktorý ide priamo na výnosový účet alebo na položku, sa účtu `Accounts receivable` vôbec nedotkne. Nevyčerpá teda preplatok, ktorý u vás zákazník má, a neobjaví sa na výpise pre zákazníka, ani keď zákazníka vyberiete v poli `Paid by`. Ak potrebujete jedno alebo druhé, vystavte predajnú faktúru a príjem zaznamenajte k nej. To isté platí pre nákup od dodávateľa obyčajnou platbou.
:::

### Zákazník uhrádza faktúru

Rýchly spôsob: otvorte faktúru, kliknite na `Copy to` → `New Receipt`, vyberte bankový účet a kliknite na `Create`. Pozrite [Prijímanie platieb](/sales/getting-paid/).

### Jedna platba za viac vecí

Železiarstvu zaplatíte 1,340: 900 za materiál na zákazku, 240 za náradie a 200 za čistiace potreby.

- Tri riadky, každý s vlastným účtom a sumou.

Bankový výpis ukazuje jeden výber 1,340 a Manager tiež, pričom vaše náklady sú rozdelené správne.

### Vrátenie peňazí od dodávateľa

- `Paid by`: `Supplier`, vyberte dodávateľa.
- Riadok: ten istý nákladový účet, na ktorý išiel pôvodný nákup. Vrátené peniaze tento náklad znížia.

Ak bol pôvodný nákup nákupnou faktúrou s ťarchopisom, použite namiesto toho účet `Accounts payable` a dodávateľa. Pozrite [Ťarchopisy](/purchases/debit-notes/).

### Platba, ktorá sa vráti

Šek zákazníka sa vráti nepreplatený alebo banka vezme späť vklad. Pozrite [Vrátené a stornované platby](/banking/bounced-payments/).

## Zoznamy

Zoznamy `Receipts` a `Payments` zobrazujú dátum, dátum zúčtovania transakcie, referenciu, kto platil alebo komu sa platilo, bankový účet, popis, použité účty a sumu. Cez `Search` nájdete transakciu podľa sumy, mena alebo referencie.

Prevody medzi účtami v týchto zoznamoch nie sú. Majú vlastnú kartu. Všetky tri druhy sa zobrazia spolu, keď na karte `Bank and Cash Accounts` kliknete na zostatok účtu.

## Presun mnohých riadkov na iný účet

Funkcia `Find & recode` v spodnej časti kariet `Receipts` a `Payments` zmení účet alebo daňový kód v mnohých riadkoch naraz.

1. Kliknite na `Find & recode`. Manager vypíše riadky príjmov (alebo riadky platieb), jeden riadok zoznamu na každý riadok transakcie, takže jeden riadok rozdelenej transakcie možno zmeniť bez ostatných.
2. Písaním do vyhľadávacieho poľa zoznam zúžite. Hľadá sa v dátume, bankovom účte, popise, účte a daňovom kóde.
3. Zaškrtnite riadky, ktoré chcete zmeniť.
4. Dole vyberte nový `Account`, nový daňový kód alebo oboje. Čo necháte prázdne, zostane tak, ako je.
5. Kliknite na `Bulk Update`.

Riadky s položkou sa nezobrazujú, lebo ich účet určuje položka.

::: example Rozdelenie jedného výnosového účtu na tri
Majiteľka cateringovej firmy zaznamenávala každý predaj na jeden účet „Tržby“. Teraz chce svadby a súkromné akcie vidieť oddelene. Premenuje „Tržby“ na „Firemný catering“, pridá dva výnosové účty, vo funkcii `Find & recode` nájde príjmy za svadby, zaškrtne ich a presunie na účet „Svadby“. Potom urobí to isté so súkromnými akciami.
:::

Je to aj rýchla náprava, keď [bankové pravidlo](/banking/bank-rules/) poslalo importované riadky na nesprávny účet alebo keď váš účtovník na konci roka rozhodne, že celá skupina platieb patrí na iný nákladový účet.

## Príjmy a platby, ktoré nepíšete

- **Importované bankové výpisy** vytvárajú príjmy a platby za vás. Pozrite [Import bankových výpisov](/banking/import-bank-statements/).
- **Opakujúce sa** príjmy a platby, napríklad nájomné, stačí nastaviť raz. Pozrite [Opakujúce sa transakcie](/customize/recurring-transactions/).
- **Skopírovať do** z faktúry vyplní príjem alebo platbu k tejto faktúre.
