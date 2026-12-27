---
permalink: share-sheet
description: Paylaşım Sayfasını kullanarak web sayfalarından ve diğer uygulamalardan içerikleri Obsidian kasanıza aktarın.
---
Obsidian'ın Paylaş Sayfası, web sayfalarından içerik yakalamanızı sağlar. Ayrıca YouTube ve diğer sosyal ağlar gibi uygulamalarla da çalışır.

## iOS

> [!note]
> - Yerel Paylaş Sayfası, iOS ve iPadOS 18 ve üzeri sürümlerde kullanılabilir.
> - Bu bölümde açıklanan Paylaş Sayfası özellikleri Obsidian 1.13.0 veya sonraki sürümleri gerektirir.

Başka bir uygulamadan Obsidian'a hızlıca içerik göndermek için Paylaş Sayfasını kullanın:

1. Başka bir uygulamada **Paylaş** düğmesine dokunun.
2. **Obsidian**'ı seçin.
3. Bir Konum seçin.
4. Yakalanan içeriği gözden geçirin veya düzenleyin.
5. **Kaydet**'e dokunun.

![[ios-share-sheet-extension.png#phone|300]]

### Konumlar

Konumlar, kaydetmeden önce paylaşılan içeriğin nereye gideceğine karar vermenizi sağlar.

Konumlar şunlara yakalama yapabilir:

- **Yeni not** — Bir kasada veya klasörde yeni bir not oluşturun.
- **Günlük not** — Günün günlük notunun başına veya sonuna içerik ekleyin.
- **Yer işareti eklenmiş not** — Yer işareti eklenmiş bir notun başına veya sonuna içerik ekleyin.
- **Not** — Kasanızdaki mevcut bir notu seçin.
- **Yeni yer imi** — Paylaşılan bir URL'yi Obsidian yer imlerine kaydedin.

![[ios-share-sheet-locations.png#phone|300]]

### Konumları özelleştirme

Makaleleri bir gelen kutusuna kaydetme, günlük notunuza alıntılar ekleme veya yer imlerine bağlantı ekleme gibi yaygın iş akışları için Konumlar oluşturabilirsiniz.

Konumları özelleştirmek için:

1. iOS Paylaş Sayfasından Obsidian'ı açın.
2. Araç çubuğundaki mevcut Konuma dokunun.
3. Yeni bir Konum oluşturmak için **+** düğmesine dokunun veya düzenlemek için mevcut bir Konumu seçin.
4. Kasayı, davranışı ve isteğe bağlı ayarları seçin.

`Davranış` türüne bağlı olarak şu gibi seçenekleri yapılandırabilirsiniz:

- Klasör
- Şablon
- Yer işaretleri grubu
- Başa veya sona ekleme konumu
- Paylaşılan bağlantıların **Tam Metin** mi yoksa yalnızca **URL** mi yakalayacağı

![[ios-share-sheet-add-location.png#phone|300]]

### Paylaşırken şablon kullanma

Paylaş Sayfasından içerik paylaşırken bir şablon kullanabilirsiniz. Şablonlar, yakalanan web içeriğini sayfa başlığı, yazar, kaynak web sitesi ve yayın tarihi gibi ayrıntılarla biçimlendirmenizi sağlar.

Şablonlu bir Konum ayarlamak için:

1. iOS Paylaş Sayfasından Obsidian'ı açın.
2. Araç çubuğundaki mevcut Konuma dokunun.
3. Yeni bir Konum oluşturmak için **+** düğmesine dokunun.
4. Konum için bir ad girin.
5. Bir kasa seçin.
6. **Davranış**'ı **Yeni Not** olarak ayarlayın.
7. **İsteğe bağlı** bölümünde **Şablon**'a dokunun.
8. Şablon olarak kullanmak üzere kasanızdan bir not seçin.
9. Konumu kaydetmek için **Kaydet**'e dokunun.

![[ios-share-sheet-set-template.png#phone|300]]

Bu Konumu kullanarak bir bağlantı paylaştığınızda, Obsidian önce şablonu uygular, ardından paylaşılan içeriği ekler.

Desteklenen şablon yer tutucuları:

| Yer tutucu | Açıklama |
| --- | --- |
| `{{author}}` | Makalenin yazarı |
| `{{description}}` | Makalenin açıklaması veya özeti |
| `{{domain}}` | Web sitesinin alan adı |
| `{{favicon}}` | Web sitesinin favicon URL'si |
| `{{image}}` | Makalenin ana görselinin URL'si |
| `{{published}}` | Makalenin yayın tarihi, varsayılan tarih biçimini kullanır |
| `{{published: YYYY-MM-DD}}` | Özel tarih biçimi kullanan yayın tarihi |
| `{{site}}` | Web sitesinin adı |
| `{{title}}` | Makalenin başlığı |
| `{{url}}` | Makale URL'si |
| `{{wordCount}}` | Çıkarılan içerikteki toplam kelime sayısı |

Ayrıca standart şablon tarih ve saat yer tutucularını da kullanabilirsiniz:

| Yer tutucu | Açıklama |
| --- | --- |
| `{{date}}` | Geçerli tarih |
| `{{date: YYYY-MM-DD}}` | Özel biçim kullanan geçerli tarih |
| `{{time}}` | Geçerli saat |
| `{{time: HH:mm}}` | Özel biçim kullanan geçerli saat |
