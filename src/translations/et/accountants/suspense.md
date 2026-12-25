---
title: "Selgitamata summade konto"
description: "Mis on selgitamata summade konto, mille Manager kuvab nimega „Vajadusel vali konto“, mis sinna summasid tekitab ja kuidas see tühjaks teha."
sourceHash: "a7119c5a9774"
---
`Suspense` on selgitamata summade konto: sinna paneb Manager summa, kui ta ei tea, kuhu see kuulub. Tänu sellele saad pooleli oleva töö salvestada, ilma et raamatupidamine tasakaalust välja läheks.

See ilmub vahekaardile `Summary` pealkirja `Equity` alla ainult siis, kui sellel on saldo. **Lõpetatud raamatupidamises selgitamata summade rida ei ole.**

Kontot `Suspense` ei saa luua, ümber nimetada, teisaldada ega kustutada ja seda ei ole kontoplaanis. Kui vormi tühjal kontoväljal on halli kirjaga `Suspense`, siis sinna summa lähebki, kuni sa midagi valid.

## Mis tekitab summasid selgitamata summade kontole

| Põhjus | Kuidas parandada |
|---|---|
| Laekumise, tasumise või arve real ei ole täidetud ei väli `Account` ega väli `Item` | Ava dokument ja vali konto |
| Imporditud pangatehingud, mis on veel kategoriseerimata | Kategoriseeri need: vaata [Pangakonto väljavõtete importimine](/banking/import-bank-statements/) |
| Rida kasutab kontrollkontot, kuid alamkonto on puudu, näiteks `Accounts receivable` ilma kliendita või `Fixed assets, at cost` ilma varata | Vali klient, tarnija, vara, töötaja või muu alamkonto |
| Pearaamatu kanne, mille deebet ja kreedit ei ole võrdsed | Paranda kanne |
| Laekumine või tasumine, millel on märgitud `Fixed total`, kuid mille read ei anna kokku kogusummat | Paranda read või kogusumma |
| Laekumine või tasumine, millel ei ole pangakontot valitud | Vali konto |
| Laoväline artikkel, millele ei ole kontot määratud | Määra artiklile konto kohas `Settings` → `Non-inventory Items` |
| Palgalipiku artikkel, millele ei ole kontot määratud | Määra konto kohas `Settings` → `Payslip Items` |
| Kuluaruanne (Manageris „Majanduskulude võlg“), mille väljal `Paid by` ei ole midagi valitud | Ava see ja vali, kes maksis |

## Konto tühjendamine

1. Klõpsa vahekaardil `Summary` konto `Suspense` saldot.
2. Manager loetleb kõik tehingud, mis seda saldot mõjutavad.
3. Ava igaüks nupuga `Edit` ja täida see lõpuni.

Kui viimane on parandatud, kaob rida ära.

::: warning Ära tühjenda selgitamata summade kontot pearaamatu kandega
Pearaamatu kanne, mis tõstab saldo kuhugi mujale, kaotab rea ära ja jätab kõik vigased tehingud nii, nagu need olid. Siis on nii bilanss kui ka kasumiaruanne valed ja probleeme on palju raskem üles leida. Paranda tehingud ise.
:::

::: tip Palju korraga
Kui selgitamata summade kontol on samal põhjusel kümneid tehinguid, näiteks sadu imporditud pangaridu, ära paranda neid ükshaaval. Kasuta imporditud ridade jaoks [panga reegleid](/banking/bank-rules/) ja kõige muu jaoks funktsiooni `Batch Update`. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).
:::

## Kas peaksin kunagi meelega selgitamata summade kontole konteerima?

Mõnikord, lühikeseks ajaks. Kui raha laekub ja sa veel ei tea, mille eest, on selle kirjendamine ilma kontota parem kui oletamine: see seisab kontol `Suspense`, kus sa seda unustada ei saa. Mine tagasi ja paranda see, kui oled asjas selgusele jõudnud.

Ära kasuta seda mitte millegi alalise asukohana ja tee see tühjaks, enne kui koostad aruandeid maksudeklaratsiooni või oma raamatupidaja jaoks.
