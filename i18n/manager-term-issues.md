# Wording in Manager's own translations that translators questioned

Collected while the guides were translated (machine translation, December 2026). Covered: German, Arabic, Spanish,
French, Slovak, Portuguese, Italian, Russian, Turkish, Indonesian, Hindi, Japanese and Chinese (Simplified).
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

## Labels with no translation (shown in English on translated pages)

The same in all thirteen languages.

Confirmed as missing by the term command: `Forgot password?`, `Custom Buttons`, `New Custom Button`, `Tax Totals`,
`Employee Statements (Transactions)`, `Profit and Loss Statement by Group`, `Balance Sheet by Group`.

Reported by translators, but not in the term list at all, so the command cannot confirm them: `Immediate`, `Days`,
`Go to Customer Portal`, `Template`, `Reply-to`, `Units`, `Telephone`, `Transaction Date`; desktop menu items `File`, `Help`,
`About`, `Change Data Folder...`, `Reset Data Folder`; the combined permission levels `View, Create`, `View, Create, Update`,
`View, Create, Update, Delete`; the equation options `Assets - Liabilities = Equity`, `Assets = Liabilities + Equity`,
`Assets = Equity + Liabilities`.
