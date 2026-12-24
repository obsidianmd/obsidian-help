---
permalink: ribbon
publish: true
mobile: true
description: Obsidian'da sık kullanılan komutlar için bir alan olan şeridi nasıl kullanacağınızı ve masaüstü ile mobilde nasıl özelleştireceğinizi öğrenin.
---
Şerit, Obsidian içindeki yaygın komutlar için bir alan işlevi görür.

Masaüstünde, [[Kenar çubuğu#Gizli kenar çubuklarını açma|sol Kenar Çubuğu]]'nda yer alır ve sol Kenar Çubuğu kapatıldığında bile görünür kalır. Yeni kasalar masaüstünde şeridi gizler. Açmak için [[#Şeridi gösterme]] bölümüne bakın.

Tabletlerde, **Şeridi göster** açıkken masaüstündeki gibi solda yer alır. Telefonlarda varsayılan olarak şerit yoktur. Eylemlerini [[Komut paleti]]nden çalıştırın veya [[Navigasyon#Navigasyon çubuğu|navigasyon çubuğu]]na ekleyin.

## Eylemler

Her eylem, şeritte bir simge ile temsil edilir. Bu simgelerin üzerine gelindiğinde bir araç ipucu görüntülenir, seçildiğinde ise ilgili eylem etkinleştirilir. Mobilde, bu simgelere dokunarak etkinleştirebilirsiniz.

Şerit gizlendiğinde, eylemlerinin çoğunu [[Komut paleti]]nden çalıştırabilirsiniz. Kasa değiştirici, yardım ve [[Ayarlar]], sol kenar çubuğunun altındaki [[Kasaları yönet|Kasa profili]]nde bulunur.

## Şeridi özelleştirme

Özelleştirilmiş şerit düzeniniz oturumlar arasında hatırlanır. Uygulama ayarları (`workspace.json` ve `workspace-mobile.json` dosyaları) senkronize edildiğinde diğer cihazlar ve mobil uygulama ile senkronize olur.

### Masaüstü

Masaüstü sürümünde şeridi şu şekilde özelleştirebilirsiniz:

- Şerit eylemlerinin sırasını simgeleri sürükleyip bırakarak yeniden düzenleyin.
- Belirli eylemleri gizlemek için şeritteki boş bir alana sağ tıklayın ve gizlemek istediğiniz eylemlerin işaretini kaldırın.

#### Şeridi gizleme

Şeridi şu yollardan herhangi biriyle gizleyebilirsiniz:

- Şeride sağ tıklayın ve **Şeridi gizle**'yi seçin.
- Uygulama menüsünde **Görüntüle** → **Şerit**'i seçin.
- **[[Ayarlar]]** → **Arayüz** yolunu açın ve **Şeridi göster**'i kapatın.

#### Şeridi gösterme

Şeridi pencerenin sol tarafında göstermek için şunlardan herhangi birini kullanın:

- Uygulama menüsünde **Görüntüle** → **Şerit**'i seçin.
- Sol kenar çubuğu düğmesine ![[obsidian-icon-side-bar-left.svg#icon]] sağ tıklayın ve **Şerit**'i seçin.
- **[[Ayarlar]]** → **Arayüz** yolunu açın ve **Şeridi göster**'i açın.

> [!tip] Özel CSS
> Bir topluluk teması veya özel CSS kullanıyorsanız, bunların özel stil kuralları aracılığıyla şeridi gizlemediğinden emin olun.

### Mobil

> [!note] Yerel arayüz
> Telefonlarda bu ayarlar yalnızca [[Mobil uygulama#Yerel arayüz|yerel arayüz]] kapalıyken görünür. Şerit menüsünü açmak için navigasyon çubuğunun sonundaki **Menüyü aç** ![[lucide-menu.svg#icon]] öğesini seçin.

Obsidian'ın mobil sürümünde hızlı erişim eylemleri gerçekleştirebilir, öğeleri yeniden sıralayabilir ve şerit menüsünü özelleştirebilirsiniz. Bu özelleştirmelere erişmek için şu adımları izleyin:

1. Obsidian'ın **[[Ayarlar]]** ![[lucide-cog.svg#icon]] bölümünü açın.
2. **Arayüz**'ü seçin.
3. **Şerit menüsü yapılandırması**'nı seçin.

#### Hızlı erişim

Varsayılan olarak, hızlı erişim seçeneği *kısa basma* ile "Şerit menüsünü aç" olarak ayarlıdır. Hızlı erişiminiz olarak başka bir seçenek belirlerseniz:

- Seçilen seçenek *kısa basma* ile tetiklenir.
- Şerit menüsüne erişim *uzun basma* ile değişir.

> [!info] Hızlı erişim seçenekleri, etkinleştirdiğiniz Obsidian ayarlarına ve çekirdek eklentilere bağlıdır.

#### Yeniden sıralama ve görünürlük

Şerit menüsündeki öğelerin sırasını değiştirmek için **sürükle ve bırak** ![[lucide-menu.svg#icon]] düğmesine basılı tutun ve seçili öğeyi yukarı veya aşağı taşıyın.

Kırmızı **kaldır** ![[lucide-minus-circle.svg#icon]] veya yeşil **ekle** ![[lucide-plus-circle.svg#icon]] düğmelerini kullanarak şerit menüsündeki öğeleri gösterebilir veya gizleyebilirsiniz.

 ![[ribbon-rearrange-visibility.jpeg#interface]]
