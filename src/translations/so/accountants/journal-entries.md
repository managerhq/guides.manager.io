---
title: "Diiwaangelinta joornaalka"
description: "Goorta la isticmaalo diiwaangelin joornaal, goorta aan la isticmaalin, sida foomka loo buuxiyo, iyo sixitaanno caadi ah oo tusaalooyin la socdaan."
---
Diiwaangelinta joornaalku waa meesha keliya ee Manager ku taal ee aad adigu ku qorto debit iyo kredit, oo ah labada dhinac ee diiwaangelin kasta (shaashaddu waxay u taqaan “Midig Ka Dheelli Tirma” iyo “Bidix Ka Dheelli Tirma”). Waxaa loogu talagalay sixitaannada aan dukumenti kale daboolin.

## Goorta la isticmaalo, iyo goorta aan la isticmaalin

Isticmaal tabka hawsha loogu talagalay mar kasta oo uu jiro. Wuxuu ku siinayaa lambarayn, xaalado, bayaanno iyo warbixinno aysan diiwaangelin joornaal bixin.

| Ha u isticmaalin diiwaangelin joornaal | Beddelkeeda isticmaal |
|---|---|
| Lacag la helay ama la bixiyey | `Receipts`, `Payments` |
| Lacag loo wareejinayo xisaabaadkaaga dhexdooda | `Inter Account Transfers` |
| Iib iyo soo iibsasho deyn ah | `Sales Invoices`, `Purchase Invoices` |
| Mushahar | `Payslips` |
| Qiimo-dhac | `Depreciation Entries` |
| Kayd lumay | `Inventory Write-offs` |
| Haraaga furitaanka | `Settings` → `Starting Balances` |

U isticmaal diiwaangelin joornaal:

- Kharashaadka la galay ee aan weli la bixin (accruals) iyo lacagaha hore loo bixiyey, dhammaadka muddada
- Sixidda lacag la geliyey xisaab khaldan, marka aadan wax ka beddeli karin tii asalka ahayd
- U qoondaynta faa'iidada xisaabaadka raasumaalka ee shuraakada
- Ku dhawaaqidda faa'iido-qaybsi (dividend)
- Diiwaangelinta dulsaar lagu daray deyn
- Tirtiridda deyn xun
- Dib-u-kala-saarid xisaabaadka bayaanka booska maaliyadeed dhexdooda ah

## Buuxi foomka

Fur `Journal Entries` oo guji `New Journal Entry`.

| Goobta | Waxa la geliyo |
|---|---|
| `Date` | Taariikhda sixitaanku khuseeyo |
| `Reference` | Lambar. Calaamadee `Automatic reference` si Manager ay kuugu lambarayso diiwaangelinta |
| `Narration` | Sababta diiwaangelinta loo samaynayo. U qor qofka akhrin doona laba sano ka dib |
| `Currency` | Keliya haddii diiwaangelintu ku jirto lacag qalaad |

Xariiq kastaa wuxuu leeyahay:

| Tiirka | Waxa la geliyo |
|---|---|
| `Account` | Xisaabta. Xisaabaadka kontoroolku waxay weyddiinayaan macaamiilka, iibiyaha, shaqaalaha, hantida iyo wixii la mid ah |
| `Description` | Faahfaahin ikhtiyaari ah oo xariiqa ku saabsan |
| `Debit` ama `Credit` | Lacagta, hal dhinac oo keliya |
| `Tax Code` | Keliya haddii xariiqu ay tahay inuu ka muuqdo warbixinnada canshuurta. Eeg [Xariiqyada leh xeer canshuureed](#lines-with-a-tax-code) |
| `Project`, `Division` | Haddii aad isticmaasho oo xisaabtu oggoshahay |

Guji `Add line` si aad xariiqyo dheeraad ah u hesho. Diiwaangelin waxay u baahan tahay ugu yaraan laba.

**Debit-ku waa inuu la mid noqdaa kredit-ka.** Inta aad shaqaynayso Manager waxay farqiga ku muujinaysaa `Out of balance`. Liiska, tiirka `Status` wuxuu muujinayaa `Balanced` ama `Unbalanced`. Farqi kasta oo ku jira diiwaangelin aan dheelli tirnayn waxaa lagu diiwaangeliyaa `Suspense`, si buugaagta guud ahaan ay weli u dheelli tirnaadaan.

Doorashooyinka ka hooseeya xariiqyada:

- `Column` → `Item`, `Description`, `Qty`: tiirar dheeraad ah, oo loogu talagalay diiwaangelinta dhaqaajisa alaabta kaydka, sida [ku-darista kayd aad heshay](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: haddii xariiqyada xeer canshuureed leh loogu tiriyo iib ama soo iibsasho warbixinnada canshuurta.
- `Cash transaction for cash flow statement purposes`: calaamadee haddii diiwaangelintu u taagan tahay dhaqdhaqaaq lacag caddaan ah.

### Xariiqyada leh xeer canshuureed

Diiwaangelin joornaal, lacag xeer canshuureed leh had iyo jeer waa lacagta ay canshuurtu **ku jirto**. Manager way kala qaybisaa: qaybta saafiga ahi waxay aadaa xisaabta xariiqa ku taal, qaybta canshuurtuna waxay aadaa xisaabta canshuurta, isla dhinacaas. Xariiqyada aan xeer canshuureed lahayn si buuxda ayaa loo diiwaangeliyaa.

Marka xariiq uun leeyahay xeer canshuureed, `For tax purposes, this is` ayaa soo muuqata. Dooro `sale or sale adjustment` ama `purchase or purchase adjustment` si canshuurtu ugu dhacdo dhinaca saxda ah ee warbixinnadaada canshuurta.

::: example U wareejinta kharash canshuuran hanti joogto ah
Raf loogu talagalay gaari xamuul oo cusub wuxuu ku kacay 100.00 oo ay ku jirto canshuur 10% ah, waxaana loo diiwaangeliyey kharash baabuur iyadoo canshuurta la dalbaday. Xisaabiyahaagu wuxuu go'aansaday in 100.00 oo dhan, canshuurtuna ku jirto, ay ka mid tahay qiimaha gaariga xamuulka, canshuurtana aan la dalban karin.

| Xisaab | Xeerka Canshuurta | Debit | Kredit |
|---|---|--:|--:|
| Hantidhawrka joogtada ah, ku qiimaynta → gaariga xamuulka | | 100.00 | |
| Kharashka Baabuurta | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Qiimaha gaariga xamuulku wuxuu kordhayaa 100.00. Kharashku wuxuu dhacayaa 90.91, oo ah wixii markii hore lagu diiwaangeliyey, 9.09-kii canshuurta ahaa ee la dalbadayna waa la noqonayaa.
:::

## Tusaalooyin la xalliyey

Lacaguhu waa tusaalooyin. Magacyada xisaabaadka ee aan ahayn kuwa Manager ku dhex dhisan waa xisaabaad aad adigu samayn lahayd.

### Diiwaangeli kharash la galay oo aan weli la bixin

Korontadii la isticmaalay Diseembar, 400, waxaa biilkeeda la soo diri doonaa Janaayo.

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Laydh | 400.00 | |
| Kharashaad la galay oo aan la bixin | | 400.00 |

Taariikhdeedu waa 31 Diseembar. Marka biilku yimaado Janaayo, qaansheegta soo iibsashada ku geli “Kharashaad la galay oo aan la bixin” halkii aad ka gelin lahayd `Electricity`.

### Diiwaangeli lacag hore loo bixiyey

Bishii Oktoobar 1-deedii waxaad bixisay 1,200 caymis hal sano ah, bixintana waxaad ku diiwaangelisay “Kharashaad hore loo bixiyey”. Marka la gaaro 31 Diseembar, saddex bilood ayaa la isticmaalay.

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Caymis | 300.00 | |
| Kharashaad hore loo bixiyey | | 300.00 |

### Tirtir deyn xun

Macaamiil weligiis ma bixin doono qaansheegta 1042 ee 950 ah.

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Deymo xun | 950.00 | |
| Deyn Kaa Maqan → macaamiilka → qaansheegta 1042 | | 950.00 |

Qaansheegtu markaas waxay u muuqataa mid la bixiyey. Dakhligu wuxuu ku sii jiraa meeshii markii hore lagu diiwaangeliyey, sidaas darteed tirooyinkaaga iibku weli way muujinayaan iibka, kharashka ku jira “Deymo xun” ayaana burinaya.

Tirtiriddu waxay u tahay lacag aadan soo ururin karin. Alaabta la soo celiyey, qiime-dhimista iyo lacag-celinta damaanadda waa [warqado kredit](/sales/credit-notes/), ma aha deymo xun.

**Haddii qaansheegta ay canshuur ku jirtay**, diiwaangelintu waxay ku xiran tahay xeerarkaaga canshuurta. Weyddii xisaabiyahaaga midka khuseeya. Ka soo qaad qaansheeg 350.00 ah oo lagu daray canshuur 10% ah, wadartuna tahay 385.00.

*Canshuurta weli waa la bixinayaa inkastoo aan weligaa lagu siin lacagta.* Tirtir 385.00 oo dhan adigoon xeer canshuureed isticmaalin. 35.00-ka canshuurta ahi wuxuu noqonayaa qayb ka mid ah khasaarahaaga.

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Deymo xun | 385.00 | |
| Deyn Kaa Maqan → macaamiilka → qaansheegta | | 385.00 |

*Canshuurta dib ayaa loo dalban karaa.* Geli isla lacagahaas, xeerka canshuurta ee qaansheegta saar xariiqa “Deymo xun”, `For tax purposes, this is`-na ka dhig `sale or sale adjustment`. Manager waxay 350.00 ku diiwaangelinaysaa “Deymo xun”, 35.00-na waxay ka jaraysaa `Tax payable`.

| Xisaab | Xeerka Canshuurta | Debit | Kredit |
|---|---|--:|--:|
| Deymo xun | 10% | 385.00 | |
| Deyn Kaa Maqan → macaamiilka → qaansheegta | | | 385.00 |

**Haddii macaamiilku ugu dambayn bixiyo**, ha tirtirin diiwaangelintii tirtiridda. Maalinta aad ogaato samee diiwaangelinta lidka ku ah: debit geli `Accounts receivable` ee macaamiilka iyo qaansheegta, kredit geli “Deymo xun”, isla xeerkii canshuurta wata haddii aad mid isticmaashay. Qaansheegtu mar kale waa mid aan la bixin, rasiidkana waxaad ugu diiwaangelinaysaa sidii caadiga ahayd.

### Ka jar waxa macaamiil kuu hayo waxa aad adigu u hayso

Ganacsi waa macaamiilkaaga iyo iibiyahaagaba. Waxay kuu hayaan 1,000 oo qaansheeg iib ah, adiguna waxaad u haysaa 200 oo qaansheeg soo iibsasho ah. Waxaad ku heshiiseen in midba midka kale laga jaro.

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Deyn Lagugu Leeyahay → iibiyaha → qaansheegta soo iibsashada | 200.00 | |
| Deyn Kaa Maqan → macaamiilka → qaansheegta iibka | | 200.00 |

Lacagtu waa ta yar ee labada haraa. Qaansheegta soo iibsashadu waxay u muuqataa mid la bixiyey, qaansheegta iibkana waxaa ka hadhay 800 oo la soo ururinayo.

Haddii dhowr qaansheeg ay ku lug leeyihiin, `Invoice` uga tag `Automatic` labada xariiqba. Manager waxay lacagta ku dabaqaysaa marka hore qaansheegyada taariikhdooda bixintu ugu horrayso.

Diiwaangelin joornaal waa diiwaan gudaha ah oo aan lahayn wax dhinaca kale loo diro, ee is-ka-jaridda qoraal ahaan ugula heshii. Haddii aad door bidayso inaad dukumentiyo is weydaarsataan, u soo saar [warqad kredit](/sales/credit-notes/) macaamiil ahaan, una geli [warqad debit](/purchases/debit-notes/) iibiye ahaan, mid kastaana ha ahaado lacagta la is-ka-jarayo.

### Ku dar dulsaar deyn

Bangigu wuxuu haraaga deyntaada ku daray 85 dulsaar ah.

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Kharashka dulsaarka | 85.00 | |
| Deynta bangiga | | 85.00 |

### U qaybi faa'iidada shuraakada

Faa'iidada sannadka oo ah 60,000 ayaa si siman loogu qaybinayaa laba shariik.

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Dakhliga harsan | 60,000.00 | |
| Hesabada Hanti → Shariik A → Qaybsi Faa’iido | | 30,000.00 |
| Hesabada Hanti → Shariik B → Qaybsi Faa’iido | | 30,000.00 |

Eeg [Xisaabaadka raasumaalka](/assets/capital-accounts/).

### Ku dhawaaq faa'iido-qaybsi

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Dakhliga harsan | 10,000.00 | |
| Faa'iido-qaybsi la bixinayo | | 10,000.00 |

Bixinteeda dambe waa bixin lagu diiwaangeliyo “Faa'iido-qaybsi la bixinayo”.

## Diiwaangelinta joornaalka ee soo noqnoqota

Diiwaangelin aad bil kasta samayso, sida sii-deynta lacag hore loo bixiyey, u deji diiwaangelin joornaal oo soo noqnoqota hoosta `Settings` → `Recurring Transactions`. Eeg [Dhaqdhaqaaqyada soo noqnoqda](/customize/recurring-transactions/).

## Noqoshada diiwaangelin

Manager ma laha badhan “noqosho”. Si aad muddada xigta u noqoto kharash la galay oo aan la bixin, diiwaangelinta ku fur `View`, guji `Clone`, beddel taariikhda, oo is weydaari lacagaha debit-ka iyo kredit-ka.
