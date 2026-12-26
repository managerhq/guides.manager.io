---
title: "Fərdi xanalar"
description: "Formalara öz xanalarınızı əlavə edin: fakturalarda alış sifarişinin nömrəsi, alıcılarda VÖEN, sətirlərdə seriya nömrəsi."
sourceHash: "5227818c96b7"
---
Manager-in formalarında hər bir təşkilata lazım olan xanalar var. Fərdi xanalar isə yalnız sizin təşkilata lazım olan xanaları əlavə etməyə imkan verir.

Nümunələr:

- Satış fakturalarında «Sifariş nömrəsi»
- Alıcılarda və təchizatçılarda «VÖEN»
- Satışlar üzrə hesabatı əməkdaşlara görə almaq üçün satış fakturalarında «Satış nümayəndəsi» açılan siyahısı
- Fakturanın hər sətrində «Seriya nömrəsi»
- Əsas vəsaitlərdə «Zəmanətin bitmə tarixi»
- Mal-materiallarda məhsulun şəkli

## Fərdi xana yaratmaq

`Settings` → `Custom Fields` bölməsinə keçin. Xanalar növlərinə görə qruplaşdırılıb:

| Növ | Nə saxlayır | Nümunə |
|---|---|---|
| `Text Custom Fields` | Bir sətir, bir abzas və ya açılan siyahıdan bir seçim | Sifariş nömrəsi, qeydlər, satış nümayəndəsi |
| `Number Custom Fields` | Ədəd | Çəki, saatlar |
| `Date Custom Fields` | Tarix | Zəmanətin bitmə tarixi |
| `Checkbox Custom Fields` | Bəli və ya xeyr | «İmzalanmış müqavilə alınıb» |
| `Multiple Value Custom Fields` | Siyahıdan bir neçə seçim | Etiketlər |
| `Image Custom Fields` | Şəkil | Məhsulun şəkli, imza |

Lazım olan növü açın və `New Custom Field` düyməsini klikləyin.

| Parametr | Nə edir |
|---|---|
| `Name` | Formada görünən ad |
| `Placement` | Xananın hansı formalarda görünəcəyi. Bir xana bir neçə formaya yerləşdirilə bilər: məsələn, «VÖEN» xanası həm alıcılarda, həm də təchizatçılarda |
| `Position` | Ədəd. Ədədi kiçik olan xanalar əvvəl gəlir |
| `Description` | Xananın altında göstərilən izahat mətni |
| `Show custom field on printed documents` | Xananı sənəddə çap edir |
| `Show at the top of printed documents` | Xananı sənədin aşağısında deyil, yuxarı hissəsində çap edir |
| `Exclude from copying or cloning` | Sənəd klonlananda və ya başqa növ sənədə kopyalananda dəyər köçürülmür |
| `Inactive` | Artıq daxil edilmiş dəyərləri itirmədən xananı gizlədir |

Mətn xanalarında əlavə olaraq tipi (bir sətir, abzas, açılan siyahı), açılan siyahı üçün isə variantları da seçə bilərsiniz; hər variant ayrı sətirdə yazılır.

## Xanaları hara yerləşdirmək olar

Təşkilat haqqında məlumatlara; bank hesablarına, alıcılara, təchizatçılara, işçilərə, mal-materiallara, qeyri-mal-material maddələrinə, əsas vəsaitlərə və qeyri-maddi aktivlərə, kapital hesablarına və özəl hesablara, vergi kodlarına və qovluqlara; həmçinin demək olar ki, hər növ sənədə.

Satış təkliflərində, sifarişlərdə, fakturalarda, kredit notlarda, qaimə-fakturalarda, debit notlarda, mal-material mədaxillərində və mal-materialların daxili yerdəyişmələrində xananı ya bütövlükdə sənədə, ya da **hər sətrə** yerləşdirə bilərsiniz.

## Fərdi xana ilə nə etmək olar

| İstifadə | Necə |
|---|---|
| Siyahıda sütun kimi göstərmək | Tabdakı `Edit columns` düyməsi |
| Ona görə axtarmaq | `Search` qutusu bu xanada da axtarır |
| Ona görə süzmək və yekun çıxarmaq | [Genişləndirilmiş sorğu](/reports/custom-reports/) |
| Sənədlərdə çap etmək | `Show custom field on printed documents` seçimi və ya xananı [altyazıya, yaxud mövzuya](/customize/themes-and-footers/) daxil etmək |
| İlkin dəyər vermək | Tabdakı `Form Defaults` düyməsi |
| Satışlar üzrə hesabatı ona görə almaq | `Reports` → `Sales Invoice Totals by Custom Field` |
| Bir çox qeyddə eyni vaxtda doldurmaq | `Batch Update`: bax [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/) |

## Alıcılardakı fərdi xanalar onların sənədlərinə keçir

Alıcıdakı xana, məsələn onun VÖEN-i, altyazı və ya mövzu vasitəsilə həmin alıcının fakturalarında çap edilə bilər. Beləliklə, onu yalnız bir dəfə daxil edirsiniz.

## Sətirlərdəki ədəd xanaları

Sətirlərə yerləşdirilmiş ədəd tipli fərdi xana çap olunmuş sənəddə sütunun aşağısında yekunu göstərir. Yekunun mənası yoxdursa, məsələn «En» xanasında olduğu kimi, xanada `Hide total amount` seçimini işarələyin.

## Fərdi xana, layihə, bölmə, yoxsa hesab?

| İstədiyiniz | İstifadə edin |
|---|---|
| Əlavə məlumat qeyd etmək və bəlkə də ona görə süzmək | Fərdi xana |
| Bir iş üzrə mənfəəti görmək | [Layihə](/accountants/divisions-and-projects/) |
| Filial üzrə mənfəət və zərər hesabatını və mühasibat balansını görmək | [Bölmə](/accountants/divisions-and-projects/) |
| Maliyyə hesabatlarında yekun görmək | Hesab |

## Köhnə təşkilatlar

Çoxdan yaradılmış təşkilatlarda xanalar `Settings` → `Obsolete Features` → `Classic Custom Fields` altında ola bilər. Yeni xanalar `Custom Fields` altında yaradılmalıdır.
