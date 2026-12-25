# Wording in Manager's own translations that translators questioned

Collected while the guides were translated (machine translation, December 2026). Covered: German, Arabic, Spanish,
French, Slovak, Portuguese, Italian, Russian, Turkish, Indonesian, Hindi, Japanese, Chinese (Simplified), Dutch,
Polish, Ukrainian, Korean, Vietnamese, Thai, Malay, Bengali, Persian and Urdu (23 languages).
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

## Labels with no translation (shown in English on translated pages)

The same in all twenty-three languages.

Confirmed as missing by the term command: `Forgot password?`, `Custom Buttons`, `New Custom Button`, `Tax Totals`,
`Employee Statements (Transactions)`, `Profit and Loss Statement by Group`, `Balance Sheet by Group`.

Reported by translators, but not in the term list at all, so the command cannot confirm them: `Immediate`, `Days`,
`Go to Customer Portal`, `Template`, `Reply-to`, `Units`, `Telephone`, `Transaction Date`, `API`; desktop menu items `File`, `Help`,
`About`, `Change Data Folder...`, `Reset Data Folder`; the combined permission levels `View, Create`, `View, Create, Update`,
`View, Create, Update, Delete`; the equation options `Assets - Liabilities = Equity`, `Assets = Liabilities + Equity`,
`Assets = Equity + Liabilities`.
