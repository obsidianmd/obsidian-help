---
permalink: plugins/templates
cssclasses:
  - soft-embed
publish: true
mobile: true
description: 'Şablonlar, etkin notunuza önceden tanımlanmış metin parçacıkları eklemenizi sağlayan bir Çekirdek eklentiler|çekirdek eklentidir.'
---
Şablonlar, etkin notunuza önceden tanımlanmış metin parçacıkları eklemenizi sağlayan bir [[Yerleşik Eklentiler|çekirdek eklenti]]dir.

## Şablon klasörünüzü ayarlayın

1. Sol alt köşede **[[Ayarlar]]** ![[lucide-cog.svg#icon]] simgesini seçin.
2. **Çekirdek Eklentiler → Şablonlar → Şablon klasör konumu** altında, şablonlarınızı içeren klasörü girin.

## Şablon değişkenleri

_Şablon değişkenleri_ kullanarak şablonlarınıza dinamik bilgi ekleyebilirsiniz. Şablon değişkeni içeren bir şablon eklediğinizde, Şablonlar bunu karşılık gelen değeriyle değiştirir.

| Değişken    | Açıklama                                              |
|-------------|-------------------------------------------------------|
| `{{title}}` | Etkin notun başlığı.                                  |
| `{{date}}`  | Bugünün tarihi. **Varsayılan biçim:** `YYYY-MM-DD`.   |
| `{{time}}`  | Geçerli saat. **Varsayılan biçim:** `HH:mm`.          |

Hem `{{date}}` hem de `{{time}}`, bir _biçim dizesi_ kullanarak varsayılan biçimi değiştirmenize olanak tanır.

Bir biçim dizesi ayarlamak için iki nokta üst üste (`:`) ve ardından [Moment.js biçim belirteçleri](https://momentjs.com/docs/#/displaying/format/) dizesi ekleyin, örneğin `{{date:YYYY-MM-DD}}`.

`{{date}}` ve `{{time}}` ifadelerini biçim dizeleriyle aynı şekilde kullanabilirsiniz, örneğin `{{time:YYYY-MM-DD}}`.

Varsayılan tarih ve saat biçimlerini **[[Ayarlar]] → Çekirdek Eklentiler → Şablonlar → Tarih biçimi** ve **[[Ayarlar]] → Çekirdek Eklentiler → Şablonlar → Zaman formatı** altından değiştirebilirsiniz. ^template-settings-date-time-formatting

> [!tip]- Tarih ve saat değişkenlerini diğer eklentilerde kullanın
> `{{date}}` ve `{{time}}` şablon değişkenlerini [[Günlük Notlar]] ve [[Benzersiz not oluşturucu]] eklentilerinde de kullanabilirsiniz.

## Şablon oluşturun

[[#Şablon klasörünüzü ayarlayın|Şablon klasöründe]], şablonu kullandığınızda görünmesini istediğiniz metni içeren bir [[Notları yönet#Yeni bir not oluşturma|not oluşturun]]. Geçerli tarih gibi dinamik metinler için [[#Şablon değişkenleri|şablon değişkenleri]] kullanabilirsiniz.

Örneğin, ders notları için bir şablon:

```markdown
---
topic: 
date: "{{date}}"
course: 
tags:
  - studies
---

# {{title}}

## Temel Kavramlar


## Önemli Detaylar


## Örnekler


## Sorular
- 

## Özet


## İlgili Konular
- [[]]
```

> [!warning]+ Şablonları Kaynak modunda düzenleyin
> [[Görünümler ve düzenleme modu#Canlı Önizleme|Canlı Önizleme]]'de **Dosyadaki özellikler** paneli, tırnak işaretleri olmayan şablon değişkenlerinin üzerine yazabilir.
>
> Bunu önlemek için şablonları [[Görünümler ve düzenleme modu#Kaynak modu|Kaynak modunda]] düzenleyin veya **[[Ayarlar]] → Düzenleyici → [[Ayarlar#Dosyadaki özellikler|Dosyadaki özellikler]]** seçeneğini **Kaynak** olarak ayarlayın.

## Etkin nota şablon ekleme

> [!todo] Şablon eklemeden önce [[#Şablon klasörünüzü ayarlayın]]. **Şablon ekle** komutu yalnızca şablon klasörünü ayarladıktan sonra bir notu düzenlerken görünür.

1. [[Komut Paleti]]'ni açın ve **Şablonlar: Şablon ekle** komutunu çalıştırın.
2. Etkin nottaki imleç konumuna eklenecek şablonu seçin.

Klavye kısayoluyla şablon eklemek için `Şablonlar: Şablon ekle` komutuna bir [[Kısayol tuşları#Klavye kısayolu ayarlama|klavye kısayolu atayın]].

Şablonun içeriği geçerli imleç konumunuza eklenir. İmleciniz not gövdesinde değilse, içerik son imleç konumunuza eklenir.

Her yeni nota aynı şablonla başlamak için [[Ayarlar#Yeni notlar için varsayılan şablon|Yeni notlar için varsayılan şablon]] ayarını kullanın.

### Şablon özellikleri

![[Özellikler#^templates-properties]]

## Etkin nota geçerli tarih ve saati ekleme

Geçerli tarih ve saati mevcut imleç konumunuza eklemek için `Şablonlar: Geçerli tarihi ekle` ve `Şablonlar: Geçerli saati ekle` komutlarını kullanın. `Şablon ekle` komutu gibi bunları Komut Paleti veya özel klavye kısayolu ile de gerçekleştirebilirsiniz.

Eklenen tarih ve saat, [[#^template-settings-date-time-formatting|eklenti ayarlarında belirlenen biçimlendirmeyi]] kullanır.
