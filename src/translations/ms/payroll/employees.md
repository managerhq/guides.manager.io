---
title: "Pekerja"
description: "Tambah orang yang anda bayar gaji, dan fahami baki yang disimpan oleh Manager bagi setiap orang."
sourceHash: "8b2e4ff1237c"
---
Tab `Employees` menyimpan orang yang berada dalam senarai gaji anda. Bagi setiap orang, Manager menyimpan baki berjalan: apa yang perniagaan berhutang kepada mereka, atau apa yang mereka berhutang kepada perniagaan.

Hidupkan `Employees` melalui `Customize`.

## Adakah anda memerlukan tab ini?

::: note Siapa yang dikira sebagai pekerja
Undang-undang tempatan yang menentukannya. Seseorang yang dibayar secara tetap mungkin sebenarnya rakan kongsi atau pemilik tunggal, yang bayarannya ialah [ambilan](/assets/capital-accounts/), atau subkontraktor, iaitu seorang [pembekal](/purchases/suppliers/). Masukkan seseorang sebagai pekerja apabila apa yang anda bayar kepadanya ialah gaji.
:::

Jika penyedia perkhidmatan gaji atau akauntan anda yang mengira gaji dan menyimpan rekod setiap orang, anda mungkin langsung tidak memerlukan `Employees` atau `Payslips`. Sebaliknya, rekodkan setiap pusingan bayaran gaji sebagai beberapa jumlah sekali gus, berdasarkan angka yang diberikan oleh penyedia perkhidmatan itu: gaji yang dibayar, serta cukai dan amaun lain yang diserahkan kepada pihak berkenaan. Ini pilihan yang lebih mudah apabila peraturan gaji rumit atau kerap berubah.

Gunakan tab ini apabila anda mahu Manager menghasilkan penyata gaji dan menyimpan baki bagi setiap orang.

## Tambah pekerja

Buka `Employees`, klik `New Employee`, isi borang dan klik `Create`.

| Medan | Fungsinya |
|---|---|
| `Name` | Dicetak pada penyata gaji |
| `Code` | Pilihan: nombor pekerja |
| `Address` | Dicetak pada penyata gaji |
| `Email` | Digunakan apabila anda mengemelkan penyata gaji |
| `Currency` | Jika pekerja itu dibayar dalam mata wang asing |
| `Division` | Jika anda menggunakan bahagian |
| `Control account` | Jika anda telah mencipta akaun kawalan tersuai untuk pekerja |
| `Inactive` | Menyembunyikan orang yang telah berhenti. Sejarahnya kekal. Buang tanda itu jika dia kembali bekerja |

Jika anda berhutang gaji kepada seorang pekerja, atau pekerja itu berhutang wang kepada anda, pada hari anda mula menggunakan Manager, masukkan amaun itu di bawah `Settings` → `Starting Balances` → `Employees`. Lihat [Baki permulaan](/accountants/starting-balances/).

## Baki pekerja

Baki setiap pekerja disimpan dalam akaun bernama `Employee clearing account`, yang muncul dalam kunci kira-kira anda di bawah liabiliti.

| Apa yang berlaku | Kesan pada baki |
|---|---|
| Anda mengeluarkan penyata gaji | Naik sebanyak gaji bersih: anda berhutang kepadanya |
| Anda membayar gajinya | Turun |
| Dia menuntut perbelanjaan yang telah dibayarnya | Naik |
| Anda memberinya pendahuluan | Turun, mungkin di bawah sifar: dia berhutang kepada anda |

Senarai itu menunjukkan baki dan status:

| `Status` | Maksud |
|---|---|
| `Paid` | Baki sifar |
| `Unpaid` | Anda berhutang kepada pekerja itu |
| `Paid in advance` | Pekerja itu berhutang kepada anda, atau telah dibayar sebelum penyata gaji dikeluarkan |

Klik sesuatu baki untuk melihat penyata gaji dan bayaran di sebaliknya.

Butang `Amount to pay` menyenaraikan setiap pekerja yang anda berhutang wang kepadanya, yang berguna pada hari gaji.

## Rutin biasa

1. **Cipta penyata gaji** bagi setiap pekerja untuk tempoh gaji itu. Ini merekodkan kos gaji dan apa yang anda berhutang. Lihat [Penyata gaji](/payroll/payslips/).
2. **Bayar** setiap pekerja. Rekodkan bayaran dengan `Employee clearing account` dan pekerja itu pada baris.
3. **Bayar pihak berkuasa cukai** dan kumpulan wang pencen amaun yang telah anda potong.

## Pendahuluan dan pinjaman kepada kakitangan

Untuk memberi pendahuluan, rekodkan bayaran ke `Employee clearing account` → pekerja itu. Statusnya menjadi `Paid in advance`. Penyata gaji yang berikutnya mengurangkannya.

Bagi pinjaman yang lebih panjang dan dibayar balik selama berbulan-bulan, anda mungkin lebih suka menggunakan akaun kawalan tersuai yang berasingan untuk pekerja, yang dinamakan contohnya “Pinjaman kakitangan”, supaya pinjaman tidak bercampur dengan gaji yang terhutang. Lihat [Akaun kawalan](/accountants/control-accounts/).

Cara lain ialah mengasingkan pinjaman itu daripada baki pekerja dan mengambil bayaran balik daripada gajinya:

1. Cipta akaun aset dalam carta akaun, seperti “Pinjaman kakitangan”.
2. Apabila anda menyerahkan pinjaman itu, rekodkan bayaran ke akaun tersebut.
3. Cipta [butiran penyata gaji](/payroll/payslips/) jenis potongan, seperti “Bayaran balik pinjaman”, dengan “Pinjaman kakitangan” sebagai akaunnya.
4. Tambah potongan itu pada setiap penyata gaji sehingga pinjaman itu selesai dibayar balik.

Setiap penyata gaji kemudian mengurangkan pinjaman dan gaji bersih pekerja itu dengan amaun yang sama. Akaun biasa menyimpan satu jumlah bagi semua kakitangan, jadi cara ini sesuai untuk perniagaan yang hanya mempunyai beberapa pinjaman untuk dipantau.

## Laporan

| Laporan | Menunjukkan |
|---|---|
| `Employee Summary` | Jumlah penyata gaji bagi setiap pekerja sepanjang sesuatu tempoh |
| `Employee Statements (Transactions)` | Setiap penyata gaji dan bayaran bagi seorang pekerja |
| `Payslip Summary` | Jumlah setiap butiran penyata gaji sepanjang sesuatu tempoh |
| `Payslip Totals per Item and Employee` | Perkara yang sama, dipecahkan mengikut pekerja |
