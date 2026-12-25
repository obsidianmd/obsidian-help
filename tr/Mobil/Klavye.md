---
permalink: keyboard
publish: true
mobile: true
description: 'Mobilde düzenleyici araç çubuğunu, biçimlendirme klavyesini ve Markdown Gamepad''i kullanın ve özelleştirin.'
---
[[iOS ve iPadOS|iOS]] ve [[Android]] üzerinde, Obsidian sistem klavyesinin üzerine bir araç çubuğu ve Markdown düzenleme için iki klavye ekler:

- [[#Düzenleyici araç çubuğu|Düzenleyici araç çubuğu]] bağlantılar ve ekler ekler ve komutları çalıştırır.
- [[#Biçimlendirme klavyesi|Biçimlendirme klavyesi]] metni biçimlendirir.
- [[#Markdown Gamepad]] imleci hareket ettirir, metin seçer ve blokları ve tabloları düzenler.

## Düzenleyici araç çubuğu

Düzenleyici araç çubuğu, klavyenin üzerindeki düğme sırasıdır. Daha fazla düğme görmek için araç çubuğunda sola veya sağa kaydırın.

![[ios-editor-toolbar.png|386]]

Varsayılan olarak şu düğmelere sahiptir:

- ![[lucide-paperclip.svg#icon]] **Ek dosya ekle** bir dosya, çizim, tarama veya fotoğraf ekler. Bkz. [[Ekler#Mobilde ek ekleme|Mobilde ek ekleme]].
- ![[lucide-command.svg#icon]] **Komutlar** aranabilir bir komut listesi açar.
- ![[lucide-link.svg#icon]] **Bağlantı ekle** bir [[Dahili bağlantılar|dahili bağlantı]] ekler. Bunun yerine bir gömme veya harici bağlantı eklemek için basılı tutun.
- ![[lucide-undo-2.svg#icon]] **Geri al** ve ![[lucide-redo-2.svg#icon]] **Yinele** düzenlemelerinizde ileri ve geri adım atar.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Biçimlendirme klavyesi** [[#Biçimlendirme klavyesi|biçimlendirme klavyesini]] açar.
- ![[lucide-list-plus.svg#icon]] **Blok klavyesi** [[#Markdown Gamepad]]'i açar.
- **Bağlamsal seçenekler** imlecinizin bulunduğu konuma bağlıdır.

### Bağlamsal seçenekler

Araç çubuğu, imleciniz şu bloklardan birindeyken düğmeler ekler:

- **Liste** — Öğeyi girintile veya girintiyi azalt, yukarı veya aşağı taşı ya da liste türünü değiştir.
- **Tablo** — Satır ve sütun ekle veya sil ya da bir satırı yukarı veya aşağı taşı.
- **Kod bloğu** — Dili seç.
- **Bilgi kutusu** — Türü seç.

### Düzenleyici araç çubuğunu özelleştirme

1. **[[Ayarlar]] → Arayüz → Düzenleyici araç çubuğu** bölümünü açın.
2. Bir düğmeyi taşımak için sürükleyin veya kullanmadıklarınızı kaldırın.
3. Bir komut için düğme eklemek üzere **Komut ekle...** seçeneğini seçin.

Varsayılan bir düğmeyi geri getirmek için **Varsayılanlar** altından seçin. Tüm değişikliklerinizi geri almak için **Varsayılana geri dön** seçeneğini seçin.

### Komut listesini özelleştirme

**Komutlar** düğmesi önce seçtiğiniz komutları, ardından çalıştırabileceğiniz diğerlerini listeler. Hangilerinin önce geleceğini belirlemek için:

1. **[[Ayarlar]] → Arayüz → Düzenleyici komutları** bölümünü açın.
2. **Komutlar** altında, komutları yeniden sıralamak için sürükleyin veya kullanmadıklarınızı kaldırın.
3. Bir düzenleme komutu eklemek için **Diğer komutlar** altından seçin. Başka herhangi bir komut eklemek için **Komut ekle...** seçeneğini seçin.

## Klavye değiştirme

Biçimlendirme klavyesi ve Markdown Gamepad, sistem klavyesinin yerini alır. Bir notu düzenlerken düzenleyici araç çubuğundaki düğmeleri kullanın:

- Biçimlendirme klavyesini açmak için ![[obsidian-icon-upper-lowercase.svg#icon]] seçin.
- Markdown Gamepad'i açmak için ![[lucide-list-plus.svg#icon]] seçin. Ayarlarda bu düğme **Blok klavyesi** olarak adlandırılır.
- İkisi arasında geçiş yapmak için tuşlar üzerinde sola veya sağa kaydırın. Gamepad'de kaydırmayı pedlerin dışından başlatın.
- Sistem klavyesine dönmek için aynı düğmeyi tekrar seçin.

Bu düğmeleri görmüyorsanız, [[#Düzenleyici araç çubuğunu özelleştirme|bunları araç çubuğuna geri ekleyin]].

## Biçimlendirme klavyesi

Metni seçin, ardından biçimlendirmek için bir tuşa basın. Hiçbir şey seçilmemişse biçim, imlecin bulunduğu kelimeye veya yazacağınız sonraki metne uygulanır.

![[ios-formatting-keyboard.png|400]]

- **Başlıklar** — Satırı başlığa veya gövde metnine dönüştürür.
- **Metin** — Kalın, italik, üstü çizili, kod ve vurgulama. Yanındaki tuşla vurgulama rengini seçin.
- **Listeler** — Madde işaretli, numaralı ve görev listeleri. Bir öğeyi girintile veya girintiyi azalt.
- **Bağlantılar** — Bir [[Dahili bağlantılar|dahili bağlantı]] veya harici bağlantı ekler. Yazabilmeniz için sistem klavyesi geri döner.
- **Matematik ve dipnotlar** — Satır içi matematik veya [[Temel biçimlendirme söz dizimi#Dipnotlar|dipnot]] ekler.

Biçimi kaldırmak için vurgulanan bir tuşu tekrar seçin.

## Markdown Gamepad

Markdown Gamepad, her iki tarafta bir ped ve aralarında tuşlar bulunan bir oyun kumandası gibi düzenlenmiştir.

![[ios-markdown-gamepad.png|400]]

- **Sağ ped** — İmleci yukarı, aşağı, sola veya sağa hareket ettirir. Hareket etmeye devam etmek için bir yönü basılı tutun.
- **Sol ped** — Satırı yukarı veya aşağı taşır ve girintiler veya girintiyi azaltır.
- **Orta tuşlar** — Satırı listeye veya alıntıya dönüştürür ya da bir [[Belirtme çizgileri|bilgi kutusu]], kod bloğu, matematik bloğu, gömme veya tablo ekler. Bilgi kutusu türünü veya kod dilini yanındaki tuşla seçin.
- **Çöp Kutusu** — Paragrafı siler.
- **Seç** — Seçimi açar veya kapatır. Bu tuş **Çöp Kutusu**'nun yanındadır.

### Metin seçme

Seçim açıkken pedler ve tuşlar değişir:

![[ios-markdown-gamepad-select.png|400]]

- Sol ped seçimin başlangıcını, sağ ped ise sonunu hareket ettirir.
- Orta tuşlar keser, kopyalar ve yapıştırır.
- **Bloğu seç** imlecin bulunduğu bloğu seçer. Tuş daha sonra tüm not için **Tümünü seçin** ve ardından **Tüm seçimleri kaldır** olarak değişir. Bir tablo hücresinde, bunun yerine hücrenin metnini seçer.
- **Çöp Kutusu** seçilen metni siler.

Klavyeyi kapattığınızda seçim de kapanır.

### Tablo düzenleme

İmleciniz bir [[Gelişmiş biçimlendirme söz dizimi#Tablolar|tabloda]] olduğunda, tuşlar tablo denetimlerine dönüşür:

![[ios-markdown-gamepad-table.png|400]]

- **Sol ped** — Satırı yukarı veya aşağı ya da sütunu sola veya sağa taşır.
- **Orta tuşlar** — Satır veya sütun ekler, çoğaltır veya siler ve bir sütunu sola, ortaya veya sağa hizalar. Sıfırlamak için etkin hizalamayı tekrar seçin.
- **Çöp Kutusu** — Tabloyu siler.
