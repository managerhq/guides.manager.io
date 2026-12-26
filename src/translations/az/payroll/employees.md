---
title: "İşçilər"
description: "Əmək haqqı ödədiyiniz şəxsləri əlavə edin və Manager-in hər biri üçün saxladığı qalığı anlayın."
sourceHash: "8b2e4ff1237c"
---
`Employees` tabında əmək haqqı ödədiyiniz şəxslər saxlanılır. Manager hər biri üçün cari qalıq aparır: təşkilatın onlara nə qədər borclu olduğunu və ya onların təşkilata nə qədər borclu olduğunu.

`Customize` vasitəsilə `Employees` tabını işə salın.

## Bu tab sizə lazımdırmı?

::: note Kim işçi sayılır
Bunu yerli qanunvericilik müəyyən edir. Müntəzəm ödəniş alan şəxs yenə də ortaq və ya fərdi sahibkar ola bilər və onun aldığı ödəniş [sahibin götürdüyü vəsaitdir](/assets/capital-accounts/), yaxud [təchizatçı](/purchases/suppliers/) sayılan subpodratçı ola bilər. Şəxsə ödədiyiniz əmək haqqıdırsa, onu işçi kimi daxil edin.
:::

Əmək haqqını əmək haqqı hesablama xidməti və ya mühasibiniz hesablayırsa və hər şəxsin uçotunu onlar aparırsa, `Employees` və `Payslips` tabları sizə heç lazım olmaya bilər. Əvəzində hər əmək haqqı ödənişini xidmətin sizə verdiyi rəqəmlər əsasında bir neçə ümumi məbləğlə qeydə alın: ödənilmiş əmək haqqı, köçürülmüş vergi və digər məbləğlər. Əmək haqqı qaydalarının mürəkkəb olduğu və ya tez-tez dəyişdiyi yerlərdə bu, daha sadə seçimdir.

Manager-in əmək haqqı vərəqələri hazırlamasını və hər şəxs üçün qalıq aparmasını istəyirsinizsə, bu tablardan istifadə edin.

## İşçi əlavə edin

`Employees` tabını açın, `New Employee` düyməsini basın, formanı doldurun və `Create` düyməsini basın.

| Xana | Nə edir |
|---|---|
| `Name` | Əmək haqqı vərəqələrində çap olunur |
| `Code` | Məcburi deyil: işçinin tabel nömrəsi |
| `Address` | Əmək haqqı vərəqələrində çap olunur |
| `Email` | Əmək haqqı vərəqələrini e-poçtla göndərəndə istifadə olunur |
| `Currency` | İşçiyə xarici valyutada ödənilirsə |
| `Division` | Bölmələrdən istifadə edirsinizsə |
| `Control account` | İşçilər üçün xüsusi nəzarət hesabları yaratmısınızsa |
| `Inactive` | İşdən çıxmış şəxsi gizlədir. Tarixçəsi qalır. Geri qayıtsa, işarəni götürün |

Manager-dən istifadəyə başladığınız gün işçiyə əmək haqqı borcunuz var idisə və ya o sizə borclu idisə, bunu `Settings` → `Starting Balances` → `Employees` altında daxil edin. [İlkin qalıqlar](/accountants/starting-balances/) bölməsinə baxın.

## İşçinin qalığı

Hər işçinin qalığı `Employee clearing account` adlı hesabda saxlanılır və bu hesab balansınızda öhdəliklər arasında göstərilir.

| Nə baş verir | Qalığa təsiri |
|---|---|
| Əmək haqqı vərəqəsi yazırsınız | Xalis ödəniş qədər artır: siz ona borclusunuz |
| Onun əmək haqqını ödəyirsiniz | Azalır |
| Öz cibindən ödədiyi xərclərin əvəzini tələb edir | Artır |
| Ona avans verirsiniz | Azalır, sıfırdan aşağı da düşə bilər: o sizə borcludur |

Siyahıda qalıq və vəziyyət göstərilir:

| `Status` | Mənası |
|---|---|
| `Paid` | Qalıq sıfırdır |
| `Unpaid` | Siz işçiyə borclusunuz |
| `Paid in advance` | İşçi sizə borcludur və ya ona əmək haqqı vərəqəsindən əvvəl ödənilib |

Arxasındakı əmək haqqı vərəqələrini və ödəmələri görmək üçün qalığı basın.

`Amount to pay` düyməsi borclu olduğunuz bütün işçiləri sadalayır, bu da əmək haqqı günü əlverişlidir.

## Adi iş qaydası

1. Ödəniş dövrü üçün hər işçiyə **əmək haqqı vərəqəsi yaradın**. Bu, əmək haqqı xərcini və borcunuzu qeydə alır. [Əmək haqqı vərəqələri](/payroll/payslips/) bölməsinə baxın.
2. Hər işçiyə **ödəyin**. Sətrində `Employee clearing account` və işçi olan ödəmə qeydə alın.
3. Tutduğunuz məbləğləri **vergi orqanına** və pensiya fondlarına **ödəyin**.

## İşçilərə avanslar və borclar

Avans vermək üçün `Employee clearing account` → işçi üzrə ödəmə qeydə alın. Onun vəziyyəti `Paid in advance` olur. Növbəti əmək haqqı vərəqəsi onu azaldır.

Uzun aylar ərzində qaytarılan daha uzunmüddətli borc üçün işçilər üzrə, məsələn, «İşçilərə verilmiş borclar» adlı ayrıca xüsusi nəzarət hesabına üstünlük verə bilərsiniz ki, borclar ödəniləcək əmək haqqı ilə qarışmasın. [Nəzarət hesabları](/accountants/control-accounts/) bölməsinə baxın.

Başqa bir yol borcu işçinin qalığından kənarda saxlamaq və qaytarılan məbləğləri onun əmək haqqından tutmaqdır:

1. Hesablar planında «İşçilərə verilmiş borclar» kimi bir aktiv hesabı yaradın.
2. Borcu verəndə həmin hesaba ödəmə qeydə alın.
3. Hesabı «İşçilərə verilmiş borclar» olan, məsələn, «Borcun qaytarılması» adlı tutulma növündə [əmək haqqı maddəsi](/payroll/payslips/) yaradın.
4. Borc qaytarılana qədər tutulmanı hər əmək haqqı vərəqəsinə əlavə edin.

Onda hər əmək haqqı vərəqəsi borcu və işçinin xalis ödənişini eyni məbləğ qədər azaldır. Adi hesab bütün işçilər üçün bir ümumi məbləğ saxlayır, ona görə də bu üsul izləməli cəmi bir neçə borcu olan təşkilata uyğundur.

## Hesabatlar

| Hesabat | Nəyi göstərir |
|---|---|
| `Employee Summary` | Dövr ərzində hər işçi üzrə əmək haqqı vərəqələrinin yekunları |
| `Employee Statements (Transactions)` | İşçi üzrə hər əmək haqqı vərəqəsi və ödəmə |
| `Payslip Summary` | Dövr ərzində hər əmək haqqı maddəsinin yekunları |
| `Payslip Totals per Item and Employee` | Eyni məlumat işçilər üzrə bölünmüş şəkildə |
