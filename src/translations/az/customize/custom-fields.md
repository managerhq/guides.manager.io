---
title: "Fərdi xənalar"
description: "Formalara öz sahələrinizi əlavə edin: fakturalarda alış sifarişinin nömrəsi, alıcılarda VÖEN, sətirlərdə seriya nömrəsi."
---
Manager-in formalarında hər bir təşkilata lazım olan sahələr var. Fərdi xənalar isə yalnız sizin təşkilata lazım olan sahələri əlavə etməyə imkan verir.

Nümunələr:

- Satış fakturalarında «Sifariş nömrəsi»
- Alıcılarda və təchizatçılarda «VÖEN»
- Satışlar üzrə hesabatı əməkdaşlara görə almaq üçün satış fakturalarında «Satış nümayəndəsi» açılan siyahısı
- Fakturanın hər sətrində «Seriya nömrəsi»
- Əsas vəsaitlərdə «Zəmanətin bitmə tarixi»
- Mal-materiallarda məhsulun şəkli

## Fərdi xəna yaratmaq

`Settings` → `Custom Fields` bölməsinə keçin. Xənalar növlərinə görə qruplaşdırılıb:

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
| `Placement` | Xənanın hansı formalarda görünəcəyi. Bir xəna bir neçə formaya yerləşdirilə bilər: məsələn, «VÖEN» xənası həm alıcılarda, həm də təchizatçılarda |
| `Position` | Ədəd. Ədədi kiçik olan xənalar əvvəl gəlir |
| `Description` | Xənanın altında göstərilən izahat mətni |
| `Show custom field on printed documents` | Xənanı sənəddə çap edir |
| `Show at the top of printed documents` | Xənanı sənədin aşağısında deyil, yuxarı hissəsində çap edir |
| `Exclude from copying or cloning` | Sənəd klonlananda və ya başqa növ sənədə kopyalananda dəyər köçürülmür |
| `Inactive` | Artıq daxil edilmiş dəyərləri itirmədən xənanı gizlədir |

Mətn xənalarında əlavə olaraq tipi (bir sətir, abzas, açılan siyahı), açılan siyahı üçün isə variantları da seçə bilərsiniz; hər variant ayrı sətirdə yazılır.

## Xənaları hara yerləşdirmək olar

Təşkilat haqqında məlumatlara; bank hesablarına, alıcılara, təchizatçılara, işçilərə, mal-materiallara, qeyri-mal-material maddələrinə, əsas vəsaitlərə və qeyri-maddi aktivlərə, kapital hesablarına və özəl hesablara, vergi kodlarına və qovluqlara; həmçinin demək olar ki, hər növ sənədə.

Satış təkliflərində, sifarişlərdə, fakturalarda, kredit notlarda, qaimə-fakturalarda, debit notlarda, mal-material mədaxillərində və mal-materialların daxili yerdəyişmələrində xənanı ya bütövlükdə sənədə, ya da **hər sətrə** yerləşdirə bilərsiniz.

## Fərdi xəna ilə nə etmək olar

| İstifadə | Necə |
|---|---|
| Siyahıda sütun kimi göstərmək | Vərəqdəki `Edit columns` düyməsi |
| Ona görə axtarmaq | `Search` qutusu bu xənada da axtarır |
| Ona görə süzmək və yekun çıxarmaq | [Təkmil sorğu](/reports/custom-reports/) |
| Sənədlərdə çap etmək | `Show custom field on printed documents` seçimi və ya xənanı [altyazıya, yaxud mövzuya](/customize/themes-and-footers/) daxil etmək |
| İlkin dəyər vermək | Vərəqdəki `Form Defaults` düyməsi |
| Satışlar üzrə hesabatı ona görə almaq | `Reports` → `Sales Invoice Totals by Custom Field` |
| Bir çox qeyddə eyni vaxtda doldurmaq | `Batch Update`: bax [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/) |

## Alıcılardakı fərdi xənalar onların sənədlərinə keçir

Alıcıdakı xəna, məsələn onun VÖEN-i, altyazı və ya mövzu vasitəsilə həmin alıcının fakturalarında çap edilə bilər. Beləliklə, onu yalnız bir dəfə daxil edirsiniz.

## Sətirlərdəki ədəd xənaları

Sətirlərə yerləşdirilmiş ədəd tipli fərdi xəna çap olunmuş sənəddə sütunun aşağısında yekunu göstərir. Yekunun mənası yoxdursa, məsələn «En» xənasında olduğu kimi, xənada `Hide total amount` seçimini işarələyin.

## Fərdi xəna, layihə, bölmə, yoxsa hesab?

| İstədiyiniz | İstifadə edin |
|---|---|
| Əlavə məlumat qeyd etmək və bəlkə də ona görə süzmək | Fərdi xəna |
| Bir iş üzrə mənfəəti görmək | [Layihə](/accountants/divisions-and-projects/) |
| Filial üzrə mənfəət və zərər hesabatını və mühasibat balansını görmək | [Bölmə](/accountants/divisions-and-projects/) |
| Maliyyə hesabatlarında yekun görmək | Hesab |

## Köhnə təşkilatlar

Çoxdan yaradılmış təşkilatlarda xənalar `Settings` → `Obsolete Features` → `Classic Custom Fields` altında ola bilər. Yeni xənalar `Custom Fields` altında yaradılmalıdır.
