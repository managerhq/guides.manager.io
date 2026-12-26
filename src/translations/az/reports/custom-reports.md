---
title: "Xüsusi hesabatlar və genişləndirilmiş sorğular"
description: "Sütunları, süzgəcləri, sıralamanı və qruplaşdırmanı seçməklə baş kitabdan öz hesabatınızı və ya istənilən siyahının öz görünüşünü qurun."
navTitle: "Xüsusi hesabatlar"
sourceHash: "1ab2f21e90d6"
---
Daxili hesabatların heç biri sualınıza cavab vermədikdə Manager-də öz hesabatınızı tərtib etməyə imkan verən iki alət var. Hər ikisi eyni dörd tikinti blokundan istifadə edir:

| Blok | Nəyi müəyyən edir |
|---|---|
| `Select` | Hansı sütunlar göstərilsin |
| `Where` | Hansı sətirlər daxil edilsin |
| `Order by` | Necə sıralansın |
| `Group by` | Yekunlar nəyə görə hesablansın |

`Select` həmişə var. Qalan üçü işarə qutularıdır: sətirlərini əlavə etmək üçün lazım olanı işarələyin.

| | Xüsusi hesabatlar | Genişləndirilmiş sorğular |
|---|---|---|
| Nə ilə işləyir | Baş kitab əməliyyatları: təşkilatdakı bütün yazılışlar | Bir tabın sətirləri, məsələn satış fakturaları və ya alıcılar |
| Harada tapılır | `Reports` → `Custom Reports` | İstənilən siyahıda `Search` xanasının yanındakı açılan menyu |
| Nə üçün əlverişlidir | «Təchizatçılar üzrə xərclər», «layihə və aylar üzrə satışlar» | «1,000-dən yuxarı ödənilməmiş fakturalar», «bir şəhərdəki alıcılar» |

## Genişləndirilmiş sorğular

Genişləndirilmiş sorğu siyahının yadda saxlanılmış görünüşüdür. Manager ekranda bunu «Əlavə Göstəricilər» adlandırır.

### Sorğunun yaradılması

1. Tabı açın, məsələn `Sales Invoices`.
2. `Search` xanasının yanındakı açılan menyunu açın və `New Advanced Query` seçimini klikləyin.
3. `Name` xanasında ona ad verin.
4. `Select` blokunda sütunları seçin.
5. İstəsəniz, şərtlər, sıralama və qruplaşdırma əlavə edin.
6. `Create` düyməsini klikləyin.

Sorğu həmin tab üçün yadda saxlanılır. Lazım olduqda onu eyni açılan menyudan seçin.

### Şərtlər

Hər şərt sütunu dəyərlə müqayisə edir: bərabərdir, ehtiva edir, böyükdür, boşdur və s. Sətrin göstərilməsi üçün bütün şərtlər ödənilməlidir.

### Qruplaşdırma

Hər dəyər üçün bir sətir almaq üçün sütuna görə qruplaşdırın. Rəqəmli sütunlar cəmlənir.

### Nümunələr

| Tab | Sorğu | Qurulma |
|---|---|---|
| `Sales Invoices` | Alıcılar üzrə vaxtı keçmiş fakturalar | Şərt: `Status` dəyəri `Overdue` olsun. Qruplaşdırma: `Customer`. Seçilən sütunlar: `Customer`, `Balance due` |
| `Sales Invoices` | Bu ayın fakturaları | Şərt: `Issue date` həmin ayın daxilində olsun. Sıralama: `Issue date` |
| `Payments` | Bir alana edilən ödəmələr | Şərt: `Payee` həmin adı ehtiva etsin |
| `Inventory Items` | Yenidən sifariş veriləcək mallar | Şərt: `Qty to order` 0-dan böyük olsun. Seçilən sütunlar: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Limitini aşmış alıcılar | Şərt: `Available credit` 0-dan kiçik olsun |

Fərdi xanalardan sütun, şərt və qrup kimi istifadə etmək olar. Onları əlavə etməyin əsas səbəbi də budur: bax [Fərdi xanalar](/customize/custom-fields/).

Nəticəni elektron cədvələ köçürmək üçün `Copy to clipboard` düyməsindən istifadə edin.

## Xüsusi hesabatlar

Xüsusi hesabat baş kitaba sorğu göndərir: Manager-in sənədlərinizdən törətdiyi hər debet və kredit yazılışına.

### Hesabatın yaradılması

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. `Name` xanasına adı, `From` və `To` xanalarına isə dövrü daxil edin.
3. `Accounting method` seçin.
4. Sorğunu `Select` ilə, istəsəniz, şərtlər, sıralama və qruplaşdırma ilə qurun.
5. `Create` düyməsini klikləyin.

Hər `Select` sətri bir sütuna çevrilir. Xananın adı uzundursa, `Alias` xanasına onun üçün daha qısa başlıq yazın. `Group by` işarələnibsə, hər qrupu tək yekun sətri kimi göstərən `Groups to collapse` seçimini də işarələyə bilərsiniz.

### Nə soruşa bilərsiniz

Baş kitabdakı hər yazılış öz tarixini, hesabını, məbləğini, yarandığı sənədi və aidiyyəti olduqda alıcını, təchizatçını, mal-materialı, layihəni, bölməni və vergi kodunu bilir. Buna görə də belə suallar verə bilərsiniz:

| Sual | Qruplaşdırma | Şərt |
|---|---|---|
| Təchizatçılar üzrə xərclər | Təchizatçı | Hesab xərc qruplarınıza daxildir |
| Layihələr üzrə satışlar | Layihə | Hesab satış hesabınızdır |
| Bölmə və hesablar üzrə məsrəflər | Bölmə, hesab | – |

Kiçik seçim və qısa dövrlə başlayın, nəticəyə baxın, sonra dəqiqləşdirin.

İki məqam insanları çaşdırır:

- **Sətirlər sənəd deyil, yazılışdır.** Mal-material üzrə bir satış fakturası debitor borclarına, satışa, vergiyə, ehtiyatlara və satışların maya dəyərinə yazılış yaradır, ona görə də şərt olmadıqda bir neçə dəfə görünür. İstədiyiniz yazılışları saxlamaq üçün hesab üzrə `Where` şərti əlavə edin.
- **Şərtlər «və» ilə birləşdirilir.** Yazılış onların hər birini ödəməlidir. «Və ya» yoxdur: «bu və ya o» nəticəsini almaq üçün bunun əvəzinə qalan hər şeyi istisna edin.

Hesabatın başqa variantını düzəltmək üçün onu `View` ilə açın, `Clone` düyməsini klikləyin və surəti dəyişin.

## Nə vaxt hansından istifadə etməli

| Nə istəyirsiniz | Nədən istifadə edin |
|---|---|
| Siyahıda başqa sütunlar toplusu | `Edit columns`: bax [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/) |
| Sənədlərin süzgəcdən keçirilmiş və ya cəmlənmiş siyahısı | Genişləndirilmiş sorğu |
| Hesab hərəkətlərinin hansısa ölçü üzrə yekunları | Xüsusi hesabat |
| Standart hesabatlar | [Bütün hesabatlar](/reports/all-reports/) |
