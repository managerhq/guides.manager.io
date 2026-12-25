---
title: "جميع علامات التبويب"
description: "مرجع: كل علامات التبويب بترتيب ظهورها، والغرض من كل منها، وما تتطلبه، والدليل الذي يشرحها."
sourceHash: "befda6fa3c38"
---
تُفعَّل علامات التبويب وتُعطَّل من `Customize`، أسفل قائمة علامات التبويب. أربع منها مفعّلة دائمًا. وعلامة التبويب التي فيها سجلات تبقى ظاهرة حتى لو أُلغي تحديدها. راجع [اختيار علامات التبويب](/start/tabs/).

| علامة التبويب | ما تسجّله | تؤثر في الحسابات | تتطلب | الدليل |
|---|---|---|---|---|
| `Summary` | – | – | مفعّلة دائمًا | [علامة التبويب «الملخص»](/reports/summary/) |
| `Bank and Cash Accounts` | الحسابات البنكية، والصناديق النقدية، والبطاقات | – | | [حسابات البنك والنقدية](/banking/bank-accounts/) |
| `Receipts` | الأموال المقبوضة | نعم | `Bank and Cash Accounts` | [المقبوضات والمدفوعات](/banking/receipts-and-payments/) |
| `Payments` | الأموال المدفوعة | نعم | `Bank and Cash Accounts` | [المقبوضات والمدفوعات](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | الأموال المنقولة بين حساباتك | نعم | `Bank and Cash Accounts` | [التحويلات بين الحسابات](/banking/transfers/) |
| `Bank Reconciliations` | أرصدة كشوف الحساب التي تُجرى المطابقة عليها | لا | `Bank and Cash Accounts` | [مطابقة حساب البنك](/banking/reconciliation/) |
| `Expense Claims` | تكاليف دفعها شخص من ماله الخاص | نعم | | [عهدة المصروفات النقدية](/purchases/expense-claims/) |
| `Customers` | من تبيع لهم بالآجل | – | | [العملاء](/sales/customers/) |
| `Sales Quotes` | العروض المقدمة للعملاء | لا | `Customers` | [عروض الأسعار والأوامر](/sales/quotes-and-orders/) |
| `Sales Orders` | طلبات العملاء | لا | `Customers` | [عروض الأسعار والأوامر](/sales/quotes-and-orders/) |
| `Sales Invoices` | الفواتير الصادرة للعملاء | نعم | `Customers` | [فواتير البيع](/sales/sales-invoices/) |
| `Credit Notes` | تخفيضات ديون العملاء | نعم | `Sales Invoices` | [الإشعارات الدائنة والمبالغ المستردة](/sales/credit-notes/) |
| `Late Payment Fees` | رسوم على الفواتير المتأخرة | نعم | `Sales Invoices` | [رسوم التأخير والخصومات](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | البضائع المسلَّمة للعملاء | لا | `Customers` | [سندات التسليم](/sales/delivery-notes/) |
| `Billable Time` | الساعات التي ستُفوتَر | نعم | `Sales Invoices` | [الوقت والمصروفات القابلة للفوترة](/sales/billable-time/) |
| `Withholding Tax Receipts` | الشهادات الضريبية من العملاء | نعم | `Sales Invoices` | [ضريبة الاستقطاع](/tax/withholding-tax/) |
| `Suppliers` | من تشتري منهم بالآجل | – | | [الموردون](/purchases/suppliers/) |
| `Purchase Quotes` | العروض المقدمة من الموردين | لا | `Suppliers` | [الأوامر وسندات استلام البضائع](/purchases/purchase-orders/) |
| `Purchase Orders` | طلباتك من الموردين | لا | `Suppliers` | [الأوامر وسندات استلام البضائع](/purchases/purchase-orders/) |
| `Purchase Invoices` | الفواتير الواردة من الموردين | نعم | `Suppliers` | [فواتير الشراء](/purchases/purchase-invoices/) |
| `Debit Notes` | تخفيضات ما تدين به | نعم | `Purchase Invoices` | [الإشعارات المدينة](/purchases/debit-notes/) |
| `Goods Receipts` | البضائع الواصلة | لا | `Suppliers` | [الأوامر وسندات استلام البضائع](/purchases/purchase-orders/) |
| `Inventory Items` | السلع التي تخزّنها | – | | [أساسيات المخزون](/inventory/basics/) |
| `Inventory Transfers` | المخزون المنقول بين المواقع | لا | `Inventory Items` | [المواقع والتحويلات والشطب](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | المخزون المفقود أو المستهلك | نعم | `Inventory Items` | [المواقع والتحويلات والشطب](/inventory/locations-and-write-offs/) |
| `Production Orders` | السلع المصنَّعة | نعم | `Inventory Items` | [الأصناف المجمّعة والإنتاج](/inventory/kits-and-production/) |
| `Projects` | أعمال تريد قياس ربحها | – | | [الأقسام والمشاريع](/accountants/divisions-and-projects/) |
| `Employees` | من تدفع لهم أجورًا | – | | [الموظفون](/payroll/employees/) |
| `Payslips` | الأجر عن فترة | نعم | `Employees` | [قسائم الرواتب](/payroll/payslips/) |
| `Investments` | الأوراق المالية المحتفظ بها | – | | [الاستثمارات](/assets/investments/) |
| `Fixed Assets` | المعدات، والمركبات، والمباني | – | | [الأصول الثابتة](/assets/fixed-assets/) |
| `Depreciation Entries` | الإهلاك المحمَّل | نعم | `Fixed Assets` | [الأصول الثابتة](/assets/fixed-assets/) |
| `Intangible Assets` | البرامج، والتراخيص، والشهرة | – | | [الأصول غير الملموسة](/assets/intangible-assets/) |
| `Amortization Entries` | الإطفاء المحمَّل | نعم | `Intangible Assets` | [الأصول غير الملموسة](/assets/intangible-assets/) |
| `Capital Accounts` | حصص الملّاك | – | | [حسابات رأس المال](/assets/capital-accounts/) |
| `Special Accounts` | القروض والودائع وما شابهها | – | | [الحسابات الخاصة](/assets/special-accounts/) |
| `Journal Entries` | قيود مدينة ودائنة يدوية | نعم | مفعّلة دائمًا | [القيود المحاسبية](/accountants/journal-entries/) |
| `Folders` | أماكن لإرفاق الملفات التي لا تخص معاملة واحدة | لا | | [القوائم وأدوات المعالجة المجمّعة](/customize/lists-and-bulk-tools/) |
| `Reports` | التقارير المحفوظة | – | مفعّلة دائمًا | [جميع التقارير](/reports/all-reports/) |
| `Settings` | الإعداد | – | مفعّلة دائمًا | [جميع الإعدادات](/reference/settings/) |

عمود «تؤثر في الحسابات» يبيّن ما إذا كانت السجلات في علامة التبويب تغيّر الأرصدة في قوائمك المالية. وعلامات التبويب المشار إليها بالرمز «–» تتضمن سجلات أساسية (عملاء، أصناف، أصول) أو شاشات، لا معاملات.

## عندما لا يكون ما تبحث عنه علامة تبويب

بعض الأشياء التي يبحث عنها الناس بين علامات التبويب هي إعدادات أو حسابات:

| ما تبحث عنه | هو في الواقع |
|---|---|
| المصروفات القابلة للفوترة | حساب، يُفعَّل من `Settings` → `Billable Expenses` |
| أصناف غير المخزون، الأصناف المجمّعة | `Settings` |
| المعاملات المتكررة | `Settings` → `Recurring Transactions` |
| الرموز الضريبية، العملات، دليل الحسابات | `Settings` |
| قواعد عمليات البنك | `Settings` → `Bank Rules` |
| المستخدمون | الشريط العلوي، في إصدار الخادم والإصدار السحابي |
