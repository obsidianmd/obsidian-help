---
permalink: android
aliases:
  - Android için Obsidian
---
Android için Obsidian mobil uygulaması, Android cihazınıza güçlü not alma yetenekleri sunar. [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) üzerinden veya [APK dosyası](https://obsidian.md/download) olarak indirebilirsiniz.
Android 6.0 ve üzeri sürümleri destekler.

Bu sayfa, widget'lar, Hızlı Ayarlar kutucukları ve kısayollar dahil olmak üzere Android'e özgü özellikleri kapsar.

## Senkronizasyon

Notlarınızı Android'deki Obsidian ile senkronize etmek için [[Notlarınızı cihazlar arasında senkronize edin]] sayfasına bakın.

## Kasa konumu

Android'de Obsidian'ı başlattığınızda, kasa verilerinizin nerede saklanacağını seçmeniz istenecektir. **Cihaz depolaması** (önerilen) veya **Uygulama depolaması** seçeneklerinden birini tercih edebilirsiniz.

### Cihaz depolaması

**Cihaz depolaması** seçeneğiyle verileriniz, cihazınızdaki paylaşımlı bir konumda saklanır. Bu, Obsidian kasanızın üçüncü taraf [[Notlarınızı cihazlar arasında senkronize edin|senkronizasyon]] araçları gibi diğer uygulamalar ve hizmetler tarafından erişilebilmesini sağlar.

Bu, senkronizasyon araçlarıyla daha iyi uyumluluk sunduğu ve uygulamayı kaldırsanız bile verilerinizin korunmasını sağladığı için önerilen seçenektir. Ancak bu seçenek, cihazınızın dosyalarına erişmek için ek izinler gerektirir.

Android'in kısıtlamaları nedeniyle Obsidian, güvenilir bir şekilde çalışabilmek için "Tüm dosyalar" erişimi talep edecektir. Google, Obsidian gibi "belge yönetimi uygulamaları" olarak kabul edilen uygulamalar için bunu önerir. [Daha fazlasını öğrenin](https://developer.android.com/training/data-storage/manage-all-files).

Uygulama bu izni yalnızca cihazınızdaki verilerinize erişmenize yardımcı olmak için kullanır. Verileriniz bizim tarafımızdan asla erişilebilir değildir. Verilerinizi nasıl koruduğumuz ve gizliliğinizi nasıl sağladığımız hakkında daha fazla bilgi edinmek için [Güvenlik sayfamızı](https://obsidian.md/security) ziyaret edin.

### Uygulama depolaması

**Uygulama depolaması** seçeneğiyle verileriniz, Obsidian'ın özel uygulama depolama alanında saklanır. Bu, ek gizlilik için verilerinizi diğer uygulamalardan izole tutar.

Harici senkronizasyon araçları kullanmıyorsanız ve notlarınız için daha sıkı uygulama düzeyinde korumalı alan tercih ediyorsanız bu iyi bir seçenektir.

Bu seçenekle [[Obsidian Sync'e giriş|Obsidian Sync]] ve [[Topluluk Eklentileri]] aracılığıyla sunulan üçüncü taraf senkronizasyon eklentilerini kullanabilirsiniz, ancak paylaşımlı depolamaya dayanan Syncthing gibi araçları kullanamazsınız.

> [!warning] Uygulama depolaması kullanıyorsanız Obsidian'ı kaldırmak yerel notlarınızı silecektir
> **Uygulama depolaması** seçeneğini kullanıyorsanız, uygulamayı kaldırdığınızda yerel kasa verileriniz silinecektir. Diğer cihazlarınızdaki Obsidian kasa verileri silinmeyecektir.

## Widget'lar

Android için Obsidian, ana ekranınızdan kasalarınıza ve notlarınıza hızlı erişim sağlamak için çeşitli widget seçenekleri sunar. Mevcut widget'lar şunlardır:

- **Notu görüntüle** — Ana ekranınızda bir notu ve içeriğini gösterir. Widget yaygın Markdown biçimlendirmesini işler, ön tanımlı meta verileri gizler ve 500 satırla sınırlar. Seçilen notu açmak için widget'a dokunun.
- **Yeni not** — Bir kasada yeni bir not oluşturur.
- **Günlük not** — Bugünün günlük notunu açar.
- **Ara** — Bir kasada aramayı açar.
- **Obsidian'ı Aç** — Obsidian uygulamasını başlatır.

### Widget ekleme

1. Ana ekranınızda boş bir alana dokunup basılı tutun.
2. **Widget'lar** seçeneğini seçin.
3. Obsidian'ı bulun, ardından eklemek istediğiniz widget'ı seçin.

> [!note] Not
> Obsidian widget'ları yeniden boyutlandırılabilir ve varsayılan olarak 2x1 boyutundadır. Bir widget'ı yeniden boyutlandırmak için dokunup basılı tutun, ardından yeniden boyutlandırma tutamaçlarını sürükleyin.

Farklı notları açmak veya farklı aramalar yapmak için aynı türde birden fazla widget ekleyebilirsiniz.

### Widget'ları özelleştirme

Bir widget'ı yapılandırmak için ana ekranınızda widget'a dokunup basılı tutun, ardından **Düzenle** veya **Yapılandır** seçeneğini seçin.

> [!note] Not
> Bir kasa seçerken listeden birini seçin veya widget'ı kullanırken hangi kasa açıksa onu kullanmak için **Şu anda açık olan kasa** seçeneğini seçin.
>
> **Şu anda açık olan kasa** seçeneği Yeni not, Günlük not ve Ara widget'ları için kullanılabilir.
>
> ![[android-currently-open-vault-selection.png|400]]

**Notu görüntüle** widget yapılandırma seçenekleri:

![[android-view-note-configuration.png|400]]

**Yeni not** widget yapılandırma seçenekleri:

![[android-new-note-configuration.png|400]]

**Günlük not** widget yapılandırma seçenekleri:

![[android-daily-note-configuration.png|400]]

**Ara** widget yapılandırma seçenekleri:

![[android-search-configuration.png|400]]

> [!note] Daha eski bir sürümden yükseltme
> Daha eski bir sürümde oluşturulan widget'lar **Güncellemek için Obsidian'ı bir kez açmak üzere dokunun** mesajı gösterebilir. Güncellemeyi tamamlamak için Obsidian'ı açın.

## Hızlı Ayarlar kutucukları

Android 7.0 veya üzeri gerektirir.

Bildirim gölgesinden uygulamaya hızlı erişim için bir Obsidian Hızlı Ayarlar kutucuğu ekleyin.

- **Not aç** — Belirli bir notu açar.
- **Yeni not** — Yeni bir not oluşturur.
- **Günlük not** — Bugünün günlük notunu açar.
- **Ara** — Aramayı açar.
- **Obsidian'ı Aç** — Obsidian uygulamasını başlatır.

> [!note] Not
> Her türden yalnızca bir Hızlı Ayarlar kutucuğu ekleyebilirsiniz.

Kutucuklar, eşleşen widget'larla aynı seçenekleri kullanır. **Not aç** kutucuğu **Kasa**, **Not** ve **Şurada aç** seçeneklerini içerir, ancak Notu görüntüle görüntüleme seçeneklerini içermez.

### Kutucuk ekleme

1. Bildirim gölgenizi açın, genellikle durum çubuğunuzdan aşağı kaydırarak. Daha fazla seçenek görmek için tekrar kaydırmanız gerekebilir.
2. Hızlı Ayarlar kutucuklarında **Düzenle** seçeneğini seçin.
3. Bir Obsidian kutucuğu bulun, ardından istediğiniz yere sürükleyin.
4. Bir kutucuğu yapılandırmak için dokunup basılı tutun.

Yeni not, Günlük not ve Ara kutucukları, ekler eklemez çalışır. Birine dokunmak yapılandırmasını açmak yerine eylemini çalıştırır ve siz belirli bir kasa seçmediyseniz şu anda açık olan kasayı kullanır. Bir kutucuğu kaldırmak ayarlarını temizler.

![[android-tiles.png|400]]

## Uygulama kısayolları

Android 7.1 veya üzeri gerektirir.

Obsidian, çeşitli yollarla erişilebilen uygulama kısayolları sağlar:

- Obsidian uygulama simgesine dokunup basılı tutun.
- Bir kısayolu ana ekranınıza sürükleyin.
- Başlatıcınızda Obsidian'ı arayın.

Mevcut kısayollar:

- **Yeni not** — Kasanızda yeni bir not oluşturur.
- **Kasaları yönet** — Kasalar arasında geçiş yapmak için kasa seçiciyi açar.
- **Bugün** — Bugünün günlük notunu açar. (Günlük Notlar çekirdek eklentisi gerektirir)
- **Yeni benzersiz not** — Yeni bir benzersiz not oluşturur. (Benzersiz Not Oluşturucu çekirdek eklentisi gerektirir)

![[android-app-shortcuts.png|400]]

> [!note] Not
> Obsidian 1.11'deki kısayollar yapılandırılabilir değildir ve sonraki sürümlerde notlarınıza özel daha dinamik seçenekler sunmak üzere yeniden tasarlanacaktır.
