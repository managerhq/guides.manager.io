---
title: "การตั้งค่าทั้งหมด"
description: "ข้อมูลอ้างอิง: ทุกอย่างบนแท็บการตั้งค่า เรียงตามลำดับที่แสดง พร้อมหน้าที่ของแต่ละรายการและคู่มือที่อธิบาย"
sourceHash: "6cd77df801e3"
---
แท็บ `Settings` แสดงไทล์เรียงตามตัวอักษร รายการที่ใช้งานอยู่จะอยู่ด้านบน ส่วนรายการที่คุณยังไม่ได้ใช้จะแสดงเป็นสีจางอยู่ใต้เส้นคั่น บางรายการจะปรากฏเฉพาะเมื่อเปิดใช้แท็บที่รายการนั้นต้องอาศัย

| การตั้งค่า | หน้าที่ | ต้องมี | คู่มือ |
|---|---|---|---|
| `Access Tokens` | รหัสลับที่อนุญาตให้ซอฟต์แวร์อื่นใช้ API | | [API](/admin/api/) |
| `Bank Rules` | กฎที่จัดหมวดหมู่รายการธนาคารที่นำเข้า | `Receipts` หรือ `Payments` | [กฎธนาคาร](/banking/bank-rules/) |
| `Billable Expenses` | เปิดใช้การติดตามต้นทุนที่จะเรียกเก็บต่อจากลูกค้า | `Customers` | [เวลาและค่าใช้จ่ายที่เรียกเก็บได้](/sales/billable-time/) |
| `Business Details` | ชื่อ ที่อยู่ และโลโก้ที่พิมพ์บนเอกสาร | | [ติดตั้งและสร้างธุรกิจ](/start/install/) |
| `Capital subaccounts` | หมวดหมู่ภายในบัญชีทุนแต่ละบัญชี เช่น เงินถอนใช้ส่วนตัว | `Capital Accounts` | [บัญชีทุน](/assets/capital-accounts/) |
| `Cash Flow Statement Groups` | กลุ่มสำหรับงบกระแสเงินสด | `Bank and Cash Accounts` | [งบการเงิน](/reports/financial-statements/) |
| `Chart of Accounts` | บัญชี กลุ่ม และยอดรวมของคุณ | | [ผังบัญชี](/accountants/chart-of-accounts/) |
| `Control Accounts` | บัญชีคุมยอดเพิ่มเติม สำหรับแยกบัญชีแยกประเภทย่อยในงบแสดงฐานะการเงิน | แท็บที่เกี่ยวข้อง | [บัญชีคุมยอด](/accountants/control-accounts/) |
| `Currencies` | สกุลเงินพื้นฐาน เงินตราต่างประเทศ อัตราแลกเปลี่ยน | | [ตั้งค่าสกุลเงิน](/currencies/setup/) |
| `Custom Buttons` | ปุ่มที่เปิดส่วนขยายบนหน้าจอที่เลือก | | [ส่วนขยาย](/customize/extensions/) |
| `Custom Fields` | ช่องของคุณเองบนแบบฟอร์ม | | [ช่องกรอกข้อมูลเพิ่มเติม](/customize/custom-fields/) |
| `Customer Portals` | การเข้าถึงแบบออนไลน์ให้ลูกค้าดูเอกสารของตนเอง | `Customers` | [ลูกค้า](/sales/customers/) |
| `Date & Number Format` | รูปแบบการแสดงวันที่ เวลา และตัวเลข รวมถึงวันแรกของสัปดาห์ | | [ติดตั้งและสร้างธุรกิจ](/start/install/) |
| `Divisions` | สาขาหรือฝ่ายสำหรับออกรายงานแยกกัน | | [แผนกและโครงการ](/accountants/divisions-and-projects/) |
| `Email Settings` | เซิร์ฟเวอร์อีเมลและแม่แบบอีเมล | | [อีเมล](/customize/email/) |
| `Expense Claim Payers` | บุคคลอื่นนอกจากพนักงานและเจ้าของ ที่ออกค่าใช้จ่ายด้วยเงินส่วนตัวไปก่อน (ผู้สำรองจ่าย) | `Expense Claims` | [การเบิกค่าใช้จ่าย](/purchases/expense-claims/) |
| `Footers` | ข้อความสำหรับด้านล่างของเอกสาร | | [ธีมและข้อความท้ายเอกสาร](/customize/themes-and-footers/) |
| `Forecasts` | รายได้และค่าใช้จ่ายที่คาดการณ์ พร้อมรอบการทำซ้ำและอัตราการเติบโต สำหรับ `Forecast Profit & Loss Statement` | | [งบการเงิน](/reports/financial-statements/#budgets-and-forecasts) |
| `Inventory Kits` | สินค้าหลายรายการที่รวมกันขายเป็นบรรทัดเดียว (ชุดสินค้า) | `Inventory Items` | [ชุดสินค้าและการผลิต](/inventory/kits-and-production/) |
| `Inventory Locations` | สถานที่ที่ใช้เก็บสินค้า | | [สถานที่เก็บสินค้า การโอน และการตัดจำหน่าย](/inventory/locations-and-write-offs/) |
| `Inventory Unit Costs` | ต้นทุนต่อหน่วยตามวันที่ ใช้คิดต้นทุนของการขาย และ `Inventory Cost Correction` | `Inventory Items` | [การคำนวณต้นทุนสินค้าคงคลัง](/inventory/costing/) |
| `Investment Market Prices` | ราคาตามวันที่ ใช้ตีมูลค่าเงินลงทุน | | [เงินลงทุน](/assets/investments/) |
| `Lock Date` | ป้องกันไม่ให้งวดที่ปิดแล้วถูกแก้ไข | | [วันที่ล็อก](/accountants/lock-date/) |
| `Non-inventory Items` | รายการในบรรทัดที่นำมาใช้ซ้ำได้ สำหรับบริการและค่าธรรมเนียม | | [ใบกำกับสินค้า](/sales/sales-invoices/) |
| `Obsolete Features` | ฟีเจอร์ที่เก็บไว้เพียงเพื่อให้ธุรกิจเก่ายังใช้งานได้ต่อไป | | – |
| `Payslip Items` | รายได้ รายการหัก และเงินสมทบ | `Payslips` | [สลิปเงินเดือน](/payroll/payslips/) |
| `Recurring Transactions` | แม่แบบสำหรับเอกสารที่เกิดซ้ำ | | [ธุรกรรมที่เกิดซ้ำ](/customize/recurring-transactions/) |
| `Starting Balances` | ยอดยกมาเมื่อย้ายมาจากระบบอื่น | | [ยอดยกมา](/accountants/starting-balances/) |
| `Tax Codes` | อัตราภาษีที่ใช้กับแต่ละบรรทัด | | [รหัสภาษี](/tax/tax-codes/) |
| `Themes` | รูปแบบการจัดวางของเอกสารที่พิมพ์ (ธีม) | | [ธีมและข้อความท้ายเอกสาร](/customize/themes-and-footers/) |
| `User Permissions` | สิ่งที่ผู้ใช้งานที่ถูกจำกัดสิทธิ์แต่ละคนทำได้ในธุรกิจนี้ | รุ่นเซิร์ฟเวอร์หรือรุ่นคลาวด์ | [ผู้ใช้งานและสิทธิ์](/admin/users-and-permissions/) |
| `Web Services` | การดึงอัตราแลกเปลี่ยน | | [ตั้งค่าสกุลเงิน](/currencies/setup/) |
| `Withholding tax` | เปิดใช้ภาษีหัก ณ ที่จ่ายทั้งด้านลูกหนี้และด้านเจ้าหนี้ | | [ภาษีหัก ณ ที่จ่าย](/tax/withholding-tax/) |

## การตั้งค่าที่อยู่ที่อื่น

| สิ่งที่มองหา | อยู่ที่ไหน |
|---|---|
| แท็บใดบ้างที่แสดง | `Customize` ใต้รายการแท็บ |
| ค่าเริ่มต้นสำหรับรายการใหม่ | `Form Defaults` ที่ด้านล่างของแต่ละรายการ |
| คอลัมน์ที่รายการแสดง | `Edit columns` ที่ด้านล่างของแต่ละรายการ |
| ช่วงเวลาที่แสดงใน `Summary` | `Edit` บนแท็บ `Summary` |
| ผู้ใช้งานและรหัสผ่าน | `Users` บนแถบด้านบน |
| ภาษา โหมดมืด | แถบด้านบน |
| โฟลเดอร์ข้อมูล (รุ่นเดสก์ท็อป) | เมนู `File` |
| การเปลี่ยนชื่อธุรกิจ | `Rename` ข้างชื่อธุรกิจ |
| การสำรองข้อมูล | `Backup` ที่มุมขวาบนของธุรกิจ |
