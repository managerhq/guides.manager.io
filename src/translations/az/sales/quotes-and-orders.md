---
title: "Satış təklifləri və satış sifarişləri"
navTitle: "Təkliflər və sifarişlər"
description: "Təklif göndərin, onu sifarişə, sonra isə fakturaya çevirin. Hər sənəd nə üçündür və vəziyyəti nə deməkdir."
sourceHash: "543675053929"
---
Təkliflər və sifarişlər fakturadan əvvəl gəlir. Heç biri hesablarınıza təsir etmir: onlar satışı yox, niyyəti qeyd edir.

| Sənəd | Nə deyir | Hesablara təsir edir | Anbar miqdarlarına təsir edir |
|---|---|---|---|
| Satış təklifi | «Bu, bu qədərə başa gələr» | Xeyr | Xeyr |
| Satış sifarişi | «Alıcı almağa razılaşıb» | Xeyr | Malı ehtiyata götürür |
| Satış fakturası | «Alıcı bizə borcludur» | Bəli | Bəli |
| Qaimə-faktura | «Mallar təhvil verilib» | Xeyr | Bəli |

Yalnız sizə lazım olanlardan istifadə edin. Bir çox təşkilat birbaşa fakturadan başlayır.

## Zəncir

Hər sənədi baxış ekranındakı `Copy to` düyməsi ilə növbəti sənədə çevirmək olar. Manager alıcını və sətirləri köçürür və yeni sənədi köhnəsi ilə əlaqələndirir.

1. Təklif yaradın. Onu göndərin.
2. Alıcı qəbul edir: təklifi açın, `Copy to` → `New Sales Order`.
3. Faktura yazmağa hazırsınız: sifarişi açın, `Copy to` → `New Sales Invoice`.
4. Malı göndərirsiniz: fakturanı və ya sifarişi açın, `Copy to` → `New Delivery Note`.

Tarixlər və sənəd nömrələri köçürülmür, ona görə də hər sənəd özününkünü alır. Addımları ötürmək də olar: təklifi birbaşa fakturaya köçürmək mümkündür.

## Satış təklifləri

`Sales Quotes` tabını aktivləşdirin. `New Sales Quote` düyməsini basın.

Forma fakturanınkı kimidir, fərqlər bunlardır:

| Xana | Mənası |
|---|---|
| `Valid for` … `Days` | Təklifin nə qədər qüvvədə qaldığı. Bundan sonra təklif müddəti bitmiş kimi göstərilir |
| `Cancelled` | Alıcının rədd etdiyi və ya sizin geri götürdüyünüz təklifi qeyd etmək üçün işarələyin |
| `Hide total amount` | Ümumi yekun olmadan vahid qiymətlərini sadalayan təkliflər üçün |

Adi qiymət təklifindən başqa istifadə yolları:

- **Hələ alıcı olmayan şəxs üçün təklif.** `Customer` xanasını boş saxlayın, adı və ünvanı `Billing address` xanasına yazın. Onlar adi yerində çap olunur. Təklif işə çevrilsə, alıcını o zaman yaradın. Yaradana qədər təklifi sifarişə və ya fakturaya köçürəndə ad köçürülmür.
- **Variantlar arasında seçim.** Hər variantı ayrıca sətirdə göstərin və `Hide total amount` xanasını işarələyin ki, təklif alıcının yalnız birini seçəcəyi alternativləri cəmləməsin.
- **Proforma faktura, kommersiya təklifi və ya qiymət siyahısı.** `Custom title` xanasını işarələyin və sənədin daşımalı olduğu adı yazın.
- **Təkrar sifariş üçün yenilənmiş qiymətlər.** Əvvəlki fakturanı açın və `Copy to` → `New Sales Quote`.

### Təklifin vəziyyəti

Vəziyyəti Manager özü müəyyən edir. Siz onu təyin etmirsiniz.

| Vəziyyət | Nə vaxt |
|---|---|
| `Active` | Təklif açıqdır və qüvvədə olma müddəti bitməyib |
| `Accepted` | Ondan satış sifarişi və ya satış fakturası yaradılıb |
| `Expired` | Qüvvədə olma müddəti sifariş və ya faktura olmadan bitib |
| `Cancelled` | Siz `Cancelled` xanasını işarələmisiniz |

Təklif yalnız sifariş və ya faktura ilə əlaqəsi vasitəsilə `Accepted` olur. Əlaqəni `Copy to` yaradır. Sifarişi və ya fakturanı özünüz yazırsınızsa, təklifi onun `Sales Quote` xanasında seçin.

`Active` və `Expired` vəziyyətindəki təkliflər qərar gözləyənlərdir. Siyahı gerçəyi əks etdirsin: alıcı «yox» deyəndə təklifi silmək əvəzinə `Cancelled` xanasını işarələyin ki, nə təklif etdiyinizin qeydi qalsın.

## Satış sifarişləri

`Sales Orders` tabını aktivləşdirin. `New Sales Order` düyməsini basın və ya təklifdən köçürün.

Satış sifarişi alıcının öhdəlik götürdüyünü qeyd edir. O, sifarişlə faktura arasında fasilə olanda ən faydalıdır: mallar hazırlanmalı və ya alınmalıdır, yaxud çatdırılma mərhələlərlə aparılır.

### Sifariş sütunları

| Sütun | Mənası |
|---|---|
| `Order Amount` | Sifarişin dəyəri |
| `Invoice Amount` | Onunla əlaqələndirilmiş fakturaların cəmi |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` və ya `Invoiced` |
| `Qty reserved` | Mal-materiallar üçün: hələ nə faktura yazılmış, nə də çatdırılmış miqdar |
| `Status` | `Pending`, `Completed` və ya `Cancelled` |

`Status` sifarişin hələ diqqət tələb edib-etmədiyini göstərir:

- `Pending`: sifarişdəki hər hansı mal-materiala nə faktura yazılıb, nə də o çatdırılıb.
- `Completed`: sifarişdəki hər mal-materiala ya faktura yazılıb, ya da o çatdırılıb, hansı əvvəl baş verirsə.
- `Cancelled`: `Cancelled` xanasını işarələmisiniz.

İkisindən biri kifayətdir, çünki bundan sonra Manager malları sifariş üzrə deyil, alıcı üzrə izləyir. Faktura yazılmış, lakin hələ çatdırılmamış mallar `Qty to deliver` sütununda görünür. Çatdırılmış, lakin hələ faktura yazılmamış mallar `Qty to invoice` sütununda görünür. Hər ikisi `Customers` və `Inventory Items` tablarındakı sütunlardır. Deməli, `Completed` vəziyyətində olan sifariş üzrə hələ çatdırılma və ya faktura qala bilər və bunu məhz orada axtarmaq lazımdır. Bunun səbəbləri üçün bax [Niyə belə işləyir](/inventory/quantities/#why-it-works-this-way).

Mal-materialı olmayan sifariş onunla əlaqələndirilmiş fakturaların cəmi `Order Amount` məbləğinə çatan kimi `Completed` olur. Sifarişdə həm mal-materiallar, həm də başqa sətirlər varsa, `Status` yalnız mal-materiallara əsaslanır, ona görə `Invoice Status` sütununa da baxın.

Sifarişin vəziyyətləri ödəniş haqqında heç nə demir: ödəniş fakturada izlənir.

Baş tutmayacaq sifarişdə `Cancelled` xanasını işarələyin.

### Sifarişlər və anbar

Mal-materiallar üçün satış sifarişi onları ehtiyata götürür. Malın `Qty reserved` göstəricisi artır, `Qty available` isə azalır, beləliklə rəfdəki malın artıq kiməsə vəd edildiyini görürsünüz. Sifariş üzrə faktura yazanda və ya malı çatdıranda ehtiyat azad olunur və mallar `Qty to deliver` və ya `Qty to invoice` sütununa keçir. Bax [Manager-in izlədiyi miqdarlar](/inventory/quantities/).

### Sifarişin bir hissəsinə faktura yazmaq

Sifarişi fakturaya köçürün və hələ faktura yazmadığınız sətirləri silin və ya azaldın. Sifariş `Partially Invoiced` göstərir. Qalanı üçün sonra təkrarlayın. Hər faktura sifarişlə əlaqəsini saxlamalıdır: bu, fakturadakı `Sales Order` xanasıdır.

`Invoice Status` sətirləri yox, məbləğləri müqayisə edir. Əlaqələndirilmiş fakturaların cəmi ən azı `Order Amount` qədər olan kimi sifariş `Invoiced` olur. Sonda sifarişdə göstəriləndən az məbləğə faktura yazsanız, məsələn, qiymət dəyişdikdən sonra, sifarişi uyğunlaşdırmaq üçün redaktə edənə qədər o, `Partially Invoiced` olaraq qalır. Sıfırdan yazılmış və sifarişlə əlaqələndirilməmiş faktura ümumiyyətlə nəzərə alınmır.

### Mərhələlərlə çatdırılma

İndi göndərdiyiniz mallar üçün sifarişi qaimə-fakturaya köçürün. Sonra hər qaimə-fakturanı fakturaya köçürün və ya sonda bütün sifarişə bir faktura yazın. O vaxta qədər çatdırdıqlarınız alıcının `Qty to invoice` sütununda görünür.

## Məsləhətlər

- Təkliflərə, sifarişlərə və fakturalara ayrı-ayrı nömrə ardıcıllığı verin. Hər tabda `Form Defaults` bölməsində `Automatic reference` seçimini aktivləşdirin.
- Yenidən baxmaq istədiyiniz təklif: `Clone` ilə surətini çıxarın, surəti dəyişin və orijinalda `Cancelled` xanasını işarələyin.
- Təkliflər və sifarişlər təkrarlana bilər. Bax [Təkrarlanan əməliyyatlar](/customize/recurring-transactions/).
