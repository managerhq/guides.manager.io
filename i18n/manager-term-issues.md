# Wording in Manager's own translations that translators questioned

Collected while the guides were translated into German and Arabic (machine translation, December 2026).
These are in Manager's translation files, not in the guides: the guides show whatever Manager shows. Fixing
them in Manager and running `node scripts/i18n.mjs sync <Manager source>` updates every guide.
None of this has been reviewed by a native-speaking accountant.

## German

Likely wrong
- Control account(s) → "Bestandskonto/-konten": means any balance sheet account. Usual: "Sammelkonto", "Abstimmkonto". Reported by every translator.
- `To` (end of a report period) → "An": the email "To". Should be "Bis".
- Disposed (fixed asset) → "Disponiert": means "scheduled". Should be "Abgegangen" or "Ausgeschieden".
- Qty owned → "Im Besitz": possession, not ownership. "Im Eigentum".
- Sales Order → "Auftragsbestätigung": an order confirmation. "Auftrag", "Kundenauftrag".
- Fixed total → "Importierter Gesamtbetrag": means "imported total".
- Available credit → "verfügbares Guthaben": a credit balance, not remaining credit limit; lower-case.
- Bank Reconciliation (singular) → "Bank-Rechnungsabschluss"; elsewhere "Bankkonten-Abstimmung" and "Bankabstimmung".
- Reorder point → "Bestandsüberwachung" ("stock monitoring"); Qty desired → "Mindestbestand" ("minimum stock").
- Expense Claim Payers → "Spesenberechtigte" ("those entitled to expenses").
- Net (due date option) → "Netto"; None (tax code) → "Nichts".
- Typos: "Steuerpfichtige" (Taxable Sales per Customer, Taxable Purchases per Supplier); "Vermögensgegenswerte" (intangible assets summary); "( Verluste )" with stray spaces.

Two English terms, one German word
- Qty on hand and Inventory on hand (account) → both "Lagerbestand".
- Paid by and Paid from → both "Bezahlt von".
- Liabilities and Accounts payable → both "Verbindlichkeiten".
- Qty to receive and Pending → both "Ausstehend".
- Tax Code and (tax) Rate → "Steuersatz" / "Steuersatz %". Usual for code: "Steuerschlüssel".
- Clone → "Kopieren", Copy to → "Kopieren als".
- Journal Entry → "Buchung", the word for any posting. "Journalbuchung".

Inconsistent
- Inventory Items (tab) → "Warenlager" but Inventory Item → "Lagerartikel".
- Themes → "Formulare und Vorlagen", Theme → "Vorlage", Custom theme → "Benutzerdefinierte Vorlage".
- Billable expenses → "verrechenbare Aufwendungen" (account) but "Verrechenbare Auslagen" (setting).
- Payslip item → "Lohnzahlungsposten", "Lohnabrechnungseintrag", "Posten".
- Intangible assets → four variants. Depreciation → mix of "AfA" and "Abschreibung".
- Reconciled → "Abgestimmt" but Not reconciled → "Noch nicht abgeglichen". Statement → "Kontoauszug" and "Bankauszug".
- Transaction → "Geschäftsfall" in some labels, "Transaktion" in others.
- Income/Expense group → "Einnahmen-/Ausgaben-Gruppe" but columns are "Erträge"/"Aufwendungen".
- Informal "Du" in messages ("Bist Du sicher?"); imperative sentences as checkbox labels
  ("Erzwingen Sie die Multi-Faktor-Authentifizierung", "Zeige Statusfeld für ausstehende Transaktionen").

Awkward
- Impersonate → "Benutzer ausführen ..."; Role → "Stellung"; Custom access → "Benutzer-Zugriff"; Code → "Nummer".
- Lock Date → "Abschlussdatum" (reads as year-end date; "Sperrdatum").
- Credit Note / Debit Note → "Gutschriftsanzeige" / "Belastungsanzeige".
- Purchase Quote → "Anfrage"; Customer Statement → "Kundenauswertung"; Financial Statements → "Geschäftsberichte".
- Cash & cash equivalents → "Bargeld & Bargeldnahes Vermögen".
- Accrual basis / Cash basis → "Betriebsvermögensvergleich" / "Einnahmen-Überschuss-Rechnung" (German tax law terms).
- Depreciation Calculation Worksheet → very long label with a "|" inside.

## Arabic

Likely wrong
- Accounts receivable / payable → «العملاء» / «الموردون»: identical to the Customers / Suppliers tabs. Standard: «الذمم المدينة» / «الذمم الدائنة» (Manager uses these in the aged reports). Reported by every translator.
- Order Amount → «كمية الطلب»: "order quantity", but it is a money value.
- Cleared → «مدفوع»: "paid". Cleared balance → «رصيد مطابق»: "reconciled balance".
- Batch Operations → «إنشاء دفعة»: identical to Batch Create.
- Valid for → «صالح حتى»: "valid until", but the field is a number of days.
- Expense Claim(s) → «مصروفات عهدة نقدية» / «عهدة المصروفات النقدية»: a petty-cash float, not a reimbursement claim.
- Enforce multi-factor authentication → «فرض المصادقة»: drops "multi-factor". Impersonate → «مستخدم آخر» ("another user").
- Bill of materials → «فاتورة مواد التصنيع» ("invoice"); standard «قائمة المواد».
- Label (tax code) → «اسم الحقل» ("field name"). Actual balance → «الرصيد الحالي» ("current balance").
- Qty on order → «الكمية المعلقة» ("pending quantity"). Earnings → «العوائد» ("yields"; usual «الاستحقاقات»).
- Form Defaults → «قوالب افتراضية» ("default templates"). Themes → «الواجهات» ("interfaces").
- Depreciation/Amortization Calculation Worksheet → «نافذة…» ("window").
- Spelling and grammar: «الملئ التلقائي» (الملء); «الحد الإئتماني» (الائتماني); «قائمة المركز المالى» (المالي);
  «النقد و ما في حكمه», «إنشاء و إضافة آخر» (space after و); «بروتكول»; «الخاصعة» (الخاضعة); «أخر» (آخر);
  «الغير مرتبطة», «الغير ملموسة»; «حساب رأس المال جديد»; «تكلفة وحدة المخزون جديد»; «الصنف منتهي الصنع»;
  «سعر سوق الاستثمار جديد»; Other → «آخر» (أخرى).

Two English terms, one Arabic word
- Suspense and Pending → both «معلق». Out of balance and Unbalanced → both «غير متوازن».
- Placement and Position → both «الموضع». Emails and Email → both «البريد الإلكتروني».

Inconsistent
- Sales/Purchase Invoices (tab) → «فواتير البيع/الشراء» but singular → «فاتورة مبيعات/مشتريات».
- Control account → «حساب المراقبة» but Control Accounts → «حسابات الرقابة».
- Delivery Note → «سند التسليم» but "Also acts as delivery note" → «إشعار تسليم»; Delivered → «تم التوصيل».
- Billable time: four renderings. Billable expenses: «فوترة المصروفات» and «مصروفات قابلة للفوترة».
- Item → «البند» on lines but «الصنف» elsewhere. Deduction → «الحسومات» but Deductions → «الاقتطاعات».
- Bank reconciliation → «مطابقة» but Last Bank Reconciliation → «تسوية». Footer → «ذيل الصفحة» / «تذييل».
- Loss on disposal → «خسارة التصرف» while other labels use «استبعاد». Payslip → «قسيمة الرواتب» and «مسير الراتب».
- Cash Flow Statement → «قائمة التدفقات النقدية» and «بيان التدفقات النقدية».
- Pending withdrawal(s) → «سحوبات» / «مسحوبات». Remove Business → «حذف» ("delete"); Restore Business in the plural.

## Labels with no translation (shown in English on translated pages)

`Forgot password?`, `Immediate`, `Days`, `Go to Customer Portal`, `Custom Buttons`, `New Custom Button`,
`Tax Totals`, `Template`, `Reply-to`, `Units`, `Employee Statements (Transactions)`, `Telephone`,
`Transaction Date`; desktop menu items `File`, `Help`, `About`, `Change Data Folder...`, `Reset Data Folder`.
