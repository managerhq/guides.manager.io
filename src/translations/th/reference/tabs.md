---
title: "แท็บทั้งหมด"
description: "ข้อมูลอ้างอิง: แท็บทั้งหมดตามลำดับที่ปรากฏ แต่ละแท็บมีไว้ทำอะไร ต้องมีอะไรก่อน และคู่มือที่อธิบาย"
sourceHash: "befda6fa3c38"
---
คุณเปิดและปิดแท็บได้ด้วย `Customize` ใต้รายการแท็บ มีสี่แท็บที่เปิดอยู่เสมอ แท็บที่มีรายการอยู่จะยังแสดงแม้จะนำเครื่องหมายออกแล้ว ดู [เลือกแท็บของคุณ](/start/tabs/)

| แท็บ | สิ่งที่บันทึก | มีผลต่อบัญชี | ต้องมี | คู่มือ |
|---|---|---|---|---|
| `Summary` | – | – | เปิดอยู่เสมอ | [แท็บข้อมูลโดยย่อ](/reports/summary/) |
| `Bank and Cash Accounts` | บัญชีธนาคาร ลิ้นชักเงินสด บัตร | – | | [บัญชีธนาคารและบัญชีเงินสด](/banking/bank-accounts/) |
| `Receipts` | เงินที่ได้รับ | ใช่ | `Bank and Cash Accounts` | [ใบเสร็จรับเงินและการชำระเงิน](/banking/receipts-and-payments/) |
| `Payments` | เงินที่จ่าย | ใช่ | `Bank and Cash Accounts` | [ใบเสร็จรับเงินและการชำระเงิน](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | เงินที่ย้ายระหว่างบัญชีของคุณเอง | ใช่ | `Bank and Cash Accounts` | [การโอนเงินระหว่างบัญชี](/banking/transfers/) |
| `Bank Reconciliations` | ยอดคงเหลือตามใบแจ้งยอดที่ใช้ตรวจเทียบ | ไม่ | `Bank and Cash Accounts` | [การกระทบยอดเงินฝากธนาคาร](/banking/reconciliation/) |
| `Expense Claims` | ค่าใช้จ่ายที่มีผู้ออกเงินส่วนตัวจ่ายไปก่อน | ใช่ | | [การเบิกค่าใช้จ่าย](/purchases/expense-claims/) |
| `Customers` | ผู้ที่คุณขายเชื่อให้ | – | | [ลูกค้า](/sales/customers/) |
| `Sales Quotes` | ข้อเสนอที่ให้ลูกค้า | ไม่ | `Customers` | [ใบเสนอราคาและใบสั่งขาย](/sales/quotes-and-orders/) |
| `Sales Orders` | คำสั่งซื้อของลูกค้า | ไม่ | `Customers` | [ใบเสนอราคาและใบสั่งขาย](/sales/quotes-and-orders/) |
| `Sales Invoices` | ใบเรียกเก็บเงินที่ออกให้ลูกค้า | ใช่ | `Customers` | [ใบกำกับสินค้า](/sales/sales-invoices/) |
| `Credit Notes` | การลดหนี้ของลูกค้า | ใช่ | `Sales Invoices` | [ใบลดหนี้และการคืนเงิน](/sales/credit-notes/) |
| `Late Payment Fees` | ค่าธรรมเนียมจากใบแจ้งหนี้ที่เกินกำหนดชำระ | ใช่ | `Sales Invoices` | [ค่าธรรมเนียมการชำระล่าช้าและส่วนลด](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | สินค้าที่ส่งมอบให้ลูกค้า | ไม่ | `Customers` | [ใบส่งสินค้า](/sales/delivery-notes/) |
| `Billable Time` | ชั่วโมงทำงานที่จะออกใบแจ้งหนี้ | ใช่ | `Sales Invoices` | [เวลาและค่าใช้จ่ายที่เรียกเก็บได้](/sales/billable-time/) |
| `Withholding Tax Receipts` | หนังสือรับรองการหักภาษีจากลูกค้า | ใช่ | `Sales Invoices` | [ภาษีหัก ณ ที่จ่าย](/tax/withholding-tax/) |
| `Suppliers` | ผู้ที่คุณซื้อเชื่อ | – | | [ผู้จัดจำหน่าย](/purchases/suppliers/) |
| `Purchase Quotes` | ข้อเสนอจากผู้จัดจำหน่าย | ไม่ | `Suppliers` | [ใบสั่งซื้อและใบรับสินค้า](/purchases/purchase-orders/) |
| `Purchase Orders` | คำสั่งซื้อที่คุณออกให้ผู้จัดจำหน่าย | ไม่ | `Suppliers` | [ใบสั่งซื้อและใบรับสินค้า](/purchases/purchase-orders/) |
| `Purchase Invoices` | ใบเรียกเก็บเงินจากผู้จัดจำหน่าย | ใช่ | `Suppliers` | [ใบแจ้งหนี้การซื้อ](/purchases/purchase-invoices/) |
| `Debit Notes` | การลดยอดที่คุณค้างชำระ | ใช่ | `Purchase Invoices` | [ใบเพิ่มหนี้](/purchases/debit-notes/) |
| `Goods Receipts` | สินค้าที่มาถึงแล้ว | ไม่ | `Suppliers` | [ใบสั่งซื้อและใบรับสินค้า](/purchases/purchase-orders/) |
| `Inventory Items` | สินค้าที่คุณเก็บสต็อก | – | | [พื้นฐานเรื่องสินค้าคงคลัง](/inventory/basics/) |
| `Inventory Transfers` | สินค้าที่ย้ายระหว่างสถานที่เก็บ | ไม่ | `Inventory Items` | [สถานที่เก็บสินค้า การโอน และการตัดจำหน่าย](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | สินค้าที่สูญหายหรือใช้ไป | ใช่ | `Inventory Items` | [สถานที่เก็บสินค้า การโอน และการตัดจำหน่าย](/inventory/locations-and-write-offs/) |
| `Production Orders` | สินค้าที่ผลิตขึ้น | ใช่ | `Inventory Items` | [ชุดสินค้าและการผลิต](/inventory/kits-and-production/) |
| `Projects` | งานที่ต้องการวัดกำไร | – | | [แผนกและโครงการ](/accountants/divisions-and-projects/) |
| `Employees` | ผู้ที่คุณจ่ายค่าจ้างให้ | – | | [พนักงาน](/payroll/employees/) |
| `Payslips` | ค่าจ้างสำหรับงวดหนึ่ง | ใช่ | `Employees` | [สลิปเงินเดือน](/payroll/payslips/) |
| `Investments` | หลักทรัพย์ที่ถืออยู่ | – | | [เงินลงทุน](/assets/investments/) |
| `Fixed Assets` | อุปกรณ์ ยานพาหนะ อาคาร | – | | [สินทรัพย์ถาวร](/assets/fixed-assets/) |
| `Depreciation Entries` | ค่าเสื่อมราคาที่บันทึก | ใช่ | `Fixed Assets` | [สินทรัพย์ถาวร](/assets/fixed-assets/) |
| `Intangible Assets` | ซอฟต์แวร์ ใบอนุญาต ค่าความนิยม | – | | [สินทรัพย์ไม่มีตัวตน](/assets/intangible-assets/) |
| `Amortization Entries` | ค่าตัดจำหน่ายที่บันทึก | ใช่ | `Intangible Assets` | [สินทรัพย์ไม่มีตัวตน](/assets/intangible-assets/) |
| `Capital Accounts` | ส่วนได้เสียของเจ้าของ | – | | [บัญชีทุน](/assets/capital-accounts/) |
| `Special Accounts` | เงินกู้ เงินมัดจำ และรายการทำนองเดียวกัน | – | | [บัญชีพิเศษ](/assets/special-accounts/) |
| `Journal Entries` | เดบิตและเครดิตที่บันทึกด้วยมือ | ใช่ | เปิดอยู่เสมอ | [รายการบันทึกบัญชี](/accountants/journal-entries/) |
| `Folders` | ที่สำหรับแนบไฟล์ที่ไม่ได้เป็นของรายการใดรายการหนึ่ง | ไม่ | | [รายการและเครื่องมือจัดการข้อมูลจำนวนมาก](/customize/lists-and-bulk-tools/) |
| `Reports` | รายงานที่บันทึกไว้ | – | เปิดอยู่เสมอ | [รายงานทั้งหมด](/reports/all-reports/) |
| `Settings` | การตั้งค่าระบบ | – | เปิดอยู่เสมอ | [การตั้งค่าทั้งหมด](/reference/settings/) |

คอลัมน์ “มีผลต่อบัญชี” บอกว่ารายการในแท็บนั้นทำให้ยอดคงเหลือในงบการเงินของคุณเปลี่ยนแปลงหรือไม่ แท็บที่มีเครื่องหมาย “–” เก็บข้อมูลหลัก (ลูกค้า สินค้า สินทรัพย์) หรือเป็นหน้าจอ ไม่ใช่รายการทางบัญชี

## สิ่งที่ดูเหมือนแท็บ แต่ไม่ใช่แท็บ

บางอย่างที่ผู้ใช้งานมองหาในรูปของแท็บ ที่จริงเป็นการตั้งค่าหรือเป็นบัญชี:

| สิ่งที่มองหา | ที่จริงคือ |
|---|---|
| ค่าใช้จ่ายที่เรียกเก็บได้ | บัญชี ซึ่งเปิดใช้ที่ `Settings` → `Billable Expenses` |
| รายการที่ไม่ใช่สินค้าคงคลัง ชุดสินค้า | `Settings` |
| รายการที่เกิดซ้ำ | `Settings` → `Recurring Transactions` |
| รหัสภาษี สกุลเงิน ผังบัญชี | `Settings` |
| กฎธนาคาร | `Settings` → `Bank Rules` |
| ผู้ใช้งาน | แถบด้านบน ในรุ่นเซิร์ฟเวอร์และรุ่นคลาวด์ |
