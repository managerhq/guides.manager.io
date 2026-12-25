---
title: "Όλες οι καρτέλες"
description: "Αναφορά: όλες οι καρτέλες με τη σειρά που εμφανίζονται, σε τι χρησιμεύει η καθεμία, τι προϋποθέτει και ο οδηγός που την εξηγεί."
sourceHash: "befda6fa3c38"
---
Οι καρτέλες ενεργοποιούνται και απενεργοποιούνται με το `Customize`, κάτω από τη λίστα των καρτελών. Τέσσερις είναι πάντα ενεργές. Μια καρτέλα που περιέχει εγγραφές παραμένει ορατή ακόμη κι αν την αποεπιλέξετε. Δείτε [Επιλέξτε τις καρτέλες σας](/start/tabs/).

| Καρτέλα | Τι καταγράφει | Επηρεάζει λογαριασμούς | Προϋποθέτει | Οδηγός |
|---|---|---|---|---|
| `Summary` | – | – | Πάντα ενεργή | [Η καρτέλα «Ανασκόπηση»](/reports/summary/) |
| `Bank and Cash Accounts` | Τραπεζικούς λογαριασμούς, ταμεία μετρητών, κάρτες | – | | [Τραπεζικοί λογαριασμοί και λογαριασμοί μετρητών](/banking/bank-accounts/) |
| `Receipts` | Χρήματα που εισπράχθηκαν | Ναι | `Bank and Cash Accounts` | [Εισπράξεις και πληρωμές](/banking/receipts-and-payments/) |
| `Payments` | Χρήματα που πληρώθηκαν | Ναι | `Bank and Cash Accounts` | [Εισπράξεις και πληρωμές](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Χρήματα που μεταφέρθηκαν μεταξύ των λογαριασμών σας | Ναι | `Bank and Cash Accounts` | [Μεταφορές μεταξύ λογαριασμών](/banking/transfers/) |
| `Bank Reconciliations` | Υπόλοιπα αντιγράφων κίνησης της τράπεζας, για έλεγχο | Όχι | `Bank and Cash Accounts` | [Συμφωνία τραπεζικού λογαριασμού](/banking/reconciliation/) |
| `Expense Claims` | Έξοδα που πλήρωσε κάποιος από την τσέπη του | Ναι | | [Αιτήματα απόδοσης δαπανών](/purchases/expense-claims/) |
| `Customers` | Όσους αγοράζουν από εσάς με πίστωση | – | | [Πελάτες](/sales/customers/) |
| `Sales Quotes` | Προσφορές προς πελάτες | Όχι | `Customers` | [Προσφορές και παραγγελίες](/sales/quotes-and-orders/) |
| `Sales Orders` | Παραγγελίες πελατών | Όχι | `Customers` | [Προσφορές και παραγγελίες](/sales/quotes-and-orders/) |
| `Sales Invoices` | Τιμολόγια προς πελάτες | Ναι | `Customers` | [Τιμολόγια πωλήσεων](/sales/sales-invoices/) |
| `Credit Notes` | Μειώσεις των οφειλών των πελατών | Ναι | `Sales Invoices` | [Πιστωτικά τιμολόγια και επιστροφές χρημάτων](/sales/credit-notes/) |
| `Late Payment Fees` | Χρεώσεις για ληξιπρόθεσμα τιμολόγια | Ναι | `Sales Invoices` | [Τέλη εκπρόθεσμης πληρωμής και εκπτώσεις πρόωρης πληρωμής](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Αγαθά που παραδόθηκαν σε πελάτες | Όχι | `Customers` | [Δελτία αποστολής](/sales/delivery-notes/) |
| `Billable Time` | Ώρες προς τιμολόγηση | Ναι | `Sales Invoices` | [Χρεώσιμος χρόνος και χρεώσιμες δαπάνες](/sales/billable-time/) |
| `Withholding Tax Receipts` | Βεβαιώσεις παρακράτησης φόρου από πελάτες | Ναι | `Sales Invoices` | [Παρακρατούμενος φόρος](/tax/withholding-tax/) |
| `Suppliers` | Όσους σας πωλούν με πίστωση | – | | [Προμηθευτές](/purchases/suppliers/) |
| `Purchase Quotes` | Προσφορές από προμηθευτές | Όχι | `Suppliers` | [Εντολές αγοράς και δελτία παραλαβής](/purchases/purchase-orders/) |
| `Purchase Orders` | Τις παραγγελίες σας προς προμηθευτές | Όχι | `Suppliers` | [Εντολές αγοράς και δελτία παραλαβής](/purchases/purchase-orders/) |
| `Purchase Invoices` | Τιμολόγια από προμηθευτές | Ναι | `Suppliers` | [Τιμολόγια αγορών](/purchases/purchase-invoices/) |
| `Debit Notes` | Μειώσεις των οφειλών σας | Ναι | `Purchase Invoices` | [Χρεωστικά σημειώματα](/purchases/debit-notes/) |
| `Goods Receipts` | Αγαθά που παραλήφθηκαν | Όχι | `Suppliers` | [Εντολές αγοράς και δελτία παραλαβής](/purchases/purchase-orders/) |
| `Inventory Items` | Αγαθά που διατηρείτε σε απόθεμα | – | | [Βασικά στοιχεία αποθήκης](/inventory/basics/) |
| `Inventory Transfers` | Αποθέματα που μεταφέρθηκαν μεταξύ τοποθεσιών | Όχι | `Inventory Items` | [Τοποθεσίες, μεταφορές και διαγραφές](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Αποθέματα που χάθηκαν ή αναλώθηκαν | Ναι | `Inventory Items` | [Τοποθεσίες, μεταφορές και διαγραφές](/inventory/locations-and-write-offs/) |
| `Production Orders` | Αγαθά που παρήχθησαν | Ναι | `Inventory Items` | [Σετ και παραγγελίες παραγωγής](/inventory/kits-and-production/) |
| `Projects` | Δουλειές των οποίων θέλετε να μετράτε το κέρδος | – | | [Τμήματα και έργα](/accountants/divisions-and-projects/) |
| `Employees` | Όσους πληρώνετε για την εργασία τους | – | | [Υπάλληλοι](/payroll/employees/) |
| `Payslips` | Αποδοχές μιας περιόδου | Ναι | `Employees` | [Δελτία μισθοδοσίας](/payroll/payslips/) |
| `Investments` | Χρεόγραφα που κατέχετε | – | | [Επενδύσεις](/assets/investments/) |
| `Fixed Assets` | Εξοπλισμό, οχήματα, κτίρια | – | | [Πάγια](/assets/fixed-assets/) |
| `Depreciation Entries` | Αποσβέσεις που λογίστηκαν | Ναι | `Fixed Assets` | [Πάγια](/assets/fixed-assets/) |
| `Intangible Assets` | Λογισμικό, άδειες χρήσης, υπεραξία | – | | [Άυλα περιουσιακά στοιχεία](/assets/intangible-assets/) |
| `Amortization Entries` | Αποσβέσεις άυλων που λογίστηκαν | Ναι | `Intangible Assets` | [Άυλα περιουσιακά στοιχεία](/assets/intangible-assets/) |
| `Capital Accounts` | Συμμετοχές των ιδιοκτητών | – | | [Λογαριασμοί κεφαλαίου](/assets/capital-accounts/) |
| `Special Accounts` | Δάνεια, εγγυήσεις και παρόμοια | – | | [Ειδικοί λογαριασμοί](/assets/special-accounts/) |
| `Journal Entries` | Χειροκίνητες χρεώσεις και πιστώσεις | Ναι | Πάντα ενεργή | [Ημερολογιακές εγγραφές](/accountants/journal-entries/) |
| `Folders` | Σημεία όπου επισυνάπτετε αρχεία που δεν ανήκουν σε μία συγκεκριμένη συναλλαγή | Όχι | | [Λίστες και εργαλεία μαζικής επεξεργασίας](/customize/lists-and-bulk-tools/) |
| `Reports` | Αποθηκευμένες αναφορές | – | Πάντα ενεργή | [Όλες οι αναφορές](/reports/all-reports/) |
| `Settings` | Ρυθμίσεις της επιχείρησης | – | Πάντα ενεργή | [Όλες οι ρυθμίσεις](/reference/settings/) |

Η στήλη «Επηρεάζει λογαριασμούς» δείχνει αν οι εγγραφές της καρτέλας αλλάζουν υπόλοιπα στις οικονομικές σας καταστάσεις. Οι καρτέλες με την ένδειξη «–» περιέχουν βασικά αρχεία (πελάτες, προϊόντα, πάγια) ή οθόνες, όχι συναλλαγές.

## Όταν η καρτέλα δεν είναι καρτέλα

Μερικά πράγματα που ο κόσμος αναζητά ως καρτέλες είναι στην πραγματικότητα ρυθμίσεις ή λογαριασμοί:

| Αν ψάχνετε | Είναι |
|---|---|
| Χρεώσιμες δαπάνες | Λογαριασμός, που ενεργοποιείται στις `Settings` → `Billable Expenses` |
| Είδη εκτός αποθήκης (στο Manager: «Άυλα Προϊόντα»), σετ προϊόντων | `Settings` |
| Επαναλαμβανόμενες συναλλαγές | `Settings` → `Recurring Transactions` |
| Κωδικούς φόρου, νομίσματα, λογιστικό σχέδιο | `Settings` |
| Κανόνες τραπέζης | `Settings` → `Bank Rules` |
| Χρήστες | Στην επάνω γραμμή, στις εκδόσεις διακομιστή και νέφους |
