---
title: "Banka ve nakit hesapları"
description: "Banka hesaplarınızı, kasalarınızı ve kredi kartlarınızı ekleyin; Manager'ın her biri için gösterdiği bakiyelerin ne anlama geldiğini öğrenin."
sourceHash: "cf1b30d7cb99"
---
Manager'da banka veya nakit hesabı, işletmenin para tuttuğu herhangi bir yerdir: vadesiz hesap, tasarruf hesabı, kasa, küçük kasa, PayPal gibi bir ödeme hizmeti veya kredi kartı. Manager bunların hepsini aynı şekilde ele alır.

Henüz yapmadıysanız `Customize` ile `Bank and Cash Accounts` sekmesini etkinleştirin.

## Hesap ekleme

1. `Bank and Cash Accounts` sekmesini açın ve `New Bank or Cash Account` düğmesine tıklayın.
2. Formu doldurun ve `Create` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Name` | Hesaba verdiğiniz ad, örneğin “ANZ işletme hesabı” veya “Dükkân kasası” |
| `Code` | İsteğe bağlı kısa kod |
| `Currency` | Yalnızca yabancı para birimleriniz varsa görünür. Ana para biriminiz için boş bırakın |
| `Division` | Yalnızca bölüm kullanıyorsanız görünür |
| `Control account` | Yalnızca banka hesapları için özel kontrol hesapları oluşturduysanız görünür. Bir kredi kartını yükümlülük olarak göstermek için kullanın: bkz. [Kontrol hesapları](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | IBAN'ı kaydetmek için işaretleyin |
| `Can have pending transactions` | Bir ödemenin banka onu işleme almadan önce kaydedilebildiği hesaplar için işaretleyin. Aşağıda açıklanmıştır |
| `Credit limit` | Kredili mevduat hesabı veya kart limitini kaydetmek için işaretleyin |
| `Inactive` | Kapatılmış bir hesabı listelerde gizler |

Yeni bir hesabın bakiyesi sıfırdır. Hesapta zaten bulunan parayı girmek için `Settings` → `Starting Balances` → `Bank and Cash Accounts` yolunu izleyin. Bkz. [Başlangıç bakiyeleri](/accountants/starting-balances/).

::: note Yalnızca işletmeye ait hesapları ekleyin
İşletme için yalnızca ara sıra kullanılan kişisel bir banka hesabını veya kişisel bir kartı eklemeyin. Bunlarla satın alınanları bunun yerine [gider talebi](/purchases/expense-claims/) olarak kaydedin.
:::

İlk hesabınızı eklediğinizde hesap planınızda iki hesap oluşur: bilançoda tüm banka ve nakit hesaplarınızın toplamını gösteren `Cash & cash equivalents` ve [Hesaplar arası transferler](/banking/transfers/) bölümünde açıklanan `Inter Account Transfers`.

## Giren para, çıkan para

Bir banka veya nakit hesabındaki hareketler üç sekmede kaydedilir:

| Sekme | Ne kaydedilir |
|---|---|
| `Receipts` | Alınan para |
| `Payments` | Ödenen para |
| `Inter Account Transfers` | Hesaplarınızın birinden diğerine aktarılan para |

Bkz. [Tahsilatlar ve ödemeler](/banking/receipts-and-payments/).

## Sütunlar

| Sütun | Anlamı |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | İçe aktarılmış ve hâlâ bir hesap bekleyen işlemler. Bunları ele almak için sayıya tıklayın |
| `Cleared balance` | Bankanın işleme aldığı işlemlerin toplamı. Banka ekstrenizle aynı olmalıdır |
| `Pending deposits` | Alındı olarak kaydettiğiniz, ancak bankanın henüz işleme almadığı para |
| `Pending withdrawals` | Kaydettiğiniz, ancak bankanın henüz işleme almadığı ödemeler |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Her şey bankadan geçtiğinde hesapta olacak tutar. Defterlerinizdeki bakiye budur |
| `Last Bank Reconciliation` | Hesabın en son mutabakatının tarihi |

Hangilerinin gösterileceğini `Edit columns` ile seçin.

## Bekleyen ve bankadan geçmiş işlemler

Bazı işlemler zaman alır. Ayın 28'inde bir çek yazarsınız, satıcı onu ayın 4'ünde bankaya verir. Cuma günü kartla ödeme alırsınız, para hesabınıza pazartesi günü ulaşır.

Hesapta `Can have pending transactions` işaretliyse, o hesaba ait her tahsilatta, ödemede ve transferde bir `Cleared` alanı bulunur:

| Seçenek | Anlamı |
|---|---|
| `On the same date` | Banka işlemi işlem tarihinde işleme aldı |
| `On a later date` | İşlemin banka ekstresinde göründüğü tarihi girin. Hâlâ bekliyorsanız tarihi boş bırakın: bu durumda işlem `Pending` durumundadır |

Defterlerinizde işlem kendi tarihinden itibaren sayılır. Banka ekstresiyle eşleştirmede ise bankadan geçtiği tarihten itibaren sayılır. [Banka mutabakatını](/banking/reconciliation/) mümkün kılan da bu farktır.

Bir kasa için `Can have pending transactions` seçeneğini işaretsiz bırakın. Nakit hiçbir zaman beklemede olmaz. Yalnızca ekstre içe aktararak doldurduğunuz bir banka hesabında da işaretsiz bırakabilirsiniz: içe aktarılan işlemler her zaman kendi tarihlerinde bankadan geçmiş sayılır.

### Bekleyen bir işlem bankadan geçtiğinde

`Bank and Cash Accounts` sekmesinde, hesabın `Pending deposits` veya `Pending withdrawals` sütunundaki rakama tıklayın. Manager hâlâ bekleyen işlemleri listeler. Bankaya ulaşmış olan işlemde `Edit` düğmesine tıklayın ve ekstredeki tarihi girin.

## Nakit hesapları

Fiziksel nakit bulundurduğunuz her yer için bir nakit hesabı oluşturun: “Dükkân kasası”, “Küçük kasa”. Peşin satışları kasaya tahsilat olarak, hasılatın bankaya yatırılmasını ise kasadan banka hesabına hesaplar arası transfer olarak kaydedin.

Nakdi düzenli olarak sayın ve Manager'daki bakiyeyle karşılaştırın. Farklıysa, “Kasa sayım farkları” gibi bir hesaba karşı bir ödeme (kasa noksanı) veya tahsilat (kasa fazlası) kaydedin.

## Kredi kartları

İşletmeye ait bir kredi kartı, bakiyesi eksi olan bir banka hesabıdır. Alışverişler karttan yapılan ödemelerdir, dolayısıyla bakiye düşer. İadeler ve kart ekstresinin ödenmesi bakiyeyi yeniden yükseltir.

1. Kartı banka hesabı olarak ekleyin. Kartın limitini kaydetmek için `Credit limit` seçeneğini işaretleyin.
2. Her alışverişi karttan yapılan bir ödeme olarak kaydedin.
3. Kart ekstresinin ödenmesini, banka hesabınızdan karta yapılan bir hesaplar arası transfer olarak kaydedin.

Manager'ı kullanmaya başladığınızda kartta zaten borcunuz varsa, başlangıç bakiyesini eksi tutar olarak girin.

Kartı bilançoda iki şekilde gösterebilirsiniz. İkisi de doğrudur.

| Kartın göründüğü yer | Nasıl | Ne için uygun |
|---|---|---|
| `Cash & cash equivalents` içinde, onu azaltarak | Hiçbir şey yapmayın. Varsayılan budur | Kart ödendikten sonra elinizde ne kadar para kalacağını bir bakışta görmek |
| Yükümlülük olarak | Yükümlülükler altında banka hesapları için, örneğin “Kredi kartları” adında özel bir kontrol hesabı oluşturun ve kartın `Control account` alanında bunu seçin. Bkz. [Kontrol hesapları](/accountants/control-accounts/) | Sahip olduklarınızı ve borçlarınızı ayrı ayrı görmek. Kartı her ay kapatmıyorsanız daha uygundur |

`Bank and Cash Accounts` sekmesinde kartın bakiyesi her iki durumda da eksidir. `Summary` sekmesinde yükümlülükler altında ise aynı bakiye, borçlu olunan artı bir tutar olarak gösterilir.

## Elle girmek yerine ekstreleri içe aktarın

Bankanız ekstre indirmenize izin veriyorsa, her tahsilatı ve ödemeyi elle girmek yerine ekstreleri içe aktarıp satırları kategorize edebilirsiniz. Bkz. [Banka ekstrelerini içe aktarma](/banking/import-bank-statements/).
