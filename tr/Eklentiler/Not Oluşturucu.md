---
permalink: plugins/note-composer
---
[[Not Oluşturucu]], iki notu birleştirmenize veya bir notun bir bölümünü yeni bir nota çıkarmanıza olanak tanıyan bir [[Yerleşik Eklentiler|çekirdek eklentidir]].

## Notları birleştir

Notları birleştirme, bir notu diğerine ekler ve ilkini kaldırır. Not Oluşturucu, birleştirilen nota başvuran tüm bağlantıları günceller.

Birleştirilecek notu seçtiğinizde, aşağıdaki yöntemler arasından seçim yapabilirsiniz:

- `Enter`: Kaynak notu hedef notun _sonuna_ ekler.
- `Shift+Enter`: Kaynak notu hedef notun _başına_ ekler.

Etkin notu kasanızdaki başka bir notla birleştirmek için:

**Dosya gezgini**

1. Dosya gezgininde birleştirmek istediğiniz nota sağ tıklayın.
2. **Dosyayı şununla birleştir...** seçeneğine tıklayın.
3. Birleştirilecek notu seçin.
4. Onaylamak için **Birleştir**'e tıklayın.

**Komut paleti**

1. [[Komut Paleti]]'ni açın.
2. **Not Oluşturucu: Geçerli dosyayı başka bir dosyayla birleştir...** seçeneğini seçin.
3. Birleştirilecek notu seçin.
4. Onaylamak için **Birleştir**'e tıklayın.

Not Oluşturucu, birleştirmeden önce onay ister ve kaynak nota ne olacağını bildirir. Her iki notu da saklamak ve içeriklerini ayrı bir notta birleştirmek için **Birleştir** yerine **Yeni nota** seçeneğini seçin.

> [!tip] İpucu
> Bir notu yanlışlıkla birleştirirseniz, [[Dosya Kurtarma]] eklentisiyle kurtarabilirsiniz.

### Birden fazla notu birleştir

1. Dosya gezgininde iki veya daha fazla not seçin. Notları tek tek seçmek için `Alt` (macOS'ta `Option`), bir aralık seçmek için `Shift` tuşunu basılı tutun.
2. Seçime sağ tıklayın ve **N notu birleştir** seçeneğini seçin. N, seçili not sayısıdır.
3. Notları ilk seçtiğiniz notta birleştirmek için **Birleştir** seçeneğini, özgün notları saklayıp içeriklerini yeni bir notta birleştirmek için **Yeni nota** seçeneğini seçin.

## Notu çıkar

Seçimi çıkaracağınız notu seçtiğinizde, aşağıdaki yöntemler arasından seçim yapabilirsiniz:

- `Enter`: Seçili metni hedef notun _sonuna_ ekler.
- `Shift+Enter`: Seçili metni hedef notun _başına_ ekler.
- `Ctrl+Enter` (veya macOS'ta `Cmd+Enter`): Seçili metinle yeni bir not oluşturur.

Metni yeni bir nota çıkarmak için:

**Düzenleyici**

1. **Düzenleyici** görünümündeyken, çıkarmak istediğiniz metni seçin.
2. Seçili metne sağ tıklayın.
3. **Geçerli seçimi çıkar...** seçeneğine tıklayın.
4. Çıkarılacak notu seçin.

**Komut paleti**

1. **Düzenleyici** görünümündeyken, çıkarmak istediğiniz metni seçin.
2. [[Komut Paleti]]'ni açın.
3. **Not Oluşturucu: Geçerli seçimi çıkar...** seçeneğini seçin.
4. Çıkarılacak notu seçin.

> [!tip] İpucu
> Varsayılan olarak, Not Oluşturucu çıkarılan metni hedef nota bir bağlantı ile değiştirir. Ayarlar altında, bunun yerine hedef notu [[Dosya gömme|gömme]] olarak değiştirebilir veya arkasında hiçbir şey bırakmamayı seçebilirsiniz.

## Şablon dosyası

Bir şablon yapılandırarak, içeriği yeni nota eklemeden önce özelleştirebilirsiniz. Şablon kullanmak için, eklenti ayarlarında bir **Şablon dosya konumu** girin.

Şablon aşağıdaki değişkenleri içerebilir:

| Değişken           | Açıklama                                                                                                                                                   |
|-------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------|
| `{{content}}`     | Birleştirilecek içerik veya çıkarılan metin seçimi. Bu değişkeni dahil etmezseniz, Not Oluşturucu içeriği şablonun alt kısmına ekler. |
| `{{fromTitle}}`   | Kaynak notun adı.                                                                                                                                 |
| `{{newTitle}}`    | Hedef notun adı. Örneğin, dosya adını dosyanın üstüne başlık olarak eklemek için.                                                     |
| `{{date:FORMAT}}` | Yeni notun oluşturulma tarihi. Örneğin, `{{date:YYYY-MM-DD}}`.                                                                                       |
