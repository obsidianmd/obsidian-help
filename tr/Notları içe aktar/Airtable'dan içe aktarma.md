---
permalink: import/airtable
cssclasses:
  - soft-embed
---
Obsidian, [[İçe aktarıcı|İçe aktarıcı eklentisini]] kullanarak verilerinizi Airtable'dan taşımanıza olanak tanır. Bu işlem, Airtable tabanlarınızı Obsidian ve diğer birçok uygulamayla çevrimdışı kullanabileceğiniz dayanıklı Markdown dosyalarına dönüştürür.

Her tablo, kayıt başına bir not içeren bir not klasörüne ve tabloyu ve görünümlerini yeniden oluşturan bir [[Tabanlara giriş|Taban]] dosyasına dönüşür. Airtable API'sini kullandığı için içe aktarma, kişisel erişim belirteci ve internet bağlantısı gerektirir.

## Airtable kişisel erişim belirteci oluşturma

Verilerinize Airtable API aracılığıyla erişmek için kişisel bir erişim belirtecine ihtiyacınız vardır. Bu adımın tamamlanması yaklaşık iki dakika sürer.

Belirteç, genellikle `pat...` ile başlayan uzun bir sayı ve harf dizisidir ve verilerinizi Airtable'dan indirmenizi sağlar.

1. Airtable'a giriş yapın ve hesap ayarlarınızdaki [Kişisel erişim belirteçleri](https://airtable.com/create/tokens) sayfasına gidin.
2. **Yeni belirteç oluştur** seçeneğini seçin.
3. Belirtecinize bir ad verin, örneğin "Obsidian". Herhangi bir ad kullanılabilir.
4. **Kapsamlar** altında `data.records:read` ve `schema.bases:read` ekleyin.
5. **Erişim** altında içe aktarmak istediğiniz tabanları ekleyin veya bir çalışma alanındaki tüm tabanları seçin.
6. **Belirteç oluştur** seçeneğini seçin, ardından belirteci **Kopyala** ile kopyalayın.
7. Belirteci şifre yöneticiniz gibi güvenli bir yere kaydedin.

Airtable belirteci yalnızca bir kez gösterir. Kaybederseniz yeni bir tane oluşturun.

## Airtable verilerinizi içe aktarma

Resmi Obsidian [[İçe aktarıcı]] eklentisine ihtiyacınız olacak, [buradan yükleyebilirsiniz](obsidian://show-plugin?id=obsidian-importer).

1. **[[Ayarlar]]**'ı açın.
2. **Topluluk Eklentileri**'ne gidin ve [İçe aktarıcı'yı yükleyin](obsidian://show-plugin?id=obsidian-importer).
3. İçe aktarıcı eklentisini etkinleştirin.
4. İçe aktarıcıyı Ayarlar'dan veya [[Komut Paleti]] aracılığıyla açın.
5. **Dosya biçimi** altında **Airtable** seçeneğini seçin.
6. **Airtable kişisel erişim belirteci** altında **Bağla...** düğmesine tıklayarak yeni bir gizli bilgi ekleyin. **Kimlik** olarak `airtable` gibi bir ad verin ve **Gizli bilgi** alanına kişisel erişim belirtecinizi yapıştırın.
7. Tabanlarınıza göz atmak için **Yükle** düğmesine tıklayın, ardından içe aktarmak istediğiniz tabloları seçin.
8. İçe aktarma seçeneklerini gözden geçirin ve düzenleyin.
9. Alanlarınızın [[Özellikler|özelliklerle]] birlikte notlara nasıl dönüştürüleceğini yapılandırmak için **İçe aktar** seçeneğini seçin.
10. Oluşturulan şablonu gözden geçirmek ve kayıtlarınızdan örnekleri önizlemek için **Devam et** seçeneğini seçin.
11. **İçe aktar** seçeneğini seçin ve içe aktarmanın tamamlanmasını bekleyin.

## İçe aktarma seçenekleri

- **Formülleri dönüştür** — formül, arama, toplama ve sayım alanlarının [[Formüller|Tabanlar formüllerine]] dönüştürülmesini veya yalnızca statik değerler olarak içe aktarılmasını seçin. Dönüştürme sırasında eşdeğer bir formül yoksa Airtable'ın hesapladığı değer kullanılır.
- **Ekleri indir** — ek dosyalarını ek klasörü ve bağlantı biçimi ayarlarınızı kullanarak kasanıza kaydedin. Devre dışı bırakıldığında veya indirme başarısız olduğunda, not Airtable'daki dosyanın URL'sine bağlantı verir.
- **Görünüm özelliğinin adı** — bir kaydın hangi Airtable görünümlerine ait olduğunu kaydeden özellik. Oluşturulan Tabandaki her görünüm bu özelliğe göre filtre uygular. Varsayılan değeri `Views`'dur.
- **Airtable kayıt kimliğini kaydet** — gelecekteki içe aktarmaların notları taşındıktan veya yeniden adlandırıldıktan sonra kayıtları tanıyabilmesi için bir `airtable-id` özelliği ekler.

## Airtable alanlarının nasıl içe aktarılacağını yapılandırma

Alan yapılandırma adımında, her alanın nasıl içe aktarılacağını seçebilirsiniz.

Varsayılan olarak her Airtable alanı bir özellik olur. Şablon önizlemesine geçmeden önce özellikleri yeniden adlandırabilir, kaldırabilir ve değerlerini değiştirebilirsiniz.

Her tablonun birincil alanı varsayılan not adını sağlar. Not adı şablonunu önizleme adımından düzenleyebilirsiniz. Kayıtlar daima tablolarının adını taşıyan bir klasöre yerleştirilir.

Oluşturulan Markdown'ı özelleştirmek için [[İçe aktarıcı şablonları]] bölümüne bakın.

## Neler içe aktarılır

`Projects` adında bir tabanda bulunan `Tasks` tablosu için içe aktarıcı şunu oluşturur:

```
Airtable/
	Projects/
		Tasks.base
		Tasks/
			Write the proposal.md
			Review the draft.md
```

- Kayıt başına bir not; birincil alan not başlığı olarak, kaydın diğer alanları [[Özellikler|özellik]] olarak kullanılır.
- Tablo başına bir `.base` dosyası; her Airtable görünümü bir [[Görünümler|Tabanlar görünümüne]] eşlenir:
	- **Izgara**, [[Tablo görünümü]]ne dönüşür.
	- **Galeri**, [[Kartlar görünümü]]ne dönüşür.
	- **Liste**, [[Liste görünümü]]ne dönüşür.
	- **Kanban**, Obsidian 1.14 ve sonrasında [[Kanban görünümü]]ne dönüşür. Airtable, bir kanban'ın hangi alana göre gruplandığını belirtmez; bu nedenle içe aktardıktan sonra [[Kanban görünümü#Kartları sütunlara gruplama|gruplandırılacak bir özellik seçin]]. Tekrar içe aktarma yaptığınızda seçiminiz korunur.
- Airtable alan türleri, önceden ayarladığınız türleri geçersiz kılmadan Obsidian özellik türlerine eşlenir.
- Bağlantılı kayıtlar, ilgili notlara bağlantılara dönüşür.
- Ekler, kasa ayarlarınız kullanılarak kasanıza indirilir.


## Sınırlamalar

Airtable API hız sınırlamaları nedeniyle büyük tabanların içe aktarılması uzun sürebilir. Lütfen sabırlı olun.

Airtable API'sindeki sınırlamalar nedeniyle bazı veriler mevcut değildir veya dönüştürülemez:

- Toplama alanlarının değerleri içe aktarılmaz. API, bir toplama alanının değerini hesaplamak için kullanılan işlemi göstermez, bu nedenle yalnızca özellik adı yazılır ve alanın şeması bir ifade içerdiğinde bir Tabanlar formülü eklenir.
- Obsidian'da eşdeğeri bulunmayan fonksiyonları kullanan formüller (`SWITCH`, `FIND`, `REGEX_EXTRACT` ve `SQRT` gibi), Airtable'dan gelen statik değere geri döner.
- Yalnızca ızgara, galeri, liste ve kanban görünümleri içe aktarılır. Takvim, zaman çizelgesi ve Gantt gibi diğer görünüm türleri yok sayılır.
- Seçmediğiniz tablolardaki kayıtlara olan bağlantılar, bağlantı yerine kaydın düz başlığı olarak görünür.
- Arayüz tasarımları, otomasyonlar, yorumlar ve revizyon geçmişi içe aktarılmaz.

## Sorun giderme

Dönüştürme sırasında sorunlarla karşılaşırsanız, iyileştirmemiz için [hata raporu gönderin](https://github.com/obsidianmd/obsidian-importer/issues).
