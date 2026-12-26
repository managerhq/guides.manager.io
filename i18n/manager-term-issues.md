# Wording in Manager's own translations that translators questioned

Collected while the guides were translated (machine translation, December 2026). Covered: German, Arabic, Spanish,
French, Slovak, Portuguese, Italian, Russian, Turkish, Indonesian, Hindi, Japanese, Chinese (Simplified), Dutch,
Polish, Ukrainian, Korean, Vietnamese, Thai, Malay, Bengali, Persian and Urdu (23 languages), then
Swedish, Czech, Romanian, Greek, Danish, Finnish, Hungarian, Hebrew, Croatian, Chinese (Traditional, Taiwan), Norwegian Bokmål, Spanish (Spain), Bulgarian, Catalan, Slovenian, Serbian, Estonian, Albanian, Lithuanian, Icelandic, Macedonian, Latvian, Afrikaans, Belarusian, Chinese (Traditional, Hong Kong), Bosnian, Azerbaijani, Galician, Swahili, Uzbek, Mongolian, Georgian, Gujarati, Telugu, Tamil, Malayalam, Nepali, Haitian Creole, Swiss German, Sinhala, Khmer, Burmese, Somali, Kurdish, Pashto and Dhivehi (46 more, 69 in all).
The sections from Swedish on are longer because they were written from the translators' consolidated notes; several of those translations
(Dhivehi, Pashto, Somali, Burmese, Sinhala, Khmer, Kurdish among them) are unreliable throughout, and their sections say so.
These are in Manager's translation files, not in the guides: the guides show whatever Manager shows. Fixing
them in Manager and running `node scripts/i18n.mjs sync <Manager source>` updates every guide.
None of this has been reviewed by a native-speaking accountant.
From Spanish on, every quoted string was checked with `node scripts/i18n.mjs term <code> "English label"`.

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

## Spanish

Likely wrong
- Rounding expense → "Gasto por diferencial cambiario": an exchange difference expense. "Gasto por redondeo".
- Bill of materials → "Factura de Materiales": "factura" is an invoice. "Lista de materiales".
- Disposed (fixed asset) → "Movido": means "moved". "Dado de baja".
- Vacuum → "Vacío": means "empty". "Compactar".
- Obscure Mode → "Modo oscuro": reads as dark mode, a different feature.
- Qty owned → "Cantidad adquirida": acquired, not owned. "Cantidad en propiedad".
- Statement balance → "Estado de Cuenta": an account statement. "Saldo del extracto".
- Actual balance → "Saldo Actual": reads as "current balance". "Saldo real".
- Settlement amount → "Monto Negociado": "negotiated amount". "Importe de liquidación".
- Payee / Payer → "Acreedor" / "Deudor": creditor / debtor. "Beneficiario" / "Pagador".
- Aged Receivables / Aged Payables → "Cuentas a cobrar vencidas" / "Cuentas por pagar vencidas": overdue, not aged; "a cobrar" next to "por pagar".
- Inventory on hand → "Inventario físico": a physical stock count.
- Consideration received → "Prestación recibida". Should be "Contraprestación recibida".
- Suspense → "Sin clasificar": not an accounting term, and close to Uncategorized → "Sin categorizar". "Cuenta transitoria".
- Drawings → "Repartos": distributions. "Retiros".
- Form Defaults → "Formulario por Defecto": reads "default form".
- Test email settings → "Ajustes para el mensaje de prueba": a heading, not an action. "Probar configuración de correo".
- Reverse charged → "Reversar cargo" (imperative); Earnings (payslip) → "Ganancias" (profits); Impersonate → "Impersonar" (anglicism).
- From / To (dates) → "De" / "A" ("Desde" / "Hasta"); Where → "Dónde" ("Donde"); Placement → "Localización" ("Ubicación").
- Grammar: New Sales Quote → "Nuevo cotización de venta"; New Amortization Entry → "Nueva registro de Amortización";
  Custom expense account → "Cuento de gasto personalizada"; Classic Custom Fields → "Campos personalizados clásico"; Line description → "Descripción línea".
- Missing accents: "Energia Electrica", "Ubicacion del inventario", "Deposito pendiente", "Auditoria de impuestos", "Ordenes de Producción", "Tasas Multiples".

Two English terms, one Spanish word
- Qty on hand and Qty available → both "Cantidad disponible". Suggested for Qty on hand: "Cantidad en existencia".
- Cleared and Reconciled → both "Conciliado" (yet Cleared balance → "Saldo liquidado").
- Unbalanced and Out of balance → both "Descuadrado". Paid and Paid in full → both "Pagado".

Inconsistent
- Expense Claim → "Rendición de gastos"; tab → "Reclamaciones de gastos"; account → "Reembolso de gastos"; New Expense Claim → "Nueva solicitud de reembolso de gastos".
- Reports → "Reportes" but Custom Reports → "Informes personalizados".
- Journal Entry → "Registro de Asiento diario"; Journal Entries → "Asientos de diario"; New Journal Entry → "Nuevo asiento diario".
- Business → "Negocio" but Businesses → "Empresas", Add Business → "Agregar Empresa". Remove Business → "Eliminar Empresa" (same verb as Delete).
- Fixed Assets (tab) → "Propiedad, planta y equipo" but Fixed asset → "Activo fijo".
- Goods Receipt → "Recibo de Bienes"; Goods Receipts → "Recepción de bienes"; Also acts as goods receipt → "... recibo de mercancías".
- Late Payment Fees (tab) → "Cargos por pago atrasado" but account → "Recargo por Mora".
- Payslip → "Recibos de Nómina" (plural); New Payslip → "Nuevo Comprobante de Pago".
- Exchange rate → "Tipo de Cambio" but New Exchange Rate → "Nueva Tasa de Cambio". Batch Update → "Actualizar en lote" but Bulk Update → "Actualización masiva".
- Base Currency → "Moneda Local" (usual: "moneda base").

## French

Likely wrong
- Lock Date → "Date de Début": means "start date". "Date de verrouillage".
- Tax Codes → "Lois fiscales": "tax laws". Singular Tax Code → "Code de taxation" is right.
- Cost of sales → "Frais de Vente": selling expenses. "Coût des ventes".
- Suspense → "Compte suspendue": gender error and not the term. "Compte d'attente".
- Inventory on hand → "Inventaire physique": a physical stock count, not the asset account.
- Overdue → "Échu": due, not past due ("En retard"); Coming due → "Bientôt échu".
- Balance due → "Solde à échéance": "balance at maturity". "Solde dû".
- Cleared balance → "Solde disponible" (available); Actual balance → "Solde actuel" (current; "Solde réel").
- Vacuum → "Vide" with the quotation marks inside the string: means "empty".
- Negative inventory clearing → "Liquidation d'inventaire négatif": "liquidation" is not a clearing account.
- Tax Reconciliation → "Rapprochement des charges fiscales": "charges" are expenses, wrong for a liability.
- Form Defaults → "Champs par défaut": "default fields". "Valeurs par défaut".
- Disposed fixed asset → "Immobilisation corporelle mise au rebut": scrapped; wrong when the asset is sold.
- Purchase Quote → "Offre d'achat": reads as an offer to buy. Order number → "Bon de commande N°".
- Aged Receivables / Aged Payables → "Comptes clients à recevoir" / "Comptes fournisseurs à payer": the ageing is lost.
- Realized investment gains (losses) → "Plus-values sur investissements": drops "realized" and the losses.
- Impersonate → "Impersonner": not a French word. Qty owned → "Qté en inventaire": does not say "owned".
- To (end of a period) → "À": the email "To".
- Singular for a plural name: Businesses → "Entreprise"; Capital Accounts → "Compte de capital"; Control Accounts → "Compte de contrôle";
  Payslips → "Fiche de salaire"; Tax Transactions → "Transaction de taxe"; Bank Reconciliations → "Conciliation Bancaire".
- Spelling and grammar: Intangible asset → "Actif incorporelle"; "Actifs incorporets - perte sur disposition"; Custom Field → "Champs personnalisé";
  New Custom Field → "Nouveau champs personnalisé"; Show item images → "Afficher les image des items"; Inter Account Transfer → "Transfert entre compte";
  Deposit → "Dépot"; Financial Statements → "Etats financiers"; Batch Update → "Mise-à-jour en lot"; Line description → "Ligne description"; "Êtes-vous sûr?" (no space).

Two English terms, one French word
- Qty on hand → "Qté disponible" and Qty available → "Quantité disponible": the same name for two quantities.
- Narration and Description → both "Description".

Inconsistent
- Receipt → "Reçu"; Receipts → "Recettes"; New Receipt → "Nouvelle rentrée de fonds". Payment → "Paiement" but Payments → "Règlements".
- Expense Claims → "Notes de frais"; Expense Claim → "Demande de remboursement"; account → "Demandes de remboursement de frais"; New → "Nouvelle réclamation de remboursement de dépense".
- Bank Reconciliation → "Rapprochement bancaire" but plural → "Conciliation Bancaire"; Reconciled → "Rapproché" but Not reconciled → "Non réconcilié".
- Fixed asset → "Actif fixe" but Fixed Assets → "Immobilisations corporelles".
- Depreciation Entries → "Entrées d'amortissement de dépréciation" (pleonasm), next to Amortization Entries → "Entrées d'amortissement".
- Disposed → "Éliminé" but Date of disposal → "Date de disposition".
- Intangible Assets → "Actifs incorporels" but Intangible Asset Summary → "Sommaire des avoirs intangibles".
- Withholding tax → "Taxes retenues"; receivable → "Taxes recevables retenues"; payable → "Impôt à la source à payer".
- Item → "Élément" but Inventory Item → "Item d'inventaire". Footers → "Bas de page" but Footer → "Pied de page".
- Base Currency → "Devise par défaut". Starting Balances → "Soldes d'ouverture" but New Starting Balance → "Nouveau solde de départ".
- Access Tokens → "Jetons d'accès" but New Access Token → "Nouveau Token d'Accès". New Delivery Note → "Créer un nouveau bon de livraison" (other buttons are "Nouveau ...").

Awkward
- Journal Entry → "Entrée du journal" (profession: "écriture"); Chart of Accounts → "Liste des comptes" ("plan comptable").
- Canadian and European French are mixed ("Item d'inventaire" next to "Immobilisations corporelles").

## Slovak

Likely wrong
- Credit Note(s) → "Prijatý dobropis" / "Prijaté dobropisy" ("received"): reversed, it is issued to a customer. "Dobropis" / "Vydané dobropisy".
- Debit Note(s) → "Vydaný dobropis" / "Vydané dobropisy" ("issued credit note"): reversed. "Ťarchopis".
- New Credit Note → "Nový Nákupný Dobropis"; New Debit Note → "Nový Predajný Dobropis": sales and purchase sides swapped.
- Custom credit note title → "Iný názov pre tento nákupný dobropis": "nákupný" (purchase) is wrong.
- Fixed Asset Depreciation → "Odpis nehmotného majetku": says intangible asset.
- Liabilities → "Pasíva": "pasíva" includes equity. "Záväzky".
- Income / Expenses → "Príjmy" / "Výdavky": cash words. Accounting terms: "Výnosy" / "Náklady".
- Bank Reconciliation(s) → "Bankové Zmierenie" / "Zmierenia": "zmierenie" is making peace. "Odsúhlasenie bankového účtu".
- Tax Reconciliation → "Danebné Zmierenie": same word, plus a typo ("Daňové").
- Fixed assets - loss on disposal → "Dlhodobý majetok - strata pri odpise": "odpis" is depreciation. "strata pri vyradení".
- Realized investment gains (losses) → "Kapitálové zisky z investícií": drops "realized" and the losses.
- New User Permissions → "Povolenia Nového Používateľa": "permissions of a new user".
- Vacuum → "Vákuum" (the physical vacuum); Pass-through (100%) → "Priechod (100%)" (literal).
- Name → "Meno": fits persons only; accounts, items and reports need "Názov".
- To → "Do": wrong for a recipient ("Komu"). Valid for → "Platné pre": a duration ("Platnosť"). Paid by → "Zaplatené od": ungrammatical.
- Deposit → "Vklad": a bank deposit, not a customer deposit ("Záloha").
- Inventory - sales / Inventory - cost → "Inventár - predaj" / "Inventár - náklady": "inventár" is fixtures; Inventory on hand is "Skladové zásoby".
- Disposed → "Likvidovaný"; Date of disposal → "Dátum likvidácie": does not fit a sale. "Vyradený", "Dátum vyradenia".
- Unit cost → "Jednotková cena": reads as the selling price.
- Typos: "Doklady za Srážkovú Daň" (Czech; "Zrážkovú"); "Prijmová skupina"; "Suma na fakture"; "Používatelské Povolenia"; "Marža Skladovych Položiek";
  "Skupiny pre Výkazy o Peňažných Tokov"; "Opakované sa Nákupné Objednávky"; "FIFO prvý do skladu, prvý zo skladu"; "Pohľadávka zrážkovej dane".
- Hours / Minutes → "Hodín" / "Minút": genitive plural as field labels.

Two English terms, one Slovak word
- Income and Receipts → both "Príjmy" (Earnings → "Príjem", Goods Receipts → "Príjmy Skladových Položiek").
- To and By → both "Do". Narration and Description → both "Popis".

Inconsistent
- Expense Claims → "Nároky na výdavky"; account → "Nároky na Náklady"; summary → "Výkaz Nárokov na Náklady"; Expense Claim Payers → "Platitelia Nákladov" but New → "Nový Platič Nákladov".
- Goods Receipts → "Príjmy Skladových Položiek" but Also acts as goods receipt → "Slúži aj ako príjemka" ("príjemka" is the right word).
- Inventory Write-offs → "Odpisy Skladových Položiek"; Inventory Write-off → "Vyradenie zásob"; New Write-off → "Nový Odpis".
- Inventory Kits → "Skladové sety" but New Inventory Kit → "Nová Skladová Súprava".
- Late Payment Fees (tab) → "Poplatky za Oneskorené Platby" but account → "Poplatky za neskorú platbu".
- Footers → "Päty" but Footer → "Pätička". Starting Balances → "Počiatočné Zostatky" but New Starting Balance → "Nový začiatočný stav".
- Gross pay → "Brutto plat" but Net pay → "Čistá mzda". Billable expense → "Účtovateľný výdavok" but Billable expenses → "Fakturovateľné výdavky".
- Advanced Queries → "Rozšírené Dopyty" but New Advanced Query → "Nový Pokročilý Dopyt".
- English-style Title Case in most labels, applied unevenly; Slovak uses sentence case.

Awkward (not the profession's terms)
- Debit / Credit → "Debet" / "Kredit" ("Má dať" / "Dal"); Equity → "Vlastný Kapitál" ("Vlastné imanie"); Retained earnings → "Zadržané zisky" ("Nerozdelený zisk").
- Trial Balance → "Skúšobná Bilancia" ("Obratová predvaha"); Control account → "Kontrolný Účet" ("súhrnný účet"); Accounts payable → "Záväzky" (too broad).
- Cost of sales → "Náklady na predaj" ("Náklady na predaný tovar"); Deduction → "Odpočet" (payroll: "zrážka").

## Portuguese

Likely wrong
- Payee / Payer → "Sacador" / "Sacado": bill of exchange terms (drawer / drawee), and the wrong way round. "Beneficiário" / "Pagador".
- Paid by → "Pago com" ("paid with"); Paid from → "Pago Por" ("paid by"): in effect swapped.
- Fixed assets, at cost → "Mais valias fixas, a custo": "mais-valias" are capital gains. "Ativos fixos, ao custo".
- Amounts are tax exclusive → "Os valores são isentos de impostos": means tax exempt.
- Actual balance → "Balanço Atual": "balanço" is the balance sheet, "atual" is current. "Saldo real".
- Statement balance → "Saldo Contabilistico": the book balance, the opposite. "Saldo do extrato".
- Closing balance as per balance sheet → "Saldo de fecho conforme balancete": "balancete" is the trial balance.
- Role → "Regra": means "rule". "Função". Alias → "Aliás": means "by the way".
- Rounding expense → "Arredondamento de despesa"; Tax Reconciliation → "Imposto de Reconciliação"; Tax Transactions → "Imposto de Transações": word order reversed.
- Write-off → "Liquidar"; New Write-off → "Nova Liquidação": to settle, a clearance sale.
- Net / By (due date) → "Líquido" / "Por": wrong sense.
- Statement of Changes in Equity → "Extrato das Alterações no Capital Social": share capital, not equity ("Capital Próprio").
- Disposed intangible asset → "Ativos fixos alienado": says fixed assets, bad agreement.
- Qty owned → "Quantidade em estoque": "in stock", hard to tell from Qty on hand → "Quantidade existente".
- Purchase Quote(s) → "Requisição" / "Requisições de compra": a requisition is not a supplier quote.
- Aged Receivables → "Recebimentos por Vencimento": "recebimentos" are receipts of money. Aged Payables → "Dívidas por Vencimento".
- Liability account → "Conta de Responsabilidade" ("Conta de passivo"). Negative inventory clearing → "Limpeza de inventário negativo" (cleaning).
- Layout → "Esboço" (sketch); Vacuum → "Vácuo"; Impersonate → "Impersonar"; Pass-through (100%) → "Passagem (100%)".
- Cleared → "Validado"; Cleared balance → "Saldo liberado": the banking word is "compensado".
- Lock Date → "Bloquear Data": a verb phrase. "Data de bloqueio". Accounting method → "Método contabilista" ("contabilístico").
- Financial Statements → "Extratos Financeiros"; General Ledger → "Registos Gerais"; Profit and Loss Statement → "Relatório de Despesas e Proveitos": not the profession's terms.
- Suspense → "Indefinido": unclear as an account name. Employer contribution → "Contribuição de funcionário" (employee).
- Realized investment gains (losses) → "Capital ganhos de investimentos"; Foreign exchange gains (losses) → "Ganhos de taxa de câmbio (prejuízos)".
- Typos: "Reclamaçào", "Deduçào", "Kits de Inventàrio", "Eliminações de Inventario", "Titulo Costumizado", "Relatórios Personializados", "Conta de Despeza Personalizada",
  "documentos imprensos", "definiçoes", "Crédito Disponivel", "Registado como prejuizo." (full stop), "Novo Ordem de Compra", "Nova Tempo Faturável", "Recursos obsoleto".
- Batch Recode → "Recode em Lote": half English.

Two English terms, one Portuguese word
- Capital subaccounts and Capital Accounts → both "Contas de Capital".

Inconsistent
- European and Brazilian Portuguese are mixed, and old spelling ("Factura de Venda") stands next to new ("Ativo").
- Journal Entry → "Movimento do Diário"; New Journal Entry → "Novo Movimento de Diário"; Journal Entries → "Diário de Movimentos".
- Sales Quote → "Orçamento de Vendas" but Sales Quotes → "Cotações das Vendas". Sales Order → "Encomenda de Vendas" but Purchase Order → "Ordem de Compra".
- Employee → "Trabalhador" but New Employee → "Novo Funcionário". Business → "Empresa" but Businesses → "Negócios".
- Batch Create → "Criação em Série"; Batch Operations → "Operações em lote"; Bulk Update → "Atualização em Volume".
- Withholding tax → "Retenção Imposto"; receivable → "Retenção na fonte a Receber"; payable → "Imposto retido na fonte a pagar".
- Disposed → "Descartado" but Disposed fixed asset → "Ativo fixo alienado".
- Cash Flow Statement → "Demonstrativo de fluxo de caixa" but its groups → "Grupos de Demonstração de Fluxo de Caixa".
- Late Payment Fees (tab) → "Taxa Atraso de Pagamento" but account → "Taxas de pagamento atrasado".

## Italian

Likely wrong
- Sales Quotes → "Vendite": means "Sales", identical to the Sales account. "Preventivi".
- Sales Orders / Sales Order → "Preventivi" / "Preventivo": means quotes. "Ordini di vendita" (New Sales Order is already "Nuovo Ordine di Vendita").
- Inventory Write-offs → "Rimanenze di magazzino": closing stock. Also Inventory Write-off → "Svalutazione dell'inventario", New Write-off → "Nuova Cancellazione", Write-off → "Stralcio".
- Statement of Changes in Equity → "Nota integrativa del Patrimonio Netto": the notes to the accounts. "Prospetto delle variazioni del patrimonio netto".
- Fixed assets - depreciation → "Immobilizzazioni Materiali - svalutazione": impairment. "ammortamento".
- Budget → "Bilancio": the balance sheet / financial statements. "Budget".
- Payslip Totals per Item and Employee → "Totali dello scontrino per articolo e dipendente": "scontrino" is a till receipt.
- Supplier Statements (Unpaid Invoices) → "Dichiarazioni del fornitore (Fatture non pagate)": declarations. "Estratti conto fornitori".
- Out of balance → "Fuori bilancio": off-balance-sheet. "Sbilancio".
- Batch Update → "Carica in Blocco": bulk upload (Bulk Update is "Aggiorna in Blocco").
- Find & recode → "Trova e riscrivi il codice": reads as rewriting source code.
- Code → "Codice Articolo": "item code", shown for accounts, customers and everything else. Item code → "Articolo" loses "code".
- By (due date) → "da". Should be "Entro il".
- Cleared → "Saldato"; Cleared balance → "Saldo liquidato": both mean "settled", and differ. Actual balance → "Saldo attuale" (current).
- Statement balance → "Saldo del conto": loses "statement".
- Pass-through (100%) → "Attraversamento (100%)"; Negative inventory clearing → "Liquidazione negativa dell'inventario"; Vacuum → "Vuoto": literal, meaningless.
- Date of disposal → "Data Disposizione"; Disposed → "Smaltito" (waste disposal) but Disposed fixed asset → "Bene fisso dismesso".
- Qty to be available → "Quantità da rendere disponibile": "to be made available".
- Realized investment gains (losses) → "Guadagni di capitale sugli investimenti": drops "realized" and the losses.
- Cash & cash equivalents → "Disponibilità Liquide in Cassa": "in cassa" excludes bank balances.
- Summary → "Sommario": a table of contents. "Riepilogo". Lock Date → "Data di chiusura": reads as closing date ("Data di blocco").
- Tax Code → "Aliquota Fiscale": the tax rate (plural is "Codici tassazione"). Rate → "Tasso"; Multiple rates → "Tassi multipli" ("Aliquota").
- Reverse charged → "Addebito inverso" (standard: "Inversione contabile").
- Typos: Capital Accounts → "Conto CApitale"; Amortization → "Amortamento"; More than → "Piu di"; Intangible Assets → "Immobilizzazione Immateriali"; Emails → "Emails".
- Singular for a plural tab: Payslips → "Busta Paga"; Footers → "Piede di pagina". Business Details → "Dettagli Business". Are you sure? → "Sei sicuro?" (informal).

Two English terms, one Italian word
- Qty on hand and Qty available → both "Quantità disponibile". Suggested for Qty on hand: "Quantità in giacenza".
- Paid by and Paid from → both "Pagato da".
- Depreciation Entries and Amortization Entries → both "Voci di ammortamento"; both rates → "Tasso di ammortamento".
- Narration and Description → both "Descrizione". Pending → "In sospeso" next to Suspense → "Sospeso".

Inconsistent
- Receipt → "Ricevuta" but Receipts → "Incassi", New Receipt → "Nuovo Incasso".
- Expense Claim → "Nota Spese"; Expense Claims → "Rimborsi spese"; account → "Richieste di rimborso spese"; New → "Nuovo Rimborso Spese".
- Late Payment Fees → "Tariffe di pagamento in ritardo"; account → "Interessi di mora"; Late Payment Fee → "Tassa per pagamento in ritardo".
- Inventory Items → "Oggetti inventario" but Inventory Item → "Articolo Inventario". Employee → "Impiegato" but Employees → "Dipendenti".
- Delivery Note → "Documento di Trasporto" but Also acts as delivery note → "Funziona anche come bolla di consegna".
- Debit Notes → "Note di addebito" but New Debit Note → "Nuova Nota di Debito".
- General Ledger → "Contabilità Generale" but General Ledger Transactions → "Libro Mastro".
- Advanced Queries → "Interrogazioni Avanzate" but New Advanced Query → "Nuova Query Avanzata".
- Add line → "Aggiungi Linea", Lines → "Linee" (normal word: "riga").

## Russian

Likely wrong
- Control account → «Субсчёт»: a sub-account, the opposite. Plural is «Контрольные счета», New Control Account is «Новый контрольный аккаунт».
- Cost of sales → «Сумма продаж»: "sales amount". «Себестоимость продаж».
- Cleared balance → «Снятый баланс»: "withdrawn balance". «Подтверждённый остаток».
- Reconciled → «Обработано»: "processed". «Сверено». Overdue → «Превышено»: "exceeded". «Просрочено».
- Manual (valuation method) → «Руководство»: a handbook. «Вручную». Rate (tax) → «Расценка». «Ставка».
- Net / From (due date, dates) → «В» / «От»: bare prepositions.
- Pass-through (100%) → «Проход (100%)»: meaningless. New Total → «Обновленный итог»: "updated total".
- Form Defaults → «Формы по умолчанию»: "default forms". «Значения по умолчанию».
- Reference → «Документ»; Automatic reference → «Автоматическая ссылка» (a hyperlink). «Номер», «Автоматическая нумерация».
- Tax payable → «Оплачиваемые налоги» («Налоги к уплате»); Rounding expense → «Округляемые расходы» ("expenses being rounded").
- Settlement amount → «Сумма расчитки»: not a Russian word. Consideration received → «Полученное вознаграждение» («возмещение»).
- New Investment → «Новое инвестирование»; New Investment Market Price → «Новое рыночное предложение инвестиций»; Investment Market Prices → «Цены на инвестиционном рынке».
- Realized investment gains (losses) → «Капитальная прибыль от инвестиций»: drops "realized" and the losses.
- Supplier Statements (Unpaid Invoices) → «Заявления поставщика (Неоплаченные счета)»: «заявления» are applications. «Выписки».
- Valid for → «Действителен для» («Срок действия»); Until further notice → «До следующего уведомления» («Бессрочно»).
- Expense Claim Payers → «Получатели возмещаемых расходов» ("recipients"), but New Expense Claim Payer → «Новый плательщик по заявкам на расходы».
- Qty on hand → «Кол-во на руках» («в наличии»); Qty on order → «Количество на заказ» (reads "to order").
- Total cost → «Итоговая сумма»; Statement balance → «Остаток на счете»; Withholding tax receivable → «Налог к получению»: each loses a word.
- Impersonate → «Притворяться» ("to pretend"); Vacuum → «Вакуум»; Undo → «аннулировать» (lower case).
- Number Custom Fields → «Номер пользовательских полей»; Date Custom Fields → «Дата Пользовательские Поля»: ungrammatical.
- Batch View → «Просмотр партии»: a batch of goods.
- Typos: «Обменный курс ваюты»; «Траспортировка» (Freight-in); «Новая запись об аммортизации»; «многofакторную» (Latin letters);
  «Может быть ожидающие транзакции»; «Финансовые деятельности»; «Новая счёт-фактура» (gender).
- Name → «Имя»: fits persons; things need «Название».

Two English terms, one Russian word
- Item (line column) and Code → both «Код». By and To → both «К».
- Paid by and Paid → both «Оплачено». Qty owned and Qty → both «Кол-во». Login and Username → both «Логин».
- Depreciation Entries and Amortization Entries → both «Записи амортизации» (one Russian word, but two tabs).
- Purchase Quotes → «Коммерческие Предложения», Sales Quotes → «Коммерческие предложения».

Inconsistent
- Receipt → «Входящий платеж» but New Receipt → «Новая квитанция».
- Sales Invoice → «Счёт-фактура» but Sales Invoices (tab) → «Выставленные счета».
- Expense Claim → «Авансовый отчет» but Expense Claims → «Возмещение расходов».
- Tax Code → «Код налога» but Tax Codes → «Виды налогов». Division → «Отдел» but Divisions → «Подразделения».
- Footer → «Нижний колонтитул»; Footers → «Подвалы»; New Footer → «Новый колонтитул».
- Deductions → «Вычеты» but Deduction → «Удержания». Contributions → «Взносы» but Contribution → «Доплата».

Awkward
- Credit Note → «Списание с продажи»; Debit Note → «Долговое извещение» (profession: «кредит-нота», «дебет-нота»).
- Fixed Assets → «Материальные активы» (usual: «Основные средства»); Goods Receipt → «Товарная накладная» («Приходная накладная»).
- Trial Balance → «Пробный баланс» («Оборотно-сальдовая ведомость»); Bank Rules → «Правила обработки»; Disposed → «Утилизирован» (scrapped).
- Negative inventory clearing → «Очистка отрицательного инвентаря»: «инвентарь» is equipment.

## Turkish

Likely wrong
- Batch Create / Update / Delete → "Alım Grubu Oluştur" / "Güncelle" / "Sil": "create / update / delete purchase group". "Toplu ..." (Batch View is "Toplu Görünüm").
- Receipt Rules → "Fatura Kuralları": "Invoice Rules" (New Receipt Rule is "Yeni Tahsilat Kuralı").
- Cleared → "Vadesi": "its due date". Cleared balance → "Tahsil Edilmiş Bakiye": "collected balance". Actual balance → "Bakiye": loses "actual".
- Closing balance as per bank statement / balance sheet → "Her hesap özeti başına ..." / "Her bilanço başına kapanış bakiyesi": "as per" became "per each".
- Statement balance → "Hesap Bakiyesi": account balance.
- Consideration received → "Dikkate Alındı": "taken into consideration". "Alınan bedel".
- Reverse charged → "Karşı Ödemeli": cash on delivery. "Ters yükümlülük".
- Pass-through (100%) → "(%100) Yüz": meaningless. Custom % → "Diğer %" ("other").
- Bill of materials → "Malzeme Faturası": "materials invoice". "Ürün reçetesi".
- Trial Balance → "Geçici Bilanço": the profession says "Mizan"; close to Suspense → "Geçici Hesap".
- From / To / Until → "Kimden" / "Kime" / "Kadar": email senses, wrong for dates and inventory locations.
- By (due date) → "Tarafından": "by someone". Where (query) → "Nerede": "at what place".
- Send a copy of every email to this address → "Bu adresteki her e-postaya kopya gönder": the meaning is reversed.
- Manual (valuation method) → "Kılavuz": a handbook. "Elle".
- Written-off → "Değer Kaybı"; New Write-off → "Yeni Değer Kaybı": impairment (tab is "Stoktan Düşümler"). Write-off → "Sil" (delete).
- Aged Receivables / Aged Payables → "Gecikmiş Alacaklar" / "Gecikmiş Borçlar": overdue. "Alacak / Borç Yaşlandırma".
- Average cost → "Ortalama Tutar": average amount. "Ortalama Maliyet".
- Qty owned → "Alınmış Miktar": quantity received, next to Qty to receive → "Alınacak Miktar".
- Qty to be available → "Mevcut olması gereken miktar": "should be", not "will be".
- Rounding expense → "Masrafları Yuvarla": an imperative. "Yuvarlama gideri". Settlement amount → "Uzlaşılan tutar": agreed amount.
- Realized investment gains (losses) → "Yatırımlardan sermaye kazançları": drops "realized" and the losses.
- Date of disposal → "Bertaraf tarihi"; Disposed intangible asset → "Bertaraf Edilen ...": "bertaraf" is waste disposal.
- Payee → "Alacaklı": creditor. Drawings → "Ortaklar Hesabı": partners' account. Remove Business → "Şirketi Sil": says delete.
- Book value → "Kayıt Değeri" ("defter değeri"); Number Custom Fields → "Numara Özel Alanları" ("Sayı").
- Any amount → "Herhangi bir miktar": "miktar" is quantity (Amount is "Tutar"). Exact amount → "Tam Değer".
- Received in → "Alınan"; Paid from → "Burdan ödendi" (colloquial spelling): not field names. Impersonate → "Taklit etmek" (infinitive).
- Form Defaults → "Varsayılan Formu". Lock Date → "Kapanış Tarihi": reads as a closing date ("Kilit Tarihi").
- Typos: Overdue → "Geçikmiş"; New Foreign Currency → "Yeni Yabancı Para Brimi"; Qty desired → "Istenilen miktar"; "Tedarikci Özeti"; "Kar" without circumflex
  ("Kar ve Zarar Tablosu", "Dağıtılmamış Karlar").

Two English terms, one Turkish word
- Depreciation Entries and Amortization Entries → both "Amortisman Girişleri". Narration and Description → both "Açıklama".

Inconsistent
- Receipt → "Makbuz" but Receipts → "Tahsilatlar", New Receipt → "Yeni Tahsilat".
- Bank Reconciliation → "Banka Uzlaşısı" but plural → "Banka Mutabakatları"; Reconciled → "Uzlaşılmış" but Not reconciled → "Mutabık Değil".
- Supplier → "Satıcı" but Supplier Summary → "Tedarikci Özeti".
- Expense Claims → "Gider Talepleri"; account → "Gider Bildirimleri"; Expense Claim Payers → "Gider Bildirimini Ödeyen" but New → "Yeni Gider Talep Ödeyeni".
- Credit Note → "Alacak Dekontu" but Custom credit note title → "Özel kredi notu başlığı".
- Purchase Invoice → "Satın Alma Faturası" but New Purchase Invoice → "Yeni Alış Faturası". Business → "İş" but Businesses → "Şirketler".

## Indonesian

Likely wrong
- Statement balance → "Neraca": the balance sheet. "Saldo rekening koran".
- Overdue → "Jatuh Tempo": due, not overdue ("Lewat Jatuh Tempo"); clashes with Coming due → "Akan Jatuh Tempo".
- Balance due → "Saldo Jatuh Tempo". "Sisa Tagihan".
- Consideration received → "Pertimbangan diterima": consideration as deliberation. "Imbalan diterima".
- Rate → "Kurs ": an exchange rate, wrong for a tax rate ("Tarif"); trailing space.
- Cleared balance → "Saldo Bersih": net balance. Cleared → "Transaksi Sesuai".
- Bank Rules → "Pengaturan Akun Bank": "bank account settings" (Edit Bank Rule is "Sunting Aturan Bank").
- Depreciation Entries / Amortization Entries → "Tambahkan Penyusutan" / "Tambahkan Amortisasi": an imperative ("add ...") as a tab name.
- Inventory Kits → "Perakitan Persediaan": inventory assembly, reads like production.
- Disposed / Disposed fixed asset / Date of disposal → "Penghapusan ..." / "Tanggal Penghapusan": write-off; disposal is "pelepasan", the status "Dilepas".
- Tabs → "Tabulasi": tabulation. Folder(s) → "Berkas" / "Berkas-Berkas": "berkas" is a file.
- Income → "Pemasukan": money coming in. "Pendapatan" (which Manager uses for Earnings).
- Journal Entry / Journal Entries → "Penjurnalan": the act of journalising. "Entri Jurnal".
- Fixed assets, at cost → "Aset tetap, dalam biaya"; Acquisition cost → "Biaya Akuisisi": literal. "harga perolehan".
- Valid for → "Berlaku Sampai": "valid until", but the field is a number of days.
- To → "Kepada": right for email, wrong for a date range ("Sampai") or a destination ("Ke").
- Qty on order → "Jumlah sesuai pesanan" ("according to order"); Qty reserved → "Jumlah sudah dipesan" ("already ordered").
- Net (due date) → "Netto, Bersih": two alternatives in one label.
- Amounts are tax inclusive / exclusive → "Jumlah sudah / belum termasuk PPN": names Indonesia's VAT.
- Withholding tax → "Potongan Pajak Penghasilan"; Withholding Tax Receipts → "Bukti Potong Pajak Penghasilan": narrowed to income tax.
- Employee clearing account → "Ayat Silang - Gaji": obscure.
- Pass-through (100%) → "Melewati (100%)"; Reverse charged → "Tagihan dibalik"; Vacuum → "Vakum"; Where → "Di mana": literal.
- Form Defaults → "Formulir Default": "default form". Column → "Nama Kolom": "column name".
- Footer(s) → "Catatan Kaki": footnote.
- Closed invoice → "Tutup Faktur" (imperative); Written-off → "Penghapusan (nilai pembukuan)"; Paid in advance → "Uang Muka": not statuses.
- Spelling: Email address → "Alamat Surat Elektornik"; trailing spaces in "Tanggal Penguncian " and "Daftar kebutuhan material "; Business Details → "Detil Bisnis";
  slashes in Business → "Bisnis/Perusahaan" and Credit limit → "Pagu Kredit / Batas Kredit"; English left in "Nomor Invoice", "Akses custom".

Two English terms, one Indonesian word
- Inventory Items, Inventory Item and Inventory on hand (account) → all "Persediaan Barang".
- Qty to be available → "Jumlah yang akan diterima" and Qty to receive → "Kuantitas yang akan diterima": both "to be received".
- Qty on hand → "Kuantitas yang tersedia" and Qty available → "Jumlah tersedia": both "available".
- Statement, Customer Statements and Reports → all "Laporan" ("Laporan Pelanggan").
- Out of balance and Unbalanced → both "Tidak Seimbang". Paid and Paid in full → both "Lunas". Email and Emails → both "Surat Elektronik".

Inconsistent
- Deductions → "Pengurangan" but Deduction → "Pemotongan".
- Update → "Perbarui"; Batch Update → "Perbaharui Sekaligus"; Bulk Update → "Perbarui Masal" ("Massal").
- Batch Operations → "Operasikan Sekaligus" (imperative).

## Hindi

Likely wrong
- Depreciation → "उल्लेख": means "mention". "मूल्यह्रास".
- Lock Date → "तालिका तिथि": "table date". "लॉक तिथि".
- Suspense → "दुविधा": "dilemma". "उचंत खाता".
- Less than → "कम से कम": "at least"; misleads in bank rule conditions. "से कम".
- Exact amount → "अधिक राशि": "more amount". "निश्चित राशि".
- Unpaid → "अवैतनिक": "unsalaried, honorary". "बकाया".
- Withholding tax → "रोकगी कर" (not a word); payable → "वेतनमात्रा कर देय"; receivable → "प्राप्य रोकथाम कर"; Withholding Tax Receipts → "रोक कर रसीदें";
  New Withholding Tax Receipt → "नया टैक्स ठहराव रसीद"; Withholding tax receipt → "टैक्स कटौती रसीद": six renderings.
- Acquisition cost → "अ": cut off after one letter.
- Employee clearing account → "कर्मचारी स्पष्टिकरण खाता": "clarification account". "समाशोधन".
- Net profit (loss) → "कुल लाभ (हानि)": "total profit". "शुद्ध लाभ".
- From / To → "व्यक्ति / संस्था द्वारा" / "किसी को": payer / payee sense, wrong for dates and locations ("से" / "तक"). Until → "जब तक": "as long as".
- Non-inventory Items → "गैर-इन्वेंटरी वस्त्र": "वस्त्र" means clothes.
- Written-off → "लिखा हुआ-ऑफ": literal nonsense.
- Aged Receivables / Aged Payables → "वृद्ध रेसिवब्लेस" / "वृद्ध देय": garbled, "elderly".
- Amortization rate → "मौद्रिकीकरण दर" (monetisation); Amortization Entries → "मौल्यह्रास प्रविष्टियां"; Depreciation Entries → "मूल्यावन के प्रविष्टियां": typos.
- Disposed intangible asset → "निष्प्रयोग मालिकानहार सम्पत्ति": nonsense.
- Fixed assets - loss on disposal → "स्थायी संपत्ति - निष्पादन पर हानि": "निष्पादन" is execution. "निपटान".
- Consideration received → "प्राप्त विचारणीय": wrong sense.
- Realized Currency Gains and Losses → "सार्थक मुद्रा लाभ और हानियाँ" ("meaningful"); Realized investment gains (losses) → "निवेश पर पूंजी लाभ" (drops "realized" and losses).
- Qty reserved → "भंडारित मात्रा": stored. "आरक्षित". Settlement amount → "समायोजन राशि": adjustment amount.
- Tax Reconciliation → "कर सुलह": "सुलह" is a truce. "मिलान".
- Forecasts → "भविष्यवाणियाँ" (prophecies) but New Forecast → "नया अनुमान".
- New Advanced Query → "नया उन्नत प्रश्न"; Where → "कहाँ…"; Order by → "आदेश द्वारा"; Group by → "समूह द्वारा...": query words translated literally.
- Uncategorized → "अविभाजित": undivided. "अवर्गीकृत".
- Valid for → "मान्यता के लिए"; If paid within → "यदि भुगतान किया गया है के भीतर": English word order.
- Due date → "भुगतान तिथि": payment date. Early payment discount → "पूर्व भुगतान छूट": reads as prepayment discount.
- Cleared → "स्पष्ट" (obvious); Cleared balance → "साफ बैलेंस" (clean); Statement balance → "विवरणी संतुलन" (equilibrium).
- Line description → "रेखा विवरण": a drawn line. Edit columns → "संपादित स्तंभ": "edited columns".
- Bill of materials → "सामग्री का बिल"; Freight-in → "माल-अंदर"; Finished item → "समाप्त आइटम"; Impersonate → "बहुरूप धारण करना"; Growth → "विकास".
- Spelling: Currency → "मुँद्रा"; Exchange Rates → "विनमय दर"; Drawings → "अहरण"; Purchases → "क्रेय"; Net Purchases → "शुद्ध केय्र"; Sales price → "विक्रेय मुल्य";
  Automatic → "स्वय से"; Hours → "घटें"; Logout → "लोग आउट"; First in, first out carries its own quotation marks.
- Half translated: Add line → "Line जोड़ें"; Batch Create → "Batch बनाने"; Batch Update → "Batch Update करें"; Batch Delete → "Batch हटाने"; Backup → "Backup करे".

Two English terms, one Hindi word
- Reports, Description and Statement → all "विवरण". Themes and Subject → both "विषय" ("topic"; "थीम").
- Amortization → "मूल्यह्रास", the word for depreciation (as in Depreciation rate → "मूल्यह्रास दर"). Market price and Market value → both "बाजार मूल्य". Earnings and Income → both "आय".

Inconsistent
- Credit Notes → "उधारी पर्ची" but Credit Note → "क्रेडिट नोट". Purchase Orders → "क्रय आदेश" but Purchase Order → "खरीद आदेश".
- Tax Codes → "कर संकेत" but Tax Code → "कर कोड". Divisions → "विभाजन" but Division → "विभाग".
- Journal Entries → "बहीखाता प्रविष्टियां" but Journal Entry → "जर्नल प्रविष्टि". Inventory Items → "इन्वेंटरी आइटम्स" but Inventory Item → "सूचीकृत वस्तु".
- Qty owned → "पास की मात्रा" and Qty on hand → "हाथ में मात्रा": hard to tell apart.

Awkward
- Debit / Credit → "(धन) ऋणांकन" / "(धन) जमा" (usual: "डेबिट" / "क्रेडिट").
- Chart of Accounts → "लेखा जोखा का व्यौरा"; General Ledger → "सामान्य खाता"; Trial Balance → "संतुलन परीक्षण"; Sales Quote → "बिक्री की उद्धरण" (citation, and gender).
- Liabilities → "देयताएं / ऋण"; Account → "लेखा / खाता": two alternatives with a slash in one label.

## Japanese

Likely wrong
- Suspense → "一時的な": an adjective fragment, not an account name. "仮勘定".
- Income → "利益": profit. "収益". Income group → "所得グループ" (taxable personal income).
- Receipt(s) → "領収書": the paper receipt, not money received. "入金". Also New Receipt → "新しいレシート", Receipt Rules → "レシートの規則", New Receipt Rule → "新しい受領規則".
- Inventory Write-offs → "在庫売却": inventory sale. Inventory Write-off → "在庫の償却" (amortization). "在庫の除却".
- Cost of sales → "販売費用": selling expenses. "売上原価".
- Withholding tax payable → "支払いを見合わせる税金": "tax whose payment is postponed". "未払源泉徴収税".
- Withholding tax receivable → "源泉徴収税の売掛金". "未収源泉徴収税".
- Due date → "締日": the billing cut-off date. "支払期日". Net / By (due date) → "純額" / "によって": wrong sense.
- Contribution(s) → "貢献"; Earnings → "収益": not payroll words.
- Statement → "声明": a declaration. "明細書". Bank Reconciliation → "バンク調整".
- Delivery Notes → "配達ノート". "納品書".
- Freight-in → "運賃込み": freight included. "仕入運賃". Funds contributed → "寄付された資金": donated. "出資金".
- Accounting method → "会計基準": accounting standards. "会計処理方法".
- Cash Flow Statement → "現金流れのステートメント". "キャッシュフロー計算書".
- More than → "以上": means "or more". If bank account is: → "銀行口座がある場合は：": "if there is a bank account". Received in → "受け取られた".
- Never → "決して"; Until further notice → "それまでのお知らせまで"; Vacuum → "真空"; Manual (valuation) → "マニュアル".
- Number Custom Fields → "カスタムフィールドの番号" ("数値"); Obsolete Features → "廃止された特徴" ("機能"); Date & Number Format → "日付＆番号形式".
- Amortization Entry → "減価償却のエントリー"; Intangible assets - amortization → "無形資産 - 減価償却": depreciation.
- Realized investment gains (losses) → "投資による資本利益": drops "realized" and the losses.
- Electricity → "光熱費" (utilities); Impersonate → "なりすます" (fraud connotation); Reverse charged → "逆転課金".
- Non-inventory Items → "在庫なしのアイテム": reads "out of stock".
- Aged Receivables → "古い売掛金" ("old") but Aged Payables → "未払い金の経過日数".
- Also acts as goods receipt → "「入荷処理としても機能します」": the label itself contains the brackets. Journal Entry → "仕訳" ends with a line break.

Two English terms, one Japanese word
- Income and Profit → both "利益". Unit cost and Unit price → both "単価" ("単位原価").
- Qty to be available and Qty available → both "利用可能な数量".
- Payslip Contribution Items and Payslip Deduction Items → both "給与明細の控除項目".

Inconsistent
- Supplier → "サプライヤー" but Suppliers → "供給業者". Division → "部門" but Divisions → "部署". Folder → "フォルダ" but Folders → "フォルダー".
- Journal Entry → "仕訳"; Journal Entries → "記帳"; New Journal Entry → "新しいジャーナルエントリ".
- Control account → "管理アカウント"; Control Accounts → "管理勘定"; New Control Account → "新しいコントロールアカウント" (profession: "統制勘定").
- Sales Invoice → "請求書"; Sales Invoices → "販売請求書"; New Sales Invoice → "新しい売上請求書".
- Debit Notes → "借方通知書" but New Debit Note → "新しいデビットノート".
- Inventory - sales → "インベントリー - セールス" but Inventory - cost → "在庫 - コスト".

Awkward
- Are you sure? → "あなたは確かですか？"; Date → "日" ("日付"); Other → "他の" ("その他"); Lock Date → "ロック日付"; Rate (tax) → "レート" ("税率").

## Chinese (Simplified)

Likely wrong
- Qty on order → "中国的订单数量": "China's order quantity". "已订购数量".
- Drawings → "透支": an overdraft. "提款".
- Earnings (payslip) → "利润": profit. Contribution(s) → "贡献". "单位缴款".
- Cash & cash equivalents → "现金与硬通货": "hard currency". "现金及现金等价物".
- Control account → "统计账目": "statistics account"; Control Accounts is "控制账户".
- General Ledger → "流水账": a day book. "总账".
- Freight-in → "入库": "put into stock". "进货运费".
- Fixed assets - loss on disposal → "固定资产-盘亏": a stocktake shortage. "固定资产-处置损失".
- Intangible assets - amortization → "无形资产-分期偿还": loan repayment. "无形资产-摊销".
- Rounding expense → "清算损失" (liquidation loss); Rounding → "舍去" (truncate). "舍入费用" / "舍入".
- Bank Reconciliation → "银行对帐单": a bank statement. "银行对账". Statement balance → "报表余额" ("对账单余额").
- Aged Receivables / Aged Payables → "累计应收" / "累计应付": accumulated. "应收账款账龄" / "应付账款账龄".
- Depreciation rate → "贬值率" ("折旧率"); Rate (tax) → "利率" (interest rate; "税率"); Multiple rates → "复额".
- Reorder point → "重新排序点": re-sorting. "再订购点". Manual (valuation) → "手册": a handbook. "手动".
- Line description → "线描述"; Lines → "线": a drawn line. "行".
- Add non-inventory cost into production → "将非库存物品加入生产": says items, not costs.
- Show balances for specified period → "显示设定期间的资产负债表": says balance sheet.
- Pending → "未核实": unverified. "待处理". Until further notice → "无限循环": infinite loop.
- From / To / Until (dates) → "来自" / "致" / "直到": sender / addressee sense. "从" / "至".
- Where → "在哪里…"; Never → "从未"; By / Net (due date) → "由" / "净"; Exactly → "准确"; If paid within → "缴纳期限内".
- Form Defaults → "默认表单": default form. "表单默认值". Reference → "参考"; Automatic reference → "自动引用" ("编号", "自动编号").
- Vacuum → "真空"; Impersonate → "模仿"; Enforce multi-factor authentication → "执行多因素认证".
- Role → "权限": the word for permissions.
- Restore Business → "恢复业务"; Remove Business → "删除企业" (says delete).
- Realized investment gains (losses) → "投资的资本收益": drops "realized" and the losses.
- Received in → "收入账户": reads "income account". "收款账户". New Exchange Rate → "更新汇率" (update).
- Expense Claim Payers / Expense Claims Summary → "费用索赔付款人" / "费用索赔摘要": a damages claim; the tab is "费用报销".
- Sales Invoice Totals by Custom Field → "发票按自由区域汇总". Disposed → "处理了". Are you sure? → "危险行动，请确认".
- SMTP server → "简易邮件传输协议服务器": the abbreviation spelled out.

Two English terms, one Chinese word
- Item and Project → both "项目" (Finished item → "已完工项目"). Suggested for Item: "物品".
- Overdue and Expired → both "已过期" ("已逾期").
- Qty available and Qty to be available → both "可用数量". Narration and Description → both "描述". Email and Emails → both "电子邮件".

Inconsistent
- Debit → "借方" but Credit → "贷记". Journal Entries → "日记账分录" but Journal Entry → "会计分录".
- Receipts → "收据" but New Receipt → "新增收款". Business → "公司" but Businesses → "企业". Division → "部门" but Divisions → "分部".
- "帐" and "账" are mixed: "应收帐款", "应付帐款", "客户对帐单" next to "控制账户".
- Special Accounts → "特殊账目"; Inter Account Transfers → "账目内转移" (should be "账户间转账").
- Payslip → "工资单" but Payslip Items → "工资条项目". Custom Reports → "自订报告" but Custom Report → "自定义报表".
- Supplier Statements → "供应商声明" but Customer Statements → "客户对帐单". Qty owned → "库存数量" reads like Qty on hand → "现有数量".

## Dutch

Likely wrong
- Add → "Bij": the "bij / af" of a bank statement, not a button verb. "Toevoegen".
- To (end of a report period) → "Aan": the email "To". Should be "Tot" or "t/m"; for an inventory location "Naar".
- Group by → "Rangschik op": means "sort by". "Groepeer op".
- Groups to collapse → "Groepen om samen te voegen": "groups to merge". "Groepen om in te klappen".
- Valid for → "Geldig tot": "valid until", but the field is a number of days.
- Net (due date) → "Na": means "after".
- Form Defaults → "Standaardformulieren": "standard forms". "Standaardwaarden formulier".
- Disposed (fixed asset) → "Verwijderd": means "deleted". Elsewhere Disposed fixed asset → "Vervreemd Vast Activum" and Date of disposal → "Datum van desinvestering".
- Write-off → "Afschrijven"; Inventory Write-offs → "Afschrijvingen Voorraad"; New Write-off → "Nieuwe Afschrijving": the word for depreciation
  (Depreciation → "Afschrijving"). "Afboeken", "Voorraadafboekingen".
- Cleared → "Vrijgegeven" ("released"); Cleared balance → "Goedgekeurd saldo" ("approved"): neither means processed by the bank, and they differ. "Verwerkt".
- Actual balance → "Huidig saldo": "current balance". "Werkelijk saldo".
- Negative inventory clearing → "Negatieve voorraad afboeking": reads as a write-off. Employee clearing account → "Werknemer rekening": loses "clearing".
- Pass-through (100%) → "Passeren (100%)": meaningless. Custom % → "Gebruik %": "use %" ("Aangepast %").
- Impersonate → "Nadoen": "to mimic" ("Inloggen als"). Number Custom Fields → "Eigen Velden Aantal": "aantal" is a quantity ("Getal").
- Realized investment gains (losses) → "Vermogenswinst op beleggingen": drops "realized" and the losses.
- Aged Receivables / Aged Payables → "Openstaande Vorderingen" / "Openstaande Schulden": outstanding; the ageing is lost. "Ouderdomsanalyse debiteuren / crediteuren".
- Tax → "BTW" in every label (Tax payable → "Af te dragen BTW", Tax Transactions → "BTW Transacties"): fits VAT only; yet Tax Amount → "Belastingbedrag".
- Tax Code(s) → "BTW-tarief" / "BTW-tarieven": "tarief" is a rate, and Rate is "Tarief" too. "Btw-code".
- Tax Reconciliation → "BTW-overzicht (samenvatting)": "VAT overview (summary)", almost the same as Tax Summary → "BTW-overzicht".
- Expenses / Income → "Uitgaven" / "Inkomsten": cash words ("Kosten" / "Opbrengsten"); the group labels do use "Lasten groep" / "Baten groep".
- Gross pay / Net pay → "Bruto Betaling" / "Netto Betaling": "payment" ("Brutoloon" / "Nettoloon"). Bill of materials → "Materiaalbon": a materials slip ("Stuklijst").
- First in, first out → "First in, First out": left in English. Footers → "Voettekst" and Currencies → "Valuta": the same as the singular.
- Spelling: Intangible Asset → "Immateriëel Vast Activum" (Intangible asset is "Immaterieel Vast Activum"); Action → "Aktie"; Exact amount → "Precieze bedrag";
  Bank and Cash Accounts → "Bank en Kasrekeningen" (needs "Bank- en"); Date & Number Format → "Datum & Getal Notatie".

Two English terms, one Dutch word
- Themes and email templates → "Sjablonen" / "E-mail Sjablonen"; Custom theme and Custom template → both "Eigen sjabloon".
- New Write-off and New Depreciation Entry → both "Nieuwe Afschrijving". Batch Update and Bulk Update → both "In Bulk Bijwerken".
- Customers / Suppliers → "Debiteuren/Klanten" / "Crediteuren/Leveranciers": two alternatives with a slash, and half of each repeats the accounts
  Accounts receivable → "Debiteuren" and Accounts payable → "Crediteuren".

Inconsistent
- Credit Notes (tab) → "Crediteringen" but Credit Note → "Creditnota", New Credit Note → "Nieuwe Creditnota".
- Journal Entries → "Memoriaalboekingen" but Recurring Journal Entries → "Terugkerende Journaalposten"; Depreciation Entries → "Journaalposten Afschr. Vaste Activa" and
  Amortization Entries → "Journaalposten Afschr. Immat. Activa" (abbreviated); New Amortization Entry → "Nieuwe Afschrijvingsregel".
- Starting Balances → "Beginsaldi" but New Starting Balance → "Nieuwe beginbalans" (an opening balance sheet).
- Delivery Note → "Pakbon" but Also acts as delivery note → "Fungeert tevens als leveringsbewijs".
- Expense Claim Payers → "Declaratie Betalers" but New Expense Claim Payer → "Nieuwe declarant" (the person who claims, not who pays).
- Custom Reports → "Eigen Overzichten" but New Custom Report → "Nieuw Aangepast Rapport". Forecasts → "Prognoses" but Forecast Profit & Loss Statement → "Voorspelling Winst & Verlies Overzicht".
- Batch Create → "In Bulk Aanmaken"; Batch Operations → "Batchbewerkingen"; Batch Recode → "Batch opnieuw coderen"; Batch View → "Bekijk in batch"; Find & recode → "Zoeken & hercoderen".
- Payslip → "Loonstrook" but Payslip Totals per Item and Employee → "Totalen Salarisstrook per regel en medewerker" (Employee is "Werknemer").
- Statement balance → "Saldo overzicht" and Import bank statement → "Importeer bankoverzicht", but Closing balance as per bank statement → "Eindsaldo conform het bankafschrift".
- Acquisition cost → "Aanschafwaarde"; Fixed assets, at cost → "Vaste Activa - Aanschafprijs"; Intangible assets, at cost → "Immateriële Activa, aanschafprijs".
- Compounds split or not: Inventory Items → "Voorraad Artikelen" but Inventory Item → "Voorraadartikel"; Bank Rules → "Bank Regels" but Edit Bank Rule → "Wijzig Bankregel";
  Purchase Quote → "Inkoop Offerte" but Sales Quote → "Verkoopofferte"; also "Goederen Ontvangst", "Loonstrook Items", "Factuur Status", "Regel nummer", "Divisie Uitzonderings Rapport".
- English-style Title Case in most labels ("Liquide Middelen", "Eigen Vermogen", "Verschuldigd Saldo"), applied unevenly; Dutch uses sentence case.

Awkward (not the profession's terms)
- Control account → "Controlerekening" ("verzamelrekening"); Cash Flow Statement → "Geldstroomoverzicht" ("Kasstroomoverzicht"); Trial Balance → "Proefbalans" ("Saldibalans").
- Accrual basis / Cash basis → "Transactiebasis" / "Kasbasis" ("factuurstelsel" / "kasstelsel"); Drawings → "Opnames" ("Privéopnamen").

## Polish

Likely wrong
- Debit / Credit → „Uznanie (Debit)” / „Obciążenie Kredytowe”; Total debits / Total credits → „Suma uznań” / „Suma obciążeń”: reversed.
  „Uznanie” is a credit and „obciążenie” a debit. "Winien" / "Ma" (or "Debet" / "Kredyt").
- Accounting method → „Sposób płatności”: "payment method". Accrual basis → „Rozliczenia okresowe”: accruals. Cash basis → „Raport kasowy”: a cash report.
  "Metoda rachunkowości", "Metoda memoriałowa", "Metoda kasowa".
- Receipt / Receipts → „Rachunek” / „Rachunki”: a bill or an account. "Wpływ" / "Wpływy". Also New Receipt → „Nowy Paragon”,
  Uncategorized Receipts → „Nieskategoryzowane Paragony”, Receipt Rules → „Zasady Paragonu”: „paragon” is a till slip.
- Payslips → „Wyciągi”: bank statements. "Odcinki wypłaty" (Payslip is „Odcinek wypłaty”).
- Drawings → „Szkice”: sketches. "Wypłaty właściciela".
- Earnings (payslip) → „Zyski”: profits. "Składniki wynagrodzenia". Deductions → „Odliczenia”: tax deductions (payroll: "Potrącenia").
- Financial Statements → „Zeznania finansowe”: testimony, or a tax return. "Sprawozdania finansowe".
- Intangible assets, at cost → „Nietykalne aktywa, w cenie kosztów”: "untouchable assets". "Wartości niematerialne i prawne, w cenie nabycia".
- Inventory Write-off → „Spis z natury”: a stocktake. "Odpis zapasów". Inventory Write-offs → „Spisywanie zapasów” ends with a line break.
- Credit Notes → „Noty kredytowe / obciążeniowe”: „obciążeniowe” are debit notes (Credit Note is „Nota kredytowa”).
- Balance → „Bilans (Balance)”; Cleared balance → „Rozliczony bilans”; Adjusted closing balance as per bank statement →
  „Dostosowany bilans końcowy zgodnie z wyciągiem bankowym”: „bilans” is the balance sheet. "Saldo".
- Balance due → „Należności”: identical to Accounts receivable, and the wrong side on a purchase invoice. "Pozostało do zapłaty".
- Overdue → „Przedawnione”; Expired → „Przedawniony”: time-barred by law. "Po terminie" / "Wygasły".
- Aged Receivables / Aged Payables → „Przeterminowane należności” / „Przeterminowane zobowiązania”: overdue, not aged. "Wiekowanie należności / zobowiązań".
- Customer Statements (Unpaid Invoices) → „Wyjaśnienia Klienta (Nieopłacone Faktury)” (explanations); Customer Statement → „Oświadczenie nabywcy” (declaration);
  Supplier Statements → „Wyrażenia dostawcy” (expressions); Supplier Statements (Unpaid Invoices) → „Oświadczenia dostawcy (niezapłacone faktury)”. "Wyciąg", "Zestawienie".
- Inventory Profit Margin → „Inwentaryzacja Marży Zysku”: "stocktake of the profit margin". "Marża zysku na zapasach". Manual (valuation method) → „Instrukcja”: a handbook. "Ręczna".
- Number Custom Fields → „Liczba pól niestandardowych”: "the number of custom fields". "Pola niestandardowe liczbowe".
- Form Defaults → „Domyślne formularze”: "default forms". "Wartości domyślne formularzy". Emails → „Adresy email”: "email addresses".
- Valid for → „Ważny do”: "valid until", but the field is a number of days. By (due date) → „przez”: "by someone". Net → „Netto”.
- Date of disposal → „Data dyspozycji”: date of an instruction. "Data zbycia". Disposed intangible asset → „Zbyt wartości niematerialnej”: „zbyt” also reads "too".
- Qty to be available → „Ilość do udostępnienia”: "to be made available". Qty owned → „Ilość posiadanego”: unfinished phrase.
- Realized investment gains (losses) → „Zyski kapitałowe z inwestycji”: drops "realized" and the losses.
- Impersonate → „Udawać” (to pretend); Vacuum → „Próżnia”; Pass-through (100%) → „Przejście (100%)”; Obsolete Features → „Cechy przestarzałe” ("traits");
  Finished item → „Skończony przedmiot”; Out of balance → „Poza równowagą”: literal.
- Bulk Update → „Duża aktualizacja.”: "big update", with a full stop. Batch Recode → „Przebudowa wsadowa”: "batch rebuild".
- Typos: Column → „Klumna”; Balanced → „Zbilanswane”; New Total → „Nowy Total”; Net pay → „Netto wynagrodzenie”; Starting balance equity → „Saldo początkowe kapitału własnych”.
- Grammar: New Intangible Asset → „Nowy Niematerialny Aktywa”; New Inventory Transfer → „Nowy Przenoszenie Zapasów”; New Goods Receipt → „Nowy przyjęcie towarów”;
  New Withholding Tax Receipt → „Nowy Pokwitowanie z Podatku Dochodowego”; New Recurring Purchase Invoice → „Nowy cykliczny faktura zakupu”.
- Plural for a singular name: Purchase Invoice → „Faktury zakupowe”; Debit Note → „Noty Debetowe”; Image → „Obrazy”. Singular for a plural: Exchange Rates → „Kurs wymiany”.

Two English terms, one Polish word
- Depreciation Entries and Amortization Entries → both „Wpisy amortyzacji”; both rates → „Stopa amortyzacji”; both "New ... Entry" → „Nowy wpis amortyzacji”
  (one Polish word, but two tabs). Yet Depreciation Entry → „Zapis Deprecjacji” and Amortization Entry → „Księgowanie amortyzacji”.
- Expense Claim and Expenses → both „Wydatki”. Narration and Description → both „Opis”.

Inconsistent
- Payslip → „Odcinek wypłaty”; New Payslip → „Nowy List Płac”; Payslip Items → „Pozycje na pasku wynagrodzenia”; Payslip Summary → „Podsumowanie listy płac”;
  New Recurring Payslip → „Nowy cykliczny druk wypłaty”.
- Expense Claims → „Oświadczenia dotyczące wydatków”; account → „Oświadczenia wydatków”; New Expense Claim → „Nowy wydatek osobisty”;
  Expense Claims Summary → „Podsumowanie roszczeń kosztów”; Expense Claim Payers → „Osoby płacące roszczenia dotyczące wydatków”.
- Inventory Items → „Asortyment”; Inventory Item → „Pozycja Zapasów”; Inventory - cost → „Inwentarz - koszt”; Inventory on hand → „Stan magazynu”;
  Inventory Kits → „Zestawy Inwentaryzacyjne”; Non-inventory Items → „Pozycje poza inwentarzem” but Non-inventory Item → „Pozycja nieinwentaryzowana”.
- Bank Reconciliation → „Uzgodnienie sald”; Bank Reconciliations → „Bankowe Rozliczenia”; New Bank Reconciliation → „Nowa bankowa rekonsyliacja”.
- Withholding tax → „Podatek u źródła”; receivable → „Należne zaliczki na podatek dochodowy”; payable → „Podatek odliczony do zapłaty”;
  Withholding Tax Receipts → „Pokwitowania z podatku dochodowego”.
- Billable Time → „Czas rozliczeniowy”; account → „Płatny czas”; Billable Time Summary → „Podsumowanie fakturującego czasu”.
  Billable Expenses → „Koszty do Faktury” but account → „Wydatki podlegające zwrotowi” (reimbursable).
- Goods Receipt → „Odbiór towaru”; New Goods Receipt → „Nowy przyjęcie towarów”; Also acts as goods receipt → „Może również służyć jako potwierdzenie odbioru towaru”
  next to Also acts as delivery note → „Pełni również rolę listu przewozowego”.
- Inter Account Transfers → „Przelewy między kontami”; singular → „Transfer między kontami”; New → „Nowy transfer międzykontowy”.
  Bank Rules → „Zasady Bankowe” but Edit Bank Rule → „Edytuj regułę bankową”.
- Fixed asset → „Aktywa trwałe” but Fixed Asset → „Środek trwały”; Disposed → „Zlikwidowany” but Disposed fixed asset → „Zbyte aktywa trwałe”.
  Capital Accounts → „Rachunki kapitałowe” but Capital Account → „Konto Kapitałowe”.
- Batch Create → „Tworzenie wsadowe”; Batch Update → „Aktualizacja partii”; Batch Delete → „Usuń seryjnie”; Batch View → „Widok partii” (a batch of goods).
- Themes → „Szablony” (as Email Templates → „Szablony emaili”) but Custom theme → „Niestandardowy motyw”.
  Foreign Currencies → „Obce Waluty” but New Foreign Currency → „Nowa Waluta Zagraniczna”.

## Ukrainian

Likely wrong
- Pending → «Vykdoma»; By (due date) → «Iki»: Lithuanian strings in the Ukrainian file. «Очікує» / «До».
- Sales Order / Sales Orders / New Sales Order → «Рахунок-Фактура» / «Рахунки-Фактури» / «Новий Рахунок-Фактура»: an invoice, not an order. «Замовлення на продаж».
- Tax Code / New Tax Code → «Податковий номер» / «Новий Податковий Номер»: a taxpayer identification number. «Код податку».
  Tax Codes → «Податкові коди користувача» adds "of the user".
- Capital Accounts → «Баланс руху капіталів і кредитів»: a balance-of-payments term (Capital Account → «Рахунок капіталу» is right).
  Capital subaccounts / New Subaccount → «Підрахунки капіталу» / «Новий підрахунок»: "counts, tallies". «Субрахунки».
- Inventory Item → «Склад»: "warehouse". Inventory Items → «Товари складу»; New Inventory Item → «Новий позиція складу» (gender error).
- Inventory on hand → «Облік складу»: "warehouse accounting", not an asset account. «Запаси». Inventory - cost → «Інвентар - вартість»: «інвентар» is equipment,
  and not parallel to Inventory - sales → «Продаж товару зі складу».
- Inventory Cost Correction → «Корекція витрат на інвентаризацію»; Inventory Value Summary → «Підсумок вартості інвентаризації»;
  Inventory Profit Margin → «Прибуткова маржа інвентаризації»; Inventory Location → «Місцезнаходження інвентаризації»: «інвентаризація» is a stock-take.
- Negative inventory clearing → «Негативне очищення залишків»: "negative cleaning of balances", meaningless.
- Earnings (payslip) → «Прибуток»: profit. «Нарахування». Payslip Totals per Item and Employee → «Загальні суми відрядження за кожним пунктом та працівником»:
  «відрядження» is a business trip.
- Employee Summary → «Резюме працівника»: the employee's CV. Impersonate → «Відображати»: "to display".
- Disposed (fixed asset) → «Відмовлено»: "refused". «Вибув» or «Списано».
- Cleared → «Очищено»: "erased". Cleared balance → «Врегульований баланс»: "settled balance", a different word.
- Closing balance as per balance sheet → «Закриття балансу згідно з балансом»: "closing of the balance according to the balance".
  Out of balance → «Поза балансом»: off-balance-sheet.
- Withholding tax receivable → «Податок на отримання від утримання»; Withholding tax payable → «Податок на виплату до сплати»: unintelligible.
- Tax payable → «оплачуваний податок»: "tax being paid", lower case. «Податок до сплати».
- Bill of materials → «Рахунок матеріалів»: "invoice of materials". Batch Create → «Створити партію»: "create a lot of goods".
- Customer Statements (Unpaid Invoices) → «Заяви клієнтів (Неоплачені рахунки)»; Supplier Statements (Transactions) → «Заяви постачальника (Транзакції)»:
  «заяви» are applications. «Виписки».
- Reference / Automatic reference → «Посилання» / «Автоматичне посилання»: a hyperlink. «Номер», «Автоматична нумерація».
- Business Details → «Адреса компанії»: "company address". Form Defaults → «Форми за замовчуванням»: "default forms".
- Profit and Loss Statement → «Звіт про доходи»: "income report". «Звіт про прибутки та збитки».
- Update → «Зберегти»: "save". Remove Business → «Видалити Бізнес»: the same verb as Delete → «Видалити».
- Net (due date) → «Чистий»; Exact amount → «Точна кількість» (quantity); Rate (tax) → «Тариф» («Ставка»); Pass-through (100%) → «Прохід (100%)»; Vacuum → «Вакуум».
- Number Custom Fields → «Номер власних полів»; Date Custom Fields → «Дата Користувацькі Поля»: ungrammatical, word for word.
- Realized investment gains (losses) → «Капітальні прибутки від інвестицій»: drops "realized" and the losses.
- Line / Lines / Line description → «Лінія» / «Лінії» / «Опис лінії»: a drawn line. «Рядок». Qty on hand → «Кількість на руках» («в наявності»).
- Grammar: New Payslip → «Новий платіжний відомість»; New Withholding Tax Receipt → «Новий квитанції про утримання податків»;
  New Recurring Receipt → «Новий повторюваний квитанція»; New Total → «Новий загалом»; Fixed total → «Фіксований загалом»;
  Coming due → «Наближає термін»; Financing activities → «Фінансові діяльності»; Subgroup of → «Підгрупа з».
- Typos and Russian forms: Production Orders → «Виробничі замовлвення»; New Supplier → «Новий постачальний»; New Late Payment Fee → «Новий штраф за просрочений платіж»;
  Days overdue → «Дні прострочки»; Undo → «Відмінити»; Bulk Update → «Груповий апдейт»; Tax Reconciliation → «Податкова реконсиліація»;
  Closing balance as per bank statement → «Заключний баланс за банківським виписом»; Statement of Changes in Equity → «Звіт по змінам в структурі капіталу».
- Punctuation and case: From → «Від:»; To → «До:»; Paid from → «Сплачено від:»; Received in → «Отримано на:»; trailing space in Delivery Notes → «Пакувальний Лист »
  and Production Order → «Виробництво »; lower case in Credit Note → «кредитове авізо», Inter Account Transfers → «міжрахункові перекази», Users → «користувачі», Discount → «знижка».

Two English terms, one Ukrainian word
- Sales Invoice and Invoice → both «Видаткова накладна» (a goods delivery document; the Invoice field is shown on supplier payments too).
- Depreciation Entries and Amortization Entries → both «Записи амортизації» (one Ukrainian word, but two tabs). Paid by and Paid → both «Оплачено».
- Debit Note and Debit Notes → both «дебетовий меморандум». Fixed asset and Fixed Assets → both «Основні засоби». Issue date and Date → both «Дата».
  Narration and Description → both «Опис».

Inconsistent
- Receipt → «Квитанція (оплата)»; Receipts → «Отримання»; Receipt Rules → «Правила отримання» but New Receipt Rule → «Нове правило квитанції».
  Payment → «Оплата» but Payments → «Платежі», New Payment → «Новий платіж».
- Credit Note → «кредитове авізо»; Credit Notes → «Кредитні ноти»; New Credit Note → «Нова кредитна примітка».
  Goods Receipt → «Отримання товарів»; Goods Receipts → «Прийняття товарів»; New Goods Receipt → «Новий товарний чек».
  Delivery Note → «Пакувальний Лист» (a packing list) but Also acts as delivery note → «Також виконує функцію накладної».
- Bank Reconciliation → «Банківська звірка»; Bank Reconciliations → «Банківські погодження»; New Bank Reconciliation → «Нова банківська відповідність»;
  Last Bank Reconciliation → «Остання банківська реконсиляція»; Reconciled → «Звірено» but Not reconciled → «Не узгоджено».
- Expense Claims → «Авансові звіти» but New Expense Claim → «Нова вимога про витрати», Expense Claims Summary → «Підсумок вимог про витрати»,
  Expense Claim Payers → «Платники витрат за вимогами».
- Billable Expenses → «Відшкодовувані витрати»; Billable expenses → «Відраховувані витрати» ("deductible"); Billable expense → «Платний витрата» (gender error).
  Billable Time → «Оплачувані години» but Billable time → «Час для оплати».
- Inventory kit → «Інвентарний набір»; Inventory Kits → «Комплекти Інвентаризації»; New Inventory Kit → «Новий комплект інвентарю».
  Non-inventory Item → «Позиція поза інвентарем» but Non-inventory Items → «Елементи, що не є обліковими одиницями».
- Division → «Відділ» but Divisions → «Підрозділи». Deduction → «Вирахування» but Deductions → «Відрахування». Footer → «Нижній колонтитул» but Footers → «Підвали».
  Custom Fields → «Спеціальні поля»; New Custom Field → «Нове налаштоване поле»; Text Custom Fields → «Текстові налаштовувані поля».
- Disposed fixed asset → «Списаний основний засіб» but Disposed intangible asset → «Виведений нематеріальний актив»; Depreciation rate → «Ставка амортизації» but
  Amortization rate → «Темп амортизації»; Fixed assets - loss on disposal → «Основні засоби - збитки від виведення з експлуатації» but
  Intangible assets - loss on disposal → «Нематеріальні активи - збитки від вибуття».
- Late Payment Fees (tab) → «Пеня за прострочений платіж»; account → «Пеня за прострочення платежу»; Late Payment Fee → «Пеня за прострочення оплати».
  Pending deposits → «Депозити на розгляді» but Pending deposit → «Депозит в очікуванні»; Pending withdrawals → «Очікувані виводи коштів».

## Korean

Likely wrong
- Credit Note(s) → "약속어음": a promissory note. "대변 메모" (Debit Note is "차변 메모"). Also New Credit Note → "약속어음 생성";
  Custom credit note title → "맞춤 신용 노트 제목".
- Credit → "신용": creditworthiness. The ledger side is "대변" (Debit is "차변").
- Suspense → "미정계좌?": the question mark is in the label, and "계좌" is a bank account. "가계정".
- Cost of sales → "판매 비용": selling expenses. "매출원가".
- Unit cost / Average cost / Total cost / Acquisition cost → "단위 비용" / "평균 비용" / "총 비용" / "취득 비용": "비용" is an expense; cost is "원가".
  Also Inventory - cost → "재고 - 비용", Inventory Cost Correction → "재고 비용 수정".
- Aged Receivables / Aged Payables → "외상매출금" / "외상매입금": the account names; the ageing is lost. "채권 / 채무 연령 분석".
- Expense Claim(s) → "청구서": a bill or invoice (New Expense Claim → "청구서 생성"); the account is "비용 청구".
- Receipt(s) → "영수증": the paper receipt, not money received. "입금".
- Journal Entry / Journal Entries → "분개장": the journal book; an entry is "분개". New Journal Entry → "전표입력".
- Customize → "고객화": "customer-isation". "사용자 지정". History → "역사": history as a school subject. "변경 기록".
- From / To → "발신" / "수신": email sender / recipient, wrong for date ranges and inventory locations.
- More than → "이상": means "or more"; misleads in bank rule conditions. "초과".
- Order by → "주문 기준…": a purchase order. Where → "어디에…": "at what place". Query words translated literally.
- Net / By (due date) → "순수" / "에 의해": "pure" / "by someone". Never → "결코". Rate → "률": a bare suffix. Multiple rates → "다중 요금" (fees).
- Amortization Entries → "상각분 개입"; Amortization Entry → "상각분 개별 기록": garbled ("개입" is intervention). "상각 분개".
- Intangible assets - amortization → "무형 자산 - 감가 상각": depreciation. "상각".
- Accumulated depreciation → "감가상각충당금"; Fixed assets, accumulated depreciation → "고정자산감가상각충당금": an allowance. "감가상각누계액".
- Operating activities / Financing activities → "운영 활동" / "재정 활동": the cash flow terms are "영업활동" / "재무활동".
  Direct method / Indirect method → "직접적인 방법" / "간접적인 방법" ("직접법" / "간접법").
- Realized investment gains (losses) → "투자로 얻은 자본 이득": drops "realized" and the losses.
- Share of profit → "이익배당금": a dividend. Write-off → "대손상각": bad debts only. Freight-in → "배송비": delivery charge.
- Name → "성명": a person's full name; accounts, items and reports need "이름".
- Reference → "참고사항": remarks. "참조 번호". Issue date → "청구일자": billing date. "발행일".
- Due date → "납기일": a delivery deadline. "지급 기한".
- Manual (valuation method) → "매뉴얼": a handbook. Line → "선": a drawn line (Lines → "라인"). Hours → "시": o'clock. "시간".
- Vacuum → "진공"; Impersonate → "역할을 하다" ("to play a role"); Pass-through (100%) → "통과 (100%)"; Reverse charged → "역방향 청구";
  Obsolete Features → "무용지물 기능" ("useless"): literal.
- Contribution(s) → "기여": not a payroll word. If bank account is: → "은행 계좌가 있다면:": "if there is a bank account". Are you sure? → "확인".
- Also acts as goods receipt → "수령 증명서로도 작용합니다" with the quotation marks inside the label; Also acts as delivery note →
  "배송 명세서로도 사용됩니다." with a full stop and a different noun (Delivery Note is "배송노트").
- First in, first out → "선입선출 (First in, first out)": English left in. Three labels end with a line break:
  sale or sale adjustment, Billable Time Summary, Expense Claims Summary.
- Dictionary forms and sentences as labels: Hide → "숨기다"; Enforce multi-factor authentication → "다요소 인증을 강제하다";
  Show totals for the period → "기간 동안의 총합을 보여주세요"; Can have pending transactions → "보류 중인 거래가 있을 수 있습니다".

Two English terms, one Korean word
- Profit and Earnings → both "수익", which means revenue (Income → "수입"; Revised profit → "수정된 이익"). Profit should be "이익".
- Qty available and Qty to be available → both "사용 가능한 수량". Qty on order → "주문 수량" next to Qty to order → "주문할 수량".

Inconsistent
- Sales Invoice → "송장"; Sales Invoices → "영업송장"; New Sales Invoice → "판매송장생성".
- Payment → "결제"; Payments → "지불"; Paid from → "지급계정". Debit Note → "차변 메모"; Debit Notes → "차변 노트"; New Debit Note → "새로운 직불 노트".
- Goods Receipt → "상품 수령"; Goods Receipts → "상품 수신증"; New Goods Receipt → "새 상품 수령증".
- Control account → "제어 계정" but New Control Account → "새로운 컨트롤 계정" (profession: "통제계정").
- Employee → "직원" but Employees → "종업원". Tax Code → "세금코드" but Tax Codes → "세무코드". Capital Account → "자본 계좌" but Capital Accounts → "자본계정".
- Business(es) → "비즈니스" but Business Name → "사업 이름", Remove Business → "사업 제거". Division(s) → "부문" but New Division → "새로운 부서".
- Bank Reconciliations → "은행 대조" but Bank Reconciliation → "은행계정조정표"; Reconciled → "조정".
- Late Payment Fees → "지불 지연 수수료"; account → "지불 연체료"; Late Payment Fee → "늦은 결제 수수료".
- Pending deposit → "보류 중인 예금" but Pending deposits → "보류 중인 입금"; Pending withdrawal → "대기 중인 출금" but Pending withdrawals → "보류 중인 인출".

## Vietnamese

Likely wrong
- Bank Reconciliations → "Phí Ngân hàng": "bank charges", identical to the Bank charges account. New Bank Reconciliation → "Phí ngân hàng mới".
  The singular Bank Reconciliation → "Đối chiếu ngân hàng" is right.
- Bank Rules → "Phí chuyển khoản": "transfer fee". "Quy tắc ngân hàng" (Edit Bank Rule is "Chỉnh sửa quy tắc ngân hàng").
- Tax Code / Tax Codes → "Mã số thuế": a taxpayer identification number. "Mã thuế".
- Aged Receivables / Aged Payables → "Khoản phải thu dài hạn" / "Khoản phải trả dài hạn": long-term receivables / payables.
  "Tuổi nợ phải thu / phải trả".
- Statement of Changes in Equity → "Báo Cáo Chuyển Đổi Giá Trị Tài Sản": "asset value conversion report". "Báo cáo thay đổi vốn chủ sở hữu".
  Capital Accounts Summary → "Báo Cáo Chuyển Đổi Tài Khoản Vốn": the same wrong "conversion".
- Credit Notes / Debit Notes (tabs) → "Trả hàng" / "Trả hàng nhập": "returns". The singulars are "Giấy báo có" / "Phiếu ghi nợ".
- Uncategorized Receipts → "Hóa đơn không được phân loại": says "invoices". "Phiếu thu chưa phân loại".
- Employee → "Tài khoản thanh toán nhân viên": the name of the Employee clearing account. "Nhân viên".
- Intangible asset → "Tài sản cố định": "fixed asset". "Tài sản vô hình" (as in the Intangible Assets tab).
- Cost of sales → "Chi phí bán hàng": selling expenses. "Giá vốn hàng bán".
- Issue date → "Ngày mua hàng": "purchase date". "Ngày phát hành".
- Starting balance → "Bắt đầu cân đối": meaningless. "Số dư đầu kỳ" (as in Starting Balances).
- Suspense → "Đang đợi": "waiting". "Tài khoản tạm treo".
- Drawings → "Rút sec": "cheque withdrawal". "Rút vốn". Funds contributed → "Góp quỹ": "contribute to a fund". "Vốn góp".
- Consideration received → "Đã nhận xét": "commented". "Số tiền thu được".
- Withholding tax payable → "Thuế thu nhập chịu trách nhiệm nộp": "income tax one is responsible for paying". "Thuế khấu trừ phải nộp".
- Withholding Tax Receipts → "Biên lai thuế TNCN": names personal income tax. New Withholding Tax Receipt → "Biên lai Thuế Tạm Thu mới": another wording.
- Bill of materials → "Hóa đơn nguyên vật liệu": "hóa đơn" is an invoice. "Định mức nguyên vật liệu".
- Manual (valuation method) → "Sách hướng dẫn": a handbook. "Thủ công". Freight-in → "Giao nhận": "delivery and receipt".
- Contribution (payslip) → "Đóng góp bởi nhân viên": "contributed by the employee", but it is the employer's contribution.
- Net / By (due date) → "Tiền thực nhận" / "Bởi": "take-home pay" / "by someone". Never → "Chưa bao giờ": "never yet". Where → "Ở đâu": "at what place".
- Control account → "Điều khiển tài khoản": a verb phrase, "to control the account". "Tài khoản kiểm soát" (as in Control Accounts).
- Fixed assets - loss on disposal → "Tài sản cố định - thanh lý": drops "loss". Statement balance → "Số dư": drops "statement".
  Realized investment gains (losses) → "Lợi nhuận vốn từ đầu tư": drops "realized" and the losses.
- Negative inventory clearing → "Xóa hàng tồn kho âm": "delete negative inventory". Cleared balance → "Số dư đã thanh toán": "paid balance".
- Inventory Kits → "Hạng mục tồn kho": "inventory category" (Inventory kit is "Bộ tồn kho"). Custom Reports → "Tùy chỉnh báo cáo":
  "customise the report".
- Typos: Actual balance → "Số dư thưc tế" ("thực"); Exact amount → "Số tiền chính các" ("chính xác"); Report Transformation → "Báo báo chuyển đổi";
  Exclude from copying or cloning → "Loại trừ khỏi sao chép hoặc sao chép"; Are you sure? → "Bạn có chắc chắn ?"; Port → "Cổng TCP/ IP".
- Broken strings: Intangible assets, accumulated amortization → "Khấu hao lũy kế tài sản vô hình," (trailing comma); New Inventory Unit Cost carries
  its own quotation marks; New Report Transformation starts with a line break; Inventory Value Summary → "Luân chuyển hàng tồn kho- giá trị".

Two English terms, one Vietnamese word
- Production Order, Production Orders, Purchase Order, Purchase Orders and Sales Order → all "Đơn đặt hàng" (Sales Orders → "Các đơn đặt hàng");
  New Production Order, New Purchase Order and New Sales Order → all "Đơn đặt hàng mới". Suggested for Production Order: "Lệnh sản xuất".
- Depreciation Entries and Amortization Entries → both "Mục nhập khấu hao"; both calculation worksheets → "Bảng tính toán khấu hao";
  Depreciation rate and Amortization rate → both "Tỷ lệ khấu hao".
- Qty on order and Qty to order → both "Số lượng đặt hàng". Qty owned → "SL hiện có" reads like Qty on hand → "SL tồn".

Inconsistent
- Receipts → "Phiếu thu" but New Receipt → "Biên nhận mới"; Payments → "Phiếu chi" but New Payment → "Thanh toán mới".
- Receipt Rules → "Quy tắc biên lai"; New Receipt Rule → "Quy tắc hóa đơn mới" ("invoice rule"); Payment Rules → "Quy định thanh toán";
  New Payment Rule → "Quy tắc thanh toán mới".
- Credit Note → "Giấy báo có" but New Credit Note → "Giấy ghi có mới", Custom credit note title → "Tiêu đề ghi chú tín dụng tùy chỉnh";
  New Debit Note → "Ghi nợ mới".
- Profit and Loss Statement → "Báo cáo thu nhập" but (Actual vs Budget) → "Báo cáo lợi nhuận và lỗ (Thực tế so với ngân sách)".
- Payslip → "Trả lương" ("pay wages"); Payslips → "Phiếu trả lương"; New Payslip → "Phiếu lương mới".
  Journal Entry → "Bút toán nhật ký" but Journal Entries → "Nhật ký ghi sổ".
- Division(s) → "Mục theo dõi" / "Các mục theo dõi" but Interdivisional loan → "Khoản vay giữa các bộ phận".
  Custom Fields → "Các dữ liệu tùy biến" but Number Custom Fields → "Số Trường Tùy Chỉnh".
- Inventory Items → "Hàng tồn kho" but Inventory Item → "Mục hàng tồn kho"; Inventory Locations → "Vị trí kho" but
  Inventory Location → "Vị trí tồn kho".
- Inventory Write-offs → "Ghi giảm hàng tồn kho" but New Write-off → "Xóa sổ mới". Disposed → "Đã loại bỏ" but
  Disposed fixed asset → "Tài sản cố định đã thanh lý".

Awkward
- Unit cost / Average cost / Acquisition cost → "Chi phí đơn vị" / "Chi phí trung bình" / "Chi phí mua sắm" (profession: "giá vốn", "nguyên giá");
  Total cost → "Tổng tiền" ("total money").
- Form Defaults → "Form mặc định": half English. Inactive → "Hủy kích hoạt" ("deactivate"); Clone → "Bản sao" ("a copy"); Delivered → "Giao hàng" ("deliver").

## Thai

Likely wrong
- Special Account(s) → "บัญชีออมเพื่อเกษียณอายุ" / "บัญชีออมเพื่อเกษียณอายุหลายอัน": "retirement savings account". "บัญชีพิเศษ".
- Expense Claim(s) → "ค่าจัดการค่าสินไหมทดแทน": an insurer's "claims handling expense". Also Expense Claims Summary → "สรุปค่าจัดการค่าสินไหมทดแทน",
  Expense Claim Payers → "ผู้จ่ายเงินค่าจัดการสินไหมทดแทน". The account Expense claims → "เบิกค่าใช้จ่าย" is right.
- Tabs → "จุดตั้งระยะ": the tab stops of a word processor. "แท็บ".
- Journal Entry → "รายการปกติของกิจการ": "ordinary items of the business". "รายการบันทึกบัญชี" (the tab is "บันทึกบัญชี").
- Lock Date → "วันที่ถูกกำหนด": "the date that was set". "วันที่ล็อก".
- Cost of sales → "ค่าใช้จ่ายในการขาย": selling expenses. "ต้นทุนขาย". Inventory - cost → "สินค้าคงคลัง - มูลค่า": "value", not cost.
- Billable Time → "วันที่เรียกเก็บเงิน": "billing date". Also Billable time - invoiced → "วันที่เรียกเก็บเงิน - แจ้งหนี้แล้ว",
  New Billable Time → "สร้างวันที่เรียกเก็บเงินใหม่". "เวลาที่เรียกเก็บเงินได้".
- Billable expenses → "ค่าใช้จ่ายในการเรียกเก็บเงิน": "the cost of billing". "ค่าใช้จ่ายที่เรียกเก็บได้".
- Received in → "ได้รับจาก": "received from", the opposite sense. "รับเข้าบัญชี".
- Order number → "จำนวนการสั่งซื้อ": "order quantity", and identical to Order Amount. Sales price → "ลดราคา": "discount". "ราคาขาย".
- History → "ประวัติศาสตร์": history as a school subject ("ประวัติ"). Administrator → "ผู้บริหาร": an executive ("ผู้ดูแลระบบ").
- Inventory Kits / Inventory kit → "ชุดอุปกรณ์ที่ใช้จัดการกับสินค้าคงคลัง": "equipment used to manage inventory". "ชุดสินค้า".
- Written-off → "การแก้ไขข้อผิดพลาดทางบัญชีแล้ว"; New Write-off → "การแก้ไขข้อผิดพลาดทางการบัญชีใหม่": "accounting error correction".
  Write-off → "การแก้ไขข้อผิดพลาดทางการบัญชีหรือตัดออก"; Inventory Write-offs → "การปรับปรุงสินค้าคงคลัง" ("adjustment"). "ตัดจำหน่าย".
- Contributions → "การบริจาค": donations (singular Contribution → "เงินสมทบ" is right). Funds contributed → "เงินสมทบ": the payroll word.
- Deduction → "รายจ่ายที่สามารถนำมาหักออกจากรายรับ": a tax-deductible expense. Gross pay → "รายจ่ายรวม": "total expenses". Net pay → "การจ่ายสุทธิ".
- Consideration received → "ได้รับการพิจารณา": "was considered". Disposed → "ทิ้งไปแล้ว": "thrown away".
  Realized investment gains (losses) → "กำไรทุนจากการลงทุน": drops "realized" and the losses.
- Batch Recode → "การเรียกคืนจำนวนมาก": "bulk recall". Find & recode → "ค้นหาและบันทึกใหม่": "find and save again".
- Receipt Rules → "กฎการรับรอง": "certification rules". Bank Rules → "กฎระเบียบของธนาคาร": "the bank's regulations". "กฎธนาคาร".
- Coming due → "ครบกำหนดชำระเงิน": already due. Days overdue → "วันที่เกินกำหนด": "overdue date". Issue date → "วันที่ส่งออกไป": "date sent out".
  Cleared balance → "ยอดคงเหลือที่ชำระแล้ว": "paid balance".
- By (due date) → "โดย": "by someone". Never → "ไม่เคย": "has never". Where → "ณ ที่"; Order by → "สั่งโดย" ("ordered by someone").
- Manual (valuation method) → "คู่มือ": a handbook. Weighted average cost → "ค่าใช้จ่ายเฉลี่ยถ่วงน้ำหนัก": "expense", not cost ("ต้นทุน").
- Theme → "หัวข้อ หรือ แนว": "topic or style", two alternatives in one label; New Theme → "เพิ่มหัวข้อใหม่". "ธีม".
- Import Business → "ธุรกิจนำเข้า": an import-trade business. "นำเข้าธุรกิจ". Investments → "ลงทุน": the verb "invest".
- Supplier Statements (Unpaid Invoices) → "คำชี้แจงจากผู้ผลิต (ใบแจ้งหนี้ที่ยังไม่ได้ชำระ)": "explanation from the manufacturer"; Supplier is "ผู้จัดจำหน่าย".
  Also Customer Statements (Unpaid Invoices) → "คำชี้แจงของลูกค้า (ใบแจ้งหนี้ที่ยังไม่ได้ชำระ)"; Customer Statement → "งบการเงินลูกค้า" ("financial statements").
- Vacuum → "สุญญากาศ"; Protocol → "พิธีสาร" (diplomatic); Alias → "ชื่อเล่น" (nickname); Impersonate → "แอบอ้างตัวเองว่าเป็น";
  Round decimals → "กลมทศนิยม"; Pass-through (100%) → "ผ่านทาง (100%)"; Reverse charged → "คิดค่าบริการย้อนกลับ": literal.
- Dictionary definitions as labels: Copy to clipboard → "คัดลอกไปยังเนื้อที่ในหน่วยความจำที่กันไว้เก็บข้อมูลชั่วคราว"; Port → "Port ของ TCP/IP ในการสื่อสาร";
  Download → "การบรรจุข้อมูลลงเครื่อง"; Forum → "ฟอรั่มหรือที่ประชุมหารือในอินเตอร์เน็ต"; Guides → "คำแนะนำหรือคู่มือ".
- Plurals marked with "หลายอัน" ("several pieces"): Inter Account Transfers → "การโอนเงินระหว่างบัญชีหลายอัน"; Goods Receipts → "ใบรับสินค้าหลายอัน";
  Folders → "แฟ้มหลายอัน"; Themes → "หัวข้อ หรือ แนวหลายอัน"; Bank Reconciliations → "การกระทบยอดเงินฝากธนาคารหลายอัน".
- Stray brackets and spacing: New Credit Note → "(สร้าง)ใบลดหนี้ใหม่"; Profit and Loss Statement (Actual vs Budget) → "งบกำไรขาดทุน('[งบตามจริงvsงบประมาณ)";
  Fixed assets, accumulated depreciation → "สินทรัพย์ถาวร,ค่าเสื่อมราคาสะสม". Spelling: Balanced / Unbalanced → "สมดุลย์" / "ไม่สมดุลย์" ("สมดุล").

Two English terms, one Thai word
- Depreciation Entries and Amortization Entries → both "รายการเสื่อมราคา"; Amortization rate → "อัตราการเสื่อมราคา" (yet Amortization → "ค่าตัดจำหน่าย").
- Inventory Items, Inventory Item and Inventory on hand (account) → all "สินค้าคงคลัง".
- Narration and Description → both "คำอธิบาย". Earnings and Income → both "รายได้". Email and Emails → both "อีเมล์".

Inconsistent
- Sales Invoice → "ใบกำกับสินค้า" but New Sales Invoice → "ใบแจ้งหนี้ใหม่"; reports use "ใบแจ้งหนี้การขาย" (Sales Invoice Totals by Customer).
- Credit Note → "ใบหักหนี้" but Credit Notes → "ใบลดหนี้". Payment → "การชำระหนี้" but Payments → "การชำระเงิน".
- Receipts → "ใบเสร็จรับเงิน"; New Receipt → "สร้างการรับเงิน"; Uncategorized Receipts → "ใบเสร็จที่ไม่ได้จัดหมวดหมู่".
- Payslip → "ใบรับเงินเดือน" but Payslips → "สลิปเงินเดือน". Control account → "บัญชีคุมยอด" but Control Accounts → "บัญชีควบคุม".
  Starting Balances → "ยอดยกมา" but New Starting Balance → "ยอดคงเหลือเริ่มต้นใหม่".
- Balance Sheet → "งบแสดงฐานะการเงิน" but Closing balance as per balance sheet → "ยอดคงเหลือปิดบัญชีตามงบดุล".
  Cash Flow Statement → "รายงานกระแสเงินสด" but Cash Flow Statement Groups → "กลุ่มของงบแสดงกระแสเงินสด".
- Equity → "ส่วนของเจ้าของ หรือ ส่วนทุน" (two alternatives) but Statement of Changes in Equity → "งบแสดงการเปลี่ยนแปลงส่วนของผู้ถือหุ้น".
- Custom Fields → "ช่องกรอกข้อมูลเพิ่มเติม" but Text Custom Fields → "ฟิลด์ที่กำหนดเองของข้อความ"; Classic Custom Fields → "ฟิลด์ที่กำหนดเองแบบคลาสิก".
- Footers → "ท้ายเอกสาร"; Footer → "ข้อความท้ายหน้า"; New Footer → "ส่วนท้ายใหม่". Line → "แถว" but Lines → "บรรทัด".
- Withholding tax → "ภาษีเงินได้หัก ณ ที่จ่าย"; payable → "ภาษีหัก ณ ที่จ่ายที่ต้องชำระ"; receivable → "ภาษีเงินได้หัก ณ ที่จ่าย ของลูกหนี้" ("of the debtor").

## Malay

Likely wrong
- Paid from → "Bayaran Terima Daripada": "payment received from", the opposite. "Dibayar daripada".
- Tax payable → "Cukai berbayar": "tax paid". "Cukai kena bayar".
- Custom income account → "Akaun perbelanjaan khas": says expense account, next to Custom expense account → "Akaun perbelanjaan khusus". "Akaun pendapatan khas".
- Cash & cash equivalents → "Baki & baki setara": "balance & equivalent balance". "Tunai & kesetaraan tunai".
- Folders / Folder / New Folder → "Fail" / "Fail" / "Fail Baru": means "file". "Folder".
- Coming due → "Tempoh berakhir": "period ended", the opposite sense. "Belum sampai tempoh".
- Net pay → "Jumlah Bayaran": "total payment". "Gaji bersih". Gross pay → "Bayaran kasar" ("Gaji kasar").
- Amount to pay → "Nilai dibayar": reads "value paid". "Amaun perlu dibayar".
- Reconciled → "Pelarasan": a noun, "adjustment" (Not reconciled is "Belum diselaraskan"). "Telah diselaraskan".
- Statement balance → "Penyata baki": word order reversed, "balance statement" ("Baki penyata"). Closing balance as per balance sheet →
  "Baki penutup mengikut penyata baki" repeats it; the balance sheet is "Kunci Kira-kira".
- Amortization Entries → "Penyusutan Kemasukan": garbled, "depreciation of admission". "Catatan Pelunasan".
- Intangible assets, accumulated amortization → "Aset Tak Berwujud, Penyusutan Tertumpu": depreciation, and "tertumpu" is "focused". "pelunasan terkumpul".
- Intangible assets - amortization → "Aset tidak ketara - penjeluaran": not a word ("pelunasan"). Amortization Calculation Worksheet →
  "Helaian Kerja Pengiraan Penyusutan": says depreciation.
- Intangible assets - loss on disposal → "Aset tidak ketara - kehilangan akibat pelupusan": "kehilangan" is losing something;
  Fixed assets - loss on disposal has the right "kerugian atas pelupusan".
- Inventory Write-offs → "Pembatalan Inventori": "inventory cancellation" (Write-off → "hapus kira" is right, but lower-case).
- Negative inventory clearing → "Penghapusan inventori negatif": "elimination"; clearing is "penjelasan" (as in Employee clearing account).
- Classic Custom Fields → "Padang Klasik Tersuai": "padang" is a grass field.
- Consideration received → "Pertimbangan diterima": consideration as deliberation ("Balasan diterima"). Narration → "Penceritaan": storytelling ("Keterangan").
- Realized investment gains (losses) → "Keuntungan modal pada pelaburan": drops "realized" and the losses.
- Rounding expense → "Penggenapan perbelanjaan": word order reversed, "rounding of expenses". Form Defaults → "Borang lalai": "default form".
- Aged Receivables / Aged Payables → "Penghutang Lama" / "Pemiutang Lama": "old debtors / creditors". "Pengumuran ...".
- Billable Time → "Masa Kerja Yang Dibayar" ("working time that is paid"); Billable Expenses → "Perbelanjaan Boleh Dibayar" ("payable"): not billable. "boleh dibil".
- General Ledger Summary → "Kesimpulan Lejar Am": "conclusion". Inventory Value Summary / Inventory Quantity Summary → "Pergerakan Nilai Inventori" /
  "Pergerakan Kuantiti Inventori": "movement".
- Vacuum → "Vakum"; Pass-through (100%) → "Laluan (100%)"; Groups to collapse → "Kumpulan untuk runtuh" (to fall down); Impersonate → "Menyamar sebagai" (dangling "as").
- Delete → "Hapus" and Remove Business → "Hapus Perniagaan": the same verb for two different actions; Removed Businesses → "Perniagaan yang Dihapuskan".
- Typos and stray marks: New Project → "Projeck Baru"; Also acts as goods receipt → "Juga bertindak sebagai resit barang." (full stop);
  Purchase Quotes → "Sebutharga Belian" (Sales Quotes → "Sebut Harga Jualan"); Username → "Katanama"; Currency → "Matawang"; Email → "Emel" but Emails → "E-mel".
  Left in English: Backup → "Backup"; Undo → "Undo".

Two English terms, one Malay word
- Earnings (payslip) and Retained earnings → both "Perdapatan terkumpul" (also misspelt: "Pendapatan"). Earnings should be "Pendapatan".
- Overdue → "Tamat Tempoh" and Expired → "Tamat tempoh". Days overdue has "Hari lewat tempoh". "Lewat tempoh".
- Drawings and Withdrawal → both "Pengeluaran", which also means production (Production Orders → "Pesanan Pengeluaran"). "Ambilan".

Inconsistent
- Depreciation → "Susutan Nilai"; Depreciation Entries → "Entri Penyusutan"; Depreciation Entry → "Kemasukan Susut Nilai"; New Depreciation Entry → "Catatan Susutan Nilai baru".
- Amortization → "Pelunasan" but Amortization Entry → "Kemasukan Amortisasi". Intangible Assets → "Aset Tak Ketara"; Intangible asset → "Aset tidak ketara";
  Intangible Asset Summary → "Ringkasan Harta Tidak Ketara".
- Bank Reconciliations → "Pelarasan Bank"; Bank Reconciliation → "Penyesuaian Bank"; Last Bank Reconciliation → "Penyelarasan Bank Terakhir".
- Billable time → "Masa boleh dibayar"; Billable time - invoiced → "Masa Boleh Dibayar - Difaktur"; Billable time - movement → "Masa boleh dikenakan bayaran - pergerakan";
  Billable expenses → "Perbelanjaan yang boleh ditagih"; Billable expense → "Perbelanjaan dapat ditaksir".
- Custom Fields → "Ruangan Khas"; Text Custom Fields → "Medan Teks Kustom"; Number Custom Fields → "Medan Tersuai Nombor".
  Custom Reports → "Laporan Khas" but New Custom Report → "Laporan Kustom Baru".
- Invoiced → "Telah diinvois"; Uninvoiced → "Tidak diinvoiskan"; Partially Invoiced → "Separuh Difakturkan" ("faktur" is Indonesian).
- Withholding tax → "Cukai pegangan"; payable → "Cukai ditahan yang perlu dibayar"; Withholding Tax Receipts → "Resit Cukai Tahanan".
  Tax Codes → "Kod Percukaian" but Tax Code → "Kod Cukai".
- Late Payment Fees (tab) → "Fi Lewat Bayar"; account → "Caj lewat bayar"; New Late Payment Fee → "Fi Bayaran Lewat Baru".
- Footers → "Pengaki"; Footer → "Nota Kaki" (footnote); New Footer → "Kaki Halaman Baru". Extensions → "Penyambungan" but Extension → "Pelanjutan".
- User Permissions → "Izin Pengguna" but New User Permissions → "Kebenaran Pengguna Baru". Attachments → "Lampiran" but New Attachment → "Kepilan Baru".
- Deductions → "Pemotongan" but Deduction → "Potongan". Contributions → "Sumbangan" (donations) but Contribution → "Caruman". Employees → "Pekerja" but Employee → "Kakitangan".

## Bengali

Likely wrong
- Balance Sheet → "আর্থিক বিবরণী": means "financial statement", and nearly the same as Financial Statements → "আর্থিক বিবৃতি". "ব্যালেন্স শিট" or "উদ্বৃত্তপত্র".
- Assets → "স্থায়ী সম্পদ বিবরণী": "fixed asset statement". "সম্পদ".
- Accrual basis → "অগ্রিম ভিত্তিক": "advance basis". "বকেয়া ভিত্তিক".
- Qty to receive → "প্রাপ্ত পরিমাণ": "quantity received", the opposite. "প্রাপ্য পরিমাণ".
- Amount to pay → "পরিশোধিত টাকা": "amount paid", the opposite. "পরিশোধযোগ্য পরিমাণ".
- Copy to clipboard → "ক্লিপবোর্ড থেকে অনুলিপি করুন": "copy from the clipboard". "ক্লিপবোর্ডে অনুলিপি করুন".
- Find & recode → "সন্ধান করুন এবং সংরক্ষন করুন": "find and save".
- Interdivisional loan → "ব্যাক্তিগত ঋণ": "personal loan", and misspelt. "আন্তঃবিভাগীয় ঋণ".
- Expense Claim Payers → "ব্যয় দাবিগুলির সংক্ষিপ্ত বিবরনী": "expense claims summary" (Expense Claims Summary is "খরচ দাবিগুলির সংক্ষিপ্ত বিবরণী").
- New Withholding Tax Receipt → "নতুন কর্তনকৃত কর দায়": "new withholding tax liability".
- Sales Quotes (tab) → "বিক্রয় মূল্য": "sales price", almost identical to Sales price → "বিক্রয় মুল্য". Sales Quote is "বিক্রয় উদ্ধৃতি",
  New Sales Quote → "বিক্রয়ের নতুন বাজারদর" ("new market rate of sales").
- Customer Portals → "নতুন গ্রাহক পোর্টাল"; Production Orders → "নতুন উৎপাদন নির্দেশ": the tab names say "New ...".
- Book value → "ক্রয়মুল্য": "purchase price", and misspelt. "বহি মূল্য".
- From / To → "প্রেরক" / "প্রাপক": sender / recipient, wrong for date ranges and inventory locations ("থেকে" / "পর্যন্ত").
- Coming due → "কারণে আসছে": "coming because of", nonsense. Overdue → "পরিশোধসময়াতীত": a coined word. "মেয়াদোত্তীর্ণ".
- Consideration received → "বিবেচনা গৃহীত": consideration as deliberation. "প্রাপ্ত মূল্য".
- Settlement amount → "বিবরণী পরিমাণ": "statement amount". "নিষ্পত্তির পরিমাণ".
- Due date → "নির্দিষ্ট তারিখ": "specified date". Days overdue → "দিন অতিবাহিত": "days elapsed". Delivery date → "প্রদানের তারিখ": "payment date".
- Form Defaults → "ডিফল্ট ফর্ম": "default form". Corrupt Database → "দুর্নীতিগ্রস্ত ডেটাবেস": corrupt in the bribery sense.
- Reorder point → "পুনর্বিন্যাস বিন্দু": "rearrangement point". "পুনরায় অর্ডারের সীমা".
- Inventory on hand → "সমাপনি মজুদ পণ্য": closing stock. Inventory - cost / Inventory - sales → "মালামাল ক্রয় মুল্য" / "মালামাল বিক্রয় মুল্য":
  purchase price / selling price.
- Disposed → "ধ্বংস": destroyed; wrong when the asset is sold. Fixed assets - loss on disposal → "স্থায়ী সম্পদ বিক্রয় জনিত ক্ষতি": "loss on sale".
- Realized investment gains (losses) → "বিনিয়োগে মূলধন লাভ": drops "realized" and the losses. Realized Currency Gains and Losses → "প্রাপ্ত মুদ্রার মুনাফা ও ক্ষতি"
  ("received currency"); Unrealized gains → "অবাস্তব লাভ" ("unreal").
- Payee → "পাওনাদার": creditor. Paid by → "প্রদত্ত" ("given"); Paid from → "থেকে অর্থ দেওয়া"; Received in → "প্রাপ্তি স্থল" ("place of receipt").
- Cleared → "পরিষ্কৃত" (cleaned); Actual balance → "প্রকৃত হিসাব" ("actual account"); Active → "কর্মক্ষম" (able to work); Rounding → "সমান করুন" ("make equal").
- Truncated: Inventory Value Summary → "ইনভেন্টরি মূল্যের"; Valid for → "বৈধ"; Copy to → "অনুলিপি"; Subgroup of → "সাব-গ্রুপ";
  For tax purposes, this is → "ট্যাক্স এর উদ্দেশ্য"; New Late Payment Fee → "নতুন পরিশোধের ফী" (drops "late"); Payslip Summary → "সংক্ষিপ্ত মাসিক বিবরনী" (drops "pay").
- Customer → "ক্রেতার নাম"; Supplier → "সরবরাহকারীর নাম": "customer's name" / "supplier's name". Address → "ঠিকানা:" with a colon.
- Spelling: Lock Date → "লাক ডেট"; Business → "ব্যাবসা"; Users → "ব্যাবহারকারী"; Rename → "পুনঃনামকরণ করুণ"; Capital Accounts → "মুলধন হিসাব"; Finished item → "ফিনিশড আইতেম";
  Qty owned → "পরিমান ওন্ড" (English "owned" in Bengali letters); Inter Account Transfers → "আন্তঃ হিসেবে স্থানান্তর সমুহ"; General Ledger Transactions → "জেনারেল লেজার লেনদে্ন";
  Issue date → "ইস্যু্র তারিখ"; Amortization → "এমোটাইজেশন"; Custom access → "কাস্টম এক্সেক্স"; New Attachment → "নতুন সুংযুক্তি"; Group by → "গ্রপ দ্বারা"; Backup → "ব্যাকাপ রাখুন";
  Retained earnings → "রিটেইন্ড আরনিং"; Exclude from copying or cloning carries its own quotation marks.

Two English terms, one Bengali word
- Qty on order and Order Amount → both "অর্ডারের পরিমাণ" (a quantity and a money value).
- New Expense Claim Payer and New Expense Claim → both "নতুন ব্যয় দাবি".
- Customer Portals and New Customer Portal → both "নতুন গ্রাহক পোর্টাল". Receipts and Receipt → both "প্রাপ্তি", yet New Receipt → "নতুন গ্রহণ".

Inconsistent
- Payments → "প্রদান" but Payment → "পরিশোধ". Customers → "গ্রাহকগণ" but Customer → "ক্রেতার নাম".
- Starting Balances → "প্রারম্ভিক হিসাব"; New Starting Balance → "নতুন শুরু ব্যালেন্স"; Opening balance → "প্রারম্ভিক ব্যালেন্স"; Closing balance → "সমাপনী জের".
- Payslips → "বেতন রসিদ"; Payslip → "মাসিক বেতন বিবরনী"; Payslip Items → "পে-স্লিপ আইটেম সমুহ".
- Bank Reconciliations → "ব্যাংক সমন্বয়" but Bank Reconciliation → "ব্যাংক পুনর্মিলন" (a reunion). Bank Rules → "ব্যাংক নীতি" but Edit Bank Rule → "ব্যাংক বিধি সম্পাদনা করুন".
- Goods Receipts → "মালামাল প্রাপ্তি"; Goods Receipt → "মালামাল সমুহ প্রাপ্তি"; Also acts as goods receipt → "এটি পণ্য গ্রহণ হিসাবেও কাজ করে".
- Expense Claims → "ব্যয় দাবী"; Expense Claim → "ব্যয় দাবি"; account Expense claims → "ব্যায় দাবি"; Expense Claims Summary → "খরচ দাবিগুলির সংক্ষিপ্ত বিবরণী".
- Custom Fields → "পরিবর্তনযোগ্য ক্ষেত্রসমূহ" ("changeable fields") but Custom theme → "কাস্টম থিম"; Themes → "ডিজাইন সমুহ". Footers → "ফুটার" but Footer → "পদটিকা" (footnote).
- Batch Create → "এক সাথে তৈরি করুন"; Batch Update → "অনেকগুলো এক সাথে আপডেট"; Bulk Update → "একসাথে আপডেট"; Batch Operations → "ব্যাচ অপারেশন".

Awkward
- Credit → "ক্রেডিট/ বকেয়া"; Equity → "মূলধন/তহবিল"; Trial Balance → "রেওয়ামিল/ট্রায়েল ব্যালেন্স"; General Ledger Summary → "খতিয়ান/লেজারের সারসংক্ষেপ":
  two alternatives with a slash in one label.

## Persian

Likely wrong
- Cleared balance → «سرمایه اولیه»: means "initial capital". «مانده قطعی‌شده». Cleared → «پاک شد»: "erased".
- Retained earnings → «درآمد های محقق شده»: "realised income". «سود انباشته».
- Accrual basis / Cash basis → «حسابهای غیر نقدی» / «حسابهای نقدی»: "non-cash accounts" / "cash accounts". «مبنای تعهدی» / «مبنای نقدی».
- Withholding tax → «مالیات»: identical to Tax. Receivable → «مالیات دریافتنی» (word lost); payable → «مالیات قابل پرداخت معاونت»
  (ends with "deputy", nonsense). «مالیات تکلیفی».
- Tax Transactions → «مذاکرات مالیاتی»: "tax negotiations". Tax Reconciliation → «مصالحه مالیاتی»: "tax compromise".
- Acquisition cost → «هزینه ا acquisition»: broken string, half English.
- Inventory Write-off → «ردیابی موجودی»: "inventory tracking" (the tab Inventory Write-offs is «کسر موجودی انبار»).
- New Recurring Sales Invoice → «برگشت فاکتور فروش جدید»: "return of a new sales invoice".
- Bulk Update → «به روز رسانی موجودی»: "inventory update".
- Create & add another → «ایجاد و افزودن شخص دیگر»: "create and add another person".
- Intangible Asset Summary → «خلاصه دارایی گمشده»: "lost asset summary".
- Billable Time / Billable expenses → «زمان قابل پرداخت» / «هزینه های قابل پرداخت»: "payable", not billable. «قابل صورت‌حساب».
- Bill of materials → «صورت حساب مواد»: "materials invoice". «فهرست مواد».
- Request for quotation → «درخواست برای نقل قول»: a quotation as a citation. «استعلام قیمت». Also New Recurring Sales Quote → «نقل قول فروش تکراری جدید».
- Payslip Items → «فیش های حقوقی»: means "payslips" (Payslips is «فیش حقوق»).
- Qty on hand → «تعداد دستی»: "manual count". Qty owned → «تعداد دارایی»: "asset count".
- Bank Reconciliations → «عدم مغایرت‌های بانکی» ("non-discrepancies"); Bank Reconciliation → «مصالحه بانک» ("compromise");
  New Bank Reconciliation → «اصلاح بانکی جدید» ("correction"). Reconciled → «تسویه شده»: "settled".
- Closing balance as per balance sheet / bank statement → «مانده پایان دوره برای هر ترازنامه» / «... برای هر صورت حساب بانک»: "as per" became "for each".
- Due date → «تاریخ بازپرداخت»: "repayment date". Balance due → «مانده معوق»: "overdue balance". Net / By (due date) → «خالص» / «توسط»: wrong sense.
- Aged Receivables / Aged Payables → «حسابهای دریافتنی معوق» / «حسابهای پرداختنی معوق»: overdue, not aged.
- Fixed assets - loss on disposal → «دارایی های ثابت - ضرر در دفع»; Date of disposal → «تاریخ دفع»: «دفع» is waste disposal. «واگذاری».
  Disposed → «مستغنی شده» ("made needless").
- General Ledger Transactions → «تراکنش های دفتر معین»: «دفتر معین» is the subsidiary ledger. «دفتر کل».
- Order Amount → «مقدار سفارش»: "order quantity", but it is a money value.
- Available credit / Credit limit → «بستانکاری موجود» / «حد بستانکاری»: credit as the credit side of an account. «اعتبار».
- Consideration received → «دریافت در نظر گرفته شده» ("receipt taken into account"); Realized Gain → «سود واقعی» ("real profit");
  Realized investment gains (losses) → «سود سرمایه از سرمایه گذاری ها» (drops "realized" and the losses).
- Statement balance → «مانده»: loses "statement". Find & recode → «جستجو و ثبت»: loses "recode". Negative inventory clearing → «تراز منفی موجودی»: loses "clearing".
- Forecast Profit & Loss Statement → «پیش بینی صورتحساب سود و زیان»: «صورتحساب» is an invoice.
  Customer Statements (Unpaid Invoices) → «بیانیه مشتری (فاکتورهای پرداخت نشده)»: «بیانیه» is a declaration.
- Vacuum → «خلاء»; Impersonate → «تقلید کردن» ("to imitate"); Pass-through (100%) → «گذرگاه (100%)»; Reverse charged → «شارژ معکوس»;
  Obscure Mode → «حالت مبهم»: literal. Test email settings → «تنظیمات ایمیل آزمایشی»: "trial email settings", not an action.
- Typos and broken strings: Starting Balances → «مانده های انتدای دوره» (ابتدای); Access Tokens → «توکن های دستریابی» (دسترسی);
  Purchases → «خرید های» (dangling plural suffix); Lock Date → «تاریخ قفل/بلوکه» and New Inventory Item → «موجودی کالا/اموال جدید» (two alternatives with a slash);
  invisible direction marks inside Assets, Batch Update and Production Orders.

Two English terms, one Persian word
- Inventory Item and Inventory on hand (account) → both «موجودی کالا».
- Depreciation Entries and Amortization Entries → both «ورودی های استهلاک»; both calculation worksheets → «برگه محاسبه استهلاک».
- Equity → «سرمایه»: the word for capital, as in Capital Accounts → «حساب‌های سرمایه». «حقوق مالکانه».

Inconsistent
- Journal Entry → «سند روزانه»; New Journal Entry → «سند روزنامه جدید»; Journal Entries → «ثبت های دفتر روزنامه».
- Credit Note → «یادداشت بستانکار»; Credit Notes → «یادداشت اعتبار»; New Credit Note → «یادداشت بستانکاری جدید»; Custom credit note title → «عنوان سفارشی اعلامیه اعتباری».
- Custom Fields → «زمینه های سفارشی»; Number Custom Fields → «زمینه های سفارشی شماره»; Text Custom Fields → «متن فیلدهای سفارشی»; Checkbox Custom Fields → «فیلدهای سفارشی چک باکس».
- Footers → «پابرگ ها»; Footer → «پانویس» (footnote); New Footer → «فوتر جدید».
- Currency → «پول رایج»; Currencies → «ارزها»; Base Currency → «واحد پول اصلی»; Foreign Currency → «ارز جانبی» ("side currency").
  Exchange rate → «نرخ مبادله» but New Exchange Rate → «ایجاد نرخ تبادل».
- Inventory Items → «موارد موجودی کالا»; Inventory - cost → «فهرست موجودی - هزینه»; Inventory kit → «بسته فهرست موجودی» ("inventory list").
  Inventory Location → «موقعیت موجودی» but Inventory Locations → «مکان های موجودی کالا».
- Expense Claims → «مطالبه هزینه ها»; Expense Claim Payers → «پرداخت کنندگان درخواست هزینه»; New Expense Claim Payer → «پرداخت کننده جدید ادعای هزینه».
- Batch Create / Delete / View → «ایجاد دسته» / «حذف دسته» / «مشاهده دسته» ("create a batch") but Batch Operations → «عملیات دسته‌ای», Batch Recode → «تغییر کد دسته‌ای».

## Urdu

Likely wrong
- Debit / Credit → «وصولی» / «ادائیگی»: "collection" / "payment", and Credit is identical to Payment → «ادائیگی». Manager itself has «ڈیبٹ نوٹ» / «کریڈٹ نوٹ».
- Default Inventory Location → «پہیہ تبدیلی کے لیے ہماری ویب ایپ اور 'مدیر ایپ ترتیب' میں صارف کی مالک خصوصیات کو ترتیب دیں»:
  an unrelated sentence about "our web app"; the wrong string.
- Interest received → «حرام کمائی»: "forbidden (sinful) earnings". «وصول شدہ سود».
- Retained earnings → «مقررہ آمدنی»: "fixed income". «محفوظ شدہ منافع».
- Less than → «کم سے کم»: "at least"; misleads in bank rule conditions. «سے کم».
- Balance Sheet → «تختہ میزان/آمدن اور خرچ کا گوشوار»: the second half means "income and expense statement" and is cut off.
- Uninvoiced → «بلا مقابلہ۔»: "unopposed", with a full stop. Invoiced → «رسید شدہ» but Partially Invoiced → «جزوی طور پر انوائس کیا گیا».
- Reports → «کھاتوں کی خبریں»: "news of the accounts". New Report → «نئی دستاویز»: "new document". «رپورٹس».
- Suspense → «نامعلوم»: "unknown". Currencies → «سکے»: "coins"; Foreign Currencies → «خارجی معیاری اکائیاں» ("foreign standard units").
- Paid from → «کس نے ادا کئے»: "who paid". Received in → «موصول ہوئے»: "received", loses the account.
- Written-off → «لکھا ہوا»: "written". Inventory Write-offs → «انوینٹری لکھیں»: "write inventory". New Write-off → «نیا اثاثہ کم کریں».
- Also acts as delivery note → «کسٹمر نوٹ کے طور پر بھی کام کرتا ہے»: says "customer note".
  Also acts as goods receipt → «بھی رسید مال کے طور پر کام کرتا ہے»: broken word order.
- Pending withdrawals → «معلق انسداد» ("prevention"); Pending withdrawal → «موجودہ نکسی»; Pending deposits → «زیر التوا ذخائر» ("reserves").
- Fixed assets - depreciation → «فکسڈ اثاثے - استحصال»: "exploitation". Fixed assets, accumulated depreciation → «قائم/فکسڈ اثاثے, مکمل فرسودگی»:
  "complete depreciation". Fixed assets, at cost → «جمود اثاثے، قیمت پر»: "stagnation assets".
- Intangible assets - amortization → «املاک اثاثہ»: "property asset". Intangible assets, accumulated amortization → «غیر مادی اثاثے - جمع شدہ قرضہ جات»:
  "accumulated loans". Intangible Asset → «غیر منقولہ اثاثہ»: "immovable asset".
- Consideration received → «موصولہ سوچ بچار»: "deliberation received". Book value → «اصل کاروباری سرمايہ/بک ویلیو»: first half is "original business capital".
- Realized investment gains (losses) → «سرمایہ کاری پر سرمایہ کی حاصل»: drops "realized" and the losses, and ends with a line break.
- Capital Account and Capital subaccounts → both «بڑے ذیلی اکاؤنٹ»: "big sub-accounts". Capital Accounts → «سرمايہ کھاتہ» (singular).
- Contributions → «حصص»: "shares". Payslip Items → «رسید تنخواہ»: "salary receipt". Drawings → «نکالنا»: the infinitive "to take out".
- Billable Expenses (setting) → «قابل ضمانت اخراجات»: "bailable expenses". The account is «قابل بل اخراجات».
- Purchase Quotes → «خریداری کے اقتباسات»: "excerpts". Purchase Quote → «خریداری کی قیمت»: "purchase price". Request for quotation → «اقتباس کے لئے درخواست».
- Production Orders → «پیداواری ترتیبات»: "production settings" (Settings → «ترتیبات»). Reorder point → «دوبارہ ترتیب دینے کا نقطہ»: "re-arranging point".
- Accrual basis / Cash basis → «اضافہ کاری لین دین» / «نقد لین دین»: "transactions", not "basis".
- Cost of sales → «فروخت کی مالیت»: "value of sales". Negative inventory clearing → «منفی انوینٹری کی صفائی»: "cleaning".
- Employee clearing account → «ملازم تبادلہ آمدن کھاتہ»; Expense Claim Payers → «دعویٰ ادا کرنے والے اخراجات» ("expenses that pay a claim");
  Taxable Sales per Customer → «گاہک فی سیلز ٹیکس» ("customer per sales tax"): unintelligible.
- Withholding Tax Receipts → «محفوظ کردہ ٹیکس کی رسیدیں»: "saved tax". Early payment discount → «ابتدائی ادائیگی کی چھوٹ»: "initial payment".
- Backup → «متبادل/بیک اپ» ("alternative"); Update → «تازہ کریں» ("refresh"); Port → «بندرگاہ» (seaport); Every → «ہر کوئی» ("everyone"); Alias → «الیاس» (a personal name).
- From / To → «منجانب» / «بجانب»: sender / addressee, wrong for dates and locations. Where → «کہاں…»: "at what place".
- Typos: «نقدی اور متبال نقدی» (متبادل); Accounting method → «کھاتون کے طریقہ کار»; Rounding expense → «رائڈنگ خرچ»; Minutes → «مینٹ»;
  Date of disposal → «تلفی/ڈسپوسل کی تایخ»; Login → «لاگن کریں»; Weighted average cost → «اوست کی اوسط لاگت»; «قابل بل کھرچ - لاگت»;
  Sales Orders → «فروخت کے احکامات/آڈڑز»; Delivery Notes → «یاداشت ترسیل/ڈیلیوڑی نوٹس»; New Sales Invoice → «نیا ‏فروخت رسيد/پل بنائيے» («پل» for «بل»).
- Stray characters: Equity → «سرمایہ‏» and Until → «جبتک‏» end with an invisible direction mark; Find & recode → «تلاش کریں اور دوبارہ کوڈ کریں۔»
  and Add non-inventory cost into production end with a full stop; Inventory Items → «اسٹاک اشیأء» (hamza).
- Grammar: New Payment → «نیا ادائیگی»; New Investment → «نیا سرمایہ کاری»; New Project → «نئی پروجیکٹ» (gender); Until further notice → «مزید اطلاع کے تک»;
  If paid within → «اگر اندر ادائیگی کی جائے»; Email Templates → «ای میل کے سانچوں»; New Inter Account Transfer → «کھاتوں کے درمیان منتقلی» (no "New").
- Two alternatives with a slash in one label: Customers → «گاہک/خریدار»; Suppliers → «سپلائر/فراہم کنندہ»; Code → «ضابطہ/کوڈ»; Edit → «ترمیم / تبدیلی»;
  Item → «چیز/شے»; Payee → «وصول کنندہ / لینے والا»; Tax payable → «ٹیکس/محصول واجب الادا»; Statement → «گوشوارہ/سٹیٹمنٹ».

Two English terms, one Urdu word
- Sales Invoice → «رسید فروخت», Purchase Invoice → «رسید خریداری», Invoice → «رسید/بل» and Receipt → «رسید»: invoice and receipt share one word.
  Receipts → «رسیدیں/بل» adds "bill". Suggested for invoice: «انوائس».
- Custom Field → «مرضی کا شعبہ/فیلڈ» and Division → «شعبہ»: «شعبہ» for two things.
- Qty on hand → «دستیاب تعداد» and Qty available → «دستیاب مقدار»: both "available quantity". Market price → «بازار کی قیمت» and Market value → «بازاری قیمت».

Inconsistent
- Fixed Assets → «قائم اثاثہ جات»; Fixed asset → «جمودات مستقلہ»; Fixed Asset → «فکسڈ /قائم اثاثے».
- Depreciation → «فرسودگی/گھٹاؤ»; Depreciation rate → «مالیت کمی کی شرح»; Depreciation Entries → «زوال کی اندراجات»;
  Amortization Entries → «مالیت کی کمی کی اندراجات»; Amortization rate → «قسط بندی کی شرح» ("instalment rate").
- Bank Reconciliation → «بنک مصالحت/ریکونسیلیشن»; Bank Reconciliations → «بینک میلان»; Tax Reconciliation → «ٹیکس مصالحتی».
- Tax Code → «محصول ضابطہ/ٹیکس کوڈ» but Tax Codes → «ضابطہ محصول». Theme → «موضوع» ("topic") but Themes → «تھیمز». Footer → «فوٹر» but Footers → «فٹرز».
- Late Payment Fees (tab) → «دیر سے ادائیگی کی فیس» but account → «تاخیر ادائیگی جرمانہ». Billable Time → «قابل بل وقت» but Billable time → «بل کے قابل وقت».

## Swedish

Likely wrong
- Net (due date option) → "Add": an English word from another label; the option reads "Add 30 days". Suggested: "Netto".
- Statement balance → "Balansräkning": means "balance sheet", identical to Balance Sheet. Suggested: "Saldo enligt kontoutdrag".
- Multiple rates → "Flera räntor": "several interest rates". Suggested: "Flera skattesatser".
- Inventory Location (field) → "Ospecificerad plats": means "unspecified location". Suggested: "Lagerplats".
- Manual (valuation method) → "Handbok": a handbook. Suggested: "Manuell".
- Depreciation Entry → "Avgångspostering"; Depreciation rate → "Avgångstakt": "avgång" is departure. Suggested: "Avskrivningspost", "Avskrivningssats".
- Depreciation Calculation Worksheet → "Avgiftsberäknings Arbetsblad": "avgift" is a fee; split compound. Suggested: "Kalkylblad för avskrivningar".
- Intangible assets - loss on disposal → "Immateriella tillgångar - förlust vid avskrivning": "loss on depreciation". Fixed assets use "förlust vid avyttring".
- Amortization → "Amortering"; Amortization Calculation Worksheet → "Amorteringsberäkningsarbetsblad": "amortering" is loan repayment; intangibles are written down with "avskrivning".
- Receipt / Receipts / New Receipt → "Kvitto" / "Kvitton" / "Nytt kvitto": a paper slip, not money received. Suggested: "Inbetalning". Also Receipts & Payments Summary → "Kvitto- och betalningssummering".
- Add → "Addera": arithmetic addition. Suggested: "Lägg till" (used in Add line → "Lägg till rad").
- Cleared balance → "Rensad saldo": "cleaned balance", wrong gender. Suggested: "Avstämt saldo". Cleared → "Klar" ("done") is vague.
- Exact amount → "Exakt antal": "exact quantity". Suggested: "Exakt belopp".
- Suspense → "Avräkningskonto": a clearing account, and it collides with Employee clearing account → "Medarbetares avräkningskonto". Suggested: "Observationskonto".
- Accrual basis → "Periodiserad rapport": "accrued report", not a method (Cash basis → "Kontantmetoden"). Suggested: "Faktureringsmetoden" or "Bokföringsmässiga grunder".
- Customer Statements (Unpaid Invoices) → "Kunduttalanden (Obetalda fakturor)"; Supplier Statements (Transactions) → "Leverantörsuttalanden (Transaktioner)": "uttalande" is a spoken statement. Suggested: "Kontoutdrag".
- Statement of Changes in Equity → "Kontoutdrag, förändringar eget kapital": "kontoutdrag" is an account statement. Suggested: "Förändringar i eget kapital".
- Aged Receivables / Aged Payables → "Förfallna fordringar" / "Förfallna skulder": overdue, not aged. Suggested: "Åldersfördelade kundfordringar / leverantörsskulder".
- Financial Statements → "Bokslut": the year-end closing. Suggested: "Finansiella rapporter".
- Footers → "Fotnoter": footnotes (Footer → "Sidfot" is right). Suggested: "Sidfötter".
- Funds contributed → "Bidragande Fonder": "contributing funds". Suggested: "Insatt kapital".
- Printing and stationery → "Reklamtryck och PR": "advertising print and PR".
- Pass-through (100%) → "Genomgång (100%)": a walk-through or review.
- Contribution / Contributions → "Bidrag": a grant. Suggested: "Arbetsgivaravgifter". Payslip Items → "Lönespecifikationsartiklar" (usual: "Lönearter").
- Realized Currency Gains and Losses → "Realisera valutavinster och -förluster"; Adjusted closing balance as per bank statement → "Justera slutbalans enligt bankutdrag": imperative verbs instead of participles. Realized Gain → "Förverkligad vinst" (usual: "Realiserad").
- Realized investment gains (losses) → "Kapitalvinster på investeringar": drops "realized" and "(losses)".
- Inventory Automatic Revaluation → "Inventar Automatisk Omvärdering": "inventar" is fixtures and fittings; should be "Lager".
- Impersonate → "Föreställa sig vara" ("imagine being"); Vacuum → "Vakuum"; Login (button) → "Inloggning" (noun); Where → "Var…".
- Rate → "Taxa": a tariff. Line number / Lines / Line description → "Linjenummer" / "Linjer" / "Linje beskrivning": "linje" is a drawn line or a bus route; rows are "Rad".
- Last Bank Reconciliation → "Sista Bankavstämning" ("final"; should be "Senaste"). Next issue date → "Nästa utskick" ("next mailing").
- Tax Audit → "Momsöversikt" ("VAT overview"); Motor vehicle expenses → "Personbilskostnader" (passenger cars only); Negative inventory clearing → "Negativ lageravveckling" ("stock liquidation").
- Obscure Mode → "Oklar Läge": "unclear mode", wrong gender.
- Tax payable → "Moms ing/utg" (abbreviated "input/output VAT"); Cash & cash equivalents → "Kontantkonto och motsvarande" (usual: "Likvida medel"); Inventory on hand → "Lagersaldo" (usual for the account: "Varulager"); Freight-in → "Frakt-in (FOB)".
- Unit price → "ápris": wrong accent and lower case. Suggested: "À-pris" or "Styckpris".

Two English terms, one Swedish word
- Statement balance and Balance Sheet → both "Balansräkning".
- Capital Account and Capital Accounts → both "Kapitalkonto". Fixed asset (field) and Fixed Assets → both "Anläggningstillgångar".
- Emails and Email → both "E-post". Contribution and Contributions → both "Bidrag".

Inconsistent
- Inventory Item → "Lagervara" but Inventory Items → "Lagerartiklar".
- Sales Order → "Försäljningsorder" but Sales Orders → "Kundorder".
- Payslip → "Lönebesked"; Payslips → "Lönespecifikationer"; Payslip Summary → "Lönespec.-sammanfattning".
- Employee → "Medarbetare" but Employee Summary → "Sammanfattning Anställda".
- Purchase Quotes → "Inköps Offert" (split, singular) but Purchase Quote → "Inköpserbjudande".
- Sales Invoice → "Faktura"; Recurring Sales Invoice → "Återkommande säljfaktura"; Custom sales invoice title → "Anpassad försäljningsfakturatitel".
- Sales Invoice Totals by Customer → "Totalbelopp för försäljningsfakturor per kund"; by Custom Field → "Totalsummor för ..."; by Item → "Fakturabelopp per artikel".
- Delivery Note → "Följesedel" but Also acts as delivery note → "Fungerar även som leveranssedel".
- Customer Statement → "Kundrapport"; Customer Statements → "Kontoutdrag, kunder"; Supplier Statements → "Leverantörssammanställning".
- Qty → "Kvantitet"; Qty on hand → "Antal på lager"; Qty available → "Tillgänglig mängd". Qty to be available → "Mängd att vara tillgänglig" is word for word.
- Pending → "Pågående" ("ongoing"); Pending withdrawal → "Väntande uttag"; Pending deposit → "Avvaktande insättning".
- Tax → "Moms", but Amounts are tax exclusive → "Beloppen är exklusive skatt" next to Amounts are tax inclusive → "Summan är inklusive moms"; Tax on Sales → "Försäljningsskatt" next to Tax on Purchases → "Moms på inköp".
- At cost: Fixed assets → "till kostpris"; Intangible assets → "till kostnad"; Investments → "till anskaffningskostnad". Usual: "anskaffningsvärde". Acquisition cost → "Förvärvskostnad"; Book value → "Bokföringsvärde" (usual: "Bokfört värde").
- Billable expenses → "Faktureringsbara kostnader" but Billable expenses - cost → "Fakturerbara utgifter - kostnad" and Billable time → "Fakturerbar tid". Billable time - movement → "Fakturerbar tid - förflyttning" ("relocation").
- Depreciation Entries → "Avskrivningsposter" but Amortization Entries → "Avskrivningsposteringar".
- Starting Balances → "Ingångssaldon" but New Starting Balance → "Ny startbalans". Divisions → "Avdelningar" but New Division → "Ny division".
- Profit and Loss Statement → "Resultaträkning"; (Actual vs Budget) → "Vinst- och förlusträkning (Aktuell vs budgeterat)"; Forecast Profit & Loss Statement → "Prognos för vinst- och förlustredovisning".
- Cash basis → "Kontantmetoden" but Show balances on cash basis → "Visa saldon på kassabasis". Cash Flow Statement → "Kassaflödesanalys" but Cash Flow Statement Group → "Kassaflödesrapportgrupp". Operating activities → "Driftsaktiviteter" (standard: "Löpande verksamhet").
- Batch Operations → "Satsoperationer"; Batch Create → "Batch-skapa"; Batch Update → "Batch-uppdat" (cut off); Batch View → "Batchvy"; Batch Recode → "Batch omkodning".
- Number Custom Fields → "Siffran Anpassade Fält"; Date Custom Fields → "Datum Anpassade Fält"; Text Custom Fields → "Textanpassade fält"; Checkbox Custom Fields → "Kryssrutor för anpassade fält".
- Full access → "Full tillgång" but Custom access → "Anpassad åtkomst". User Permissions → "Användarbehörigheter" but New User Permissions → "Nya Användarrättigheter". Advanced Queries → "Avancerade Frågor" but New Advanced Query → "Ny Avancerad Sökning".
- Delivered → "Levererat" but Invoiced → "Fakturerad". Printed documents → "tryckta dokument" in one label, "utskrivna dokument" in others.

Typos and corrupted strings
- Wrong gender: New Inventory Unit Cost → "Nytt lagerenhetskostnad"; New Investment Market Price → "Ny investeringsmarknadspris"; New Withholding Tax Receipt → "Ny Kvitto på Källskatt".
- Disposed intangible asset → "Avyttrad imateriell tillgång" (immateriell); Intangible Asset Summary → "Immateriell tillgångöversikt".
- Split compounds: Receipt Rules → "Kvitto Regler"; Receipt Rule → "Kvitto Regel"; Division Exception Report → "Avdelnings undantagsrapport".
- Balance Sheet Accounts → "Balansräkningar": "balance sheets"; should be "Balanskonton".
- Hide item name on printed documents → "Dölj artikelnamn på utskrivna dokument": ends with a stray line break.
- English-style capitals: "Ny Betalning", "Nytt Kontrollkonto", "Ny Grupp", "Utländska Valutor", "Föråldrade Funktioner", "Datum & Nummerformat", "Rapport Transformationer".

## Czech

Likely wrong
- Debit Notes → "Dluhopisy": means "bonds". Suggested: "Vrubopisy".
- Debit Note → "Dobropis": identical to Credit Note → "Dobropis". Suggested: "Vrubopis". New Debit Note → "Nový debetní doklad" is a third wording.
- Corrupt Database → "Neporušená databáze": means "intact database", the opposite. Suggested: "Poškozená databáze".
- Debit → "Dluh": means "debt"; Credit → "Kredit". The accounting terms are "Má dáti" / "Dal".
- Restore Business → "Obnovit podnikání": "resume doing business". Suggested: "Obnovit firmu".
- Intangible assets, at cost → "Neviditelná aktiva, nákupní cena"; Intangible assets, accumulated amortization → "Neviditelná aktiva, akumulovaná amortizace"; Intangible assets - amortization → "Neviditelný majetek - amortizace"; Intangible assets - loss on disposal → "Nejmateriální aktiva - ztráta při odpisu": "invisible assets", a made-up word "nejmateriální", and "loss on write-off". Suggested: "Nehmotný majetek" throughout, "ztráta z vyřazení".
- Batch Recode → "Hromadné překládání": "bulk translating". Suggested: "Dávkové přeúčtování".
- Withholding Tax Receipts → "Příjmy z srážkové daně": reads "income from withholding tax" and is ungrammatical ("ze"). Suggested: "Potvrzení o srážkové dani". The singular is "Přijímací doklad o srážkové dani".
- Goods Receipts → "Příjmové doklady": cash receipt vouchers. Suggested: "Příjemky" (Goods Receipt → "Příjem zboží"; Also acts as goods receipt → "Slouží také jako příjemka").
- Reports → "Zprávy": news or messages. Suggested: "Sestavy". Division Exception Report → "Výjimečná zpráva o divizi" ("exceptional report"); suggested: "Sestava výjimek divizí".
- Net (due date option) → "Čistý": the "net of deductions" sense; the option reads "Čistý 30 dny". days → "dny" should be "dní" after a number of five or more.
- Funds contributed → "Příspěvky na fondy": "contributions to funds". Suggested: "Vložené prostředky".
- Realized investment gains (losses) → "Kapitálové zisky z investic": drops "realized" and "(losses)".
- Manual (valuation method) → "Manuál": a handbook. Suggested: "Ručně".
- Impersonate → "Předstírat" ("pretend"); Undo → "Zpět" ("back"); Vacuum → "Vakuum".
- Inventory - sales / Inventory - cost → "Inventář - prodej" / "Inventář - náklady": "inventář" is fixtures and fittings. Should be "Zásoby".
- Interdivisional loan → "Mezioddělový úvěr": "inter-departmental", while Division → "Divize". Suggested: "Mezidivizní půjčka".
- Tax Reconciliation → "Daňové vyúčtování": a tax settlement. Suggested: "Odsouhlasení daně".
- Qty to be available → "Množství k dispozici": same meaning as Qty available → "Dostupné množství".
- Unit cost → "Jednotková cena": reads as unit price (Unit price → "Cena za jednotku"). Suggested: "Jednotkové náklady".
- To (email recipient, destination) → "Do"; From → "Od"; Paid by → "Zaplaceno od"; Received in → "Přijato v": wrong prepositions for these uses.
- Name → "Jméno": a person's name; accounts, items and businesses need "Název".

Two English terms, one Czech word
- Receipts, Income and Earnings → all "Příjmy". Suggested for Income: "Výnosy".
- Accounts payable and Liabilities → both "Závazky".
- Payslips and Payslip → both "Výplatní páska" (the tab is singular).
- Debit Note and Credit Note → both "Dobropis" (see above).

Wrong language and typos
- Slovak: New Expense Claim Payer → "Nový platič nákladov"; Withholding tax receivable → "Pohledávka zrážkové daně" (srážkové); Themes → "Témy" (Témata).
- Uncategorized → "Nerazřazeno" (Nezařazeno). Lock accounting periods → "Zamknout účetní obdoby" (období).
- Inventory Transfers → "Převody Zásob" and Inventory Write-offs → "Odpis Zásob": both end with a stray line break.
- Exclude from copying or cloning → "Vyloučit z kopírování nebo klonování.": stray full stop.
- Grammar: Automatic reference → "Automatické odkaz"; New Total → "Nový Celkem"; Fixed total → "Pevný celkový"; Out of balance → "Mimo rovnováhy"; Role → "Roli"; Payslip Summary → "Přehled výplatních pásků"; For tax purposes, this is → "Z daňových důvodů, to je"; On the same date → "Ve stejném datu".
- Are you sure? → "Jsi si jistý?": informal and masculine. Imperatives as checkbox labels: Hide total amount → "Skryj celkovou částku"; Add non-inventory cost into production → "Přidejte neskladové náklady do výroby".
- English-style Title Case in many labels: "Zkušební Bilance", "Prodejní Příkaz", "Mimoskladová Položka", "Nová Sada Skladu".

Non-standard accounting terms
- Retained earnings → "Zadržený zisk" (usual: "Nerozdělený zisk"). Trial Balance → "Zkušební Bilance" (usual: "Obratová předvaha").
- Accumulated depreciation → "Nahromaděné odpisy" (usual: "Oprávky"). Acquisition cost → "Náklady na pořízení" (usual: "Pořizovací cena"). Depreciation rate → "Míra odpisu" (usual: "Odpisová sazba").
- Disposed → "Likvidován"; Fixed assets - loss on disposal → "... ztráta z likvidace": the usual word is "vyřazení".
- Deductions → "Odečty" (usual: "Srážky"). Gross pay → "Brutto plat" (usual: "Hrubá mzda").
- Reverse charged → "Obrácené zdanění" (usual: "Přenesená daňová povinnost"). Credit limit → "Kreditní limit" (usual: "Úvěrový limit").
- Foreign exchange gains (losses) → "Zisky (ztráty) z měnových kurzů" (usual: "Kurzové zisky (ztráty)").
- Bill of materials → "Seznam materiálů" (usual: "Kusovník"). First in, first out → "První dovnitř, první ven" (word for word).
- Cleared → "Vyřízeno" ("dealt with"). Employee clearing account → "Účet pro vyrovnání zaměstnanců". Pass-through (100%) → "Průchod (100%)". Cost of sales → "Náklady na prodej" ("selling costs").

Inconsistent
- Bank Reconciliation → "Bankovní vyúčtování" but Bank Reconciliations → "Bankovní vyrovnání"; neither is the usual "odsouhlasení". Reconciled → "Urovnáno" but Not reconciled → "Nesečteno" ("not added up").
- Reports → "Zprávy"; New Report → "Nový Report"; New Custom Report → "Nový vlastní výkaz"; Custom Reports → "Vlastní zprávy".
- Journal Entry → "Účetní zápis"; Journal Entries → "Účetní záznamy"; New Journal Entry → "Nový záznam do deníku".
- Businesses → "Podniky"; Add Business → "Přidat firmu"; Remove Business → "Odstranit podnik".
- Expense Claim → "Nárok na náklady"; Expense Claims → "Nároky na výdaje"; Expense Claims Summary → "Přehled nákladových požadavků"; Expense Claim Payers → "Platitelé nákladů".
- Sales Order → "Prodejní Příkaz" but Sales Orders → "Prodejní objednávky". Sales Quote → "Prodejní nabídka" but New Sales Quote → "Nová obchodní nabídka". New Credit Note → "Nová dobropisná poznámka".
- Inventory kit → "Skladový set"; Inventory Kits → "Skladové sady"; New Inventory Kit → "Nová Sada Skladu".
- Inventory Location → "Skladová poloha"; Inventory Locations → "Místa skladování"; New Inventory Location → "Nová poloha inventáře".
- Non-inventory Item → "Mimoskladová Položka" but Non-inventory Items → "Mimo skladové položky".
- Aged Receivables → "Stárnoucí pohledávky" ("ageing receivables") but Aged Payables → "Stáří závazků".
- Late Payment Fees (tab) → "Poplatky za prodlení platby" but account → "Poplatky za pozdní platbu".
- Advanced Query → "Rozšířený dotaz" but New Advanced Query → "Nový pokročilý dotaz". Payslip → "Výplatní páska" but New Payslip → "Nový výplatní lístek".
- Desktop Edition → "Desktopová verze"; Server Edition → "Verze serveru"; Cloud Edition → "Cloudová edice".

## Romanian

Likely wrong
- Account (line and field label) → "Cont Bancar": means "bank account", but the field is any ledger account. Suggested: "Cont".
- Inventory Write-offs / Inventory Write-off → "Vânzări stocuri" / "Vânzare stoc": "stock sales". New Write-off → "Anulare/ștergere nouă"; Write-off → "Ștergere" ("deletion").
- Employee clearing account → "Cont bancar angajat": "employee bank account".
- From / To → "Expeditor" / "Destinatar": sender / recipient. Right on the email screen only; wrong for report date ranges and transfer locations.
- Statement balance → "Bilanțul contabil": means "balance sheet", the same phrase as Balance Sheet. Suggested: "Soldul extrasului".
- Lock Date → "Dată fixă": "fixed date". Suggested: "Dată de blocare".
- Accrual basis → "Raport bazat pe provizioane": "report based on provisions". Cash basis → "Raport bazat pe incasări și cheltuieli" (încasări).
- Billable Time → "Perioada de facturare"; Billable time → "Perioada facturare"; Billable time - invoiced → "Perioadă de facturare - facturat": means "billing period", in three spellings.
- Expense Claims (tab) → "Creante cheltuieli": "receivables", and missing a diacritic (creanțe).
- Rate (tax) → "Marja": "margin". Multiple rates → "Rate multiple": reads as "multiple instalments".
- Paid from → "Achitat de": means "paid by", clashing with Paid by → "Plătit de".
- Cleared → "Achitat": "paid". Cleared balance → "Soldul compensat" ("offset balance").
- Exact amount → "Cantitate exactă": "exact quantity".
- Tax Audit → "Taxa audit": "audit fee". Tax Reconciliation → "Compensare taxe": "offsetting of taxes".
- By (due date option) → "De": meaningless here. Suggested: "Până la".
- Summary (tab) → "Total": same as Total → "Total". Suggested: "Sumar".
- Business Details → "Adresa firmei": "company address". Form Defaults → "Formularul implicit": "the default form".
- Tax payable → "TVA de plată"; Amounts are tax inclusive → "Sumele includ TVA": narrows tax to VAT, while Tax Code → "Cod taxă" and Amounts are tax exclusive → "Suma este fără taxe".
- First in, first out → "Primul venit, primul servit": the queueing phrase "first come, first served". Freight-in → "Cost livrare inclus": "delivery cost included".
- Disposed → "Dispus": not a Romanian accounting word. Disposed fixed asset → "Mijloc fix vândut"; Date of disposal → "Data vânzării"; Fixed assets - loss on disposal → "Mijloace fixe - pierdere din vânzare": disposal is wider than sale.
- Also acts as goods receipt → "Acționează și ca o chitanță de marfă": "chitanță" is a money receipt (Goods Receipt → "Recipisă bunuri").
- Groups to collapse → "Grupuri de prăbușit": "groups to crash down". Pass-through (100%) → "Trecere (100%)".
- Aged Payables → "Plăți furnizori restante" ("overdue supplier payments"); Aged Receivables → "Creanțe neîncasate" ("uncollected receivables").
- Sales Invoice Totals by Customer → "Totalul facturilor de vânzare de către client": "de către" marks the agent, so it reads "by the customer's doing".
- Realized investment gains (losses) → "Câștiguri de capital din investiții": drops "realized" and "(losses)".
- Pending deposits → "Depozite în așteptare": "depozit" is a term deposit. Bank charges → "Taxe bancare" (usual: "Comisioane bancare").
- Vacuum → "Vacuum = Vid": a translator's note left in the label. Impersonate → "Impersona" (not a Romanian word). Undo → "Anulează acțiunea anterioară".
- Deductions → "Deduceri" (payroll term: "Rețineri"). Gross pay / Net pay → "Plată brută" / "Plată netă".
- Depreciation Entries → "Intrări de depreciere"; Depreciation rate → "Rata de depreciere"; Depreciation Calculation Worksheet → "Borderou de calcul al deprecierii", while Depreciation → "Amortizare".

Two English terms, one Romanian word
- Narration and Description → both "Descriere".
- Sales Invoice and Invoice → both "Factură".
- Qty on hand → "Stoc disponibil" and Qty available → "Cantitate disponibilă": both read "available". Qty to be available → "Cantitatea care trebuie să fie disponibilă" ("the quantity that must be available").

Typos and corrupted strings
- Suspense → "Cont pentru sume tranzitori" (tranzitorii); Fixed Assets → "Mjloace fixe"; Inventory Kits → "Kit-uri de stocur"; Valuation method → "Metod de evaluare"; Accepted → "Aceptat"; Create New Business → "Crează companie nouă" (Creează).
- Missing diacritics: Inventory on hand → "Inventar pe mana" (also word for word); Trial Balance → "Balanta de incercare"; Payslips → "Fluturasi de salariu"; Reference → "Număr referintă"; Overdue → "Scadenta depașită"; Market price → "Pretul pietei"; Sales Quote → "Ofertă pret"; Realized Gain → "Castig Realizat"; Next → "Urmatorul"; Email Settings → "Setari e-mail"; Journal Entry → "Înregistrare in jurnal"; Copy to clipboard → "Copiat in clipboard"; Every day → "In fiecare zi"; Growth → "Crestere"; Exclude zero balances → "Excludeti solduri zero"; Early payment discount → "Discount plată in avans".
- Cedilla letters instead of comma-below: Balance Sheet → "Bilanţul contabil"; Opening balance → "Sold iniţial"; Delete → "Ştergere".
- Net profit (loss) → "Profit (pierdere) net (ă)": stray space. Revised profit → "„Profit revizuit”": quotation marks inside the label. Inventory Quantity Summary → "Rulaj cantitativ  stocuri": double space.
- New Investment Market Price → "Noua preț de piață a investiției": wrong gender.

Inconsistent
- Businesses → "Companii"; Business → "Afacere"; Restore Business → "Restaurați afacerea"; Add Business → "Adaugă Companie".
- Fixed assets, at cost → "Active fixe, la cost" but Fixed assets, accumulated depreciation → "Mijloace fixe, amortizare cumulată"; Fixed asset → "Activ fix" but Fixed Asset → "Mijloc fix".
- Intangible Assets → "Active intangibile" but Intangible assets, at cost → "Active imateriale, la cost".
- Inventory Items → "Stocuri"; Inventory Item → "Articol de stoc"; New Inventory Item → "Obiect de stoc nou"; Inventory Transfers → "Transferuri inventar"; Inventory Locations → "Locațiile inventarului". Inventory Kits → "Kit-uri ..." but Inventory kit → "Pachet stoc".
- Bank Reconciliations → "Verificare bancară"; Bank Reconciliation → "Compensare cont bancar"; Last Bank Reconciliation → "Ultima reconciliere bancară". Reconciled → "Compensat" but Not reconciled → "Nu s-a reconciliat".
- Receipts → "Chitanțe"; Receipt Rules → "Reguli de primire"; New Receipt Rule → "Noua Regulă de Chitanță".
- Expense Claims → "Creante cheltuieli"; Expense Claim → "Solicitare cheltuială"; Expense Claims Summary → "Sumar cheltuieli taxate"; Expense Claim Payers → "Plătitori cheltuieli".
- General Ledger Summary → "Sumarul registrului de tranzacții" but General Ledger Transactions → "Registru general tranzacții".
- Sales Invoices → "Facturi vânzări"; Sales Invoice → "Factură"; New Sales Invoice → "Factură nouă". Sales Order → "Comandă de vânzare"; Sales Orders → "Comenzi clienți"; New Sales Order → "Comandă nouă client".
- Purchase Order → "Comandă achiziție"; Purchase Orders → "Comenzi"; New Purchase Order → "Comandă cumpărare nouă". Purchase Quote → "Notă achiziții" but Purchase Quotes → "Cotații de Achiziție". Purchase Invoice → "Factură de achiziții" but New Purchase Invoice → "Factură cumpărare nouă".
- Division → "Diviziune"; Divisions → "Divizii"; New Division → "Noua divizie".
- Custom Fields → "Spații customizate" ("customized spaces"); Custom Reports → "Rapoarte customizate" but New Custom Report → "Raport Personalizat Nou"; Custom title → "Titlu Customizat".
- Footers → "Subsoluri"; Footer → "Notă subsol"; New Footer → "Picior de pagină nou". Forecasts → "Previziuni" but New Forecast → "Noua prognoză".
- Withholding tax → "Impozit cu reținere la sursă"; Withholding tax payable → "Taxă reținută de plată"; Withholding tax receipt → "Chitanță de reținere la sursă"; New Withholding Tax Receipt → "Noua chitanță de reținere a impozitului".
- Foreign Currencies → "Valute Străine" but New Foreign Currency → "Noua Monedă Străină". Exchange Rates → "Curs de schimb valutar" but New Exchange Rate → "Rată de schimb nouă".
- Profit and Loss Statement → "Raportul de Profit și Pierderi" but Forecast Profit & Loss Statement → "Prognoza de profit și pierdere".
- Cash Flow Statement → "Declarația de flux de numerar" ("declaration"); Statement of Changes in Equity → "Extras schimbări capitaluri proprii" ("extract"). Usual: "Situația fluxurilor de trezorerie", "Situația modificărilor capitalurilor proprii".
- Delivery Note → "Notă livrare" (usual: "aviz de livrare"). Inter Account Transfers (tab) → "Transfer între conturi" (singular).
- "Noua ..." ("the new ...") instead of "... nouă": "Noua Regulă de Chitanță", "Noua Monedă Străină", "Noua Locație de Inventar", "Noua Categorie de Raportare".

Awkward
- Payslip Items → "Obiecte fluturaș salariu" ("payslip objects"); Batch Recode → "Recode în loturi" (English word left in); Timestamp → "Amprentă temporală"; Alias → "Pseudonim".
- Qty to deliver → "Cantitate livrare"; Qty owned → "Cantitate proprie"; New Customer Portal → "Portalul nou al clientului" ("the customer's new portal").
- Login → "Login" and Logout → "Logout": left in English.

## Greek

Likely wrong
- New Debit Note → "Νέο Πιστωτικό Σημείωμα": says "new credit note" (Debit Note → "Χρεωστικό Σημείωμα"). Suggested: "Νέο Χρεωστικό Σημείωμα".
- Tax Code / Tax Codes → "Φ.Π.Α.": means "VAT", not "tax code"; New Tax Code → "Νέος Συντελεστής Φ.Π.Α." ("new VAT rate"). Suggested: "Κωδικός φόρου".
- Receipts → "Αποδείξεις"; New Receipt → "Νέα Απόδειξη"; Receipt Rules → "Κανόνες Αποδείξεων"; Uncategorized Receipts → "Ακατηγοριοποίητες Αποδείξεις": paper receipts, while Receipt → "Είσπραξη". Suggested: "Εισπράξεις" throughout.
- Expense Claim → "Απαιτούμενο Έξοδο": "required expense". Suggested: "Αίτημα απόδοσης δαπανών".
- Control account → "Έλεγχος λογαριασμού": "checking of an account"; the plural Control Accounts → "Λογαριασμοί Ελέγχου" is right.
- Non-inventory Item / Non-inventory Items → "Άυλο Προϊόν" / "Άυλα Προϊόντα": "intangible products", clashing with Intangible Assets.
- Disposed intangible asset → "Αναλώσιμο Άυλο Περιουσιακό Στοιχείο": "consumable intangible asset".
- Realized investment gains (losses) → "Κεφάλαια από επενδύσεις": "capital from investments".
- Statement balance → "Αναφορά Ισοζυγίου": "trial balance report".
- Closing balance as per balance sheet → "Κλείσιμο υπολοίπου σύμφωνα με την καρτέλα ισοζυγίου": balance sheet is "ισολογισμός". Closing balance → "Ισολογισμός κλεισίματος": "closing balance sheet".
- Cleared → "Καταχωρημένη": "recorded", not cleared by the bank. Not reconciled → "Μη συγχρονισμένο": "not synchronised".
- Manual (valuation method) → "Εγχειρίδιο": a handbook.
- Restricted user → "Αποκλεισμένος χρήστης": "blocked user". Impersonate → "Παριστάνω": "I pretend".
- Remove Business → "Διαγραφή Επιχείρησης": "delete", though the business only goes to the trash.
- Employee clearing account → "Κινήσεις Μισθοδοσίας": "payroll transactions", not an account name. Payroll liabilities → "Έξοδα Μισθοδοσίας": "payroll expenses".
- Inventory - cost → "Απογραφή - κόστος"; Inventory - sales → "Απογραφή - πωλήσεις"; Inventory Profit Margin → "Περιθώριο Κέρδους Απογραφής"; Inventory Quantity Summary → "Κινήσεις Απογραφής - Ποσότητα": "απογραφή" is a stock-take; elsewhere inventory is "Αποθήκη" or "Απόθεμα".
- Fixed assets - depreciation → "Πάγιο - απαξίωση" (obsolescence); Depreciation Entry → "Απομείωση" (impairment); Depreciation rate → "Ρυθμός απομείωσης"; Custom depreciation expense account → "Προσαρμοσμένος λογαριασμός επιβάρυνσης" ("charge account"). Depreciation itself → "Απόσβεση".
- Amortization → "Χρεολυσία": loan amortisation. Amortization Calculation Worksheet → "Φύλο υπολογισμού χρεολυσίων" (also a typo: "Φύλλο").
- Market price → "Τιμή αγοράς"; Market value → "Αξία Αγοράς"; Investment Market Prices → "Τιμές Επενδυτικής Αγοράς": read as "purchase price", "purchase value".
- Find & recode → "Αναζήτηση και επαναπρογραμματισμός": "reprogramming". Batch Recode → "Παρτίδα Επανακωδικοποίησης": "batch" as a lot of goods.
- By (due date option) → "Από": "from". To (date range) → "Προς": "towards"; should be "Έως".
- Paid from → "Πληρωτέα από": "payable by". Received in → "Ληφθέντα": "received (things)".
- Number Custom Fields → "Αριθμός Προσαρμοσμένων Πεδίων": "count of custom fields". Timestamp → "Ώρα" ("time"). Multiple rates → "Πολλές τιμές" ("many prices"). Zero (0%) → "Μηδέν (%)": the 0 is missing.
- Negative inventory clearing → "Αρνητική εκκαθάριση αποθεμάτων" ("negative clearing of stock"). Rounding expense → "Στρογγυλοποίηση δαπάνης" ("rounding of an expense"). Freight-in → "Συμπεριλαμβανόμενα Μεταφορικά" ("freight included"). Fixed assets - loss on disposal → "Πάγιο - Ζημία στην Πώληση" (sale only).
- Accrual basis → "Δεδουλευμένα έσοδα / έξοδα": "accrued income / expenses", not a method. Fixed total → "Καθορισμένο Υπόλοιπο": "set balance". Groups to collapse → "Κατηγορίες για απόκρυψη": "categories to hide".
- New Bank or Cash Account → "Νέος Τραπεζικός ή Μετρητής Λογαριασμός": "Μετρητής" is a meter. Bank or Cash Account → "Τραπεζικός ή Μετρητοίς Λογαριασμός".
- Aged Receivables / Aged Payables → "Καθυστερημένοι Εισπρακτέοι Λογαριασμοί" / "Καθυστερημένοι Πληρωτέοι Λογαριασμοί": overdue, not aged.
- Adjusted closing balance as per bank statement → "Τελικό Υπόλοιπο ανά τραπεζικό παραστατικό": "Adjusted" is missing.
- Intangible assets, at cost → "Άυλα περιουσιακά στοιχεία": "at cost" is missing. Custom income account / Custom expense account → "Λογαριασμός Εσόδων" / "Λογαριασμός Εξόδων": "Custom" is missing. For tax purposes, this is → "Για φορολογικούς λόγους": cut short.
- Currencies → "Συνάλλαγμα" ("foreign exchange"); Electricity → "Ενέργεια" ("energy"); Income → "Εισόδημα" (personal income; usual: "Έσοδα"); Share of profit → "Διανομή κερδών" ("profit distribution"); Funds contributed → "Συνεισφορά κονδυλίων"; Deduction → "Εισφορές Εργαζομένου" ("employee contributions"); Narration → "Αφήγηση" ("storytelling").
- Vacuum → "Vacuum = Κενό" and Calculation → "Calculation = Υπολογισμός": a translator's note left in the label.

Two English terms, one Greek word
- Qty on hand and Qty available → both "Διαθέσιμη ποσότητα". Suggested for Qty on hand: "Ποσότητα σε απόθεμα".
- Tax Code and Tax Codes → both "Φ.Π.Α.".
- Intangible assets, at cost and Intangible Assets → both "Άυλα περιουσιακά στοιχεία".
- Statement → "Καρτέλα", the same word as Tabs → "Καρτέλες".

Inconsistent
- Expense Claim → "Απαιτούμενο Έξοδο"; Expense Claims → "Απαιτούμενα Έξοδα"; account → "Δηλώσεις αιτούμενων εξόδων"; New Expense Claim → "Νέα Απαίτηση Εξόδων"; Expense Claims Summary → "Σύνοψη Απαιτήσεων Εξόδων".
- Capital Accounts → "Λογαριασμοί εταίρων" ("partners' accounts") but Capital Account → "Λογαριασμός Κεφαλαίου".
- Employees → "Ανθρώπινο Δυναμικό" ("human resources") but Employee → "Υπάλληλος".
- Profit and Loss Statement → "Αναφορά Εσόδων και Εξόδων" but (Actual vs Budget) → "Αναφορά Κερδών και Ζημιών (Πραγματική έναντι Προϋπολογισμού)". Cash Flow Statement → "Αναφορά Ταμειακής Ροής" but Cash Flow Statement Groups → "Ομάδες Κατάστασης Ταμειακών Ροών".
- Customer Statement → "Καρτέλα Πελάτη" but Customer Statements → "Ενημερώσεις Πελατών"; Supplier Statements (Transactions) → "Κινήσεις Προμηθευτή (Κινήσεις)".
- Bank Reconciliation → "Συμφωνία με τράπεζα"; Bank Reconciliations → "Συμφωνίες Τραπεζικού Λογαρισμού"; New Bank Reconciliation → "Νέα Συμφωνία Τράπεζικού Λογαριασμού"; Last Bank Reconciliation → "Τελευταία Επικύρωση Τράπεζας".
- Pending → "Εκκρεμεί" but Pending deposits → "Μη οριστικοποιημένες καταθέσεις".
- Sales Quote → "Προσφορά Πώλησης" but New Sales Quote → "Νέα Πρόταση Πωλήσεων". Credit Note → "Πιστωτικό Τιμολόγιο" but Debit Note → "Χρεωστικό Σημείωμα". Sales Order → "Παραγγελία Πώλησης" but Purchase Order → "Εντολή Αγοράς".
- Inventory Kits → "Σετ Προϊόντων" but Inventory kit → "Σετ Αποθηκης". Payslip Items → "Στοιχεία Μισθοδοσίας" but New Payslip Item → "Νέο Είδος Μισθοδοσίας". Contribution → "Εισφορά" but Contributions → "Συνεισφορές".
- Base Currency → "Βασικό Νόμισμα" but Total amount in base currency → "Συνολικό ποσό σε προκαθορισμένο νόμισμα" ("default currency").
- Email → "Ηλ. Ταχυδρομείο"; Email Settings → "Ρυθμίσεις Email"; Emails → "Emails" (left in English). Cloud Edition → "Cloud Edition" (left in English).
- Singular for a plural: Footers → "Υποσέλιδο"; Attachments → "Συνημμένο"; Inventory Locations → "Τοποθεσία Αποθήκης" (same as the singular); Inventory Write-offs → "Διαγραφή Προϊόντων Από Αποθήκη"; Guides → "Οδηγός Λειτουργιών".
- Buttons as polite imperatives or nouns: Apply Changes → "Εφαρμόστε αλλαγές"; Recalculate → "Υπολογίστε ξανά"; Restore Business → "Επαναφέρετε την επιχείρηση"; Clone → "Κλώνος" ("a clone").

Typos and corrupted strings
- Lock Date → "Ημερομηνία Κλεδώματος" (Κλειδώματος); Automatic reference → "Αυτόματη Αρίθμιση" (Αρίθμηση); New Exchange Rate → "Νέα Ισοτμία" (Ισοτιμία).
- Paid in full → "Εξωφλήθη πλήρως" (Εξοφλήθη); If paid within → "Πληρωτέο εντώς" (εντός); Recurring Sales Invoice → "Επαναλαμβονόμενο Τιμολόγιο Πώλησης" (Επαναλαμβανόμενο).
- Wrong or missing accents: Item code → "Κωδικός Εϊδους"; Unit Name → "Όνομασία Μονάδας"; Custom title → "Προσαρμοσμενος Τίτλος"; Inventory kit → "Σετ Αποθηκης"; Hide item name on printed documents → "Απόκρυψη ονοματος προϊόντος στα εκτυπωμένα έντυπα".
- Payslip Totals per Item and Employee → "Σύνολα Μισθοδοσίας ανά Είδος και Υπάλληνο" (Υπάλληλο); Taxable Purchases per Supplier → "Φορολογικές Αγορές ανα Προμηθευτή" (Φορολογητέες, ανά).
- Wrong gender: Sales Invoice Totals by Customer → "Συνολικές Τιμολόγια Πωλήσεων ανά Πελάτη"; Realized Gain → "Επιτευχθείς Κέρδος"; Subgroup of → "Υποομάδα του" (της).
- Obscure mode is on. Financial figures are concealed. → "Λειτουργέια απόκρυψης ενεργή. Τα ριθμητικά μεγέθη είναι αποκρύπτονται": three errors (Λειτουργία, αριθμητικά, "είναι" is extra).
- Enforce multi-factor authentication → "Επιβάλετε την πολλαπλής παραγόντων επαλήθευση": broken grammar. SMTP server → "Διακομιστή SMTP": accusative case.
- Intangible asset → "Άϋλο Περιουσιακό Στοιχείο" and Intangible Asset Summary → "Σύνοψη Άϋλων Περιουσιακών Στοιχείων": old spelling with a diaeresis, next to "Άυλο" elsewhere.
- Stray full stop: New Intangible Asset → "Νέο Άυλο Περιουσιακό Στοιχείο."; Closing balance as per bank statement → "Κλείσιμο υπολοίπου σύμφωνα με την ενημέρωση της τράπεζας.".
- Lower case where other labels are capitalised: Unit cost → "κόστος μονάδας"; Discrepancy → "απόκλιση"; Consideration received → "συνολικό αντάλλαγμα".

## Danish

Likely wrong
- Suspense → "Til kontrolkonto": reads "to control account", not a name, and collides with Control account. Suggested: "Afklaringskonto".
- Debit Note / Debit Notes → "Bogføring - notat" / "Bogføring - notater": "bookkeeping - note". New Debit Note is already "Ny debetnota". Suggested: "Debetnota(er)".
- Receipt / Receipts / New Receipt → "Kvittering" / "Kvitteringer" / "Ny kvittering": a paper slip, not money received. Suggested: "Indbetaling(er)".
- Receipts & Payments Summary → "Ny kvittering - ny betaling": means "new receipt - new payment".
- Closing balance → "Resultat": means profit. Suggested: "Ultimosaldo".
- Trial Balance → "Test balance": word for word. Suggested: "Saldobalance" or "Råbalance".
- Amortization → "Forrentning"; Intangible assets - amortization → "Immaterielle aktiver - forrentning": "forrentning" is interest yield. Suggested: "Afskrivning" or "Amortisering".
- Book value → "Indre værdi": intrinsic value. Suggested: "Bogført værdi".
- Fixed assets, at cost → "Fast ejendom, anskaffelsessum": "fast ejendom" is real estate. Suggested: "Anlægsaktiver, anskaffelsessum".
- Cost of sales → "Salgsomkostninger": selling expenses. Suggested: "Vareforbrug".
- Delivery Note / Delivery Notes → "Leveringsbemærkning" / "Leveringsbemærkninger": "delivery remark". Manager itself has Also acts as delivery note → "Dækker også som følgeseddel". Suggested: "Følgeseddel".
- Goods Receipt and Goods Receipts → both "Modtagelses kvitteringer"; New Goods Receipt → "Ny modtagelses kvitteringer": plural for the singular, split compound. Manager itself has Also acts as goods receipt → "Fungerer også som varemodtagelse". Suggested: "Varemodtagelse(r)".
- Production Order → "Produktions rækkefølge": "production sequence". Suggested: "Produktionsordre".
- Sales Orders → "Ordrebeholdninger": "order backlogs" (Sales Order → "Ordre"). Suggested: "Salgsordrer".
- Payslip Items → "Lønseddel - varer"; Payslip Totals per Item and Employee → "Lønseddel i alt per vare og medarbejder": "varer" is goods. Suggested: "Lønarter".
- Liabilities → "Passiver": in Danish this includes equity. Suggested: "Forpligtelser". Liability account → "Ansvars konto": "responsibility account". Suggested: "Gældskonto".
- Bill of materials → "Vare plukliste": a picking list. Suggested: "Stykliste". Finished item → "Afsluttet enhed" ("completed unit"). Suggested: "Færdigvare".
- Balance due → "Forfalden saldo": "overdue balance". Suggested: "Restbeløb".
- Aged Receivables / Aged Payables → "Forfaldne tilgodehavender" / "Forfaldne betalinger": overdue, not aged. Suggested: "Aldersfordelte ...".
- Supplier Statements (Transactions) → "Leverandørerklæringer (transaktioner)": "declarations", while Supplier Statements → "Leverandør kontoudtog".
- Received in → "Modtaget beløb": "amount received". Suggested: "Modtaget på".
- By (due date option) → "Af". Suggested: "Senest". Valid for → "Gælder til" ("valid until"), but the field is a number of days.
- Not reconciled → "Ikke bekræftet": "not confirmed" (Reconciled → "Afstemt"). Statement balance → "Status balance". Suggested: "Saldo ifølge kontoudtog".
- Closing balance as per bank statement → "Slutbeholdning per bankkonto" ("per bank account"); Closing balance as per balance sheet → "Slutbeholdning per afstemnings balance"; next to Adjusted closing balance as per bank statement → "Justeret ultimosaldo per kontoudtog".
- Summary (tab) → "Sum": means "total". Suggested: "Oversigt".
- Role → "Rettigheder" ("permissions"); Next issue date → "Næste opgave dato" ("next task date"); Label → "Felt navn" ("field name"); Pass-through (100%) → "Gennemgang (100%)" ("review").
- Find & recode → "Find og genskriv kode" ("rewrite code"). Suggested: "Find og omkontér". Vacuum → "Vakuum". Suggested: "Komprimér". Deposit → "Depositum" (a security deposit only).
- Show custom field on printed documents → "Hvis tilpassede felter på udskrevne dokumenter": "Hvis" ("if") is a typo for "Vis".
- Date & Number Format → "Dato- og tidsformat": says "time format".
- Financial Statements → "Årsregnskab" (annual report). General Ledger Summary → "Regnskab" ("accounts"); General Ledger Transactions → "Transaktioner i kassekladden" ("in the cash journal"), while General Ledger → "Hovedbog".
- Capital subaccounts → "Finans-underkonti"; Average cost → "Gennemsnitlig udgift" (usual: "kostpris"); Inventory on hand → "Nuværende beholdning"; Negative inventory clearing → "Negativ lagerrydning" ("stock clearance"); First in, first out → "Ind først, ud først"; Freight-in → "Betalt fragt" ("freight paid").
- Realized investment gains (losses) → "Kapitalgevinster på investeringer": drops "realized" and "(losses)".
- Quotes → "Citater": quotations from a text.
- Checkbox Custom Fields → "Boks til brugerdefinerede felter" ("box for custom fields"). Show item images → "Vis billede af genstande" ("objects"; Item → "Vare").

Two English terms, one Danish word
- Paid from and Paid by → both "Betalt af". Suggested for Paid from: "Betalt fra".
- Cleared balance → "Afstemt saldo", the word used for Reconciled → "Afstemt", while Cleared → "Gennemført".
- Amortization Entries and Depreciation Entries → both "Afskrivningsposter".
- Clone → "Kopier" and Copy to → "Kopier til".
- Profit and Net profit → both "Netto resultat".

Inconsistent
- Control account → "Kontrol konto" but Control Accounts → "Kontrolkonti".
- Inventory Locations → "Lager lokationer"; Inventory Location → "Vare placering"; New Inventory Location → "Ny lagerlokation"; Default Inventory Location → "Standardlagerplacering".
- Inventory Kits → "Inventarsæt" ("inventar" is fixtures) but Inventory kit → "Samle liste".
- Custom Field → "Brugertilrettet felt"; Custom Report → "Tilpasset rapport"; New Custom Report → "Ny Brugerdefineret Rapport"; Custom access → "Brugertilpasset adgang".
- Profit and Loss Statement → "Resultatopgørelse" but (Actual vs Budget) → "Vind og Tab opgørelse (Aktuel / Budget)".
- Tax → "Moms", but Amounts are tax exclusive → "Beløbene er eksklusive skat" next to Amounts are tax inclusive → "Beløbene er inklusive moms"; Tax Audit → "Skatteeftersyn".
- Withholding tax → "Tilbageholdt skat"; Withholding tax payable → "Tilbageholdelse skat betalbar"; Withholding tax receipt → "Kvittering for kildeskat"; Withholding Tax Receipts → "Kvitteringer for indeholdt skat"; New Withholding Tax Receipt → "Ny tilbageholdelse skattekvittering".
- Depreciation Entry → "Afskrivningspostering"; New Depreciation Entry → "Ny afskrivning"; New Amortization Entry → "Ny afskrivningspost"; Amortization Calculation Worksheet → "Amortisering Beregning Arbejdsark".
- Fixed assets - depreciation → "Aktiver - afskrivning"; Fixed assets - loss on disposal → "Aktiver - tab ved realisering" (drops "Anlægs-"). Disposed → "Bortskaffet" but Disposed intangible asset → "Realiseret immaterielt aktiv".
- Purchase Orders → "Købsordrer" but Purchase Order → "Indkøbsordre". New Recurring Sales Invoice → "Ny regelmæssig salgs faktura" but Recurring Transactions → "Gentagne transaktioner".
- Exchange Rates → "Vekselkurs" (singular); Exchange rate → "Valutakurs"; New Exchange Rate → "Ny veksling sats".
- Late Payment Fees (tab) → "Rykkergebyrer" but account → "Mora renter og gebyr".
- Employee → "Ansat" but Employee clearing account → "Medarbejderkonto". Net pay → "Netto betaling" but Gross pay → "Brutto løn". Net profit → "Netto resultat"; Net profit (loss) → "Netto overskud (el. underskud)".
- Footers → "Fodnoter" (footnotes); Footer → "Dokument fod"; New Footer → "Ny sidefod".
- Balance → "Saldo", but Actual balance → "Nuværende balance"; Starting balance → "Udgangsbalance"; Opening balance → "Åbningsbalance".
- Qty on hand → "Antal til rådighed" but Qty available → "Tilgængelig mængde"; Qty to deliver → "Antal for levering" and Qty to receive → "Antal for modtagelse" ("til" is the usual preposition).
- Billable expenses → "Fakturérbare udgifter" but Billable Expenses → "Fakturerbare udgifter"; Billable expenses - invoiced → "Fakturerbare udgifter - faktureres" ("to be invoiced").
- Batch Update → "Batch opdatering"; Batch Recode → "Batch-omkodning"; Batch Operations → "Batchoperationer".
- Infinitive instead of imperative on buttons: Edit → "Redigere"; Update → "Opdatere"; Import bank statement → "Importere kontoudtog"; Group by → "Gruppere efter…"; Sort By → "Sortere efter"; Impersonate → "Udgive sig for".
- Lock Date → "Lås periode" (a verb phrase, "lock period"); Accepted → "Godkendt" ("approved"); Password → "Password" (Danish: "Adgangskode"); Obscure Mode → "Uklar Tilstand".

Typos and corrupted strings
- Show tax amount column → "Vis skattebeløbskolonne": ends with a stray line break.
- Split compounds: "Kapital konti", "Interne konto overførsler", "Lager overførsler", "Produktions ordrer", "Kredit grænse", "Ordre beløb", "Faktura Status", "Formular standarder", "Vare navn", "Moms sats", "Udgifts konto", "Email adresse"; Reference → "Bilags nr. #".
- Businesses → "Virksomhed" (singular); Fixed asset → "Anlægsaktiver" (plural); Non-inventory Items → "Ikke lagerførte vare" (varer).
- Receipt Rule → "Kvitteringsregl" and New Receipt Rule → "Ny kvitteringsregl" (regel); Any amount → "Enhver beløb" (Ethvert); Create & add another → "Opret og forsæt oprettelse" (fortsæt); New Starting Balance → "Nyt startbalance" (Ny); Expense Claim Payers → "Udgiftbilag - betalere" (Udgiftsbilag); Balance Sheet Accounts → "Balancearkonti"; Fixed total → "Faste samlede"; Overpaid → "Mér-betalt".
- Stray capitals: "Ny Kreditnota", "Ny Indkøbsordre", "Ny Bank- eller kontantkonto", "Realiseret Gevinst", "Forældede Funktioner".

## Finnish

Likely wrong
- Sales (account) → "Myyntilaskut": means "sales invoices", identical to the Sales Invoices tab. Suggested: "Myynti".
- Expense Claims (tab) → "Kulutilit": means "expense accounts". Expense claims (account) → "Kulukorvausta": a partitive form, not a name.
- Statement → "Palaute"; Customer Statement → "Asiakaspalaute": "feedback", "customer feedback". Customer Statements (Transactions) → "Asiakkaan tilauslomakkeet (transaktiot)": "order forms". Supplier Statements (Transactions) → "Toimittajan lausunnot (Transaktiot)": "opinions". The usual word is "tiliote", which Manager uses in Customer Statements → "Asiakkaan tiliotteet".
- New Bank Reconciliation → "Uusi Pankkien Vastakkainasettelu": "new confrontation of banks". Bank Reconciliations → "Bankin Sovitukset": "Bankin" is misspelt (Pankin). Bank Reconciliation → "Pankkitäsmäytys" is right.
- Adjusted closing balance as per bank statement → "Pankin tilauslaskelman mukainen säädetty loppusaldo": "tilauslaskelma" is not a bank statement.
- To → "··>": not a word. From → "Alkaen": "starting from", wrong for a place or a sender.
- Fixed assets - depreciation → "Pysyvät vastaavat - arvonalentuminen": impairment, not depreciation. Date of disposal → "Poistopäivämäärä": reads "depreciation date". Disposed → "Hävitetty": "destroyed".
- Tax Codes → "Arvonlisäverot": "value added taxes". Tax Transactions → "Verotus": "taxation". Multiple rates → "Useita korkoja": "several interest rates". Rate → "Aste": "degree". Label → "Kentän nimi": "field name".
- Business Details → "Lisätiedot": "additional information". Business → "Liiketoiminta" and Restore Business → "Palauta liiketoiminta": "business activity"; a business in the list is "yritys".
- Manual (valuation method) → "Käsikirja": a handbook. Reorder point → "Uudelleenjärjestyspiste": "re-sorting point". Bill of materials → "Tuoteluettelo": a product catalogue.
- Aged Receivables / Aged Payables → "Erääntyneet myyntisaamiset" / "Erääntyneet ostovelat": overdue, not aged.
- Obscure mode is on. Financial figures are concealed. → "Epäselvä tilanne - Taloudelliset luvut salataan.": "unclear situation".
- Vacuum → "Tyhjiö" (a physical vacuum); Impersonate → "Esittää" ("to perform"); Settlement amount → "Maksusummanen": not a word.
- Line description → "Viivan kuvaus": a drawn line (Line → "Rivi"). Issue date → "Julkaisupäivä": "publication date". Narration → "Kertomus": "story".
- Contributions → "Osallistumiset": "participations". Earnings → "Tulot": "income". Payslip Items → "Palkkalaskelman tiedot": "payslip details". Closing balance → "Päättävä tase": "closing balance sheet".
- Operating activities → "Toiminnalliset aktiviteetit" (usual: "Liiketoiminnan rahavirta"); Cost of sales → "Myyntikustannukset" ("selling costs"); Suspense → "Aputili" ("auxiliary account"); Investments → "Investoinnit" (capital spending; securities are "sijoitukset").
- New Recurring Sales Quote → "Uudet toistuvat myyntitilaukset": "new recurring sales orders", and plural (Recurring Sales Quote → "Toistuva myyntitarjous").
- Realized investment gains (losses) → "Sijoitusten pääomavoitot": drops "realized" and "(losses)". Realized Gain → "Todellinen Voitto": "actual profit".
- Hide total amount → "Piilota kokonaismäärä"; Invoice Amount → "Laskun määrä": "määrä" is a quantity (Amount → "Summa").

Two English terms, one Finnish word
- Paid by, Paid from and Paid → all "Maksettu". Received in and Received → both "Vastaanotettu".
- Customize and Edit → both "Muokkaa".
- Qty to be available and Qty available → both "Saatavilla oleva määrä".
- Qty on order and Order Amount → both "Tilauksen määrä".
- Payslips (tab) and Payslip → both "Palkkalaskelma". Sales Quote and Quote → both "Tarjous".
- Clone → "Kopio" (a noun) and Copy to → "Kopioi".

Inconsistent
- Control account → "Kontrollitili"; Control Accounts → "Valvontatilit"; New Control Account → "Uusi tarkkailutili".
- Starting Balances → "Aloitusjäämät"; Starting balance → "Aloitussaldo"; New Starting Balance → "Uusi alkusaldo".
- Goods Receipt → "Tavaroiden vastaanotto"; Goods Receipts → "Tavaran vastaanottokuitit"; New Goods Receipt → "Uusi Tavarakuitti"; Also acts as goods receipt → "Toimii myös tavaran vastaanottolaskuna" ("as a receiving invoice").
- Expense Claim → "Kululaskelma"; Expense Claims → "Kulutilit"; New Expense Claim → "Uusi matka- ja kululasku".
- Inventory kit → "Inventaariosetti"; Inventory Kits → "Varasto tuotekokoonpanot"; New Inventory Kit → "Uusi Inventaaripaketti".
- Fixed Assets → "Käyttöomaisuus"; Fixed asset → "Pysyvät vastaavat"; New Fixed Asset → "Uusi kiinteäomaisuus". Fixed assets, at cost → "..., hankintahinnalla" but Intangible assets, at cost → "..., hankintahintaan".
- Withholding tax → "Ennakonpidätys"; Withholding tax receivable → "Pidätysverosaatava"; Withholding tax payable → "Ennakonpidätys maksettavaksi"; Withholding tax receipt → "Ennakonpidätysveron kuitti"; Withholding Tax Receipts → "Ennakonpidätysten verokuitit".
- Late Payment Fees (tab) → "Maksun viivästysmaksut"; account → "Myöhästymismaksut"; Late Payment Fee → "Maksuviivästysmaksu".
- Custom Field → "Muunneltava kenttä" but Date Custom Fields → "Päivämäärä mukautetut kentät"; Text Custom Fields → "Teksti mukautettu kentät" and Number Custom Fields → "Numero mukautetut kentät" are also ungrammatical.
- Delivery Note → "Lähetysluettelo" but Also acts as delivery note → "Toimii myös lähetteenä". Debit Note → "Veloitusilmoitus" but New Debit Note → "Uusi Debiittimuistio".
- Depreciation Entries → "Poistomerkinnät"; Depreciation Entry → "Poistoerä"; Amortization Entries → "Poistokirjaukset". Depreciation Calculation Worksheet → "Poistojen laskentataulukko" but Amortization Calculation Worksheet → "Poistojen laskentatyökirja".
- Tax → "Alv", but Amounts are tax inclusive → "Summat sisältävät Alv:n" next to Amounts are tax exclusive → "Määrät ovat verottomia".
- Access Tokens → "Pääsytunnisteet"; Access Token → "Pääsyavain"; New Access Token → "Uusi pääsynvaltuutus".
- Advanced Queries → "Edistyneet kyselyt"; Advanced Query → "Tarkennettu haku"; New Advanced Query → "Uusi edistynyt haku".
- Exchange rate → "Vaihtokurssi" but Exchange Rates → "Valuuttakurssit". Non-inventory Items → "Ei-varastotuotteet" but Non-inventory Item → "Ei-varastoitu tuote".
- Cash basis → "Maksuperusteinen" but Show balances on cash basis → "Näytä saldot kassaperusteisesti". Special Accounts → "Erityistilit" but New Special Account → "Uusi erikoistili".
- Reconciled → "Täsmäytys" (a noun, same as Reconciliation) but Not reconciled → "Ei sovitettu".

Typos and corrupted strings
- Tax Code → "Alv -koodi"; Tax Summary → "Alv -erittely": stray space before the hyphen.
- Do not verify TLS certificate → "Älä tarkista TSL-varmennetta": TSL for TLS.
- Exclude from copying or cloning → "Sulje pois kopioinnista tai kloonauksesta": the string itself is wrapped in quotation marks.
- Broken compounds and stray capitals: Purchase Quotes → "Osto Tarjoukset"; Inventory Write-offs → "Varasto Alaskirjaukset"; Foreign Currencies → "Ulkomaan Valuutat"; New Payment → "Uusi Maksu"; New Receipt → "Uusi Kuitti"; Billable Expenses → "Laskutettavat Kulut"; New Recurring Journal Entry → "Uusi Toistuva Kirjanpito Kirjaus".
- Ungrammatical: Rounding expense → "Pyöristäminen kulu"; Show tax amount column → "Näytä verosumma sarake"; Statement balance → "Tiliote saldo"; If paid within → "Maksettuina aikana"; New Total → "Uusi Yhteensä"; Out of balance → "Tasapainosta poissa".
- Unit price → "á hinta"; Reference → "Viite #"; "&" kept in Find & recode → "Etsi & uudelleenkoodaa" and Date & Number Format → "Päivämäärän & numeron muoto".
- Where → "Missä…", Order by → "Järjestä…", Group by → "Ryhmittele…": end in an ellipsis.

## Hungarian

Likely wrong
- Cleared → "Törölve": means "deleted". Suggested: "Rendezve" (Cleared balance is already "Rendezett egyenleg"). Cancelled → "Törölve" too; suggested: "Visszavonva" or "Érvénytelenítve".
- Depreciation → "Ismertető/Leírás": means "description". Suggested: "Értékcsökkenés".
- Add → "Addítás": not a Hungarian word. Suggested: "Hozzáadás".
- Manual (valuation method) → "Kézikönyv": a handbook. Suggested: "Kézi".
- Out of balance → "Fedezethiányos": "insufficient funds". Suggested: "Eltérés" or "Nem egyezik".
- Balanced / Unbalanced → "Kiegyenlített" / "Kiegyenlítetlen": "settled" / "unsettled". Suggested: "Egyező" / "Nem egyező".
- Groups to collapse → "Összeomlásra szánt csoportok": "groups meant to crash". Suggested: "Összecsukandó csoportok".
- From / To → "Küldő" / "Kinek:": email sender and recipient, with a stray colon; wrong for report dates and inventory locations. Suggested: "Kezdő dátum" / "Záró dátum", "Honnan" / "Hová".
- Net / By (due date options) → "Nettó" / "Szerint" ("according to"): wrong sense. Suggested: "N napon belül" / "Eddig:".
- Number Custom Fields → "Egyéni mezők száma": "count of custom fields". Suggested: "Egyéni számmezők".
- Multiple rates → "Többféle árfolyam": "several exchange rates". Suggested: "Több adókulcs". Rate → "Arány" ("ratio"); suggested: "Adókulcs". Label (tax code) → "Mező elnevezése" ("field name"); suggested: "Címke".
- Closing balance → "Zárómérleg": "closing balance sheet". Suggested: "Záróegyenleg". Statement balance → "Kimutatás egyenlege" ("report balance"); suggested: "Kivonat egyenlege".
- Tax Code / Tax Codes → "Adó azonosító" / "Adó azonosítók": reads as "tax ID number". Suggested: "Adókód". Code → "Azonosító"; suggested: "Kód".
- Withholding tax → "Adóelőleg": a tax advance. Suggested: "Forrásadó".
- Aged Receivables / Aged Payables → "Lejárt követelések" / "Lejárt kötelezettségek": overdue, not aged. Suggested: "Korosított ...". Coming due → "Esedékes": "due now"; suggested: "Hamarosan esedékes".
- Supplier Statements → "Beszállítói nyilatkozatok": "declarations". Suggested: "Beszállítói egyenlegközlők".
- Investment gains (losses) → "Beruházási nyereség (veszteség)": "beruházás" is capital expenditure; should be "Befektetési". Realized investment gains (losses) → "Tőkejövedelem befektetéseken": drops "realized" and "(losses)".
- Drawings → "Kivonások"; Pending withdrawals → "Függőben lévő kivonások": "subtractions". Suggested: "Tulajdonosi kivét", "Függőben lévő kifizetések". Pending deposits → "Függőben lévő betétek": savings deposits; suggested: "befizetések". Funds contributed → "Bevett alapok"; suggested: "Tőkebefizetések".
- Received in → "Bevétel formája" ("form of income"); Paid from → "Kifizető" ("payer"); Paid by → "Fizetett által" (ungrammatical). Suggested: "Fogadó számla", "Kifizetés számlája", "Fizette".
- Inventory kit / Inventory Kits → "Leltárkészlet" / "Leltárkészletek": "stock-take stock". Suggested: "Készletcsomag". Negative inventory clearing → "Negatív készletkiírás"; suggested: "Negatív készlet elszámolása".
- Fixed Assets → "Befektetett eszközök": all non-current assets; tangible fixed assets are "Tárgyi eszközök". Fixed assets, at cost → "Befektetett eszközök, beszerzési ár" (usual: "bekerülési értéken"). Disposed → "Selejtezett": scrapping only; suggested: "Kivezetett".
- Rent → "Bérlés" ("renting"; "Bérleti díj"); Electricity → "Villamos közmű" ("Villamos energia"); Printing and stationery → "Nyomtatás" (drops stationery); Freight-in → "Szállítási költségek" (loses "inbound").
- Alias → "Becenév" ("nickname"); Select → "Kijelölés"; Where → "Hol…"; Order by → "Rendezés szerint…": query words translated out of context.
- Vacuum → "Vákuum" (suggested: "Tömörítés"); Action → "Cselekvés" (suggested: "Művelet").
- Email (field) → "E-mail küldése": "send email", wrong as the label of the address field. Delivery date → "Szállítási határidő" ("delivery deadline"). Tax → "Áfa" (VAT only). Purchases → "Készletbeszerzések" ("inventory purchases"). Tax Audit → "Adó kimutatás" ("tax report").
- Accounts payable → "Fizetendő számlák": reads "invoices payable". Suggested: "Szállítók".

Corrupted strings and typos
- Image Custom Fields → "A "Kép Egyéni Mezők" lefordításához magyar nyelvre a következő kifejezés használandó: "Kép Egyedi Mezők".": translator chatter ("to translate ... into Hungarian, use the following expression") saved as the label. Suggested: "Egyéni képmezők".
- Settlement amount → "Settlement amount = Elszámolási összeg": the English text and an equals sign are part of the string.
- Bank Reconciliation → "Bank egyzetetés" (Bankegyeztetés). Payslip Items → "Bérelszámolás tételok" (Bérelszámolási tételek). Accounts receivable → "Követelések/kinnlevőségek" (slash; kintlévőségek).
- Fixed assets - loss on disposal → "Befektetett eszközök – selejtezési vesztesége": ungrammatical, and an en dash where sibling accounts use a hyphen.
- Ungrammatical: Employee Summary → "Alkalmazotti összesítése"; Fixed Asset Summary → "Befektetett eszközök összesítései"; If paid within → "Ha fizetett belül"; New Depreciation Entry → "Új értékcsökkenése leírás"; days → "napok" (plural after a number).
- Singular for a plural tab: Payslips → "Bérelszámolás"; Production Orders → "Gyártási megrendelés"; Footers → "Lábléc"; Transactions → "Tranzakció". New Intangible Asset → "Új immateriális javak" (plural for one asset).
- Bare verb stems as buttons: Clone → "Másol"; Search → "Keres"; Hide → "Elrejt"; Send → "Küld"; Refund → "Visszatérít"; Undo → "Visszavon"; Impersonate → "Megszemélyesít"; Repeat → "Ismétel". View → "Nézet" (a noun); Copy to → "Másolás célhelye".
- Informal address: Show item images → "Mutasd az elem képeket"; Show custom field on printed documents → "Jelenítsd meg az egyéni mezőt az nyomtatott dokumentumokon" (also the wrong article "az"). Formal imperatives as checkbox labels: Enforce multi-factor authentication → "Érvényesítse a többtényezős hitelesítést"; Lock accounting periods → "Zárja le a számviteli időszakokat".
- English-style title case: "Új Nyugta", "Új Fizetés", "Új Banki vagy Készpénzes Számla", "Új Kezdő Egyenleg", "Új Banki Egyeztetés", "Új Külföldi Pénznem", "Új Költségelszámolás", "Új Hozzáférési Token", "Új Felhasználói Jogosultságok", "Új Ügyfél Portál"; Date & Number Format → "Dátum & Számformátum".

Two English terms, one Hungarian word
- Receipts (tab), Income and Earnings → all "Bevételek".
- Cleared and Cancelled → both "Törölve". Expired and Overdue → both "Lejárt".
- Payslips and Payslip → both "Bérelszámolás". Production Orders and Production Order → both "Gyártási megrendelés".

Inconsistent
- Receipt → "Nyugta"; New Receipt → "Új Nyugta"; Receipts → "Bevételek"; Receipt Rules → "Befogadási Szabályok"; Receipt Rule → "Bevételi szabály"; Receipts & Payments Summary → "Nyugták és kifizetések összesítése".
- Payment → "Fizetés"; New Payment → "Új Fizetés"; Payments → "Kifizetések".
- Debit → "Tartozás" ("debt") beside Credit → "Követel"; the usual pair is "Tartozik" / "Követel". Debit Note → "Terhelés" (suggested: "Terhelési értesítő").
- Reports → "Beszámolók"; Custom Reports → "Egyéni beszámolók"; New Custom Report → "Új Egyedi Jelentés". "Beszámoló" normally means the annual accounts; suggested: "Kimutatások". Financial Statements → "Üzleti kimutatások" (usual: "Pénzügyi kimutatások").
- Base Currency → "Bázis devizanem"; Currency → "Pénznem"; Foreign Currencies → "Külföldi valuták"; New Foreign Currency → "Új Külföldi Pénznem"; Currency Revaluation → "Valutaújraértékelés".
- Inventory Location → "Leltárhely" and Inventory Write-offs → "Leltár veszteségleírásai" beside Inventory Item → "Készletcikk". Inventory Transfers → "Leltár átutalások"; New Inventory Transfer → "Új Leltártranszfer"; Inventory Transfer → "Készletátvitel".
- Inventory Unit Costs → "Készlet elem költségek"; New Inventory Unit Cost → "Új készletegység költsége"; Unit cost → "Egységköltség".
- Expense Claims → "Költségelszámolások"; account → "Költségigények"; Expense Claims Summary → "Költségigénylések összesítése"; Expense Claim Payers → "Költségtérítési igények kifizetői".
- Withholding tax → "Adóelőleg"; Withholding tax receipt → "Visszatartott adó nyugta"; Withholding Tax Receipts → "Átmenetileg levont adó nyugták"; New Withholding Tax Receipt → "Új visszatartási adó nyugtája".
- Customer → "Ügyfél" but Customer Statements → "Vevő kimutatások". Extensions → "Kiterjesztések" but Extension → "Bővítmény". Business → "Cég" but Restore Business → "Üzlet visszaállítása".
- Batch Operations → "Tétel műveletek"; Batch Recode → "Csomag újrakódolás".
- Accrual basis → "Eredményelszámolás elve alapján"; Cash basis → "Pénzforgalmi szemléletű"; Show balances on cash basis → "Egyenlegek készpénzes alapú megjelenítése".
- Intangible assets - amortization → "Immateriális javak - értékcsökkenés" but Amortization Entries → "Amortizációs bejegyzések"; Amortization Entry → "Amortizáció Bejegyzés". Depreciation Entries → "Értékcsökkenési bejegyzések" but Depreciation Entry → "Értékcsökkenési tétel".
- Billable Time (tab) → "Kiszámlázható óraszám"; Billable time (account) → "Számlázható idő"; New Billable Time → "Új számlázott óra bevitel".
- Late Payment Fees (tab) → "Késedelmi díjak" but account → "Késedelmes fizetési díjak".
- Sales Quotes → "Értékesítési ajánlatok" but Sales Quote → "Értékesítési árajánlat". Production Order → "Gyártási megrendelés" but New Production Order → "Új gyártási rendelés". Advanced Query → "Speciális lekérdezés" but New Advanced Query → "Új Haladó Lekérdezés".
- Automatic → "Önműködő" (archaic) but Autofill → "Automatikus kitöltés". Uncategorized Receipts → "Nem kategorizált bevételek" but Uncategorized Payments → "Kategorizálatlan kifizetések".
- Also acts as delivery note → "Szállítólevélként is funkcionál" but Also acts as goods receipt → "Szintén áruátvételként működik". Amounts are tax inclusive → "Adóval növelt értékek" but Amounts are tax exclusive → "Összegek adó nélkül értendők".
- Date Custom Fields → "Egyéni Dátum Mezők"; Text Custom Fields → "Egyéni szövegmezők"; Checkbox Custom Fields → "Jelölőnégyzet egyéni mezők". Custom income account → "Egyedi bevételi számla" but Custom expense account → "Egyéni költségelszámolási számla". Custom credit note title → "Egyéni hiteljegyzet cím" (a credit note is "Jóváírás").
- Desktop Edition → "Desktop Edition" and Cloud Edition → "Cloud Edition" are left in English, while Server Edition → "Szerver kiadás".

Awkward
- Bank Rules → "Bankszámlakivonat importálási szabályzatai" ("bank statement import regulations"; suggested: "Banki szabályok"). Import bank statement → "Bankszámla kivonat import".
- Control account → "Ellenőrzőszámla" (usual: "gyűjtőszámla"). Retained earnings → "Felhalmozott eredmény" (usual: "Eredménytartalék"). Profit (loss) → "Haszon (veszteség)" while Profit → "Nyereség".
- Depreciation Calculation Worksheet → "Értékcsökkenés kiszámítása munkalap". Obsolete Features → "Elavult jellemzők" ("characteristics"). Capital Accounts Summary → "Tőkeszámlák összesen" ("total").

## Hebrew

Manager's Hebrew translation is broadly unreliable for accounting terms: many labels are word-for-word or wrong-sense renderings, so this list is longer than most.

Likely wrong
- General Ledger → "מאזן בוחן": this is the usual Hebrew term for a trial balance. Suggested: "ספר ראשי" or "כרטסת".
- Trial Balance → "מאזן מדד": "index balance", not a term. Suggested: "מאזן בוחן". Together with the line above, the two reports are effectively swapped.
- General Ledger Summary → "סה"כ מס": means "tax total" and is identical to Tax Summary.
- Credit Notes (tab) → "אשראי זמין": means "available credit", identical to the label Available credit. Credit Note → "שטר אשראי" ("credit bill"); New Credit Note → "הערת אשראי חדשה" ("new credit comment"). Suggested: "הודעת זיכוי" / "הודעות זיכוי".
- Debit Note → "פתק חיוב" ("debit slip of paper"); Debit Notes → "הערות חיוב"; New Debit Note → "הערת חיוב חדשה" ("comment"). Suggested: "הודעת חיוב".
- Delivery Note → "הערה למשלוח" ("comment for shipment"); Delivery Notes → "הערות משלוח"; New Delivery Note → "הערה חדשה" ("new comment"). Manager itself has Also acts as delivery note → "משמש גם כתעודת משלוח". Suggested: "תעודת משלוח".
- Payslip / Payslips → "שטר שכר" / "שטרי שכר" ("wage bill of exchange"); Payslip Items → "פריטים בשכר תלוש" (garbled word order). Suggested: "תלוש שכר", "תלושי שכר", "רכיבי שכר".
- Depreciation → "התששות" (not a word). Depreciation rate → "שיעור פשיטה"; Depreciation Entries → "רשומות פשיטה"; Depreciation Calculation Worksheet → "גיליון עבודה לחישוב פשיטה"; Fixed assets - depreciation → "נכסים קבועים - פשיטה": "פשיטה" is a raid. Fixed assets, accumulated depreciation → "נכסים קבועים, זיקוק מצטבר" ("accumulated distillation"). Fixed Asset Depreciation → "הוזלה של נכסים קבועים" ("price reduction"). New Depreciation Entry → "כניסת פחתה חדשה". Suggested throughout: "פחת", "פחת נצבר".
- Amortization → "פחת": the word for depreciation. Intangible assets - amortization → "נכסים בלתי מוחשיים - פירעון" ("repayment"); Intangible assets, accumulated amortization → "נכסים בלתי מוחשיים, סכום פשרה מצטבר" ("accumulated compromise sum"); New Amortization Entry → "רשומת פריסה חדשה". Suggested: "הפחתה", "הפחתה נצברת".
- Withholding tax → "מס שהוזז" ("tax that was moved"); Withholding tax receivable → "מס שנשמר לקבלה"; Withholding tax payable → "מס המכנס לתשלום"; Withholding Tax Receipts → "קבלות מס שנשמר"; Withholding tax receipt → "קבלה על מס שנשאר": five different wrong renderings. Suggested: "ניכוי מס במקור".
- Overdue → "פג תוקף אתמול": "expired yesterday". Coming due → "התקנה בקרוב": "installation soon". Balance due → "יתרה עד": cut short. Due date → "עד תאריך" ("until date").
- By (due date option) → "על ידי": "by" a person. Overpaid → "עודפים" ("surpluses"); Written-off → "נכתב" ("was written"); Paid in full → "שולם מלא".
- Starting Balances → "מאזנים תחילתיים"; Starting balance → "מאזן התחלתי": "מאזן" is a balance sheet (New Starting Balance → "יתרה התחלתית חדשה" has the right word). Suggested: "יתרות פתיחה". Same error in Statement balance → "מאזן דוחות"; Closing balance as per bank statement → "מאזן סופי לפי דוח הבנק"; Show balances for specified period → "הצג מאזנים לתקופה מסוימת".
- Cleared → "נקי": "clean". Cleared balance → "מאוזן נקי": meaningless. New Bank Reconciliation → "פיקוח חשבון בנק חדש": "supervision". Reconciliation → "פיוס": making peace.
- Employee clearing account → "חשבון ניכיון של עובד": "ניכיון" is bill discounting. Suggested: "חשבון מעבר עובדים".
- Foreign exchange gains (losses) → "רווחים (הפסדים) ממרחקי החליפין": "from the distances of exchange". Suggested: "מהפרשי שער".
- Suspense → "מושהה": an adjective, "suspended". Usual: "חשבון מעבר".
- Inventory Write-off → "קילוף מלאי" ("peeling"); Inventory Write-offs → "המחקות מלאי" (not a word); New Write-off → "פסד חדש" (first letter missing). Suggested: "מחיקת מלאי".
- Bill of materials → "חשבונית של חומרים": "invoice of materials". Suggested: "עץ מוצר". Manual (valuation method) → "מדריך": a guide; suggested: "ידני".
- Forecasts → "חזיות" ("fronts", or "bras"); New Forecast → "חזית חדשה" ("new front"), while Forecast → "תחזית" is right. Operating activities → "פעילות המבצע" ("activity of the operation"); suggested: "פעילות שוטפת".
- Fixed assets - loss on disposal → "נכסים קבועים - הפסד בהפקעה" ("expropriation"); Intangible assets - loss on disposal → "נכסים בלתי מוחשיים - הפסד מהתמחור" ("pricing"); Disposed → "הושמד" ("destroyed"); Disposed fixed asset → "נכס קבוע שהושלך" ("thrown away"); Disposed intangible asset → "נכס בלתי מוחשי שהושהה" ("suspended"); Date of disposal → "תאריך של ביטול" ("cancellation"). Suggested: "גריעה" or "מימוש".
- Subject (email) → "נושה": "creditor", a typo for "נושא". Port → "נמל": a sea port. Theme / Themes → "נושא" / "נושאים": "topic"; suggested: "ערכת עיצוב".
- Contributions (payslip) → "תרומות": donations; suggested: "הפרשות מעסיק". Pass-through (100%) → "עבירה (100%)": "offence". None → "אף אחד": "nobody". Accepted → "מקובל": "customary". Partially Invoiced → "חשבונית חלקית": a noun, "partial invoice". Vacuum → "ואקום". Bank account → "מס' חשבון בנק": "bank account no.".
- Customer Statements (Transactions) → "דין לקוחות (עסקאות)" ("customers' law"); Customer Statements (Unpaid Invoices) → "הצהרות לקוח (חשבוניות שלא שולמו)"; Supplier Statements → "הצהרות ספקים": "declarations". Statement → "כרטסט" and Customer Statements → "כרטסט לקוח": typo for "כרטסת".
- Purchase Quotes → "ציטוטים לרכישה" and Quotes → "ציטוטים": citations from a text. Purchase Order → "הזמנה רכש": ungrammatical. Purchase Orders → "הזמנות": drops "purchase", same as Orders.
- Paid from → "שולם מאת"; From → "מאת": the sender sense, wrong for locations and date ranges. Where → "איפה…". Received in → "התקבל": same as Received.
- Qty to receive → "כמות לקבלת": cut short. Unit cost → "עלויות יחידה": plural. Hourly rate → "שכר שעתי": an hourly wage, not a billing rate.
- Division → "חלוקה" ("distribution"); Divisions → "חֲלָקוֹת" (with vowel points; "plots of land"); New Division → "חטיבה חדשה"; Division Exception Report → "דוח חריגים של המחלקה"; Interdivisional loan → "הלוואה בין מחלקותית": four words for one thing. Suggested: "חטיבה".
- Chart of Accounts → "חשבונות": just "accounts". Retained earnings → "רווחים מוחזקים": word for word; usual: "עודפים".
- Taxable Purchases per Supplier → "רכישות מס על פי ספק": "tax purchases". Tax Reconciliation → "איזון מסים" ("balancing of taxes").
- Obscure mode is on. Financial figures are concealed. → "מצב מוסתר מופעל. המספרים הכלכליים מוסתרים.": "economic numbers"; should be "כספיים".

Two English terms, one Hebrew word
- Credit Notes and Available credit → both "אשראי זמין".
- General Ledger Summary and Tax Summary → both "סה"כ מס".
- Sales Invoices, Sales Invoice (singular) → both "חשבוניות מס"; Invoice → "חשבונית מס".
- Placement and Position → both "מיקום". Income and Earnings → both "הכנסות".
- Sales Quote and Quote → both "הצעת מחיר". Narration → "תיאור" and Description → "תאור" (two spellings of one word).

Inconsistent
- Sales Invoice → "חשבוניות מס" but New Sales Invoice → "חשבונית מכירה חדשה" and Sales Invoice Totals by Customer → "סהכ חשבוניות מכירה לפי לקוח".
- Journal Entries → "יומן פעולות" but Journal Entry → "פקודת יומן"; General Ledger Transactions → "פעולות יומן ראשי".
- Accounts payable → "חשבונות לתשלום" (word for word) next to Accounts receivable → "חייבים ויתרות חובה" and Aged Payables → "גיול זכאים".
- Inventory Items → "פרטי מלאי" ("inventory details", missing a letter) but Inventory Item → "פריט במלאי". Goods Receipts → "קבלות סחורות" but Goods Receipt → "קבלת סחורה".
- Sales Quotes → "הצעות מסחריות" but Sales Quote → "הצעת מחיר". Sales Orders → "הזמנות מכירות" but Sales Order → "הזמנת מכירה". Purchase Invoice → "חשבונית רכישה" but New Purchase Invoice → "חשבונית רכש חדשה".
- Expense Claims → "תביעות הוצאות" ("lawsuits"); account → "דרישות הוצאות"; New Expense Claim → "טענה להוצאה חדשה"; Expense Claim Payers → "תובעי הוצאות" ("claimants", not payers).
- Billable Time → "זמן לחיוב" but Billable time → "זמן חייב". Billable Expenses → "הוצאות חייבות" but Billable expenses → "הוצאות ניתנות לחיוב".
- Late Payment Fee → "דְמֵי אִיחוּר בתשלום" (with vowel points); Late Payment Fees → "דמי תשלום מאוחר"; New Late Payment Fee → "דמי תשלום מאוחרים חדשים".
- Bank Rules → "חוקי הבנק"; Receipt Rules → "חוקי קבלה"; Payment Rules → "חוקי תשלום" ("laws"), but Receipt Rule → "כלל קבלה".
- Batch Recode → "קידוד מחדש באצווה"; Batch Update → "עדכון מרובה"; Batch Create → "יצירת אצווה".
- Fixed assets, at cost → "נכסים קבועים, במחיר המקורי" but Intangible assets, at cost → "נכסים בלתי מוחשיים, לפי המחיר" (usual: "בעלות"). Intangible asset → "נכס לא מוחשי" but Intangible Assets → "נכסים בלתי מוחשיים". Fixed Assets → "נכסים קבועים" (usual: "רכוש קבוע").
- Accrual basis / Cash basis → "חשבונאות צבירה" / "חשבונאות מזומן" (usual: "בסיס צבירה" / "בסיס מזומן").
- Amounts are tax inclusive → "כולל מע"מ" (VAT only, drops "amounts") but Amounts are tax exclusive → "הסכומים הם ללא מיסים".
- Reconciled → "מאוזן" ("balanced") but Not reconciled → "לא מתואם"; Bank Reconciliation → "התאמת חשבון בנק".
- Pending withdrawal → "ממתין למשיכה" but Pending deposit → "הפקדה ממתינה". Gross pay → "תשלום ברוטו" but Net pay → "שכר נקי". Income group → "קבוצת הכנסה" but Expense group → "קבוצת הוצאות".
- Reference → "אסמכתא" but Automatic reference → "הפניה אוטומטית". Emails → "דואר אלקטרוני" but Email → "דוא"ל".
- Realized Gain → "רווח ממשי" ("real profit"). Realized investment gains (losses) → "רווחי הון מהשקעות": drops "realized" and "(losses)".
- Recurring Transactions → "עסקאות חוזרות ונשנות" but Transactions → "פעולות".
- Import Business → "יבוא עסק" (a noun) but Add Business → "הוסף עסק" (imperative); Clone → "שכפול" (a noun among imperative buttons).

Typos and corrupted strings
- Message body → "גוף ההודעה" and Overpaid → "עודפים": both strings start with an invisible direction mark and a space.
- Exclude from copying or cloning → "למעט מהעתקה או שכפול": the string itself is wrapped in quotation marks.
- Abbreviation without its mark: Fixed total → "סהכ קבוע"; Show totals for the period → "הצג סהכ לתקופה"; elsewhere "סה"כ".
- Intangible Asset Summary → "תקציר הנכסים הבלתי מחשים" (מוחשיים). and → "וְ" (with a vowel point).
- Can have pending transactions → "יכול להיות לו עסקאות בהמתנה": wrong agreement. Less than → "פחות מ" but More than → "יותר מ-". Find & recode → "מצא & שנה קוד".
- Impersonate → "התחזות ל": ends in a dangling preposition. Enabled → "מאופשר". Server Edition → "מהדורת שרתים" ("servers edition"). Administrator → "מנהלן" (an office administrator). Custom % → "אישי %" ("personal %").
- Are you sure? → "האם את/ה בטוח/ה?": slashed gender forms.

## Croatian

Likely wrong
- Lock Date → "Datum izvršenja": means "execution date". Suggested: "Datum zaključavanja".
- From / To → "Šalje" / "Prima": "sends" / "receives", the email sense; wrong for report periods ("Od" / "Do") and for locations on transfers, delivery notes and goods receipts ("Iz" / "U").
- Restricted user → "Korisnik nema pravo pristupa": an error message ("user has no access right"), not a role name. Suggested: "Ograničeni korisnik".
- Billable time - invoiced → "Rok dospijeća - naplaćeno": "due date - charged". Suggested: "Naplativo vrijeme - fakturirano".
- Billable time → "Naplaćeno vrijeme": "time already charged", the opposite of billable. Billable Time → "Vrijeme naplate"; New Billable Time → "Novo vrijeme naplaćeno utrošeno vrijeme" (garbled); Billable Time Summary → "Sažetak fakturiranog vremena". Suggested: "Naplativo vrijeme" throughout.
- Uncategorized Payments → "Nekategorizirane uplate": "uplate" are money received. Suggested: "Nekategorizirane isplate".
- Manual (valuation method) → "Priručnik": a handbook. Suggested: "Ručno".
- Wages & salaries → "Obveze prema zaposlenima i druge obveze": "liabilities to employees and other liabilities", a liability name on an expense account.
- Withholding tax payable → "Plaćanje poreza po odbitku": "payment of withholding tax". Suggested: "Obveze za porez po odbitku".
- Expense Claim Payers → "Plaćanje potraživanja troškova": "payment of", not "payers".
- Tax payable → "Obveze za porez na dodanu vrijednost": narrows tax to VAT.
- Fixed assets, at cost → "Nepokretna imovina, po cijeni": "nepokretna imovina" is real estate; "po cijeni" is "at price". Suggested: "po trošku nabave".
- Disposed → "Raspolagao": a verb form, "he had at his disposal". Suggested: "Otuđeno". Disposed fixed asset → "Otpisana osnovna sredstva" and Date of disposal → "Datum otpisa" use "otpis" (write-off) for disposal.
- Opening balance → "Početna bilanca": "opening balance sheet". Suggested: "Početno stanje".
- Negative inventory clearing → "Negativno čišćenje zaliha" and Cleared balance → "Očišćeni saldo": "čišćenje" is cleaning.
- Settlement amount → "Iznos nagodbe": a legal settlement. Suggested: "Iznos podmirenja".
- Rounding expense → "Zaokruženi trošak": "rounded expense".
- Customer Statements (Transactions) → "Izjave kupaca (Transakcije)"; Supplier Statements (Unpaid Invoices) → "Izjave dobavljača (Neplaćene fakture)": "izjava" is a declaration. Suggested: "Izvodi". Cash Flow Statement → "Izjava o novčanom tijeku"; suggested: "Izvještaj o novčanom toku".
- Custom sales invoice title → "Naslov prilagođene prodajne fakture"; Custom credit note title → "Naslov prilagođene kreditne napomene": "title of the customized invoice", and "kreditna napomena" ("credit remark") is not the name of a credit note.
- Number Custom Fields → "Broj Prilagođenih Polja": "number of custom fields".
- Withholding Tax Receipts → "Primitci poreza po odbitku": "takings of withholding tax". Suggested: "Potvrde o porezu po odbitku".
- Item (payslip line) → "Artikl"; Item code → "Šifra artikla"; Item name → "Naziv artikla": "artikl" is a stock item, but these also label payslip lines and fixed assets.
- Sales Invoice Totals by Customer → "Ukupni prihodi po kupcu" (and by Item, by Custom Field): "total income".
- Realized investment gains (losses) → "Kapitalni dobici na investicijama": drops "realized" and "(losses)".
- Special Accounts → "Analitička konta": in bookkeeping this means any subledger account.
- Suspense → "Prijelazni konto": the usual word for a clearing or transit account.
- Bill of materials → "Kartica materijala": "kartica" is also the word for a tab.
- Received in / Paid from → "Račun odobrenja" / "Račun terećenja": unclear bank jargon ("credit account" / "debit account"). Paid by → "Platio/la".
- Impersonate → "Pretvarati se" ("to pretend"); Vacuum → "Vakuum"; Obscure Mode → "Nejasan način" ("unclear way"); Alias → "Pseudonim"; Actual → "Trenutno" ("currently"); Budget → "Proračun" (a government budget); Reverse charged → "Obrnuto naplaćeno"; Pass-through (100%) → "Prolaz (100%)".
- Name → "Ime": a person's name; objects need "Naziv". Balance due → "Saldo dugovanja"; Coming due → "Dospijeće roka"; Aged Receivables → "Potraživanja u dospjeću" ("receivables falling due"); Trial Balance → "Probna bilanca" (usual: "bruto bilanca").

Two English terms, one Croatian word
- Tax Code and Tax rate → both "Porezna stopa": code and rate cannot be told apart.
- Depreciation Entries and Amortization Entries → both "Unosi amortizacije".
- Expense Claims and Expense Claim → both "Potraživanja za troškove".
- Qty owned → "Količina na zalihama", Qty on hand → "Količina na raspolaganju", Qty available → "Dostupna količina": the last two both read "available quantity".

Typos and corrupted strings
- Share of profit → "Rapodjela dobiti" (Raspodjela). Closing balance as per balance sheet → "Završnjo stanje prema bilanci" (Završno).
- Send a copy of every email to this address → "Pošalji kopiju svekog email-a na ovu adresu" (svakog).
- Inventory - cost → " Troškovi prodane robe": the string starts with a space.
- Wrong gender: New Sales Order → "Novi narudžba kupca" (Nova); Last Bank Reconciliation → "Posljednja bankovna usklađivanje"; Direct method → "Direktan metoda".
- Ungrammatical: Fixed total → "Fiksni ukupno"; If paid within → "Ako plaćeno unutar"; Groups to collapse → "Grupe za srušiti" ("groups to knock down"); Qty to order → "Količina za naručiti"; Find & recode → "Naći i ponovno kodirati".
- Imperatives as checkbox labels: Enforce multi-factor authentication → "Provedite višefaktorsku autentifikaciju"; Lock accounting periods → "Zaključajte računovodstvene periode"; Do not verify TLS certificate → "Ne provjeravajte TLS certifikat".
- Serbian forms: Email → "Elektronska pošta" (Croatian: "Elektronička"); Column → "Kolona" but Edit columns → "Uredi stupce"; Add line → "Dodaj liniju" and Line number → "Broj linije" but Line → "Red".
- English-style Title Case: "Ponude za Kupnju", "Strane Valute", "Zastarjele Značajke", "Nove Korisničke Dozvole", "Pregled Dobavljača".
- All-caps names with prefixes read badly inside sentences: Balance Sheet → "BILANCA"; Assets → "IMOVINA"; Equity → "KAPITAL"; Liabilities → "PASIVA - Obveze"; Income → "PRIHODI"; Expenses → "TROŠKOVI I RASHODI"; Profit and Loss Statement → "RDG - Račun dobiti i gubitka".

Inconsistent
- Debit Note → "Knjižna nota - Financijsko zaduženje dobavljača" (very long for a tab) but New Debit Note → "Nova knjižna nota - Financijsko terećenje dobavljača".
- Expense Claims → "Potraživanja za troškove"; account → "Rashodi potraživanja"; New Expense Claim → "Novi obračun troškova"; Expense Claims Summary → "Rashod potraživanja ukupno".
- Control account → "Sintetički konto"; Control Accounts → "Kontrolni računi"; New Control Account → "Novi Kontrolni Račun".
- Business → "Poslovanje" ("business activity") but Business Details → "Pojedinosti o poduzeću".
- Payments (tab) → "Plaćanja" but Payment → "Isplatnica"; Receipts → "Uplatnice" but Receipt Rules → "Pravila Primitka". Pending deposits → "Uplate na čekanju" but Pending withdrawals → "Plaćanja na čekanju".
- Bank Reconciliation → "Bankovno usklađenje"; Bank Reconciliations → "Bankovne usklade"; New Bank Reconciliation → "Nova bankovna usklada".
- Fixed Assets → "Osnovna sredstva"; Fixed assets, at cost → "Nepokretna imovina, po cijeni"; Fixed assets - loss on disposal → "Dugotrajna imovina - gubici kod otpisa", while Intangible assets - loss on disposal → "Nematerijalna imovina - gubitak od prodaje".
- Delivery Notes → "Otpremnice" but Also acts as delivery note → "Također djeluje kao dostavnica" and Qty to deliver → "Količina za dostavu". Goods Receipts → "Primke" but Also acts as goods receipt → "Također djeluje kao prijem robe".
- Divisions → "Podjele" ("partitions"); Division → "Odjel"; New Division → "Nova Divizija".
- Capital Accounts → "Kapitalni računi"; Capital Account → "Račun kapitala"; Capital subaccounts → "Podračun kapitala".
- Late Payment Fees (tab) → "Naknade za kašnjenje plaćanja"; Late Payment Fee → "Naknada za zakašnjelo plaćanje"; account → "Kamate na zakašnjela plaćanja" ("interest").
- Customer Portal → "Portal za Klijente"; Customer Portals → "Portali Kupaca"; New Customer Portal → "Novi Portal za Kupce".
- Batch Operations → "Skupne operacije"; Batch Create → "Serijsko kreiranje"; Batch Recode → "Grupno ponovno kodiranje".
- Extensions → "Ekstenzije" but Extension → "Produžetak" (an extension cord or extra time).
- Inventory Kits → "Inventar - kompleti"; Non-inventory Items → "Stavke izvan inventara"; Inventory Items → "Artikli"; Inventory Locations → "Robna skladišta".
- Inventory Unit Costs → "Troškovi jedinice zaliha" but Unit cost → "Jedinični trošak".
- Singular for a plural tab: Payslips → "Obračunska lista"; Customer Statements → "Konto kartica kupca"; Inter Account Transfers → "Prebacivanje novčanih sredstava".

## Chinese (Traditional, Taiwan)

Wrong script or character form (Simplified or Japanese-form characters in a Traditional file)
- Inventory Cost Correction → "存货成本更正"; Inventory Costing Calculation Worksheet → "存货成本计算工作表"; New Inventory Unit Cost → "新的存货单位成本";
  Inventory Unit Cost → "库存单位成本"; Currency Revaluation Worksheet → "货币重估工作表"; Standard cost → "标准成本": all Simplified Chinese.
- Custom Inventory Location → "自定义库存位置"; New Custom Inventory Location → "新增自定义库存位置": Simplified.
- Cash & cash equivalents → "現金帳戸": Japanese-form "戸" (should be "戶"), and it means "cash account". Suggested: "現金及約當現金".
- Fixed Assets / Fixed asset → "固定資産"; New Fixed Asset → "新增固定資産"; Net assets → "淨資産"; Item code / Item name → "産品編號" / "産品名稱":
  Japanese-form "産" (should be "產"; the account labels such as "固定資產，成本價" use the right one).
- New Customer → "新增客戸"; Customer Statements → "客戸對帳單": "戸" again.
- New Depreciation Entry → "新増折舊分錄"; New User → "新増使用者"; New Recurring Payslip → "新増經常性薪資單": Japanese-form "増" (should be "增").
- Tax → "税項"; Tax Audit → "納税審計"; Tax Reconciliation → "税項調節"; Tax Transactions → "税項交易項目": "税" (should be "稅", as in Tax Code → "稅項").
- Message body → "内文"; Test Message → "測試内文": "内" (should be "內").

Likely wrong
- Business / Businesses → "商業": means "commerce". Suggested: "企業". Also Business Details → "商務詳述", Import Business → "匯入商業資料",
  Restore Business → "恢復業務" (a third word), Remove Business → "刪除商業" ("delete").
- Chart of Accounts → "帳項": not a term. "會計科目表".
- Accounting method → "會計準則": "accounting standards". "會計基礎".
- Opening balance → "未結餘額": "outstanding balance". "期初餘額".
- Rate → "匯率": "exchange rate", but the label is also the tax rate ("稅率"). Multiple rates → "多重利率": "interest rates".
- Aged Receivables / Aged Payables → "逾期應收款項" / "逾期應付款項": overdue, not aged. "應收帳款帳齡分析" / "應付帳款帳齡分析".
- Fixed assets, accumulated depreciation → "累進固定資產折舊": "progressive". "固定資產累計折舊".
- Earnings (payslip) → "盈餘": the retained-earnings sense. "所得". Contributions → "貢獻", although Contribution → "提撥".
- Line description → "線描述": a drawn line. "明細行說明".
- Manual (valuation method) → "手冊": a handbook. "手動".
- Reorder point → "重新排序點": "re-sorting point". "再訂購點".
- Freight-in → "進口貨運": "import freight". "進貨運費". Acquisition cost → "採購成本": "purchase cost". "取得成本".
- Column → "列"; Edit columns → "編輯列": in Taiwan "列" is a row. "欄".
- Where → "哪裡" ("at what place"); To → "致" (the letter "To"; a period end is "至"); From → "由"; By → "由", Net → "淨" (due date options).
- Impersonate → "模仿" ("imitate"); Vacuum → "真空"; Port → "TCP/IP" ("連接埠");
  Enforce multi-factor authentication → "執行多因素認證" ("carry out", should be "強制").
- Capital Accounts Summary → "基本帳戶摘要": "basic accounts". "資本帳戶摘要".
- Taxable Purchases per Supplier → "應課稅銷入額": "銷入" is not a word. Tax Summary → "總稅額": "total tax".
- Customer Summary / Supplier Summary → "客戶對帳單" / "供應商對帳單": "statement", the name of a different report.
- Email (field name) → "發送電子郵件": "send email". Exact amount → "正確款額": "correct amount". Are you sure? → "確定變更？": "confirm the change?".
- Motor vehicle expenses → "交通費用": "transport expenses".
- Inventory Transfer(s) → "庫存異動": "inventory movement". "庫存調撥".
- Disposed → "處理了": "dealt with". "已處分". Fixed assets - loss on disposal → "固定資產 - 報廢虧損": "scrapping loss". "處分損失".
- Realized investment gains (losses) → "投資的資本利得": drops "realized" and the losses.
- Reverse charged → "反向收費" ("反向課稅"); Pass-through (100%) → "直通 (100%)"; Layout → "設計" ("design"); Next → "下一項" ("next item").
- Qty to deliver / Qty to receive / Qty on order / Qty to be available → "送貨數量" / "接收數量" / "訂單數量" / "應供應的數量": the "still to" sense is lost.
- Trial Balance → "資產負債試算表": "balance sheet trial balance". "試算表".
- Suspense → "暫計帳簿": "provisional ledger". "暫記帳戶".
- Received in / Paid from → "收入帳戶" / "支出帳戶": read as "income account" / "expense account".
- Subject → "標題" ("title"; "主旨"); Add → "加"; Add line → "加行"; Form Defaults → "表格預設值"; Drawings → "提用".
- Employee clearing account → "員工結算帳": cut short.

Two English terms, one Chinese word
- Credit Note → "信用票據" ("credit instrument") but New Credit Note → "新增折讓單", and Debit Note → "折讓單": the two documents cannot be told apart.
  Suggested for Credit Note: "貸項通知單".
- Tax Code → "稅項" and Tax → "税項": the same word.
- Add Business and Create New Business → both "新增商業".
- Customer Statements (Unpaid Invoices) and Supplier Statements (Unpaid Invoices) → both "未付帳單".
- Narration and Description → both "說明". Label and Tabs → both "標籤". Clone → "複製" next to Copy to → "複製到".

Inconsistent
- Invoice → "帳單" (Taiwan usually says "發票") but Closed invoice → "已關閉的發票", Invoice Amount → "發票金額", Invoice Status → "發票狀態",
  Custom sales invoice title → "自訂銷售發票標題".
- Customers → "顧客" but Customer → "客戶". Control Accounts → "控管帳戶" but Control account → "統制帳戶". Income → "收益" but Income group → "收入群組".
- Custom Fields → "自訂項目"; New Custom Field → "新增自定項目"; Text Custom Fields → "文字自訂欄位"; Checkbox Custom Fields → "複選框自定義欄位".
- Delivery Notes → "出貨單" but Also acts as delivery note → "也作為送貨單". Goods Receipt → "貨品入庫" but Also acts as goods receipt → "也可作為貨物收據".
- Receipts → "收款"; Uncategorized Receipts → "未分類收入" ("income"); Receipt Rules → "收據規則" (a paper receipt).
- Bank Reconciliation → "核對帳目"; Bank Reconciliations → "對帳紀錄"; Reconciled → "已核帳".
- Amortization → "攤銷"; Amortization Entries → "攤提紀錄"; New Amortization Entry → "新增攤銷帳項".
- Late Payment Fees (tab) → "過期付款手續費" but account → "逾期付款手續費".
- Footers → "頁尾" but Footer → "註記". Inventory Location → "庫存位置" but Inventory Locations → "庫存地點".
- Fixed assets, at cost → "固定資產，成本價" but Intangible assets, at cost → "無形資產，原價". Payslip Items → "薪資項目" but New Payslip Item → "新增薪資單項目".
- Users → "使用者" but User Permissions → "用戶權限", Restricted user → "限制用戶". Reports → "報表" but Custom Reports → "自訂報告".
- Profit → "盈利" but Revised profit → "修訂後利潤". Full access → "所有權限" but Custom access → "自訂存取". Reference → "編號" but Automatic reference → "自動參照".
- Recurring Sales Orders → "重複銷售訂單" but Recurring Sales Order → "定期銷售訂單"; Recurring Purchase Order → "定期採購訂單" but
  Recurring Purchase Orders → "定期購買訂單".
- Mainland or Hong Kong wording next to Taiwan wording: Server Edition → "服務器版" ("伺服器版"); Cloud Edition → "雲版" ("雲端版");
  Customer Portal → "客戶門戶"; Email template → "電子郵件模板" but Custom template → "自訂範本"; Credit limit → "信貸上限"; Statement balance → "月結單餘額".

## Norwegian Bokmål

Likely wrong
- Purchase Invoice(s) → "Transport faktura" / "Transport fakturaer": "transport invoice". "Kjøpsfaktura" (New Purchase Invoice is already "Ny kjøpsfaktura").
- Aged Receivables / Aged Payables → "Forfalt transportbetalinger" / "Forfalt transportgjeld": "overdue transport payments / transport debt".
  Suggested: "Aldersfordelte kundefordringer" / "Aldersfordelt leverandørgjeld".
- Inventory on hand → "Eiendeler": identical to the group Assets. "Varelager", "Varebeholdning".
- Intangible assets - amortization → "Netto eiendeler"; Intangible assets - loss on disposal → "Netto eiendeler - tap": "net assets", the same as Net assets.
- Rounding expense → "Utgiftskrav": means "expense claim", and is also what Expense Claim shows.
- Retained earnings → "Overskudd": means "profit". "Opptjent egenkapital".
- Account (field and column) → "Kontoplan": means "chart of accounts". "Konto".
- Cash basis → "Kontantbeholdning" ("cash holdings"); Accrual basis → "Periodiseringsgrunnlag". Usual: "Kontantprinsippet" / "Periodiseringsprinsippet".
- Rate → "Rate = Rate": broken string. "Sats".
- Production Order(s) → "Lagerpåfyll"; New Production Order → "Ny Lagerpåfylling": "stock replenishment". "Produksjonsordre".
- Bill of materials → "Produksjonskostnader": "production costs". "Stykkliste".
- Manual (valuation method) → "Håndbok": a handbook. "Manuell".
- Statement balance → "Uttalelsesbalanse"; Customer Statements (Unpaid Invoices) → "Kundeuttalelser (Ubetalte fakturaer)";
  Supplier Statements (Unpaid Invoices) → "Leverandøruttalelser (Ubetalte Fakturaer)": "uttalelse" is a spoken statement. "Kontoutdrag".
- Not reconciled → "Ikke forlikt": a legal settlement. "Ikke avstemt".
- Unbalanced → "Ubekreftet" ("unconfirmed"); Out of balance → "Utenfor balanse" ("outside the balance sheet"). "Ubalansert", "Ubalanse".
- Write-off → "Avrunding": "rounding". Negative inventory clearing → "Negativ varelageravstemming": "reconciliation".
- Pass-through (100%) → "Gjennomgang (100%)": "review".
- Capital Accounts → "Kapitalregnskap": "capital accounting" (the singular is "Kapitalkonto"). "Kapitalkontoer".
- Suspense → "Avregning": "settlement". "Interimskonto".
- Receipt(s) → "Kvittering(er)": a sales slip, not money received. "Innbetaling(er)".
- Drawings → "Trekk": also a payroll deduction. "Privatuttak".
- Employee clearing account → "Ansatt Lønnings Utbetaling": ungrammatical, reads "employee wage payout". "Mellomregning ansatte".
- Withholding tax payable → "Trekke skatt betalbar"; Withholding tax receivable → "Innhentbar forskuddstrekk";
  New Withholding Tax Receipt → "Ny tilbakeholds skatt kvittering": word for word, and three different words for what Withholding tax calls "Kildeskatt".
- Foreign exchange gains (losses) → "Valutagevinster (Tapt)": "(lost)". "(tap)".
- Realized investment gains (losses) → "Kapitalgevinster på investeringer": drops "realized" and the losses.
- Issue date → "Bilagsført" ("posted"); By (due date) → "Av"; General Ledger → "Finans"; Financial Statements → "Årsregnskap" ("annual accounts");
  Trial Balance → "Prøvebalanse" (usual: "Saldobalanse").
- Impersonate → "Utgir seg for"; Vacuum → "Vakuum"; Where → "Hvor…"; History → "Historie" ("Historikk").
- Payslip Totals per Item and Employee → "Lønnsslipp Totaler per Vare og Ansatt": "Vare" is a product.

Two English terms, one Norwegian word
- Fixed assets - depreciation, Fixed assets, accumulated depreciation and Intangible assets, accumulated amortization → all three
  "Anleggsmidler, akkumulert avskrivning". The first should be "Anleggsmidler - avskrivning"; the third says fixed assets.
- Earnings and Income → both "Inntekt".
- Qty on hand → "Tilgjengelig antall" and Qty available → "Tilgjengelig mengde": both "available".
- Production Order and Production Orders → both "Lagerpåfyll".

Typos and grammar
- Intangible Assets → "Imaterielle eiendeler" ("Immaterielle"); Credit limit → "Kredittgrensep"; Repairs and maintenance → "Reperasjoner og vedlikehold";
  Bank Reconciliation → "Bankavstemmning"; Email Settings → "Epost Instillinger"; sale or sale adjustment → "salg eller salgjustering".
- Danish forms: Depreciation Entries → "Afskrivningspostene"; Depreciation Entry → "Afskrivningsinnføring"; Depreciation rate → "Afskrivningssats";
  Depreciation Calculation Worksheet → "Afskrivningsberegning Arbeidsark"; Adjusted closing balance as per bank statement → "Justeret avsluttende saldo ...".
- Gender and number: New Late Payment Fee → "Ny Forsinkelsesgebyr"; New Inventory Location → "Ny Lagersted"; New Goods Receipt → "Ny mottak av varer";
  New Attachment → "Ny vedlegg"; Any amount → "Enhver beløp"; Fixed total → "Faste total"; Custom Reports → "Tilpasset Rapporter";
  New Fixed Asset → "Nye driftsmidler" (plural for one asset).
- Word order or missing words: Coming due → "Snart forfaller"; Add comparative column → "Legg komparativ kolonne"; Share of profit → "Overskudd distribusjon";
  Billable Time Summary → "Fakturerbar tidsammendrag"; Add line → "Legg til" (no "line").
- Infinitives on buttons and odd status forms: Customize → "Tilpasse"; Import → "Importere"; Clone → "Klone";
  Enforce multi-factor authentication → "Håndheve flerfaktorautentisering"; Paid in full → "BETALT"; Unpaid → "Ubetalte"; Delivered → "Leverte"; Cancelled → "Avlyst".
- Compounds split and capitalised: Inventory Item → "Lager Vare"; Business Details → "Firma Detaljer"; Form Defaults → "Skjema Standarder";
  User Permissions → "Bruker Tillatelser"; General Ledger Transactions → "Hovedbok Transaksjoner"; Payslip Items → "Lønnsslipp elementer";
  Email Templates → "E-post maler"; Inventory Profit Margin → "Lager Resultat Margin".
- Singular used for plural tab names: Tax Codes → "Skattekode"; Credit Notes → "Kreditnota"; Delivery Notes → "Pakkseddel"; Payslips → "Lønnsslipp";
  Sales Orders → "Ordre"; Access Tokens → "Tilgangstoken"; Foreign Currencies → "Utenlandsk valuta". Debit Notes → "Debetnotater" ("Debetnotaer").

Inconsistent
- Tax → "Avgift"; Tax Code → "Skattekode"; Tax payable → "Betalbar skatt"; Tax Reconciliation → "MVA-avstemming"; Tax Summary → "Sammendrag skatt og avgift";
  Taxable Purchases per Supplier → "Merverdiavgiftspliktige Kjøp per Leverandør" but Taxable Sales per Customer → "Skattbare Salg per Kunde".
- Expense Claims → "Ansattutlegg"; Expense Claim → "Utgiftskrav"; Expense claims (account) → "utlegg"; New Expense Claim → "Nytt refusjonskrav";
  Expense Claim Payers → "Utgifter Krav Betalere"; Expense Claims Summary → "Oppsummering av utgiftskrav".
- Businesses → "Bedrifter"; Create New Business → "Opprett ny virksomhet"; Import Business → "Importer virksomhet"; Business Details → "Firma Detaljer".
- Journal Entry / Journal Entries → "Postering" / "Posteringer" but Recurring Journal Entries → "Gjentakende Journaloppføringer".
- Inventory kit → "Inventarkit"; Inventory Kits → "Inventarsett"; New Inventory Kit → "Ny Lagerpakke" ("inventar" is furniture and fittings).
- Inventory Location → "Lagerplassering"; Inventory Locations → "Lagerlokasjoner"; New Inventory Location → "Ny Lagersted".
- Delivery Note → "Pakkseddel" but Also acts as delivery note → "Fungerer også som leveringsslipp". Goods Receipts → "Mottak av varer" but
  Also acts as goods receipt → "Kan også brukes som varemottak".
- Sales Quote → "Pristilbud" but Sales Quotes → "Tilbud". Credit Note → "Kreditnota" but New Credit Note → "Nytt kredittnotat".
- Customer Statements → "Kontoutdrag for kunde"; Customer Statement → "Kunde Oppstilling"; Customer Statements (Unpaid Invoices) → "Kundeuttalelser ...".
- Cleared → "Godkjent" ("approved") but Cleared balance → "Klarert saldo". Bank Reconciliation → "Bankavstemmning" but Bank Reconciliations → "Bankavstemninger".
- Inter Account Transfers → "Interne kontotransaksjoner" but New Inter Account Transfer → "Ny intern kontooverføring".
- Batch Create → "Masseopprettelse"; Batch Recode → "Masse-omkoding"; Batch Update → "Oppdatering av batch"; Batch Delete → "Slett i batch";
  Batch View → "Batchvisning"; Bulk Update → "Masseoppdatering".
- Amortization Entries → "Avskrivningsposter" but Amortization Entry → "Amortiseringspost". Division → "Avdeling" but New Division → "Ny divisjon".
- Advanced Queries → "Avanserte søk" but New Advanced Query → "Ny Avansert Forespørsel". Email Settings → "Epost ..." but Email Templates → "E-post ...".

## Spanish (Spain)

Likely wrong
- Vacuum → "Vacío": means "empty". "Compactar".
- Obscure Mode → "Modo oscuro": reads as dark mode, a different feature. Suggested: "Modo de ocultación".
- Custom expense account → "Cuento de gasto personalizada": typo, "cuento" is a tale. "Cuenta de gasto personalizada".
- Aged Receivables / Aged Payables → "Cuentas a cobrar vencidas" / "Cuentas a pagar vencidas": overdue only, but the reports also list items not yet due.
  Suggested: "Antigüedad de saldos de clientes" / "Antigüedad de saldos de proveedores".
- Retained earnings → "Reservas": in the Spanish chart of accounts reserves do not include the current result. "Resultados acumulados".
- Add → "Más": "more", not a verb. "Añadir".
- Expense Claim(s) → "Reclamación de gastos" / "Reclamaciones de gastos": sounds like a complaint. Spain says "Nota de gastos".
- By / Net (due date options) → "Por" / "Neto": meaningless in that place.
- Unpaid → "Impagado": implies a defaulted payment. "Pendiente de pago".
- Earnings (payslip) → "Ganancias": profits. "Devengos" (Gross pay is already "Total devengos").
- Tax Reconciliation → "Reconciliación de impuestos": should be "Conciliación".
- Realized investment gains (losses) → "Beneficios sobre inversiones": drops "realized" and the losses.
- New User Permissions → "Permisos de usuario nuevo": reads "permissions of a new user".
- Batch Recode → "Recode por lotes": half untranslated. "Recodificar por lotes". Batch View → "Vista de lotes": "view of batches".
- Impersonate → "Impersonar": anglicism. "Suplantar", "Iniciar sesión como".
- Pass-through (100%) → "Transferido (100%)": unclear. Reverse charged → "Inversión de sujeto pasivo" ("del sujeto pasivo"). Placement → "Localización" ("Ubicación").
- Show balances on cash basis → "Mostrar saldos base efectivo": ungrammatical, and Cash basis is "Criterio de caja".
- Hourly rate → "Tasa horaria" ("Tarifa por hora"). Rate / Multiple rates → "Tasa" / "Múltiples tasas" while Tax rate → "Tipo impositivo".
- Reorder point → "Punto de reorden": calque. "Punto de pedido". Operating activities → "Actividades de operación" (Spain: "de explotación").
- Non-inventory Item → "Artículo fuera de existencias"; Paid from → "Pagado de"; If paid within → "Si es pagado dentro de": word for word.

Two English terms, one Spanish word
- Qty on hand and Qty available → both "Cantidad disponible": two columns that cannot be told apart. Suggested for Qty on hand: "Cantidad física".
- Cleared and Reconciled → both "Conciliado"; Cleared balance → "Saldo conciliado". Suggested: "Compensado" / "Saldo compensado".
- Paid in full and Paid → both "Pagado".
- Depreciation Entries and Amortization Entries → both "Asientos de amortización"; Depreciation Calculation Worksheet and
  Amortization Calculation Worksheet → both "Hoja de trabajo de cálculo de amortización"; Depreciation rate → "Tasa de amortización" and
  Amortization rate → "Tasa de Amortización". The word is right in Spain for both, but the pairs need "(inmovilizado material)" / "(inmovilizado intangible)".
- Summary (the main tab) → "Informe" next to Reports → "Informes". "Resumen" (as in Payslip Summary → "Resumen de nóminas").
- Suspense → "Sin clasificar" next to Uncategorized → "Sin categorizar". "Cuenta transitoria".
- Drawings → "Retiros" and Pending withdrawals → "Retiros pendientes": one word for owner's drawings and bank withdrawals.

Typos
- Supplier Statements (Unpaid Invoices) → "Extractos de Proveedor (Facturas pendientes de pago)s": stray "s" at the end.
- Pending deposit → "Deposito pendiente": missing accent.
- Custom credit note title → "Título nota de crédito personalizado"; Line description → "Descripción línea": missing "de".

Inconsistent
- Purchase Orders (tab) → "Pedido de compra" (singular) but Purchase Order → "Orden de compra", New Purchase Order → "Nueva orden de compra"; Sales Order → "Pedido de venta".
- Journal Entries → "Asientos del diario" but Journal Entry → "Asiento diario", New Journal Entry → "Nuevo asiento diario".
- Goods Receipt(s) → "Entrada de materiales" / "Entradas de materiales" but Also acts as goods receipt → "También actúa como recibo de mercancías".
  Delivery Note → "Albarán de entrega" but Also acts as delivery note → "Actúa también como albarán" (different word order too).
- Credit Notes (tab) → "Nota de crédito" (singular) and Credit Note → "Nota de Crédito", but Debit Notes → "Notas de débito".
- Sales Quotes → "Presupuestos" but Sales Quote → "Presupuesto de ventas"; Purchase Quotes → "Presupuestos de compras" but Purchase Quote → "Presupuesto de compra".
- Sales Invoice → "Factura de venta" but New Sales Invoice → "Nueva Factura de Ventas".
- Starting Balances → "Saldos de apertura" but New Starting Balance → "Nuevo Saldo Inicial".
- "costo" and "coste", "inventario" and "existencias" mixed: Inventory Cost Correction → "Corrección del Costo del Inventario";
  Inventory Unit Cost → "Costo unitario de inventario" but Inventory Unit Costs → "Costes Unitarios del Inventario"; Weighted average cost → "Costo promedio ponderado";
  Negative inventory clearing → "Liquidación de inventario negativo"; against Unit cost → "Coste por unidad", Inventory on hand → "Existencias físicas".
- Employee(s) → "Trabajador" / "Trabajadores" but Employee clearing account → "Cuenta de compensación de empleados".
- Contributions → "Cotizaciones" but Contribution → "Aportación".
- Withholding tax → "Impuesto retenido"; Withholding tax receivable → "Impuesto retenido a cobrar"; Withholding tax payable → "Retención de impuestos a pagar";
  Withholding Tax Receipts → "Recibos de retención de impuestos".
- Batch Create / Batch Update / Batch Delete → "Crear en lote" / "Actualizar en lote" / "Eliminar en lote" but Batch Operations → "Operaciones por lotes".
- Add Business → "Agregar Empresa" but Add line → "Añadir Línea"; Restore Business → "Restaurar negocio" and
  Create New Business without Template → "Crear nuevo negocio sin plantilla".
- Bank and Cash Accounts → "Cuentas de Efectivo y Bancos" but New Bank or Cash Account → "Nueva cuenta de banco o efectivo".
- Qty owned / Qty to deliver / Qty to receive → "Cant. poseída" / "Cant. a entregar" / "Cant. a recibir" (abbreviated) next to "Cantidad disponible".
- Amounts are tax inclusive → "Impuestos incluidos" but Amounts are tax exclusive → "Los importes son sin impuestos".
- Inventory Location → "Ubicación de existencias" but New Inventory Location → "Nueva localización de existencias".
- Disposed fixed asset → "Inmovilizado material retirado" but Disposed → "Dado de baja", Date of disposal → "Fecha de baja".
- Profit and Loss Statement → "Cuenta de pérdidas y ganancias" but Profit and Loss Statement Account → "Cuenta de Ganancias y Pérdidas".
- Investment Market Prices → "Precios del mercado de inversión" but New Investment Market Price → "Nuevo precio del mercado de inversiones".
- From / To → "De" / "A" while Until → "Hasta" ("Desde" would pair with it). Where / Group by / Order by → "Donde…" / "Agrupar por…" / "Ordenar por…" with a trailing "…".

## Bulgarian

Manager's Bulgarian translation is broadly unreliable: many core accounting labels have the wrong meaning, so this section is longer than most.

Likely wrong
- Trial Balance → "Междинен отчет": "interim report". "Оборотна ведомост".
- General Ledger → "Счетоводство": "accounting". "Главна книга".
- Inventory Write-offs → "Списание на запаси" ("списание" is a magazine); Inventory Write-off → "Списък на съхраняваните стоки" ("list of stored goods");
  Write-off → "Амортизация" ("depreciation"). Suggested: "Отписване на запаси", "Отписване".
- Payslip → "Заплатена разписка" ("paid receipt"); Payslips → "Служебни ведомости"; Payslip Items → "Елементи от заплатената разписка";
  New Payslip Item → "Нов елемент на заплатената лента"; New Payslip → "Нова Заплата" ("new salary"); Payslip Summary → "Обобщение на заплатените заплати".
  Suggested throughout: "Фиш за заплата", "Фишове за заплати".
- Earnings (payslip) → "Печалби": profits. "Начисления". Deduction → "Отстъпка": a discount (Deductions → "Удръжки" is right).
  Contribution(s) → "Принос" / "Приноси": a contribution to a cause. "Вноска" / "Вноски".
- Cost of sales → "Разходи за продажби": selling expenses. "Себестойност на продажбите".
- Inventory - sales → "Инвентаризация - продажби": "инвентаризация" is a stock count. Inventory - cost → "Инвентар - стойност": "value", should be "себестойност".
- Wages & salaries → "Заплати и заплати": "salaries and salaries".
- Cash Flow Statement → "Декларация за парични потоци": a declaration. "Отчет за паричните потоци".
- Tax Reconciliation → "Сметка на данъци": "account of taxes". Tax Summary → "Данъчни резюме": number disagreement.
- Customer Statements (Unpaid Invoices) → "Изявления на клиенти (неплатени фактури)"; Supplier Statements (Unpaid Invoices) → "Изявления от доставчици (Неплатени фактури)":
  "изявления" are declarations. "Извлечения", as in Customer Statements (Transactions) → "Извлечения на клиента (Транзакции)".
- Aged Receivables → "Просрочени взимания": overdue, not aged, and misspelt ("вземания"). Aged Payables → "Просрочени задължения": overdue.
- Foreign exchange gains (losses) → "Печалби (загуби) от валутна търговия": "currency trading". "... от курсови разлики".
- Statement balance → "Баланс по сметката": "account balance". "Салдо по извлечението".
- New Fixed Asset → "Нов имот": "new real estate". Depreciation rate → "Стойност на амортизацията": "amount of depreciation".
- Disposed → "Изхвърлен" ("thrown away"); Disposed fixed asset → "Прибран дълготраен актив" ("put away"); Date of disposal → "Дата на списване".
  Usual: "отписан", "отписване".
- Consideration received → "Получено възнаграждение": "remuneration".
- By (due date option) → "От": "from". "До".
- Billable Expenses → "Наплащащи се разходи": not a word. Billable expense → "Издръжка по сметка" ("upkeep on account"). Billable expenses (account) → "Разходи за таксуване".
  New Billable Time → "Ново създадено работно време" ("newly created working time").
- Add non-inventory cost into production → "Добавете стойността на несъхраняваните стоки в производството": "add the value of goods not stored".
- Import (button) → "Внос": import of goods. "Импортирай". Support → "Подкрепа" (moral support; "Поддръжка"). Vacuum → "вакуум".
  Batch Create → "Създаване на партида" (a lot of goods). Pass-through (100%) → "Минаване (100%)". Where → "Къде…".
- Number Custom Fields → "Номер на персонализирани полета": "number of the custom fields". Date & Number Format → "Формат на дата и номера" ("номера" are reference numbers).
- Employee clearing account → "Сметка за изчистване на служители": "account for cleaning employees". "Разчети с персонала".
  Negative inventory clearing → "Изчистване на негативните наличности".
- Realized investment gains (losses) → "Капиталова печалба от инвестиции": drops "realized" and the losses.
- Form Defaults → "Формуляр по подразбиране": "default form". "Стойности по подразбиране".
- Email (button) → "е-Адрес": "e-address". Next → "Следващ" ("Напред"). Line → "Линия": a drawn line (Add line → "Добави ред").
- Reconciled → "Изравнени сметки": "evened-out accounts". Closing balance → "Затваряне на баланс": "closing of the balance".

Two English terms, one Bulgarian word
- Qty on hand and Qty available → both "Налично количество". Suggested for Qty on hand: "Количество на склад".
- Unit cost and Unit price → both "Единична цена". Suggested for Unit cost: "Единична себестойност".
- Accounts payable and Liabilities → both "Задължения".
- Depreciation Entries and Amortization Entries → both "Записи за амортизация": two tabs with one name.
- Username and User → both "Потребител". Narration and Description → both "Описание".
- Expense Claim and Expense Claims (tab) → both "Искане за разход" (singular).
- Clone → "Копирай" next to Copy to → "Копиране в".

Wrong script, typos and corrupted strings
- Investment → "Investitsiya": Latin transliteration. "Инвестиция".
- Book value → "Счетоводна стоимост": "стоимост" is Russian. "Балансова стойност". Purchase Quotes → "Покупателски оферти": Russian-style adjective.
- Revised profit → "Коригиранa печалба": a Latin "a" inside the Cyrillic word.
- Ungrammatical: New Attachment → "Ново прикачен файл"; New Intangible Asset → "Нов не материален актив"; New Forecast → "Нов прогноз";
  Not reconciled → "Не е усъгласено"; Qty owned → "Количество притежавани"; Qty reserved → "Количество резервирано"; New Total → "Нов общо";
  Fixed total → "Фиксиран общо"; Also acts as goods receipt → "Служи и като стока разписка".
- Sales Invoice Totals by Customer, New Inventory Kit and Inventory kit end with a line break; Capital Accounts Summary starts with a space.
- First-person verbs as button labels: Recalculate → "преизчислявам"; Hide → "Скривам"; Impersonate → "Представям се за". Plural imperatives on checkboxes:
  Lock accounting periods → "Заключете счетоводните периоди"; Enforce multi-factor authentication → "Прилагайте многофакторно удостоверяване".
- Create & add another → "Създай & добави още един": ampersand kept. Classic Custom Fields → "Класически Потребителски Полета": English capitalisation.

Inconsistent
- Receipt → "Касов бон" (a till slip); Receipts → "Разписки"; New Receipt → "Нова Разписка"; Uncategorized Receipts → "Некатегоризирани Приходи" ("income");
  Receipt Rules → "Правила за получаване".
- Tax Code → "Тип данък" but Tax Codes → "Данъчни кодове", New Tax Code → "Нов данъчен код".
- Control account → "Контролен акаунт", New Control Account → "Нов контролен акаунт", New Special Account → "Нов специален акаунт" ("акаунт" is a user account)
  but Control Accounts → "Контролни сметки".
- Starting Balances → "Начални баланси"; Starting balance → "Начален баланс"; New Starting Balance → "Ново начално салдо"; Opening balance → "Начално салдо";
  Cleared balance → "Изчистен баланс"; Actual balance → "Фактически баланс"; while Balance → "Салдо".
- Sales Invoice → "Фактура"; Sales Invoices → "Издадени фактури"; New Sales Invoice → "Издаване на нова фактура".
- Sales Quote → "Търговска оферта"; Sales Quotes → "Оферирани цени" ("offered prices"); New Sales Quote → "Нова котировка".
- Purchase Order → "Ордер за покупка" but Purchase Orders → "Поръчки". Production Order → "Заповед за производство" but Production Orders → "Производствени поръчки",
  New Production Order → "Нова поръчка за производство".
- Credit Note → "Кредитна нота"; Debit Note → "Дебитна бележка"; Custom credit note title → "Персонализирано заглавие на кредитно известие".
- Delivery Note → "Приемно-предавателен протокол" but Also acts as delivery note → "Служи и като товарителница".
  Goods Receipt → "Приемане на стоки"; Goods Receipts → "Приемани стоки"; New Goods Receipt → "Нова товарна разписка".
- Inventory Item → "Артикул от инвентара"; Inventory Items → "Стокови артикули"; Inventory on hand → "Материални запаси"; Inventory Kits → "Инвентарни комплекти";
  Inventory Cost Correction → "Корекция на разходите за инвентар"; Inventory Unit Costs → "Разходи за единица инвентар";
  New Inventory Location → "Ново място за инвентаризация" ("place for a stock count").
- Fixed assets, at cost → "Фиксирани активи, при стойност"; Intangible assets, at cost → "Нематериални активи, на стойност";
  Investments, at cost → "Инвестиции, по цена на придобиване"; Fixed asset (singular) → "Дълготрайни активи" (plural).
- Bank Reconciliations → "Банкови съгласувания"; Bank Reconciliation → "Банкова реконцилиация"; New Bank Reconciliation → "Нова банкова справка".
- Bank and Cash Accounts → "Банкови и парични сметки" but New Bank or Cash Account → "Нова банкова или кеш сметка". Bank Rules → "Правила на банката" ("the bank's rules").
- Withholding tax → "Удържан данък"; Withholding tax receivable → "Задържан данък за приемане"; Withholding tax payable → "Платим данък по източника";
  Withholding Tax Receipts → "Получаване на данъчни удържания".
- Expense Claim → "Искане за разход"; Expense claims (account) → "Искове за разходи" ("lawsuits"); Expense Claim Payers → "Платци на искове за разходи".
- Division → "Отдел"; New Division → "Ново отделение"; Interdivisional loan → "Междуотделенски заем".
- Custom Fields → "Персонализирани полета" but New Custom Field → "Ново потребителско поле". Reports → "Отчети" but Custom Reports → "Персонализирани доклади".
- Advanced Query → "Разширено търсене"; Advanced Queries → "Разширени заявки"; New Advanced Query → "Нова напреднала заявка".
- Batch Create → "Създаване на партида"; Batch Recode → "Партидно прекодиране"; Batch Delete → "Групово изтриване"; Batch Update → "Пакетно актуализиране";
  Batch View → "Пакетен изглед".
- Profit and Loss Statement → "Отчет за приходи и разходи" but Profit and Loss Statement (Actual vs Budget) → "Справка за печалби и загуби ..."; Income → "Доход".
- Accrual basis → "Текущо начисляване" but Cash basis → "Касова основа". Exchange Rates → "Курсове на валутите"; Exchange rate → "Обменен курс";
  New Exchange Rate → "Нов валутен курс".
- Late Payment Fees (tab) → "Такси за закъснели плащания"; account → "Такси за закъснение"; New Late Payment Fee → "Нова такса за закъснения в плащанията".
- Paid from → "Изплатено от" but Paid by → "Платено от". Footers → "Колонтитули" but Footer → "Долен колонтитул".
  Email Settings → "Настройки имейл" but Email Templates → "Шаблони за електронна поща". Reference → "Референтен №" but Automatic reference → "Автоматична референция".

## Catalan

Likely wrong
- Extensions → "Extensions en català es tradueix com "Extensions".": a translator's remark stored as the label ("Extensions in Catalan is translated as ..."). Should be "Extensions".
- Aged Receivables / Aged Payables → "Comptes per cobrar" / "Comptes per pagar": identical to the accounts Accounts receivable / Accounts payable; "aged" is lost.
- Journal Entries → "Ingressos del diari": "journal income". Suggested: "Assentaments comptables".
- Amount → "Quantitat": means quantity. "Import".
- Balance due → "Saldo vençut": "overdue balance". "Saldo pendent".
- Bill of materials → "Factura de materials": "factura" is an invoice. "Llista de materials".
- Drawings → "Girs": bank drafts. "Retirades". Share of profit → "Distribució de dividents": dividends, and misspelt. Funds contributed → "Capital pagat": "paid capital".
- Fixed assets - loss on disposal → "Pèrdua en diposit"; Intangible assets - loss on disposal → "Pèrdua en diposit d'actius intangibles": "diposit" is a deposit.
  "Pèrdua per baixa".
- Cleared → "Declarat": "declared" (Cleared balance → "Saldo liquidat"). Actual balance → "Saldo actual": reads as "current balance". "Saldo real".
- Inventory Write-offs → "Liquidacions d'inventari"; Write-off → "Liquidar"; Negative inventory clearing → "Liquidació negativa d'inventari":
  "liquidació" is a settlement or clearance sale, and is used for two different things. "Baixes d'inventari".
- Lock Date → "Dia de tancament": reads as closing day. "Data de bloqueig".
- Suspense → "Sense classificar": not the accounting term, and close to Uncategorized → "Sense categoria".
- None → "Ningú": "nobody". "Cap".
- To → "Per"; By → "Per": wrong for the end of a date range ("Fins a") and for a due date. From → "De" ("Des de").
- Vacuum → "Buit": means "empty". Impersonate → "Impersonar": not Catalan. Obscure Mode → "Mode Obscur": reads as dark mode.
- New Goods Receipt → "Rebut de Béns Nous" ("receipt of new goods"); New Customer Portal → "Portal del Nou Client" ("portal of the new customer");
  New User Permissions → "Permisos d'usuari nou": "new" attached to the wrong noun.
- Billable time - invoiced → "Factura de temps facturable": "invoice of billable time".
- Realized investment gains (losses) → "Beneficis sobre inversions": drops "realized" and the losses.
- Delivery Notes → "Notes sobre l'entrega": "remarks about the delivery".
- Pass-through (100%) → "Pas de traspàs (100%)": meaningless. Reverse charged → "Càrrega inversa" (usual: "inversió del subjecte passiu").
- Rate → "Taxa"; Multiple rates → "Multiples tarifes": "tarifes" are price lists, and the accent is missing. Usual for tax: "tipus".
- Paid from → "Pagament de": reads "payment of". Batch Update / Batch Delete → "Actualitzar lots" / "Esborrar lots": "update / delete batches".
- Net profit (loss) → "Utilitat neta (pèrdua)": calque. Accrual basis / Cash basis → "Base acumulativa" / "Base d'efectiu": calques
  (usual: "criteri de meritació" / "criteri de caixa"). Reorder point → "Punt de reordre".

Two English terms, one Catalan word
- Qty on hand and Qty available → both "Quantitat disponible". Suggested for Qty on hand: "Quantitat en existències".
- Depreciation rate and Amortization rate → both "Taxa d'amortització", while other fixed asset labels say "depreciació"
  (also Custom depreciation expense account → "Compte de despeses d'amortització personalitzat").
- Narration and Description → both "Descripció".

Typos, grammar and Spanish
- Profit and Loss Statement → "Resultats de guanys i pèdues": typo ("pèrdues"); usual "Compte de pèrdues i guanys". Trial Balance → "Balanç de prova" (usual: "Balanç de comprovació").
- Spelling: Suppliers → "Proveidors" ("Proveïdors"); Employee → "Traballador"; Starting balance → "Saldo incial"; Accepted → "Aceptat"; Subject → "Asumte";
  Request for quotation → "Solicitud de pressupost"; Growth → "Creciment"; Paid in full → "Pagat per complert"; Fixed total → "Total fixe";
  New Depreciation Entry → "Nova entreda de depreciació"; New Journal Entry → "Nou asentament al diari"; Fixed assets - depreciation → "Depreciació d'actius fixes";
  Amounts are tax exclusive → "Els importants són sense impostos" ("imports").
- Spanish: Out of balance → "Fuera de balanç"; Payslip → "Comprobant de pagament"; Payslip Items → "Items de nómina"; Paid in advance → "Pagament adelantat".
- Gender and number: New Control Account → "Nova Compte de Control"; New Special Account → "Nova compte especial"; Coming due → "Propera vençament";
  Indirect method → "Mètode indirecta"; New Custom Report → "Nous Informe Personalitzat"; New Theme → "Nous Temes";
  New Bank or Cash Account → "Nous comptes bancaris o en efectiu"; Purchase Invoice → "Factures de compres"; Credit Notes → "Notes de crèdits";
  Inventory Items → "Articles d'inventaris"; Written-off → "Donats de baixa".
- Missing words: Inventory - cost → "Cost inventari"; Accounting method → "Mètode comptabilitat"; Employee clearing account → "Compte compensacions per a salaris";
  Rounding expense → "Despesa arrodonit"; Billable time - movement → "Temps facturable moviment"; Unit cost → "Cost per unit" (cut short).
- Full stop inside the label: Realized Currency Gains and Losses → "Guanys i pèrdues per canvi de moneda realitzats.";
  Also acts as goods receipt → "També actua com a albarà de recepció de mercaderies.".
- Left in English: Backup → "Backup"; Emails → "Emails"; Footer → "Footer"; Email Settings → "Configuració d'email".

Inconsistent
- Sales Quote(s) → "Cotització" / "Cotitzacions" but New Sales Quote → "Nou pressupost de venda", Purchase Quotes → "Pressupostos de Compra".
- Sales Order(s) → "Ordre de venda" / "Ordres de vendes"; Purchase Order → "Ordre de compra" but Purchase Orders → "Comandes".
- Delivery Note → "Nota d'entrega"; Delivery Notes → "Notes sobre l'entrega"; Also acts as delivery note → "També actua com a albarà".
  Goods Receipt → "Rebut de Mercaderies" but Also acts as goods receipt → "... albarà de recepció de mercaderies.".
- Payslips → "Rebuts de sous" but Payslip → "Comprobant de pagament". Gross pay → "Pagament total" ("total payment"); Earnings → "Guanys" ("profits").
- Expense Claims → "Declaracions de despeses" but Expense Claim → "Relació de despeses".
- Fixed Assets (tab) → "Propietat planta i equip" but Fixed asset → "Actiu fix", Fixed assets, at cost → "Actius fixos, a cost".
- Tax Codes → "Codis tributaris" but Tax Code → "Codi d'impost". Exchange Rates → "Tipus de canvi" but Exchange rate → "Taxa de canvi".
  Currency → "Divisa" but Currencies → "Monedes".
- Add Business → "Afegeix Negoci", Business Details → "Detalls del negoci" but Import Business → "Importar Empresa".
- Profit → "Guany" but Revised profit → "Benefici revisat".
- Late Payment Fees (tab) → "Càrrecs per retard en el pagament"; account → "Multes per demora"; Late Payment Fee → "Càrrec per pagament tardà";
  New Late Payment Fee → "Nou càrrec per pagament endarrerit".
- Customer Statements (Transactions) → "Declaracions del client (Transaccions)" ("declarations") but
  Customer Statements (Unpaid Invoices) → "Estats de Compte del Client (Factures sense pagar)".
- Bank Reconciliations → "Reconciliacions Bancàries" but Bank Reconciliation → "Conciliació bancària"; Reconciled → "Reconciliat".
- Non-inventory Items → "Articles no inventariats" but Non-inventory Item → "Article fora d'inventari".
- Withholding tax payable → "Impost retenció a pagar" but Withholding tax receivable → "Retenció d'impostos per cobrar".
- Access Tokens → "Tokens d'accés" but New Access Token → "Nova fitxa d'accés". Attachments → "Annexos" but New Attachment → "Nou Adjunt".
  Opening balance → "Saldo inicial" but Closing balance → "Balanç de tancament".
- Amounts are tax inclusive → "Totals amb l'impost aplicat" but Amounts are tax exclusive → "Els importants són sense impostos".

## Slovenian

Likely wrong
- Extensions → "Datotečne končnice": means "file name extensions". "Razširitve".
- Accounts receivable / Accounts payable → "Konti prejemov" / "Konti plačil": "receipt accounts" / "payment accounts", not accounting terms.
  Suggested: "Terjatve do kupcev" / "Obveznosti do dobaviteljev".
- Retained earnings → "Prehodni konto kapitala": "equity clearing account". "Zadržani dobiček", "Preneseni čisti poslovni izid".
- To (end of a date range, email recipient) → "Kam": "where to". "Do" / "Za". By (due date option) → "Od": "from". "Do".
- Overdue → "Neporavnan": "unsettled". "Zapadel".
- Balance due → "Zapadli saldo": "overdue balance", shown also for invoices not yet due. "Odprti znesek", "Za plačilo".
- Paid / Unpaid (status) → "Ni zapadlih obveznosti" / "Zapadle obveznosti": "no overdue liabilities" / "overdue liabilities".
- Available credit → "Dobroimetje": a credit balance, not the remaining credit limit. Credit limit → "Dovoljena poraba" (usual: "kreditni limit").
- Billable expenses - cost → "Stroški, nastali zaradi nezaračunanih plačljivih stroškov": says "uninvoiced", the opposite.
- Customer Portal / Customer Portals → "Vizitka" / "Vizitke strank": "business card".
- Merge tags → "Združi zavihke": "merge tabs". "Spojne oznake".
- Classic Custom Fields → "Nastavljiva polja, ki so še v uporabi": "custom fields still in use", the opposite of obsolete.
- Multiple Value Custom Fields → "Izbirna nastavljiva polja": reads "optional custom fields".
- Form Defaults → "Predloge obrazcev": "form templates". "Privzete vrednosti obrazcev".
- Goods Receipt → "Dobavnica"; Also acts as goods receipt → "Velja tudi kot dobavnica": in Slovenian practice "dobavnica" is the delivery note;
  a goods receipt is "prevzemnica". Delivery Note → "Dostavnica" is nearly the same word.
- Cost of sales → "Stroški pri prodaji": "selling costs". "Nabavna vrednost prodanega blaga".
- Reorder point → "Ponovno naročilo": "reorder", not a level. Freight-in → "Porazdeljeni stroški": "allocated costs", freight is not mentioned.
- Request for quotation → "Naročilo ponudbe": "order of a quote". "Povpraševanje".
- Uninvoiced / Invoiced (purchase orders) → "Račun ni bil izdan" / "Račun izdan": "invoice issued", but there the invoice is received.
- Corrupt Database → "Spremenjena podatkovna baza": "changed database". Batch Delete → "Zbriši vse": "delete all".
- Impersonate → "Pooseblja": third-person verb ("personifies"). "Prijavi se kot uporabnik". Where (filter) → "Kje ...": a place. "Pogoj".
- Pass-through (100%) → "100-odstoten (100%)": the meaning is lost; Zero (0%) → "0-odstoten (0%)": says the figure twice.
- Item (payslip line) → "Artikel": a product. "Postavka". Item code / Item name (fixed asset) → "Koda artikla" / "Naziv artikla".
- Disposed / Date of disposal → "Odpisan" / "Datum odpisa": "odpis" is a write-off. "Odtujen" / "Datum odtujitve".
- Cleared / Cleared balance → "Očiščen" / "Očiščeni saldo": literal, "cleaned".
- Deductions → "Prispevki delavca": "employee contributions", narrower than the English. Earnings → "Plača in nadomestila plače".
- Consideration received → "Skupna vrednost prodaje in prevrednotenja": adds "revaluation".
- Business → "Podjem": archaic (Business Details → "Podatki o podjetju").
- Expense Claim(s) → "Plačan izdatek" / "Plačani izdatki": "paid expenditure". "Zahtevek za povračilo stroškov".
- Late Payment Fees → "Zamudne obresti": default interest, not a fee. Tax Audit → "Davčni nadzor": suggests an inspection by the tax authority.
- Inventory Location → "Skladišče": "warehouse". Bill of materials → "Uporabljeni artikli iz zaloge": "inventory items used".
- Aged Receivables / Aged Payables → "Pregled terjatev" / "Pregled obveznosti": "aged" is lost. Statement of Changes in Equity → "Gibanje kapitala" ("Izkaz gibanja kapitala").
- Customize → "Dodaj/skrij zavihek": a description ("add/hide tab"). View → "Pogled" (noun); Next → "Naslednji" ("Naprej"); Name (of a user) → "Naziv" ("Ime").

Two English terms, one Slovenian word
- Tax Code and Tax → both "Davek"; Tax Codes → "Davki". Usual for the code: "davčna koda".
- Budget and Forecast → both "Napoved".
- Depreciation rate and Amortization rate → both "Stopnja amortizacije"; Depreciation Calculation Worksheet and Amortization Calculation Worksheet →
  both "Razpredelnica za izračun amortizacije" (Slovenian has one word for both).
- Inventory Items (tab) and Inventory on hand (account) → both "Blago na zalogi".
- Employees (tab) and Employee clearing account → both "Zaposleni".
- Customer Statements (Transactions) and Supplier Statements (Transactions) → both "Knjižene transakcije": customer, supplier and "statement" are lost.
- Out of balance and Unbalanced → both "Neuravnotežen". Email (button) and Emails → both "Elektronska pošta".

Typos and corrupted strings
- Closing balance as per balance sheet → "Zaključni saldo glede na dejansko bilaco": typo "bilaco", and "dejansko" ("actual") is wrong.
- Inventory Costing Calculation Worksheet → "Pripomoček "Rapredelnica": Računanje stroškov, povezanih z zalogami": typo ("Razpredelnica"), quotation marks inside, overlong.
- Quotation marks inside the label: Footers → ""Noge""; New Footer → "Nova "noga""; Vacuum → ""Vacuum"" (and not translated).
- Checkbox Custom Fields → " Nastavljiva polja - označi": starts with a space. Text Custom Fields → "Nastavljiva polja - opis": "description", not "text".
- Alternatives and grammatical placeholders left in the label: From → "Od (iz)"; Paid by → "Plačal/a"; Balanced → "Uravnotežen(-a,-o)"; Every → "Vsak/-a/-e/-ih";
  Create & add another → "Ustvari & dodaj novo/ega"; Production Orders → "Proizvodnice / Sestavnice"; Financial Statements → "Računovodski izkazi / poročila";
  Days to Due Date → "Zapade v dne(-vu,-h)"; days → "dan/dni"; Placement → "V ...".
- Qty desired → "Željena količina" (correct: "Želena"); Qty → "Kol"; Unit price → "Cena / enoto"; Exact amount → "Dol. znesek": unclear abbreviation.
- Days overdue → "Zapadlost dni"; Find & recode → "Najdi & ponovno kodiraj"; Receipts & Payments Summary → "Povzetek plačil & prejemov" (order reversed).
- Port → "Port": not translated ("Vrata").

Inconsistent
- Starting Balances → "Otvoritvene bilance" ("opening balance sheets") but Starting balance → "Otvoritveni saldo", New Starting Balance → "Nov otvoritveni saldo".
- Sales Invoice → "Izdan (prodajni) račun" but New Sales Invoice → "Nov prodajni račun"; Purchase Invoice → "Prejet (nabavni) račun" but
  New Purchase Invoice → "Nov nabavni račun".
- Sales Order → "Naročilo", Purchase Order → "Naročilnica", Order number → "Številka naročilnice": easily confused.
- Inventory Transfers → "Gibanje blaga" but Inventory Transfer → "Premestitev blaga".
- Non-inventory Items → "Artikli izven zalog" but Non-inventory Item → "Artikel, ki se ne vodi v zalogah".
- Batch Operations → "Paketi operacij"; Batch Create / Batch Update / Batch View → "Sočasno ustvari" / "Sočasno posodobi" / "Sočasen pogled";
  Batch Recode → "Hkrati ponovno kodiraj"; Batch Delete → "Zbriši vse".
- "New ..." is mostly "Nov/Nova ..." but New Bank or Cash Account → "Dodaj nov račun"; New Division → "Dodaj oddelek"; New Supplier → "Dodaj dobavitelja";
  New Tax Code → "Dodaj nov davek"; New Late Payment Fee → "Dodaj zamudne obresti"; New Billable Time → "Vnos zaračunljivih delovnih ur";
  New Inventory Kit → "Ustvari komplet".
- Special Accounts → "Razčlenitveni konti" but Capital Accounts → "Kapitalski računi".
- Fixed Assets → "Opredmetena sredstva"; Fixed assets, at cost → "Nabavna vrednost opred. sred." (abbreviated);
  Fixed Asset Summary → "Register opredmetenih osnovnih sredstev".
- Advanced Queries → "Napredno iskanje"; Advanced Query → "Napredna poizvedba"; New Advanced Query → "Nova poizvedba".
- Custom Reports → "Po meri narejena poročila" but New Custom Report → "Novo prilagojeno poročilo".
- Taxable Purchases per Supplier → "Obdavčitev pri nabavi po dobavitelju" but Taxable Sales per Customer → "Obdavčljiva prodaja po stranki".
- Transactions → "Knjižbe" but Recurring Transactions → "Ponavljajoče se transakcije".
- Uninvoiced → "Račun ni bil izdan", Invoiced → "Račun izdan" but Partially Invoiced → "Delno zaračunan".
- Accrual basis / Cash basis → "Po zaračunani realizaciji" / "Po plačani realizaciji": VAT wording, not the accounting terms.
- Desktop Edition → "Namizna različica": "različica" is also the word for a version.

## Serbian

Likely wrong
- Qty to receive → "Primljena količina": "received quantity", the opposite; it is the quantity still to come. Suggested: "Količina za prijem".
- Disposed (status) → "Raspoloživ": "available". "Otpisano", "Otuđeno".
- Sales Order(s) → "Predračun" / "Predračuni": a pro forma invoice. "Porudžbina kupca". Recurring Sales Order → "Ponavljajući Račun": "recurring invoice".
- Overpaid → "Pretplaćeno": "pretplata" is a subscription. "Preplaćeno".
- To (end of a date range) → "Za": "for". "Do".
- Qty on hand → "Ukupna količina" ("total quantity") and Qty owned → "Količina na stanju" ("quantity in stock"): read as swapped,
  since Inventory on hand → "Zalihe na stanju".
- Drawings → "Žiro računi": "giro accounts". "Lična podizanja".
- Pending withdrawals → "Depozit na povlačenju": "deposit being withdrawn". "Isplate na čekanju".
- Exact amount → "Plaćeni iznos": "paid amount". "Tačan iznos".
- Paid from → "Uplatilac": a payer (a person), but the field holds the bank account. Received in → "Uplaćeno": "paid in".
- Bank Rules → "Bankarska podešavanja": "bank settings". "Bankarska pravila".
- Control account (field) → "Kontrola računa": "account check" (the plural Control Accounts → "Kontrolni računi" is right).
- Employee clearing account → "Zarada zaposlenog": "employee's wage".
- Accrual basis / Cash basis → "Osnovno Razgraničenje" / "Gotovinsko Razgraničenje": "basic accrual" / "cash accrual". "Obračunska osnova" / "Gotovinska osnova".
- Cost of sales → "Troškovi prodaje": selling expenses. "Nabavna vrednost prodate robe".
- Fixed assets - loss on disposal → "Stalna imovina - gubitak na raspolaganju"; Intangible assets - loss on disposal → "Nematerijalna imovina - gubitak na raspolaganju":
  "raspolaganje" is having at one's disposal. "gubitak od otuđenja".
- Add non-inventory cost into production → "Dodaj utrošak materijala u proces proizvodnje": "add material consumption", the opposite.
- Statement balance → "Izveštaj bilansa" ("report of the balance sheet"); Cleared balance → "Čisti bilans"; Actual balance → "Stvarni bilans";
  Starting Balances → "Početni bilansi": "bilans" is a balance sheet; a balance is "saldo" or "stanje".
- Cleared → "Izmiren": "settled". Reconciled → "Poravnanje": a noun, "settlement". "Usaglašeno".
- Can have pending transactions → "Možda imate transakcije na čekanju": "you may have pending transactions".
- Forecast Profit & Loss Statement → "Prognoza Profit & Izjava o Gubitku": word for word ("forecast profit & declaration of loss").
- Division Exception Report → "Izveštaj o izuzetim ograncima": "report on excluded divisions".
- Payslip Totals per Item and Employee → "Bruto i Neto Plate": "gross and net pay". Custom Reports → "Dodatni izveštaji": "additional reports".
  Cash Flow Statement Groups → "Grupni Izveštaji Novčanog Toka": "group reports of cash flow".
- Number Custom Fields → "Broj Prilagođenih Polja" ("number of custom fields"); Checkbox Custom Fields → "Standardno Prilagođeno Polje" ("standard");
  Multiple Value Custom Fields → "Multifunkcionalno Prilagođeno Polje" ("multifunctional").
- Custom sales invoice title → "Naslov prilagođene prodajne fakture"; Custom credit note title → "Naslov prilagođene kreditne napomene":
  "title of the custom invoice", and "napomena" is a remark.
- Reverse charged → "Obrnuta promena" ("reversed change"); Rounding expense → "Zaokruživanje troškova" ("rounding of expenses");
  Next issue date → "Novi datum izdavanja" ("new issue date").
- Expense Claim Payers → "Potraživanje Troškova Obveznika"; New Expense Claim Payer → "Nova Isplata Potraživanja" ("new claim payout").
- Impersonate → "Pretvarati se" ("to pretend"); Remove Business → "Izbriši Preduzeće" ("delete"); New Customer Portal → "Portal za Novog Kupca" ("portal for a new customer").
- Business → "Poslovanje": "operations". Password → "Šifra": also the word for a code (Tax Code → "Poreska šifra"). Reference → "Redni Broj": "ordinal number".
- Accounts receivable / Accounts payable → "Računi Potraživanja" / "Računi Obaveza": literal. Trial Balance → "Probni Bilans" (usual: "Bruto bilans").
- Overdue → "Prekoračenje" ("overrun"); Line description → "Linija opisa" ("line of description"); Qty to be available → "Količina će biti dostupna" (a sentence);
  Placement → "Ugrađivanje" ("building in"); Pass-through (100%) → "Prolaz (100%)"; Tax Reconciliation → "Poresko Izmirenje" ("tax settlement");
  Negative inventory clearing → "Negativno raščišćavanje zaliha"; Inventory Kits → "Kompletiranje Zaliha 3u1" ("3 in 1").

Two English terms, one Serbian word
- Rate and Amount → both "Iznos". Rate should be "Stopa".
- Restricted user and User Permissions → both "Korisnička prava". "Ograničeni korisnik".
- Edit and Customize → both "Uređivanje".
- Inventory kit and Inventory Item → both "Stavka Zaliha"; New Inventory Kit and New Inventory Item → both "Nova Stavka Zaliha".
- Depreciation Entries and Amortization Entries → both "Unosi Amortizacije"; Depreciation rate and Amortization rate → both "Stopa Amortizacije"
  (Serbian has one word for both).
- Withholding Tax Receipts (tab) and Withholding tax → both "Porez po odbitku"; Withholding tax receipt and Withholding tax receivable → both
  "Potraživanja poreza po odbitku".
- Goods Receipt and Goods Receipts → both "Ulaz Zaliha" (while Also acts as goods receipt → "Takođe služi kao prijem robe").
- General Ledger Transactions and General Ledger → both "Glavna Knjiga". Narration and Description → both "Opis".
- Clone → "Kopirajte" next to Copy to → "Kopirajte u".

Wrong script (Cyrillic strings in a Latin-script translation)
- Inventory Cost Correction → "Корекција трошкова залиха"; Inventory Unit Cost → "Трошкови јединице залиха"; Inventory Unit Costs → "Трошкови инвентарне јединице";
  Unit cost → "Јединечна цена" (also misspelt, and means "unit price"); Valuation method → "Метод процене"; Weighted average cost → "Пондерисан просечан трошак";
  Inventory Costing Calculation Worksheet → "Радни лист за израчунавање трошкова залиха".
- Desktop Edition / Server Edition / Cloud Edition → "Десктоп Едитион" / "Сервер Едитион" / "Цлоуд Едитион": the English words spelt out in Cyrillic letters.
- New Starting Balance → "Ново почетно стање"; Investment gains (losses) → "Инвестициони добици (губици)"; Restore Business → "Вратите пословање";
  New Custom Report → "Нови прилагођени извештај"; New Advanced Query → "Нови напредни упит"; Cash Flow Statement Group → "Група за извештај о токовима готовине";
  Image Custom Fields → "Прилагођена поља за слике"; Exclude from copying or cloning → "Искључи из копирања или клонирања".
- Web Services → "Веб услуге"; HTTP Server → "HTTP сервер"; Corrupt Database → "Оштетена база података" (also misspelt); Vacuum → "Вакум";
  Protocol → "Протокол"; Reset → "Ресетовање".

Typos and regional forms
- Typos: Inter Account Transfer → "Interni Transver Gotovine"; Payslip Items → "Stavke obračunke liste"; New Tax Code → "Nova poreska šiifra";
  Withholding tax payable → "Plaćanje poreze po odbitku"; Until further notice → "Da sledećeg obaveštenja"; Round decimals → "Žaokruži decimale";
  Text Custom Fields → "Prilagođeno Polja Teksta"; New Theme → "Nove Teme" (plural); New Exchange Rate → "Nove Devizne Stope" (plural).
- Ijekavian or Croatian forms in an Ekavian translation: Billable time → "Obračunato vrijeme"; Billable Time Summary → "Obračunato Vrijeme Ukupno";
  Coming due → "Dospijeće roka"; Form Defaults → "Zadane Postavke Obrazaca"; Order Amount → "Iznos narudžbe".

Inconsistent
- Sales Invoice → "Račun" (also the word for an account) but Sales Invoices → "Izlazne Fakture".
- Journal Entry → "Knjiženje" but Journal Entries → "Dnevnik Unosa". Payslip → "Obračunska Lista" but Payslips → "Platne Liste".
- Tax Code → "Poreska šifra" but Tax Codes → "Poreske stope" ("tax rates"). Payment → "Isplata" but Payments → "Plaćanja".
- Account → "Konto" but New Account → "Novi račun".
- Business → "Poslovanje"; Businesses → "Poslovni subjekti"; Add Business → "Novo Preduzeće".
- Special Account → "Specijalni račun" but Special Accounts → "Posebni Računi"; Capital Account (singular) → "Računi Kapitala" (plural).
- Purchase Quote → "Ponuda Zahtev" but Purchase Quotes → "Zahtev Dobavljačima".
- Expense Claim → "Potraživanje troškova" but New Expense Claim → "Novi Zahtev za Troškove".
- Billable Time → "Obračun Utrošenog Vremena" but Billable time → "Obračunato vrijeme".
- Customer Portal → "Korisnički Portal" but Customer Portals → "Portal Kupca".
- Inventory Location → "Lokacija Inventara" but Inventory Locations → "Lokacije Zaliha"; Inventory Transfer → "Dislokacija Zaliha".
- Intangible Asset → "Nematerijalno ulaganje" but Intangible Assets → "Nematerijalna Imovina". Footer → "Futer" but Footers → "Podnožja".
- Last Bank Reconciliation → "Zadnje bankovno usklađivanje" but Bank Reconciliations → "Bankarska Usaglašavanja".
- Batch Create → "Kreiraj seriju" but Batch Operations → "Grupne operacije". Division → "Ogranak" but Interdivisional loan → "Interdivizijski zajam".
- Email (field name) → "Pošalji e-mail": "send e-mail".

## Estonian

Likely wrong
- From / To → "Saatja" / "Saaja": "sender" / "recipient"; wrong on report periods ("Alates" / "Kuni") and on inventory locations.
- Retained earnings → "Aruandeaasta kasum (kahjum)": "profit (loss) for the financial year". Suggested: "Jaotamata kasum".
- Suspense → "Vajadusel vali konto": an instruction ("choose an account if needed"), not an account name. "Selgitamata summad".
- Tabs → "Tabelid": "tables". "Vahekaardid".
- Withholding tax → "Kinnipeetav käibemaks"; Withholding tax receivable → "Kinnipeetav käibemaks müügilt"; Withholding tax payable → "Tasumisele kuuluv kinnipeetav käibemaks";
  Withholding tax receipt → "Kinnipeetava käibemaksu kviitung": "käibemaks" is VAT, and withholding tax is not VAT. "Kinnipeetav maks".
- Tax / Tax Code / Tax payable → "Käibemaks" / "Käibemaksu kood" / "Käibemaksu võlg": all tax narrowed to VAT, while Tax rate → "Maksumäär" and
  Amounts are tax exclusive → "Summad on ilma maksudeta".
- Vacuum → "Nõudlus": "demand". "Tihenda".
- Manual (valuation method) → "Kasutusjuhend": a user manual. "Käsitsi".
- Freight-in → "Kaup sisse": "goods in". "Veokulud".
- Book value → "Konteeritav väärtus": not a term. "Jääkmaksumus".
- Disposed → "Lähetatud": "dispatched". "Maha kantud".
- Cleared / Cleared balance → "Korrastatud" / "Korrastatud saldo": "tidied". Statement balance → "Aruande saldo": "report balance". "Väljavõtte saldo".
- Trial Balance → "Vahebilanss": an interim balance sheet. "Proovibilanss".
- Expense Claim → "Majanduskulude võlg" ("debt for running costs"); Expense Claim Payers → "Majanduskulude saajad" ("recipients", the opposite of payers).
  Suggested: "Kuluaruanne", "Kuluaruannete esitajad".
- Customer Statement → "Müügireskontro" (the sales ledger); Customer Statements → "Klientide aruanded"; Statement → "Aruanne": "report". "Väljavõte".
- Contributions → "Tasud": reads as pay or fees (Contribution → "Tööandja maks töötasult").
- Valid for → "Kehtiv kuni": "valid until", but the field takes a number of days. Net (due date option) → "Päevades": "in days".
- Overpaid → "Ettemakstud": "prepaid". Written-off → "Kanna maha": an imperative. Accepted → "Aktsepteeris": a verb, "accepted (it)".
- Update → "Värskenda": "refresh". Impersonate → "Jäljendama": "to imitate". Remove Business → "Kustuta ettevõte": "delete".
- Email (field name) → "Saada e-mail": "send e-mail".
- Pending deposits → "Ootel deposiidid": term deposits. Drawings → "Sularaha väljamaksed omanikele": cash payouts only. Funds contributed → "Rahalised toetused": "grants".
- Average cost → "Keskmine kulu"; Total cost → "Kulud kokku": "kulu" is an expense; cost is "maksumus" or "omahind".
- Rounding expense → "Kulude ümardamine": "rounding of expenses". Billable time - movement → "Tasustatav aeg - liigutamine": physical moving.
- Aged Payables → "Maksetähtaja ületanud ostuarved": "overdue purchase invoices", but the report lists all unpaid ones.
- Accounts receivable / Accounts payable → "Laekumata müügiarved" / "Maksmata ostuarved": descriptions ("uncollected sales invoices"), not the account names.
  Inventory on hand → "Müügiks ostetud kaubad" ("goods bought for sale"); Employee clearing account → "Töötasude võlg" ("wages owed");
  Non-inventory Items → "Teenuste artikkel" ("service item", singular).
- Also acts as goods receipt → "Toimib ka kaubaarvena": "also works as a goods invoice".

Two English terms, one Estonian word
- Closing balance as per balance sheet and Closing balance as per bank statement → both "Panga väljavõtte lõppsaldo": the reconciliation shows two rows
  with one name. The first should be "Lõppsaldo bilansi järgi".
- Qty owned → "Kogus laos" and Qty on hand → "Kaupa laos": both read "in stock". Suggested: "Omanduses olev kogus" / "Kogus laos".
- Paid and Paid in full → both "Makstud". Layout and Theme → both "Kujundus".
- Date, Issue date and By (due date option) → all "Kuupäev".
- Earnings and Income → both "Tulud".

Typos and grammar
- Create New Business → "Loo uus ettevõtte" ("ettevõte"); Server Edition → "Serveri vesioon"; Round decimals → "Ümarda kümmnendkohad";
  Groups to collapse → "Gruppeerida kokku"; Taxable Purchases per Supplier → "Maksustavad ostud tarnijate kaupa" ("Maksustatavad");
  Recurring Sales Quote → "Kodruv müügikalulatsioon" (two typos).
- Exclude zero balances → "Väljaarvatud null saldoga"; Test email settings → "Test e-maili seaded"; Hide total amount → "Peida kokku summa";
  Total amount in base currency → "Kokku summa baasvaluutas": word for word.
- Compounds written apart: Bank Rules → "Panga reeglid"; Bank and Cash Accounts → "Panga ja kassakontod"; Batch Operations → "Hulgi toimingud";
  Batch Update → "Hulgi värskendamine". Edit Bank Rule → "Muuda panga reegleid" (plural).
- Order by / Group by → "Sorteeritud" / "Grupeeritud": participles. Alias → "Teise nimega". Enforce multi-factor authentication → "Jõustage mitmefaktoriline autentimine": polite plural.
- Copy to clipboard → "Kopeeri vahemällu": "to the cache" ("lõikelauale"). Business Details → "Ettevõtte andmed täpsemalt". Import → "Import": a noun on a button ("Impordi").

Inconsistent
- Journal Entries → "Pearaamatu kanded" but New Journal Entry → "Uus konteering".
- Goods Receipt → "Kauba sissetulek"; Goods Receipts → "Kaupade sissetulek".
- Currency → "Vääring" but Base Currency → "Baasvaluuta", Foreign Currencies → "Välisvaluutad".
- Inter Account Transfers → "Ümberkanded" but Inter Account Transfer → "Kontodevaheline ümberkanne".
- Late Payment Fees (tab) → "Maksmisega hilinemise tasud" but account → "Hilinenud makse tasu" (usual: "viivis").
- Billable expenses → "Ostjate poolt hüvitatavad kulud" but Billable Expenses → "Hüvitatavad kulud".
- Deductions → "Mahaarvamised" but Deduction → "Kinnipidamine".
- Disposed → "Lähetatud"; Disposed fixed asset → "Väljaläinud põhivara"; Date of disposal → "Võõrandamise kuupäev";
  Fixed assets - loss on disposal → "Kahjum põhivara mahakandmisest": four words for disposal.
- New Depreciation Entry → "Uue kulumi sisestus" but New Amortization Entry → "Uus kulumikirje" ("kulum" is depreciation), Amortization Entries → "Amortisatsiooni kirjed".
- Qty reserved → "Reserveeritud hulk" while the other quantity columns use "kogus".
- Uncategorized → "Kategoriseerimata" but Uncategorized Receipts → "Sidumata laekumised".
- Create → "Koosta" but Create New Business → "Loo ...". Full access → "Kõik õigused" but Custom access → "Kohandatud juurdepääs".
- Batch Update → "Hulgi värskendamine" but Bulk Update → "Hulgivärskendamine". Attachments → "Manused" but New Attachment → "Uus fail".

No translation (specific to Estonian, shown in English)
- Inventory costing: `Inventory Cost Correction`, `Negative inventory clearing`, `Valuation method`, `First in, first out`, `Weighted average cost`,
  `Inventory Costing Calculation Worksheet`, `Inventory Unit Costs`, `New Inventory Unit Cost`, `Unit cost`, `Recalculate`, `Apply Changes`.
- Others: `New Starting Balance`, `Balance Sheet Accounts`, `Exclude from copying or cloning`, `Protocol`, `Restore Business`, `Create Password`,
  `Create New Business without Template`, `Drop History`.

## Albanian

Likely wrong
- Disposed → "I favorshëm": means "favourable". Suggested: "I nxjerrë jashtë përdorimit".
- Disposed fixed asset → "Asetet Fikse të rregulluara"; Disposals → "Rregullimet"; Fixed Asset Disposal → "Rregullimi i Aseteve Fikse";
  Fixed assets - loss on disposal → "Asetet Fikse - humbja në rregullime": "rregullim" is an adjustment or repair, not a disposal.
- Consideration received → "Marrë në shqyrtim": "taken under review". "Shuma e arkëtuar".
- Expense Claim → "Buxheti i shpenzimeve": "expense budget".
- Written-off → "E shlyer": "settled, paid", nearly the opposite; also the same as Cleared.
- Tabs → "Dritaret": "windows". "Skedat".
- Statement balance → "Pasqyra e Bilancit": "statement of the balance sheet". "Gjendja sipas pasqyrës".
- Purchase Quote / Purchase Quotes → "Çmim blerje" / "Çmimet e blerjes": "purchase price(s)"; New Purchase Quote → "Kuotim i ri në blerje" (another word).
- Contributions → "Kontribuesit": "contributors". "Kontributet".
- By (due date option) → "Nga": "from". "Deri më". To (period end, destination) → "Për": "for". "Deri" / "Në".
- Accumulated depreciation → "Zhvlerësimi i Akumuluar"; Depreciation Entries → "Regjistrimet e zhvlerësimit": "zhvlerësim" is impairment; depreciation is "amortizim".
- Payslip Totals per Item and Employee → "Listëpagese për njësitë dhe punonjësit": "njësitë" are units, and "Totals" is dropped.
- Groups to collapse → "Ndarje e grupeve": "splitting of groups". Pass-through (100%) → "Kalo ne (100%)": meaningless.
- Fixed total → "Totali i Barazuar": "balanced total". Cleared balance → "Likuiduar në total": "liquidated in total", not a balance name.
- Date Custom Fields → "Data e Fushave të Personalizuara": "date of the custom fields".
- Multiple Value Custom Fields → "Fushat e Personalizuara me Vlera të Ndryshme"; Multiple rates → "Norma të ndryshme": "different", not "multiple".
- Form Defaults → "Pamjet e parazgjedhura të Formave": "default views of forms".
- Customize → "Modifiko": "modify", hard to tell from Edit → "Ndrysho". Batch Create → "Krijo grupim": "create a grouping".
- Message body → "Porosia": "order". Email Templates → "Shembujt e Email-ës": "examples".
- Remove Business → "Fshij Biznesin": "delete". Vacuum → "Vakum". Impersonate → "Personifikoj": first person, "I personify". Position → "Pozicioni në ekran": "position on screen".
- Weighted average cost → "Kosto mesatare e përllogaritur": "calculated". Negative inventory clearing → "Pastrim negativ i inventarit": "negative cleaning".
  Qty to receive → "Sasia për furnizim".
- Realized investment gains (losses) → "Fitimet (Humbjet) kapitale në investime": drops "realized". New Custom Field → "Shto fushë të re": drops "custom".
- Bank Reconciliation → "Barazimi bankar" (usual: "rakordim bankar"). Lock Date → "Data e Mbylljes": the same word as year-end closing.
- Write-off → "Hiq": "remove". Also acts as goods receipt → "Vepron edhe si pranim mallrash" while Goods Receipt → "Fletëhyrje".
- Two alternatives in one label: Acquisition cost → "Kostoja e blerjes ose Vlera historike"; Bill of materials → "Recepturat/Normativi";
  Deduction → "Zbritjet(Ndalesat)"; Folder → "Folder ose Dosje"; Label → "Etiketimi (klasifikimi)"; Lock accounting periods → "Mbyll periudhen e llogartjes/pasqyrimit".

Two English terms, one Albanian word
- Suspense and Pending → both "Në pritje".
- Paid by, Paid from and Payer → all "Paguar nga". From and By → both "Nga".
- Cleared and Written-off → both "E shlyer".
- Accounts receivable → "Llogaritë e arkëtueshme" and Aged Receivables → "Llogaritë e Arkëtueshme"; Accounts payable → "Llogaritë e pagueshme" and
  Aged Payables → "Llogaritë e Pagueshme": "aged" is lost.
- Income and Earnings → both "Të ardhurat". Subject and Title → both "Titulli".
- Inventory on hand → "Stoku në dispozicion" next to Qty available → "Sasia në dispozicion" (Qty on hand is "Sasia në stok").
- Singular shown as plural: Fixed asset → "Asetet fikse" (as Fixed Assets → "Asetet Fikse"); Exchange rate and Exchange Rates → both "Normat e Këmbimit";
  Currency and Currencies → both "Valuta".

Typos and missing diacritics
- Balance Sheet → "Bilanci i gjendjës" ("gjendjes"); Cash Flow Statement → "Pasqyra e rrjedhjës së parasë"; Inventory Items → "Artikujt e stoku" ("stokut");
  Non-inventory Item → "Artikuli jo-stok"; New Inventory Kit → "Krijo pako atikujsh"; Investment → "Invesim"; Are you sure? → "A jeni të sigurtë?" ("të sigurt").
- Missing "ë" or "ç": Income group → "Grupi i te ardhurave"; Line description → "Pershkrimi ne rresht"; Out of balance → "Jasht balancës";
  Automatic reference → "Numer automatik"; Market price → "Cmimi i tregut"; Qty to deliver → "Sasia për dergim"; Delivery Status → "Statusi i dergeses";
  Invoice Status → "Statusi i fatures"; Closed invoice → "Fature e mbyllur"; Partially Invoiced → "Pjeserisht e Faturuar"; Valid for → "Valide per";
  Edit columns → "Ndrysho kolonen"; New Customer Portal → "Krijo portal te klientit"; Request for quotation → "Kerkesa per oferte";
  Division Exception Report → "Raporti Perjashtues i Sektorit"; Divisions → "Sektoret"; Electricity → "Shpenzimet e energjise elektrike";
  Date & Number Format → "Formati i Dates dhe Numrit"; Repeat → "Perserite"; Less than → "Me pak se"; Batch View → "Shikimi ne Grup".
- Left in English: Backup → "Backup"; Reset → "Reset"; Copy to clipboard → "Kopjo në clipboard"; Footer → "Mundësia Footer"; New Footer → "Footer i Ri";
  Manual → "Manual"; Alias → "Alias".
- Dialect forms: Other → "Tjera"; Login → "Kyqu"; Total → "Gjithsejt" (but New Total → "Total i ri").

Inconsistent
- Expense Claim → "Buxheti i shpenzimeve"; Expense Claims → "Rimbursimi i shpenzimeve"; New Expense Claim → "Krijo kërkesë shpenzimi";
  Expense Claim Payers → "Paguesit e Kërkesës për Shpenzim"; Expense Claims Summary → "Përmbledhja e Kërkesave të Shpenzimeve".
- Receipts → "Mandat arkëtimet"; Receipt → "Arkëtim"; New Receipt → "Krijo një mandat arkëtim"; Uncategorized Receipts → "Inkasimet e pakategorizuara";
  Receipt Rules → "Rregullat e Inkasimeve"; Withholding Tax Receipts → "Inkasimet e tatimit në burim".
- Credit Notes (tab) → "Notë Krediti" (singular) but Credit Note → "Notë Kreditimi"; Debit Notes → "Notë Debiti" but Debit Note → "Notë Debitimi";
  New Debit Note → "Debit Notë e Re".
- Sales Invoice → "Faturë shitje"; Sales Invoices → "Faturat e shitjeve"; New Sales Invoice → "Krijo faturë të shitjes".
- Profit and Loss Statement → "Pasqyra e të ardhurave" but Profit and Loss Statement (Actual vs Budget) → "Pasqyra e Fitimit/Humbjes (Aktuale vs Buxhetore)".
- General Ledger → "Libri i llogarive"; General Ledger Summary → "Libri i përgjithshëm i llogarive";
  General Ledger Transactions → "Transaksionet e librit të përgjithshëm të llogarive".
- Employees → "Punëtorët" but Employee → "Punonjësi".
- Inter Account Transfers → "Transfertat e brendshme të llogarive"; Inter Account Transfer → "Transferim i brendshem i llogarisë";
  New Inter Account Transfer → "Krijo një transfertë të re ndërmjet llogarive".
- Custom Fields → "Fushat e përshtatura"; Classic Custom Fields → "Fushat e Dëshiruara Klasike" ("desired"); Text Custom Fields → "Fushat e Tekstit të Personalizuara".
- Intangible Assets → "Asetet jo-materiale"; Intangible asset → "Aktivet jomateriale"; Intangible Asset → "Aset jomaterial";
  Disposed intangible asset → "Aset i jomaterial i larguar nga përdorimi".
- Capital Accounts → "Llogaritë Kapitale" but Capital Account → "Llogaria e Kapitalit".
- Cash basis → "Kontabilitet me bazë arkëtimi" but Accrual basis → "Baza Akruale".
- Bank Reconciliation → "Barazimi bankar" but Last Bank Reconciliation → "Barazimi i fundit i bankës".
- Billable time → "Ora e Faturueshme"; Billable Time Summary → "Përmbledhje kohore e faturueshme"; New Billable Time → "Orë e re e faturueshme".
- Late Payment Fees (tab) → "Kamatvonesat për pagesa të vonuara" but account → "Kamatëvonesat për pagesa të vonuara".
- Inventory Transfer → "Transferi i Stokut" but Inventory Transfers → "Transferimet e Stokut". Inventory Write-offs → "Shlyerjet e Stokut" but Write-off → "Hiq".
- Inventory - cost → "Kostoja e mallrave të shitura, KMSH"; Cost of sales → "KMSH" (a bare abbreviation); Inventory - sales → "Stoku - Shitjet".
- Tax Codes (tab) → "Kodi tatimor" (singular) but Tax Code → "Kodi i Tatimit".
- Themes → "Pamjet Shabllon"; Theme → "Pamja"; Custom theme → "Pamje e modifikuar". Footers → "Fundi i faqes" but Footer → "Mundësia Footer".
- Batch Create → "Krijo grupim"; Batch Update → "Përditësim në grup"; Batch View → "Shikimi ne Grup"; Batch Recode → "Rikodim në grupe".
- Withholding tax receivable → "Tatim në burim i arkëtueshëm" but Withholding tax payable → "Tatimi në burim i pagueshëm".

## Lithuanian

Likely wrong
- Impersonate → "Apmuldyti": means "to dupe, to fool". Suggested: "Prisijungti kaip naudotojas".
- Drawings → "GIRO sąskaitos": "giro accounts", unrelated. Suggested: "Savininko išėmimai".
- Financial Statements → "Pelningumo suvestinė": "profitability summary". Suggested: "Finansinės ataskaitos".
- Capital Accounts Summary → "Ilgalaikio turto suvestinė": this is the Fixed Asset Summary label. Suggested: "Kapitalo sąskaitų suvestinė".
- Accrual basis → "Pinigų apskaičiavimo principu": "on the principle of calculating money"; Cash basis → "Pinigų gavimo principu". Suggested: "Kaupimo principu" / "Pinigų principu".
- Show balances on cash basis → "Rodyti balansus pagal grynaisiais": ungrammatical.
- Retained earnings → "Nepaskirstytosios pajamos": "undistributed income". Usual: "Nepaskirstytasis pelnas".
- Billable Expenses / Billable expenses → "Apmokestinamos išlaidos": means "taxable expenses".
- Freight-in → "Transportavimo išlaidos apmokamos pardavėjo": "transport costs paid by the seller", the opposite. Suggested: "Atvežimo išlaidos".
- Qty to receive → "Reikalingas kiekis": "required quantity". Suggested: "Gautinas kiekis".
- Reorder point → "Perkėlimo taškas": "transfer point". Total cost → "Iš viso, galutinė suma": "in total, final amount", no "cost".
- Cleared balance → "Apyvartos balansas": "turnover balance". Actual balance → "Galutinis balansas": "final balance".
- Pending deposits → "Mokėjimai laukiantys patvirtinimo": "payments awaiting confirmation". Pending withdrawals → "Laukiantys atskaitymai": "pending deductions".
- Uncategorized Receipts → "Nekategorizuoti čekiai": "čekiai" are till receipts or cheques, not money received.
- Earnings (payslip) → "Pelnas": "profit". Contributions → "Indėliai": bank deposits.
- Bill of materials → "Medžiagų sąskaita": "materials invoice". Finished item → "Pagamintų atsargų likutis": "balance of produced stock".
- Emails → "El. pašto adresai": "email addresses", but the screen lists sent emails.
- Custom Reports → "Pasirinkti ataskaitas": the verb phrase "select reports".
- Tax Transactions → "Sandorio mokesčiai": reversed, "taxes of a transaction".
- Withholding tax receipt → "Nesumokėtų mokesčių kvitas": "receipt of unpaid taxes". Withholding tax payable → "Mokėtina priešlaikinė mokesčio suma": "advance tax amount payable".
- Sales Invoice → "Nauja pardavimų sąskaita": contains "New", identical to New Sales Invoice. New Debit Note → "Debetinis dokumentas": identical to Debit Note, no "New".
- New Goods Receipt → "Naujų prekių įplauka": "receipt of new goods". New Payment Rule → "Naujos mokėjimo taisyklės": plural.
- To → "Kam": "to whom"; wrong for the end of a period ("Iki") or a destination ("Į"). Paid from → "Apmokėta nuo": "nuo" is "since".
- Foreign exchange gains (losses) → "Valiutų išlošiai (praradimai)": gambling winnings. Realized investment gains (losses) → "Investicijų kapitalo pelnas": drops "realized" and the losses.
- Disposed (fixed asset) → "Panaikintas": "abolished". Remove Business → "Ištrinti įmonę": "delete", but the action only removes it from the list.
- Vacuum → "Vakuumas": the physical vacuum. Growth → "Aukštinimasis": not a usual word for growth. Guides → "Vedliai": "wizards".
- Out of balance → "Desebalansas": not a Lithuanian word. Reverse charged → "Apyvartinei apmokestinimui": ungrammatical and unintelligible.
- Multiple Value Custom Fields → "Dauginamos vertės pasirinktiniai laukai": "multiplied value".
- Inventory Items → "Inventorius", Inventory Item → "Inventoriaus elementas": "inventorius" means fixtures and equipment; stock is "atsargos", which Manager uses in other labels.
- Inventory - cost → "Atsargų kaina", Cost of sales → "Pardavimų kaina", Average cost → "Vidutinė kaina": "kaina" is price; cost is "savikaina". Inventory Cost Correction → "Inventoriaus sąnaudų koregavimas".
- Depreciation → "Amortizacija": for tangible assets the usual word is "Nusidėvėjimas".
- Lock Date → "Fiksuota data": "fixed date". Suggested: "Užrakinimo data".
- Chart of Accounts → "Sąskaitų sąrašas": "list of accounts". Usual: "Sąskaitų planas".
- Starting Balances → "Pradiniai balansai": "balansas" is the balance sheet; an account balance is "likutis".
- Name → "Vardas": a person's first name; for a business or item "Pavadinimas". Backup → "Kopija": just "copy".

Two English terms, one Lithuanian word
- Unit cost and Unit price → both "Vieneto kaina".
- Cleared and Paid → both "Apmokėta".
- Capital Accounts Summary and Fixed Asset Summary → both "Ilgalaikio turto suvestinė".
- Depreciation rate and Amortization rate → both "Amortizacijos norma". Depreciation Calculation Worksheet and Amortization Calculation Worksheet → both "Amortizacijos skaičiavimo darbo lapas".
- Depreciation Entries → "Amortizacijos Įrašai" and Amortization Entries → "Amortizacijos įrašai": differ only by a capital letter.
- Clone and Copy to clipboard → both "Kopijuoti". Subject and Label → both "Antraštė".

Inconsistent
- Control account → "Suminė sąskaita" but Control Accounts → "Kontrolės sąskaitos".
- Capital Accounts → "Investuotojų sąskaitos" ("investors' accounts") but Capital Account → "Kapitalo sąskaita".
- Payslips → "Algalapiai" but Payslip → "Atlyginimo lapelis".
- Expense Claims → "Avanso apyskaitos" but Expense claims → "Išlaidų paraiškos", Expense Claim Payers → "Išlaidų paraiškų mokėtojai".
- Delivery Notes → "Pristatymo aktai"; Delivery Note → "Prekių ir paslaugų priėmimo-perdavimo aktas"; Also acts as delivery note → "... pristatymo lapelis".
- Goods Receipts → "Prekių įplaukos" but Also acts as goods receipt → "... prekių gavimas".
- Invoice → "Sąskaita-faktūra" but Sales Invoices → "Pardavimų sąskaitos", which reads as "sales accounts" (Account is "Sąskaita").
- Custom Fields → "Naudotojo sukurti laukai"; New Custom Field → "Naujas Naudotojo laukas"; Multiple Value Custom Fields → "... pasirinktiniai laukai".
- Billable Time → "Apmokamas laikas" but Billable time → "Apmokėtinas laikas".
- Bank Reconciliations → "Banko suderinimai" but Bank Reconciliation → "Banko sutikrinimas"; Reconciled → "Patikrinta" ("checked").
- User → "Naudotojas" but New User → "Naujas vartotojas", Restricted user → "Apribotas vartotojas".
- Access Tokens → "Prieigos žetonai" but New Access Token → "Naujas prieigos raktas".
- Businesses → "Įmonė" (singular); Business → "Verslas"; Restore Business → "Atkurti verslą"; Remove Business → "Ištrinti įmonę".
- Batch Operations → "Paketo operacijos" but Batch Create → "Sukurti keletą", Batch Update → "Atnaujinti keletą".
- Division → "Skyrius" but Interdivisional loan → "Tarp padalinių paskola".
- Fixed assets, at cost → "Ilgalaikiai turto objektai, įsigijimo kaina"; Fixed assets - loss on disposal → "Materialaus turto perleidimo nuostolis"; Intangible assets, at cost → "Nematerialūs aktyvai, įsigijimo kaina"; Intangible assets, accumulated amortization → "Sukaupto nematerialaus turto amortizacija" (the adjective is attached to the wrong noun).
- Reference → "Numeris" but Automatic reference → "Automatinė nuoroda" ("automatic link").
- Paid → "Apmokėta" but Unpaid → "Nemokėta". File → "byla" in messages ("Netinkama importo byla"); the usual word is "failas".

Typos and corrupted strings
- Partially Invoiced → "Dalinai išfakturowa": not Lithuanian; ends in a truncated Polish-looking fragment.
- Round decimals → "Apglinti dešimtaines": typo for "Apvalinti".
- Also acts as goods receipt → "„Taip pat veikia kaip prekių gavimas“": the label carries its own quotation marks.
- Customer Summary → "Kliento santrauka": ends with a line break.
- Gender and case errors: New Control Account → "Naujas Kontrolės Sąskaita"; New Bank or Cash Account → "Naujas banko arba grynųjų pinigų sąskaita"; New Custom Report → "Naujas Pasirinktinis Ataskaita"; New Footer → "Naujas Poraštė"; Advanced Query → "Pažangus užklausa"; Custom access → "Individualus prieigas"; Total amount in base currency → "Bendras suma bazinėje valiutoje"; Consideration received → "Gauta atlygis"; Qty to order → "Užsakoma kiekis"; New Starting Balance → "Naujas pradinės balansas".
- More grammar: Cash & cash equivalents → "Pinigų ir pinigų ekvivalentai"; Bank and Cash Accounts → "Banko ir grynaisiais pinigais sąskaitos"; Negative inventory clearing → "Neigiamos atsargos išvalymas"; Days overdue → "Vėluojančios dienos" ("days that are late").
- Stray capitals and symbols: "Didžiosios Knygos operacijos", "Užsienio Valiutos", "Datos & Skaičių Formatas", "Prisegti Dokumentai", "Tiekėjo Apžvalga", "Nauja Grupė".

## Icelandic

Likely wrong
- Tax Code → "VSK%", Tax Codes and Tax → "VSK", Tax payable → "VSK til greiðslu", Amounts are tax inclusive → "Fjárhæðir eru með VSK": every tax is narrowed to VAT, and a percent sign serves as a label. Wrong for withholding and non-VAT taxes. Suggested: "Skattkóði", "Skattur".
- Purchase Quote / Purchase Quotes → "Verkbeiðni" / "Verkbeiðnir": means "work order, work request". Suggested: "Innkaupatilboð".
- Qty owned → "Magn til ráðstöfunar": "quantity at disposal", the same idea as Qty available → "Magn í boði". Suggested: "Magn í eigu".
- Cash & cash equivalents → "Banki": "bank". Usual: "Handbært fé".
- Batch Recode → "Breyta hakmerkingum": "change tick marks".
- Reverse charged → "Skila útskatti ef innflutningur ekki tollafgreiddur": "return output tax if the import is not customs cleared"; one Icelandic import case, not reverse charge.
- Protocol → "Bókun": a minuted record or booking. Placement → "Módúll": "module". Vacuum → "Tómarúm": the physical vacuum.
- Send a copy of every email to this address → "Senda afrit af öllum póstföngum á þetta heimilisfang": "send a copy of all email addresses to this home address".
- Uncategorized → "Óbókað": "unposted". Suggested: "Óflokkað".
- Unbalanced → "Óafstemmt": "unreconciled". Suggested: "Ekki í jafnvægi".
- Pending withdrawal → "Bíður afturköllunar": "awaiting revocation". The plural is fine: "Útborganir í bið".
- Overdue → "Fallið í gjalddaga": "fallen due", not past due. Days overdue → "Umfram dagar": "excess days".
- Uninvoiced → "Óreikningsfærður tími": includes "time", wrong for expenses and order status.
- Closed invoice → "Lokaður sölureikningur": says "sales invoice", but it is shown on purchase invoices too.
- Also acts as goods receipt → "Reikningur notaður sem móttökuseðill vöru": says "invoice", wrong on a debit note; not parallel to Also acts as delivery note → "Virkar líka sem afhendingarseðill".
- Server Edition → "Þjónustu útgáfa": "service edition". All three editions are written as split compounds ("Skrifborðs útgáfa", "Skýja útgáfa").
- Depreciation (column) → "Uppsöfnuð afskrift": "accumulated depreciation". Acquisition cost → "Kaupverð mínus selt áður": "purchase price minus sold before".
- Date of disposal → "Dags selt": "date sold". Delivery date → "Áæ. dags. afhent": abbreviated "estimated date delivered".
- Tax Audit → "VSK sundurliðun úr öllum lyklum" ("VAT breakdown from all accounts"); Tax Reconciliation → "VSK flokkar sundurliðun": neither matches the English.
- Late Payment Fees / Late Payment Fee → "Dráttarvextir": "default interest", narrower than a fee.
- Financial Statements → "Ársreikningur": "annual accounts". Bill of materials → "Framleiðsluseðill": "production slip".
- By (due date option) → "Er": "is". Code → "Kenni": unusual; "Númer" or "Kóði".
- Inventory - cost → "Birgðir, kostnaðarverð": reads as an asset at cost, but it is the cost of goods sold. Suggested: "Kostnaðarverð seldra vara".
- Bank and Cash Accounts → "Bankareikningar": drops cash.

Two English terms, one Icelandic word
- Sales Invoice and Purchase Invoice → both "Reikningur". Purchase Invoices and Accounts → both "Reikningar" (Sales Invoices → "Sölureikningar"). Suggested for the purchase side: "Innkaupareikningur", "Innkaupareikningar".
- Receipt and Deposit → both "Innborgun"; Recurring Receipt → "Endurtekin kvittun" uses a third word.
- Paid by and Paid from → both "Greitt af" (a person and a bank account). Suggested for Paid from: "Greitt af reikningi".
- Unit cost → "Einingarverð" and Unit price → "Ein.verð": both "unit price". Manager has "einingakostnaður" in Inventory Unit Costs.
- Depreciation Entries and Amortization Entries → both "Afskriftafærslur"; Inventory Write-off → "Afskriftafærsla", the same word as Depreciation Entry.
- Billable expenses (asset) and Billable expenses - cost (expense) → both "Endurrukkaður kostnaður".
- Base Currency and Currency → both "Gjaldmiðill". Description and Narration → both "Lýsing". Balance and Status → both "Staða".
- Inventory Location, Inventory Locations and Inventory Quantity by Location → all "Staðsetning birgða".
- Email, Emails and Email Settings → all "Tölvupóstur". Exchange Rates and Exchange rate → both "Gengi".
- Employee Summary → "Samantekt launaseðla starfsmanns" and Payslip Summary → "Samantekt launaseðla starfsmanna": one letter apart.
- Cleared balance → "Afstemmd staða" uses the word of Reconciled → "Afstemmt", while Cleared → "Staðfest".

Inconsistent
- Division → "Vídd"; Divisions → "Víddarheiti"; New Division → "Nýr víddarkóði"; Interdivisional loan → "Millideildarlán".
- Special Accounts → "Sérreikningar" but Special Account → "Undirlykill" ("sub-account").
- Account → "Lykill" but Accounts → "Reikningar".
- Withholding tax → "Afdráttarskattur" but Withholding tax payable → "Staðgreiðsluskattur til greiðslu", Withholding tax receivable → "Krafa v. staðgreiðsluskattar", Withholding tax receipt → "Innborgun staðgreiðsluskatta".
- Starting Balances → "Upphafsstaða" (singular) but New Starting Balance → "Nýr upphafsjöfnuður".
- Inventory Write-off → "Afskriftafærsla"; Inventory Write-offs → "Birgðarýrnun"; New Write-off → "Ný niðurfærsla"; Written-off → "Fært út".
- Inventory Transfer → "Birgðafærsla" but Inventory Transfers → "Birgðatilfærslur". Inventory Items → "Birgðir" but Inventory Item → "Birgðavara". Payslips → "Laun" ("wages") but Payslip → "Launaseðill".
- General Ledger → "Fjárhagur"; General Ledger Summary → "Aðalbók yfirlit"; General Ledger Transactions → "Hreyfingayfirlit".
- Footers → "Síðufótur"; Footer → "Neðanmáls"; New Footer → "Nýr fótur".
- Access Tokens → "Aðgangslykill" (singular) but New Access Token → "Nýtt aðgangsmerki".
- Advanced Query → "Frekari fyrirspurn" but New Advanced Query → "Ný ítarleg fyrirspurn".
- Customer → "Viðskiptamaður" but Customer Portal → "Viðskiptavinagátt".
- Amounts are tax exclusive → "Upphæðir eru án skatts" but Amounts are tax inclusive → "Fjárhæðir eru með VSK".
- Inter Account Transfers → "Færslur milli bankareikninga" but New Inter Account Transfer → "Ný millifærsla á eigin reikning".
- Expenses → "Útgjöld"; Expense account → "Kostnaðarlykill"; Expense group → "Gjaldaflokkur": three stems.

Typos and corrupted strings
- Autofill → "Sjálfvirk úfylling": typo for "útfylling".
- Billable time - movement → "Útseldar tími, hreyfingar": should be "Útseldur".
- Intangible Asset Summary → "Samantekt óefnislega eigna": should be "óefnislegra".
- Every → "Hver.": stray full stop.
- Words set side by side without inflection or compounding: Qty to deliver → "Magn afhenda"; Qty to order → "Magn sem panta"; Qty desired → "Magn óskast"; Reorder point → "Endurpöntunar stig"; Billing address → "Heimilisfang reikningur"; Form Defaults → "Spjald sjálfgefið"; Inventory Profit Margin → "Birgðir framlegð"; Withholding Tax Receipts → "Staðgreiðsluskattur kvittanir"; Settlement amount → "Uppgjörs upphæð"; Add comparative column → "Bæta við samanburðar dálki".
- Custom amortization expense account → "Sérsniðin afskrifta reikningskostnaður"; Closing balance as per balance sheet → "Niðurstaða sbr. efnahagsreikningur" (wrong case after "sbr.").
- sale or sale adjustment → "sölu- eða söluaðlögun"; purchase or purchase adjustment → "innkaup- eða innkaupa leiðrétting": broken hyphenation.
- Abbreviated labels: Average cost → "Meðalkostn."; Deduction → "Frádr."; Unit price → "Ein.verð"; Date → "Dags"; Intangible assets, accumulated amortization → "Óefnislegar eignir, upps. afskrift". Decimal places → "Aukastafur" (singular). Market price → "Markaðsverð pr einingu". New Sales Quote → "Nýtt Tilboð" (stray capital).

No translation
- `Negative inventory clearing`, `Apply Changes`, `Exclude from copying or cloning`, `Restore Business`.

## Macedonian

Likely wrong
- Qty owned → "Количина што се должи": means "quantity owed". Suggested: "Количина во сопственост".
- Inventory on hand → "Инвентар во употреба": "inventory in use". Suggested: "Залихи".
- Employee clearing account → "Заработка на работник": "employee earnings"; collides with Earnings → "Заработка".
- Withholding Tax Receipts → "Побарувања за заржан данок": "receivables", not receipts, and a typo ("задржан"). New Withholding Tax Receipt → "Ново побарување за задржан данок" has the same fault. Both collide with Withholding tax receivable → "Побарување на задржан данок".
- Cost of sales → "Трошоци за продажба": reads as "selling expenses". Suggested: "Трошок на продадените стоки".
- Negative inventory clearing → "Негативно чистење на залихите": "negative cleaning of the stock", meaningless.
- Add non-inventory cost into production → "Додај ги трошоците за материјали во процесот на производство": says "add the cost of materials", the opposite.
- Drawings → "Сметка на сопственици": "owners' account". Suggested: "Повлекувања".
- Late payment fees (income account) → "Трошоци за задоцнето плаќање": "costs", for an income account; the tab Late Payment Fees is "Камати за задоцнето плаќање".
- Rounding expense → "Заокружување на трошоци": "rounding of expenses".
- Reorder point → "Точка на подредување": "sorting point".
- Freight-in → "Завршни трошоци на набавка": "final purchase costs". Suggested: "Зависни трошоци".
- Amounts are tax exclusive → "Сметките не вклучуваат даноци": "Сметките" means "the accounts"; the inclusive label says "Вредностите се со вклучени даноци".
- Cleared → "Измирен", Cleared balance → "Измирена состојба": "измирен" means settled (a debt).
- Valid for → "Важечко до": "valid until", but the field takes a number of days.
- Next issue date → "Нов датум на издавање": "new issue date". Until further notice → "До следното известување": "until the next notice".
- Overpaid → "Преплатување": a noun, "overpaying". Every → "На": "on".
- Add → "Плус": "plus". Undo → "Врати": the same verb as in Restore Business → "Врати бизнис".
- Inventory kit → "Група на инвентар": "inventory group". Non-inventory Items → "Ставки за купување или продавање": "items for buying or selling".
- Finished item → "Завршен артикл од инвентарот": "ended article from the inventory". Suggested: "Готов производ".
- Merge tags → "Спој ги лепенките": "join the stickers" (imperative). Pass-through (100%) → "Целосно (100%)": "fully".
- Show item images → "Покажи поединечни слики": "show individual images". Placement → "Додади во": "add to", misspelled.
- Forecast Profit & Loss Statement → "Предвиди биланс на успех": imperative "forecast the profit and loss".
- Gross pay / Net pay → "Бруто износ" / "Нето износ": "gross / net amount", no "pay".
- Acquisition cost → "Трошок за набавка": "purchasing expense". Suggested: "Набавна вредност".
- Cloud Edition → "Облак издание": two nouns side by side. Vacuum → "Вакуум": the physical vacuum.
- Custom theme / Custom title / Custom access → "Дополнителна тема" / "Дополнителен наслов" / "Дополнителен пристап": "additional", not "custom"; Image Custom Fields uses "Прилагодени".

Two English terms, one Macedonian word
- Qty on hand and Qty available → both "Количина на лагер"; the two columns cannot be told apart. Suggested for Qty available: "Расположлива количина".
- Accounts payable and Liabilities → both "Обврски"; Accounts receivable → "Побарувања". Suggested: "Обврски кон добавувачи", "Побарувања од купувачи".
- Receipt and Deposit → both "Уплата".
- Fixed total and Total → both "Вкупно". Narration and Description → both "Опис". Email and Emails → both "Е-пошта".
- Suspense → "Нераспоредени" and Uncategorized → "Нераспоредено": the same word in two forms.
- Purchase Order / Purchase Orders → "Нарачка" / "Нарачки": plain "order", next to Sales Orders → "Нарачки за продажба".
- Tax Code → "Данок": the word for "tax".

Inconsistent
- Receipt → "Уплата" but Receipts → "Приливи", New Receipt → "Нов прилив"; Payment → "Плаќање" but Payments → "Одливи", New Payment → "Нов одлив"; Receipts & Payments Summary → "Резиме на уплати и исплати".
- Customer → "Клиент", New Customer → "Нов клиент" but Customers → "Купувачи".
- Tax Code → "Данок" but Tax Codes → "Даночни стапки", New Tax Code → "Нова даночна стапка" ("tax rate"; Rate is "Стапка").
- Business → "Бизнис", Restore Business → "Врати бизнис" but Businesses → "Претпријатија", Add Business → "Ново претпријатие".
- Sales Quote → "Понуда" but New Sales Quote → "Нова профактура" ("pro forma invoice"). Sales Invoice → "Излезна фактура" but New Sales Invoice → "Нова фактура". Credit Note → "Книжно одобрување" but New Credit Note → "Ново книжно одобрение".
- Payslip → "Извештај за плата" but Payslip Summary → "Преглед на платни листи"; Payslip Totals per Item and Employee → "Вкупно извештаи на плата по вработен" drops "per Item".
- Expense Claims → "Барања за трошоци" but New Expense Claim → "Ново барање за рефундирање на трошоци"; Expense Claim Payers → "Баратели на трошоци" ("claimants") while Paid by → "Плаќач".
- Fixed Assets → "Материјални средства" but Disposed fixed asset → "Отпишани основни средства".
- Starting Balances → "Почетни состојби" but New Starting Balance → "Ново почетно салдо".
- Profit → "Профит", Share of profit → "Распоред на профитот" but Net profit (loss) → "Нето добивка (загуба)"; Realized Gain → "Остварена заработка" ("earnings").
- Uncategorized → "Нераспоредено" but Uncategorized Receipts / Payments → "Нераспределни приливи" / "Нераспределни одливи": another root, and misspelled.
- Pending → "На чекање" but Can have pending transactions → "Може да има нереализирани трансакции".
- Capital Accounts → "Капитална сметка", Bank Reconciliations → "Банкарско усогласување", Pending deposits → "Уплата на чекање", Pending withdrawals → "Исплата на чекање": singular for a plural. Last Bank Reconciliation → "Последно банковно усогласување" ("банковно" against "банкарско").
- Line → "Ред" but Lines → "Линии", Add line → "Додај ставка" (Item is "Ставка").
- Unit cost → "Единечен трошок"; Inventory Unit Costs → "Трошоци за ставка за инвентар"; Average cost → "Просечна цена на чинење".
- Goods Receipt → "Приемница" but Also acts as goods receipt → "Ова исто така е потврда за прием на стоки".
- Batch Create / Update / Delete → "Креирај серија" / "Ажурирај серија" / "Избриши серија" but Batch Operations → "Групни операции", Batch View → "Групен преглед". Batch Recode → "Групно прекодирање" but Find & recode → "Пронајди и рекодирај".
- Division → "Оддел" but Division Exception Report → "Извештај за исклучок од поделба" ("division" as splitting).
- Base Currency → "Основна валута" but Total amount in base currency → "Вкупен износ во домашна валута".
- Supplier Summary → "Преглед на добавувачи" and Supplier Statements → "Прегледи на добавувачи": the same word for summary and statement.
- Reconciled → "Усогласено" but Not reconciled → "Не е усогласена" (different gender).

Typos and corrupted strings
- Import Business → "Увези претпијатие" (претпријатие). Accounting method → "Сметковотствен метод" (Сметководствен).
- Investing activities → "Интестициски активности" (Инвестициски). Investment Revaluation → "Инвестициска реваролизација" (ревалоризација).
- New Amortization Entry → "Нова ставка за амротизација" (амортизација). Alias → "Псеводним" (Псевдоним).
- Fixed Asset Depreciation → "Депрецијација на материјани средства" (материјални). New Inventory Unit Cost → "Нов трошок за стака во инвентар" (ставка).
- New Exchange Rate → "Нов  девизен курс": double space.
- Grammar: Recurring Sales Invoice → "Повторувачка излезна фактури"; Capital subaccounts → "Капитални под-сметка"; Weighted average cost → "Пондерирана просечен трошок"; Qty to be available → "Достапна што може да биде на лагер"; New Receipt Rule → "Нови правила за приливи" (plural).

## Latvian

Manager's Latvian translation is broadly unreliable: many labels are invented words or literal renderings, and most "New ..." labels have gender or case errors.

Likely wrong
- Payee → "Maksātājs": means "payer", the opposite, and identical to Payer. Suggested: "Saņēmējs".
- Accounts receivable → "Pieprasījumi": "requests". Usual: "Debitoru parādi".
- Retained earnings → "Nerealizētais peļņa": "unrealised profit", with a gender error. Usual: "Nesadalītā peļņa".
- Suspense → "Aizkavēšanās": "delay". Suggested: "Pagaidu konts".
- Inventory Write-offs → "Krājumu Nodokļi": "inventory taxes". The singular is "Inventāra Norakstīšana".
- Inventory on hand → "Rokas inventarizācija": "manual stock-take". Suggested: "Krājumi".
- Trial Balance → "Izpētes bilance": "research balance". Usual: "Apgrozījuma pārskats".
- Intangible assets, at cost → "Negribamie aktīvi, pēc izmaksām": "unwanted assets".
- Receipts → "Ieņēmumi": "income"; the same word as Income and Earnings, while Receipt → "Kvīts".
- Qty owned → "Iespējamais daudzums": "possible quantity". Suggested: "Piederošais daudzums".
- Interdivisional loan → "Starppadomju aizdevums": "inter-council loan". Suggested: "Starpnodaļu aizdevums".
- Negative inventory clearing → "Negatīvās krājumu tīrīšana": "cleaning", and ungrammatical.
- Billable expenses → "Apskaitāmie izdevumi": "accountable expenses". Billable time → "Apmaksātais laiks": "paid time" (the tab Billable Time is "Apmaksājams laiks").
- Billable expense → "Apināms izdevums"; Billable expenses - invoiced → "Apgrozsāmie izdevumi - saskaņoti": not Latvian words; "saskaņoti" means "agreed", not invoiced.
- Cleared → "Aizskaidrots": not a word. Cleared balance → "Atrisināta bilance": "solved balance sheet".
- Written-off → "Nokrājots"; Write-off → "Nodosinājums": not Latvian words.
- Manual (valuation) → "Rokasgrāmata": "handbook". Reorder point → "Pārkārtošanas punkts": "rearranging point".
- Impersonate → "Izlīdzināt": "to level out". Vacuum → "Vakuums": the physical vacuum. Corrupt Database → "Korumpēta datubāze": corrupt as in bribery.
- Consideration received → "Saņemtais apsvērums": "consideration" as a thought.
- Disposed fixed asset → "Iz disposed nekustamais īpašums": half English, and "nekustamais īpašums" is real estate.
- Date of disposal → "Izvešanas datums": "date of carting away". Fixed assets - loss on disposal → "Ilgtermiņa aktīvi - zaudējums no iznīcināšanas": "destruction".
- Aged Receivables → "Vecākie parādi": "older debts". Aged Payables → "Termiņa norādījumi par parādiem": "term instructions about debts", meaningless.
- Valid for → "Derīgs līdz": "valid until", but the field takes a number of days. If paid within → "Ja samaksāts laikā": "if paid on time". Net → "Tīrs": "clean".
- Billing address → "Juridiskā adrese": "registered address". Name → "Vārds": a person's first name; for a business or item "Nosaukums".
- Balance → "Bilance", Starting Balances → "Sākuma Bilances", Statement balance → "Izraksta bilance", Actual balance → "Faktiskais bilance": "bilance" is the balance sheet; an account balance is "atlikums".
- Number Custom Fields → "Kustomizētu lauku skaits": "count of customised fields". Checkbox Custom Fields → "Īpašu Lauku Atlases Kastītes": "selection boxes of special fields".
- Realized investment gains (losses) → "Ieguldījumu kapitāla ieņēmumi": drops "realized" and the losses.
- Add non-inventory cost into production → "Pievienojiet ražošanai neapgādāšanas izmaksas": "non-supply costs", meaningless. Subgroup of → "Apgroupa no": not a word.
- Credit Note / Debit Note / Delivery Note → "Kredīta piezīme" / "Debeta piezīme" / "Piegādes piezīme": "piezīme" is a remark. Usual: "kredītrēķins", "pavadzīme".
- Debit → "Debits": the standard word is "Debets".
- Accounts payable → "Apmaksājami konti": "accounts to be paid". Usual: "Kreditoru parādi".
- General Ledger → "Galvenā grāmata" (usual: "Virsgrāmata"). Fixed Assets → "Ilgtermiņa aktīvi" (usual: "Pamatlīdzekļi").
- Accrual basis / Cash basis → "Uzkrājuma pamatā" / "Skaidras naudas pamatā": literal. Usual: "uzkrāšanas princips" / "kases princips".
- Cost of sales → "Pārdošanas izmaksas": reads as "selling expenses".
- Line → "Līnija", Add line → "Pievienot līniju", Line number → "Līnijas numurs": a drawn line; a document line is "rinda". Narration → "Narācija": not a usual word.
- Operating activities → "Operacionālās darbības". Pass-through (100%) → "Iziet cauri (100%)": "walks through".
- To → "Uz": "onto"; the end of a period is "Līdz". Next → "Nākamais": "the next one"; for a button "Tālāk".
- Customer Statements / Supplier Statements → "Klientu paziņojumi" / "Piegādātāju Paziņojumi": "notices". Usual: "izraksti".
- Are you sure? → "Vai tu esi pārliecināts?": informal address.

Two English terms, one Latvian word
- Receipts, Income and Earnings → all "Ieņēmumi".
- Payee and Payer → both "Maksātājs".
- Investments and Contributions → both "Ieguldījumi"; Investment and Contribution → both "Ieguldījums".
- Balance Sheet and Balance → both "Bilance".
- Fixed Assets and Fixed asset → both "Ilgtermiņa aktīvi" (plural for the singular). Until and By → both "Līdz".

Inconsistent
- Receipt → "Kvīts"; Receipts → "Ieņēmumi"; New Receipt Rule → "Jauna saņemšanas noteikums".
- Division → "Nodalījums" but Divisions → "Nodaļas".
- Fixed Assets → "Ilgtermiņa aktīvi" but Fixed Asset → "Ilgtermiņa Īpašums". Intangible asset → "Nemateriālais īpašums" but Intangible Asset → "Nemateriāls aktīvs".
- Inventory Item → "Inventāra vienība"; Inventory Items → "Inventāra Preces"; New Inventory Item → "Jauna Krājuma Vienība". "Inventārs" (equipment), "inventarizācija" (a stock count) and "krājumi" (stock) are used at random.
- Non-inventory Items → "Bezkrājuma Preces" but Non-inventory Item → "Prece, kas nav noliktavā".
- Inventory Transfer → "Inventāra Pārskaitīšana" but Inventory Transfers → "Inventāra Pārsūtīšana".
- Bank Reconciliation → "Bankas salīdzinājums" but Bank Reconciliations → "Bankas saskaņojumi"; Reconciled → "Saskaņots" but Not reconciled → "Nav salīdzināts".
- Reports → "Pārskati"; New Report → "Jauns Ziņojums"; Custom Report → "Pielāgota Atskaite".
- Payslips → "Algas lapas" but Payslip Items → "Algaslapas vienības".
- Late Payment Fees (tab) → "Kavētas maksājuma maksas" but the account → "Kavējuma maksas".
- Desktop Edition → "Galdvirsmas versija", Server Edition → "Servera versija" but Cloud Edition → "Mākoņa izdevums".
- Access Tokens → "Piekļuves marķieri" but New Access Token → "Jauns piekļuves tokens".
- Expense Claims → "Izdevumu prasības" but Expense Claim Payers → "Izdevumu Prasījumu Maksātāji".
- Add Business → "Pievienot uzņēmumu" but Restore Business → "Atjaunot biznesu".
- Purchase Invoice → "Pirkuma Rēķins" but New Purchase Invoice → "Jauna Pirkuma Faktūra". Investments → "Ieguldījumi" but New Investment → "Jauna investīcija".
- Batch Operations → "Partiju operācijas"; Batch Create → "Partijas Izveide"; Batch Update → "Pārnesumu atjauninājums". "Partija" is a batch of goods.
- English-style capitals and "&" in many labels: "Kapitāla Konti", "Datumu & Numuru Formāts".

Typos and corrupted strings
- Rent → "Ire": should be "Īre". Goods Receipts → "Precu Saņemšana": "Preču". New Credit Note → "Jauna Kredita Piezīme": "Kredīta".
- Round decimals → "Noapaļot decimāldalus"; Every day → "Ikatdien"; Every year → "Ikatru gadu"; Wages & salaries → "Algas & Salarijas"; Revised profit → "Pārskatītais peļņ" (cut off).
- Withholding Tax Receipts → "Ieturēto nodokļu kvītis": ends with a line break.
- Gender errors: New Receipt → "Jauns Kvīts"; New Payment → "Jauna Maksājums"; Closed invoice → "Aizvērtā rēķins"; Accumulated depreciation → "Uzkrātā nolietojums"; Qty to order → "Pasūtāmā daudzums"; Next issue date → "Nākamā izdošanas datums"; Until further notice → "Līdz turpmākai paziņojumam"; Can have pending transactions → "Var būt neizpildītas darījumi".
- Wrong case (genitive or accusative where a name is needed): New Sales Order → "Jauna Pārdošanas Pasūtījuma"; New Purchase Order → "Jauna iepirkuma pasūtījuma"; Qty to deliver → "Piegādājamo daudzumu"; Qty to receive → "Saņemamo daudzumu"; Partial payment → "Daļēja maksājuma"; Withholding tax receivable → "Saņemamā ieturētā nodokļa"; Custom access → "Pielāgots piekļuves"; Content → "Satura".

## Afrikaans

Likely wrong
- Undo → "Herdoen": means "redo". Suggested: "Ontdoen".
- Manual (valuation method) → "Handleiding": an instruction manual. Suggested: "Handmatig".
- Date of disposal → "Ontslagdatum": "dismissal date". Suggested: "Vervreemdingsdatum".
- Consideration received → "Oorweging ontvang": "deliberation received". Suggested: "Teenprestasie ontvang".
- Freight-in → "Goedere-in": "goods in". Suggested: "Inkomende vrag".
- Extensions → "Verlengings": "prolongations". Suggested: "Uitbreidings".
- Suspense → "Opskort": the verb "suspend". Suggested: "Afwagrekening".
- Order by → "Bestel Volgens": "bestel" is to place an order. Suggested: "Sorteer volgens".
- Reconciliation → "Vergelyking": "comparison". Suggested: "Rekonsiliasie".
- Cleared → "Opgeklaar" ("cleared up"); Cleared balance → "Skoongemaakte balans" ("cleaned balance"); Negative inventory clearing → "Negatiewe voorraad skoonmaak" ("cleaning"). Suggested: "Verreken", "Verrekende saldo".
- Employee clearing account → "Werknemer aansuiweringsrekening": "adjustment account". Suggested: "Werknemerverrekeningsrekening".
- Add → "Plus": not a verb. Suggested: "Voeg by".
- Vacuum → "Vakuum": the physical vacuum. Suggested: "Kompakteer".
- To → "Aan": the email "to"; the end of a period is "Tot", a destination "Na".
- Groups to collapse → "Groepe om ineen te stort": "collapse" as of a building. Suggested: "Groepe om in te vou".
- Round decimals → "Ronde desimale": the adjective "round". Suggested: "Rond desimale af".
- Footer → "Voetnota": "footnote"; the tab Footers is "Voetskrifte".
- Realized investment gains (losses) → "Kapitaalwins op beleggings": drops "realized" and the losses.
- Foreign exchange gains (losses) → "Buitelandse valuta verdienste (verliese)": "verdienste" is earnings. Suggested: "Valutawinste (-verliese)".
- Reorder point → "Herkommandeer punt": "re-command point". Suggested: "Herbestelpunt".
- Label → "Ettiketteer": a misspelt verb. Suggested: "Etiket".
- Paid (status) → "Betaal": reads as the imperative "pay".
- Billable expense → "Wisselbare uitgawe": "exchangeable expense".
- Discrepancy → "'n Verskil": an article inside a label.
- View → "Sien": "see"; usual "Bekyk". Customize → "Aanpassing": a noun.
- Are you sure? → "Is u seker?": formal "u".

Two English terms, one Afrikaans word
- Sales Invoice and Invoice → both "Faktuur" (the tab Sales Invoices is "Verkoopsfakture").
- Purchase Orders and Purchase Order → both "Aankoopsbestelling" (singular for the tab).

Inconsistent
- Payslip → "Betaaladviesstrokie"; Payslips → "Betaalstrokies [Salarisse/Toelaag]" (a bracketed note inside the tab name); New Payslip → "Nuwe Salarisstrokie"; Payslip Summary → "Betaalstaat Opsomming".
- Balance: Balance due → "Balans verskuldig", Statement balance → "Staatbalans", Actual balance → "Werklike balans" but Starting Balances → "Beginsaldo's", Closing balance → "Sluitingsaldo". "Saldo" is the right word.
- Withholding tax → "Terughoudingsbelasting"; Withholding tax payable → "Weerhoudingsbelasting betaalbaar"; Withholding Tax Receipts → "Weerhoudingsbelasting Kwitansies"; Withholding tax receipt → "Teruggehoue belasting ontvangste".
- Billable Time (tab) → "Aanskryfbare Tyd" but Billable time (account) → "Faktureerbare tyd". Billable Expenses (setting) → "Verhaalbare Uitgawes" but Billable expenses (account) → "Faktureerbare uitgawes".
- Custom: "Aangepasde" in Custom Fields, Custom Reports and Custom title; the correct form is "Aangepaste", and "Pasgemaakte" also appears.
- Batch Operations → "Groep Operasies"; Batch Create → "Bondel Skep"; Batch Recode → "Grootmaat herkodering"; Batch View → "Besigtig Bondel".
- Goods Receipt → "Goedere Ontvang"; Goods Receipts → "Goedere Ontvangste"; Also acts as goods receipt → "Dien ook as goedere ontvangs".
- Bank Reconciliations → "Bank Rekonsiliasies"; New Bank Reconciliation → "Nuwe Bankrekonsiliasie"; Last Bank Reconciliation → "Laaste Bankversoening".
- Desktop Edition / Server Edition / Cloud Edition → "Desktop-uitgawe" / "Bediener-uitgawe" / "Wolk-uitgawe": "uitgawe" also means expense, and "Desktop" is left in English.
- Expense Claims → "Uitgawe-eise"; Expense Claim Payers → "Uitgawe Eise Betalers"; Expense Claims Summary → "Koste Eise Opsomming".
- Due date → "Betaalbaar datum" but Days to Due Date → "Dae tot Vervaldatum".
- Depreciation Calculation Worksheet → "Waardevermindering Berekening Werkskaart" but Amortization Calculation Worksheet → "Werksblad vir Amortisasieberekening".
- Accrual basis → "Opgeloopte bedrae grondslag" but Cash basis → "Kontant Basis". Suggested: "Toevallingsgrondslag" / "Kontantgrondslag".
- Access Token → "Toegangsteken" but Access Tokens → "Toegangstokens".
- Amounts are tax inclusive → "Bedrae sluit belasting in" but Amounts are tax exclusive → "Bedrag is Belasting Uitgesluit".
- Edit → "Wysig" but Edit Bank Rule → "Redigeer Bankrëel".
- Qty on hand → "Aantal voorhande" but the account Inventory on hand → "Voorraad op hande"; other quantity columns use "hoeveelheid" ("Hoeveelheid om te bestel").
- Email Templates → "E-pos Template / Sjablone": two alternatives in one label.
- Singular for plural: Late Payment Fees → "Laat Betalingsfooi". Plural for singular: New Customer → "Nuwe Kliënte"; New Division → "Nuwe Afdelings"; Fixed asset → "Vaste bates"; New Payslip Item → "Nuwe Salarisstrokie Items".
- Compounds written apart: "Joernaal Inskrywings", "Sluit Datum", "Basis Geldeenheid", "Kontrole Rekeninge", "Verkope Bestellings", "Verkope Kwotasies", "Aankoop Kwotasie", "Produksie Bestellings", "Bank Reëls", "Lyn Nommer", "Faktuur Adres", "Waardevermindering koers", "Inkomste staat" (Profit and Loss Statement). Form Defaults → "Vorm Standaard".

Typos and corrupted strings
- Credit Notes → "Kedietnotas" (Kredietnotas). Batch Update → "Bondel Opdateeer" (Opdateer).
- Not reconciled → "Nie gekonsilieer nie" (gerekonsilieer). Pending withdrawal / Pending withdrawals → "Hangende ontrekking" / "Hangende ontrekkings" (onttrekking).
- On a later date → "Op n volgende datum": missing apostrophe, and "volgende" is "next". Suggested: "Op 'n later datum".
- Edit Bank Rule → "Redigeer Bankrëel": the diaeresis is on the wrong letter (Bankreël).
- Reporting Categories → "Verslaggewing Kategorië" (Kategorieë). Custom amortization expense account → "Aangepasde amorisasie uitgawe-rekening" (amortisasie).
- Weighted average cost → "Gewigte gemiddelde koste" (Geweegde). Interdivisional loan → "Interdivisionele lening" (not an Afrikaans word; "Interafdelingslening").
- Receive email replies at a different address than you send from → "Ontvang e-pos terugvoering vanaf 'n ander adresse as waarvan versend": ungrammatical.
- Email address → "E-Posadres"; Business Details → "Besigheidbesonderhede"; Unit Name → "Eenheidnaam"; Exclude zero balances → "Sluit zero balanse uit" ("zero" left in English).

Wrong script or wrong language
- Dutch forms: Paid in full → "Opbetaald"; Invoiced → "Gefaktureerd"; Partially Invoiced → "Gedeeltelik Gefaktureerd" (Afrikaans: "Gefaktureer"); Also acts as delivery note → "Dien ook as leveringsnota" (afleweringsnota); Early payment discount → "Vereffingskorting" ("korting" is Dutch; "afslag"); Customer Portal → "Klanteportaal" and Sales Invoice Totals by Customer → "Verkoopsfakture Totale per Klant" ("Kliënt").

## Belarusian

Manager's Belarusian translation is broadly broken: many labels are mistranslated word for word, a number are wholly in Russian, and one is a corrupted string.

Likely wrong
- Invoice Amount → "Сума ў войску": "amount in the army".
- Payslip Totals per Item and Employee → "Агульныя сумы па плацёжным ведаміцях на кожны пункт і праціўніка": "... per point and opponent".
- Also acts as goods receipt → "Таксама дзейнічае як грашовы чэк": "also acts as a cash receipt".
- Goods Receipts → "Таварныя Паспарты": "goods passports".
- Sales Quotes → "Планы продажаў": "sales plans". Quotes → "Цытаты": quotations from a text. Sales Orders → "Парадкі продажу": "order" as sequence.
- Balance due → "Борг на початак перыяду": "debt at the start of the period", with the Ukrainian word "початак".
- Overdue → "Працягнуты": "extended". Net → "Чысты": "clean". Disposed → "Распараджаны": not a word for a disposed asset.
- Statement → "Заява", Supplier Statements → "Заявы пастаўшчыкаў": "application, declaration". Suggested: "Выпіска".
- Inter Account Transfer → "Пераклад паміж рахункамі": "пераклад" is a translation between languages. Suggested: "Перавод".
- Journal Entry → "Запіс у часопісе": "часопіс" is a magazine. Usual: "журнал".
- Income → "Прыбытак": "profit"; Profit itself → "Прыбыць", a Russianism.
- Fixed assets, at cost → "Нерухомы маёнтак, па коштах": "real estate, at prices".
- Reconciled → "Складаныя": "complicated". Cleared → "Разгледжанае": "examined". Cleared balance → "Склікаваны баланс": not a word.
- Division Exception Report → "Аддзел адхіленчах звестак": unintelligible.
- Cash transaction for cash flow statement purposes → "Гатыўкавая транзакцыя для мэт наведвання вылучэння грошавых сродкаў": meaningless.
- Forecast Profit & Loss Statement → "Прагноз Прыбытку & Збытку Заява": "forecast of profit & sales application".
- Customer Summary → "Супраць кліентаў": "against customers".
- Form Defaults → "Формы па змаўчанні": "default forms". Investment Market Prices → "Інвестыцыйныя рынкі коштаў": "investment markets of prices".
- Share of profit → "Распаўсюджванне прыбытку": "spreading of profit".
- Custom Field → "Прызначанае поле": "assigned field". Reference → "Спасылка": a hyperlink.
- Exclude from copying or cloning → "Вылучыць з капіравання або клонавання": "вылучыць" is "select, single out".
- Enforce multi-factor authentication → "Здзейсніць шматфактарную аўтэнтыфікацыю": "perform", not "enforce".
- Tax Reconciliation → "Падлік падаткаў": "tax count". Finished item → "Скончаны пункт": "ended point".
- New Write-off → "Новы спіс": "new list". New Payslip Item → "Новы элемент пачатковага ліста": "new item of the initial sheet".
- Aged Receivables / Aged Payables → "Пратэрмінаваная дэбіторская запазычанасць" / "Пратэрмінаваная крэдыторская запазычанасць": "overdue", not aged.
- Rate → "Тарыф": "tariff". Usual: "Стаўка".
- Tax payable → "Падлежаць да аплаты падаткі"; Accumulated depreciation → "Накапліваецца амартызацыя"; Pending withdrawals → "Чакаюць вывады грошай"; Paid by → "Заплаціў": verb phrases instead of names.
- Fixed total → "Фіксаваны агульны"; New Total → "Новы агульны"; New Investment → "Новы інвестыцыйны": adjectives with no noun.
- Unit cost → "Сабекошт": drops "unit". Total cost → "Агульная каштоўнасць": "total preciousness".
- Qty on hand → "Колькасць на руках": literally "in the hands". Qty on order → "Колькасць на замовленне" (Ukrainian word).
- Line → "Лінія": a drawn line; a document line is "радок". Trial Balance → "Спробны баланс": "tryout balance".
- Timestamp → "Часавы штэмп"; Decimal places → "Дзесятковыя месцы"; Subgroup of → "Падгрупа ад"; Impersonate → "Імітаваць"; Vacuum → "Вакуум": literal.
- Capital subaccounts → "Падлікавыя рахункі капіталу": "counting accounts".

Wrong script or wrong language
- Wholly Russian: Payslip Items → "Элементы расчетного листа"; Billable Expenses → "Возмещаемые расходы"; Book value → "Бухгалтерская стоимость"; Inventory Price List → "Прайс-лист товаров на складе"; Market price → "Рыночная цена"; Cost of sales → "Затраты на продажи"; Inventory kit → "Набор инвентаря"; Email Templates → "Шаблоны электронных писем"; Rounding expense → "Затраты на округление"; Accountants → "Бухгалтеры".
- Russian words or letters inside a label: Cash & cash equivalents → "Наличныя грошы і их эквіваленты"; Foreign exchange gains (losses) → "Прибыль (убыткі) ад валютнага курса"; General Ledger Transactions → "Транзакции па галоўнай кнізе"; Rounding → "Округленне"; Inventory Write-offs → "Спісанне товараў"; Funds contributed → "Внесеныя сродкі"; Contributions → "Вклады"; Project / Projects → "Проект" / "Проекты"; Withholding tax → "Удзержаны податак"; Direct method / Indirect method → "Прямы метод" / "Непрямы метод"; Days overdue → "Дні прастрочкі"; Date of disposal → "Дата списання"; New Purchase Invoice → "Новы счет-фактура прыдбання"; New Credit Note → "Новая кредитная нота"; Fixed Asset Summary → "Сводка па Асноўных Сродствах".
- Late Payment Fee → "Пеня за затримку платежу": Ukrainian "затримку".
- Add non-inventory cost into production → "Дадайце косhtы, якія не ўваходзяць у запасы, у вытворчасць": Latin letters "ht" inside a Cyrillic word.

Two English terms, one Belarusian word
- Depreciation Entries and Amortization Entries → both "Запісы амартызацыі" (two tabs with one name). Depreciation and Amortization → both "Амартызацыя". Depreciation rate and Amortization rate → both "Тэмп амартызацыі" ("tempo").
- Narration and Description → both "Апісанне".
- Income and Earnings → both "Прыбытак".

Inconsistent
- Fixed Assets → "Асноўныя засобы"; Fixed Asset → "Матэрыяльны актыў"; Fixed assets, at cost → "Нерухомы маёнтак, па коштах"; Fixed Asset Summary → "Сводка па Асноўных Сродствах".
- Accounts receivable → "Дэбіторская запазыка" but Accounts payable → "Крэдыторская запазычанасць".
- Inventory Item → "Пункт інвентару"; Inventory Items → "Асартымент"; New Inventory Item → "Новы запасны артыкул"; Item → "Пункт" but Item name → "Назва элемента".
- Credit Note → "Крэдытная нота"; Credit Notes → "Крэдытныя нататкі" ("notes, jottings"). Debit Note → "Дэбетавая нататка"; Debit Notes → "Дэбітавыя квітанцыі"; New Debit Note → "Новы дэбетавы квітанцыя".
- Delivery Note → "Пакунковы Ліст"; Delivery Notes → "Накладныя па адпраўцы"; New Delivery Note → "Новы акт дастаўкі"; Also acts as delivery note → "Таксама дзейнічае як накладная".
- Expense Claim → "Авансавая справаздача"; Expense Claims → "Патрабаванні па выдатках"; New Expense Claim → "Новы запыт на выдаткі"; Expense Claim Payers → "Плацельшчыкі па адшкодаванні затрат".
- Payslip → "Ведамасць аб выплаце зарплаты"; Payslips → "Разліковыя ведамасці"; New Payslip → "Новы Разлікавы лісток"; Payslip Summary → "Агляд выкладаў зарплаты".
- Bank Reconciliation → "Банкаўская праверка"; Bank Reconciliations → "Банкаўскія сверкі"; New Bank Reconciliation → "Новая банкаўская здакладчанне"; Last Bank Reconciliation → "Апошняе банкаўскае узгоджванне".
- Tax Code → "Код падатка" (should be "падатку"); Tax Codes → "Падатковыя коды"; New Tax Code → "Новы код падатку".
- Billable time (account) → "Час для аплаты" but Billable Time (tab) → "Рахунковы час". Billable expenses (account) → "Падлежаць адліку расходы" but Billable Expenses (setting) → "Возмещаемые расходы".
- Late Payment Fees (tab) → "Пені за пратэрміновыя выплаты"; the account → "Пеня за прасрочку"; Late Payment Fee → "Пеня за затримку платежу".
- Footer → "Ніжні калонтытул"; Footers → "Падзаканні"; New Footer → "Новы калантытул".
- Statement: Cash Flow Statement → "Звестка аб грашовых патоках", Financial Statements → "Фінансавыя звесткі", Customer Statements → "Звесткі па кліентах" but Supplier Statements → "Заявы пастаўшчыкаў", Profit and Loss Statement → "Справаздача аб даходах і стратах"; New Report → "Новы даклад".
- Employees → "Супрацоўнікі"; New Employee → "Новы работнік"; Employee Summary → "Рэзюме па працоўніку".
- Desktop Edition → "Настольнае выданне", Cloud Edition → "Воблачнае выданне" but Server Edition → "Серверная версія".
- Withholding tax → "Удзержаны податак"; Withholding tax receivable → "Падаткавы збор для атрымання"; Withholding tax payable → "Падатковы збор на выплату"; Withholding Tax Receipts → "Квітанціі аб утрыманні податкаў".
- Opening balance → "Пачатковае сальда" but Closing balance → "Заключны баланс"; Starting Balances → "Пачатковыя застаткі" but Starting balance → "Пачатковы баланс".
- Cash basis → "Касавы мэтад", Accrual basis → "Мэтад налічэння" but Direct method → "Прямы метод": two spellings of "method".
- Bank and Cash Accounts → "Банкаўскія і гатоўкавыя рахункі" but New Bank or Cash Account → "Новы банкаўскі або гатункавы рахунак" ("гатункавы" means "of a grade").

Typos and corrupted strings
- Custom expense account → "Наладжуваныкалілікалілікалілікалілікалілікалілікалілікалілікалілікаліць газ": corrupted string, a repeated syllable ending in "gas".
- New Goods Receipt → "Новы таварны прыем": ends with a line break.
- Overpaid → "Пераплачана.": stray full stop. Negative inventory clearing → "Адмоўны залік запасаў": the label carries its own quotation marks.
- Where → "Дзе…", Order by → "Сартаваць па…", Group by → "Групаваць па…": trailing ellipsis.
- Column → "Ставба"; Balanced → "Сбалансаваны"; Total → "Ўсяго" (a word cannot begin with "Ў" here); Withholding Tax Receipts → "Квітанціі ...".
- Gender errors: New Receipt → "Новы квітанцыя"; New Sales Order → "Новы замова на продаж"; New Production Order → "Новы замова на вытворчасць"; New Inventory Transfer → "Новы перамяшчэнне запасаў"; Qty reserved → "Зарэзерваванае колькасць"; Reverse charged → "Адваротная збор"; New Custom Report → "Новы карыстацкі справаздача".
- Case errors: Purchase Invoice → "Рахунак-фактура па набыццю"; Sales Order → "Заказ на продажу"; Multiple rates → "Некалькі стаўкі".

## Chinese (Traditional, Hong Kong)

Likely wrong
- Active → "封存": means "archived", the opposite. Suggested: "有效", "使用中".
- Credit Note / Credit Notes → "應付折讓通知書", Debit Note / Debit Notes → "應收折讓通知書": the prefixes "應付" (payable) and "應收" (receivable) read as swapped. Usual: "貸項通知單" / "借項通知單". Custom credit note title → "入賬通知書自設標題" uses a second name.
- Earnings (payslip) → "盈餘": "surplus". Suggested: "薪酬收入".
- Retained earnings → "營業盈餘": "operating surplus". Usual: "保留盈利", "保留溢利".
- Where → "地點": "location, place"; it is the filter clause. Suggested: "條件".
- To → "致": the email "to"; wrong for the end of a period ("至") and for a destination.
- Exclude from copying or cloning → "排除抄襲或複製": "抄襲" is plagiarism.
- Date Custom Fields → "自訂資料項目": says "data", not "date".
- Access type → "取存類別", Custom access → "自設取存": characters transposed; the word is "存取".
- Valid for → "有效至": "valid until", but the field takes a number of days.
- Qty available → "存貨數量": "stock quantity", does not say "available"; Qty to be available → "可用數量" says "available quantity". The two look shifted by one.
- Qty to deliver → "送貨數量", Qty to receive → "接收數量", Qty to order → "訂貨數量": lack the "still to be" sense.
- Order Amount → "訂貨數目": reads "quantity ordered", but it is a money value. Invoice Amount → "發票銀碼": colloquial.
- Receipt Rules → "收入規則", New Receipt Rule → "新收入規則", Uncategorized Receipts → "未分類收入": "收入" is income, not a receipt of money. Suggested: "收款".
- Freight-in → "進口貨運": "import freight".
- Disposed → "已變賣", Date of disposal → "變賣日期", Fixed assets - loss on disposal → "固定資產 - 變賣虧蝕": "sold off"; wrong for scrapped assets. Suggested: "處置".
- Groups to collapse → "倒塌群組": "collapse" as of a building. Group by → "聚合": "aggregate".
- Vacuum → "真空": the physical vacuum. Impersonate → "模仿": "imitate". Protocol → "規則": "rule".
- Pass-through (100%) → "越過(100%)": "skip over". Multiple rates → "多項利率": "interest rates". Rate → "數率": not a word.
- Column → "行列", Edit columns → "編輯行列": "rows and columns"; Add comparative column → "新增比較列" uses another word.
- Line number → "行數": "number of lines". Exact amount → "正確款額": "correct amount". Exactly → "正是": "precisely is".
- Email (field) → "發送電郵": "send email", a verb, on the address field.
- Net → "淨", By → "至" (due date options): not understandable as payment terms.
- Pending → "待定": "undecided". Can have pending transactions → "可能有未完成交易": "might have unfinished transactions".
- Equity → "股東權益": "shareholders' equity", odd for sole owners and partnerships.
- Custom title → "自定稱號": "稱號" is an honorific title. Next → "下一項": "next item"; for a button "下一步". View → "顯示": "display".
- Realized investment gains (losses) → "投資增值": "investment appreciation"; drops "realized" and the losses.
- Bank Reconciliation → "銀行賬平數", Reconciled → "已平數", Tax Reconciliation → "税項賬平數": colloquial. Usual: "對賬".
- Reverse charged → "反向收費": "reverse fee". Billable time - movement → "計費時間 - 流動": "flow". Division Exception Report → "異常部門報告": "abnormal division report".
- Net profit (loss) → "盈利 (虧蝕)": drops "net".

Two English terms, one Chinese word
- Item and Project / Projects → all "項目" (both appear on invoice, receipt and journal lines); Custom Field and Custom Fields → "自定項目" add a third use.
- Tabs and Label → both "標籤".
- Balance and Closing balance → both "結餘".
- Reconciled and Balanced → both "已平數".
- Clone → "複製" and Copy to → "複製到": the same verb.

Inconsistent
- Account → "賬目"; New Account → "新增賬戶"; Expense account → "開支賬戶"; Control account → "統制賬目" but Control Accounts → "統制賬戶"; Bank and Cash Accounts → "銀行及現金賬" but New Bank or Cash Account → "新銀行或現金賬戶".
- Journal Entries → "日記分錄"; Journal Entry → "日記記賬"; New Journal Entry → "新增日記賬"; Depreciation Entries → "折舊記賬".
- Inventory Items → "存貨品項" but Inventory Item → "存貨項目". Inventory Locations → "存貨地點" but Inventory Location → "存貨位置".
- Custom: "自定" (Custom Fields → "自定項目", Custom Reports → "自定報告"), "自訂" (Text Custom Fields → "自訂文字項目", New Custom Report → "新自訂報告") and "自設" (Custom access → "自設取存"); Image Custom Fields → "圖片自訂資料" also changes the noun.
- Reports → "報告" but New Report → "新報表", Report Transformation → "報表改造".
- Recurring: Recurring Transactions → "重覆交易"; New Recurring Sales Invoice → "新經常性銷售發票"; New Recurring Sales Order → "新重複銷售訂單"; New Recurring Receipt → "新重復收據". Four spellings.
- Goods Receipt → "貨物收據" but Also acts as goods receipt → "也可作為收貨收據".
- Group → "群組" but Income group → "收入類別", Subgroup of → "屬類別分組".
- Profit and Loss Statement → "收益表" but Forecast Profit & Loss Statement → "預測損益表". Profit → "盈利" but Revised profit → "修正利潤".
- Cleared → "已清"; Cleared balance → "已結算結餘"; On the same date → "同日清算".
- Balanced → "已平數"; Unbalanced → "不平數"; Out of balance → "非平數"; Not reconciled → "未完成賬目平數".
- Payslip Items → "糧單項目" but New Payslip Item → "新薪酬項目", Payslip Contribution Item → "薪酬供款項目".
- Withholding Tax Receipts → "預扣稅收據" but Withholding tax receipt → "預扣稅收款". Withholding tax payable → "應繳預扣稅" but Tax payable → "應付稅款".
- Bank Rules → "銀行規則" but Edit Bank Rule → "編輯銀行規定".
- Expense Claim Payers → "開支付款人" but New Expense Claim Payer → "新開支報銷付款人".
- Amounts are tax inclusive → "款項已連稅" but Amounts are tax exclusive → "數目未連稅". Rounding → "四捨五入" but Rounding expense → "捨入開支".
- Summary → "總結" but Capital Accounts Summary → "資本賬戶摘要". Batch Operations → "批次運作", Batch Create → "批次建立" but Batch View → "批量顯示".
- Sales Quotes → "報價單" but Purchase Quotes → "購貨報價單".
- Punctuation: Fixed assets, accumulated depreciation → "固定資產，累積折舊" but Intangible assets, accumulated amortization → "無形資產 - 累積攤銷"; Inventory - cost → "存貨成本價" but Inventory - sales → "存貨 - 銷售".
- Item code / Item name → "産品編號" / "産品名稱": "product", odd on forms that are not about products.

Typos and corrupted strings
- Uninvoiced → "未發票", Invoiced → "已發票", Partially Invoiced → "部份已出發票": the first two are ungrammatical and the third uses a different pattern.
- Show balances on cash basis → "現金準則時顯示結餘": awkward word order.

Wrong script or wrong language
- Variant characters mixed with the standard ones: Fixed Assets → "固定資産", Item code → "産品編號" ("産" beside "產" in "固定資產"); Customer Statements → "客戸月結單", New Customer → "新客戸" ("戸" for "戶"); Tax Reconciliation → "税項賬平數" ("税" beside "稅" in "稅務編碼"); Balance Sheet Accounts → "資產負債表帳目" ("帳" beside "賬" everywhere else).
- Port → "網路端口": mixes the Taiwan word "網路" with the mainland word "端口".

## Bosnian

Likely wrong
- Suspense → "Blokiraj nalog": the command "block the order". Suggested: "Prolazni konto".
- Cash basis → "Novac i novčani ekvivalenti": this is the Cash & cash equivalents label. Suggested: "Gotovinska osnova".
- Capital Accounts → "Kapitalni troškovi": "capital expenditure". The singular Capital Account is "Konto Kapitala". Suggested: "Konta kapitala".
- New Capital Account → "Neto konto kapitala": "Neto" (net) instead of "Novi" (new).
- Receipts → "Računi": "invoices, accounts"; collides with Sales Invoices → "Prodajni računi". The singular Receipt is "Priznanica". Suggested: "Priznanice".
- Payments → "Uplate", New Payment → "Nova Uplata", Uncategorized Payments → "Nekategorisane Uplate", Amount to pay → "Iznos za uplatu": "uplata" is money paid in. The singular Payment is "Isplata".
- To → "Za": "for"; the end of a period is "Do". By (due date option) → "od": "from"; should be "do".
- Narration → "Istorija": "history", the same word as the History screen.
- Bill of materials → "Trošak materijala": "cost of materials". Suggested: "Sastavnica".
- Withholding Tax Receipts → "Prihodi od poreza po odbitku": "income from withholding tax". Suggested: "Potvrde o porezu po odbitku".
- Withholding tax payable → "Plaćanje poreza po odbitku": "payment of withholding tax". Suggested: "Obaveza za porez po odbitku".
- Balance due → "Dospijeće salda": "maturity of the balance". Coming due → "Dospijeće roka": "maturity of the term".
- Overdue → "Dugovanje": "debt". Available credit → "Dostupni saldo": "available balance".
- Overpaid → "Pretplaćen": "subscribed". Suggested: "Preplaćeno".
- Aged Receivables / Aged Payables → "Zastarjela potraživanja" / "Zastarjele obaveze": "statute-barred". Suggested: "Starosna struktura potraživanja / obaveza".
- Disposed → "Raspolagao": "he had at his disposal". Disposed intangible asset → "Odložena nematerijalna imovina": "deferred" or "put away".
- Billable Time Summary → "Sažetak fakturisanog vremena": "invoiced time", not billable. Payslip Summary → "Sažetak uplatnice": "payment slip".
- Division / Divisions → "Podjela" / "Podjele": "splitting". New Division is "Nova Divizija".
- Freight-in → "Špedicija u": "forwarding in". Pass-through (100%) → "Prođi kroz (100%)": the command "walk through".
- Reverse charged → "Obrnuto naplaćeno": "charged backwards". Impersonate → "Pretvarati se": "to pretend".
- Vacuum → "Usisavanje": vacuum cleaning. Obscure Mode → "Nejasan način rada": "unclear mode". Groups to collapse → "Grupe za srušiti": "groups to demolish".
- Extension → "Produžetak": a prolongation. Suggested: "Ekstenzija".
- Number Custom Fields → "Broj Prilagođenih Polja": "count of custom fields".
- Qty on hand → "Dostupne količine": "available quantities", not on hand.
- Unit cost → "Cijena po jedinici": "price per unit"; Unit price is "Jedinična cijena". Suggested: "Jedinični trošak".
- Fixed assets, at cost → "Fiksna imovina, po cijeni": "at price". Suggested: "po nabavnoj vrijednosti".
- Cleared → "Očišćeno": "cleaned". Book value → "Vrijednost": just "value".
- Inventory on hand → "Lager": colloquial.
- Realized investment gains (losses) → "Kapitalni dobici na investicijama": drops "realized" and the losses. Investment gains (losses) → "Prihodi od investicija (gubici)": "income".

Two English terms, one Bosnian word
- Qty on hand → "Dostupne količine" and Qty available → "Dostupna količina": plural against singular only.
- Inventory Value Summary and Inventory Quantity Summary → both "Kretanje količine zaliha".
- Sales Order and Purchase Order → both "Narudžbenica"; Sales Orders and Purchase Orders → both "Narudžbenice".
- Depreciation Entries and Amortization Entries → both "Unosi amortizacije".
- Cash basis and Cash & cash equivalents → both "Novac i novčani ekvivalenti".
- Accounts payable and Liabilities → both "Obaveze".
- Narration and History → both "Istorija".
- Debit Note and Debit Notes → both "Knjižna terećenja" (plural for the singular).

Inconsistent
- Business → "Posao"; Businesses → "Poslovanja"; Add Business → "Dodaj Poslovanje"; Create New Business → "Kreiraj Novi Biznis"; Business Details → "Detalji o kompaniji"; Restore Business → "Vratite posao".
- Goods Receipts → "Primke Robe"; Goods Receipt → "Primitak Dobara"; Also acts as goods receipt → "Također služi kao prijem robe".
- Delivery Note → "Bilješka isporuke" ("delivery remark") but Also acts as delivery note → "... dostavnica".
- Sales Invoice → "Prodajni račun" but Closed invoice → "Zatvorena faktura", New Purchase Invoice → "Nova faktura nabavke". Invoiced → "Fakturisano" but Partially Invoiced → "Djelomično fakturirano".
- Account → "Konto", Expense account → "Troškovni konto" but New Account → "Novi račun", Control account → "Kontrolni račun", Special Account → "Posebni račun".
- Fixed Assets → "Stalna sredstva"; Fixed asset → "Stalna imovina"; Fixed assets, at cost → "Fiksna imovina, po cijeni".
- Customer Statements → "Izvodi kupaca"; Customer Statement → "Kartica kupca"; Supplier Statements → "Izjave dobavljača" ("declarations").
- Expense Claim → "Zahtjev za nadoknadu troškova"; Expense Claims → "Potraživanje troškova"; Expense claims (account) → "Potraživanje za troškove"; Expense Claim Payers → "Obveznici potraživanja"; New Expense Claim Payer → "Novi platiša zahtjeva za troškove".
- Bank Reconciliations → "Bankovne Rekonsilijacije"; Bank Reconciliation → "Usaglašavanje bankovnog računa"; New Bank Reconciliation → "Nova bankovna usklađivanje"; Reconciled → "Izmireno" ("settled") but Not reconciled → "Nije usklađeno"; Tax Reconciliation → "Poreska izmirenja".
- Profit and Loss Statement → "Bilans uspjeha" but Forecast Profit & Loss Statement → "Prognoza Izjava o Dobitku i Gubitku"; Cash Flow Statement → "Izjava o novčanom toku" ("declaration").
- Inventory Transfer → "Prijenos zaliha" but Inventory Transfers → "Transferi Inventara".
- Late Payment Fees (tab) → "Naknade za kasnenje uplate"; the account → "Naknade za kašnjenje pri plaćanju"; Late Payment Fee → "Naknada za kašnjenje plaćanja".
- Folders → "Fascikle" but New Folder → "Nova mapa". Attachments → "Prilozi" but Attachment → "Prikvačeni dokument". Email Templates → "Email šablon" (singular) but Email template → "Predložak emiala".
- Batch Operations → "Skupne Operacije"; Batch Recode → "Grupno ponovno kodiranje"; Batch Create → "Napravi seriju"; Batch Update → "Ažuriraj seriju"; Bulk Update → "Zbirne nadogradnje".
- Line → "Red" but Lines → "Linije", Line number → "Broj linije".
- Exchange rate → "Kurs"; Exchange Rates → "Kurs valute"; New Exchange Rate → "Nova Valutna Stopa".
- Debit Note → "Knjižna terećenja" but New Debit Note → "Nova Debitna Beleška".
- Withholding tax → "Porez po odbitku" but Withholding tax receivable → "Potraživanje za zadržani porez".
- Division → "Podjela"; New Division → "Nova Divizija"; Interdivisional loan → "Interdivizionijski zajam" (not a word).
- Item → "Stavka" but Inventory Item → "Artikal zalihe".

Typos and corrupted strings
- Pending withdrawals → "Podizanja gotivine na čekanju" (gotovine). Email template → "Predložak emiala" (emaila).
- Show balances for specified period → "Prikaži balans za specfičan period" (specifičan). Lock accounting periods → "Zaključajte računovodske periode" (računovodstvene).
- Late Payment Fees → "Naknade za kasnenje uplate" (kašnjenje).
- New Bank Reconciliation → "Nova bankovna usklađivanje", Last Bank Reconciliation → "Posljednja bankovna usklađivanje": gender error.
- If paid within → "Ako plaćeno unutar"; Fixed total → "Fiksni ukupno": ungrammatical.
- Also acts as delivery note → "Također služi kao dostavnica.": stray full stop. Until → "Do datuma:": colon inside the label. First in, first out → "Prvo ušlo, prvo izašlo": the label carries its own quotation marks.
- New Production Order → "Nalog za proizvodnju": no "New". Transactions → "Transakcija": singular.
- Anglicisms: Print → "Printaj"; Copy to clipboard → "Kopiraj na klipbord".

Wrong script or wrong language
- Serbian (ekavian) forms: History → "Istorija"; New Debit Note → "Nova Debitna Beleška"; Obsolete Features → "Zastarele Značajke"; New Custom Report → "Novi Prilagođeni Izveštaj"; Next issue date → "Sledeći datum izdanja"; Enforce multi-factor authentication → "Sprovedite višefaktorsku autentifikaciju".
- Croatian forms: Reorder point → "Točka ponovnog naručivanja"; Financing activities → "Financijske Aktivnosti".

## Azerbaijani

Likely wrong
- Tabs → "Xənalar": means "cells, fields" (and misspelt; the word is "xana"); the same word as in Custom Fields → "Fərdi Xənalar".
- Currencies → "Məzənnələr": means "exchange rates", identical to Exchange Rates. Suggested: "Valyutalar".
- Balance Sheet → "Balans Hesabı": "balance account", identical to Balance Sheet Account. Suggested: "Mühasibat balansı".
- Trial Balance → "İlkin Balans Hesabatı": "initial balance report". Suggested: "Sınaq balansı".
- Book value → "İlkin Dəyər": "initial value", the opposite notion. Suggested: "Balans dəyəri".
- Consideration received → "Rəy qəbul edildi": "opinion received".
- Reverse charged → "Ödəniş geri qaytarılıb": "payment refunded".
- Net (due date option) → "Cəmi": "total", identical to Total.
- Multiple rates → "Bir sıra məzənnələr": "məzənnə" is an exchange rate; a tax rate is "dərəcə".
- From / To → "Kimdən" / "Kimə": "from whom" / "to whom"; wrong for dates and inventory locations.
- Out of balance → "Balansa daxil deyil": "not included in the balance".
- Closed invoice → "Ödənilmiş Hesab-Faktura": "paid invoice".
- Balance due → "Dövrün sonuna qalan Borc": "debt remaining at period end".
- Until further notice → "Əlavə xatırlama mesajına qədər": "until an additional reminder message".
- Average cost → "Orta Qiymət": "average price". Total cost → "Ümumi məbləğ": "total amount". Acquisition cost → "Satınalma xərcləri": "purchasing expenses". Inventory Cost Correction → "İnventar Xərclərinin Korreksiyası": "expenses".
- Valuation method → "Orta dəyər hesablama üsulu": "average value calculation method". Manual → "Fərdi dəyər": "individual value".
- Import → "Əlavə etmək": "to add". Import Business → "Təşkilatın məlumatlarını Əlavə etmək".
- Delivery Note → "Qaimə-Faktura": an invoice-waybill; the checkbox Also acts as delivery note says "çatdırılma qeydi".
- Realized investment gains (losses) → "İnvestisiyalardan kapital artması": drops "realized" and the losses.
- Division Exception Report → "Bölmə üzrə Hesabat": "report by division", drops "exception". Pass-through (100%) → "Tam (100%)": "full".
- Employee clearing account → "İşçilərin əmək haqqı hesabı": "employees' wages account", drops "clearing".
- Enforce multi-factor authentication → "Çox-faktorlu autentifikasiyanı həyata keçirin": "carry out", not "enforce".
- Number Custom Fields → "Nömrə formatında olan Fərdi Xənalar": "nömrə" is an identifying number, not a numeric value. Checkbox Custom Fields → "Fərdi Xənalar üçün işarə qutusu": "checkbox for custom fields".
- Profit and Loss Statement (Actual vs Budget) → "Mənfəət və Xərclər Hesabatı (Faktiki - Büdcə göstəricilərin Müqaisəsi)": "Xərclər" (expenses) for "loss", and "Müqaisəsi" is misspelt.
- Advanced Queries → "Əlavə Göstəricilər": "additional indicators". Layout → "Çərçivə": "frame". History → "Əməliyyatların tarixi": "date of the transactions". Backup → "Arxivləşdir": "archive".
- Journal Entry → "Birbaşa Müxabirləşmə": "direct correspondence". Usual: "jurnal yazılışı". Debit → "Debit", Debit Note → "Debit Not": the usual word is "debet".
- Payslip → "Hesablanmış Əmək Haqqı": "accrued wages".
- Request for quotation → "Kotirovka sorğusu - məbləğlər hissəsini qizlət": adds "hide the amounts part", and "qizlət" is misspelt.
- Form Defaults → "Sənədin İlkin Formasını Yarat": "create the initial form of the document". Column → "Sütunu Əlavə Et": "add the column". Copy to → "Kopyala": plain "copy".
- Label → "Qeydli İşarə"; Enabled → "Aktiv-mümkün olan": two alternatives joined by a hyphen.
- Paid from → "Tərəfindən Ödəniş": a dangling "payment by". By (due date option) → "Qədər": "until".
- Item → "Malın adı": "name of the goods", also used for services and payslip items. Forecasts → "Təxminlər": "guesses"; usual "proqnoz".

Two English terms, one Azerbaijani word
- Currencies and Exchange Rates → both "Məzənnələr".
- Balance Sheet and Balance Sheet Account → both "Balans Hesabı".
- Net and Total → both "Cəmi".
- Unit cost and At cost → both "Maya dəyəri". Price and Unit price → both "Qiymət".
- Description and Narration → both "Təsvir".
- Inventory Item and Inventory Items → both "Mal-Material". Tax Code and Tax Codes → both "Vergi kodu". Singular for a tab name.
- Expense Claim and New Expense Claim → both "Təxtəlhesab şəxsin Yeni Hesabatı" (contains "New", and "Təxtəlhesab" is misspelt).
- Opening balance → "İlkin Qalığ" and Starting balance → "İlkin qalığ".
- Customer and Recipient → both "Alıcı". Subject and Theme → both "Mövzu". Extensions and Additions → both "Əlavələr". Expenses and Less → both "Xərclər".
- Conditions: contains and is → both "daxildir"; does not contain and is not → both "daxil deyil"; is empty and is zero → both "boşdur".
- Control account → "Müxabirləşmə üçün Xüsusi Hesab" and Special Account → "Müxabirləşmə üçün Özəl Hesab": "xüsusi" and "özəl" are synonyms.
- Qty available → "Miqdar mövcuddur" (a sentence, "the quantity is available") and Qty to be available → "Mövcud miqdar" ("available quantity").
- Customer Statements → "Alıcılar üzrə hesabatlar": the word of Reports → "Hesabatlar".

Inconsistent
- Expense Claims (tab) → "Xərc iddiaları"; the account → "Təhtəlhesab Şəxslər ilə Hesablaşmalar"; Expense Claim → "Təxtəlhesab şəxsin Yeni Hesabatı"; Expense Claim Payers → "Təhtəlhesab xərcləri ödəyənlər".
- Sales Invoice → "Satış Faktura" (ungrammatical); Sales Invoices → "Satış Fakturaları"; Closed invoice → "... Hesab-Faktura".
- Goods Receipt → "Mal-Materialın Mədaxili"; Goods Receipts → "Mal-Materilların Mədaxili"; Also acts as goods receipt → "Həmçinin malların qəbulu kimi daxil edilsin".
- Bank Reconciliation and Bank Reconciliations → "Bank çıxarışları ilə tutuşdurma" but Last Bank Reconciliation → "Son Bank Üzləşməsi".
- Pending deposit → "Gözləyən-yolda olan pul vəsaitlərin mədaxili" but Pending deposits → "Gözlənilən mədaxillər".
- Payments → "Ödəmələr" but New Payment Rule → "Yeni Ödəniş Qaydası".
- Inventory: "Mal-Material" in most labels but "İnventar" in Inventory Unit Costs → "İnventar maya dəyərləri", Inventory Quantity by Location → "Anbara görə inventar miqdarı".
- Business → "Təşkilat" but Restore Business → "Biznesi bərpa edin".
- Access Tokens → "Giriş Tokenleri" but New Access Token → "Yeni İcazə Nişanı".
- Starting Balances → "İlkin Qalığlar" but New Starting Balance → "Yeni Başlanğıc Balans".
- Reference → "Sənədin Nömrəsi" but Automatic reference → "Avtomatik istinad".
- Billable time → "İş Vaxtı üçün Alıcıdan alınan ödəniş" ("payment taken from the customer for working time") but Billable time - invoiced → "Fakturalı vaxt - Hesab-Faktura yazılmışdı".
- Deduction → "Çıxılma" but Deductions → "Əmək Haqqından tutulan Vergi və Digər Məcburıi Ödənişlər" (a long phrase, misspelt).
- Buttons: Edit → "Dəyişmək", View → "Baxmaq", Remove Business → "Təşkilatı Silmək" (infinitives; "Silmək" is "delete") but Create → "Yarat", Update → "Yenilə", Delete → "Sil" (imperatives).
- Batch Operations → "Cəm halında olan əməliyyatlar"; Batch Create → "Cəm halında Yarat"; Batch Recode → "Cəm formada kodlaşdırma"; Batch View → "Hamısına Bax". "Cəm halında" is the grammatical plural; "kütləvi" or "toplu" is expected.
- Withholding tax → "Mənbədən Vergi"; Withholding tax receipt → "Mənbədən Vergisi Mədaxili"; Withholding tax receivable → "Mənbədən Vergisi üzrə Debitor Borc" (ungrammatical).
- Overdue → "Gecikmə" and Overpaid → "Artıq ödəmə" (nouns) but Paid → "Ödənildi" (verb).

Typos and corrupted strings
- Accounts receivable → "Debtor borcları" (Debitor).
- Suspense → "Müxbirləşmələrə daxil olmayan Məbləğlər" (Müxabirləşmələrə); also a very long label, "amounts not included in the postings".
- Custom Field / Custom Fields → "Fərdi Xəna" / "Fərdi Xənalar" (xana).
- Balance → "Qalığ", Starting Balances → "İlkin Qalığlar", Actual balance → "Faktiki Qalığ", Qty on hand → "Anbarda olan qalığ say ilə" (qalıq).
- Foreign exchange gains (losses) → "Məfənnə fərqlərindən yaranan mənfəətlər (zərərlər)" (Məzənnə).
- "Materillar" for "Materiallar": Inventory - cost → "Mal-Materillar - maya dəyəri"; Inventory - sales → "Mal-Materillar - satış"; Inventory Kits → "Mal-Materilların Dəstləri"; Goods Receipts → "Mal-Materilların Mədaxili"; Inventory Profit Margin → "Mal-Materilların Rentabelliyi".
- Inventory Locations → "Mal-Marerialların yerləşdiyi Anabrın Adı" (Materialların, Anbarın); Inventory Write-off → "Mal-Materiallın Silinməsi"; Bill of materials → "Materiallarin siyahısı".
- Negative inventory clearing → "Mənfı qalıq malların dəyəri" (Mənfi). Written-off → "Silinmış" (Silinmiş). Uncategorized → "Kategoriyasız" (Kateqoriyasız).
- Employees → "Işçilər", User Permissions → "Istifadəçinin hüquqları": dotless capital "I" for "İ".
- Cleared balance → "Tarazdırışdırılmış balans": garbled. Payee → "Pul Vəsaiti alan Alanın Adı": duplicated word.
- Add line → "Sətr əlave et", Add comparative column → "Müqayisə sütununu əlave et" (əlavə).
- Fixed Asset Summary → "Əsas Vəsaitln Xülasəsi". Fixed assets - depreciation → "Əsas Vəsaitlər- köhnəlmə": spacing.
- Billable expenses - invoiced → "Alıcı tərəfindən qarşılanan xərclər  - Hesab-Faktura yazılmıış": double space and "yazılmıış".
- SMTP server → "SPTP Sadə Poçt Transfer Protokolu serveri" (SMTP). Show at the top of printed documents → "Çap sənədlnin yuxarı hissəsində göstər". Advanced Query → "Əlavə Gösrərici". Order by → "Buna görə Sirala…" (Sırala).
- Payslips → "Hesablanmış Əmək Haqqları" (Haqları). Access Tokens → "Giriş Tokenleri" (Tokenləri). Qty reserved → "Qty saxlanılıb": half English.
- Grammar: New Footer → "Yeni Altyazısı"; New Late Payment Fee → "Yeni Gec Ödəməyə görə Cəriməsi"; New Investment Market Price → "Yeni İnvestisiya Bazar Qiyməti ilə" (stray "ilə"); New Amortization Entry → "Yeni Amortizasiya əməliyyatın Daxil olunması".

Awkward
- Sentences or explanations as labels: Lock Date → "Əməliyyatların Dəyişdirilməsinin Qadağa Tarixi"; Lock accounting periods → "Mühasibat dövrlərin dəyişdirilməsi qadağandı"; Footers → "Altyazılar - Çap Sənədin ən alt sətrində yazılan məlumatlar"; Alias → "Sətri istədiyiviz kimi adlandırın" ("name the line as you wish"); Round decimals → "onluqları - nöqtədən sonra rəqəmləri Yuvarla"; Statement balance → "Bank Çıxarışına əsasən Dövrün sonuna olan Qalığ".
- Paid by → "Kim tərəfindən Ödənildi"; Received in → "Hansı Hesaba"; Coming due → "Borc yaranmasına vaxtı çatır"; If paid within → "Ödəniş bu tarixlərdə olarsa" ("if the payment is on these dates").
- Where → "Harada ki…", Group by → "Buna görə Qrupla…": trailing ellipsis. Zero (0%) → "sıfır (0%)": lower case. Non-inventory Items → "Qeyri-Mal-Material Maddələri".

## Galician

Likely wrong
- General Ledger → "Borde xeral": "general edge", nonsense. Suggested: "Libro maior" (General Ledger Summary is "Resume xeral da contabilidade").
- Journal Entry and Journal Entries → both "Entrada do xornal": "xornal" is a newspaper, and the tab is singular. Suggested: "Asento de diario" / "Asentos de diario". New Journal Entry → "Nova entrada no xornal" but New Recurring Journal Entry → "Nova entrada de diario recorrente".
- Sales Quote / Sales Quotes / Quote → "Nota de venta" / "Notas de venta" / "Nota": a "sales note". Suggested: "Orzamento de venda" (Purchase Quote is already "Orzamento de compra").
- New Sales Quote → "Nova liña de producto": "new product line". New Recurring Sales Quote → "Nova cita de vendas recorrentes": "cita" is an appointment.
- Payee → "Pagado": means "paid", and is identical to the status Paid → "Pagado". Suggested: "Beneficiario".
- Bill of materials → "Factura de materiais": "factura" is an invoice. Suggested: "Lista de materiais".
- Equity → "Capital": reads as share capital and clashes with the capital accounts. Suggested: "Patrimonio neto".
- Accrual basis → "Réxime de competencia": a Brazilian term. Suggested: "Criterio de devindicación". Cash basis → "Réxime de caixa" but Show balances on cash basis → "Amosar saldos na base de efectivo".
- Obscure Mode → "Modo Oscuro": reads as dark mode, a different feature; "oscuro" is also Spanish.
- Vacuum → "Vacío": Spanish for "empty". Suggested: "Compactar". Impersonate → "Impersonar": not a Galician word.
- Pass-through (100%) → "Paso a través (100%)": word for word, meaningless.
- Negative inventory clearing → "Liquidación negativa de inventario": reads "negative settlement of inventory".
- Customer / Supplier Statements (Transactions) → "Declaracións do cliente (Transaccións)" / "Declaracións do Provedor (Transaccións)": "declaracións" are tax returns. Suggested: "Extractos" or "Estados de conta".
- To (end of a date range) → "Para": "for". Suggested: "Ata". By (due date) → "Por".
- Cleared → "Resolto": "solved"; yet Cleared balance → "Saldo liquidado".
- Reverse charged → "Carga inversa": the usual term is "Inversión do suxeito pasivo".
- Freight-in → "Gastos de envío": reads as outbound shipping costs. Narration → "Corpo da entrada" ("body of the entry"). Suspense → "Temporal": unclear as an account name.
- Aged Receivables → "Recebíveis antigos" (Portuguese), Aged Payables → "Deudas antigas" (Spanish "deudas"): "old", not aged. Suggested: "Antigüidade das contas a cobrar" / "Antigüidade das contas a pagar".
- Trial Balance → "Balance de proba". Suggested: "Balance de comprobación". Opening / Closing balance → "Balance de apertura" / "Balance de cerre". Suggested: "Saldo de apertura" / "Saldo de peche".

Two English terms, one Galician word
- Qty on hand and Qty available → both "Cantidade dispoñible", two different inventory columns. Suggested for Qty on hand: "Cantidade en existencia".
- Amount and Qty → both "Cantidade". Amount should be "Importe"; the same in Order Amount → "Cantidade da orde", Exact amount → "Cantidade exacta", Amounts are tax inclusive → "Cantidades con impostos incluidos" (also missing the accent: "incluídos").
- Payee and Paid → both "Pagado". Email address and Email → both "Correo electrónico".

Wrong language (Spanish or Portuguese instead of Galician)
- Sales → "Ventas"; Sales Invoice / Sales Invoices → "Factura de venta" / "Facturas de venta"; New Sales Invoice → "Nova factura de ventas". Galician is "venda", which Manager uses in Sales Orders → "Pedidos de Vendas".
- Supplier / Suppliers → "Proveedor" / "Proveedores" (Spanish; Galician "Provedor"), and Portuguese "fornecedor" in Supplier Statements → "Estados de contas do fornecedor" and Taxable Purchases per Supplier → "Compras tributables por fornecedor".
- Summary → "Resumen" (Galician "Resumo"). Unit price → "Precio Unitario" ("Prezo unitario"). Rent → "Alquiler" ("Alugueiro").
- Profit and Loss Statement → "Folla de pérdidas e ganancias"; Net profit (loss) → "Beneficio neto (pérdidas)". Galician is "perdas".
- Statement of Changes in Equity → "Estado de variacións do patrimonio líquido": "patrimonio líquido" is Portuguese.
- Recurring Transactions → "Transaccións recurrentes" ("recorrentes"). Production Order → "Orde de Producción" ("Produción"). Due date → "Data de vencimento" ("vencemento").
- New Folder → "Nova carpeta" but Folders → "Cartafoles". New Investment → "Nova inversión" but Investment → "Investimento".
- Early payment discounts → "Descontos por pagamento antecipado" ("anticipado"). If paid within → "Se pago dentro de". Legal fees → "Honorarios advocatícios". Accounting fees → "Costes da contabilidade". Motor vehicle expenses → "Costos dos vehículos de motor" (Galician "custos").
- Are you sure? → "¿Estás seguro?": Galician does not use the opening "¿".
- Deductions → "Deduccións" (Galician "Deducións"; the singular Deduction is correctly "Dedución").

Typos and corrupted strings
- Inventory Cost Correction → "Correción do Custo do Inventario" ("Corrección"). Item → "Obxeto" ("Obxecto"; "Artigo" would be the natural word). Statement → "Extrato" ("Extracto").
- Lock Date → "Data de Bloqueo" and Depreciation → "Depreciación": both strings end with a line break.
- ... and amount is → "...e o importe é": missing space after the dots. Batch Recode → "Re-codificación en lote".

Inconsistent
- Debit → "Cargo" but Credit → "Crédito": a mismatched pair (the pairs are "cargo" / "aboamento" or "debe" / "haber").
- Payslip → "Recibo de salario"; Payslips → "Recibos de soldo"; New Payslip → "Nova Nómina"; Payslip Items → "Elementos da Nómina"; Payslip Summary → "Resumo de Comprobante de Salario". Net pay → "Pago Neto" but Gross pay → "Salario bruto".
- Earnings → "Gañancias"; gains are "Gaños", "Gañancias" and "Ganancias" in different labels (Investment gains (losses) → "Gaños (perdas) de investimento", Unrealized gains → "Gañancias non realizadas", Realized gains (losses) → "Ganancias (perdas) realizadas"). Standard is "ganancias"; for pay, "Retribucións".
- Payment → "Pago" but Payments → "Pagamentos", New Payment → "Novo Pagamento". Overpaid → "Exceso de pago": a noun among adjective statuses.
- Business → "Negocio", Add Business → "Engadir Negocio" but Businesses → "Empresas", Remove Business → "Eliminar Empresa".
- Sales Order → "Orde de venda" but Sales Orders → "Pedidos de Vendas"; Production Order → "Orde de Producción" but Production Orders → "Pedidos de produción".
- Late Payment Fees (tab) → "Custos de pagamento atrasado"; Late payment fees (account) → "Taxas de pago atrasado"; New Late Payment Fee → "Nova tarifa por pago atrasado".
- Exchange rate → "Taxa de cambio" but Exchange Rates → "Tipos de cambio". Rate → "Taxa", Multiple rates → "Tarifas múltiples", Tax rate → "Tipo impositivo".
- Bank Reconciliations → "Reconciliacións Bancarias" but New Bank Reconciliation → "Nova Conciliación Bancaria". Reconciled → "Reconciliada" (feminine) but Not reconciled → "Non reconciliado".
- Customer Statement → "Estado do cliente"; Customer Statements → "Listado movementos de cliente"; Customer Statements (Transactions) → "Declaracións do cliente (Transaccións)".
- Withholding tax → "Imposto de retención"; Withholding tax receivable → "Imposto retido a cobrar"; Withholding tax payable → "Retención de impostos a pagar".
- Disposed → "Desfeito"; Disposed fixed asset → "Activo fixo desincorporado"; Disposed intangible asset → "Activo intanxible desbotado"; Date of disposal → "Data de disposición". Write-off → "Anulación" but Inventory Write-offs → "Baixas de inventario".
- Goods Receipts → "Recibos de Mercadorías" but New Goods Receipt → "Nova recepción de mercadorías"; "Recibo" is also Receipt.
- Credit Notes (tab) → "Nota de crédito" (singular). Inventory Item → "Artigo do inventario" but Inventory Items → "Artigos de inventario".
- Delete → "Borrar" but Batch Delete → "Eliminar en lote", and Remove Business → "Eliminar Empresa". Batch Operations → "Operacións por lotes" but the other batch labels use "en lote".

Awkward
- Backup → "Copia de respaldo" (usual: "Copia de seguridade"). Settings → "Configuracións" (plural). Balance Sheet → "Folla do balance". Received in → "Recibido" (drops "in").
- Depreciation Calculation Worksheet → "Folla de cálculo de depreciación": "folla de cálculo" also means spreadsheet.

## Swahili

Manager's Swahili translation is broadly unreliable: many labels are sentences or imperatives instead of names, and core accounting words are not the usual ones.

Likely wrong
- Debit → "Deni": "debt". Credit → "Mtoe": "take out". Total debits → "Jumla ya Mpe" (a third word) while Total credits → "Jumla ya Mtoe". None are accounting terms. Suggested: "Debiti" / "Krediti".
- Credit Note → "Hati ya wadai", Credit Notes → "Hati za wadaiwa", Debit Note → "Hati ya mdaiwa", Debit Notes → "Hati za wadai": "wadai" (creditors) and "wadaiwa" (debtors) swap between singular and plural, so the Debit Notes tab carries the wording of the Credit Note. Custom credit note title → "Kichwa cha noti ya mkopo maalum" ("loan note"). Suggested: "Hati ya krediti" / "Hati ya debiti".
- Customize → "Ongeza Ujuzi": "increase knowledge".
- Clone → "Bonyeza hapo kutekeleza": "click there to execute".
- Tabs → "Vitenganishi": "separators". Suggested: "Vichupo".
- Accrual basis → "Taarifa kwa Mfumo wa Malipo ya Mbele": "report on the prepayment system".
- Withholding tax payable → "Kodi ya k withholding inayolipwa": broken, half English.
- Copy to clipboard → "Nakili miamala iliyoletwa kwa pamoja ipeleke eneo maalum": "copy the transactions brought together and send them to a special area".
- Batch Update → "Ingiza miamala kwa mkupuo": "enter transactions in bulk". Batch Recode → "Rekodi wa kundi": meaningless.
- Purchase Quote / Purchase Quotes → "Uagizaji wa bidhaa za kununuliwa" / "Maagizo ya bidhaa za kununuliwa": reads as a purchase order. Suggested: "Nukuu ya bei ya manunuzi".
- Chart of Accounts → "Jedwali la Kasma"; Code → "Kasma"; Item code → "Nambari ya kasma"; Tax Code → "Kasma ya kodi": "kasma" is a budget vote, used here both for accounts and for every kind of code. Suggested for the chart: "Jedwali la akaunti".
- Custom Field and Custom Fields → "Maelezo ya ziada": "additional notes". Suggested: "Sehemu maalum".
- Custom income account / Custom expense account → "Akaunti ya kawaida ya mapato" / "Akaunti ya kawaida ya matumizi": "ordinary", the opposite of custom. Custom depreciation expense account → "Akaunti ya gharama ya uharibifu wa desturi" ("damage of customs"). New Custom Report → "Ripoti Mpya ya Desturi"; Custom Reports → "Taarifa za kiujumla" ("general reports").
- Billable Time → "Muda wa kushughulikia ankara ya malipo": "time for handling the invoice". Billable Expenses → "Ankara ya matumizi": "expense invoice".
- Due date → "Kabla ya Tarehe": "before date". Coming due → "Inakaribia kuisha muda" ("about to expire"). Valid for → "Imara kwa" ("sturdy for"). Net → "Halisi" ("real").
- Available credit → "Deni lililopo": "existing debt". Credit limit → "Ukomo wa madeni" ("limit of debts").
- Qty owned → "Idadi ya bidhaa zitakazokuwepo": "number of goods that will be present". Qty reserved → "Kiasi kilichohifadhiwa" ("stored"). Reorder point → "Sehemu ya Upangaji upya" ("place of rearranging").
- Unit price → "Gharama kwa kimoja": "cost", not price. Unit Name → "Jina la Kundi la Bidhaa" ("name of the group of goods"). Unit cost → "Gharama ya kila kitengo" ("kitengo" is a department).
- Freight-in → "Bidhaa zilizosafirishwa toka ughaibuni": "goods shipped from abroad". Bill of materials → "Ankara ya bidhaa" ("invoice"). Finished item → "Bidhaa iliyoisha" ("item that ran out"). Manual → "Mwongozo" ("handbook").
- Inventory Cost Correction → "Marekebisho ya Gharama za Hisa"; Inventory Unit Costs → "Gharama za Kitengo cha Hisa": "hisa" are shares. Inventory Costing Calculation Worksheet → "Laha ya Kukokotoa Gharama za Hesabu" and Negative inventory clearing → "Uondoaji wa hesabu hasi": "hesabu" is arithmetic or accounts, not stock.
- Inventory Write-offs → "Bidhaa zilizoharibika": "damaged goods". New Write-off → "Futa Bidhaa nyingine" ("delete another item").
- Fixed assets - loss on disposal → "Hasara ya kuharibika - Rasilimali ya Kudumu": "loss from breaking down". Date of disposal → "Tarehe ya mauzo" ("date of sale"). Disposed → "Imetupwa" ("thrown away"). Consideration received → "Makadirio yaliyopokelewa" ("estimates received").
- Cash & cash equivalents → "Fedha taslimu na usawa": "cash and equality". Suspense → "Ingizo lisilojulikana" ("unknown entry"). Rounding → "Makadirio" ("estimates"); Rounding expense → "Kukadiria matumizi" ("estimating expenses").
- Cleared → "Imeondolewa": "removed". Discrepancy → "Ingizo lisilo sahihi" ("incorrect entry"). Last Bank Reconciliation → "Marekebisho ya Mwisho ya Benki" ("corrections"). Adjusted closing balance as per bank statement → "Sawa na salio la kufunga kulingana na taarifa ya benki" ("equal to the closing balance"). Pending withdrawal → "Kuondoa kusubiri".
- Reverse charged → "Rejea malipo": "refer to payment". Amounts are tax exclusive → "Kiasi ni cha kipekee cha kodi" ("the amount is unique of tax"). Taxable Sales per Customer → "Tozo la kodi ya mauzo kwa mteja" ("sales tax charge per customer").
- Advanced Queries → "Maswali ya Juu"; Where → "Wapi" (the question word); Order by → "Agiza kwa" ("order" as in command); Group by → "Kundi kwa"; Alias → "Jina la utani" ("nickname"); Groups to collapse → "Makundi ya kuporomoka" ("groups to fall down").
- Backup → "Hifadhi kumbukumbu"; Vacuum → "Utupu" ("emptiness"); Undo → "Ahirisha ulichofanya" ("postpone what you did"); Role → "Wajibu" ("duty"); Obscure Mode → "Hali Isiyoeleweka" ("state that is not understood"); Form Defaults → "Fomu zilizopendekezwa" ("recommended forms").
- Email Templates → "Madodoso ya Barua pepe": "questionnaires". Email Settings → "Uundaji wa barua pepe" ("creating email"). SMTP server → "Seva au kitunzia kumbukumbu cha SMTP". Port → "Utambulisho maalum_Port" (underscore and English inside).
- Footers → "Vijisicho" (not a word), Footer → "Sehemu ya chini", New Footer → "Mguu Mpya" ("new leg"). New Theme → "Weka dokezo jipya" ("put a new note"). Custom theme → "Utaratibu wa kujiwekea mwenyewe"; Custom title → "Utaratibu wa maelekezo" ("procedure of instructions").
- New Recurring Sales Invoice → "Ongeza utumaji wa haraka wa ankara ya mauzo": "add quick sending of a sales invoice". Partially Invoiced → "Imeanzishwa Sehemu". Delivered → "Iliyotolewa". Paid / Accepted / Paid by → "Lipwa" / "Kubaliwa" / "Lipwa na": bare verb stems.
- Realized investment gains (losses) → "Faida za mtaji kwenye uwekezaji": drops "realized" and the losses. Investment gains (losses) → "Mapato ya Uwekezaji (hasara)". Inventory Profit Margin → "Faida halisi itokanayo na bidhaa" ("net profit from goods"). Repairs and maintenance → "Matengenezo na vifaa" ("repairs and equipment").
- Late Payment Fees (tab) → "Malipo ya ada yaliyocheleweshwa": "payments of the fee that were delayed". Extensions → "Upanuzi" ("expansion") but Extension → "Ugani". Budget → "Makisio" ("estimates").

Two English terms, one Swahili word
- Billable time (asset account), Billable time - invoiced (income account) and Billable Time (tab) → all "Muda wa kushughulikia ankara ya malipo".
- Inventory Items (tab) and Inventory on hand (account) → both "Bidhaa ghalani".
- Narration and Description → both "Maelezo". Earnings and Income → both "Mapato".
- Receipts & Payments Summary → "Muhtasari wa Mapato na Matumizi" and Profit and Loss Statement → "Taarifa ya Mapato na Matumizi": receipts and payments are worded as income and expenses.
- Custom Field and Custom Fields → both "Maelezo ya ziada". Purchase Order → "Maagizo ya Manunuzi" (plural), the same as Purchase Orders.

Sentences and imperatives used as names
- Lock Date → "Funga Tarehe" ("lock the date"). Inter Account Transfers → "Hamisha fedha toka Akaunti mbalimbali" ("move money from various accounts"). Import → "Ingiza miamala toka mfumo mwingine wa nje" ("enter transactions from another outside system").
- New Receipt → "Ongeza Stakabadhi mpya ya fedha", New Payment → "Ingiza Malipo mapya", New Special Account → "Weka akaunti mpya maalum", New Debit Note → "Weka hati mpya daiwa", New Exchange Rate → "Badili kiwango cha ubadilishaji wa fedha" ("change the exchange rate"): three different verbs for "New".

Inconsistent
- Journal Entry → "Ingizo la Jono"; Journal Entries → "Miamala ya Jono"; New Journal Entry → "Maingizo ya Jono Mpya".
- Supplier → "Muuzaji" ("seller"); Suppliers → "Wasambazaji / Wahusika"; New Supplier → "Msambazaji Mpya"; Supplier Statements → "Taarifa ya msambazi wa bidhaa". Customers → "Wateja / Wahusika": a slash inside a tab name.
- Division → "Mgawanyo" but Divisions → "Idara".
- Starting Balances → "Salio za mwanzo" (the plural is "Masalio ya mwanzo"); New Starting Balance → "Kiwango Kipya cha Mwanzo".
- Bank Rules → "Sheria za Benki" ("laws") but Receipt Rules / Payment Rules → "Kanuni za Risiti" / "Kanuni za Malipo"; Receipts → "Stakabadhi" but "Risiti" in the rules.
- Delivery Note → "Uthibitisho wa kufikisha bidhaa"; Delivery Notes → "Maelezo ya kufikisha bidhaa"; Also acts as delivery note → "Pia hufanya kama risiti ya usafirishaji".
- Goods Receipt → "Stakabadhi ya kupokelea mizigo" but Also acts as goods receipt → "Pia inafanya kama risiti ya bidhaa".
- Sales Quote → "Kadirio la ankara ya mauzo" but Recurring Sales Quote → "Nukuu ya Mauzo Inayorudiwa". Sales Order → "Ombi la kuuza bidhaa" but Order number → "Nambari ya agizo la bidhaa".
- Balance Sheet → "Taarifa ya Hali ya Kifedha" but Balance Sheet Accounts → "Akaunti za Mizania".
- Fixed Assets → "Rasilimali za Kudumu" but Fixed assets, at cost → "Rasilimali thabiti, kwa gharama". Intangible Assets → "Mali Isiyoshikika" but Intangible assets, at cost → "Rasilimali zisizogusika, kwa gharama".
- Base Currency → "Aina ya Fedha inayotumika" ("type of money in use") but Currencies → "Sarafu". Exchange Rates → "Kiwango cha kubadilishia Fedha" (singular).
- Line → "Msitari"; Column → "Safu ya mhimili"; Add line → "Ongeza safu ya maingizo mengine" ("add a column of other entries"). Automatic → "Ijiweke yenyewe". Next → "Endelea Inayofuata". Settings → "Mpangilio" (singular).
- To → "kwa" (lower case) but From → "Kutoka kwa".

Typos and corrupted strings
- Fixed assets, accumulated depreciation → "Limbikizo la uchakavu, wa rasiimali": stray comma and "rasiimali" for "rasilimali".
- Production Orders → "Maagizo la uzalishaji": wrong agreement ("Maagizo ya").
- Exclude from copying or cloning → "Tenga kutoka kunakiri au kunakili": the string itself is wrapped in quotation marks, and "kunakiri" is a misspelling.

## Uzbek

Manager's Uzbek translation is in Latin script but mixes in Cyrillic strings, Turkish or Azerbaijani letters and several machine-translation leftovers, and many labels have the wrong meaning.

Wrong script or wrong language
- Settlement amount → "Агар берилган ёзувларга назар ташлайдиган бўлсак. Settlement amount ўзбек тилида Тўлов суммаси деб таржима қилинади.": not a label but machine-translation chatter in Cyrillic ("If we look at the given entries. Settlement amount is translated into Uzbek as ..."). Suggested: "To'lov summasi".
- Withholding Tax Receipts → "Тўлиқ эмас, бўлиб ўтказилаётган солиқ қабул қилинганлик тўғрисида квитанциялар": Cyrillic and garbled.
- Edit columns → "Тўғриларни таҳрирлаш": Cyrillic, and means "edit the correct ones". Suggested: "Ustunlarni tahrirlash".
- Cyrillic in a Latin-script translation: Forecast Profit & Loss Statement → "Фойда ва Зиёнот Прогнози"; Protocol → "Протокол"; Vacuum → "Вакуум"; In Database → "Маълумотлар базасида"; Prefix → "Префикс"; Recover → "Тиклаш"; HTTP Server → "HTTP сервер"; Browse Business Template Gallery → "Бизнес Шаблонлар Галереясини Кўр".
- Turkish or Azerbaijani letters and words: Receipt Rules → "Qabul qoidaları"; Customer Portal → "Mijoz Portalı"; Closing unrealized gains (losses) → "Reallaşmagan daromadlarni (zararlarni) yopish." (also ends with a full stop); Realized gains (losses) → "Reallaşdırilgan foyda (zarar)"; Fixed total → "Sabit umumiy"; Indirect method → "Dolayli usul"; Bank or Cash Account → "Banka yoki naqd pul hisobi"; Edit Bank Rule → "Banka qoidasini tahrirlash"; Attachments → "Elavalar".
- Fixed assets, at cost → "Aniq aktivate, xarid narxi bo'yicha": "aktivate" is not Uzbek.
- English left in: Request for quotation → "Quotation uchun so'rov"; Batch View → "Batch ko'rish"; Footers → "Footerlar" (Footer → "Pastki qism"); New Recurring Journal Entry → "Yangi Takrorlanayotgan Zhurnal Kirishi".

Typos and corrupted strings
- New Withholding Tax Receipt → "Yangi Tutish Solig'i Kvartirasi": "kvartira" is an apartment (meant "kvitansiya").
- Amounts are tax inclusive → "Miqdorlar soliqni o\z ichiga olgan": a backslash instead of the apostrophe.
- Qty reserved → "Zaxiralangan miqdor", Valuation method → "Baholash usuli", Inventory Costing Calculation Worksheet → "Inventar xarajatlarini hisoblash uchun ish varaqasi", Exclude from copying or cloning → "Nusxa olish yoki klonlashdan chetlatish": each string is itself wrapped in quotation marks, and the last has two zero-width spaces before "klonlashdan".
- Receive email replies at a different address than you send from → "Yubordigan manzilingizdan farqli manzilda elektron pochta javoblari ol": typo ("Yuboradigan"), informal imperative, trailing line break.
- Accrual basis → "Pul o'tkamalari asosida" ("o'tkazmalari"); New Capital Account → "Yangi sarmoya harakai hisobi" ("harakati"); Credit Note → "Kredit eslatmalri"; Supplier → "Ta'minotci" ("Ta'minotchi"); Summary → "Hulosa" ("Xulosa"); Backup → "Zaxira nushasi" ("nusxasi"); Payslip → "Ish haqqi varaqasi" ("haqi"); Expense group → "Chiqimlar gurupi"; Repairs and maintenance → "Ta'mirlash va eksplutatsion xarajatlar"; Checkbox Custom Fields → "Beli qutidagi maxsus maydonlar"; Discrepancy → "Nonoqlik".
- Expense Claims → "Xarajat davolari" and Expense Claim → "Xarajatni davo qilish": missing apostrophe, so "da'vo" (claim) reads as "davo" (cure); the account Expense claims is "Xarajat da'volari".
- Apostrophes: most strings use ' but Reset → "Qayta o‘rnatish" uses ‘.

Likely wrong
- Withholding tax → "Daromad solig'i": "income tax". Withholding tax payable → "To'langan soliq": "tax paid". Withholding tax receivable → "Daromad solig'i qaytishi": "income tax refund".
- Accrual basis → "Pul o'tkamalari asosida": "on the basis of money transfers", which is the opposite.
- Capital Accounts → "Asosiy hisob": "main account". Capital Account → "Sarmoya harakati hisobi" ("capital movement account").
- Fixed asset → "Raqamli aktiv": "digital asset" (Fixed Asset is "Asosiy vositalar"). Disposed fixed asset → "Qo'ldagi asosiy vositalar": "fixed assets on hand". Disposed → "Foydalanilgan": "used". Date of disposal → "Sotish sanasi": "date of sale".
- Statement of Changes in Equity → "Qimmatli qog'ozlardagi o'zgarishlar": "changes in securities".
- Cleared → "To'landi": "paid". Cleared balance → "Chiqarilgan balans" ("issued balance"). Pending → "Kutilayotgan to'lov" ("expected payment"). Pending deposits / Pending withdrawals → "Navbatdagi depozitlar" / "Navbatdagi pul yechilmalari" ("next").
- Balance due → "Balans muddati": "balance deadline". Net → "Aniq" ("exact"); Net pay → "Aniq to'lov". By (due date) → "Gacha" ("until").
- Inter Account Transfers → "Hisob ichi pul o'tkazmalar": transfers inside one account.
- Restricted user → "Ta'qiqlangan foydalanuvchi": "banned user". Impersonate → "Shaxsni qalbidan o'tkazish": nonsense.
- Billing address → "To'lov qabul qiladigan taraf manzili": "address of the party receiving payment", reversed. Paid from → "tomonidan to'langan" ("paid by", lower case). Copy to → "Nushasi kimga" ("copy to whom", misspelt). Valid for → "Haqiqiy uchun".
- Billable Time → "To'lov vaqti" ("payment time"); Billable time → "To'lay oladigan vaqt" ("time that can pay"); Billable Expenses → "To'lanadigan xarajatlar" but Billable expenses → "To'lana oladigan xarajatlar".
- Contributions → "Hisoblanadi": a verb ("is calculated"). Contribution → "Moddiy yordam" ("material aid"). Deductions → "Chiqimlar" ("outgoings") but Deduction → "Chegirma" ("discount").
- Bill of materials → "Materiallar to'lovnomasi" ("payment order"). Finished item → "Tugatilgan buyum" ("terminated item"). Consideration received → "Qabul qilingan ko'rib chiqish" ("received review"). Negative inventory clearing → "Manfiy inventar tozalash" ("cleaning").
- Inventory on hand → "Qo'ldagi mol-mulk": "property in hand". Inventory - cost → "Inventar - narx": "price". Inventory Cost Correction → "Inventarizatsiya qiymatini tuzatish", Inventory Value Summary → "Inventarizatsiya qiymati hisoboti", Inventory Quantity Summary → "Inventarizatsiya miqdori bo'yicha hisobot": "inventarizatsiya" is stock-taking.
- Custom Fields → "Buyurtma asosida tayyorlangan joylar": "made-to-order places".
- From / To (dates and locations) → "Kimdan" / "Kimga": "from whom" / "to whom". Until → "ga qadar" (a bare suffix).
- Name → "Ism" (a person's name). Reference → "Ma'lumotnoma" ("certificate"); Automatic reference → "Avtomatik murojaat" ("appeal"). Narration → "Xabarnoma" ("notice"). Order number → "Tartib raqami" ("sequence number"). Alias → "Taxallus" ("pen name").
- Line description / Line number / Lines → "Chiziq tavsifi" / "Chiziq raqami" / "Chiziqlar": "chiziq" is a drawn line. Rate → "Narxi, darajasi" (two guesses); Multiple rates → "Bir necha darajalar" ("several levels").
- Where → "Qayerda…" (the question word); Order by → "Buyurtma bo'yicha…" ("by purchase order"); Group by → "Guruh bo'yicha…"; Groups to collapse → "Qulaylash uchun guruhlar".
- Batch Operations → "Topshiriq operatsiyalari" ("assignment operations"). Form Defaults → "Format standartlari". Guides → "Maslahatlar" ("advice"). Role → "Vazifa" ("task"). Obscure Mode → "Toshqin rejim" ("toshqin" is a flood).
- Aged Receivables / Aged Payables → "Kechiktirilgan tushumlar" / "Kechiktirilgan to'lovlar": "delayed receipts / payments". Uncategorized → "Hisobga olinmagan" ("not accounted for"). Rounding expense → "Yaxlitlanadigan xarajatlar" ("expenses to be rounded"). Book value → "Vositalar qiymati".
- If bank account is: → "Agar bank hisobi bo'lsa:" ("if it is a bank account"). ... and description contains → "... va tavsif qo'llanadi" ("is applied"). Import bank statement → "Import banki bayonnomasi" ("statement of the Import bank").
- Enforce multi-factor authentication → "Ko'p faktorli autentifikatsiyani amalga oshirish": "carry out", not enforce. Amounts are tax exclusive → "Miqdorlar soliqdan mustasno" ("exempt from tax").
- Freight-in → "Yo'l haqqi xaridor tomondan to'lanishi": "freight being paid by the buyer". Statement balance → "Hisob varaqasi tuzilgan sanada hisobdagi qoldiq" (a whole clause). Actual balance → "Haqiqiy balans, qoldiq".

Two English terms, one Uzbek word
- Qty on hand, Qty owned and Qty available → all "Mavjud miqdor", three different inventory columns.
- Settings and Customize → both "Sozlash".
- New Inventory Kit and New Inventory Item → both "Yangi inventar buyumi"; Inventory kit and Inventory Items → both "Inventar buyumlari".
- New Depreciation Entry and New Amortization Entry → both "Yangi amortizatsiya kiritish"; Depreciation → "Amortizatsiya" and Amortization → "Amortizasiya" differ only in spelling.
- Paid and Paid by → both "To'langan". Payslip and Payslips → both "Ish haqqi varaqasi".

Inconsistent
- Debit → "Debit" (untranslated) but Debit Note → "Debet eslatmasi".
- Invoice → "Hisob-faktura"; Sales Invoice → "Savdo hisob fakturasi"; New Sales Invoice → "Yangi savdo-fakturasi"; Sales Invoices → "Sotish fakturalar"; Purchase Invoices → "Xarid fakturalar"; Purchase Quotes → "Xarid takliflar" (the last three lack the possessive ending, as do Accounts receivable / payable → "Debitorlik qarzlar" / "Kreditorlik qarzlar").
- Receipt → "Kirim kvitansiyasi"; Receipts → "Kvitansiyalar"; New Receipt → "Yangi kvitansiya"; Uncategorized Receipts → "Kategoriyalashtirilmagan Qabullar".
- Sales Quote → "Sotish taklifi" but Sales Quotes → "Savdo kotirovkalari".
- Journal Entry → "Jurnalga kiritish"; Journal Entries → "Jurnal qaydlari"; New Journal Entry → "Jurnalga yangi ma'lumotni kiritish".
- Bank Reconciliation → "Bank bilan kelishuv" ("agreement with the bank"); Bank Reconciliations → "Bank bilan sverka"; Last Bank Reconciliation → "So'nggi Bank Muqobilasi"; Reconciled → "Ma'qullandi" ("approved"); Not reconciled → "Sverka qilinmagan".
- Employee / Employees → "Ishchi" / "Ishchilar"; New Employee → "Yangi hodim"; Employee clearing account → "Xodimlarni hisobga olish hisobvarag'i".
- Control account → "Nazoratchi hisob raqam" but Control Accounts → "Nazorat hisoblar".
- Intangible Assets → "Nomoddiy vositalar" but Intangible asset → "Maddiy bo'lmagan aktiv".
- Depreciation Calculation Worksheet → "Amortizatsiya hisoblash ish javobi" ("work answer") but Amortization Calculation Worksheet → "Amortizatsiya hisoblash ish stoli" ("desktop").
- Batch Create → "To'plam holda yaratish"; Batch Update → "To'plam holatda yangilash"; Batch Recode → "Paketli qayta kodlash"; Bulk Update → "Yoppasiga yangilanish".
- Attachments → "Elavalar"; Attachment → "Ilova"; New Attachment → "Yangi biritiriluvchi". Division → "Bo'lim" but New Division → "Yangi bo'linma". Foreign Currencies → "Chet el valyutalari" but New Foreign Currency → "Yangi xorijiy valyuta".
- Buttons as polite or informal imperatives or nouns: Add → "Qo'shing"; Add Business → "Yangi Biznes qo'shing"; Apply Changes → "O'zgarishlarni Qo'llang"; Rename → "Qayta nomla"; Clone → "Nusxa"; View → "Ko'rinishi"; Exclude zero balances → "Nol balanslarni qo'shmang".

Awkward
- Liabilities → "Passiv". Balance Sheet → "Balanslar varaqasi". Trial Balance → "Sinov balansi". Fixed assets - loss on disposal → "Asosiy vositalar - tassarufda zarar". Date & Number Format → "Sana & Raqam Format".

No translation
- Login → "Login".

## Mongolian

Manager's Mongolian translation is broadly broken: a large share of the accounting labels are unrelated or meaningless words, so the list below is long and still not complete.

Likely wrong
- Capital Accounts → "Төрийн данснууд": "state (government) accounts"; Capital subaccounts → "Төрийн дэд данснууд". Capital Account → "Үндсэн данс" ("main account") but New Capital Account → "Шинэ хөрөнгийн данс".
- Depreciation → "Ач холбогдол": "importance". Depreciation Entries → "Засаглалын бичлэгүүд" ("governance records"). Depreciation Entry → "Үнэлгээний бууралт". Depreciation rate → "Хувь заялалтын хэмжээ". Depreciation Calculation Worksheet → "Буулгалтын тооцоололын ажлын хуудас". Five labels, five words, none the usual "Элэгдэл".
- Fixed assets - depreciation → "Баттаг төсөл - элэгдэл": nonsense. Fixed assets - loss on disposal → "Тогтмол хөрөнгө - Хаягдсан дараалал дээрх алдагдал": nonsense. Disposed fixed asset → "Баригдсан баттай ашиг". Date of disposal → "Хөнгөлөлт орсон огноо" ("date the discount was entered").
- Intangible Assets → "Бутархишгүй өмч"; Intangible asset → "Бүтээгдэхүүн бус хөрөнгө" ("non-product asset"); Intangible Asset → "Бөгөөдөй хөрөнгө"; New Intangible Asset → "Шинэ үл зөрчилтэй хөрөнгө"; Intangible assets, at cost → "Бодитгүй хөрөнгө, өртөгөөр"; Intangible assets - amortization → "Ойрын даатгалын хөрөнгө - татвар төлбөр" (mentions insurance and tax); Disposed intangible asset → "Боловсруулсан дотоодын хөрөнгө". Every label differs and none is correct. Suggested: "Биет бус хөрөнгө".
- Amortization Entries → "Амортизацийн оролдлого": "amortization attempt".
- New Purchase Order → "Шинэ борлуулалтын захиалга": says "new sales order".
- Sales Invoice Totals by Customer → "Худалдан авалтын нэхэмжлэлийн нийт дүнг хэрэглэгчийн дагуу": says "purchase", and "хэрэглэгч" is a user, not a customer.
- Credit Note and Credit Notes → "Зээлийн тэмдэглэл": "loan note". Debit Note → "Дебет шалгуур" ("debit criterion") but Debit Notes → "Дебитийн тэмдэглэл" and New Debit Note → "Шинэ Дебит Тэмдэглэл".
- Delivery Note and Delivery Notes → "Хүлээн авах тэмдэглэл": "receiving note", the opposite direction; Delivery address → "Хүлээн авах хаяг". Yet Also acts as delivery note → "Ачилтын хуудас болгон мөн ашиглаж болно".
- Sales Quotes → "Борлуулалтын үнэ": "sales price". Sales Quote → "Борлуулалтын ишлэл" ("citation"). New Sales Quote → "Шинэ борлуулалтын үнэлгээ" and Purchase Quote → "Худалдан авалтын үнэлгээ" ("valuation"). Quote → "Захиалга" ("order").
- Receipts → "Баримт бичгүүд": "documents". Receipt → "Баримт". Receipt Rules → "Хүлээн авалтын дүрэм". Uncategorized Receipts → "Ангилагдаагүй Орлогууд" ("income").
- Bank Reconciliations → "Банкны тохиргоо": "bank settings"; Tax Reconciliation → "Татварын тохиргоо" ("tax settings"); both collide with Settings → "Тохиргоо". Bank Reconciliation → "банкны дансын тохиргоо"; New Bank Reconciliation → "Шинэ банкны тооцооны зөвшөөрөл" ("permission"); Last Bank Reconciliation → "Сүүлдийн банкны тэнцэл"; Reconciled → "Эвлэрэл" ("making peace").
- Cleared → "Цэвэрлэгдсэн" and Cleared balance → "Цэвэрлэсэн үлдэгдэл": "cleaned". Pending withdrawal → "Татгалзсан татах" ("refused"). Statement balance → "Дансны тэгжээлийн үлдэгдэл" (not a word). Discrepancy → "Зөрөлдөл" ("quarrel").
- On the same date → "Тэгээд огноо" ("and then date"). On a later date → "Дараагийн өдөрт" ("on the next day"). Exact amount → "Точно улс" (a Russian word plus "country"). Less than → "Бага гэж".
- Inventory on hand → "Бэлэн бүтээгдэхүүн": "finished goods". Qty on hand → "Гарын дундаж хэмжээ": "average hand size".
- Inventory Write-offs → "Бараа материалын татгалзалт": "refusal". Inventory Write-off → "Бараа материалын алдан захиалга". New Write-off → "Шинэ хөтлөх".
- Withholding tax → "Барьцаа авах татвар": "collateral tax". Withholding tax receivable → "Хүлээн авахын тулд татгагдах татвар"; Withholding tax payable → "Төлөх татварын хуваарилалт"; Withholding Tax Receipts → "Татвар хуваарилах баримтыг хүлээн авах"; Withholding tax receipt → "Босоо татварын баримт" ("vertical tax receipt"); New Withholding Tax Receipt → "Шинэ Нөхөн Татварын Баримт". Suggested: "Суутган татвар".
- Employee clearing account → "Ажилтны түгжих данс": "locking account".
- Liabilities → "Өглөг": that is "payables". Suggested: "Өр төлбөр". Tax payable → "Татварын төлбөр" ("tax payment"). Cost of sales → "Борлуулалтын зардал" ("selling expenses").
- Suspense → "Хүлээгдэж байгаа": "pending", nearly identical to Pending → "Хүлээгдэж буй".
- Accounts receivable → "хүлээн авах данс"; Accounts payable → "тѳлбѳрийн данс": literal ("account to receive", "payment account"), lower case. Suggested: "Дансны авлага" / "Дансны өглөг".
- Control account → "Удирдлагын данс": "management account", while New Control Account → "Шинэ хяналтын данс".
- Statement of Changes in Equity → "Үндсэн хөрөнгийн өөрчлөлт талаарх тайлан": says "fixed assets". Tax Audit → "Аудитын төлбөр" ("audit fee"). Division Exception Report → "Хэлэлцээр алдаатай тайлан". Inventory Profit Margin → "Барааны агуулахын өртөгийн хувь". Inventory Value Summary → "Барааны утгуудын товч".
- Profit and Loss Statement (Actual vs Budget) → "Ашиг төгсгөлийн тайлан (бодит болон төсвийн)"; Forecast Profit & Loss Statement → "Ашиг төлөвлөлтийн зарим загвар". Realized Gain → "Бутарсан ашиг" ("shattered profit"). Investment Revaluation → "Хөрөнгө оруулалтын даатгал" ("investment insurance").
- Rounding → "Дугаарлалт": "numbering". Rounding expense → "Нийтэлгэдэг зардал". Round decimals → "Десятичные тоо шугам дугаарыг хайглах" (starts with a Russian word).
- Rate → "Хуваарилалт": "allocation". Tax rate → "Татварын хуваарь". Multiple rates → "Олон хурд" ("many speeds"). Hourly rate → "Цагийн хуваарь" ("timetable"). Custom % → "Гаалийн %" ("customs duty %"). Reverse charged → "Хөндлөнгөөд зарлагдсан".
- Item → "Бүлэг": "group", identical to Group. Bill of materials → "барааны нэхэмжлэл" ("goods invoice"). Manual (valuation) → "Гарын авлага" ("handbook"). Weighted average cost → "Жингийн дундаж өртөг" (physical weight). Market price and Market value → "Зарын үнэ" ("advert price").
- Payslips → "Цалингийн товчоо": "payroll bureau". Payslip → "Цалингийн тайлан"; New Payslip → "Шинэ Цалингийн Тэмдэглэгээ"; Payslip Items → "Цалингийн талоны зүйлс". Contributions → "Хувь нэмрээ". Paid in advance → "Өмнөөс төлсөн".
- Expense Claim → "Зардлын тооцоо"; Expense Claims → "Зардлын нэхэмжлэлүүд"; Expense claims (account) → "Зардлын тунуур уулзалтууд" (nonsense, mentions "meetings"); New Expense Claim → "Шинэ Зардлын Талархал" ("gratitude"); Expense Claim Payers → "Зардлын үзүүлэлтийг төлөгчид"; Expense Claims Summary → "Зардлын төсвийн дүгнэлт" ("expense budget").
- Early payment discount → "Агуулгын өмнөх төлбөрөөс хөнгөлөлт": garbled.
- New Billable Time → "Шинэ цаг төлбөрийн хугацаа"; Billable Time Summary → "Төлбөртөө хугацааны тойм"; Billable time - invoiced → "нэхэмжлэх цаг-падаан хийгдсэн"; Billable expenses - invoiced → "Төлбөртэй зардлууд - нэхэмжлэнгүй" (reads "not invoiced").
- Issue date → "Зөвшөөрсөн огноо": "approved date". Next issue date → "Дараагийн гаргасан огноо". Coming due → "Удахгүй дуусах" ("ending soon"). Uninvoiced → "Тооцоолоогүй" ("not calculated"). Due date options Net → "Цэвэр" ("clean") and By → "түүгээр".
- From → "Хаанаас" ("from where"), To → "Хэнд" ("to whom"): wrong for date ranges. Every → "Бүгд" ("all"). Where → "Хаана…" (the question word). Order by → "Захиалах …" ("to place an order").
- Batch Operations → "Бөөгийн үйлдэл": "shaman's operation". New Footer → "Шинэ хөлбөмбөг": "new football". Impersonate → "Буруу хувь харуулах". Advanced Queries → "Сахалт Мэдээлэл". Port → "Оролт" ("input"). Message body → "Шуудангийн бүтэц" ("structure of the mail"). Lines → "Мөснөд". Consideration received → "Хүлээн авсан үнэлгээ" ("valuation received").
- Custom sales invoice title → "Зарын борлуулалтын нэхэмжлэхний гарчиг" ("advert"). New Custom Field → "Шинэ Өөрийн Талархалтай Талбар" ("field with own gratitude").
- Accounting method → "ня-бо арагчлал": slang abbreviation and misspelt. Accrual basis → "хуримтлалын бүртгэл" but Cash basis → "Мөнгөн суурьт".
- Aged Receivables / Aged Payables → "Хугацаа хэтэрсэн авлага" / "Хугацаа хэтэрсэн өр": "overdue", not aged.
- Themes → "Сэдэвүүд" ("topics", also misspelt) but Custom theme → "Өөрийн сонгосон загвар", New Theme → "Шинэ загвар". Desktop Edition → "Ширээний хэвлэл" (a print edition) but Server Edition → "Серверийн хувилбар". Form Defaults → "Анкетын үндсэн тохиргоо" ("questionnaire"). Description → "Утга" ("meaning"). Balance Sheet → "Үлдэгдэл Тэнцэл".

Two English terms, one Mongolian word
- Item and Group → both "Бүлэг". Summary and Total → both "Нийт дүн". Earnings and Income → both "Орлого".
- Market price and Market value → both "Зарын үнэ". Placement and Position → both "Байршил".
- General Ledger and General Ledger Summary → both "Ерөнхий дэвтэрийн хураангуй".
- Paid and Paid by → both "Төлсөн". Employee and Employees → both "Ажилтан". Credit Note and Credit Notes, Delivery Note and Delivery Notes → singular and plural identical.

Typos and corrupted strings
- Wrong letter "ѳ" (U+0473, Cyrillic fita) in place of "ө": Accounts payable → "тѳлбѳрийн данс"; Balance due → "Үлдэгдэл ѳр тѳлбѳр"; Add line → "мѳр шугам нэмэх"; Book value → "бүртгэлийн ѳртѳг"; Bulk Update → "бѳѳнѳѳр нь шинзчлэх" (also a typo).
- Underscores in place of spaces: Profit and Loss Statement → "Ашиг_алдагдлын_тайлан" (plus a trailing space); Due date → "Төлбөр_төлөх_огноо".
- Chart of Accounts → "Дансны жигсаалт" ("жагсаалт"); Purchase Invoices → "Худалдан  авалтын нэхэмжлэлхүүд" (double space, misspelt); Backup → "нөөцийн хадаглалт"; Business Details → "бизнэсийн дэлэгрэнгүй"; Batch Update → "багц шинчлэх"; Payee → "Төлбөр хүлээн аваагч"; Bank charges → "банкны хурамж"; Foreign exchange gains (losses) → "Гадаад валютын ашиг (алдагдлага)"; Inventory Locations → "Барааны байршилууд"; Corrupt Database → "Корпт өгөгдлийн сан".
- Trailing line break in the string: Depreciation, Fixed assets - depreciation, Disposed fixed asset, Quote, Receipt, Goods Receipt, Last Bank Reconciliation, Inventory Write-offs, Employee clearing account, Control account, New Custom Field, Clone, Exchange rate, Deduction.
- Restore Business → "Бизнесийг сэргээх": the string itself is wrapped in quotation marks. Paid from → "-ээс төлөгдсөн": a bare suffix.
- Lower-case labels: Customize → "өөрт тохируулж өөрчлөх"; Base Currency → "үндсэн валют"; Bank Reconciliation, Accounts receivable, Backup, Business Details, Batch Update, Bill of materials as quoted above.

Inconsistent
- Division → "Хэсэг" but Divisions → "Хэлтсүүд". Supplier → "Нийлүүлэгч" but Suppliers → "Ханган нийлүүлэгчид".
- Inventory Item → "Бараа материалын жагсаалт" ("list") but Inventory Items → "Бараа материалын бүртгэл" ("register").
- Goods Receipt → "Бараа авах" but Goods Receipts → "Бараа хүлээн авсан баримт".
- Journal Entry → "Журнал хөтлөх" ("keeping a journal") but Journal Entries → "Журналын бичилт".
- Sales Invoice → "Нэхэмжлэх" (drops "sales") but Sales Invoices → "Борлуулалтын нэхэмжлэх".

No translation
- Cloud Edition → "Cloud Edition".

## Georgian

Manager's Georgian translation is broadly broken: a block of labels is in Galician instead of Georgian, and many Georgian strings are unrelated words or not words at all.

Wrong script or wrong language
- Galician text in the Georgian file: Accounts receivable → "Contas a cobrar"; Accounts payable → "Contas a pagar"; Receipts → "Recibos"; Inter Account Transfers → "Transferencias entre contas"; New Inter Account Transfer → "Nova transferencia entre contas". Suggested for the two accounts: "დებიტორული დავალიანება" / "კრედიტორული დავალიანება".
- Delivery Notes / Delivery Note / New Delivery Note → "Notas da entrega" / "Nota da entrega" / "Nova nota da entrega".
- Paid from → "Pagado dende"; Statement → "Extrato"; Import bank statement → "Importar movementos bancarios"; Write-off → "Anulación".
- Purchase Quotes → "Orzamentos de Compra"; New Sales Order → "Nova orde de venda"; Inventory Kits → "Kits de Inventario"; Bill of materials → "Factura de materiais".
- Expense Claim Payers → "Pagadores de reclamacións de gastos"; New Expense Claim → "Nova reclamación de gasto"; Billable expense → "Gasto facturable".
- Capital Accounts Summary → "Resumo de contas de capital"; Intangible Asset Summary → "Resumo de Activos Intanxibles"; New Depreciation Entry → "Nova entrada de depreciación".
- Late Payment Fee → "Taxa por pagamento atrasado"; If paid within → "Se pago dentro de"; New Payslip Item → "Novo elemento de nómina"; Email Templates → "Modelos de correo electrónico".
- Latin-letter transliteration, garbled: Inventory Write-offs → "Inventaris Nusxva"; Inventory Quantity Summary → "Inventariis Raodenobis Umogesi".

Likely wrong
- Customize → "გამორთული": means "switched off", on the button that switches tabs on. Suggested: "მორგება".
- Receipt → "ჩამოყრდნობა": "leaning on". New Receipt → "ახალი ქვითანცია"; Uncategorized Receipts → "უკატეგორიო კვიტანციები" (two spellings). Withholding Tax Receipts → "საშემოსავლოს დაჭერილის რეცეპტები" and Receipts & Payments Summary → "რეცეპტები და გადახდების შემუშავებული": "რეცეპტები" are recipes.
- Tax Code → "საშემოსავლო კოდი": "income (tax) code", while Tax Codes → "საგადასახადო კოდები". Amounts are tax inclusive → "თანხები შეიცავს საშემოსავლოს" (income tax); Amounts are tax exclusive → "თანხები არის ბაჟის გარეშე" (customs duty). Tax rate → "საშუალო საშემოსავლო განაკვეთი" ("average income tax rate").
- Rate → "ტარიფი" ("tariff"); Multiple rates → "მრავალფეროვანი კურსები" ("varied courses").
- Tax payable → "გადასახადი გადასახული": ungrammatical. Suggested: "გადასახდელი გადასახადი". Tax Transactions → "საგადაგობრივი ტრანზაქციები": not a word.
- Withholding tax → "სარეზერვო გადასახადი": "reserve tax". Withholding tax payable → "გადასახადი წყალობითი გადასახადი" ("mercy tax"). Withholding tax receivable → "შემაჩნეული გადასახადი რიცხვი" (meaningless).
- Balance due → "შემოსავლის დაგეგმილი თარიღი": "planned date of income".
- Remove Business → "აუცილებლად წაშლეთ ბიზნესი": "be sure to delete the business".
- Inventory Cost Correction → "საპატიო ხარჯები ინვენტარისთვის": "honourable expenses for inventory".
- Qty owned → "რაოდენობათა მართვა": "quantity management". Qty to deliver → "სატრიალო რაოდენობა" ("rotating quantity"). Qty desired → "სურვილისამებრი რაოდენობა" ("optional quantity"). Qty to be available → "რაოდენობას უნდა იყოს ხელმისაწვდომი" (ungrammatical). Qty to receive → "რაოდენობა რომელიც უნდა მიიღოთ" (a clause).
- Billable time → "გადასახადი დრო": reads "tax time"; Billable time - invoiced → "გადასახადი დრო - ფაქტურავი" (not a word); Billable Expenses → "გადასახადი ხარჯები" ("tax expenses"); Amount to pay → "გადასახადი თანხა" (reads "tax amount").
- Payslip Summary → "საჩუქრების შეჯამება": "summary of gifts". New Payslip → "ახალი სანახავის ჩამოწერა" (meaningless). Payslip Totals per Item and Employee → "პარაღის ჯამი პუნქტისა და თანამშრომლის მიხედვით" ("პარაღი" is not a word). Payslip → "ხელფასის ქვითრი" (typo for "ქვითარი").
- Contribution and Contributions → "წვლილი" (a contribution to a cause; payroll: "შენატანი"). Deductions → "გამოკლებები" (arithmetic subtraction; payroll: "დაქვითვები").
- Customer Statements → "კლიენტის გამოხმაურებები": "customer feedback". Supplier Statements → "მიმწოდებლის განცხადებები" and Statement balance → "განცხადების ბალანსი": "განცხადება" is an announcement or application; a statement of account is "ამონაწერი".
- Fixed assets, accumulated depreciation → "ფიქსირებული აქტივები, დაწეული ამოწურვა" ("lowered exhaustion"). Book value → "საარიშო მნიშვნელობა" (not a word). Date of disposal → "მიერის თარიღი" (meaningless). Disposed fixed asset → "გადაცემული უძრავი აქტივი" ("transferred immovable asset"). Disposed → "გაყიდულია" ("sold").
- Intangible Assets → "უხილავი აქტივები": "invisible assets". Indirect method → "უხილავი მეთოდი": "invisible method".
- Employee clearing account → "თანხმომარიცხავის ანგარიში" (not a word). Negative inventory clearing → "უარყოფითი ინვენტარის გასაწმენდის" (hanging genitive, "cleaning").
- Accounting method → "არიგისტიკური მეთოდი" (not a word). Cash basis → "სალაროს ძირითადება". Cash Flow Statement Groups → "ნაპარის დამატების გამოხმაურების ჯგუფები" (nonsense). Cash transaction for cash flow statement purposes → "ნაღდი გარიგება ნაღდი საკრებულოს ანგარიშის მიზნებისთვის" ("საკრებულო" is a municipal council).
- General Ledger Summary → "ძირითადი საგანგებო ლარიღის შემუშავება" (nonsense). General Ledger Transactions → "გენერალური გადარიცხვები ლედგერში".
- Reference → "დიკუმენტი": typo, and means "document". Automatic reference → "ავტომატური რეფერენცია".
- Not Georgian words: Pending → "მილისმყოფი"; Pending withdrawals → "გადმორიტყუებაზე მლიშვნელოვანი"; Cleared balance → "წმინდური ბალანსი"; Unbalanced → "დაუბერწარბებელი"; Overdue → "გავადგინებული"; Coming due → "მოიყვანება დრო"; Timestamp → "დროიშვის ნიშანი"; Impersonate → "შეჯვეში"; New Footer → "ახალი სარკისკუკი".
- Realized Gain → "გა": truncated to two letters.
- Uninvoiced → "ანიჭებული არ არის" ("not assigned"). Written-off → "დაწერილია" ("is written"). New Write-off → "ახალი წარწერა" ("new inscription"). Valid for → "საქმეშია". Discrepancy → "განხილვა" ("discussion"). Cleared → "გასუფთავებული" ("cleaned").
- Reverse charged → "გაუქმებული მოსაკრებელი": "cancelled fee". Freight-in → "ამანათის მიწოდება" ("parcel delivery"). Manual → "ხელოვნური" ("artificial"). Every month → "ყოველთვის" ("always"). Reset → "გადატვირთვა" ("reload"). Layout → "გეგმა" ("plan"). Obscure Mode → "ბუნებრივი რეჟიმი" ("natural mode").
- From / To (date ranges and locations) → "ვისგან" / "ვის": "from whom" / "to whom". Until → "მდე" (a bare suffix). By (due date) → "მიერ" (the agent "by"). Copy to → "კოპირება" (just "copy").
- Aged Receivables / Aged Payables → "ვადაგასული მისაღები თანხები" / "ვადაგასული გადასახდელი თანხები": "overdue", not aged.
- Bank charges → "საბანკო გადასახადები": "bank taxes". Inventory Value Summary → "ინვენტარის მნიშვნელობის რეზიუმე" ("meaning"). Weighted average cost → "გაწონასწორებული საშუალო ღირებულება" ("balanced"). Motor vehicle expenses → "მოტორიზედი საშუალებების ხარჯები". Foreign exchange gains (losses) → "უცხოული ვალუტის მოგება (წაგება)" (typo for "უცხოური").
- Retained earnings → "დარჩენილი შემოსავალი" ("remaining income"; usual "გაუნაწილებელი მოგება"). Chart of Accounts → "ანგარიშების ცხრილი" ("table of accounts"; usual "ანგარიშთა გეგმა"). Fixed Assets → "ფიქსირებული აქტივები" (usual "ძირითადი საშუალებები"). Suspense → "დროებითი" (a bare adjective).
- Enforce multi-factor authentication → "მრავალფაქტორიანი ავტენტიფიკაციის ძალიანად განხორციელება": garbled.

Two English terms, one Georgian word
- Reports and Accounts → both "ანგარიშები" (yet New Report → "ახალი რეპორტი").
- Earnings and Income → both "შემოსავალი". Received in and Accepted → both "მიღებული".
- Purchase Invoices and Purchase Invoice → both "შესყიდვის ინვოისი" (the tab is singular).
- Paid by → "გადახდილია": just "is paid".

Inconsistent
- Sales Invoices → "გაყიდვების ანგარიშფაქტურა"; Sales Invoice → "ფაქტურა"; New Sales Invoice → "ახალი გაყიდვების ინვოისი"; New Purchase Invoice → "ახალი შეძენის ინვოისი".
- Debit Note → "დებიტის შენიშვნა" but Debit Notes → "დებიტორიანი ჩანაწერები"; Credit Note → "კრედიტის შენიშვნა" but Credit Notes → "საკრედიტო ჩანაწერები". Debit → "დებიტი" (the profession writes "დებეტი").
- Suppliers → "მომწოდებლები" but Supplier → "მიმწოდებელი". Divisions → "დივიზიები" but Division → "განყოფილება". Control Accounts → "კონტროლის ანგარიშები" but Control account → "საკონტროლო ანგარიში".
- Inventory Items → "ინვენტარის პუნქტები"; Inventory Item → "ინვენტარის ელემენტი"; Item → "ნივთი"; Item name → "საქონლის სახელი".
- Purchase Orders → "შესყიდვის ორდერი" (singular) but Purchase Order → "შეძენის ორდერი". Production Orders → "წარმოების ბრძანებები" ("commands") but New Production Order → "ახალი წარმოების ორდერი".
- Goods Receipts → "საქონლის მიღების ჩაბარება" but Goods Receipt → "საქონლის მიღება". Inventory Transfers → "ინვენტარის გადატანები" but New Inventory Transfer → "ახალი ინვენტარის გადაცემა".
- Bank Reconciliations → "ბანკის რეკონცილიაციები"; New Bank Reconciliation → "ახალი ბანკის შეფასება" ("valuation"); Last Bank Reconciliation → "ბოლო ბანკის შეთანხმება"; Reconciled → "დამუშავებულია" ("processed") but Not reconciled → "არ არის შეთანხმებული".
- Billable Time → "ფაქტურირებადი დრო"; Billable time → "გადასახადი დრო"; New Billable Time → "ახალი დასარიცხვი დრო". Billable expenses → "ფაქტურის გამოსავლელი ხარჯები" but Billable Expenses → "გადასახადი ხარჯები".
- Footers → "ფუტერები" but Footer → "წერილის ბოლო" ("end of the letter"). Folders → "საქაღალდოები" but New Folder → "ახალი ფოლდერი".
- Batch Create → "პარტიის შექმნა" ("creation of a party / consignment"); Batch View → "პარტიული ხედვა"; Batch Recode → "თვლადი გადაკოდირება"; Bulk Update → "მრავალჯერადი განახლება".
- Advanced Query → "გაუმჯობესებული შეკითხვა" but New Advanced Query → "ახალი განახლებული მოთხოვნა".
- Late Payment Fees (tab) → "გადახდის დაგვიანების საფასური" but Late payment fees (account) → "გვიანი გადახდის საფასური". Gross pay → "ბრუტო თანხა" but Net pay → "ნეტო ხელფასი".
- Imperatives in mixed informal and formal forms: Add line → "დაამატე ხაზი"; Create New Business → "შექმენი ახალი ბიზნესი"; Hide total amount → "დამალეთ ჯამური თანხა"; Find & recode → "მოძებნეთ და გადაიკოდეთ".

Typos and corrupted strings
- Address → "მისამართ" and Form Defaults → "ფორმის ნაგულისხმები": truncated. Subgroup of → "ქვეჯგუფის": a bare genitive.
- Edit columns → "რედაქტირება სვეტები"; Edit Bank Rule → "რედაქტირება ბანკის წესი": English word order, no case endings.
- Also acts as delivery note → "ასევე გამოიყენება როგორც დოკუმენტი მიწოდებისათვის.": ends with a full stop. Expense Claims Summary → "ხარჯთა თხოვნების რეზიუმე": ends with a line break.
- Username → "მომხმარებელის სახელი" (should be "მომხმარებლის").

Awkward
- Balance Sheet → "ბალანსის ცხრილი"; Trial Balance → "საცდელი ბალანსი"; Starting Balances → "საწყისი ბალანსი" (singular); Summary → "რეზიუმე"; Cash & cash equivalents → "ნაღდი ფული და ეკვივალენტი"; Backup → "რეზერვი"; Vacuum → "ვაკუუმი"; Accrual basis → "დარიცხვის საფუძველი".

No translation
- Cloud Edition → "Cloud Edition".

## Gujarati

Manager's Gujarati translation is broadly broken, above all around inventory: the word is rendered differently, and mostly wrongly, in almost every label.

Typos and corrupted strings
- Realized Currency Gains and Losses → "The Accountant's Assistant": unrelated English text, so the report cannot be found by name.
- Fixed assets - depreciation → "સ્થિર સંપત્તિ - મૂuly ઘોરાયેલ": corrupted, Latin letters inside a Gujarati word, meaningless. Suggested: "સ્થિર સંપત્તિ - ઘસારો".
- Depreciation rate → "મૂlyલાંભન દર": corrupted in the same way. Suggested: "ઘસારાનો દર".
- Create New Business without Template → "નવી બિઝનેસ உருவાંઠ بغیر કોઈ નમૂનાનો ઉપયોગ કરવું": contains Tamil and Arabic-script characters.
- Trailing line break in the string: Cash & cash equivalents, Fixed assets, accumulated depreciation, Exchange Rates, New Total, Withholding tax receivable, Withholding tax receipt, Hourly rate, Uninvoiced, Cancelled, Never, New Expense Claim Payer, Support.
- Account → "ખાતુ" (should be "ખાતું"). Inactive → "ણિષ્ક્રિય" ("નિષ્ક્રિય"). Sales Invoice → "વહેચાણ ભરતિયું" ("વેચાણ"). Receipts → "રસીદીઓ" ("રસીદો"). Currencies → "ચલણાઓ" ("ચલણો"). Withholding tax receivable → "પ્રાપ્ય વિહોલ્ડિંગ કર" ("વિથહોલ્ડિંગ"). Tax Reconciliation → "કર સમાન્વય". Overpaid → "વધુ ચુકવાણી". Attachments → "જોડાણાં".
- Purchase Quotes → "ખરીદી ભાવનું": truncated ("of purchase price").
- Zero (0%) → "શૂન્ય (૦%)": Gujarati digit, unlike the other tax codes.

Likely wrong
- Receive email replies at a different address than you send from → "તમે મોકલી રહ્યાં છો તે સરખા સરનામાઓ ઉપર ઈમેઇલ પ્રતિસાદો મેળવો": says "the same addresses", the opposite.
- Inventory Items → "યાંત્રિક વસ્ત્રો": "mechanical clothes". Inventory on hand → "હાથેલી વસ્ત્રો": "palm clothes". Goods Receipts → "વસ્ત્રો રસીદી" and New Goods Receipt → "નવી વસ્ત્રી રસીદ": "clothes receipt". The same "clothes" for item in Inventory Profit Margin → "વસ્ત્રો નફો માર્જિન", Payslip Totals per Item and Employee → "વસ્ત્રો અને કર્મચારી પ્રમાણે પેસ્લિપ કુલ", Hide item name on printed documents → "છાપેલા દસ્તાવેજોપર વસ્ત્રોનું નામ છુપાવો".
- Inventory rendered differently in each label: Inventory Item → "સૂચીકૃત વસ્તુ" ("listed thing"); New Inventory Item → "નવી યાદીવસ્તુ"; Inventory - cost → "જગ્યા સૂચી - ખર્ચ" ("place list"); Inventory - sales → "ઇન્વેન્ટોરી - વેચાણ"; Inventory Cost Correction → "જથ્થાબંધ ખર્ચ સુધારો" ("wholesale"); Inventory Unit Costs → "જથ્થાની એકમ ખર્ચ"; New Inventory Unit Cost → "નવી મજકીની એકમ ખર્ચ"; Inventory Value Summary → "વેરાફાઇઝિંગ મૂલ્ય સંક્ષિપ્તમ"; Inventory Price List → "યાત્રા મૂલ્ય યાદી" ("travel"); Inventory Quantity by Location → "સ્થળ પ્રમાણે યથાપથ માટેની જથ્થેદારી".
- Inventory Locations → "યંત્રાલય સ્થળો" ("machine shop places"); Inventory Location → "સૂચી સ્થળ"; New Inventory Location → "નવું યિન્વેન્ટરી સ્થળ". Inventory Transfers → "મજૂતિ હસ્તાંતરણ" but Inventory Transfer → "યંત્રાલય સ્થાનાંતર".
- Inventory Write-offs → "યંત્રી કપાત"; Inventory Write-off → "યથાર્થ યાદી હકપાત"; New Write-off → "નવી કાયમુક્તિ"; Write-off → "લેખાજોખામાં છોડી દેવું": four unrelated renderings, none usable.
- New Inventory Kit → "નવીને ઈન્વેન્ટરી કિટ" (grammar). Non-inventory Items → "ગેર-ઇન્વેન્ટોરી આઇટમ્સ" but Non-inventory Item → "બિન-ઇન્વેન્ટોરી વસ્તુ".
- Suspense → "અવનિહિત": not a word. Suggested: "ઉપલક ખાતું".
- Lock Date → "તાલી તારીખ": "clap date". Suggested: "લૉક તારીખ".
- Exchange rate and Exchange Rates → "વેચાણ દર": "selling rate". Suggested: "વિનિમય દર". New Exchange Rate → "નવું એક્સચેંજ રેટ".
- Delivery Notes → "વહેલી નોંધો": "early notes". Delivery date → "વહેવાટી તારીખ".
- Qty on hand → "હાથમાં રકાણ": "રકાણ" is not a word. Qty to receive → "અંગે મેળવવાની માત્રા" (stray "અંગે", and "માત્રા" where Qty available → "ઉપલબ્ધ જથ્થો" uses "જથ્થો"). Reorder point → "પુનઃક્રમાંકન બિંદુ" ("renumbering point").
- Depreciation → "કચાવો": not a word; Fixed assets, accumulated depreciation → "સ્થિર સંપત્તિઓ, સંચિત હ્રાસમાન"; Amortization → "મૂલ્યહ્રાસ". The usual word is "ઘસારો".
- Tax payable → "ચૂકવવાયેલ કર": malformed, reads "tax paid". Suggested: "ચૂકવવાપાત્ર કર". Withholding tax payable → "આદાયકર પ્રદાન કરવા યોગ્ય". New Withholding Tax Receipt → "નવીન વિભાજન કર રસીદ" ("division tax"). Withholding tax receipt → "ટેક્સ રિસીટ ગ્રાહકો" ("tax receipt customers").
- Employee clearing account → "કર્મચારી સ્પષ્ટ ખાતું": "obvious account". Cleared → "સફાયી" ("cleaning"). Cleared balance → "સપાટી બેલેન્સ" ("surface balance").
- Investment → "આવેશ": "rage". Investment Market Prices → "બિનમુલ્યવાન બજારના ભાવ" ("worthless market prices"). Investment gains (losses) → "નિવેશ આકરા (બંધ પરાવાર)" (meaningless). Realized investment gains (losses) → "ઈન્વેસ્ટમેન્ટ પર મૂળધન મુનાફો". Investments, at cost → "વેસ્ટાઓ, ખર્ચ ના મૂલ્યે".
- Consideration received → "વિચાર મેળવ્યો": "received a thought". Disposed intangible asset → "વેચાણ અસ્પષ્ટ સંપત્તિ" ("sale unclear asset"). Book value → "પુસ્તક મૂલ્ય" (a physical book). Intangible Assets → "અસ્પર્શી સંપત્તિ" ("untouchable"; usual "અમૂર્ત").
- Foreign exchange gains (losses) → "વિદેશી મુદ્રા લાભો (ગુમાશો)". Realized Gain → "અસલી લાભ" ("genuine gain"). Settlement amount → "થીજોગ રકમ" (not a word). Rounding expense → "ગોલ ખર્ચ" ("round-shaped expense").
- Customer Statements (Unpaid Invoices) → "ગ્રાહક વિવરણો (ચુકવાતી બેલી)"; Customer Statements (Transactions) → "ગ્રાહક સૂચનાઓ (વ્યવહારો)" ("customer notices"); Supplier Statements (Unpaid Invoices) → "પુરવઠાદાર ની વ્યાખ્યાઓ (ચુકવાતિ ન થયેલા ઇન્વોઇસ)" ("definitions"); Statement → "પ્રસ્તાવના" ("preface").
- Sales Quotes → "વેચાણ ભાવનું હવાલુ"; Sales Quote → "વેચાણ ભાવનું કોટ"; New Sales Quote → "નવું વેચાણ ભાવ" ("new selling price"); Purchase Quote → "ખરીદી ભાવનું અવલોકન" ("review of purchase price").
- From / To (date range, inventory location) → "પ્રેષક" / "પ્રતિ": "sender" / "addressee". By (due date) → "દ્વારા" (the agent "by"). Every → "દરરોજ" ("every day").
- Reference → "હવાલો" (in accounting a transfer entry) while Automatic reference → "સ્વચાલિત સંદર્ભ".
- Drawings → "નિકાસી" ("export"). Employer contribution → "નોકરદાર યોગદાન". Undo → "રદ કરો" ("cancel"). Impersonate → "બહુરૂપી બનવું".
- Also acts as goods receipt → "ખરીદી માલ સજર તરીકે પણ કામ કરે છે" ("સજર" is not a word). Days overdue → "વારસદ દિવસો". Pending withdrawals → "બાકી ખોંચાઓ"; Pending withdrawal → "બાકી છે પાસો કાઢવા". Exact amount → "નિખરી રકમ". ... and description contains → "... અને વર્ણનમાં હાઇ".
- Taxable Purchases per Supplier → "સપ્લાયર પ્રમાણે કરવણારી ખરીદી". Billable expenses - cost → "બિલ્યુનેલ ખર્ચો - કિંમત". Billable time - movement → "બિલબલ સમય - ચલણ" ("ચલણ" is currency). Late Payment Fee → "અંતિમ ચુકવણીની ફી" ("final payment fee"). Reverse charged → "પાછળ ચાર્જ". Round decimals → "દશાંશને ફેરવો" ("turn the decimals").
- Custom Fields → "વૈવિધ્યપૂર્ણ ક્ષેત્રો": "diverse areas". Finished item → "સમાપ્ત વસ્તુ" ("ended item"). Weighted average cost → "વજનદાર સરેરાશ ખર્ચ" ("heavy"). Cloud Edition → "મેઘ આવૃત્તિ" (a rain cloud). Retained earnings → "અનામત આવક" ("reserve income").
- Are you sure? → "શું તમે ખાતરી છો?" (ungrammatical). Amounts are tax inclusive → "રકમ પણ કર સહિત છે"; Amounts are tax exclusive → "રકમો કર સમાવેશ નથી".
- Paid by → "આપેલ દ્વારા"; Paid from → "તરફથી ચૂકવેલ છે"; Payee → "પેઈ" (transliteration). Where → "ક્યાં…" (the question word); Order by → "ઓર્ડર દ્વારા ..." (purchase order); Group by → "ગ્રુપ બાય…".
- Aged Receivables / Aged Payables → "પ્રાપ્ત કરવાની રકમો" / "ચૂકવવાની રકમો": "aged" is lost.

Two English terms, one Gujarati word
- Narration and Description → both "વર્ણન": the journal entry form shows two fields with one name.
- Credit and Deposit → both "જમા". Earnings and Income → both "આવક".
- Exchange rate and Exchange Rates → both "વેચાણ દર".

Inconsistent
- Profit and Loss Statement → "આવક નિવેદન" but Profit and Loss Statement (Actual vs Budget) → "પ્રોફિટ અને લોસ સ્ટેટમેન્ટ (વાસ્તવિક બનામ બજેટ)". Balance Sheet → "સરવૈયું" but Balance Sheet Accounts → "સંતુલન પત્ર ખાતાઓ".
- Control account → "નિયંત્રણ એકાઉન્ટ" but New Control Account → "નવું નિયંત્રણ ખાતું"; Capital Accounts → "મૂળધન એકાઉન્ટ્સ"; Chart of Accounts → "ચાર્ટ ઓફ એકાઉન્ટ્સ".
- Businesses → "વ્યાપારો", Create New Business → "નવું વ્યાપાર બનાવો" (gender) but Add Business → "વ્યવસાય ઉમેરો".
- Starting Balances → "શરુઆતી બેલેન્સ" but New Starting Balance → "નવી પ્રારંભિક બેલેન્સ".
- Journal Entries → "જર્નલ એન્ટ્રીસ" but Journal Entry → "જર્નલ પ્રવેશ".
- Supplier → "સપ્લાયર"; Suppliers → "પુરવઠાધારકો"; "પુરવઠાદાર" in the supplier statements.
- Bank Reconciliations → "બેંક સમન્વય" but Bank Reconciliation → "બેંક સુસંગતિ"; Reconciled → "મેળ કરવુ" (an infinitive).
- Inter Account Transfers → "ખાતા વચ્ચેની હસ્તાંતરણો"; Inter Account Transfer → "એકાઉન્ટ વચ્ચે હસ્તાંતરણ"; New Inter Account Transfer → "નવી આંતરવ્યવસ્થા બદલી".
- Payslip → "પેસ્લીપ" but Payslips → "પેસ્લિપ્સ"; Payslip Items → "પેસ્લીપ વસ્તુઓ". Gross pay → "ગ્રોસ વેતન" but Net pay → "નેટ પગાર".
- Cost of sales → "વેચાણની ખર્ચ" (gender; "વેચાણનો ખર્ચ"). Bill of materials → "મટેરિયલ્સનું બિલ".

## Telugu

Manager's Telugu translation has many labels that still carry the translator's alternatives ("(or)", slashes, explanations) and a number with an unrelated meaning.

Likely wrong
- Debit → "ఖర్చు ( or ) బాకీ": two alternatives with a literal "( or )" in the label; "ఖర్చు" means expense and "బాకీ" a debt. Unusable as a column heading. Suggested: "డెబిట్".
- Contributions → "రాజకీయాలు": means "politics".
- Create New Business without Template → "నా ఆదాయాన్ని ఇందులో పొడిగించడానికి ఆలోచిస్తున్నాను": an unrelated sentence ("I am thinking of extending my income here").
- Equity → "సమాన భాగం": "equal part".
- Forecasts → "అనుమానాలు": "suspicions"; New Forecast → "కొత్త అనుమానం"; Forecast → "ఫలితాంశం" ("result"). Suggested: "అంచనా".
- Overdue → "ఎక్కువ తీసుకొన్న": "took too much" (overdrawn). Days overdue → "అతిగా ఉన్న రోజులు" ("excess days").
- Rounding → "చుట్టుముట్టే": "surrounding". Rounding expense → "వ్యయం": just "expense".
- Negative inventory clearing → "ప్రతికూల సమాచారాన్ని తొలగించడం": "removing negative information".
- Unit Name → "ఉపయోగాదరుని పేరు": "user's name" (misspelt).
- Form Defaults → "వేదిక / ఫోరమ్ డిఫాల్ట్లు": Form read as "forum".
- Withholding tax receivable → "పన్ను రూపేణా ఉపసంహరించుకుంటారు": a sentence ("they withdraw it as tax"). Withholding tax payable → "చెల్లించాల్సిన విత్తనివారణ పన్ను" (invented word). New Withholding Tax Receipt → "కొత్త విత్తీయ పన్ను రసీదు" ("financial tax receipt").
- Partial payment → "భాగస్వామ్య చెల్లింపు": "partnership payment".
- Settlement amount → "సాధారణ మొత్తము": "ordinary amount". Statement balance → "ఖాతా నిలువల నివేదిక": "report of account balances".
- Reconciled → "పరిశీలించుట": "to examine". Never → "ఎప్పటికీ" ("forever"). Layout → "సరిహద్దు" ("border"). By (due date) → "వలన" ("because of"). Until → "ఇప్పటి వరకు" ("until now"). Where → "ఎక్కడ" (the question word).
- Rate → "ధర": "price"; the same word for cost in Inventory - cost → "ఇన్వెంటరీ - ధర" and Average cost → "సగటు ధర".
- Reorder point → "పునఃక్రమాంకన పాయింట్": "recalibration point". Bill of materials → "వస్తువుల యొక్క జామా ఖర్చు".
- Restricted user → "నిషేధింపబడిన సభ్యుడు / వినియోగదారు": "banned member / customer". Impersonate → "అభినయించు" ("act on stage"). Import Business → "దిగుమతి వ్యాపారం" ("import trade").
- Credit Note and Credit Notes → "వినియోగదారుడు వాపసు ఇవ్వడము": "customer giving back", singular and plural identical. Debit Note and Debit Notes → "సరఫరాదారు కు వాపసు ఇవ్వు": an imperative, "give back to the supplier". New Credit Note → "సరుకు వాపసు కొత్త పట్టిక" ("new table of returned goods"); New Debit Note → "క్రొత్త బాకీ గమనిక". Suggested: "క్రెడిట్ నోట్" / "డెబిట్ నోట్".
- Expense Claims → "ఖర్చు రాబట్టుకోను": a verb fragment. Payslips → "స్లిప్స్ చెల్లించడానికి" ("slips to pay"); Payslip → "పీ స్లిప్".
- Purchase Orders → "కొనుగోలు పట్టిక": "purchase table"; Order number → "పట్టిక సంఖ్య" ("table number"). Purchase Quotes → "కొనుగోలు ధరలు" ("purchase prices") but Purchase Quote → "కొనుగోలు ధరాఖస్తు".
- Inventory Write-offs → "ఇన్వెంటరీ తొలగించు": "delete inventory"; Written-off → "తొలగించిన" ("deleted"). Non-inventory Items → "జాబితా లో లేని వస్తువులు" ("items not in the list"). Inventory Cost Correction → "జాబితా వ్యయం సవరణ" ("list").
- Intangible asset → "తెలియని ఆస్తి": "unknown asset". Intangible assets, at cost → "అప్రాప్య ఆస్తులు, ఖర్చులో" ("unobtainable assets"). Disposed intangible asset → "పారవేయాల్సి కనిపించని ఆస్థి". Amortization → "రుణ విమోచన" ("loan redemption").
- Division Exception Report → "విభాగ అపవాద నివేదిక": "అపవాద" is slander. Obsolete Features → "కాలేఖన అంశాలు"; Groups to collapse → "కుడిచి పోవాల్సిన సమూహాలు"; Depreciation Calculation Worksheet → "అవణి లెక్కింపు పనితీరు": meaningless words.
- If paid within → "చెల్లించిన సమయంలో చెల్లించినా": garbled. Cash transaction for cash flow statement purposes → "నగదు ప్రవాహం సూచనలు మార్గము కోసం నగదు మార్పు": garbled.
- Folders → "అరలు" ("shelves"). Themes → "నమూనాలు" ("samples"). Aged Payables → "పాత చెల్లింపులు" ("old payments"); Aged Receivables → "పాత బకాయిలు" ("old dues"). Consideration received → "స్వీకరించిన పరిగణన". Acquisition cost → "సంపాదన ఖర్చు" ("earning cost"). Book value → "పుస్తకం విలువ" (a physical book). Delivered → "పంపబడింది" ("sent"). Are you sure? → "ఈ మార్పు చేయాల?" ("make this change?").
- Reports → "సమచార జాబితా": "information list", and misspelt ("సమాచార"). Reference → "సంబందించిన": "related", and misspelt.

Alternatives and explanations left inside the label
- Trial Balance → "అన్ని ఖాతాల మొత్తం నిల్వ (or);ట్రైల్ బ్యాలేన్స్". Status → "స్థితి (or) పరిస్థితి". Print → "అచ్చు (or) ముద్ర". To → "కు (or) ఎవరికి". Logout → "బయటికి (or) ముగించు". Accounting method → "ఖాతాల లెక్క  పద్దతి (or) అకౌంటింగ్ పద్దతి". Closing balance → "ఆఖరి నిలువ (or): చివరి మొత్తం". Suspense → "సందేహపు ఖాతా లేదా మొత్తం" ("doubtful account or amount").
- Receipts → "రసీదులు - కొనుగోలుదారు నుంచి అందిన మొత్తం" ("receipts - amount received from the buyer"); New Receipt → "కొత్త రశీదు - కొనుగోలుదారు": an explanation inside the label, and wrong for receipts that do not come from customers.
- Slash alternatives: Bank Reconciliations → "బ్యాంకు రీకన్సిలైషన్ / సయోధ్య"; Inventory Transfers → "ఇన్వెంటరీ / సరుకుల బదిలీలు"; Inventory Locations → "వస్తువుల / ఇన్వెంటరీ స్థానాలు"; Qty owned → "సొంత/ఉన్న పరిమాణం"; Qty to deliver → "బట్వాడా చేయవలసిన పరిమాణం/క్వాంటిటీ"; Pending withdrawals → "పెండింగ్ ఉపసంహరణలు / విత్ డ్రావల్స్"; Password → "గుర్తింపు/గుప్త పదము"; Business Name → "వ్యాపారం/సంస్థ పేరు"; Active → "పనిచేయునది/ఏక్టీవ్"; Support → "మద్దతు/సహాయము"; Early payment discount → "ముందస్తు చెల్లించినందుకు తగ్గింపు / డిస్కౌంట్"; Tax Reconciliation → "పన్ను లావాదేవి చూడు / సరి చేయు"; New Exchange Rate → "క్రొత్త ఎక్స్ఛేంజ్ / మారకము ధర".

Two English terms, one Telugu word
- Qty available and Qty to be available → both "అందుబాటులో ఉన్న పరిమాణం", two different inventory columns.
- Narration and Description → both "వివరణ". Placement and Position → both "స్థానం".
- Emails and Email → both "ఇమెయిల్". Businesses and Business → both "వ్యాపారం". Receipt → "రసీదులు" (plural).

Typos and corrupted strings
- Half English: Sales Quotes → "సేల్స్ Quotes"; Payslip Items → "Payslip అంశాలు"; Full access → "పూర్తి access"; Add comparative column → "comparative తులనాత్మక కాలమ్ కలుపు".
- Cash Flow Statement → "నగదు ప్రవాహ సంప్రదాన" and Last Bank Reconciliation → "చివరి బ్యాంకు సమానత": both strings end with a line break. Exclude from copying or cloning → "నకలించడములో లేదా క్లోనింగ్ లో నుంచి మినహాయించండి": the string itself is wrapped in quotation marks.
- Stray or double spaces: Unit price → "యూనిట్  ధర"; Sales Invoices → "అమ్మకపు ఇన్వాయిస్ లు"; Freight-in → "ఫ్రైట్ -ఇన్".
- Journal Entries → "సాదారణ పద్ధులు" ("సాధారణ పద్దులు"); Users → "ఉపయొగదారులు"; New User → "కొత్త ఉపయోగుదారు"; Net profit (loss) → "నిఖర లాభము (నష్టము)" ("నికర"); Investments → "పెట్టుబడిలు" ("పెట్టుబడులు"); Intangible Assets → "కనిపించని ఆస్థులు" ("ఆస్తులు"); Foreign Currencies → "విదేశీ కరెంసీలు"; Fixed assets, at cost → "స్థిర ఆస్తులు, ఖరీదైలా"; Fixed assets, accumulated depreciation → "స్థిరాస్తులు, సేకరించన తరుగుదల"; Line number → "లైన్ సంఖ్యా"; Custom sales invoice title → "అనుకూళ అమ్మకానికి తలపలకం శీర్షిక".

Inconsistent
- Customer → "వినియోగదారు" (also the usual word for a user; the Restricted user label uses it that way), New Customer → "కొత్త వినియోగదారుడు", but "కొనుగోలుదారు" in the receipt labels.
- Depreciation → "అరుగుదల" but Fixed assets, accumulated depreciation uses "తరుగుదల" and the worksheet "అవణి".
- Control account → "ఖాతా నియంత్రణ" ("account control") but Control Accounts → "నియంత్రణ ఖాతాలు". Capital Accounts → "కాపిటల్ అకౌంట్స్" where other labels use "ఖాతాలు".
- Exchange rate → "ఎక్స్చేంజ్ రేటు"; Exchange Rates → "మార్పిడి రేట్లు"; New Exchange Rate → "క్రొత్త ఎక్స్ఛేంజ్ / మారకము ధర".
- Bank Reconciliations → "బ్యాంకు రీకన్సిలైషన్ / సయోధ్య" but Last Bank Reconciliation → "చివరి బ్యాంకు సమానత".
- "New" is "కొత్త" in some labels (New Forecast, New User) and "క్రొత్త" in others (New Debit Note, New Exchange Rate).

Awkward
- Balance Sheet → "ఆస్తి మరియు అప్పుల వివరాలు" ("details of assets and debts").

No translation
- Inactive → "Inactive".

## Tamil

Likely wrong
- Credit → "கடன்": means loan or debt; the accounting term is "வரவு", which Manager itself uses in Credit Note → "வரவு குறிப்பு".
- Credit Notes → "கடன் குறிப்புகள்" and New Credit Note → "புதிய கடன் குறிப்பு": "loan notes", against the singular Credit Note → "வரவு குறிப்பு".
- Exactly → "சுமார்": means "approximately", the opposite. More than → "மேலும்": "furthermore".
- Zero (0%) → "பூச்சி (0%)": "insect". Suggested: "பூஜ்ஜியம் (0%)".
- Amortization → "அடமானம்"; Amortization Entries → "அடமான உள்ளீடுகள்"; Amortization Calculation Worksheet → "அடமான கணக்கீட்டுத் தாள்": "அடமானம்" is a mortgage or pledge.
- Accrual basis → "இயல்பு அடிப்படை": "normal basis". Cash basis → "நிதி அடிப்படை": "finance basis", while Show balances on cash basis → "பண அடிப்படையில் இருப்புகளை காட்டு".
- Summary → "அறிக்கை": the same word as Statement and as "report", so the Summary tab cannot be told from Reports; also Customer Summary → "வாடிக்கையாளர் அறிக்கை", Capital Accounts Summary → "முதலின கணக்குகளின் அறிக்கை". Suggested: "சுருக்கம்".
- From / To → "அனுப்புநர்" / "பெறுநர்": "sender" / "recipient"; wrong for date ranges and inventory locations.
- Supplier Statements (Transactions) → "வாடிக்கையாளர் அறிக்கை (பரிவர்த்தனைகள்)" and Supplier Statements (Unpaid Invoices) → "வாடிக்கையாளர் அறிக்கை (கொடுபடா விற்பனை)": say "customer statement", identical to the two customer reports.
- Billable Time (tab) → "தவணைக் காலம்": "instalment period".
- Withholding Tax Receipts → "வித்தியாசமாக வரி ரசீதுகள்": "differently tax receipts".
- Fixed Assets / Fixed asset → "அசையா சொத்துக்கள்" / "அசையா சொத்து": "immovable property"; yet Fixed assets - loss on disposal uses "நிலையான சொத்துக்கள்".
- Cleared → "அழிக்கப்பட்டது": "deleted". Cleared balance → "சுத்தப்படுத்தப்பட்ட இருப்பு": "cleaned balance".
- Pending withdrawals → "நிலுவையில் உள்ள திருத்தல்கள்": "pending corrections". Pending withdrawal → "நிலுவையில் உள்ள திருப்பிப்பு" (not a word). Withdrawal → "திருப்புமுனை": "turning point".
- Qty reserved → "மொத்தம் நிரம்பியது": "total filled".
- Inventory Transfers / Inventory Transfer → "இருப்பு பரிவர்த்தனைகள்" / "இருப்பு பரிவர்த்தனை": "stock transaction". New Inventory Transfer → "புதிய இருப்பு வரிவத்தனை" (typo).
- Receipt Rules → "பற்று விதிகள்": "debit rules". Uncategorized Receipts → "நானாவித பற்றுகள்" ("miscellaneous debits"). Receipts & Payments Summary → "பற்று & வரவு சுருக்கம்" ("debit & credit summary").
- Statement of Changes in Equity → "முதலீடு அறிக்கை": "investment report". Equity → "சமபங்கு" ("equal share"). Balance Sheet Accounts → "மூலதன நிர்வாக கணக்குகள்" ("capital management accounts").
- Import → "பதிவிறக்கு" and Import Business → "வணிகத்தை பதிவிறக்கு": "download". Bulk Update → "மொத்த பதிவேற்றம்": "bulk upload".
- Realized Gain → "உண்மையான போக்கு": "actual trend". Realized Currency Gains and Losses → "உணர்த்தப்பட்ட நாணய லாபங்கள் மற்றும் இழப்புகள்" ("made known"). Realized investment gains (losses) → "முதலீட்டில் மூலதன லாபம்" (drops "realized" and the losses). Unrealized gains → "அடையாளமற்ற பேணல்" (meaningless).
- Consideration received → "பெற்ற கருத்து": "opinion received". Fixed assets - loss on disposal → "நிலையான சொத்துக்கள் - வசம் உள்ள இழப்பு" ("loss in possession").
- Investments, at cost → "முதலீடுகள், அடிப்படைத்தொலைவு": "base distance". Fixed assets, at cost → "அசையா சொத்துகள் மதிப்பு" ("value", not cost).
- Early payment discount → "முந்தைய கொடுப்பனவு தள்ளுபடி": "previous payment discount". Discount alone is "கழிவு", and "தள்ளுபடி" is also the write-off word (Inventory Write-offs → "சரக்கு தள்ளுபடி", New Write-off → "புதிய தள்ளுபடி செய்").
- Paid from → "பணம் கொடுப்பவர்": "payer", a person. Received in → "பெறப்பட்டது" (just "received").
- Invoiced / Uninvoiced → "விலை விவரம்" / "விலை விவரம் இல்லை": "price detail" / "no price detail". Invoice Status → "மசூலா நிலை" (meaningless). Coming due → "வரும் தேதி" ("coming date"). By (due date) → "மூலம்" ("by means of").
- Manual (valuation method) → "கையேடு": "handbook". Reorder point → "மறுவரிசைப்பு புள்ளி" ("re-sorting point"). Negative inventory clearing → "எதிர்மறை இருப்பு துடைப்பது" ("wiping").
- Bank Reconciliation → "வங்கி நல்லிணக்கம்": "harmony"; Tax Reconciliation → "வரி நல்லிணக்க" (also truncated). Reverse charged → "மீண்டுவரப்பட்ட கட்டணம்".
- Vacuum → "வெற்றிடம்" ("empty space"). Impersonate → "மறுப்பாக அறிமுகம் செய்". Port → "படலை (Port)" ("gate"). Label → "புலப் பெயர்" ("field name"). Position → "திரை நிலை" ("screen position").
- Add → "கூட்டு": "sum up". View → "காட்சிப்படுத்து" ("display"). Balanced → "சமச்சீர்" ("symmetric"). Where → "எங்கே…" (the question word).
- Inventory Kits → "சரக்கு கருவி": "inventory tool", while Inventory kit → "சரக்கு கிட்".
- Rounding → "முழுமையாக்கும் விதமாக"; Rounding expense → "முழுமையாக்கும் விதமாக இழப்பில்": adverb fragments. Copy to → "நகலெடுத்து" (a dangling participle). Show tax amount column → "வரி தொகை நிரப்புக் காட்டு".

Two English terms, one Tamil word
- Qty on hand and Qty owned → both "இருப்பிலுள்ள அளவு". Qty available and Qty to be available → both "கிடைக்கும் அளவு". Four inventory columns share two names.
- Summary and Statement → both "அறிக்கை".
- Supplier Statements and Customer Statements → the same strings (see above).
- Expense Claims and Expense Claim Payers → both "செலவு கோரிக்கை".
- New Receipt Rule and New Payment Rule → both "புதிய - பற்று விதி".
- Narration and Description → both "விவரணம்". Line, Tax and Tax rate → all "வரி".
- Plural tabs shown in the singular: Suppliers and Supplier → "வழங்குநர்"; Goods Receipts and Goods Receipt → "சரக்கு பற்றுச்சீட்டு"; Sales Quotes and Sales Quote → "விற்பனை விலைப்புள்ளி"; Businesses and Business → "வணிகம்".

Wrong script or wrong language
- Also acts as delivery note → "ஏல்சோ ஆக்ட் ஏஸ் டெலிவரி நோட்": the English sentence spelled in Tamil letters.
- Weighted average cost → "வزنமிகு சராசரி செலவு": Arabic letters inside the first word.
- Inventory Costing Calculation Worksheet → "கையிருப்புக் கட்டண கணக்கீட்டு வேலைப்பत्रம்": Devanagari letters inside the last word.
- Increments (decrements) for the period → "காலியისთვის அதிகரிப்புகள் (குறைப்புகள்)": Georgian letters inside the first word.
- Written-off → "எழுதப்பட்டது -ஆஃப்" ("written" plus "-off" transliterated). Autofill → "ஆட்டோபில்".

Typos and corrupted strings
- Also acts as goods receipt → "முறைகளின் ரசீது என்று செயல்படும்": "acts as receipt of methods".
- Intangible assets - amortization → "தொட்டுணர முடியாத சொத்துகளை - மெதுவாக நிலைமாறும்"; Intangible assets, accumulated amortization → "தொட்டுணர முடியாத சொத்துகளை , திரட்டப்பட்ட மெதுவாக நிலைமாறும்": "slowly changing state", nonsense.
- Investment gains (losses) → "முதலீட்டுத் தொடர்ச்சிபெறவுகள் (நஷ்டங்கள்)": invented word.
- Payslip Totals per Item and Employee → "உருப்படி மற்றும் பணியாளருக்கு ஒவ்வொரு பொருளும் மற்றும் பணியாளருக்கு உருப்படி மொத்தம்": duplicated and garbled.
- Batch Recode → "குக்கூட் மறுபதிவேற்றம்"; Exclude from copying or cloning → "நகலெடுக்க அல்லது இணை அதிர்வுகளால் பிரித்தல் விலக்கவும்"; Corrupt Database → "தொப்பியப்பட்டுள்ளது தரவுத்தொகுப்பு": unintelligible.
- Withholding tax payable → "கட்டிப்படும் வரி செலுத்த வேண்டியது"; Withholding tax receivable → "நிறுத்திய வரி பெறத்தக்க" (truncated; two different words for withholding).
- Cash & cash equivalents → "ரொக்கம் மற்றும் ரொக்கதிற்கு சமமானவை" ("ரொக்கத்திற்கு"); Depreciation Calculation Worksheet → "தேய்மான கனகீட்டுத் தாள்" ("கணக்கீட்டு"); Valuation method → "மதிப்பீட்டும் முறை"; Investment Revaluation → "முதலீட்டு மருமதிப்பீடு" ("மறுமதிப்பீடு"); New Access Token → "புதிய அணுகலாய்ப்பு டோக்கன்".
- Stray " - " after "New": New Payment → "புதிய - கொடுப்பனவு"; New Debit Note → "புதிய - பற்று குறிப்பு"; New Sales Quote → "புதிய - விற்பனை விலைப்புள்ளி"; New Capital Account → "புதிய  - மூலதனக் கணக்கு" (also a double space).
- Foreign exchange gains (losses) → "நாணய லாபம் ( நட்டம்)": stray space, and "foreign exchange" reduced to "currency". New Recurring Sales Invoice → "புதிய தொடர் விற்பனை விலைப்பட்டியல்": ends with a line break. Undo → "மீளமை / முன்செயல் நீக்கு": two alternatives joined by a slash. Settlement amount → "செட்டில்மெண்ட் தொகை": transliteration with an invisible zero-width non-joiner inside.

Inconsistent
- Sales Invoice → "விற்பனை விவரப்பட்டியல்" but Recurring Sales Invoice → "தொடர் விற்பனை விலைப்பட்டியல்".
- Delivery Note → "பட்டுவாடா குறிப்பு"; Delivery Notes → "விநியோக குறிப்புகள்"; Delivery Status → "டெலிவரி நிலை".
- Purchase Order → "கொள்வனவு ஆணை" but Purchase Orders → "கொள்முதல் ஆணைகள்".
- Journal Entry → "குறிப்பேட்டுப் பதிவு" but Journal Entries → "கணக்கேட்டுப் பதிவுகள்".
- Bank Reconciliation → "வங்கி நல்லிணக்கம்" but Bank Reconciliations → "வங்கி ஒத்திசைவுகள்". Reconciled → "சரிபார்க்கப்பட்டது" ("checked") but Not reconciled → "சரிசெய்யப்படவில்லை" ("not corrected").
- Deduction → "பிடித்தம்" but Deductions → "கழிப்புகள்". Expense Claims (tab) → "செலவு கோரிக்கை" but Expense claims (account) → "செலவின கோரிக்கைகள்".
- Date → "தேதி" but Due date → "செலுத்தவேண்டிய திகதி". Tax Code → "வரிக் குறியீடு" but Tax Codes → "வரி குறியீடுகள்".
- Server Edition → "சர்வர் பதிப்பு" but HTTP Server → "HTTP சேவையகம்". Restore Business → "நிறுவனத்தை மீட்டமை" ("நிறுவனம்" where the other labels use "வணிகம்").

Awkward
- Lock Date → "தேதியை தாழிடு": a verb phrase ("bolt the date").

## Malayalam

Manager's Malayalam translation is broadly broken: core accounting labels have unrelated meanings and many strings are not Malayalam words.

Likely wrong
- Debit → "ബാധ്യത": means "liability", the same word as Liabilities → "ബാധ്യതകള്‍". Suggested: "ഡെബിറ്റ്".
- Account → "വ്യാപാര ഇടപാട്": means "business transaction", and the string ends with a line break. Suggested: "അക്കൗണ്ട്".
- Accounts payable → "പാവപ്പെട്ട അക്കൗണ്ടുകൾ": "poor (destitute) accounts". Suggested: "കൊടുക്കാനുള്ള തുകകൾ".
- Withholding tax payable → "പാവപ്പെട്ട നികുതി പണം നൽകേണ്ടത്": the same "poor" error. Withholding tax receivable → "പ്രാപ്യമായ പിടിച്ചുപിടിക്കാനുള്ള നികുതി": garbled.
- Balance Sheet → "വരവുചെലവു വിവരപ്പട്ടിക": "income and expenditure statement". Suggested: "ബാലൻസ് ഷീറ്റ്".
- Net profit (loss) → "വാര്‍ത്താ ലാഭം (നഷ്ടം)": "news profit". Net profit → "മൊത്ത ലാഭം": "gross profit". Suggested: "അറ്റ ലാഭം".
- Suspense → "മുടക്കം": "stoppage". Equity → "ഓഹരി": "share (stock)".
- Tax payable → "നികുതി അടയാളപ്പെടുത്തേണ്ടത്": "tax to be marked". Suggested: "അടയ്ക്കേണ്ട നികുതി".
- Drawings → "പിഴവുകള്‍": "errors". Deduction → "പിഴവ്": "error", while Deductions → "കുറവ്" ("shortage"). Contribution / Contributions → "സംഭാവന" / "സംഭാവനകൾ": "donation". Net pay → "പരിശുദ്ധ ശമ്പളം": "holy salary".
- Deposit → "നികുതി": "tax". Pending deposit → "കാത്തിരിക്കുന്ന നികുതി": "waiting tax". Pending deposits → "തുല്ലുന്ന സമ്മാനങ്ങൾ": "... gifts".
- Bank account → "ബാങ്ക് അംഗത്വം" and New Account → "പുതിയ അംഗത്വം": "membership".
- Employee clearing account → "ജീവനക്കാരന്റെ സമാധാനപ്പെടുത്തൽ അക്കൗണ്ട്": "employee pacifying account". Cleared balance → "സമാധാനപ്പെട്ട ബാലൻസ്": "pacified balance".
- Sales Quote / Sales Quotes → "വില്പന ഉദ്ധരണം" / "വിൽപ്പന ഉദ്ധരണികൾ"; Purchase Quote / Purchase Quotes → "വാങ്ങല്‍ ഉദ്ധരണം" / "വാങ്ങല്‍ ഉദ്ധരണങ്ങൾ": a literary "citation", with two plurals and two spellings of "sales". Request for quotation → "മുദ്രാവാക്യത്തിനായി അഭ്യർത്ഥന": "request for a slogan".
- Days overdue → "താമസം അനുവദിച്ച ദിവസങ്ങൾ": "days of delay allowed", the opposite sense. Due date → "കിട്ടാനുള്ള തീയതി": "date to receive". By (due date) → "മൂലം": "because of".
- Delivered → "പ്രവര്‍ത്തിച്ചു": "worked". Disposed → "നശിപ്പിച്ചു": "destroyed". Every day → "പ്രത്യേക ദിവസം": "special day". New Forecast → "പുതിയ മുന്നറിയിപ്പ്": "new warning".
- Realized Currency Gains and Losses → "ആവർത്തിച്ച കറൻസി ലാഭവും നഷ്‌ടവും": "repeated". Tax Reconciliation → "നികുതി സമാഹരണം": "tax collection". Bank Reconciliation → "ബാങ്ക് സമ്പൂർണ്ണത": "bank completeness", while Bank Reconciliations → "ബാങ്ക് സമന്വയങ്ങൾ".
- Depreciation → "ക്ഷയം": decay, also the word for tuberculosis. Fixed assets, accumulated depreciation → "സ്ഥിരസ്വത്തുക്കൾ, സഞ്ചിത അപ്രവൃത്തി" ("accumulated inaction", plus a trailing line break). Depreciation Entries → "അവമൂല്യപ്പെടൽ എൻട്രീസ്". Intangible assets, accumulated amortization → "അസ്പഷ്ട സ്വത്തുക്കൾ, ഒരുമിച്ച പിഴവ്" ("unclear assets, combined error"). The usual word for depreciation is "തേയ്മാനം".
- Freight-in → "ഗൂഡ്സ്-ഇൻ": "goods-in". Non-inventory Items → "സ്റ്റോക്കില്ലാത്ത ഇനങ്ങള്‍": "items out of stock". Reorder point → "പുനഃക്രമീകരണ പോയിന്റ്" ("rearrangement point"). Investment Market Prices → "സെലവിന്റെ മാർക്കറ്റ് വിലകൾ" ("market prices of expense", misspelt).
- Inter Account Transfer / Inter Account Transfers → "അക്കൗണ്ടുകളിടയിലെ ഇടപാട്" / "അക്കൗണ്ടുകളിടയിലെ ഇടപാടുകൾ": "transaction between accounts", the same word as Transaction → "ഇടപാട്".
- Journal Entries → "പ്രവർത്തനരേഖകൾ": "activity records", while Journal Entry → "ജർണൽ എൻട്രി".
- Reverse charged → "തിരസ്ക്കര ചാർജ്ജ്": "rejection charge". Fixed total → "സ്ഥിരീകൃത മൊത്തം": "confirmed total". Cash & cash equivalents → "പണം അല്ലെങ്കിൽ അതിന്റെ സമാനം": "cash or its equivalent". Wages & salaries → "ശമ്പളം & ശമ്പളങ്ങൾ": "salary & salaries".
- Theme → "പ്രമാണം": "document"; Custom theme → "ഇഷ്‌ടാനുസൃതമായ പ്രമേയം" ("resolution"); Themes → "തീമുകൾ". Advanced Query → "മേലിലേറിയ വിചാരണം" ("trial"). Logout → "പുറത്തിറങ്ങുക" ("go outside").
- Late Payment Fee → "പണം നൽകാത്തതിനുള്ള പിഴവ്": "error for not paying". Early payment discount → "പ്രാരംഭ പണക്കാരുടെ കിഴിവ്": "discount of the initial rich people". Consideration received → "സംബന്ധിച്ച കാര്യങ്ങൾ സ്വീകരിച്ചു" ("received the related matters").
- Column → "നിര": commonly read as a row or line.

Typos and corrupted strings
- On a later date → "പിന്നീടുള്ള तേദം": a Devanagari letter inside, and not a word.
- Opening unrealized gains (losses) → "ആരംഭത്തിലെ իրականമാക്കാത്ത ലാഭം (നഷ്ടം)": Armenian letters inside.
- Negative inventory clearing → "ഇടത്തിൽ ലാഭമോ നഷ്ടമോ ഇല്ലാത്ത നിറവേദി മുടിവിടൽ": meaningless.
- Also acts as goods receipt → "പുറമാത്രികമായി കൊണ്ടുവരുന്ന ഒരു സാധനങ്ങൾ സ്വീകരിക്കുന്നവയ്ക്ക്  ഉപയോഗപ്പെടുന്നു": unintelligible, double space.
- Not Malayalam words: Sales Invoice → "വിൽപ്പന വികയപതം"; Financial Statements → "സാമ്പത്തിക അറിവാണ്ട്"; Cash Flow Statement → "പണപ്പായ വിവരണം"; Projects → "പ്രാജക്തികൾ"; Liability account → "പാഴ്സ്പാധക അക്കൗണ്ട്"; Coming due → "അടവാടു അടുന്നു"; Pending → "തീയരിക്കാത്ത"; Pending withdrawal → "പ്രക്ഷയിച്ച പിൻവലിക്കൽ"; Uninvoiced → "അനിൻവോയ്സ് ചെയ്തിട്ടില്ലാത്ത"; Recalculate → "പുനക്കണക്കുക".
- Statement of Changes in Equity → "സ്വത്തുവികാസത്തിലെ മാറ്റങ്ങളുടെ അറിയിപ്പ്": "notice of changes in property development".
- New Bank or Cash Account → "പുതിയ ബാങ്ക് അല്ലേയ്ക്ക് പണക്കാച്ച് അക്കൗണ്ട്": garbled. Bank and Cash Accounts → "ബാങ്ക് ഒപ്പം പണം അക്കൗണ്ടുകൾ": ungrammatical.
- Inventory Unit Costs → "വസ്തുവിൽ നിന്നും ഉപാധിക്കുള്ള ചിലവുകൾ": meaningless. Inventory Price List → "ഇന്‍വെന്‍ററി വിലയിടായി പട്ടിക". Payslip Totals per Item and Employee → "ഇനം ഒരുമതിപ്പും ജോലിക്കാരനും അനുസരിച്ചുള്ള പെയ്സ്ലിപ്പ് ആകേരളം": garbled. Taxable Sales per Customer → "ഗ്രാഹകനുസരായ നികുതിയുള്ള വിൽപനകൾ".
- Groups to collapse → "മഞ്ഞലിക്കാനുള്ള സംഘങ്ങൾ"; Exclude from copying or cloning → "പരിപൂര്നനക്ഷമമാക്കപ്പെടാത്തതിനാല്‍"; Subgroup of → "ഉപഗണം പ്രത്യേകം": meaningless.
- Bare transliterations: Pass-through (100%) → "പാസ്ത്രോ (100%)"; Vacuum → "വാക്കുവം".
- Misspellings: Purchase Orders → "വാങ്ങല്‍ ഓഡരുകള്‍"; Currencies → "കറന്സികൾ"; Emails → "ഇമേയിലുകൾ"; Automatic → "സ്വയമേയുള്ള"; Username → "ഉപയോഗിക്കുന്നയുടെ പേര്". Production Orders → "ഉത്പാദന ആദേശങ്ങൾ" ("commands"). Password → "അടയാളവാക്യം".
- Trailing line break in the string: Account, Timestamp, Fixed assets, accumulated depreciation.
- Old-style chillu sequences (consonant, virama, zero-width joiner, as in "ബാധ്യതകള്‍", "വാങ്ങല്‍") are mixed with atomic chillu letters ("അക്കൗണ്ടുകൾ") across the labels.

Two English terms, one Malayalam word
- Description and Narration → both "വിവരണം". Placement and Position → both "സ്ഥാനം".
- Earnings and Income → both "വരുമാനം". Deductions and Less than → both "കുറവ്".
- Debit and Liabilities → the same word (see above). Inter Account Transfer and Transaction → the same word (see above).

Grammar and form
- From → "നിന്ന്", To → "ലേക്ക്", Every → "ഓരോ", Paid from → "നിന്ന് പണം അടച്ചു": bare postpositions that need a noun before them, unusable as field names.
- Customize → "ഇഷ്ടാനുസൃതമാക്കാം" ("can customise"); Update → "പരിഷ്കരണം" (a noun, "reform"); Inactive → "നിഷ്ക്രിയമാണ്" (a sentence, "is inactive"); Valid for → "സാധുവാകുന്നു" ("becomes valid"); Create & add another → "സൃഷ്ടിക്കുക ഒരു മറ്റൊന്ന് ചേർക്കുക" (ungrammatical).
- Where → "എവിടെ…" (the question word); Group by → "ഗ്രൂപ്പ് ചെയ്യുക…".

Inconsistent
- Receipt → "സ്വീകരണപത്രം" but Receipts → "രസീപ്റ്റുകൾ". Payment → "പണമടയ്ക്കൽ" but Payments → "പണം കൊടുക്കലുകൾ".
- Credit Note → "ക്രെഡിറ്റ് അറിയിപ്പ്"; Debit Note → "ഡെബിറ്റ് അറിവ്"; Delivery Note → "ഡെലിവറി കുറിപ്പ്": three words for "note".
- Exchange rate → "വിനിമയ നിരക്ക്" but Exchange Rates → "മാറ്റം നിരക്കുകൾ".
- Reconciled → "സാമ്യപ്പെടുത്തി" but Not reconciled → "സമന്വയപ്പെട്ടിട്ടില്ല".
- Late Payment Fee → "പണം നൽകാത്തതിനുള്ള പിഴവ്"; Late Payment Fees (tab) → "പ്രായസ്സ് പണം നല്‍കൽ ഫീസ്"; Late payment fees (account) → "പ്രമാദിച്ച പണം നല്കലിന്റെ ഫീസ്".
- Expense Claim → "ചെലവിളവ് അവകാശപ്പെടുത്തൽ"; Expense Claims (tab) → "ചെലവ് അവകാശപ്പെടൽ"; Expense claims (account) → "ചെലവ് അവകാശപ്പെടുത്തലുകൾ".
- Accounts receivable → "ലഭ്യമാകേണ്ട അക്കൗണ്ടുകൾ" but Aged Receivables → "പ്രാപ്തമാകേണ്ട പഴയ അക്കൗണ്ടുകൾ" ("old"); Aged Payables → "അടയ്‌ക്കേണ്ടവ" drops "aged".

## Nepali

Manager's Nepali translation has wrong meanings and mixed wording throughout, so this list is longer than most.

Likely wrong
- Receipt → "आम्दानी": means "income" (the tab Receipts is "रसीदहरू"). Same in Receipts & Payments Summary → "भुक्तानी तथा आम्दानी सारांश". Suggested: "रसीद".
- Net profit (loss) → "कुल नाफा (नोक्सान)": "total profit". Suggested: "खुद नाफा (नोक्सान)".
- Statement → "वासलात": the word for a balance sheet. Also Financial Statements → "वित्तीय वासलात", Customer Statements → "ग्राहक वासलात", Statement of Changes in Equity → "इक्विटी परिवर्तन वासलात", Statement balance → "शेष वासलात".
- Customer Statements (Unpaid Invoices) → "ग्राहक बीजकहरू (भुक्तानी हुन बाँकि)"; Supplier Statements (Transactions) → "आपूर्तिकर्ता बीजकहरू (लेनदेन कारोबारहरू)": both say "invoices", not statements.
- Cash Flow Statement → "नगद प्रवाह बयान"; Narration → "बयान": "testimony". Usual: "विवरण".
- Amortization → "मूल्याङ्कन": "valuation". Also Intangible assets - amortization → "अमूर्त सम्पत्ति - मूल्याङ्कन", New Amortization Entry → "नयाँ मूल्याङ्कन प्रविष्टी". Suggested: "परिशोधन".
- Intangible assets, at cost → "अस्थीर सम्पत्ती, लागत": "unstable assets". Manager's own "अमूर्त सम्पत्ति" is right.
- Aged Receivables / Aged Payables → "बिलम्बित आम्दानी" / "बिलम्बित भुक्तानी": "delayed income" / "delayed payment".
- Copy to → "बोधार्थ": the "cc, for information" of a letter.
- From / To → "पठाउने" / "लाई": "sender" and a bare postposition. Wrong for report periods and inventory locations.
- Paid from → "भुक्तानीकर्ता" ("payer"); Payee → "लिने" ("taker"); Paid by → "द्वारा तिरेको"; Received in → "मा प्राप्त": fragments starting with a postposition.
- Cost of sales → "विक्री खर्च": "selling expense". Suggested: "बिक्रीको लागत".
- Amounts are tax exclusive → "रकमहरू कर विशेष हुन्": "amounts are tax special".
- Consideration received → "याचिका प्राप्त भयो": "petition received".
- Write-off → "दाखिल खारेज": a land registry term. Suggested: "अपलेखन".
- Inventory Transfer → "सूचिगत सामान चलान": "challan" (a delivery slip). Suggested: "स्थानान्तरण".
- Bill of materials → "सामानको बीजक": "invoice of goods". Finished item → "समाप्त वस्तु": "ended item".
- Freight-in → "मालसामान आगमन": "arrival of goods". Reorder point → "पुनःक्रम बिंदु": "re-sequence point".
- Tax Audit → "कर हिसाब": "tax calculation". Reverse charged → "उल्टो शुल्क": "upside-down fee".
- Groups to collapse → "हटाउनुपर्ने समूहहरू": "groups to remove".
- New Advanced Query → "नयाँ उन्नत प्रश्नोत्तर": "question and answer".
- Vacuum → "निर्जलीकरण": "dehydration". Corrupt Database → "भ्रष्ट डाटाबेस": "corrupt" in the bribery sense.
- New Recurring Sales Quote → "नयाँ आवर्ती बिक्री भन्सार": "customs". New Sales Invoice → "नयाँ कर विजक": "new tax invoice".
- Request for quotation → "मूल्यांकनका लागि अनुरोध": "request for valuation".
- Settlement amount → "समाधान रकम" ("solution amount"); Exact amount → "यकीन रकम" ("certain amount"); Exactly → "ठिकै" ("so-so").
- Days overdue → "दिनहरु अवधिसम्म"; Coming due → "दायको समय आउँदै": neither says overdue or due.
- Actual balance → "खूद शेष" ("net balance"); Cleared balance → "उपलब्ध शेष" ("available balance"); Available credit → "प्राप्त क्रेडिट" ("received credit").
- Realized investment gains (losses) → "लगानीमा पूंजी लाभ": drops "realized" and "(losses)". Unrealized gains → "अन्यसिद्ध लाभ": not a word in use.
- Investments → "गुढीपत्र लगानी": "गुढीपत्र" is not a word, probably meant "धितोपत्र" (securities). Forecast → "भविष्यद्वाणी": "prophecy".
- Form Defaults → "निर्धारित फाराम": "set form". Email (field) → "इमेल पठाउनुहोस": "send email". Out of balance → "ब्यालेन्सबाट बाहिर": word for word.
- Equity → "समता": "equality" (yet "इक्विटी" in Statement of Changes in Equity). Retained earnings → "आर्जित आम्दानी": "earned income".
- Accounts receivable → "पाउनुपर्ने"; Accounts payable → "भुक्तानी गर्नुपर्ने"; Drawings → "झिकेको"; Suspense → "नखुलेको": bare participles with no noun.
- Column → "कलम": "pen" (Edit columns uses "स्तम्भ"). Footer → "पादटिप्पणी": "footnote". Port → "प्रवेशमार्ग": "entrance way". Message body → "पूर्ण म्यासेज": "full message".
- Fragments used as field labels: For tax purposes, this is → "कर उद्देश्यका लागि, यो हो"; Subgroup of → "उपसमूह को"; Valid for → "मान्य छ" ("is valid"); Never → "कहिल्यै पनि छैन".

Two English terms, one Nepali word
- Market price and Market value → both "बजार मूल्य".
- Inventory kit and Inventory Item → both "सूचिगत सामान"; New Inventory Kit and New Inventory Item → both "नयाँ सूचिगत सामान".
- Capital Accounts Summary and Capital Accounts → both "पूँजीगत हिसाब".
- Qty on hand → "उपलब्ध परिमाण" and Qty available → "उपलब्ध मात्रा": both read "available quantity".
- Delivery Note and Delivery Notes → both "वितरण टिप्पणी" (no plural).

Inconsistent
- Credit Note → "ऋण टिप्पणी" ("loan note") but Credit Notes → "शाख टिप्पणी"; Debit Note → "डेबिट नोट" but Debit → "डेविट".
- Journal Entry → "खाता प्रविष्टी"; Journal Entries → "जर्नल भाउचर"; New Journal Entry → "नयाँ जरनल प्रविष्टी".
- Customers → "सेवाग्राही" but Customer → "ग्राहक".
- Business → "व्यापार"; Businesses → "व्यवसाय"; Business Details → "ब्यावसाय विवरण" (misspelt).
- Tax Code → "कर शिर्षक" ("tax heading") but Tax Codes → "कर सङ्केतहरू". Line → "हरफ" but Lines → "लाइनहरू".
- Payslip → "भुक्तानी रसीद" ("payment receipt") but Payslips → "तलब भर्पाइ".
- Starting Balances → "शुरू शेषहरू"; New Starting Balance → "नयाँ प्रारम्भिक मौज्दात"; Opening balance → "सुरुवात रकम".
- Division → "विभाग" but Divisions → "विभाजनहरू" ("partitions").
- Purchase Quote → "खरीद उद्धरण" (a quotation of text) but Sales Quote → "विक्री कोटेशन".
- Bank Reconciliation → "बैंक हिसाब मिलान" but Last Bank Reconciliation → "अन्तिम बैंक समन्वय" ("coordination").
- General Ledger Transactions → "मूल बहीखाता कारोबार" but General Ledger Summary → "साधारण बहीखाता सारांश".
- Balance Sheet → "ब्यालेन्स शीट" but Balance Sheet Accounts → "सन्तुलन पत्र खाता".
- Extensions → "एक्सटेंशनहरू" but Extension → "विस्तार". Inventory Location → "सूचिगत सामान स्थान" but Inventory Locations → "सूचिगत वस्तु स्थान".
- Cash Flow Statement → "नगद प्रवाह बयान" but Cash Flow Statement Groups → "नकद प्रवाह बयान समूहहरू" (Hindi spelling).
- Unit cost → "एकाइ लागत" but Unit price → "एकाई मूल्य".
- Buttons are imperative ("... गर्नुहोस्") except Print → "प्रिंट गर्नु", Hide → "लुकाउनु", Impersonate → "बहुरूप धारण गर्नु" (infinitives), Clone → "प्रतिरूप", Batch Create → "एकमुष्ठ रचना" (nouns).

Typos and corrupted strings
- Labels ending in a sentence mark (danda): Edit → "सम्पादन गर्नुहोस्।", Add line → "लाइन थप्नुहोस्।", Rename → "नाम परिवर्तन गर्नुहोस्।", Undo → "पूर्ववत् गराउनुहोस्।", Send → "पठाउनुहोस्।", Import → "तान्नुहोस्।", Import Business → "व्यवसाय तान्नुहोस्।", Batch Update → "एकमुष्ठ अद्यावधिक गर्नुहोस्।", Batch Delete → "एकमुष्ठ मेटाउनुहोस्।".
- Line breaks inside labels: Expired → "समाप्त" and New Withholding Tax Receipt → "नयाँ कर संकलन करको रसीद" end with a line break; SMTP server → "एस एम टि पि सर्भर" starts with one.
- Profit and Loss Statement (Actual vs Budget) → "नाफा नोक्सान विवरण (बजेट\खूद)": a backslash, and the order is reversed.
- Import bank statement → "बैङ्कको वासलात तान्नुहेास्": misspelt ending (should be "तान्नुहोस्").
- Missing final halant: Customize → "आफै बनाउनुहोस", Email → "इमेल पठाउनुहोस".
- Devanagari digits where the rest of the program uses Western ones: Pass-through (100%) → "पारपाटी (१००%)", Zero (0%) → "शून्य (०%)".
- Misspellings: Inactive → "निष्कृय" (निष्क्रिय); Trial Balance → "ट्रायेल ब्यालेन्स" (ट्रायल); Average cost → "औषत लागत" (औसत); Tax Code → "कर शिर्षक" (शीर्षक); "खूद" for "खुद" in Actual balance; "एकमुष्ठ" for "एकमुष्ट" in the Batch labels; "दिनहरु" for "दिनहरू" in Days to Due Date → "निश्चित मिति सम्मका दिनहरु".

## Haitian Creole

Manager's Haitian Creole translation is broadly unreliable: many labels are nonsense, left in French, or mistranslated word for word.

Likely wrong
- Control Accounts → "Kont Kont": "account account"; the singular is correctly "Kont Kontwòl".
- General Ledger → "Jounal jeneral" (General Ledger Transactions → "Tranzaksyon Jounal Jeneral"): means "general journal". Suggested: "Gran liv".
- Attachments → "Pwosesis": means "process". Attachment → "P'jwenti" (garbled); New Attachment → "Nouvo atachman".
- Drawings → "Desen": a picture. Suggested: "Prelèvman".
- Earnings (payslip) → "Benefis": means profit.
- Cleared → "Mete a zero" ("set to zero"); Cleared balance → "Balans ki klere" ("balance that shines").
- Purchase Quotes → "Sòmasyon Acha": "sòmasyon" is a legal summons; singular Purchase Quote → "Soumisyon Achat"; Request for quotation → "Demann pou sitasyon" ("citation"). Sales Quote is "Pwofòma Vant".
- Unit cost → "Pri sak": unintelligible. Suggested: "Kou inite". Inventory Unit Costs → "Pri mwayen envantè" ("average price").
- Acquisition cost → "Konbinezon Pri": "price combination".
- Paid in full → "Peye kontan": means "paid in cash".
- Partially Invoiced → "Pa fè fakti pafè": reads "do not make a perfect invoice".
- Coming due → "Aprèch rive": not understandable.
- Due date → "Dat pèman": "payment date" (Days to Due Date → "Jou rive nan Dat Limit").
- New Payment → "Peman Nou" ("our payment"); New Sales Invoice → "Nou fakti Vant"; New Inventory Unit Cost → "Nou pri inite envantè": "nou" means "we", not "new".
- Order Amount → "Kantite Lòd"; Invoice Amount → "Kantite Fakti"; Tax Amount → "Kantite taks"; Hide total amount → "Kache kantite total la"; Any amount → "Nenpòt ki kantite": "kantite" is a quantity, not a money amount.
- Bill of materials → "Fakti materyo": "fakti" is an invoice. Suggested: "Lis materyo".
- Taxable Sales per Customer → "Vann Vann ak Kliyan": nonsense ("sell sell with customer").
- Image Custom Fields → "Pwofilmye Foto": meaningless. Text Custom Fields → "Jaden Tèks Koutim": "jaden" is a garden.
- Billable Time Summary → "Resime Tan Peye a": "paid time".
- Starting exchange rate → "Tan ta oksenn": nonsense.
- Realized Gain → "Grenn Realize" ("grain"); Realized Currency Gains and Losses → "Reyalize Gayan ak Pèt Lajan" ("winner"); Foreign exchange gains (losses) → "Gen (pèt) to chanj etranje"; Investment gains (losses) → "Gains (Pè) sou Envestisman".
- Realized investment gains (losses) → "Pwofi kapital sou envestisman": drops "realized" and "(losses)".
- Depreciation rate → "Frekan depresyasyon": "frequency".
- Round decimals → "Ranpli desimal yo" ("fill the decimals"); Groups to collapse → "Gwoup yo pou efondre" (collapse as in fall down).
- Form Defaults → "Fòm Defo": "defo" means defect.
- Obscure mode is on. Financial figures are concealed. → "Mòd obliye a sou. Chif finansye yo kache.": "obliye" means forget; the mode itself is "Mòd Òbskir".
- In Cloud → "Nan Kòd" ("in code"); Vacuum → "Vakman"; Impersonate → "Impersonifikasyon"; Growth → "Kwòs"; Direct method → "Metèd dirèk": not words.
- Freight-in → "frèt": means "cold", lower case. Qty to deliver → "Kte a delivre": "delivre" means set free.
- Weighted average cost → "Pri kou mwayèn ki peze"; Reorder point → "Pwen reòd nan"; Qty on order → "Kantite sou lòd"; Written-off → "Anlve".
- Word-for-word: Consideration received → "Konsiderasyon resevwa"; Reverse charged → "Chaje envèse"; Pass-through (100%) → "Pase atravè (100%)"; Out of balance → "Soti nan balans"; Revised profit → "Revize pwofi"; Alias → "Non lòt"; Where / Order by / Group by → "Kote…" / "Òd pa…" / "Gwoup pa…".

Two English terms, one Haitian Creole word
- Restricted user and Role → both "Wòl". Suggested for Restricted user: "Itilizatè limite".
- Suspense and Pending → both "An atant": the suspense account and the pending status cannot be told apart.
- Sales Order and Sales Orders → both "Kòman Vant" ("kòman" means "how"; other labels use "Kòmand").

Wrong language (French left in)
- Date / Classic / Multiple Value Custom Fields → "Champs Personnalisés de Date" / "Champs Personnalisés Classiques" / "Champs personnalisés à multiples valeurs"; Number Custom Fields → "Champ Personnalisé Nomb" (cut off).
- Taxable Purchases per Supplier → "Achats Imposables pa Founisè"; Amortization rate → "Taux Amortisman"; New Exchange Rate → "Nouvo To Taux de Change".
- From / To → "De" / "A"; Subgroup of → "Sous-gwoup de"; Delivered → "Livré"; Manual → "Manuel"; Autofill → "Remplisaj otomatik"; Copy to → "Kopye vè"; Send → "Anvwaye"; On a later date → "Nan yon dat ki pi tard"; Assets → "Aktifs".
- Late Payment Fees → "Frais Peman Reta"; Late Payment Fee → "Frais Peye an Reta".

Inconsistent
- Goods Receipt → "Resi Livrezon"; Goods Receipts → "Resi Bon Kòman"; New Goods Receipt → "Nouvo Resi Bon Kòmand"; Also acts as goods receipt → "Tou aji kòm resi machandiz".
- Purchase Order → "Bon Kòmand"; Production Order → "Kòmand Prodiksyon"; Sales Order → "Kòman Vant".
- Fixed asset → "Aktyif fiks"; Fixed Asset → "Immobilizasyon"; Fixed Assets → "Imobilizasyon"; Fixed assets, at cost → "Aktif fiks, nan pri achat".
- Disposed → "Elimine"; Disposed fixed asset → "Imobilizasyon retrete"; Date of disposal → "Dat retrèt".
- Business → "Komès"; Businesses → "Antrepriz"; Business Details → "Detay sou Biznis lan"; Restore Business → "Reprann Biznis la"; Remove Business → "Anlve antrepriz".
- Email → "Kouriyèl"; Emails → "Kouryèl"; Email Settings → "reglaj kouryèl"; Email Templates → "Kouryèl Modèl" (word order).
- Currency → "Deviz"; Currencies → "Lajan"; Foreign Currencies → "Lajan Etranje"; New Foreign Currency → "Nouvo Monnen Etranje"; Base Currency → "Deviz prensipal"; Total amount in base currency → "Total lajan nan lajan de baz".
- Tax Code → "Taks Kòd" (New Tax Code → "Nouvo Taks Kòd"; Tax Audit → "Taks odit") but Tax Codes → "Kòd Taks".
- Payment → "Peman" but Payments → "Pèman"; Net pay → "Pèman nè".
- Bank Rules → "Règ Labank"; Payment Rules → "Règle Peman"; Receipt Rules → "Règle Resi"; New Payment Rule → "Nouvo Règleman Peman"; New Receipt Rule → "Nouvo règ resevwa".
- Import bank statement → "Enpote eta d' kont"; Statement balance → "Balans etadkont"; Customer Statements → "Eta de Kont Kliyan".
- Pending deposit → "Depo ki an atant" but Pending deposits → "Depo an atant"; Pending withdrawal → "Retire an atant" but Pending withdrawals → "Retrè an atant".
- Payslip → "Souch pewòl" but New Payslip → "Nouvo  Souch Fich Pewòl" (double space).
- Inventory Location → "Lye Envantè"; Inventory Locations → "Lokasyon Envantè"; New Inventory Location → "Nouvo lokalite Envantè"; Inventory Quantity by Location → "Kantite Enventè pa Kote".
- Qty on hand → "Kte nan men" but Qty available → "Kantite disponib" ("Kte" and "Kantite" both used); Inventory on hand → "Envantè fizik".
- Custom → four renderings: Custom title → "Tit Koutim"; Custom income account → "Kont revni Custom"; Custom Reports → "Pèsonalize Rapò"; New Custom Report → "Nouvo Rapò Koutim".
- Batch Create / Update / Delete → "Batch Kreye" / "Batch Mizajou" / "Batch Efase" (English "Batch"); Bulk Update → "Gwo Mizajou"; Copy to clipboard → "Kopye nan clipboard".
- New Late Payment Fee → "Nouvo frè peman anreta"; Late payment fees (account) → "Frè pè an reta"; the tab uses French "Frais".
- Withholding tax → "Taks retni"; Withholding tax payable → "Retansyon taks pou peye"; Withholding Tax Receipts → "Resi Taks Retansyon".
- Investments → "Investisyon"; Investment → "Investisman"; New Investment → "Nouvo envestisman".
- Access Tokens → "Jeton Akse"; Access Token → "Token Akse"; New Access Token → "Nouvo Token Aksè".
- Footer → "Anba paj la" but Footers → "Pye paj"; Forecasts → "Pwedisyon" but New Forecast → "Nouvo previzyon"; Starting Balances → "Balans douvèti" but New Starting Balance → "Nouvo balans kòmanse"; Edit → "Modifye" but Edit columns → "Edite kolòn yo".
- Inventory Value Summary → "Varasyon Valè Envantè" while Summary → "Rezime" and Billable Time Summary uses "Resime".

Typos and corrupted strings
- Equity → "Kapito Pwòp" (also Statement of Changes in Equity → "Rapò Varyasyon Kapito Pwòp"): should be "Kapital pwòp".
- Corrupt Database → "Baz done ki fèb" and Negative inventory clearing → "Netwayaj envantè negatif": both stored with literal quotation marks around the value; "fèb" means weak, "netwayaj" means cleaning.
- New Group → "Novo Group" (Group → "Group", English); New Intangible Asset → "Novo Aktif Entanjib"; New Supplier → "Nouvo Founis"; Find & recode → "Jwen ak rekode"; Division Exception Report → "Rapò Excepsyon Divizyon"; Special Accounts → "Kont Spesyal"; New Debit Note → "Nouvo Not Debit"; Are you sure? → "Eske w si?".
- Word order: New Project → "Pwojè Nouvo"; New Customer Portal → "Pòtay Kliyan Nouvo"; Balance due → "Dèt balans".
- Noun where a verb is needed: Update → "Mizajou"; Exclude zero balances → "Eksklizyon balans zero". Lower case: Inactive → "inaktif".
- Trailing line break at the end of the value: Control Accounts, Purchase Quote, Purchase Quotes, Partially Invoiced, Coming due, Invoice Amount, Tax Amount, Amounts are tax exclusive, Number Custom Fields, Starting exchange rate, Groups to collapse, Form Defaults, Reorder point, Reverse charged, Alias, Fixed asset, Pending deposit, Pending withdrawal, Custom title, Custom income account, Late Payment Fees, Access Token, Disposed, Footers, Autofill, Inventory Quantity by Location.

## Swiss German

Manager's Swiss German file is Standard German for the most part, with a few dozen labels in dialect or garbled text mixed in.

Likely wrong
- Retained earnings → "Rückstellungen": means provisions, a liability. "Gewinnvortrag" or "Gewinnreserven".
- Lock Date → "Daten sichern": means "back up data". "Sperrdatum".
- Balance due and Balance → "Bilanz": the balance sheet. "Offener Betrag" / "Saldo".
- Starting Balances → "Eröffnungsbilanzen"; Starting balance and Opening balance → "Eröffnungsbilanz"; Closing balance → "Schlussbilanz": "Bilanz" is a statement, not a balance. "Eröffnungssaldi", "Schlusssaldo".
- Show balances for specified period → "zeige Abrechnungen für den angegebenen Zeitraum": "Abrechnungen" are settlements or bills. "Saldi".
- Billable time - movement → "verrechenbare Zeit - Reisekosten": "travel costs". "... - Veränderung".
- Withholding tax → "Abgeltungssteuer"; Withholding tax receivable → "Abgeltungssteuer Forderungen": a German tax on investment income. "Quellensteuer", which Manager uses in Withholding tax payable → "Zu zahlende Quellensteuer".
- Drawings → "Graphiken": pictures. "Privatbezüge".
- Manual (valuation method) → "Handbuch": a handbook. "Manuell".
- Impersonate → "Benutzer ausführen ...": "execute user". "Als Benutzer anmelden".
- Cleared → "Freigegeben" ("released"); Cleared balance → "Ausgeglichener Saldo" ("settled balance"). "Verbucht" / "Verbuchter Saldo".
- To (end of a report period) → "an"; By (due date) → "durch". Both should be "bis".
- Rate → "Bewertung" ("valuation"); Multiple rates → "Mehrere Tarife"; Amortization rate → "Amortisationsrate". "Satz" / "Sätze".
- Amortization → "Tilgung": loan repayment. "Amortisation".
- Cost of sales → "Verkaufskosten": selling expenses. "Warenaufwand".
- Liabilities → "Passiven": in Swiss usage includes equity ("Fremdkapital"). Assets → "Vermögen": the Swiss heading is "Aktiven".
- Fixed asset (one item) → "Anlagevermögen": a collective noun ("Anlagegut"). Disposed fixed asset → "veräussertes Anlagevermögen"; Fixed Asset Disposal → "Entsorgung von Anlagevermögen" ("waste disposal").
- Disposed intangible asset → "verfallene immaterielle Vermögen": "expired", and ungrammatical.
- Bank charges → "Finanzaufwand": finance costs in general. "Bankspesen".
- Custom income account → "Benutzerdefiniertes Einkommenskonto": "Ertragskonto".
- Earnings (payslip) → "Einnahmen" ("receipts"); Item (payslip) → "Artikel" (a product).
- Paid from → "bezahlt durch": reads as "paid by", next to Paid by → "Bezahlt von".
- Investments → "Investitionen": capital spending; securities are meant ("Wertschriften", "Finanzanlagen").
- Realized investment gains (losses) → "Kapitalgewinne aus Kapitalanlagen": drops "realized" and "(losses)".
- Aged Receivables / Aged Payables → "Betagte Forderungen" / "betagte Verbindlichkeiten": "betagt" means elderly. "Fälligkeitsliste Debitoren / Kreditoren".
- Customize → "benutzerdefiniert" (adjective; "Anpassen"); Business → "Geschäftlich" (adjective); Vacuum → "Vakuum" (literal).
- Obscure mode is on. Financial figures are concealed. → "Obskure Modus ist aktiviert. Finanzielle Figuren sind verborgen.": word for word; "Figuren" are shapes or characters.
- Cash Flow Statement Groups → "Gruppen von Cashflow-Aussagen" ("statements" as utterances); Financial Statements → "Finanzielle Auszüge".
- Request for quotation → "Angebot Anfrage" ("Offertanfrage"); Cancelled → "Abgesagt" ("Storniert"); Credit limit → "Kredithöhe" ("Kreditlimite").
- Reverse charged → "Umgekehrt belastet"; Pass-through (100%) → "Durchgang (100%)": literal, unclear.
- Create & add another → "erstellen & hinzufügen": loses "another".
- Unit cost → "Stückekost": not a word. "Stückkosten".

Two English terms, one German word
- Qty on hand → "verfügbare Menge" and Qty available → "Verfügbare Menge": differ only by a capital letter. Suggested for Qty on hand: "Menge an Lager".
- Freight-in and Goods Receipt → both "Wareneingang". Suggested for Freight-in: "Bezugskosten".
- Balance due, Balance and Balance Sheet → all "Bilanz".
- Narration and Description → both "Beschreibung".
- Fixed asset, Fixed Asset and Fixed Assets → all "Anlagevermögen".
- Code → "Kennzeichen", the same stem as Tax Code → "Steuerkennzeichen".

Dialect or garbled strings
- First in, first out → "Zruggsvog, wasch fürscht vohin"; Negative inventory clearing → "Negativ Lagerbeständler kläre"; Inventory Costing Calculation Worksheet → "Inventurkosterechnungs Werchblättli": not understandable.
- Weighted average cost → "Gewichtete Durchschnittskoschte"; Valuation method → "Bewärtigsmethod"; Qty reserved → "Mängi reserviert"; Qty desired → "Gwünschti Mängi".
- Also acts as delivery note → "Chunt o grad als Liiferschiin"; Also acts as goods receipt → "Dient au als Wareneingang"; Closed invoice → "Gschlosseni Rechnung".
- Realized Currency Gains and Losses → "Realisierte Währigsvor- und -nachteile" ("advantages and disadvantages"); Settlement amount → "Abrechnigsbetrag"; Last Bank Reconciliation → "Letzti Bankabstimmig"; Amounts are tax exclusive → "Beträg sind exklusiv Steuern".
- New Starting Balance → "Neui Startbilanz"; New Division → "Neui Abteilig"; New Project → "Neus Projekt"; New Investment → "Neui Investition"; New Forecast → "Neui Prognose"; New Access Token → "Neus Zuegriffstoken".
- Customer Portal → "Kundäportal" but New Customer Portal → "Neus Chundeportal"; In Database → "In dr Datebank".
- Apply Changes → "Änderige umsetze"; Recalculate → "Neuberechne"; Reset → "Zruggsetze"; Exclude from copying or cloning → "Vom Kopiere oder Klone uusneh"; For tax purposes, this is → "Für Steuerzwecke, isch das".

Typos and corrupted strings
- Restore Business → "Gschaeft wiiderhärstelle" and New Inventory Unit Cost → "Neue Inventarstücke-Kosten": the stored value itself includes the quotation marks.
- Interdivisional loan → "Interdivisionales Darlehen", Bank and Cash Accounts → "Bank- und Kassenkonten", Lock accounting periods → "Buchhaltungsperioden sperren": each ends with a line break.
- Group by → "Grupperien nach..."; Cloud Edition → "Cloud-Ausgab"; Exclude zero balances → "Null-Salden ausschließen" (ß is not used in Switzerland).
- Grammar: Fixed assets, accumulated depreciation → "Anlagevermögen, kumulierten Abschreibungen"; Billable expenses → "verrechenbare Aufwand"; Any amount → "Beliebige Betrag"; New Inventory Kit → "Neue Inventar-Set"; New Withholding Tax Receipt → "Neue Quellensteuer Beleg"; New Bank Reconciliation → "Neue Bankabstimmungen" (plural); Folders → "Ordnern" (dative); Footers → "Fusszeile" (singular); Statement of Changes in Equity → "Eigenkapitalsspiegel".
- Word for word: Checkbox Custom Fields → "Checkbox Benutzerdefinierte Felder"; Date Custom Fields → "Datum Benutzerdefinierte Felder"; Cash & cash equivalents → "Bargeld & Bargeld nahes Vermögen" (usual: "Flüssige Mittel").

Inconsistent
- Receipts → "Quittungen"; Receipt → "Beleg"; Receipt Rules → "Zahlungseingangsregeln"; New Receipt Rule → "Neue Empfangsregel".
- Sales Invoices → "Debitorenrechnungen" but Sales Invoice → "Kundenrechnung" and Recurring Sales Invoices → "Wiederkehrende Verkaufsrechnungen". Purchase Invoices → "Kreditorenrechnungen" but Purchase Invoice → "Lieferantenrechnung".
- Sales Quotes → "Offerten" but Sales Quote → "Verkaufsangebot". Purchase Orders → "Kaufaufträge" but Recurring Purchase Orders → "Wiederkehrende Bestellungen".
- Control Accounts → "Kontrollkonten" but Control account → "Abstimmungskonto". Tax Codes → "Steuersätze" ("tax rates") but Tax Code → "Steuerkennzeichen".
- Expense Claims → "Kostenabrechnung"; Expense claims → "Spesenabrechnungen"; Expense Claim Payers → "Spesenbezahler"; New Expense Claim Payer → "Neuer Kostenzahler".
- Payslips → "Verdienstabrechnung" (singular); Payslip → "Lohnabrechnung"; Payslip Items → "Lohnzahlungsposten"; New Payslip Item → "neuer Lohnabrechnungseintrag"; Gross pay / Net pay → "Bruttogehalt" / "Nettogehalt" (Swiss: "-lohn").
- Employees → "Angestellte" but Employee Summary → "Mitarbeiter Zusammenfassung". Reports → "Rapporte" but New Report → "neuer Bericht".
- Exchange Rates → "Wechselkurse" but Exchange rate → "Devisenkurs". Foreign Currencies → "Ausländische Währungen" but New Foreign Currency → "Neue Fremdwährung". Base Currency → "Basis-Währung".
- Intangible Assets → "Immaterielle Vermögen"; Intangible assets, at cost → "Immaterielle Vermögensgegenstände, zu Anschaffungskosten"; Intangible Asset Summary → "Immaterielle Anlagen Zusammenfassung"; New Intangible Asset → "neues immaterielles Gut"; Intangible assets, accumulated amortization → "Immaterielle Vermögen - kumulierte Abschreibung" (depreciation, not amortization).
- Inventory Items → "Inventarartikel" but Inventory Item → "Inventar-Artikel". Inventory Locations → "Inventar Standorte"; Inventory Location → "Lagerort"; New Inventory Location → "Neuer Inventarstandort".
- Late Payment Fees → "Mahngebühren"; Late Payment Fee → "Verspätungsgebühr"; New Late Payment Fee → "Neue Gebühr für verspätete Zahlungen".
- Billable expenses → "verrechenbare Aufwand" but Billable expenses - cost → "Abrechenbare Kosten - Kosten"; Billable Time Summary → "Zusammenfassung der fakturierbaren Arbeitszeit"; Invoiced → "verrechnet" but Partially Invoiced → "Teilweise fakturiert".
- Pending deposits → "pendente Einzahlungen"; Pending deposit → "Ausstehende Einzahlung"; Pending withdrawal → "Schwebende Abhebung". Reconciled → "Abgestimmt" but Not reconciled → "noch nicht abgeglichen".
- Cash Flow Statement → "Geldflussrechnung" but "Kapitalflussrechnung" in Cash transaction for cash flow statement purposes. Profit and Loss Statement → "Erfolgsrechnung" but Forecast Profit & Loss Statement → "Prognose Gewinn- und Verlustrechnung".
- Create New Business → "Neues Geschäft erstellen", Remove Business → "Geschäft entfernen" but Businesses → "Unternehmen", Add Business → "Unternehmen eintragen".
- Themes → "Gestaltungen" but Custom theme → "Benutzerdefiniertes Layout". Batch Recode → "Batch Neu Kodieren" but Batch Update → "Stapel-Update", Batch Delete → "Stapel-Löschen".
- Income group → "Einnahme-Gruppe", Expense group → "Ausgabegruppe" but Income → "Ertrag", Expenses → "Aufwand".
- sale or sale adjustment → "Verkauf oder Verkaufsjustierung" but purchase or purchase adjustment → "Kauf oder Kaufanpassung".
- Inter Account Transfers → "Interkonto-Überweisungen" but New Inter Account Transfer → "neue Kontoüberweisung". Bank and Cash Accounts → "Bank- und Kassenkonten" but New Bank or Cash Account → "Neues Bank- oder Bargeldkonto".
- Investment gains (losses) → "Anlagegewinne (Verluste)"; Investment Market Prices → "Investment Marktpreise"; New Investment Market Price → "Neue Anlage Marktpreis".
- Server Edition / Desktop Edition → "Server-Ausgabe" / "Desktop-Ausgabe" ("Ausgabe" also means expense or output).
- Out of balance → "Nicht ausgeglichen" but Unbalanced → "unausgeglichen".
- Capitalisation at random: Edit → "bearbeiten", Create → "erstellen", Update → "aktualisieren", View → "ansehen", Clone → "duplizieren", Copy to → "kopieren nach", New Receipt → "neue Quittung", New Customer → "neuer Kunde" next to New Payment → "Neue Zahlung", Print → "Drucken".
- Checkbox labels as imperative sentences, formal and informal mixed: Show item images → "Zeigen Sie Artikelbilder"; Enforce multi-factor authentication → "Erzwingen Sie die Multi-Faktor-Authentifizierung"; Send a copy of every email to this address → "Sende von jedem E-Mail eine Kopie an diese Adresse"; Test email settings → "Teste E-Mail Einstellungen".

## Sinhala

Manager's Sinhala translation is broadly broken: many labels are invented words, wrong senses or corrupted strings, so this list is longer than most and still not complete.

Typos and corrupted strings
- Restore Business → "ව්d3dෂය නැවත ප6dරත6dත්3dප6dන්3dව": corrupted, with hex fragments and a control character inside. The guides show this label in English.
- Acquisition cost → "අ": a single letter.
- Valuation method → "මාතෘකා මූලධර්මය": means "title principle", and the value itself contains literal quotation marks. Exclude from copying or cloning also has literal quotation marks in the value.
- Missing joiner, so the conjunct renders broken: Capital Accounts → "ප්රාග්ධන ගිණුම්"; Late payment fees → "ප්රමාද ගාස්තු"; Inactive → "අක්රීය"; Intangible Assets → "අස්පෘශ්ය වත්කම්"; Bill of materials → "ද්රව්ය බිල"; Customer Statements → "පාරිභෝගික ප්රකාශන"; Emails → "විද්යුත් තැපැල් පණිවුඩ".
- Import bank statement → "බැංකු ප්රකාශය ආනයනය තරන්න": broken conjunct, and "තරන්න" for "කරන්න".
- Line breaks inside the value: Uninvoiced (leading), Delivered → "බාරදීම" (trailing), Paid in advance → "අත්තිකාරම් ගෙවා" (two leading), Folders → "ගොනු ෆෝල්ඩර" (trailing).
- Stray spaces: Fixed assets, accumulated depreciation → "ස්ථාවර වත්කම් , සමුච්චිත ක්ෂය වීම"; Foreign exchange gains (losses) → "විදේශ විනිමය ලාභ ( අලාභ )".
- Half translated: Find & recode → "සොයන්න සහ recode"; New Payslip → "නව Payslip"; Email Settings → "Email සැකසුම්".
- Truncated: Cash & cash equivalents → "මුදල් සහ මුදල් හා සමාන" (stops after "equal to"); Withholding tax receivable → "රඳවා ගැනීමේ බදු ලැබිය"; Sales Invoices → "විකුණුම් ඉන්වොයිස".
- Misspellings: Retained earnings → "රදවාගත් ලාභ" ("රඳවාගත්"); Balance due → "හිග ශේෂය" ("හිඟ"); Overdue → "කල් පසු වු" ("වූ"); Reconciled → "සසදන ලද" ("සසඳන"); Fixed Asset → "ස්තාවර වත්කම්" ("ස්ථාවර"); Sales Invoice → "විකුණුම් ඉන්වොයිසිිය" (doubled vowel sign); Paid from → "ගෙවුුම් ගිණුම" (doubled vowel sign); Financial Statements → "මුල්‍ය වාර්ථා"; Payslips → "වැටුප් වාර්ථා".

Likely wrong
- Settings → "මෙහෙයුම්": means "operations". Should be "සැකසුම්". It is a main tab, so this is the most visible error.
- Project → "ප්‍රවෘත්තිය": means "news". Projects is correctly "ව්‍යාපෘති".
- Expense group → "කොල්ලක සමූහය": reads as "loot group". Income group is "ආදායම් කණ්ඩායම".
- Depreciation rate → "වගාකිරීම් අනුපාතය": "cultivation rate". Depreciation alone is correctly "ක්ෂය".
- Fixed assets, at cost → "ස්ථිර දැකියාවන්, පිලිබද වියදම්": unintelligible.
- Backup → "පසු භාවිතයට": "for later use". Suggested: "උපස්ථය".
- Cost of sales → "විකුණුම් මිල": "selling price". Suggested: "විකුණුම් පිරිවැය".
- Qty reserved → "ඉතිරි ප්‍රමාණය": "remaining quantity". Suggested: "වෙන් කළ ප්‍රමාණය".
- Rounding → "වරදවා වටහා": "misunderstood". Percentage → "සියලුම": "all".
- Negative inventory clearing → "ඇණවුම් සියල්ලන් අවම කිරීම": "minimising all orders".
- Freight-in → "නැව් බඩු ප්රවාහනකරු - තුළ": "ship cargo carrier - inside", with a broken conjunct.
- Late Payment Fees (tab) → "වියදම් ගෝවීම් මුදල්": not words. The account Late payment fees is "ප්රමාද ගාස්තු".
- Recurring Transactions → "ආවර්තනීය ගමන්මත්": the second word is not a word.
- Inventory Transfer → "බඩු සම්ප්‍රේශනය"; Inventory Transfers → "බඩු සම්පුවර්ධන"; New Inventory Transfer → "නව ඉන්වෙන්ටරි සංක්‍රමණය": three variants, the first two not words.
- Inventory Unit Costs → "ජංගම ඒකකලාගේ වියදම්"; New Inventory Unit Cost → "නව සගරා අංශයේ පිරිවැය" ("new magazine section cost"); Inventory Price List → "කොල්ලකාරමු මිල ලැයිස්තුව"; Default Inventory Location → "පෙරනිමි සමුද්‍ර තට්ටුවේ ස්ථානය" ("default sea deck location"): nonsense.
- Inventory Costing Calculation Worksheet → "ස්ථාපිත ඕනෑම භාණ්ඩය සඳහා වියදම් දැන්වීමේ ව්‍යුහය": unrelated to the English.
- Depreciation Entry → "වටිනාකම වෙනස්වීම් ඇතුලත් කිරීම" ("value changes entry"); Depreciation Entries → "අවමවාදය ඇතුළත් කිරීම්"; Depreciation Calculation Worksheet → "අවමෝක්ෂක ගණනය කිරීමේ වැඩපත"; Custom depreciation expense account → "අභිරුචි අමුදපුක පාඨක ගිණුම": invented words, none using "ක්ෂය".
- Amortization → "සම්පාදනය": "compilation". Amortization Entries → "අමෝටිසේෂන් පිවිසුම්" (transliteration plus "logins"); Amortization Calculation Worksheet → "අමෝර්ටිසේශන් කල්කියුලේෂන් වැඩපත" (transliterated English). Suggested: "ක්‍රමක්ෂය".
- Market price / Market value → "විපරීක්ෂා මිල" / "විපරීක්ෂා වටිනාකම": the first word does not mean "market".
- Investment Market Prices → "විශ්‍රාම ආයෝජන ඵලදායිතා": "retirement investment yields". New Investment Market Price → "අලුත් ආයෝජන වෙලඳ දැන්වීම් මිල": "advertising price".
- Investment gains (losses) → "ආයෝජන ලාභ (නිෂ්පාදිත)": the bracket says "produced", not "losses". Realized investment gains (losses) → "ආයෝජන මත පූජිත ලාභ": garbled, no "(losses)".
- Realized Currency Gains and Losses → "ප්‍රාප්ත කළ විදේශ විනිමය කෙටි සහ පාඩු": "short and losses".
- Withholding Tax Receipts → "සංචිත බදු ප්‍රවසනා"; New Withholding Tax Receipt → "අලුත් අත්පොතු කරන ලැබුම් පත්‍රය"; Withholding tax payable → "ගෙවිය යුතු අත්හිටු බදු": unrelated renderings of withholding tax. Suggested: "රැඳවුම් බද්ද".
- Purchase Quote → "මිලදී ගැනීමේ වටිනාකම": "purchase value". Purchase Quotes → "මිලදී ගැනීමේ වාර්තා": "purchase reports". Request for quotation → "අවශ්‍යයා කොටස් වල හිමිකම් ඉල්ලුම්": garbled.
- Uninvoiced → "අවලංගු ඉන්වොයිසියක්": "an invalid invoice". Invoiced → "ඉන්වොයිසියක්": "an invoice". Partially Invoiced → "අර්ධකාලීන ඉන්වොයිසය": "part-time invoice".
- Cleared → "එළි පෙහෙළි"; Cleared balance → "පැහැදිලි ශේෂය": "obvious balance". Suggested: "නිෂ්කාශනය වූ ශේෂය".
- Pending → "විභාග වෙමින්": "under examination". Pending withdrawals → "විභාග වෙමින් කිසිදු ආපසු ගැනුම්"; Pending deposit → "නැඹුරුව ඇති තැන්පතු"; Pending withdrawal → "අහෝසි අත්හිටුමක්"; Can have pending transactions → "පැයලි ක්‍රියාවලියක් තිබිය හැක": five unrelated renderings.
- Withdrawal → "අත්හැරීම": "abandoning".
- Adjusted closing balance as per bank statement → "බැංකු විස්තරය අනුව සකසා හදුනු වසංගත ශේෂය": "epidemic balance".
- Edit Bank Rule → "විදේශ බැංකු කාන්තර සංස්කරණය කරන්න": "edit foreign bank desert". Less than → "කමට වඩා".
- Also acts as goods receipt → "විසිත්තියක් ලෙසත් ක්‍රියා කරයි": the first word is not a word. Also acts as delivery note → "බෙදාහරින ලේඛනයක් ලෙසත් ක්‍රියා කරයි.": ends with a full stop.
- Customer Summary → "ගාස්තු සාරාංශය": "fee summary". Cash Flow Statement Groups → "මුදල් ගෙවලහ වාර්තා කණ්ඩායම්": second word is not a word.
- Direct method → "යොමු ක්‍රමය" ("reference method"); Indirect method → "අනුපූර්ව ක්‍රමය"; Actual → "එලියට" ("outward"); Out of balance → "ශේෂයට පැත්තෙන්".
- Consideration received → "ලද සලකුණු ලැබී ඇත" ("received marks received"); Written-off → "ලියා ලකුණු"; Early payment discount → "අපටතර ගෙවීම් වට්ටම"; Custom theme → "අභිමානයා තේමාව".
- Reverse charged → "ප්‍රතිවර්තන ගාස්තු"; Pass-through (100%) → "පාර්ශවය (100%)" ("side"); Reorder point → "නැවත පිලිවෙල සලකුණ"; Manual → "අත්පොත" ("handbook"); Until further notice → "ඉතිරි නිවේදනයක් ලැබෙන තුරු" ("until a remaining notice").
- Impersonate → "ප්‍රභාවිතා වීම"; Vacuum → "ශූන්‍ය" ("zero"); Undo → "ආපසු යවන්න" ("send back"); Obsolete Features → "අප්‍රාමාණික විශේෂාංග"; Enforce multi-factor authentication → "බහු-අංක සත්‍යාපනය කිරීම බලාත්ෂක කරන්න" ("multi-number", misspelt verb).
- Position → "තත්ත්වය": "status". Port → "පිවිසුම": "login".
- Report designer: Where → "කොහේද…" (the question "where?"); Order by → "අනුව ඇණවුම්..." (purchase "orders"); Group by → "කණ්ඩායම් කරන්න..."; Groups to collapse → "හදුන්වා දැමීමට කණ්ඩායම්".
- Word-for-word and ungrammatical: By (due date) → "විසින්" (agent "by"); Net → "ශුද්ධ"; Valid for → "වලංගු සඳහා"; If paid within → "ගෙවුනේ නම් තුළින්"; Paid by → "ගෙවූවා විසින්"; Subgroup of → "උප කණ්ඩායම ය".
- For tax purposes, this is → "බදු අරමුදල් සඳහා, මෙය": "for tax funds". Amounts are tax exclusive → "ප්‍රමාණ බදු නොසලකා හැරේ": "amounts ignore tax".
- Text Custom Fields → "පෙළ සකස් කරන": the noun is missing. Custom credit note title → "අභිරුචි ණය සටහන් ශීර්ෂය": "loan note".
- Aged Receivables / Aged Payables → "කල් ඉකුත් වු ලැබිය යුතු ශේෂ" / "කල් ඉකුත් වු ගෙවිය යුතු ශේෂ": "overdue", not aged, and "වු" for "වූ".
- Employee clearing account → "වැටුප් පාලන ගිණුම": "payroll control account". Interdivisional loan → "අන්තර් කොටස් ණය", while Division is "අංශය".
- To (end of a report period) → "වෙත": "towards". Should be "දක්වා".
- Balance Sheet Accounts → "මූල්‍ය තොරතුරු ගිණුම්": "financial information accounts".
- Tax Codes → "බදු අංක": "tax numbers", while Tax Code → "බදු සංකේතය".
- Folder → "ගොනුව": means "file". Extensions → "දිගුවක්": singular "an extension", while Extension → "දිගහැරුම".
- New User → "නව පරිශීලකයන්": plural.

Two English terms, one Sinhala word
- Payment and Payments (tab) → both "ගෙවීම".
- Expense Claim and Expense Claims → both "වියදම් නැවත අයකරගැනීම්" (plural for the singular).
- Clone → "කොපි කරන්න" and Copy to → "පිටපත් කරන්න": both read "copy".
- Equity → "ප්‍රාග්ධනය": the word for capital. Statement of Changes in Equity uses "හිමිකම".
- Narration → "විස්තර කිරීම" next to Description → "විස්තරය".

Inconsistent
- Receipt → "රසීඩු"; Receipts → "ලැබීම්"; New Receipt → "නව කුවිතාන්සිය"; Uncategorized Receipts → "නොවර්ගීකරණය කරන ලද රිසීට්"; Receipt Rules → "රසීප්තු නියමයන්".
- Journal Entry → "ලෙජර සටහන්" ("ledger entries") but Journal Entries → "ජර්නල් සටහන්".
- Debit Note → "හරපත"; Debit Notes → "හර සටහන්"; New Debit Note → "නව ඩෙබිට් සටහන".
- Fixed Assets → "ස්ථාවර වත්කම්" but Fixed asset → "ස්ථිර වාණිජ්‍ය දේපල".
- Intangible Assets → "අස්පෘශ්ය වත්කම්"; Intangible asset → "අස්පර්ශීය වත්කම"; Intangible Asset → "අස්පර්ශනීය වත්කම්"; Intangible assets, at cost → "අවිධේයකාරී වත්කම්, පිරිවැයෙහි".
- Inventory Kits → "එකලස් කළ බඩු තොග" but New Inventory Kit → "නව බඩු තොග කට්ටලය". Inventory Write-offs → "බඩු තොග කපාහැරීම්" but New Write-off → "නව ලියා හැරීම".
- Purchase Order → "ගැණුම් ඇණවුම"; Purchase Orders → "මිලදී ගැනීමේ ඇණවුම" (singular); Purchase Invoice → "ගැනුම් ඉන්වොයිසිය".
- Sales Quote → "මිළ කියුම" but Sales Quotes → "මිල කියුම්".
- Payslip → "වැටුප් පත"; Payslips → "වැටුප් වාර්ථා" ("salary reports"); Payslip Items → "වැටුප් කුවිතාන්සියේ අයිතම".
- Bank Reconciliation → "බැංකු සැසඳුම"; Bank Reconciliations → "බැංකු සංහමුතිකරණය"; Last Bank Reconciliation → "අවසන් බැංකු සමාන්‍යවීම".
- Inter Account Transfer → "ගිණුම් අතර සම්පූර්ණ හුවමාරුව"; Inter Account Transfers → "ගිණුම් අතර ස්ථානාන්තර මාරුකිරීම්"; New Inter Account Transfer → "නව අතර ගිණුම් සම්පුර්ණ කිරීම".
- Currency → "මුදල්" ("money"); Currencies → "මුදල් නාමය"; Foreign Currencies → "විදේශී මුදල් නාමයන්"; Base Currency → "මූලික මුදල් ඒකකය".
- Custom Fields → "සකස් කළ හැකි ක්ෂේත්‍ර" but Custom Reports → "වෙනස් කළ හැකි වාර්තා"; other labels use "අභිරුචි".
- Customer → "පාරිභෝගිකයා" but Customer Portal → "ගනුදෙනුකරු තොරතුරු කේන්ද්‍රය".
- New Expense Claim → "නව වියදම් හිමිකම්"; Expense Claim Payers → "නැවත අයකර ගතහැකි වියදම් ගෙවන්නන්"; tab → "වියදම් නැවත අයකරගැනීම්".
- Batch Create / Batch Update / Batch Delete → "කණ්ඩායම ..." ("team"); Batch View → "කාණ්ඩ දර්ශනය"; Bulk Update → "සමූහ යාවත්කාලීන කිරීම". Batch Update → "කණ්ඩායම යාවත්කාලීන" lacks a verb.
- Footer → "පාදකය" but Footers → "පාද සටහන්".
- Profit and Loss Statement → "ලාභ සහ අලාභ ප්‍රකාශය" but Profit and Loss Statement (Actual vs Budget) → "ලාභ හා හානි වාර්තාව (ඉතාමන වෙනුවට අයවැය)", where the bracket is garbled.
- Average cost → "සාමාන්‍ය වියදම" ("expense") but Unit cost → "ඒකක පිරිවැය".
- Lock Date → "අගුලු දිනය" but Lock accounting periods → "ගණකාලීය කාලයන් අගුළු දැමීම" (different spelling, and the first word is not a word).

## Khmer

Manager's Khmer file has an unusual number of garbled or truncated strings, so this section is longer than most.

Typos and corrupted strings
- Vacuum → "ទទេរយ்": corrupt. Contains a zero-width space and ends in a Tamil letter; "ទទេ" alone means "empty".
- Realized investment gains (losses) → "ចំណេញរូបកកកកលើការវិនិយែគោលបំណង": garbage, with a repeated letter and broken words.
- Investment gains (losses) → "ការកើនឡើង (ផាសសន) នៃការវិនិយោគ": "ផាសសន" is not a word.
- Realized Currency Gains and Losses → "ចំនេញនិងខាតរូបិយប័ណ្ណដែលបានរៀលនេីរ": misspelt, and "realized" is a garbled transliteration.
- Negative inventory clearing → "ការតូចជាតម្លៃសន្សំដើមអវិជ្ជមាន": unintelligible.
- Text Custom Fields → "វាលពាក្យបញ្ជាក់ផ្ទាល់ខ្លួនអក្រឹប": garbled ending.
- Enforce multi-factor authentication → "អនុវត្តការផ្ទៀងផ្នែកពហុហ្វចត្ថង់": garbled.
- Newer Version Required → "ត្រូវការតំបន់សេវាកម្មថ្មីច្រើនជាងមុន" (roughly "more new service areas needed"); Corrupt Database → "ទិន្នន័យតុល្លាក": nonsense.
- Show balances on cash basis → "បង្ហាញស"; For tax purposes, this is → "សម្រាប់គោលដៅពន្ធ វា": both cut off mid-phrase.
- Partially Invoiced → "វិក្កយបត្រប្រភេទផ្តាច់"; Also acts as delivery note → "ក៏អាចធ្វើជន្ទុយដឹកជញ្ជូន": no clear meaning.
- Sales → "កាលក់": should be "ការលក់". Same typo in Taxable Sales per Customer → "កាលក់ក្នុងអតិថិជនម្នាក់", which also drops "taxable".
- Payslips → "ប័ណ្ណបើប្រាក់បៀវត្ស", New Payslip → "បន្ថែមប័ណ្ណបើប្រាក់បៀវត្សថ្មី": "បើ" should be "បើក".
- Sales Order(s) → "ប័ណ្ណបញ្ជារលក់", Production Order → "ប័ណ្ណបញ្ជារផលិតកម្ម", Order number → "លេខបញ្ជារ": "បញ្ជារ" should be "បញ្ជា" (Purchase Orders → "ប័ណ្ណបញ្ជាទិញ" has it right).
- Bank account → "គណនីធានាគារ": should be "ធនាគារ".
- Employee clearing account → "គណនីទូរទាត់ឱ្យបុគ្គលិក", Paid from → "បានទូរទាត់ពី": "ទូរទាត់" should be "ទូទាត់".
- Fixed assets - loss on disposal → "ទ្រព្យរយៈពេលវែងម - ខាតបង់លើការលក់": stray "ម".
- Cash basis → "មូលដ្ឋានសាច់បា្រក់": characters in the wrong order ("សាច់ប្រាក់").
- "លប់" for "លុប" (delete): Inventory Write-offs → "លប់ទំនិញ", Batch Delete → "លប់ជាក្រុម", Remove Business → "លប់ក្រុមហ៊ុន", Written-off → "លប់ចោល", Disposed → "បានលក់ឬលប់".
- Batch Create → "បច្ចូលជាក្រុម" ("បញ្ចូល"); Also acts as goods receipt → "ប្រើប្រាស់ជាការទទូលទំនិញផងដែរ" ("ទទួល"); Inventory Costing Calculation Worksheet → "តារាំងគណនាតម្លៃសារពើភ័ណ្ឌ" ("តារាង").
- Business Details → "ព័ត៍មានលម្អិតរបស់ក្រុមហ៊ុន" ("ព័ត៌មាន"); Tax Transactions → "ប្រតិបត្តិការណ៍ពន្ធ"; Administrator → "អ្នកគ្រប់គ្រង់"; Closed invoice → "វិក័យប័ត្របានបិទ"; Motor vehicle expenses → "ចំណាយយាន្តជំនិះ" ("យានជំនិះ").
- New User → "បន្ថែមប្រើប្រាស់ថ្មី": "អ្នក" is missing. Lock accounting periods → "ចាក់សោរការគណនេយ្យរយៈពេល": misspelt and ungrammatical.
- Old spellings: Print → "បោះពុម្ភ", Password → "លេខសំងាត់", Backup → "ទាញទិន្នន័យបំរុងទុក".
- Khmer digits inside labels: Paid in full → "បានទូទាត់១០០%", Pass-through (100%) → "ឆ្លងកាត់ (១០០%)", Hourly rate → "កម្រៃក្នុង១ម៉ោង".

Likely wrong
- Inter Account Transfer → "គណនីធនាគារ": means "bank account". New Inter Account Transfer → "បន្ថែមគណនីធនាគារ" ("add bank account"). Inter Account Transfers → "ការផ្ទេរឆ្លងសាខា" ("inter-branch transfer").
- Update → "យល់ព្រម": means "agree" / "OK".
- Coming due → "ដល់កំណត់ហើយ": "already due", the opposite. Overdue → "ជំពាក់": "owing".
- Journal Entry → "បច្ចុប្បន្នភាពគណនី", Journal Entries → "បញ្ជីបច្ចុប្បន្នភាពគណនី": "account update". New Journal Entry → "ចុះកែតម្រូវ" ("post an adjustment"). Suggested: "ការកត់ត្រាទិនានុប្បវត្តិ".
- Batch Operations → "ប្រតិបត្តិការបាត់ចោល": "discarded operations". Batch Recode → "កូដថ្នាក់តាមពុម្ព", Batch View → "មើលតាមការបញ្ចូលរហ័ស", Find & recode → "ស្វែងរក និងចាប់គណនី": none says "batch" or "recode".
- Withholding Tax Receipts → "ចំណាយពន្ធកាត់ទុក": "withholding tax expense".
- Non-inventory Items → "សេវា": "services". Add non-inventory cost into production → "បន្ថែមថ្លៃដើមសេវាក្នុងផលិតកម្ម" ("service cost").
- Inventory Cost Correction → "ការកែសម្រួលថ្លៃដើមទីផ្សារ": "market cost". Inventory Unit Costs → "តម្លៃឯកតាចូលដំណើរការ"; New Inventory Unit Cost → "ការចំណាយឯកតាទំនិញថ្មីនៅក្នុងសារធាតុ": neither makes sense.
- First in, first out → "ជំហានចូល ជំហានចេញជាមុន" ("step in, step out first"); Weighted average cost → "ថ្លៃដ៏ជាមធ្យមទម្ងន់": word-for-word, not the accounting terms.
- Reorder point → "ចំណុចរៀបលំដាប់ឡើងវិញ": "re-sorting point". Qty to be available → "បរិមាណដែលត្រូវបានផ្តល់": "quantity provided". Qty owned → "បរិមាណពិត": "actual quantity".
- Unit price → "តម្លៃរាយ": "retail price".
- Consideration received → "បានទទួលការពិចារណា": "consideration" in the sense of thought. Book value → "តម្លៃនៅសល់": "residual value". Suggested: "តម្លៃក្នុងបញ្ជី".
- Discrepancy → "លំអៀង": "bias". Exactly → "យ៉ាងច្បាស់" ("clearly"); Exact amount → "ទឹកប្រាក់ពិត" ("real amount"); Settlement amount → "ចំនួនទឹកប្រាក់ដោះស្រាយ" ("problem-solving amount").
- Budget → "ផែនការ": "plan". Profit and Loss Statement (Actual vs Budget) → "របាយការណ៍ចំណេញខាត (ជាក់ស្តែង និងពង្រៀង)": a different, obscure word for budget. Usual: "ថវិកា".
- Growth → "កម្រិតរួបរឿង"; Every year → "រយៈពេញឆ្នាំ" ("for the whole year").
- Balance Sheet Accounts → "គណនីបញ្ចេញតុល្យភាព"; New Total → "សមតុល្យថ្មី" ("new balance"); Out of balance → "លើសទឹកប្រាក់" ("excess money").
- Server Edition / Cloud Edition → "ការបោះពុម្ពម៉ាស៊ីនមេ" / "ការបោះពុម្ពលើពពក": "edition" rendered as "printing". Suggested: "កំណែ".
- Restricted user → "អ្នកបញ្ចូលទិន្នន័យ": "data entry person". Impersonate → "ការបង្ហាញខ្លួនដោយប្រកាស"; Restore Business → "ប្រកាសអាជីវកម្មសារជាថ្មី" ("announce the business again"); Undo → "មិនធ្វើវិញ".
- Protocol → "ប្រតិទិន": "calendar".
- Add → "បូក": the arithmetic "plus". Usual: "បន្ថែម".
- Exclude from copying or cloning → "ដកចេញពីការថតចម្លងឬការផ្លាស់ប្តូរ": says "copying or changing".
- Bank Rules → "ច្បាប់គណនីធនាគារ": "bank account laws". Receipt Rules → "វិធានចំណូល": "income rules".
- Credit limit / Available credit → "សមតុល្យអតិបរិមា" / "សមតុល្យនៅមាន": "maximum balance" / "remaining balance".
- Contributions → "ការបរិច្ចាគ" ("donations"); Deductions → "ការដកប្រាក់" ("withdrawals"); Payslip Items → "អត្ថប្រយោជន៍បុគ្គលិក" ("employee benefits").
- New Investment → "វិនានុកម្មថ្មី": not a word. Obsolete Features → "មុខងារដែលហួសសញ្ញាតិ" ("features past nationality"). Access Tokens → "និមិត្តសញ្ញាចូលដំណើរការ" ("symbols").
- Customize → "បន្ថែមមុខងារ" ("add features"); Form Defaults → "ទម្រង់ជាទូទៅ" ("general form"); Timestamp → "ម៉ោងប្រព័ន្ធ" ("system time"); Delivered → "បានបញ្ជូន" ("sent", also shown on purchase orders).
- Business → "ក្រុមហ៊ុន": "company", which a sole trader is not. Suggested: "អាជីវកម្ម" (Restore Business already uses it).

Two English terms, one Khmer word
- Net (payment terms) and Total → both "សរុប".
- Reference and Attachments → both "ឯកសារយោង" ("reference documents").
- Depreciation Entries and Amortization Entries → both "ការចុះរំលស់". Depreciation rate and Amortization rate → both "អត្រារំលស់".
- Depreciation Calculation Worksheet and Amortization Calculation Worksheet → both "កិច្ចការគណនារំលស់".
- Market price and Market value → both "តម្លៃទីផ្សារ".
- Batch Update and Bulk Update → both "បច្ចុប្បន្នភាពជាក្រុម".
- Create New Business → "បន្ថែមក្រុមហ៊ុនថ្មី" and Add Business → "បន្ថែមក្រុមហ៊ុន": nearly the same.

Inconsistent
- Fixed Assets (tab) → "ទ្រព្យរយៈពេលវែង" but Fixed asset → "ទ្រព្យសកម្ម", New Fixed Asset → "បន្ថែមទ្រព្យសកម្ម"; Assets → "ទ្រព្យ". Depreciation → "រំលស់ទ្រព្យសកម្ម" but Amortization → "រំលស់".
- Tax Code → "កូដពន្ធដារ" but Tax Codes → "កូដពន្ធអាករ".
- Expense Claims → "ការទាមទារការចំណាយ" but Expense Claim → "ចំណាយចេញជួសក្រុមហ៊ុន".
- Sales Quote → "ការប៉ាន់ស្មានតម្លៃលក់" but Sales Quotes → "ការប៉ាន់ស្មានតម្លៃ" (both "estimate" rather than quote).
- Purchase Orders → "ប័ណ្ណបញ្ជាទិញ" but Purchase Order → "បញ្ជាទិញថ្មី" ("new purchase order").
- Inventory Kits → "ផ្គុំទំនិញ" but Inventory kit → "ឧបករណ៍ទំនិញ".
- Custom Fields → "ចន្លោះបន្ថែម" but Classic Custom Fields → "ការកំណត់ផ្ទាល់ខ្លួនបុរាណ" and Text Custom Fields uses "វាល".
- Bank Rules → "ច្បាប់", Edit Bank Rule → "កែប្រែក្បួនធនាគារ", Receipt Rules → "វិធាន": three words for "rule".
- Receipts → "ទទួលប្រាក់" but Receipt → "ការទទួលប្រាក់"; Payments → "ការទូទាត់" but Payment → "ការទូទាត់ប្រាក់"; New Payment → "ទូទាត់".
- Late Payment Fees (tab) → "ប្រាក់ពិន័យទូទាត់យឺតពេល" but account → "កម្រៃទូទាត់យឺតពេល".
- Footers → "ជើងទំព័រ" but Footer → "ជើងក្រោមឯកសារ". Custom Reports → "របាយការណ៍កែច្នៃ" but New Custom Report → "របាយការណ៍ផ្ទាល់ខ្លួនថ្មី".
- Access Tokens → "និមិត្តសញ្ញាចូលដំណើរការ" but New Access Token → "សញ្ញាសិទ្ធិចូលថ្មី".
- Item → "របស់ជាកម្មវត្ថុ" but Item code → "កូដសន្និធិ", Item name → "ឈ្មោះសន្និធិ".
- Qty on hand → "បរិមាណលើដៃ" but Inventory on hand → "ទំនិញក្នុងដៃ".
- Starting Balances → "សមតុល្យចាប់ផ្ដើម" but New Starting Balance → "ប្រាក់តុល្យចាប់ផ្តើមថ្មី".
- Base Currency → "រូបិយប័ណ្ណរាយការណ៍" ("reporting currency"); Foreign Currencies → "រូបិយវត្ថុបរទេស" uses a different word for currency.
- Last Bank Reconciliation → "ការផ្សំប្រមូលធនាគារចុងក្រោយ": an odd word for reconciliation.

## Burmese

Manager's Burmese translation is broadly broken: many labels are meaningless strings, some are in the legacy Zawgyi encoding, and several carry a stray line break. Only the clearest cases are listed.

Nonsense or garbled
- Investments → "ရွှေ့ဟောင်းများ"; Investment → "ရွှေ့စျေးခြင်း"; Investment Revaluation → "ရွှေ့စျေးနွှဲသည့်ရွှဲ့ပြားချက်"; Realized investment gains (losses) → "ရင်းနှီးမြှုပ်နှောက်ချက်များတွင် ရင်းနှီးကျမှုစွမ်းအား": not Burmese words. Suggested for Investments: "ရင်းနှီးမြှုပ်နှံမှုများ".
- New Investment → "အသစ်ရှိ ရှာဖွေမှု": "new search".
- Forecasts → "အလှူဒါန်းများ": "donations". Forecast → "စီးနင်းကြက်"; New Forecast → "အသစ်ထွက်မြန်းချက်"; Forecast Profit & Loss Statement → "အမှတ်တမ်းနှုန်း အမြတ်နှင့်အမှုန့်အစာရင်း": meaningless. Suggested: "ခန့်မှန်းချက်".
- Extensions → "အပိုးအဆင့်"; Vacuum → "ဗူဂျင်"; New Access Token → "အသစ်ဝင်ရောက်နောက်ဆက်တွဲ"; Reset → "အပ်ဃပေးပါ": meaningless.
- Obsolete Features → "ဟုတ်ကဲ့သို့ အကြွေးချိန်သော အင်္ဂါရပ်များ"; Classic Custom Fields → "ခေတ်မီးသော စိတ်ကြိုက်နှင့် ကွဲပြားချက်များ": meaningless.
- Inventory Cost Correction → "လက်ကျန်ကုန်ကျစရိတ်ဖြည့်ရန်ခေါ်သွားမည်အားလုံး"; Negative inventory clearing → "အနုတ်လက်ကျန်ကုန်စီရင်ခြင်း": garbled.
- Withholding tax payable → "ငွေပေးရန်အတွက် နှိပ်စက်သောအခွန်": "tormenting tax". Withholding Tax Receipts → "ကျန်းမာရမှတ် အခွန် ငွေလက်ခံဖြတ်ပိုင်း": "health score tax". New Withholding Tax Receipt → "အသစ်ဖက်ငြိမ်းအခွန်ငွေလက်ခံဖြတ်ပွဲး": garbled.
- Cash Flow Statement Groups → "ငွေလွှဲပြောင်း သက်စမ်းမီးရေး အဖွဲ့များ"; Cash transaction for cash flow statement purposes → "ငွေသွင်းငွေထုတ် ပြောင်းလဲခြင်းများ ငွေလွှဲချက်စာရင်းအတွက်": garbled.
- Realized Currency Gains and Losses → "ရေလိုင်းဇ်ဒ် ကုံးစီအရေဂိမ်းစ် အန် လော့စ်စ်": the English words spelled out in Burmese letters.
- Settlement amount → "ငွေပေးချေမှု ရငအမ": ends in random letters. Growth → "အ": a single letter. Show balances on cash basis → "ငွေသားစ": cut off after "cash".
- Qty reserved → "ရေတွက်ချက်ထိန်းသိမ်းထားသောပမာဏ"; Qty on order → "အော်ဒါအတွက် အရေအတွက်" ("quantity for the order"); Reorder point → "ပြန်လည်စီမံခန့်ခွဲမှုနေရာ" ("re-management place").
- Also acts as delivery note → "လည်းပင်ပြီးသားပို့စီမံချက်အဖြစ်လည်း ဖော်ပြသည်။": garbled, with a full stop. Also acts as goods receipt → "ထောက်ပံ့ကုန်လက်ခံသည်ဟုလည်း လုပ်ဆောင်ပါသည်".
- Apply Changes → "ကွဲပြားမှုများကို အောင်မြင်အောင်အသုံးပြုပါ။": "use the differences successfully", with a full stop.
- Closed invoice → "ပိတ်ထားသော ဘဏ်င္ပီ"; Coming due → "တော်လွန်စေရန် လာမယ်"; Days overdue → "ရက်ကျန်ကွဲ"; Request for quotation → "လျှောက်လွှာအတွက် ကုန်ကျစရိတ်" ("cost for the application").
- Division Exception Report → "ဥပဒေအခြားလုပ်ငန်းစဉ် အစီရင်ခံစာ"; Subgroup of → "အုပ်စုခွဲခြားခြင်းအနှစ်သက်ရာ"; Lock accounting periods → "စာရင်းကိုင်စာတိုက်ကာလများကို့လော့ချပါ": garbled.
- Obscure mode is on. Financial figures are concealed. → "အဖောက်ဝန်းပြင်အဆင့်ရှိပါတယ်။ ငွေစာရင်းအရာရှိ နံပါတ်များကို လျှို့ဝှက်ထားသည်။": the second sentence says "accounts officer numbers are kept secret".
- Enforce multi-factor authentication → "များစွာဖက်တာအတည်ပြုခြင်းကို အသုံးပြုပါ"; Exclude from copying or cloning → "ကူးယူခြင်း သို့မဟုတ် ကလုနယ် ချင်းကင်းလွတ်ရန် မပါဝင်ပါ"; Do not verify TLS certificate → "TLS သက်မှတ်ကို စိစစ်မပြုပါနှင့်": garbled or misspelt.
- Footers → "စာမျက်နှာခွောက်ချက်များ"; New Footer → "အသစ်ဖတ်တာ"; New Customer Portal → "လူသစ်ဖွဲ့စည်းသူ့ ပေါက်တယ်"; New Custom Report → "အသစ်ဖန်တီးထားသော စိစစ်ရပ်စဉ် အစီရင်ခံစာ": garbled.
- Uncategorized Receipts → "မကဏ္ဍစီစစ်သော ငွေလက်ခံဖြတ်ပိုင်း"; Uncategorized Payments → "မကွေးစီထားသော ငွေပေးချေမှုများ": two different non-words for "uncategorized".

Likely wrong
- Credit Note(s) → "ငွေကြိုတင်လက်ခံလွှာ" / "ငွေကြိုတင်လက်ခံလွှာများ": "advance receipt slip". Debit Note(s) → "ငွေကြိုသွင်းလွှာ" / "ငွေကြိုသွင်းလွှာများ": "advance deposit slip". Custom credit note title → "စိတ်ကြိုက် အကြွေးဝယ် နိုးတော်စာ ခေါင်းစဉ်": a third, garbled wording. Suggested: "ခရက်ဒစ်နုတ်" / "ဒက်ဘစ်နုတ်".
- Equity → "ပိုင်ဆိုင်မှု": the singular of Assets → "ပိုင်ဆိုင်မှုများ", so the accounting equation reads "assets = liabilities + asset". Suggested: "ပိုင်ရှင်အရင်းအနှီး".
- Opening balance → "စာရင်းပိတ် လက်ကျန်": "closing balance", identical to Closing balance.
- Tabs → "လုပ်ဆောင်ချက်များ": "functions". Add → "ပေါင်းမည်": "sum up". Backup → "သိမ်းဆည်းမည်": "save". Exactly → "တကယ့်ကို": "really".
- Restore Business → "စီးပွားရေးလုပ်ငန်းကို ပြန်လည်ထူထောင်ပါ။": "re-establish the business", with a full stop.
- Cash Flow Statement → "ငွေလွှဲပြောင်းခြင်း အစီရင်ခံစာ": "money transfer report". Suggested: "ငွေသားစီးဆင်းမှုရှင်းတမ်း".
- Operating activities → "စီမံခန့်ခွဲမှုလုပ်ငန်းများ" ("management activities"); Financing activities → "ငွေစျေးဝယ်လုပ်ငန်းများ" ("shopping activities"); Indirect method → "တိုးတက်မှု နည်းလမ်း" ("growth method").
- Accrual basis → "အချိန်စီးဆင်းမှုကို အခြေခံပါ": "base it on the flow of time", an imperative. Cash basis → "ငွေသားစီးဆင်းမှုကို အခြေခံပါ": "base it on cash flow".
- Withholding tax receivable → "ပေးဆောင်ထားပြီး ပင်ရင်းမှနုတ်ယူပေးသွင်းသည့်အခွန်": "withholding tax already paid", not receivable.
- Invoice Status → "ဘဏ်စာရင်းအခြေအနေ": "bank account status". Order Amount → "အမိန့်ပမာဏ": "command amount". Balance due → "ကျန်ငွေ ကန့်သတ်": "balance limit".
- Partially Invoiced → "တစ်စုံတစ်ခုလုံးမဟုတ်ပဲ ငွေတောင်းပန်ထုတ်ပေးသော": contains "apologise". Custom sales invoice title → "စိတ်ကြိုက် ရောင်းချခွင့်လွှာ ခေါင်းစဉ်": "sales licence".
- Out of balance → "အချိန်အခြား": "other time". Manual (valuation) → "လက်လှမ်း": "reach".
- Amounts are tax exclusive → "ငွေပမာဏများသည် အခွန်ပြတ်သောကြောင့်ဖြစ်သည်": "because the amounts are cut off from tax". Consideration received → "လက်ခံရရှိပြီးဟု ထည့်သွင်းစဉ်းစားမှု": "consideration" in the sense of thinking something over.
- Batch Operations → "အုပ်စု စစ်ဆင်ရေးများ": "military operations".
- Every year → "တစ်နှစ်တည်း": "only one year". Every month → "တစ်လစဉ်တင်". Any amount → "အရေအတွက်မဆို": "any quantity". On a later date → "နောက်ထပ်နေ့တွင်": "on another day".
- Pass-through (100%) → "ကျော်လွှားခြင်း (၁၀၀%)": "overcoming", and Burmese digits.
- Show item images → "ပစ္စည်းအမှတ်တံဆိပ်များကိုပြပါ": "show item logos".
- Taxable Sales per Customer → "ဝယ်သူ/ဖောက်သည်အလိုက် အရောင်းခွန်များ"; Taxable Purchases per Supplier → "ရောင်းသူ/ကုန်ပေးသွင်းသူအလိုက် အဝယ်ခွန်များ": "sales taxes" / "purchase taxes", not taxable sales and purchases.
- Inventory Write-off → "ကုန်စာရင်းညှိနှိုင်းမှု"; Write-off → "စာရင်းညှိနှိုင်းမှု"; Written-off → "စာရင်းညှိနှိုင်းမှု ရေးသွင်းပြီး": "adjustment", not write-off. Suggested: "စာရင်းမှ ပယ်ဖျက်ခြင်း".
- Email (field) → "အီးမေးလ်ပို့မည်": "send email". Pending → "စာရင်းမရှင်းရသေးပါ": "account not yet settled", wrong as a delivery status. Undo → "မပြုလုပ်တော့ပါ": "will not do it any more".
- Protocol → "အစီအစဉ်အတိုင်းကျင့်ဆောင်ခြင်း" ("acting according to the programme"); Subject → "အကြောင်းရင်း" ("cause").
- Unit cost → "ယူနစ်ကျပ်နှုန်း": names the kyat, a currency. Fixed total → "အပြည့်အစုံ တန်ဖိုး": "complete value".
- Suspense → "ဆိုင်းငံ့ပါ"; Chart of Accounts → "စာရင်းခေါင်းစဉ်များ စီစဉ်ပါ"; Journal Entry → "ဂျာနယ်စာရင်း သွင်းပါ"; New Account → "ခေါင်းစဉ် အသစ်ပေးပါ": imperatives ("suspend", "arrange the accounts", "enter a journal") used as names.
- Rounding → "နီးစပ်ရာယူမည်"; Rounding expense → "စရိတ်ကို နီးစပ်ရာယူမည်": "will round the expense", not an account name.

Typos and corrupted strings
- Zawgyi encoding instead of Unicode: Realized Gain → "အရင်းအျမစ္ အေကာင္းမြန္မွု"; Qty to order → "အမ်ိဳးအစားမ်ား ေဘာင္ခ််းရန္"; the ending of New Inventory Unit Cost → "အထည်အသစ်အရေအတွက်ကုန်ကျစရိတ္". The wording is wrong as well.
- Trailing line break, and garbled: Qty available → "အတန်းအားရရှိနိုင်"; Automatic reference → "အော်တိုမက်တစ်ခုံးကို ကိုးကား"; Repeat → "ထပ်မံပြန်"; Round decimals → "ဒသမ အနည်းငယ်ကို ခန့်ညှိ"; New Receipt Rule → "အသစ်ရှင်းလင်းချက်စာရင်း စနစ်".
- Customer Portal → "ဖောက်သည် ပိုတယ်" (reads "has more customers") but Customer Portals → "ဖောက်သည် ပေါ့တလ်များ".
- New Investment Market Price → "နောက်ဆုံးရင်းနှီးမြှပ်နှံမှုစျေးနှုန်း": misspelt (မြှပ်), and says "latest", not "new".
- Motor vehicle expenses → "မော်တော်ယာဥ် စရိတ်များ": the letter ဥ where ဉ် is needed.
- Fixed assets, at cost → "ပုံသေပိုင်ပစ္စည်းများ ၏တန်ဖိုး": stray space before the particle.
- Can have pending transactions → "အဆိုပါ ငွေသွင်းငွေထုတ်စာရင်းများ ဆိုင်းငံ့ထားနိုင်သည်": stray leading "အဆိုပါ" ("the said").
- Copy to clipboard → "Clipboard သို့ကူးယူမည်": Latin word left in.

Two English terms, one Burmese word
- Clone and Copy to → both "ကူးယူမည်".
- Depreciation and Amortization → both "တန်ဖိုးလျော့"; Depreciation Entries and Amortization Entries → both "တန်ဖိုးလျှော့ချမှုများ"; Depreciation rate and Amortization rate → both "တန်ဖိုးလျော့နှုန်း"; both Calculation Worksheets → "တန်ဖိုးလျော့ တွက်ချက်မှု ပုံစံ".
- Where and Status → both "အခြေအနေ". Symbol and Code → both "အမှတ်အသား". From and By → both "မှ".
- User and Username → both "အသုံးပြုသူ". Currency and Currencies → both "ငွေကြေး".

Inconsistent
- Division → "ဦးစီးဌာန" ("government department"); Divisions → "အပိုင်းအခြား"; New Division → "အသစ်ခွဲခြားခြင်း"; Interdivisional loan → "အပိုင်းအခြား ချေးငွေ".
- Tax Code → "အခွန်သတ်မှတ်ချက်" but Tax Codes → "အခွန်အမှတ်အသားများ".
- Line → "စာကြောင်း" but Lines → "လိုင်းများ", Line number → "လိုင်း နံပါတ်". Project → "ပရိုဂျက်" but New Project → "ပရောဂျက်အသစ်".
- Deduction → "ဖြတ်တောက်ငွေ" but Deductions → "နှုတ်ချက်များ". Contribution → "ထည့်ဝင်မှု" but Contributions → "ထောက်ပံ့မှုများ".
- Account → "စာရင်းခေါင်းစဉ်"; Expense account → "အသုံးစရိတ်စာရင်း"; Accounts → "အကောင့်များ"; Balance Sheet Accounts → "ဘယ်လန်ရှီတ်အကောင့်များ"; New Bank or Cash Account → "ဘဏ်အသစ်သို့မဟုတ် ငွေသား အကောင့်".
- Liabilities → "ပေးစရာများ" but Liability account → "ပေးရန်တာဝန်စာရင်း".
- Journal Entry → "ဂျာနယ်စာရင်း သွင်းပါ" but Journal Entries → "ဂျာနယ်စာရင်းသွင်းခြင်းများ".
- Invoice → "ပြေစာ" (in everyday use a receipt) but Invoice Amount → "ငွေတောင်းခံစာပမာဏ". Sales Invoice → "အရောင်းပြေစာ" but Sales Invoices → "အရောင်း ပြေစာများ" (spacing).
- Unit cost → "ယူနစ်ကျပ်နှုန်း" but Inventory Unit Costs → "စာရင်းဇယားယူနစ်ကုန်ကျစရိတ်".
- Recurring Transactions → "ပြန်လည်ဖြစ်ပေါ်သော ငွေသွင်းငွေထုတ်" but Transaction → "စာရင်းလုပ်ဆောင်ချက်".
- Advanced Queries → "အဆင့်မြင့် မေးခွန်းများ" ("advanced questions") but New Advanced Query → "အသစ်အဆင့်မြင့် စုံစမ်းမှု".
- Receipt Rules → "ငွေလက်ခံရရှိသည့် စည်းမျဉ်းများ"; Receipt Rule → "ငွေလက်ခံစနစ်ရုံးစည်းမျဉ်း"; New Payment Rule → "အသစ်ငွေပေးချေမှုစည်းကမ်း".
- Bank Reconciliation → "ဘဏ်စာရင်းကိုက်ညှိမှု" but Last Bank Reconciliation → "နောက်ဆုံးဘဏ်ညှိနှိုင်းမှု".
- Disposed → "ထုခွဲရောင်းချပြီး" ("sold off") but Date of disposal → "ဖျက်သိမ်းရက်စွဲ" ("date of abolition").
- Market price → "စျေးကွက်စျေး" but Market value → "ဈေးကွက်တန်ဖိုး": two spellings of the same word.
- Paid by → "ပေးသွင်းသူ"; Payer → "ငွေပေးသူ"; Expense Claim Payers → "အသုံးစရိတ်ပေးချေသူများ".
- Customer → "ဝယ်သူ/ဖောက်သည်"; Supplier → "ရောင်းသူ/ကုန်ပေးသွင်းသူ"; Payslip → "လုပ်ခ/လစာဖြတ်ပိုင်း": two words joined by a slash in one label.

No translation
- `Desktop Edition`, `Cloud Edition` (Server Edition → "ဆာဗာထုတ်ဝေမှု").

## Somali

Manager's Somali translation is broadly broken: a large share of the labels are unrelated words rather than weak wording, so this list is long and still only covers what the guide translators ran into.

Likely wrong
- Debit / Credit → "Midig Ka Dheelli Tirma" / "Bidix Ka Dheelli Tirma": "balanced from the right" / "from the left"; the sides are reversed and these are not accounting terms. Suggested: "Debit" / "Kredit".
- Fixed Assets → "Hanti la'aan ah": "without assets". Fixed assets, at cost → "Hantidhawrka joogtada ah, ku qiimaynta": "hantidhawr" is an audit. Suggested: "Hanti joogto ah".
- Purchases → "Iibka": "the sale" (Sales → "Iibinta"). Purchase Order → "Amarka iibinta": "sales order". Suggested: "Iibsasho", "Amar iibsasho".
- Transactions → "Turjumid" ("translation", with a trailing space); Transaction → "Heshiis" ("agreement"); Tax Transactions → "Ganacsiga Cashuuraha" ("tax business"). Suggested: "Dhaqdhaqaaq".
- Role → "Doolarka" ("the dollar"); Port → "Deked" (a sea port); Import Business → "Dekeda Ganacsi" ("business harbour"); Business Name → "Magaalada Ganacsiga" ("city of the business").
- Rename → "Magacaabi" ("appoint"); Impersonate → "Dhegayso si" ("listen as"); Full access → "Heluug Helitaan" (not meaningful); Reset → "Bilaabay" ("started").
- Cash Flow Statement → "Warkan Casharaha Cashuurta" ("this news of tax lessons"); Statement of Changes in Equity → "Warbixinta Isbadallada Awooda" ("report of changes in power"); Financial Statements → "Habka Maaliyadda" ("the finance system").
- Accrual basis → "Aan Ku Salaysnayn Lacag Naqdiya": "not cash based". Show balances on cash basis → "Muuji xisaabaadka iyadoo loo marayo lacag cashuur": ends in "tax money".
- Intangible assets - amortization → "Hantida la taaban karo - qiyaasinta": says "tangible". Intangible assets, at cost → "Hantida la'aanta ah, ku raaxaysigooda": "enjoying them". Total cost → "Dhimasho guud": "total death".
- Depreciation → "Bixinkar" (not a word, plus a trailing line break); Depreciation Entries → "Dhanka Deggiyada"; Accumulated depreciation → "Dhacdooyinka soo ururinta" ("collected events"); Depreciation rate → "Kiishka jabanqaadka". Suggested: "Qiimo-dhac".
- Amortization → "Kala-jabka" ("breaking apart"); Amortization rate → "Qiimaha qaansheegashada" (built on the word for invoice), yet Accumulated amortization → "Amortization la ururay".
- Acquisition cost → "Dhanka xoolaha la soo iibsaday" (mentions livestock); Market price → "Hargaha suuqa" ("market hides"); Average cost → "Dhanka dhexe ee kharashka" ("the middle side of the cost").
- Drawings → "Dhacdooyinka" ("events"); Deductions → "Madbacadaha" ("printing presses"); Contributions → "Gargaarka" ("aid"); Gross pay → "Muuqaal lacag ah" ("a money appearance").
- Rate → "Kiish" ("bag"); Tax rate → "Kiishka canshuurta"; Multiple rates → "Kuwo badan kiimiko" ("chemicals"); Custom % → "Cusub %" ("new"); Every → "Qof" ("person").
- Reverse charged → "Shuban la soo noqday" ("shuban" is diarrhoea); Pass-through (100%) → "Mareegga (100%)" ("the website").
- Column → "Timir" (dates, the fruit); Status → "Xogta" ("the data"); Active → "Faal" ("fortune-telling"); Enabled → "Lagu soo xiray" ("locked up"); Valid for → "Waa sax ah" ("is correct"); Content → "Muuqaal" ("appearance"); Alias → "Lakab" ("layer"); By → "Iyo" ("and").
- Custom title → "Cinwaanka Caadiga ah": "ordinary title", the opposite. Custom theme → "Tayada Gaarka ah" ("special quality"); Footers → "Lugaha Bogga" ("legs of the page"); Form Defaults → "Foomka Dib-u-eegis" ("form review").
- Late Payment Fees → "Lacagta Dhaqaajinta Hantiyeedka"; Late payment fees → "Bixinta bixinta dabacsan"; New Late Payment Fee → "Cusub Bixinta Lacagta Dib-u-heshiisiinta": three unrelated renderings, none meaning a late fee.
- Credit Note → "Wargelinta Deyn" ("debt notice"); Credit Notes → "Foojarka soo celinta" ("return voucher"); New Credit Note → "Codsiga Crediidka Cusub" ("new credit request"); Debit Note → "Xisaab gelinta Qeybta"; Debit Notes → "Deynta Qoraallada". Suggested: "Ogeysiis kredit" / "Ogeysiis debit".
- Delivery Note → "Wargidka Gaarka ah" ("the special ..."); New Delivery Note → "Faa'iido Cusub oo Gaar Ah" ("new special profit"); Delivery address → "Cinwaanka gaarka ah" ("special address"); Delivered → "Gaanacsiyey". Yet Also acts as delivery note uses "qoraal-dhiibis", which is fine.
- Goods Receipt → "Qaansheegta Alaabada": "goods invoice".
- Sales Quote → "Iib dhac" (plus a trailing line break); New Sales Quote → "Heshiis cusub iibka" ("new sale agreement"); Purchase Quotes → "Hooseeyada Iibsiga". Suggested: "Qiimayn iib", "Qiimayn iibsasho".
- New Recurring Sales Invoice → "Faa'iido Cusub oo Soo Laabta ah ee Iibka": "profit", not invoice. Recurring Transactions → "Halbeegga Ganacsiyada" ("the measure of businesses").
- Receipts → "Qaansooyinka" (not the word for receipts); New Receipt → "Warqad Cusub" ("new letter"); Uncategorized Receipts → "Qaboojiyayaasha aan la qeybsanayn" ("refrigerators"); Uncategorized Payments → "Bixiyayaaasha aan la qaybsan" ("payers", misspelt). Suggested: "Rasiid".
- Paid from → "Warqada Lacag Bixinta" ("payment slip"); Received in → "Helay in" (half English).
- Inter Account Transfers → "Hoos-u-ekeysiga Xisaabaha"; Bank Reconciliations → "Isu soo dhawaanshaha Bangiga" ("bringing the bank closer"); Statement balance → "Baaqan Xisaabta"; Pending deposits → "Kaydka soo socda" ("incoming stock").
- Closing balance as per balance sheet → "Xisaabta ku dambeysa sida qarsiga xisaabta"; Closing balance as per bank statement → "Xisaab xidhka xiriirka bangiga ee ku xiran"; Adjusted closing balance as per bank statement → "Xisaabiye laab xidhan oo la waafajiyay warbixinta bangiga": all three garbled.
- Inventory - sales → "Xogta - iibka" ("data"); Inventory - cost → "Qalabka - Qiimaha" ("equipment"); Inventory Write-offs → "Qalabka Lagu Khasbay" ("forced equipment"); Inventory Kits → "Dhibcooyinkii Alaabtada" ("points"); Non-inventory Items → "Awoodda Ma-jiraan".
- Qty to be available → "Miisaaniyadda la heli karo" ("available budget"); Reorder point → "Dib u dalacidda Dhabta"; Item name → "Mingitaanka Sheyga"; Bill of materials → "Xisaabta alaabada" ("goods account").
- Advanced Query → "Weerarada Hore" ("attacks"); Groups to collapse → "Kooxooyinka la burburiyo" ("groups to destroy"); Add comparative column → "Ku dar tirakoob tirakoob" ("add statistics statistics"); New Report → "Warka Cusub" ("the new news").
- Employee Summary → "Doodda Shaqaale" ("employee debate"); Taxable Purchases per Supplier → "Iibka Canshuurta Leh Ee Ku Xeeran Shaqaalaha" ("sales ... employees"); Expense Claim Payers → "Bixiyeyaasha Dacwada Kharashaadka" ("dacwad" is a lawsuit).
- Checkbox Custom Fields → "Kutubada Isgaarsiinta ee Tilmaamaha" ("communication books"); Number Custom Fields → "Tirada Gobollada Gaarka ah" ("number of special regions"); Image Custom Fields → "Meydadka Gaarka ah ee Sawirka" ("corpses").
- Coming due → "Soo dhawaysay" ("welcomed"); Days overdue → "Maalmaha la qaatay" ("days taken"); Balance due → "Dheelli Tirid Xiligeedi La joogo".
- Uninvoiced → "Lama iibin" ("not sold"); Invoiced → "Laga bixiyay"; Written-off → "La qoray" ("written"); Cancelled → "La xiray" ("closed").
- Withholding tax → "Canshuurta la joogo"; Withholding tax payable → "Canshuur la qaban karo" and Withholding tax receivable → "Canshuur la qaadan karo": nearly the same; Tax payable → "Canshuur la bixi karo" ("tax that can be paid").
- Billable Expenses → "Dakhliga la billed gareeyo" ("income", half English); Billable expenses → "Lixinta lahayn kharaashka" (garbled).
- Rounding → "Dugsiyeynta" ("schooling"); Rounding expense → "Dakhliga soo saarista" ("income"); Exchange rate → "Qaadashada lacagta" ("taking of money"); Hourly rate → "Saacadaha qiyaasta".
- Chart of Accounts → "Tirooyinka Koonto Xisaabeedyada" ("numbers of accounts"); Tabs → "Diiwaanno" ("registers"); Code → "Furaha" ("the key"); Folders → "Faylasha" ("the files"); Import → "Soo dejiso" (the word for download).

Two English terms, one Somali word
- History and Date → both "Taariikh".
- Payment and Withdrawal → both "Bixinta".
- Sales Invoices and Invoice → both "Qaansheegad".
- Earnings and Income → both "Dakhliga".
- Cancelled → "La xiray" and Lock Date → "Taariikhda La Xiray" use the same word.

Inconsistent
- Account: Account → "Xisaab", Capital Accounts → "Hesabada Hanti", Control Accounts → "Hesabada Kontrolka", Control account → "Koontaroolka Hisaabinta", Special Account → "Koonto Gaar Ah". Capital Account → "Xisaabta Ra'si" does not match its own plural.
- Invoice → "Qaansheegad" but Invoice number → "Numbarka  Qaansheegta" and Invoice Amount → "Lacagta Foomka" ("form amount").
- Journal Entry → "Diiwaan Galin Joornaal"; New Journal Entry → "Diiwaan-Galin Joornal Cusub"; Journal Entries → "Isku Dheelli Tirka Koonto Xisaabeedyada".
- Customer → "Iibsade" but Customers → "Macaamiisha". Supplier → "Iibiye" but Suppliers → "Laga Soo Iibsadeyaal". Business → "Ganacsi" but Businesses → "Shirkadaha".
- Billable time → "Waqtiga la bixin karo" but Billable Time → "Waqtiga La Xisaabin Karo".
- Email → "Iimaylka", Emails → "Iimeylada", and "Emailka" inside Email Templates.
- Tax is spelt both "canshuur" (Tax rate) and "cashuur" (Tax Transactions). Theme → "Mowduuc" but Custom theme → "Tayada Gaarka ah".

Typos and corrupted strings
- English text and "=" left in the value: Email Templates → "Email Templates = Qalabka Emailka"; Test email settings → "Test email settings = Isku baaro dejinta emailka".
- Trailing line break: Capital Accounts, Capital Account, Sales Quote, Depreciation, Custom sales invoice title, Inventory Quantity Summary.
- Trailing space: Account → "Xisaab ", Total → "Wadarta ", Order number → "Numbarka Dalabka ", Transactions.
- Double space: Profit and Loss Statement → "Bayaanka Faa’iidada Iyo  Khasaaraha" (also a curly apostrophe), Invoice number → "Numbarka  Qaansheegta", Aged Payables → "Da'da Deynta Lagugu  Leeyahay".
- Trailing full stop on a label: Revised profit → "Faa'iido la beddelay."; Also acts as delivery note → "Sidoo kale waxay u shaqeysaa sidii qoraal-dhiibis."
- Inactive → "Aaan shaqayn" (Aan); Exchange Rates → "Kiimaha Sarifka" (Qiimaha); Unit Name → "Magaabada Unitka" (Magaca); Inventory on hand → "alaabada La Hayo" (lower-case start); Wages & salaries → "Mushaharo & mushaharadyada" (the same word twice).

No translation
- New Payslip Item → "Cusub Payslip Item": half English.
- Net, Manual, SMTP server, Cloud Edition: shown in English.

## Kurdish

Manager's Kurdish is Sorani in Arabic script. Most labels are usable, but a few are garbled beyond recognition.

Garbled strings
- Negative inventory clearing → "پاکسازی نرخەی نەوتی": reads roughly as "clearing of the oil price". Nothing about inventory or negative.
- Still negative → "ئاژەڵی پەژنەکراوە"; Became negative → "بەفیردەبوبا منفی": neither is meaningful Kurdish.
- Permanently Delete → "لابەد کەشفینەوە": not meaningful Kurdish.
- For security reasons, a business can be permanently deleted only if it was removed more than 30 days ago. → "بۆ هۆکارە دەزگاوبەربووانە، ئیشکراوەیەک دەتوانرێت تەمەنی هاوسەردا هەڵبگیرێت تەنها ئەگەر لە ماوەی 30 ڕۆژ پێشووتر هەڵبگیرابێت.": garbled; does not say "security", "business" or "permanently deleted".
- Delivered → "گه یه ێدرا": broken word with spaces inside and non-Kurdish letter forms. Should be "گەیەندرا".

Likely wrong
- Assets → "سەرمایەکان": means "capital". Should be "داراییەکان". Same word in Fixed Assets → "سەرمایە جێگیرەکان" and Intangible Assets → "سەرمایەی نابەرجەستە", and it reads like Capital Accounts.
- Debit / Credit → "پێدراو" / "پێدەر": "given" / "giver", one letter apart. The usual words are "مەدین" / "دائین" or "قەرزدار" / "قەرزدەر".
- Valuation method → "پێویستی بە هەڵسەنگاندنە": "needs valuation".
- Book value → "نرخی کاتی کڕین": "price at the time of purchase", which is cost. Suggested: "بەهای دەفتەری".
- Accrual basis → "بنچینەی کۆکردنەوە": "basis of collecting". Suggested: "بنەمای شایستەیی".
- Financial Statements → "لێدوانی دارایی": "financial speech". Suggested: "دەرخستە داراییەکان".
- Statement of Changes in Equity → "دەرخستەی گۆڕانکاییەکان لە بەهای موڵک": "property value" instead of equity (Equity alone → "مایە"), and "گۆڕانکاییەکان" is misspelt.
- Earnings (payslip) → "قازانجەکان": "profits".
- Withholding Tax Receipts → "پسووڵەکانی هەڵگرتنەوەی کاش": "cash withdrawal receipts". Withholding tax payable → "باجی هەڵگیراوە لەبری کارمەند": adds "on behalf of the employee".
- Request for quotation → "داواکاری بۆ بەپسووڵەکردن": "request for invoicing".
- Late Payment Fees → "باجی دواکەوتنی پارەدان": calls the fee a "tax".
- Discrepancy → "جیاکاری": "discrimination". Same word in Division Exception Report → "ڕاپۆرتی جیاکاری بەش".
- Alias → "ناوی بەکارهێنەر": "user name".
- Cleared → "پوختەکراو"; Cleared balance → "بڕی پوختەکراو": "summarised".
- From → "لەلایەن": "by" (an agent), wrong for a date range or an inventory location. Should be "لە".
- Add → "کۆ": "sum".
- Remove Business → "سڕینەوەی بازرگانی": "delete business", the same verb as Delete.
- Recurring Sales Order → "ڕاسپاردەی کڕینی دووبارەبوو": says purchase order.
- Enforce multi-factor authentication → "ڕەسەنایەتی فرە فاکتەری جێبەجێ بکە": "authenticity" instead of authentication.
- Multiple rates → "باجی فرەجۆر" ("various tax"); Revised profit → "قازانجی پێداچوونەوە" ("profit of review"); Obsolete Features → "تایبەتمەندی ناپێویست" ("unnecessary feature").
- Customize → "گۆڕانکاری" ("change"); Extensions → "پەرەپێدانەکان" ("developments"); Manual → "دەستکرد" ("handmade").
- Description → "تێبینی": "note", the same word as in Delivery Note → "تێبینی گەیاندن".
- Customer Statements → "مامەڵەکانی کڕیار" ("customer transactions"); Billing address → "ناونیشانی کڕیار" ("customer address").
- Valid for → "بڕوا پێکراوە تا": "trusted until", but the field is a number of days. Coming due → "لە کاتی خۆیدا دێت": "comes in its own time".
- Available credit → "قەرزی هەبوو" ("existing debt"); Consideration received → "قەرەبووی وەرگیراوی کاش" ("cash compensation received").
- First in, first out → "فرۆشتنی کۆنترین": "selling the oldest".
- Qty reserved → " بڕی پاشەکەوتکراو": "saved quantity", and the string starts with a space.
- Credit Note / Debit Note → "گێڕانەوە لە فرۆش" / "گێڕانەوە لە کڕین": "گێڕانەوە" is "narrating"; returning is "گەڕاندنەوە", and neither reads as a document name.
- Balance Sheet → "میزانییەی گشتی - لیستی هەژمارەکان": carries an explanatory tail, "list of accounts".

Sentences used as names
- Tax payable → "باج پێویستە بدرێت": "tax must be paid".
- Qty owned → "ئەو بڕەی کە ئێمە خاوەنین": "the quantity that we own".
- Expense Claim Payers → "ئەو کەسانەی خەرجیمان بۆ دەدەن": "the people who pay expenses for us".
- Employee clearing account → "ڕێککردنەوەی هەژماری فەرمانبەر": an action, "adjusting the employee account".
- Restore Business → "کارووبارەکەت بگەڕێنەوە": informal singular, and another word for business than "بازرگانی".
- Pending deposits → "پارەی هەڵپەسێردراوەکان لە هەژماری بانک": "money of the pending ones in the bank account".
- Show balances for specified period → "دەرخستنی باڵانسەکان بۆ لە ماوەی دیاریکراو": two prepositions in a row, ungrammatical.

Two English terms, one Kurdish word
- Paid by and Paid from → both "پارەی دراوە لەلایەن" ("paid by"; wrong for the bank account).
- Clone and Copy to clipboard → both "لەبەرگرتنەوە".
- Aged Receivables and Aged Payables → both "قەرزە کۆنەکان" ("old debts").
- Qty on hand → "بڕی بەردەست" and Qty available → "بڕی بەردەستە": one letter apart.
- Balance and Total → both "کۆی گشتی". Statement and Quote → both "دەرخستە".
- Net (due date option) and Summary → both "پوختە". Write-off and Delete → both "سڕینەوە".
- Inventory Item and Inventory Items → both "کاڵاکانی کۆگا" (plural).

Inconsistent
- Account → "ئەژمار", but most compounds use "هەژمار" (Control account, Liability account).
- Control account → "هەژماری جڵەوگیر" but Control Accounts → "هەژمارەکانی چاودێریکردن".
- Employee → "کارمەند" but Employees → "فەرمانبەرەکان". User → "بەکارهێنەر" but Users → "بەکاربەران".
- Liabilities → "داواکراوەکان" but Liability account → "هەژماری بەرپرسیارێتی".
- Sales Order → "ڕاسپاردەی فرۆش", Sales Orders → "ڕاسپاردەی فرۆشتن", Order number → "ژمارەی داواکاری".
- Inventory kit → "گورزەکاڵا" but Inventory Kits → "کۆکراوەی چەند کاڵایەکی کۆگا".
- Receipt → "پسووڵەی وەرگرتن" but Receipts → "پسووڵەی وەرگرتنی پارە".
- Deduction → "کەمکردنەوە" but Deductions → "لێدەرکردنەکان". Contribution → "بەشداریکردن" but Contributions → "بەشداریەکان".
- Expense Claim → "داوای خەرجیکردن", Expense claims (account) → "داوا خەرجکردن", New Expense Claim → "داوای خەرجکردن نوێ".
- Sales Quote → "دەرخستەی فرۆشتن" but Purchase Quote → "نیازسازی کڕین".
- Depreciation → "داخوران" but Amortization → "لەناوچوونی سەرماییەی نابەرجەستە", while Intangible assets, accumulated amortization uses "تیاچوون".

Typos and corrupted strings
- Chart of Accounts → "ھێڵکاری هەژمارە ژمێریارییەکان": first letter is the Arabic "ھ" (U+06BE), not the Kurdish "ه".
- Image Custom Fields → "خانەكانی وێنەی تایبەتی": Arabic "ك" instead of "ک".
- Exclude from copying or cloning → "له کۆپی‌کردن یان کلۆنه‌کردن ده‌ربڕه‌": Persian-style spelling with zero-width non-joiners; "ده‌ربڕه‌" means "express".
- Journal Entries → "قەیدە ژمێریاییەکان" (for "ژمێریارییەکان").
- Bank Reconciliation → "بەراودکاری بانک"; Tax Reconciliation → "بەراورکاری هەژماری باج" (both for "بەراوردکاری").
- Form Defaults → "ڕێکستنە ئامادەکراوەکانی فۆڕمەکان" (for "ڕێکخستنە"). Rounding expense → "تێچووی نزیکردنەوەکان" (for "نزیککردنەوەکان").
- Non-inventory Items → "برگەکانی دەرەوەیی کۆگا"; Payslip Items → "برگەکانی پسووڵە": "برگە" for "بڕگە", and the second does not say "pay".
- Invoice number → "ژمارە پسوولە"; Invoice Status → "دۆخی پسوولە" (for "پسووڵە").
- Administrator → "بەڕێوبەر" (for "بەڕێوەبەر"); Password → "تێپەڕوشە" (for "تێپەڕەوشە"); Restricted user → "بەکارهێنەری سنووردارکارو" (for "سنووردارکراو").
- Access Tokens → "تۆکەنەکانی دەستپێگەیشت": last word cut short (for "دەستپێگەیشتن").
- New Special Account → "زیادکردنی هەژماری تایبەتی نەوێ" (for "نوێ"). Apply Changes → "بگۆڕانەکان جێبەجێ بکە" (stray "ب").
- Gross pay → "کۆی موچە"; Net pay → "پوختەی موچە" (for "مووچە"). Unbalanced → "هاوسەنگ نیە" (for "نییە").
- Show custom field on printed documents → "پیشاندنی خانەی دروستکراو لە کاتی پرنتکردن دا" (for "پیشاندانی").
- New Production Order → "فەرمانی بەرهەمهێنان نوێ": missing linking "ی" before "نوێ"; same in New Expense Claim.
- Intangible assets, accumulated amortization → "سەرمایە نابەرجەستەکان, کۆکراوەی تیاچوونەکان": Latin comma instead of "،".
- Pass-through (100%) → "باجی ڕۆشتوو (١٠٠%)"; Zero (0%) → "سفر (٠%)": Arabic-Indic digits, Western digits elsewhere.
- For the period from {0} to {1} → "لە بەرواری {0} بۆ {1}": invisible left-to-right marks (U+200E) around both placeholders.
- Update → "نوێ کردنەوە": written with a space; "نوێکردنەوە" in other labels.

## Pashto

Manager's Pashto translation is broadly broken: a large share of the labels are meaningless, say something else, or are in Urdu or Persian, so this list is longer than usual and still only covers labels the guides use.

Likely wrong
- Invoice → "رسید"; Sales Invoice(s) → "د خرڅلاو رسید" / "د خرڅلاو رسیدونه"; Purchase Invoice(s) → "د خریدارۍ رسید" / "خریدارۍ رسیدونه": "رسید" means "receipt", and New Receipt → "نوی رسید" uses the same word. Suggested: "انوایس", "د پلور انوایس", "د پېرود انوایس".
- Receipt → "د قبولو وسیله" ("means of accepting"); Receipts → "داخلېدنې" ("entries"); New Receipt → "نوی رسید": three different words. Suggested: "ترلاسی".
- Payment → "ادائیږی"; Payments → "ادائیږي"; Overpaid → "اضافي ادائيږي": verb forms ("is paid"), not nouns. New Payment → "نوی تادیه" is fine. Suggested: "تادیه" / "تادیې".
- Do not verify TLS certificate → "TLS تصدیق نامه تصدیق مې وکړئ": says the opposite ("verify").
- Reset → "Reset in Pashto is بيا برابرول": translator chatter left in the string. Should be "بيا برابرول" alone.
- Support → "پشتونخوا": a region name.
- Undo → "پښتو ورګرځول" ("turn into Pashto"); Reverse charged → "پښتو چارج شوی" ("Pashto charged"); Aged Payables → "د پښتو غونډې" ("Pashto meetings").
- Attachments → "لاسليکونه": "signatures". New Attachment → "نوې لګښتلیک": not a word for an attachment. Suggested: "ضمیمه".
- New Purchase Invoice → "نوې خرڅلاوی رسید": "new sales receipt".
- Purchase Quote → "د خرڅلاو وړاندې": says sales, not purchase.
- New Goods Receipt → "نوی مالیاتو نوټ": "new tax note".
- Also acts as goods receipt → "هم د تحویلۍ په توګه عمل کوي": says "delivery", like Also acts as delivery note → "همدارنګه د تحويلۍ نوت په توګه عمل کوي".
- Paid from → "ادا شوی لخوا": means "paid by".
- Next → "بیل" ("separate"); Position → "ستاسو" ("your"); Automatic → "خپلسري" ("wilful"); Written-off → "لیک شوی" ("written").
- Expense Claim → "د خرڅلاو دعوى"; Expense claims → "د خرڅلاو دعوې": "sales claim". Billable Expenses → "بل دپاره وړ خرڅلاو": also says "sales". Suggested: "د لګښت ادعا".
- Fixed assets - depreciation → "د ثابت اثار - د خرڅلاو": "sale" for depreciation. Fixed assets, accumulated depreciation → "د ثابته اثاثې، نړیوالېدونکی خرڅلاو" ("globalising sale"). Depreciation → "زوال" ("decline"). Depreciation Entries → "د توهان ورکړې". Suggested: "استهلاک".
- Tax Summary → "د مالیې لخوا" ("by the tax"); Tax Reconciliation → "ټاکس معاهدې" ("tax treaties").
- Taxable Sales per Customer → "د پلورونکي تر ټولو ټاکل شوي خرڅلاو": says "seller". Taxable Purchases per Supplier → "د برښودونکی لپاره مالیہ وړ خرڅلاو": says "sales".
- Themes / Theme → "موضوعات" / "موضوع": "topic". Suggested: "تېم".
- Chart of Accounts → "د حسابونو نقشه": "map of accounts". Suggested: "د حسابونو چارټ".
- General Ledger → "عمومي لیډر": "general leader". Suggested: "عمومي لیجر".
- Starting Balances → "د پېښې توازن": "balance of the incident". Suggested: "پیلني بیلانسونه".
- Cash & cash equivalents → "نغدۍ او د نغدۍ تعادل": "cash and cash balance".
- Bank Rules → "بانک قوانین": "bank laws". Suggested: "بانکي قاعدې".
- Earnings → "ادراکونې" ("perceptions"); Contributions → "د چاڼونې" ("filterings").
- Edit columns → "د ستونونو خپرونه" ("broadcast of columns"); Vacuum → "تش" ("empty").
- Qty on order → "د حکم نرخ": "rate of the command", not a quantity.
- Drawings → "نقشیں": pictures or maps (and Urdu), not owner's drawings.
- Port → "بندرگاہ": a sea port (and Urdu), but this is a network port.

Meaningless strings
- Assets → "د اسړو"; Retained earnings → "راکښل شوې مرغه" ("pulled-out bird"); Accounts payable → "د کښتېدو حسابونه"; Accounts receivable → "د رسیدو حسابونه". Suggested: "شتمنۍ", "ساتل شوې ګټه".
- Suppliers → "سرکټياوکونه": not a word. Supplier → "عرض کوونکی" and New Supplier → "نوی فراہمونکی" use two more words.
- Foreign exchange gains (losses) → "د برېښنا مغازه سودا (تلفات)": "electricity shop trade (casualties)".
- Net profit (loss) → "صاف منافع (ټوټه)": the bracket says "piece".
- Billable time - movement → "د بريښنا وخت - جنبې" ("electricity time"); Billable time - invoiced → "د وروستی وخت - رسید شوی" ("last time").
- Fixed assets, at cost → "د ستیجا بایادۍ، لګښت ورکول"; Fixed assets - loss on disposal → "ستاوني اثاثې - نقصان د ختمولو په وخت"; Custom depreciation expense account → "زمری کښی پښېندول شوی خرڅلاو حساب".
- Inventory on hand → "د لاس پر تڼۍ ذخیره" ("stock on the hand button"); Inventory Items → "صندوقي مواد" ("box materials"); Inventory Item → "د سرشامی توکي".
- Inventory Transfers → "د سرمایې ځغونې"; Inventory kit → "د سرمایې کټ": "سرمایه" is "capital". Inventory Write-offs → "سټاک لیک افونه": English "write-offs" spelled out letter by letter.
- Production Orders → "تولیداتو مرستې" ("production aid"); Freight-in → "د کښې اړخ".
- Qty on hand → "د لاس راتللو شمیر"; Qty to deliver → "د دورولو شمیر"; Qty available → "د لاسرسی منځپانگه" ("access content"); Qty to receive → "دی ترلاسه کوونکي مقدار"; Average cost → "اوسطه لړی" ("average series").
- Withholding tax payable → "د پردې د کښتيا لپاره مالیه"; Withholding tax receivable → "د محروس مالیې ترلاسه کیدونکی"; Withholding Tax Receipts → "د محفوظ تاکسو رسیدونه": three different words for "withholding", none usable.
- Lock Date → "تاریخ بسته شئ"; Suspense → "تعویق شوی اکونټ" ("postponed account"). Suggested: "د قلف نېټه", "معلق حساب".
- Trial Balance → "ټايل بيلنس"; Accrual basis → "د اندوز اړخ"; Direct method → "سړ لارښوونه" ("cold guidance").
- Where → "جایې…"; Group by → "د ګروپ په سره…"; Order by → "د ترتیب له لټون سره ..."; Groups to collapse → "پښو له نه لویېدلو ټولنې".
- Round decimals → "د سفر دورانہ" ("during travel"); Rounding → "د موجب ځلرل"; Rounding expense → "د پړاو څخه زیان".
- Coming due → "د پلاو تیرمه"; Days overdue → "د انځورنۍ وروستيزۍ ورځې"; Early payment discount → "د سوداګرۍ بکسونې تخفیف"; If paid within → "که تاده پرداخت شوی".
- Repairs and maintenance → "د جوړښت او اچونې"; Edit Bank Rule → "بانک سزاوار مینځپانگه ته لارې کړئ".
- Inactive → "ناکارک"; Footer → "پا ښکشنه"; Extension → "لویزېدنه"; Placement → "ادایږدنه": not words.
- Batch Operations → "د جمعيت غوښتنې" ("population requests"); Create New Business → "د نوې ځای جوړول" ("create a new place").
- Customer Portal → "د کړواړی پورتل"; Customer Summary → "د کلیکتر خلاصه"; Delivered → "ولې ورکړ شوی" ("why given"); Partially Invoiced → "د لپاره رسید شوی".
- Enforce multi-factor authentication → "د بس پالندو احرازيږي ټولګي اجراوي"; Impersonate → "به کسی دی شکل کښې ظاهریدل"; Obscure Mode → "د ناوړېدوالې موډ".
- Show balances for specified period → "ضروري مودت لپاره توګه بانکي راګړي شيان ښکاره کړئ"; Show custom field on printed documents → "چاپ شوی ورکړنوکونو کې خپل سخنی ځای ښکاره کړئ"; Date & Number Format → "تاریخ او شمېرې یو ډول".

Wrong script or wrong language
- Urdu: Rent → "ڪرایہ" (also a Sindhi letter); Withholding tax → "خوندې کړې مالیہ"; Control account → "کنٹرول اکاؤنٹ"; Autofill → "خودکار بھریں"; Address → "پتہ"; Amount to pay → "ادائیگی کی رقم"; Total amount in base currency → "بنیادی سکہ میں مجموعی رقم".
- Urdu: Show balances on cash basis → "نقدي بنياد پر توازن ديکهو"; Late Payment Fees → "دیر تادیدون کی فیس"; Late payment fees → "دیر ادائیگی فیس"; Payslips → "تنخواهی پارچہ"; Payslip Items → "تنخواہ رسید اشیاء".
- Urdu letters or words: Negative inventory clearing → "د منفي انوینٹری تصفیه"; New Customer → "نوی کسٹمر"; Credit limit → "کریڈټ لیمټ"; Capital Account → "سرمایہ حساب".
- Persian: Investments → "سرمایه گذاری ها"; Projects → "پروژه ها"; Forecasts → "پیشنگویی"; Unpaid → "ناپرداخته"; Due date → "د پرداخت وخت"; Other → "دیگران" ("other people"); Customize → "سفارشی کړئ"; Delivery Status → "حالت تحویل".
- English left inside: Acquisition cost → "د acquisition د قیمت"; Tabs → "ټابز" (English plural).

Two English terms, one Pashto word
- Amount and Qty → both "مقدار". Suggested for Amount: "مبلغ".
- Customer and Customers → both "مشتریان" (the plural).
- Theme and Subject → both "موضوع".
- Invoice and (New) Receipt → both "رسید".

Inconsistent
- Tax → "ټکس"; Tax Code → "ټیکس کوډ"; New Tax Code → "نوې مالیه کوډ"; Tax Reconciliation → "ټاکس معاهدې"; Withholding Tax Receipts → "تاکسو"; Tax payable → "ادا کېدونکي ماليه" (also a gender mismatch). Suggested: "مالیه" throughout.
- Journal Entries → "جرنل اندراجات"; Journal Entry → "جرنل داخلیدل"; New Journal Entry → "نویه ژورنال داخلېدنه".
- Expense claims → "د خرڅلاو دعوې" but Expense Claims → "خرچونو دعوی". Billable Expenses → "بل دپاره وړ خرڅلاو" but Billable expenses → "بل کېدونکي لږښتونه".
- Payslip → "پېسې لسټ"; Payslips → "تنخواهی پارچہ"; Payslip Items → "تنخواہ رسید اشیاء".
- Deductions → "کمکړې" but Deduction → "کټونه". Contributions → "د چاڼونې" but Contribution → "شرکت".
- User → "استعمالوونکی" but Users → "استعملونکی" (a letter missing, and not a plural).
- Project → "پروژې" (plural) but Projects → "پروژه ها" (Persian plural).
- Capital Account → "سرمایہ حساب" but Capital Accounts → "سرمایې حسابونه"; both lack "د".

Typos and corrupted strings
- A stray line break at the end of the value: Invoice, New Goods Receipt, Billable Expenses, Depreciation Entries, Tax Summary, Taxable Sales per Customer, Taxable Purchases per Supplier, Fixed assets, at cost, Inventory kit, Qty on order, Average cost, Cash & cash equivalents, Show balances on cash basis, Tabs, Enforce multi-factor authentication.
- Where → "جایې…" and Group by → "د ګروپ په سره…" end with an ellipsis character, Order by → "د ترتیب له لټون سره ..." with a space and three dots.

## Dhivehi

Most of Manager's Dhivehi is machine output that is not Dhivehi at all: transliterated English loanwords are usually usable, but the strings built from native words are mostly random words, so this section keeps only the most telling cases.

Wrong script, wrong language, corrupted strings
- Expired → "අවලංගු වී ඇත" and Statement balance → "ප්‍රකාශන ශේෂය": Sinhala script, not Thaana.
- Sales Invoice Totals by Item → "Item thah behetta Sales Invoice dhe kolheh": Latin letters instead of Thaana, followed by a trailing line break.
- Batch Recode → "Batch Recode = ބެޗް ރީކޯޑް"; Vacuum → "Vacuum = ވެކިއުމް": the English label and an equals sign are inside the value.
- Also acts as delivery note → "މިކަމާ ފުރަތަމަ ނޯޓެއް އެއް": meaningless, and the value starts with a space.
- Qty reserved → "ޗުރައްޓާގެ ިލަތް ސަށަކަރަފެންގަޑއަން": meaningless, and contains a vowel sign with no consonant (malformed Thaana).
- Qty to receive → "ވަނަ މިކްދާރަށް ހުންނަނީއެވެ.": a sentence fragment ending in a full stop.
- Trailing line break in the value: Cash Flow Statement, Withholding tax payable, Qty to deliver, Purchase Quotes, Reverse charged, Show balances on cash basis, Sales Invoice Totals by Customer, Early payment discount, New Exchange Rate, Any amount, and the message "Obscure mode is on. Financial figures are concealed.". May break table cells or inline text.
- Capital Accounts Summary → "ކެޕިޓަލް އެކައުންޓަށްއައިި ބަދަލުގެ ސްޓޭޓްމަންޓް" and Import bank statement → "އިންޕޯރޓް ބެންކުު ސްޓޭޓްމަންޓް": a doubled vowel sign in each (typo).
- Investments → "ވެސްޓްމެންޓްތައް": the first syllable is missing. Suggested: "އިންވެސްޓްމަންޓްތައް".

Likely wrong
- Amounts are tax exclusive → "އެމައުންޓްތައް ޓެކްސް އެކްޝުސިވެ އެއް ނޫން": says the amounts are not tax exclusive, the opposite.
- From / To (report period) → "ފޮނުވި ފަރާތް" / "ލިބެންވީ ފަރާތް": "sender" / "recipient", the email sense.
- Deductions → "ބައްދަލުތައް": means "meetings". Deduction → "ކަނޑާ" is a different word.
- Image → "ފޮތު": means "book".
- Accepted → "ޚުލާސާ": means "summary".
- Profit (loss) → "އަނބު (ހާނިއީސް)": the first word reads "mango", the second is meaningless. Net profit (loss) → "ސާފު ފައިދާ (ގެއްލުން)" is fine.
- Currency → "ފައިސާ": means "money". Suggested: "ކަރަންސީ".
- Qty on hand → "އެކައުންޓުންގެ މިކްދާރު": "quantity of accounts".
- Any amount → "އެއްވެސް މުދާނެއް": "any goods".
- Fixed total → "އެއްވެސް ޖުމްލައް": "any total".
- Find & recode → "ހޯދާ އަދި ރެކޯޑުކުރޭ": "find and record".
- Timestamp → "ވަގުތުން ފިޔަވަޅު": "immediate step".
- Action → "ކުރިއްޔާ": "if (you) do".
- Custom access → "އެކްސެސް ބެލުނު": "access viewed".
- Coming due → "ކަނޑުގައި ޖެހިދާނެ": "may hit at sea".
- Delivery Status → "ދިވެހިބަހި ހާލަތު": "Divehi-language status".
- Customer Statements (Unpaid Invoices) → "ގްރާހިއެއްގެ މެސެޖުތައް (ފާސް ބިލުތައް)": "customer's messages (passed bills)".
- Supplier Statements (Unpaid Invoices) → "ވެނޑަރ ރައީސް (ހުއްދަކަށް ނުލިޔެ އިންވޯސެތް)": starts "vendor president"; the rest is meaningless.
- Line → "ގޯތެއް": "a plot of land". Lines → "ގޮތު" and Add line → "ފޮޅުވަތް އިތުރުކުރޭ" use two other words.
- Growth → "ވަރަށް": means "very".
- Inventory - cost → "އިންވެންޓްރީ - އަގު": "price", not cost.
- Create New Business → "އެހެން ބިޒިނެސެއް ހެދުމަށް": "to make another business".
- Remove Business → "ބިޒްނެސް ފުރަތަމަ ނުވަތަ ފޮހެލާ": roughly "business first or delete".
- New Customer → "އައު ކަސްޓަމަރުން"; New Supplier → "އައު ސަޕްލަޔަރުން": plural where one is meant.
- Until → "އަށް": a bare case suffix, not a word.
- If bank account is: → "ނުވަތަ ބެންކު އެކައުންޓު އެއްޓަށް ތެރޭގައި:": starts with "or".

Meaningless
- Division → "މަހަދު"; Divisions → "ބައިތައް" ("parts"); New Division → "އަލު ބާވެލު": three unrelated words, the first and last meaningless. Reported by most translators. Suggested: "ޑިވިޜަން".
- Payment → "ބަޔާ"; New Payment → "އައު ބެލުމަތު": meaningless, while Payments → "ޕޭމަންޓްތައް" is fine.
- Business → "ވެހިއެންތަ"; Businesses → "ވިޔަސްފުޅުގެން": meaningless. Suggested: "ވިޔަފާރި".
- Add Business → "ވެހިފައިވާ ބިޒިނެސް"; Import Business → "ވެހިފަ ބިއްޒިނަސް"; Restore Business → "ބައްދަލުގެ ބައްވާގެން": garbled, and "business" is spelled three ways across these and Remove Business.
- Goods Receipt → "ބާވަތުގެ އަހަރު"; Goods Receipts → "ތާދަ ރަސީދުތައް": meaningless and unrelated to each other.
- Purchase Quote → "ވެސް އެނދުން ގެނައުމުގެ ނިވަތް"; Purchase Quotes → "ވަނައްތަކުގެ ގެނެހި އެއްޗަށްގެ އެނދުން": meaningless.
- Inter Account Transfer → "ތާރައާލައިގެ ނަންބަރު ތަނެއްއަކު ތިރިއުޅިފައިވާ ނަންބަރު ތަނެއްނަށް ނެގުނުވެނީ": long nonsense. Inter Account Transfers → "އެކައުންޓުން އެކައުންޓަށް ތެރެއިން": incomplete.
- Special Account → "ޚާއްސަސުވިސެއްސެއް ބިލްލބިލް"; New Special Account → "އައު ޚާއްސަ ޝާނުނާނެއް": meaningless, while Special Accounts → "ޚާއްސަ އެކައުންޓްތައް" is fine.
- Control account → "ގެންސްކޮޅައަށް ކަންތައް": meaningless, while Control Accounts → "ކޮންޓްރޯލް އެކައުންޓްތައް" is fine.
- Cash & cash equivalents → "ކެޝްލާއި ކެޝްލާއި ބާވަތްތައް": garbled, with the first word doubled. Reported by nearly every translator.
- Cash Flow Statement → "އެކައުންޓު ރާށިއްޔަށް"; Fixed assets, at cost → "ރާގެރައެޅެނީ ދެވެހެނީ ދެވެހެނީ ކުރިއަށް"; Withholding tax payable → "ބާއިނަ ކަރުގަނޑު": meaningless names for a core report and two built-in accounts.
- Currencies → "ގުޑުމަތީ"; Foreign Currency → "އެކެރަން ބެލެހެއް"; Foreign Currencies → "ވެލިވެރި ގެއްލަމާތު": meaningless, and none shares a word with Currency.
- Forecasts → "ފަހު ފެނުނުގެ ކުރައްވަނީ"; Customer Portal → "މަސައްކަތްމައިގެ ނުމުންނަން"; New Bank or Cash Account → "ނައިބާނުގެ ބެންކު ނޫން ނިޔާރުވެރިންވާ އެކައުންޓު"; Cost of sales → "ވިކުރުމުގެ ޖަމާވު": meaningless.
- Qty owned → "އިސްކުރެވިފައިވާ މިކްދާރު"; Qty available → "މިއީގެ މިކްދާރު"; Qty to deliver → "ދެލިވަރު ކުރެވުނު ގިނަނީ"; Qty on order → "އޯޑަރުގައި ދެވިފައިވާ މިއީދާނެ": wrong or meaningless.
- Unit cost → "އައު ސަސްތްކޮށް"; Average cost → "އޯލާނެ ބާވަތް"; Total cost → "ޖެހުނު ހާއްސަ"; Weighted average cost → "މުގޫސް ނުވަތަޒާރަތު ކޮޅު": meaningless, with no shared word for "cost".
- Fixed asset → "ދެވި އެސެޓް" and Intangible asset → "ނެއްބަ ޑެއްއަނު": wrong or meaningless, while the capitalised Fixed Asset → "ފިކްސްޑް އެސެޓް" and Intangible Asset → "އިންޓެންޖިބަލް އެސެޓް" are fine.
- Recurring Transactions → "ދެވިހިރުން ޓްރާންސެކްޝަންތައް": the first word is meaningless.
- Inventory Transfer → "ތަފްޞީލް ފުރާތު": meaningless. Inventory Transfers → "އިންވެންޓޮރީ ޓްރާނސްފަރުންނެވެ": a different, transliterated rendering with a sentence ending.
- Late Payment Fees (tab) → "ދެއްވެހި ބިލުގެ ފީ"; Late Payment Fee → "ދެއްވާ ބިލްކުރެވޭގޮތުން ޖުރުމާނާ"; Late payment fees (account) → "ލޭޓް ޕޭމަންޓް ފީތައް": three unrelated renderings, only the last usable.
- Paid by → "ބައްލެވުނު ފަރުވާ"; Paid → "ބާރު ކުރެވިފައިވާ"; Unpaid → "ބައެއް ނުރަނގަޅަށް": meaningless.
- Delivered → "ތިޔަރުކުރެވުނު"; Cancelled → "ބާވަތްކޮށްފި"; Disposed → "ފެއްލުވެލި"; Enabled → "ބަލިއިއްޔެ"; Hide → "ފުރަތަމަކުރެވޭ": wrong or meaningless.
- Never → "ނެވެރެ"; Every day → "އަހަރެންނަން"; Every year → "އަހަރެން އަހަރެވެ."; Direct method → "ދެއްވަނަ މަޖިލު": meaningless.
- Enforce multi-factor authentication → "ފަހުގަނޑެތި ވަނަ ނަދޭޗަކަށް ބަޠަޒެއް ނެތެވިދާނެތޯ"; Impersonate → "އަންނަނުގެ ކަންތައް ލިބުން": meaningless.
- Investment gains (losses) → "ދިވެހިން ތެރޭގައިގައި (ނުރައްކާ)"; Depreciation rate → "ދަނޑުގެ ފުރުވުމުގެ އަދަދު": meaningless.
- Sales Invoice Totals by Custom Field → "Custom Field ގެ ޚަށް ވިޔަ ބިލެއްގެ ޖަމާ ތައް": half English, the rest meaningless.
- Attachments → "ލައިވޫ ފައިލުތައް"; Support → "އެހީ އެނގޭނެވިއްޖެ"; Out of balance → "ބެލެންސެއްފައި"; Request for quotation → "ބިއްލު ޚާއްސަ އެއް ބޭނުންވެސް": garbled.

Two English terms, one Dhivehi word
- Amount and Percentage → both "އަދަދު".
- History → "ތާރީޚް" and Date → "ތާރީޙް": the same word, one letter apart.
- Singular and plural are one string: Payslip and Payslips → "މުސާރަ ސްލިޕް"; Sales Invoice and Sales Invoices → "ސޭލްސް އިންވޮއިސް"; Email and Emails → "އީމެއިލް"; Exchange rate and Exchange Rates → "އެކްސްޗޭންޖް ރޭޓް".

Inconsistent
- Starting Balances → "ސްޓާރޓިންގ ބެލެންސްތަށް" but Starting balance → "ސްޓާޓިންގް ބެލެންސް": two spellings, and the plural suffix is misspelled ("ތަށް" for "ތައް").
- Receipt → "ރަސީދު" but Receipts → "ރިސިޕްޓްތައް". Reported by most translators.
- Account → "އެކައުންޓު" but New Account → "އައު އެކައުންޓް" (final vowel differs); New Control Account → "އާ ކޮންޓްރޯލް އެކައުންޓް" uses another word for "New".
- Sales Quote → "ސޭލްސް ކުއޯޓް" but Sales Quotes → "ސޭލްސް ކޯޓޭޝަން".
- Tax Code → "ޓެކުސް ކޯޑު" but Withholding tax → "ވިތުހޯލްޑިންގ ޓެކްސް": "tax" spelled two ways.
- Credit Note → "ކުރެޑިޓް ނޯޓް"; Credit Notes → "ކްރެޑިޓް ނޯޓުތަށް"; Debit Note → "ޑެބިޓް ނޯޓު": "credit" and "note" each spelled two ways, and the plural suffix is misspelled.
- Inventory Items → "އިންވެންޓްރީ އައިޓަމްތައް"; Inventory Location → "އިންވެންޓަރީގެ ލޯކޭޝަން"; New Inventory Location → "އައިންވެންޓޮރީ ލޯކޭޝަން އައިން"; Inventory Locations → "އަންބާރުތައްވީ ނަގުގެ ޖާގަ": "inventory" spelled three ways, and the plural is meaningless.
- Bank Reconciliation → "ބޭންކް ރީކޮންސިލިއޭޝަން"; Bank Reconciliations → "ބެންކު ރިކަންސިލީއެޝަން"; Last Bank Reconciliation → "އެންމެ ފަހުގެ ބެންކު ރެކޮންސިލިއެޝަން": three spellings.
- Balance → "ބާކީ" but Balance due → "ބެލެންސް ޑިއު" (bare transliteration) and "ބެލެންސް" in most other labels.
- Footer → "ފުޓަރ"; Footers → "ފޯޓަރުތައް"; New Footer → "އައު ފޫޓަރ": three spellings.
- Business Name → "ބިޒިނެސް ނަން" but Business Details → "ވިޔަފާރި ތަފްޞީލް": two words for "business", neither the one in Business.
- Depreciation → "ޑިޕްރިސިއޭޝަން" but Depreciation Entries → "ދެޕްރިޝިއޭޝަން އެންޓްރީސް"; Journal Entry → "ޖާނަލް އެންޓްރީ" but New Journal Entry → "އައު ޖާރނަލް އެންޓްރީ".
- Customer → "ކަސްޓަމަރ" and Supplier → "ސަޕްލަޔަރ" lack the final vowel sign that Customers → "ކަސްޓަމަރުން" has; the two Customer Statements reports with a bracketed suffix use a different word ("ގްރާހި").
- Custom Fields → "ކަސްޓަމް ފީލްޑްސްތައް": double plural. Folders → "ފޯލްޑަރުން": the plural used for people. Users → "ޔޫސަސް": odd transliteration.
- Create → "ކުރިއޭޓް" (transliteration); Update → "އަޕްޑޭޓްކުރޭ" and Add → "އިތުރު ކުރޭ" (low-register imperative); Delete → "ފުހެލާ": mixed styles.

No translation
- Qty (column heading on every document) → "Qty": left in English, while the longer Qty labels have values.

## Labels with no translation (shown in English on translated pages)

The same in every language checked.

Confirmed as missing by the term command: `Forgot password?`, `Custom Buttons`, `New Custom Button`, `Tax Totals`,
`Employee Statements (Transactions)`, `Profit and Loss Statement by Group`, `Balance Sheet by Group`,
`Tax Exclusive Total`, `Tax Inclusive Total`.

Reported by translators, but not in the term list at all, so the command cannot confirm them: `Immediate`, `Days`,
`Go to Customer Portal`, `Template`, `Reply-to`, `Units`, `Telephone`, `Transaction Date`, `API`; desktop menu items `File`, `Help`,
`About`, `Change Data Folder...`, `Reset Data Folder`; the combined permission levels `View, Create`, `View, Create, Update`,
`View, Create, Update, Delete`; the equation options `Assets - Liabilities = Equity`, `Assets = Liabilities + Equity`,
`Assets = Equity + Liabilities`.
