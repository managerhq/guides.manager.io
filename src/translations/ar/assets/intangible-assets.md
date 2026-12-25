---
title: "الأصول غير الملموسة والإطفاء"
navTitle: "الأصول غير الملموسة"
description: "البرمجيات والتراخيص وبراءات الاختراع والشهرة. الفكرة نفسها التي تقوم عليها الأصول الثابتة، لكن لأشياء لا تُلمس."
sourceHash: "d767ff305c8a"
---
الأصل غير الملموس شيء ذو قيمة ليس له وجود مادي ويدوم أكثر من سنة: برمجيات مشتراة، ترخيص، براءة اختراع، علامة تجارية، رسم امتياز تجاري، شهرة ناتجة عن شراء منشأة.

وكما في الأصل الثابت، تُوزَّع تكلفته على عمره الإنتاجي. وفي الأصول غير الملموسة يسمّى هذا التوزيع **إطفاءً** بدلًا من الإهلاك. وكل ما عدا ذلك يعمل بالطريقة نفسها.

| الأصول الثابتة | الأصول غير الملموسة |
|---|---|
| تبويب `Fixed Assets` | تبويب `Intangible Assets` |
| تبويب `Depreciation Entries` | تبويب `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## الخطوات

1. فعِّل `Intangible Assets` و`Amortization Entries` من `Customize`.
2. أنشئ الأصل: `New Intangible Asset`، مع `Item name` و`Amortization rate`.
3. سجّل الشراء بسند صرف أو فاتورة مشتريات. في السطر اختر `Intangible assets, at cost` ثم الأصل.
4. في نهاية كل فترة، سجّل الإطفاء باستخدام `New Amortization Entry`، أو دَع `Reports` → `Amortization Calculation Worksheet` يحسبه ثم انقر `New Amortization Entry` في التقرير.
5. عندما يُباع الأصل أو لا تبقى له أي قيمة، عدِّله وحدِّد `Disposed intangible asset` وأدخل التاريخ. وإذا كنت قد بعته، فسجّل أولًا سند القبض على `Intangible assets, at cost` → الأصل، تمامًا كما في الأصل الثابت.

لتفاصيل كل خطوة، اقرأ [الأصول الثابتة والإهلاك](/assets/fixed-assets/) واستبدل الأسماء مستعينًا بالجدول أعلاه.

إذا كان الأصل في حوزتك قبل أن تبدأ العمل على Manager، فأدخل تكلفته وإطفاءه حتى تاريخه من `Settings` → `Starting Balances` → `Intangible Assets`.

::: note أصل لم ينشأ عن عملية شراء
ليس كل أصل غير ملموس يُشترى بمعاملة واحدة. فقد يكون جزء من ثمن منشأة تشتريها شهرةً أو قائمة عملاء. وتكاليف التطوير التي قيّدتها أولًا مصروفاتٍ قد يلزم لاحقًا إثباتها أصلًا، مثل براءة اختراع. في هذه الحالات ينقل [قيد محاسبي](/accountants/journal-entries/) المبلغ: اجعل `Intangible assets, at cost` → الأصل مدينًا، واجعل الحساب الذي توجد فيه التكلفة الآن دائنًا. ومعايير المحاسبة المطبقة لديك هي التي تحدد متى يُسمح بذلك.
:::

## ما الذي يُعدّ أصلًا غير ملموس

| أصل غير ملموس في الغالب | مصروف في الغالب |
|---|---|
| برمجيات مشتراة شراءً نهائيًا بترخيص لعدة سنوات | اشتراكات البرمجيات الشهرية |
| براءة اختراع أو علامة تجارية دفعت مقابل اقتنائها | رسوم التجديد |
| رسم امتياز تجاري أو ترخيص يغطي عدة سنوات | رسوم التراخيص السنوية |
| شهرة مدفوعة عند شراء منشأة | الإعلان، التدريب |

تختلف القواعد المحاسبية والضريبية للأصول غير الملموسة من بلد إلى آخر. اسأل محاسبك أيّ تكاليفك ينطبق عليها ذلك.
