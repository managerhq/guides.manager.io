---
title: "Iimayl"
description: "Qaansheegyada, bayaannada xisaabta iyo warqadaha mushaharka toos uga dir Manager. Dejinta server-ka iimaylka iyo qorista qaab-diyaarsanayaasha."
---
Marka iimaylka la dejiyo, badhan `Email` ah ayaa ka soo muuqda dukumiintiyada iyo warbixinnada. Markaad gujiso waxaa furmaya fariin uu dukumiintigu ku lifaaqan yahay isaga oo PDF ah, diyaarna u ah in la diro.

## Dejinta

Tag `Settings` → `Email Settings` → `SMTP server`.

Dooro `Protocol`:

### SMTP

Isticmaal server-ka iimaylka baxaya ee shirkadda iimaylka kuu haysa. Fariimuhu waxay ka imanayaan cinwaankaaga.

| Goobta | Waxa la geliyo |
|---|---|
| Server-ka | Server-ka iimaylka baxaya ee shirkadda iimaylka kuu haysa, tusaale ahaan `smtp.gmail.com` |
| `Port` | 465, 587 ama 25, sida ay shirkaddaadu tilmaanto |
| `Username` | Badanaa waa cinwaankaaga iimaylka oo dhammaystiran |
| `Password` | Erey-sireedka iimaylkaaga, ama erey-sireed app gaar u ah (app password) |
| `Email address` | Keliya haddii magacaaga isticmaale aanu ahayn cinwaan iimayl |

Bogagga caawimaadda ee shirkadda iimaylkaaga ayaa kuwan ku taxa “SMTP settings” hoostiisa.

Doorashooyinka:

- `Send a copy of every email to this address`: waxay ku siinaysaa diiwaan ku jira sanduuqaaga iimaylka.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: waxaa loogu talagalay oo keliya server-kaaga iimaylka ee leh shahaado uu isagu is-saxiixay. Calaamad la'aan u daa Gmail, Outlook iyo shirkadaha kale.

Shirkaddaadu waxay xaddidi kartaa inta fariin ee aad maalintii diri karto. Haddii aad wax badan dirto, ama aad rabto inaad qaansheegyada ka sooci iimaylkaaga gaarka ah, Manager u isticmaal sanduuq iimayl oo gooni ah ama adeeg iimaylka gudbiya (mail relay).

::: warning Gmail, Yahoo, Outlook iyo gelitaanka laba-tallaabo ah
Shirkadaha isticmaala xaqiijinta laba-tallaabo ah halkan kama aqbali doonaan erey-sireedkaaga caadiga ah. Dejinta amniga ee akoonkaaga iimaylka ka samee **erey-sireed app gaar u ah** oo kaas isticmaal.
:::

### HTTP

Wuxuu fariimaha ku diraa adeeg gudbin oo internetka ka shaqeeya, halkii uu ka isticmaali lahaa server-kaaga iimaylka. Geli cinwaanka adeegga, iyo cinwaan `Reply-to` ah si jawaabuhu kuu soo gaaraan. Manager wuxuu wadaa adeeg dadweyne oo bilaash ah oo ku yaal `email.manager.io`. Wuxuu faa'iido leeyahay marka shabakaddaadu xannibto SMTP, ama marka aanad rabin inaad sanduuq iimayl dejiso.

### Tijaabi

Isticmaal `Test email settings` ka hor inta aanad gujin `Update`. Haddii tijaabadu guuldarraysato, fariintu badanaa waxay sheegtaa sababta: erey-sireed khaldan, port khaldan, ama shirkadda oo diiday gelitaanka.

## Dir dukumiinti

1. Dukumiintiga ama warbixinta ku fur `View`.
2. Guji `Email`.
3. `To` waxaa laga buuxiyaa goobta `Email` ee macmiilka, iibiyaha ama shaqaalaha. Si aad ugu dirto dhowr qof, cinwaannada ku kala saar hakad ama hakad-dhibic.
4. Hubi `Subject` iyo fariinta. Labadaba waad u beddeli kartaa iimaylkan keliya.
5. Guji `Send`.

Dukumiintiga waxaa loo lifaaqaa isaga oo PDF ah. Horudhac PDF-ka ah ayaa fariinta dhinaceeda ka muuqda, si aad u aragto waxa uu qaataha helayo sida ay yihiin.

Fariinta waxaa loo diraa qoraal qaabaysan. Kala-goynta sadarrada waa la ilaaliyaa, Markdown fududna wuu shaqeeyaa: `**bold**` waxaa loo diraa far waaweyn oo madow.

### La dir faylasha taageera

Faylasha ku lifaaqan diiwaanka waxaa lagu dari karaa isla iimaylka. Marka hore ku lifaaq shaashadda eegista ee dukumiintiga: eeg [Liisaska iyo qalabka wadareed](/customize/lists-and-bulk-tools/). Shaashadda iimaylku markaas waxay PDF-ka agtiisa ku taxdaa fayl kasta oo leh sanduuq calaamadin. Calaamadee kuwa la raacinayo.

::: example
Waxaad iimayl ku diraysaa qiimeyn iib oo ku saabsan rakibidda nalal. Sawir-gacmeedka iyo shuruudaha heshiiska ayaa ku lifaaqan qiimeynta, markaa labadaba waad calaamadaynaysaa, macmiilkuna wuxuu helayaa saddex fayl: qiimeynta, sawir-gacmeedka iyo shuruudaha.
:::

## Qaab-diyaarsanayaasha

Si aanad mar kasta isla fariintii u qorin, nooc kasta oo dukumiinti ah u deji ujeedo iyo fariin caadi ah.

Tag `Settings` → `Email Settings` → `Email Templates`. Waxaa jira qaab-diyaarsane loogu talagalay qiimeynta iibka, amarrada iibka iyo qaansheegyada iibka, wargelinta deynta (credit note), qoraallada dhiibista, bayaannada xisaabta macaamiisha, qiimeynta iibsiga, amarrada iibsiga iyo qaansheegyada iibsiga, ogeysiisyada debit (debit note), rasiidyada, lacag-bixinnada iyo warqadaha mushaharka. Mid kastaa wuxuu liiska ku soo baxaa marka tabkiisa la shido.

Qaab-diyaarsane kastaa wuxuu leeyahay `Subject` iyo `Message body`. Weli labadaba waad ka beddeli kartaa iimayl kasta ka hor inta aanad dirin.

Hal meel-hayn ayaa la beddelaa marka iimaylka la sameeyo: `{{reference}}`, oo ah lambarka tixraaca ee dukumiintiga. U qor sidaas oo kale, iyada oo aan bannaan ku jirin qaansooyinka gudahooda. Wuxuu ka shaqeeyaa ujeedada iyo fariinta labadaba.

::: example Qaab-diyaarsane qaansheeg iib
**Ujeedo:** Qaansheegta {{reference}} ee ka timid Northwind Traders

**Fariin:**
Macmiilka sharafta leh,

Fadlan ka eeg lifaaqa qaansheegtaada. Faahfaahinta lacag-bixinta waxay ku taal qaansheegta guntiisa.

Waad ku mahadsan tahay ganacsigaaga.
:::

Ma jiraan meel-haynno loogu talagalay magaca macmiilka ama cadadka. Erayada ka dhig kuwo guud, ama magaca gacanta ku dar ka hor inta aanad dirin.

Wax kasta oo aan qaab-diyaarsane lahayn, sida warbixin maaliyadeed, wuxuu ku bilaabmaa cinwaankiisa oo ah ujeedada iyo fariin madhan.

## Diiwaanka iimaylada la diray

Fariin kasta oo la diro waa la diiwaangeliyaa. Fur `Emails` oo ku yaal xagga sare ee midig ee ganacsiga si aad u aragto waxa la diray, cidda loo diray iyo goorta. Haddii dhowr isticmaale iimayl diraan, liis hoos u furma ayaa liiska ku shaandheeya isticmaale ahaan. `View` wuxuu fariinta u muujiyaa sidii loo diray. Iimaylada la diray lama tafatiri karo.

Diiwaanku wuxuu muujinayaa in Manager fariinta u dhiibay server-ka iimaylka. Kuuma sheegayo in qaatuhu furay iyo in kale.

## Dirista kuwo badan hal mar

Ma jiro badhan “dhammaan u dir iimayl” ah oo qaansheegyada loogu talagalay. Si aad bayaannada xisaabta ugu dirto macaamiisha oo dhan, fur bayaan kasta oo dir. Daabacaadda wadareed, `Batch View` wuxuu hal bog ku muujiyaa dukumiintiyo badan: eeg [Liisaska iyo qalabka wadareed](/customize/lists-and-bulk-tools/).

## Haddii iimayladu aanay gaarin

| Calaamadda | Hubi |
|---|---|
| Tijaabadu waxay ku guuldarraysataa khalad gelitaan | Magaca isticmaalaha, erey-sireedka, erey-sireedka app-ka |
| Tijaabadu waxay ku guuldarraysataa khalad isku-xirnaan | Magaca server-ka iyo port-ka. Shabakaddaada ama shirkadda internetka kuu haysa ayaa laga yaabaa inay port-ka xannibto: tijaabi 587 |
| Waa la diray, laakiin macaamiishu ma helaan | Galkooda spam-ka. Ka dirista cinwaan ku yaal domain-kaaga, oo aad u marinayso shirkaddaada iimaylka, ayaa bixisa gaarsiinta ugu wanaagsan |
| Badhanka `Email` ma jiro | Dejinta iimaylka weli lama kaydin |
