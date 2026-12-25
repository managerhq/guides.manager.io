---
title: "প্রতিটি ট্যাব"
description: "রেফারেন্স: সব ট্যাব, যে ক্রমে দেখা যায় সেই ক্রমে; প্রতিটি কী কাজের, তার জন্য কী দরকার এবং কোন নির্দেশিকায় তার ব্যাখ্যা আছে।"
sourceHash: "befda6fa3c38"
---
ট্যাব চালু ও বন্ধ করা হয় ট্যাবের তালিকার নিচে থাকা `Customize` দিয়ে। চারটি ট্যাব সব সময় চালু থাকে। যে ট্যাবে রেকর্ড আছে, টিক তুলে দিলেও সেটি দৃশ্যমান থাকে। দেখুন [আপনার ট্যাব বেছে নিন](/start/tabs/)।

| ট্যাব | কী রেকর্ড করে | হিসাবে প্রভাব ফেলে | যা দরকার | নির্দেশিকা |
|---|---|---|---|---|
| `Summary` | – | – | সব সময় চালু | [“সংক্ষিপ্ত বিবরণ” ট্যাব](/reports/summary/) |
| `Bank and Cash Accounts` | ব্যাংক হিসাব, ক্যাশ বাক্স, কার্ড | – | | [ব্যাংক ও নগদ হিসাব](/banking/bank-accounts/) |
| `Receipts` | প্রাপ্ত টাকা | হ্যাঁ | `Bank and Cash Accounts` | [প্রাপ্তি ও পরিশোধ](/banking/receipts-and-payments/) |
| `Payments` | পরিশোধ করা টাকা | হ্যাঁ | `Bank and Cash Accounts` | [প্রাপ্তি ও পরিশোধ](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | আপনার হিসাবগুলোর মধ্যে স্থানান্তরিত টাকা | হ্যাঁ | `Bank and Cash Accounts` | [হিসাবগুলোর মধ্যে স্থানান্তর](/banking/transfers/) |
| `Bank Reconciliations` | যে বিবরণীর ব্যালেন্সের সঙ্গে মিলিয়ে দেখা হবে | না | `Bank and Cash Accounts` | [ব্যাংক সমন্বয়](/banking/reconciliation/) |
| `Expense Claims` | কেউ নিজের পকেট থেকে মেটানো খরচ | হ্যাঁ | | [ব্যয় দাবি](/purchases/expense-claims/) |
| `Customers` | যাঁদের কাছে আপনি বাকিতে বিক্রি করেন | – | | [গ্রাহক](/sales/customers/) |
| `Sales Quotes` | গ্রাহকদের দেওয়া প্রস্তাব | না | `Customers` | [উদ্ধৃতি ও আদেশ](/sales/quotes-and-orders/) |
| `Sales Orders` | গ্রাহকদের আদেশ | না | `Customers` | [উদ্ধৃতি ও আদেশ](/sales/quotes-and-orders/) |
| `Sales Invoices` | গ্রাহকদের দেওয়া বিল | হ্যাঁ | `Customers` | [বিক্রয় চালান](/sales/sales-invoices/) |
| `Credit Notes` | গ্রাহকের দেনা হ্রাস | হ্যাঁ | `Sales Invoices` | [ক্রেডিট নোট ও অর্থ ফেরত](/sales/credit-notes/) |
| `Late Payment Fees` | মেয়াদোত্তীর্ণ চালানের ওপর ধার্য ফি | হ্যাঁ | `Sales Invoices` | [দেরিতে পরিশোধের ফি ও আগাম পরিশোধে ছাড়](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | গ্রাহকদের হাতে তুলে দেওয়া পণ্য | না | `Customers` | [সরবরাহের নোট](/sales/delivery-notes/) |
| `Billable Time` | চালান করার মতো ঘণ্টা | হ্যাঁ | `Sales Invoices` | [বিলযোগ্য সময় ও খরচ](/sales/billable-time/) |
| `Withholding Tax Receipts` | গ্রাহকদের কাছ থেকে পাওয়া কর সনদ | হ্যাঁ | `Sales Invoices` | [উৎসে কর](/tax/withholding-tax/) |
| `Suppliers` | যাঁদের কাছ থেকে আপনি বাকিতে কেনেন | – | | [সরবরাহকারী](/purchases/suppliers/) |
| `Purchase Quotes` | সরবরাহকারীদের দেওয়া প্রস্তাব | না | `Suppliers` | [আদেশ ও মালামাল প্রাপ্তি](/purchases/purchase-orders/) |
| `Purchase Orders` | সরবরাহকারীদের কাছে আপনার আদেশ | না | `Suppliers` | [আদেশ ও মালামাল প্রাপ্তি](/purchases/purchase-orders/) |
| `Purchase Invoices` | সরবরাহকারীদের কাছ থেকে পাওয়া বিল | হ্যাঁ | `Suppliers` | [ক্রয় চালান](/purchases/purchase-invoices/) |
| `Debit Notes` | আপনার দেনা হ্রাস | হ্যাঁ | `Purchase Invoices` | [ডেবিট নোট](/purchases/debit-notes/) |
| `Goods Receipts` | এসে পৌঁছানো পণ্য | না | `Suppliers` | [আদেশ ও মালামাল প্রাপ্তি](/purchases/purchase-orders/) |
| `Inventory Items` | আপনার মজুদে রাখা পণ্য | – | | [ইনভেন্টরির প্রাথমিক ধারণা](/inventory/basics/) |
| `Inventory Transfers` | এক স্থান থেকে অন্য স্থানে সরানো মজুদ | না | `Inventory Items` | [অবস্থান, স্থানান্তর ও রাইট অফ](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | হারানো বা ব্যবহৃত মজুদ | হ্যাঁ | `Inventory Items` | [অবস্থান, স্থানান্তর ও রাইট অফ](/inventory/locations-and-write-offs/) |
| `Production Orders` | উৎপাদিত পণ্য | হ্যাঁ | `Inventory Items` | [কিট ও উৎপাদন](/inventory/kits-and-production/) |
| `Projects` | যেসব কাজের লাভ মাপতে চান | – | | [বিভাগ ও প্রকল্প](/accountants/divisions-and-projects/) |
| `Employees` | যাঁদের আপনি বেতন দেন | – | | [কর্মী](/payroll/employees/) |
| `Payslips` | একটি সময়কালের বেতন | হ্যাঁ | `Employees` | [বেতন রসিদ](/payroll/payslips/) |
| `Investments` | ধারণ করা সিকিউরিটিজ | – | | [বিনিয়োগ](/assets/investments/) |
| `Fixed Assets` | সরঞ্জাম, যানবাহন, ভবন | – | | [স্থায়ী সম্পদ](/assets/fixed-assets/) |
| `Depreciation Entries` | ধার্য করা অবচয় | হ্যাঁ | `Fixed Assets` | [স্থায়ী সম্পদ](/assets/fixed-assets/) |
| `Intangible Assets` | সফটওয়্যার, লাইসেন্স, সুনাম | – | | [অস্পর্শনীয় সম্পদ](/assets/intangible-assets/) |
| `Amortization Entries` | ধার্য করা অ্যামর্টাইজেশন | হ্যাঁ | `Intangible Assets` | [অস্পর্শনীয় সম্পদ](/assets/intangible-assets/) |
| `Capital Accounts` | মালিকদের অংশ | – | | [মূলধন হিসাব](/assets/capital-accounts/) |
| `Special Accounts` | ঋণ, জামানত ও এ ধরনের বিষয় | – | | [বিশেষ হিসাব](/assets/special-accounts/) |
| `Journal Entries` | হাতে লেখা ডেবিট ও ক্রেডিট | হ্যাঁ | সব সময় চালু | [জার্নাল এন্ট্রি](/accountants/journal-entries/) |
| `Folders` | যেসব ফাইল কোনো একটি লেনদেনের সঙ্গে সম্পর্কিত নয়, সেগুলো সংযুক্ত করার জায়গা | না | | [তালিকা ও একসঙ্গে অনেক রেকর্ডের টুল](/customize/lists-and-bulk-tools/) |
| `Reports` | সংরক্ষিত রিপোর্ট | – | সব সময় চালু | [সব রিপোর্ট](/reports/all-reports/) |
| `Settings` | সেট আপ | – | সব সময় চালু | [প্রতিটি সেটিং](/reference/settings/) |

“হিসাবে প্রভাব ফেলে” কলামটি জানায়, ট্যাবের রেকর্ডগুলো আপনার আর্থিক বিবরণীসমূহের ব্যালেন্স বদলায় কি না। “–” চিহ্নিত ট্যাবগুলোতে থাকে মূল রেকর্ড (গ্রাহক, আইটেম, সম্পদ) অথবা স্ক্রিন, লেনদেন নয়।

## যেখানে ট্যাবটি আসলে ট্যাব নয়

মানুষ ট্যাব ভেবে খোঁজেন এমন কিছু জিনিস আসলে সেটিং বা হিসাব:

| যা খুঁজছেন | সেটি আসলে |
|---|---|
| বিলযোগ্য খরচ | একটি হিসাব, যা `Settings` → `Billable Expenses`-এ চালু করা হয় |
| অ-ইনভেন্টরি আইটেম, ইনভেন্টরি কিট | `Settings` |
| পুনরাবৃত্ত লেনদেন | `Settings` → `Recurring Transactions` |
| ট্যাক্স কোড, মুদ্রা, হিসাবের তালিকা | `Settings` |
| ব্যাংক বিধি | `Settings` → `Bank Rules` |
| ব্যবহারকারী | ওপরের বার, সার্ভার ও ক্লাউড সংস্করণে |
