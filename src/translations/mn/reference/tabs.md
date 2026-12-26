---
title: "Таб бүр"
description: "Лавлах: бүх таб харагдах дарааллаараа, тус бүр нь юунд зориулагдсан, юу шаарддаг болон түүнийг тайлбарласан зааврын хамт."
sourceHash: "befda6fa3c38"
---
Табуудыг табын жагсаалтын доор байгаа `Customize` товчоор идэвхжүүлж, идэвхгүй болгоно. Дөрөв нь үргэлж идэвхтэй байдаг. Бүртгэл агуулсан таб чагтыг нь авсан ч харагдсан хэвээр үлдэнэ. [Табуудаа сонгох](/start/tabs/) хэсгийг үзнэ үү.

| Таб | Юуг бүртгэдэг | Дансанд нөлөөлөх | Шаардлага | Заавар |
|---|---|---|---|---|
| `Summary` | – | – | Үргэлж идэвхтэй | [«Нийт дүн» таб](/reports/summary/) |
| `Bank and Cash Accounts` | Банкны данс, касс, картууд | – | | [Банкны болон бэлэн мөнгөний данс](/banking/bank-accounts/) |
| `Receipts` | Хүлээн авсан мөнгө | Тийм | `Bank and Cash Accounts` | [Орлогын баримт ба төлбөр](/banking/receipts-and-payments/) |
| `Payments` | Төлсөн мөнгө | Тийм | `Bank and Cash Accounts` | [Орлогын баримт ба төлбөр](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Таны дансуудын хооронд шилжүүлсэн мөнгө | Тийм | `Bank and Cash Accounts` | [Данс хоорондын шилжүүлэг](/banking/transfers/) |
| `Bank Reconciliations` | Тулган шалгах хуулгын үлдэгдлүүд | Үгүй | `Bank and Cash Accounts` | [Банкны тохируулга](/banking/reconciliation/) |
| `Expense Claims` | Хэн нэгний өөрийн халааснаас төлсөн зардал | Тийм | | [Зардлын нэхэмжлэл](/purchases/expense-claims/) |
| `Customers` | Таны зээлээр бараа, үйлчилгээ борлуулдаг хүмүүс | – | | [Харилцагчид](/sales/customers/) |
| `Sales Quotes` | Харилцагчдад өгсөн үнийн саналууд | Үгүй | `Customers` | [Үнийн санал ба захиалга](/sales/quotes-and-orders/) |
| `Sales Orders` | Харилцагчдын захиалгууд | Үгүй | `Customers` | [Үнийн санал ба захиалга](/sales/quotes-and-orders/) |
| `Sales Invoices` | Харилцагчдад илгээсэн нэхэмжлэхүүд | Тийм | `Customers` | [Борлуулалтын нэхэмжлэх](/sales/sales-invoices/) |
| `Credit Notes` | Харилцагчийн өрийн бууруулалт | Тийм | `Sales Invoices` | [Кредит нот ба буцаан олголт](/sales/credit-notes/) |
| `Late Payment Fees` | Хугацаа хэтэрсэн нэхэмжлэхэд ногдуулсан алданги | Тийм | `Sales Invoices` | [Алданги ба эрт төлсний хөнгөлөлт](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Харилцагчдад хүлээлгэн өгсөн бараа | Үгүй | `Customers` | [Хүргэлтийн хуудас](/sales/delivery-notes/) |
| `Billable Time` | Нэхэмжлэх цаг | Тийм | `Sales Invoices` | [Нэхэмжлэх цаг ба зардал](/sales/billable-time/) |
| `Withholding Tax Receipts` | Харилцагчдаас ирсэн татварын тодорхойлолтууд | Тийм | `Sales Invoices` | [Суутган татвар](/tax/withholding-tax/) |
| `Suppliers` | Таны зээлээр худалдан авалт хийдэг хүмүүс | – | | [Нийлүүлэгчид](/purchases/suppliers/) |
| `Purchase Quotes` | Нийлүүлэгчдээс ирсэн үнийн саналууд | Үгүй | `Suppliers` | [Захиалга ба бараа хүлээн авсан баримт](/purchases/purchase-orders/) |
| `Purchase Orders` | Нийлүүлэгчдэд өгсөн таны захиалгууд | Үгүй | `Suppliers` | [Захиалга ба бараа хүлээн авсан баримт](/purchases/purchase-orders/) |
| `Purchase Invoices` | Нийлүүлэгчдээс ирсэн нэхэмжлэхүүд | Тийм | `Suppliers` | [Худалдан авалтын нэхэмжлэх](/purchases/purchase-invoices/) |
| `Debit Notes` | Таны төлөх ёстой дүнгийн бууруулалт | Тийм | `Purchase Invoices` | [Дебит нот](/purchases/debit-notes/) |
| `Goods Receipts` | Ирсэн бараа | Үгүй | `Suppliers` | [Захиалга ба бараа хүлээн авсан баримт](/purchases/purchase-orders/) |
| `Inventory Items` | Таны нөөцөлдөг бараа | – | | [Бараа материалын үндсэн ойлголт](/inventory/basics/) |
| `Inventory Transfers` | Байршлуудын хооронд шилжүүлсэн нөөц | Үгүй | `Inventory Items` | [Байршил, шилжүүлэг ба данснаас хасалт](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Алдагдсан эсвэл ашигласан нөөц | Тийм | `Inventory Items` | [Байршил, шилжүүлэг ба данснаас хасалт](/inventory/locations-and-write-offs/) |
| `Production Orders` | Үйлдвэрлэсэн бараа | Тийм | `Inventory Items` | [Багц ба үйлдвэрлэлийн захиалга](/inventory/kits-and-production/) |
| `Projects` | Ашгийг нь хэмжих ажлууд | – | | [Хэлтэс ба төсөл](/accountants/divisions-and-projects/) |
| `Employees` | Таны цалин олгодог хүмүүс | – | | [Ажилтнууд](/payroll/employees/) |
| `Payslips` | Тухайн үеийн цалин | Тийм | `Employees` | [Цалингийн хуудас](/payroll/payslips/) |
| `Investments` | Эзэмшиж буй үнэт цаас | – | | [Хөрөнгө оруулалт](/assets/investments/) |
| `Fixed Assets` | Тоног төхөөрөмж, тээврийн хэрэгсэл, барилга | – | | [Үндсэн хөрөнгө](/assets/fixed-assets/) |
| `Depreciation Entries` | Байгуулсан элэгдэл | Тийм | `Fixed Assets` | [Үндсэн хөрөнгө](/assets/fixed-assets/) |
| `Intangible Assets` | Программ хангамж, лиценз, гүүдвил | – | | [Биет бус хөрөнгө](/assets/intangible-assets/) |
| `Amortization Entries` | Байгуулсан хорогдол | Тийм | `Intangible Assets` | [Биет бус хөрөнгө](/assets/intangible-assets/) |
| `Capital Accounts` | Эздийн оруулсан хувь хөрөнгө | – | | [Капиталын данс](/assets/capital-accounts/) |
| `Special Accounts` | Зээл, барьцаа, тэдгээртэй төстэй зүйлс | – | | [Тусгай данс](/assets/special-accounts/) |
| `Journal Entries` | Гараар оруулсан дебит, кредит | Тийм | Үргэлж идэвхтэй | [Журналын бичилт](/accountants/journal-entries/) |
| `Folders` | Нэг гүйлгээнд хамаарахгүй файлуудыг хавсаргах газар | Үгүй | | [Жагсаалт ба бөөнөөр ажиллах хэрэгслүүд](/customize/lists-and-bulk-tools/) |
| `Reports` | Хадгалсан тайлангууд | – | Үргэлж идэвхтэй | [Бүх тайлан](/reports/all-reports/) |
| `Settings` | Тохируулга | – | Үргэлж идэвхтэй | [Тохиргоо бүр](/reference/settings/) |

«Дансанд нөлөөлөх» багана нь тухайн таб дээрх бүртгэлүүд таны санхүүгийн тайлангийн үлдэгдлийг өөрчилдөг эсэхийг заана. «–» гэж тэмдэглэсэн табууд нь гүйлгээ биш, үндсэн бүртгэл (харилцагч, бараа, хөрөнгө) эсвэл дэлгэцийг агуулдаг.

## Таб гэж бодсон зүйл таб биш байх тохиолдол

Хүмүүсийн таб гэж хайдаг зарим зүйл нь үнэндээ тохиргоо эсвэл данс байдаг:

| Юу хайж байна | Энэ нь |
|---|---|
| Нэхэмжлэгдэх зардал | `Settings` → `Billable Expenses` хэсэгт идэвхжүүлдэг данс |
| Бараа материал бус зүйлс, бараа материалын багц | `Settings` |
| Давтагдах гүйлгээнүүд | `Settings` → `Recurring Transactions` |
| Татварын код, валют, дансны жагсаалт | `Settings` |
| Банкны дүрмүүд | `Settings` → `Bank Rules` |
| Хэрэглэгчид | Серверийн болон үүлэн хувилбарын дээд мөр |
